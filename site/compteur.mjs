// Statistiques de visite en temps réel (2026-12-06, demande de Gwen : une page de stats précise pour sa mère).
// Un seul « Durable Object » (stockage SQLite intégré à Cloudflare, offert sur le plan gratuit) reçoit chaque page vue.
// Aucun cookie, aucune adresse IP conservée : un visiteur est reconnu le temps d'une journée par une empreinte
// (adresse IP + navigateur + date + sel secret, passés dans un hachage à sens unique), impossible à retourner.
// Pays et ville viennent de Cloudflare (localisation approximative de la connexion), jamais stockés par visiteur :
// seuls des totaux par jour sont gardés. Seuls les navigateurs qui exécutent la page envoient le signal : les robots
// qui lisent le HTML ne sont pas comptés.

const EN_LIGNE_MS = 5 * 60 * 1000; // « en ce moment » = page vue dans les 5 dernières minutes
const fuseau = { timeZone: 'Europe/Paris' };
const jourParis = (t = Date.now()) => new Intl.DateTimeFormat('fr-CA', fuseau).format(t); // AAAA-MM-JJ
const heureParis = (t = Date.now()) => Number(new Intl.DateTimeFormat('en-GB', { ...fuseau, hour: 'numeric', hourCycle: 'h23' }).formatToParts(t).find((x) => x.type === 'hour').value) % 24;

