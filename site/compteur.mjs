// Compteur de visites en temps réel (2026-12-06, demande de Gwen : que sa mère voie les visiteurs en direct).
// Un seul « Durable Object » (stockage SQLite intégré à Cloudflare, offert sur le plan gratuit) reçoit chaque page vue.
// Aucun cookie, aucune adresse IP conservée : un visiteur est reconnu le temps d'une journée par une empreinte
// (adresse IP + navigateur + date + sel secret, passés dans un hachage à sens unique), impossible à retourner.
// Seuls les navigateurs qui exécutent la page envoient le signal : les robots qui lisent le HTML ne sont pas comptés.

const EN_LIGNE_MS = 5 * 60 * 1000; // « en ce moment » = page vue dans les 5 dernières minutes
const jourParis = (t = Date.now()) => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' }).format(t); // AAAA-MM-JJ

export class Compteur {
  constructor(state) {
    this.sql = state.storage.sql;
    this.vus = new Map(); // empreinte → dernière page vue (ms), pour le compte « en ce moment »
    this.sql.exec(`CREATE TABLE IF NOT EXISTS jours (jour TEXT PRIMARY KEY, vues INTEGER NOT NULL DEFAULT 0, visiteurs INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS vus_jour (jour TEXT NOT NULL, id TEXT NOT NULL, PRIMARY KEY (jour, id))`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS pages (jour TEXT NOT NULL, chemin TEXT NOT NULL, vues INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (jour, chemin))`);
  }

  enLigne(maintenant) {
    let n = 0;
    for (const [id, t] of this.vus) {
      if (maintenant - t > EN_LIGNE_MS) this.vus.delete(id);
      else n++;
    }
    return n;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const maintenant = Date.now();
    const jour = jourParis(maintenant);

    if (url.pathname === '/vue' && request.method === 'POST') {
      const { id, chemin } = await request.json();
      if (typeof id !== 'string' || typeof chemin !== 'string') return new Response('', { status: 400 });
      this.vus.set(id, maintenant);
      const nouveau = this.sql.exec(`INSERT OR IGNORE INTO vus_jour (jour, id) VALUES (?, ?)`, jour, id).rowsWritten > 0;
      this.sql.exec(`INSERT INTO jours (jour, vues, visiteurs) VALUES (?, 1, ?) ON CONFLICT(jour) DO UPDATE SET vues = vues + 1, visiteurs = visiteurs + ?`, jour, nouveau ? 1 : 0, nouveau ? 1 : 0);
      this.sql.exec(`INSERT INTO pages (jour, chemin, vues) VALUES (?, ?, 1) ON CONFLICT(jour, chemin) DO UPDATE SET vues = vues + 1`, jour, chemin.slice(0, 200));
      // Les empreintes ne servent qu'à compter les visiteurs du jour : effacées au bout de 2 jours.
      if (Math.random() < 0.02) this.sql.exec(`DELETE FROM vus_jour WHERE jour < ?`, jourParis(maintenant - 2 * 864e5));
      return new Response('', { status: 204 });
    }

    if (url.pathname === '/chiffres') {
      const jours = this.sql.exec(`SELECT jour, vues, visiteurs FROM jours ORDER BY jour DESC LIMIT 30`).toArray();
      const pages = this.sql.exec(`SELECT chemin, vues FROM pages WHERE jour = ? ORDER BY vues DESC LIMIT 12`, jour).toArray();
      return Response.json({ maintenant, jour, enLigne: this.enLigne(maintenant), jours, pages });
    }
    return new Response('', { status: 404 });
  }
}

const compteur = (env) => env.COMPTEUR.get(env.COMPTEUR.idFromName('adelem'));

// POST /api/v : signal envoyé par chaque page affichée dans un navigateur.
export async function signal(request, env) {
  if (request.method !== 'POST' || !env.COMPTEUR) return new Response('', { status: 204 });
  let chemin = '/';
  try { chemin = String((await request.json()).p || '/'); } catch {}
  if (!chemin.startsWith('/') || chemin.startsWith('/stats') || chemin.startsWith('/admin')) return new Response('', { status: 204 });
  const ua = request.headers.get('user-agent') || '';
  if (/bot|crawl|spider|headless|preview|lighthouse/i.test(ua)) return new Response('', { status: 204 });
  const ip = request.headers.get('cf-connecting-ip') || '';
  const empreinte = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${ip}|${ua}|${jourParis()}|${env.STATS_CLE || 'adelem'}`)));
  const id = [...empreinte.slice(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('');
  await compteur(env).fetch('https://compteur/vue', { method: 'POST', body: JSON.stringify({ id, chemin }) });
  return new Response('', { status: 204 });
}

// GET /api/compteur?cle=… : chiffres pour la page /stats, réservés à qui connaît la clé (secret STATS_CLE).
export async function chiffres(request, env) {
  if (!env.COMPTEUR) return Response.json({ erreur: 'compteur absent' }, { status: 503 });
  if (!env.STATS_CLE) return Response.json({ erreur: 'cle-non-configuree' }, { status: 503 });
  const cle = new URL(request.url).searchParams.get('cle') || '';
  if (cle !== env.STATS_CLE) return Response.json({ erreur: 'cle' }, { status: 403 });
  const r = await compteur(env).fetch('https://compteur/chiffres');
  return new Response(r.body, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