export class Compteur {
  constructor(state) {
    this.sql = state.storage.sql;
    this.vus = new Map(); // empreinte → { t, chemin, pays, ville, appareil } pour « en ce moment »
    this.sql.exec(`CREATE TABLE IF NOT EXISTS jours (jour TEXT PRIMARY KEY, vues INTEGER NOT NULL DEFAULT 0, visiteurs INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS vus_jour (jour TEXT NOT NULL, id TEXT NOT NULL, PRIMARY KEY (jour, id))`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS pages (jour TEXT NOT NULL, chemin TEXT NOT NULL, vues INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (jour, chemin))`);
    // Répartition des visiteurs du jour (compté une fois par visiteur et par jour) : pays, ville, appareil, navigateur, provenance.
    this.sql.exec(`CREATE TABLE IF NOT EXISTS dims (jour TEXT NOT NULL, dim TEXT NOT NULL, valeur TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (jour, dim, valeur))`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS heures (jour TEXT NOT NULL, h INTEGER NOT NULL, vues INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (jour, h))`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS meta (cle TEXT PRIMARY KEY, valeur TEXT)`);
  }

  // Reprise de l'historique d'avant le compteur (2026-12-06), reconstitué depuis les journaux Cloudflare, robots retirés.
  // Une seule fois : un second envoi est refusé, pour ne jamais compter deux fois.
  importer(d) {
    if (this.sql.exec(`SELECT valeur FROM meta WHERE cle = 'import'`).toArray().length) return { refuse: 'deja-importe' };
    let n = 0;
    for (const x of d.jours || []) { this.sql.exec(`INSERT INTO jours (jour, vues, visiteurs) VALUES (?, ?, ?) ON CONFLICT(jour) DO UPDATE SET vues = vues + excluded.vues, visiteurs = visiteurs + excluded.visiteurs`, x.jour, x.vues | 0, x.visiteurs | 0); n++; }
    for (const x of d.dims || []) { this.sql.exec(`INSERT INTO dims (jour, dim, valeur, n) VALUES (?, ?, ?, ?) ON CONFLICT(jour, dim, valeur) DO UPDATE SET n = n + excluded.n`, x.jour, x.dim, String(x.valeur).slice(0, 80), x.n | 0); n++; }
    for (const x of d.pages || []) { this.sql.exec(`INSERT INTO pages (jour, chemin, vues) VALUES (?, ?, ?) ON CONFLICT(jour, chemin) DO UPDATE SET vues = vues + excluded.vues`, x.jour, String(x.chemin).slice(0, 200), x.vues | 0); n++; }
    for (const x of d.heures || []) { this.sql.exec(`INSERT INTO heures (jour, h, vues) VALUES (?, ?, ?) ON CONFLICT(jour, h) DO UPDATE SET vues = vues + excluded.vues`, x.jour, x.h | 0, x.vues | 0); n++; }
    this.sql.exec(`INSERT INTO meta (cle, valeur) VALUES ('import', ?)`, JSON.stringify({ le: new Date().toISOString(), jusqua: d.jusqua || null, lignes: n }));
    return { ok: true, lignes: n };
  }

  enDirect(maintenant) {
    const liste = [];
    for (const [id, v] of this.vus) {
      if (maintenant - v.t > EN_LIGNE_MS) this.vus.delete(id);
      else liste.push({ chemin: v.chemin, pays: v.pays, ville: v.ville, appareil: v.appareil, il_y_a_s: Math.round((maintenant - v.t) / 1000) });
    }
    return liste.sort((a, b) => a.il_y_a_s - b.il_y_a_s);
  }

  async fetch(request) {
    const url = new URL(request.url);
    const maintenant = Date.now();
    const jour = jourParis(maintenant);

    if (url.pathname === '/vue' && request.method === 'POST') {
      const v = await request.json();
      if (typeof v.id !== 'string' || typeof v.chemin !== 'string') return new Response('', { status: 400 });
      const chemin = v.chemin.slice(0, 200);
      this.vus.set(v.id, { t: maintenant, chemin, pays: v.pays, ville: v.ville, appareil: v.appareil });
      const nouveau = this.sql.exec(`INSERT OR IGNORE INTO vus_jour (jour, id) VALUES (?, ?)`, jour, v.id).rowsWritten > 0;
      this.sql.exec(`INSERT INTO jours (jour, vues, visiteurs) VALUES (?, 1, ?) ON CONFLICT(jour) DO UPDATE SET vues = vues + 1, visiteurs = visiteurs + excluded.visiteurs`, jour, nouveau ? 1 : 0);
      this.sql.exec(`INSERT INTO pages (jour, chemin, vues) VALUES (?, ?, 1) ON CONFLICT(jour, chemin) DO UPDATE SET vues = vues + 1`, jour, chemin);
      this.sql.exec(`INSERT INTO heures (jour, h, vues) VALUES (?, ?, 1) ON CONFLICT(jour, h) DO UPDATE SET vues = vues + 1`, jour, heureParis(maintenant));
      if (nouveau) {
        for (const [dim, valeur] of [['pays', v.pays], ['ville', v.ville], ['appareil', v.appareil], ['navigateur', v.navigateur], ['source', v.source]]) {
          if (valeur) this.sql.exec(`INSERT INTO dims (jour, dim, valeur, n) VALUES (?, ?, ?, 1) ON CONFLICT(jour, dim, valeur) DO UPDATE SET n = n + 1`, jour, dim, String(valeur).slice(0, 80));
        }
      }
      // Les empreintes ne servent qu'à compter les visiteurs du jour : effacées au bout de 2 jours.
      if (Math.random() < 0.02) this.sql.exec(`DELETE FROM vus_jour WHERE jour < ?`, jourParis(maintenant - 2 * 864e5));
      return new Response('', { status: 204 });
    }

    if (url.pathname === '/import' && request.method === 'POST') return Response.json(this.importer(await request.json()));

    if (url.pathname === '/chiffres') {
      const jours = Math.min(90, Math.max(1, Number(url.searchParams.get('jours')) || 1));
      const depuis = jourParis(maintenant - (jours - 1) * 864e5);
      const un = (q, ...a) => this.sql.exec(q, ...a).toArray();
      const total = un(`SELECT COALESCE(SUM(vues),0) AS vues, COALESCE(SUM(visiteurs),0) AS visiteurs FROM jours WHERE jour >= ?`, depuis)[0];
      // Formulaires d'achat : seulement depuis la mise en service du compteur (les journaux d'avant mêlent nos propres essais
      // de mise au point du paiement), et jamais la pièce de test.
      const paiements = un(`SELECT COALESCE(SUM(vues),0) AS n FROM pages WHERE jour >= ? AND jour >= '2026-12-06' AND chemin LIKE '%/acquerir' AND chemin NOT LIKE '/oeuvres/test/%'`, depuis)[0].n;
      const dims = {};
      for (const d of ['pays', 'ville', 'appareil', 'navigateur', 'source']) {
        dims[d] = un(`SELECT valeur, SUM(n) AS n FROM dims WHERE jour >= ? AND dim = ? GROUP BY valeur ORDER BY n DESC LIMIT 12`, depuis, d);
      }
      return Response.json({
        maintenant, jour, jours, depuis,
        enDirect: this.enDirect(maintenant),
        total, paiements,
        parJour: un(`SELECT jour, vues, visiteurs FROM jours WHERE jour >= ? ORDER BY jour`, jourParis(maintenant - 29 * 864e5)),
        heures: un(`SELECT h, SUM(vues) AS vues FROM heures WHERE jour >= ? GROUP BY h ORDER BY h`, depuis),
        pages: un(`SELECT chemin, SUM(vues) AS vues FROM pages WHERE jour >= ? GROUP BY chemin ORDER BY vues DESC LIMIT 15`, depuis),
        dims,
        importe: (this.sql.exec(`SELECT valeur FROM meta WHERE cle = 'import'`).toArray()[0] || {}).valeur || null,
      });
    }
    return new Response('', { status: 404 });
  }
}

const compteur = (env) => env.COMPTEUR.get(env.COMPTEUR.idFromName('adelem'));

const appareilDe = (ua) => (/iPad|Tablet|Tab\b/i.test(ua) ? 'Tablette' : /Mobi|Android|iPhone/i.test(ua) ? 'Téléphone' : 'Ordinateur');
function navigateurDe(ua) {
  if (/Instagram/i.test(ua)) return 'Instagram (appli)';
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return 'Facebook (appli)';
  if (/TikTok|musical_ly|BytedanceWebview/i.test(ua)) return 'TikTok (appli)';
  if (/SamsungBrowser/i.test(ua)) return 'Samsung Internet';
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/Firefox|FxiOS/i.test(ua)) return 'Firefox';
  if (/OPR\/|Opera/i.test(ua)) return 'Opera';
  if (/Chrome|CriOS/i.test(ua)) return 'Chrome';
  if (/Safari/i.test(ua)) return 'Safari';
  return 'Autre';
}
// Provenance : réseau social, moteur de recherche, autre site, ou accès direct (lien envoyé, favori, adresse tapée).
function sourceDe(referent, utm, ua) {
  const s = `${utm || ''} ${referent || ''}`.toLowerCase();
  if (/instagram|ig\b/.test(s) || /Instagram/i.test(ua)) return 'Instagram';
  if (/facebook|fb\.|\bfb\b|messenger/.test(s) || /FBAN|FBAV/i.test(ua)) return 'Facebook';
  if (/tiktok/.test(s) || /TikTok|musical_ly/i.test(ua)) return 'TikTok';
  if (/pinterest|pin\.it/.test(s)) return 'Pinterest';
  if (/linkedin|lnkd/.test(s)) return 'LinkedIn';
  if (/whatsapp/.test(s)) return 'WhatsApp';
  if (/google/.test(s)) return 'Google';
  if (/bing|duckduckgo|qwant|ecosia|yahoo/.test(s)) return 'Autre moteur de recherche';
  if (utm) return utm.slice(0, 40);
  if (referent) { try { return new URL(referent).hostname.replace(/^www\./, ''); } catch {} }
  return 'Accès direct (lien, favori)';
}

// POST /api/v : signal envoyé par chaque page affichée dans un navigateur.
export async function signal(request, env) {
  if (request.method !== 'POST' || !env.COMPTEUR) return new Response('', { status: 204 });
  let corps = {};
  try { corps = await request.json(); } catch {}
  const chemin = String(corps.p || '/');
  if (!chemin.startsWith('/') || chemin.startsWith('/stats') || chemin.startsWith('/admin')) return new Response('', { status: 204 });
  const ua = request.headers.get('user-agent') || '';
  if (/bot|crawl|spider|headless|preview|lighthouse/i.test(ua)) return new Response('', { status: 204 });
  const ip = request.headers.get('cf-connecting-ip') || '';
  const empreinte = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${ip}|${ua}|${jourParis()}|${env.STATS_CLE || 'adelem'}`)));
  const id = [...empreinte.slice(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const cf = request.cf || {};
  const referent = typeof corps.r === 'string' && corps.r && !/adelem\.fr/i.test(corps.r) ? corps.r : '';
  await compteur(env).fetch('https://compteur/vue', {
    method: 'POST',
    body: JSON.stringify({
      id, chemin,
      pays: cf.country || '',
      ville: cf.city ? `${cf.city}${cf.country ? ` (${cf.country})` : ''}` : '',
      appareil: appareilDe(ua),
      navigateur: navigateurDe(ua),
      source: sourceDe(referent, typeof corps.s === 'string' ? corps.s : '', ua),
    }),
  });
  return new Response('', { status: 204 });
}

// POST /api/compteur/import?cle=… : reprise unique de l'historique (corps JSON envoyé en text/plain depuis le tableau de
// bord Cloudflare, d'où l'autorisation CORS limitée à dash.cloudflare.com).
export async function importer(request, env) {
  const cors = { 'Access-Control-Allow-Origin': 'https://dash.cloudflare.com' };
  if (!env.COMPTEUR || !env.STATS_CLE) return Response.json({ erreur: 'indisponible' }, { status: 503, headers: cors });
  if ((new URL(request.url).searchParams.get('cle') || '') !== env.STATS_CLE) return Response.json({ erreur: 'cle' }, { status: 403, headers: cors });
  if (request.method !== 'POST') return new Response('', { status: 405, headers: cors });
  const r = await compteur(env).fetch('https://compteur/import', { method: 'POST', body: await request.text() });
  return new Response(r.body, { headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors } });
}

// GET /api/compteur?cle=…&jours=1|7|30 : chiffres pour la page /stats, réservés à qui connaît la clé (secret STATS_CLE).
export async function chiffres(request, env) {
  if (!env.COMPTEUR) return Response.json({ erreur: 'compteur absent' }, { status: 503 });
  if (!env.STATS_CLE) return Response.json({ erreur: 'cle-non-configuree' }, { status: 503 });
  const url = new URL(request.url);
  if ((url.searchParams.get('cle') || '') !== env.STATS_CLE) return Response.json({ erreur: 'cle' }, { status: 403 });
  const r = await compteur(env).fetch(`https://compteur/chiffres?jours=${encodeURIComponent(url.searchParams.get('jours') || '1')}`);
  return new Response(r.body, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
