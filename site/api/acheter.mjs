// « Acquérir cette pièce » → page de paiement Stripe créée à la volée (option B, décidée par Gwen le 2026-10-31).
// Adresse : /api/acheter?piece=<identifiant Sanity>&retour=/oeuvres/<page>
// 1. Lit la pièce dans l'admin (Sanity) : elle doit être « disponible », avoir un prix, et ne pas être déjà réservée.
// 2. La réserve 30 minutes (champ reserve_jusqua), de façon atomique : deux clics simultanés ne peuvent pas passer tous les deux.
// 3. Crée la session de paiement Stripe au prix affiché sur le site (envoi France compris), avec l'option Europe.
// 4. Redirige l'acheteur vers Stripe. Après paiement, le webhook (stripe-webhook.mjs) passe la pièce en « vendue ».
// Variables Vercel : STRIPE_API_KEY (clé restreinte : Checkout Sessions en écriture), SANITY_WRITE_TOKEN.
import crypto from 'node:crypto';
import { prixAffiche, supplementEurope } from './_prix.mjs';

const SANITY = 'https://b9pobh76.api.sanity.io/v2024-01-01/data';
const SITE = 'https://www.adelem.fr';
const DUREE_MIN = 31; // Stripe impose au moins 30 minutes avant expiration d'une session
const PAYS_FRANCE = ['FR', 'MC'];
const PAYS_EUROPE = ['BE', 'LU', 'CH', 'DE', 'IT', 'ES', 'NL'];

const echapper = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function page(status, titre, texte, retour = '/galerie') {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${echapper(titre)} · Adelem</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#1B211B;color:#C9C6B8;font:300 1.05rem/1.7 Georgia,serif;padding:24px;box-sizing:border-box}main{max-width:34em;text-align:center}h1{font:300 2.2rem/1.15 Georgia,serif;color:#ECE9E0;margin:0 0 16px}a{display:inline-block;margin-top:28px;color:#ECE9E0;border-bottom:1px solid;padding-bottom:4px;text-decoration:none;font:400 .8rem/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}</style></head>
<body><main><h1>${echapper(titre)}</h1><p>${echapper(texte)}</p><a href="${echapper(retour)}">Revenir</a></main></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

async function sanity(chemin, token, init = {}) {
  const r = await fetch(`${SANITY}/${chemin}`, { ...init, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(init.headers || {}) } });
  const corps = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, corps };
}

// Corps x-www-form-urlencoded pour l'API Stripe, à partir d'un objet imbriqué.
function formulaire(obj, prefixe = '', sortie = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const cle = prefixe ? `${prefixe}[${k}]` : k;
    if (typeof v === 'object') formulaire(v, cle, sortie); else sortie.append(cle, String(v));
  }
  return sortie;
}

const heureParis = (iso) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' });

const empreinte = (jeton) => crypto.createHash('sha256').update(String(jeton)).digest('hex');

async function stripe(chemin, cle, corps) {
  const r = await fetch(`https://api.stripe.com/v1/${chemin}`, {
    method: corps ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${cle}`, ...(corps ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}) },
    body: corps,
  });
  const json = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, json };
}

// Cœur commun : vérifie la pièce, la réserve, crée (ou reprend) la session Stripe.
// integre = true : page de paiement intégrée sur adelem.fr (ui_mode embedded_page) ; sinon page Stripe classique.
// jeton : identifiant du visiteur qui a réservé ; s'il revient (retour arrière, rechargement), il retrouve sa session.
async function preparer({ id, retour, integre, jeton, plusTard, chrono = () => {} }) {
  const cle = process.env.STRIPE_API_KEY;
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!id) return { erreur: [400, 'Pièce introuvable', 'Le lien de paiement est incomplet.', retour] };
  if (!cle || !token) return { erreur: [503, 'Paiement momentanément indisponible', 'Le paiement en ligne n’est pas encore ouvert. Écrivez-nous depuis la page Contact : nous vous répondons rapidement.', '/contact'] };

  const q = encodeURIComponent('*[_type == "oeuvre" && _id == $id][0]{ _id, _rev, titre, statut, prix, poids_kg, largeur_cm, hauteur_cm, reserve_jusqua, reserve_jeton, reserve_session, "photo": photos[defined(asset)][0].asset->url }');
  const lu = await sanity(`query/production?query=${q}&$id=${encodeURIComponent(JSON.stringify(id))}`, token);
  chrono('lecture');
  const o = lu.corps?.result;
  if (!lu.ok || !o) return { erreur: [404, 'Pièce introuvable', 'Cette pièce n’existe plus dans la galerie.', '/galerie'] };
  if (o.statut !== 'disponible') return { erreur: [409, 'Cette pièce a trouvé preneur', 'Elle n’est plus disponible. D’autres pièces vous attendent dans la galerie.', '/galerie'] };
  const montant = prixAffiche(o.prix, o.poids_kg, o.largeur_cm, o.hauteur_cm);
  if (!montant) return { erreur: [409, 'Prix sur demande', 'Cette pièce ne s’achète pas en ligne. Écrivez-nous depuis la page Contact.', '/contact'] };
  const maintenant = Date.now();

  if (o.reserve_jusqua && Date.parse(o.reserve_jusqua) > maintenant) {
    // Le même visiteur revient : on lui rend sa session si elle est toujours ouverte.
    if (jeton && o.reserve_jeton === empreinte(jeton) && o.reserve_session) {
      const s = await stripe(`checkout/sessions/${encodeURIComponent(o.reserve_session)}`, cle);
      if (s.ok && s.json.status === 'open' && (integre ? s.json.client_secret : s.json.url)) {
        return { session: s.json, jusqua: o.reserve_jusqua, jeton, montant };
      }
    }
    return { erreur: [409, 'Pièce en cours d’acquisition', `Quelqu’un est en train de l’acquérir. Si l’achat n’aboutit pas, elle sera de nouveau disponible à ${heureParis(o.reserve_jusqua)}.`, retour] };
  }

  // Réservation atomique : la modification échoue si la pièce a changé depuis la lecture (autre clic au même moment).
  const expire = Math.floor(maintenant / 1000) + DUREE_MIN * 60;
  const jusqua = new Date(expire * 1000).toISOString();
  const nouveauJeton = crypto.randomBytes(18).toString('base64url');
  const resa = await sanity('mutate/production?visibility=async', token, { method: 'POST', body: JSON.stringify({ mutations: [{ patch: { id: o._id, ifRevisionID: o._rev, set: { reserve_jusqua: jusqua, reserve_jeton: empreinte(nouveauJeton) }, unset: ['reserve_session'] } }] }) });
  chrono('reservation');
  if (!resa.ok) return { erreur: [409, 'Pièce en cours d’acquisition', 'Quelqu’un vient de commencer à l’acquérir. Réessayez dans une demi-heure si l’achat n’aboutit pas.', retour] };

  const europe = supplementEurope(o.poids_kg, o.largeur_cm, o.hauteur_cm);
  const params = formulaire({
    mode: 'payment',
    locale: 'fr',
    expires_at: expire,
    ...(integre
      ? { ui_mode: 'elements', return_url: `${SITE}/merci-achat?session_id={CHECKOUT_SESSION_ID}` } // formulaire Adelem (2026-11-20)
      : { success_url: `${SITE}/merci-achat`, cancel_url: `${SITE}${retour}` }),
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'eur',
        unit_amount: montant * 100,
        product_data: {
          name: o.titre,
          description: `Pièce unique, signée · ${String(o.largeur_cm).replace('.', ',')} × ${String(o.hauteur_cm).replace('.', ',')} cm`,
          ...(o.photo ? { images: [`${o.photo}?w=800&h=800&fit=max&bg=1B211B&fm=jpg`] } : {}),
        },
      },
    }],
    // Style Adelem du formulaire Stripe (crème, bouton vert nuit, Lora, angles droits), fixé ici pour ne pas dépendre
    // des réglages du tableau de bord Stripe ; le nom affiché est « Adelem » même sur le compte de test.
    ...(integre ? {} : { // page Stripe classique seulement : refusés ou sans effet en ui_mode « elements » (vu le 2026-11-20)
      branding_settings: { display_name: 'Adelem', background_color: '#f3efe7', button_color: '#1b211b', font_family: 'lora', border_style: 'rectangular' },
      custom_text: { shipping_address: { message: 'Livraison offerte en France métropolitaine et à Monaco. Pour une adresse ailleurs en Europe, choisissez « Ailleurs en Europe ». Outre-mer et autres pays : écrivez-nous depuis la page Contact.' } },
    }),
    // Moyens de paiement (2026-11-20/21, Gwen) : carte, Apple Pay, Google Pay, PayPal. Pas de paiement en plusieurs fois (2026-11-22 : Alma refusé par Stripe pour une entreprise individuelle, Gwen écarte Klarna). Link (peu connu en France) masqué ;
    // Amazon Pay, Bancontact et les moyens étrangers exclus. Prix en euros pour tous (pas de conversion automatique).
    wallet_options: { link: { display: 'never' } },
    excluded_payment_method_types: ['amazon_pay', 'bancontact', 'eps', 'ideal', 'giropay', 'p24', 'sepa_debit', 'sofort', 'revolut_pay', 'mobilepay', 'twint', 'satispay', 'billie', 'kakao_pay', 'naver_pay', 'samsung_pay', 'payco', 'kr_card', 'multibanco', 'blik', 'wero', 'mb_way', 'pay_by_bank', 'klarna', 'alma', 'scalapay', 'sequra', 'bizum', 'swish', 'crypto', 'alipay', 'wechat_pay'],
    adaptive_pricing: { enabled: false },
    metadata: { oeuvre: o._id, retour }, // retour : la page /merci-achat y renvoie si le paiement n'a pas abouti
    payment_intent_data: { metadata: { oeuvre: o._id }, description: o.titre },
    phone_number_collection: { enabled: true },
    shipping_address_collection: { allowed_countries: [...PAYS_FRANCE, ...PAYS_EUROPE] },
    shipping_options: [
      { shipping_rate_data: { type: 'fixed_amount', display_name: 'France métropolitaine et Monaco : livraison offerte (Colissimo)', fixed_amount: { amount: 0, currency: 'eur' } } },
      { shipping_rate_data: { type: 'fixed_amount', display_name: 'Ailleurs en Europe (Colissimo)', fixed_amount: { amount: europe * 100, currency: 'eur' } } },
    ],
    // La facture n'est créée par Stripe qu'une fois le paiement réussi : la mention « Payée » est donc toujours vraie.
    // Elle évite qu'un client lise « à régler » sur le modèle de facture standard de Stripe (retour de Gwen, 2026-10-31).
    // Facture (2026-11-20) : mentions obligatoires d'un entrepreneur individuel (nom + « EI », SIRET, RCS, adresse, régime de TVA)
    // et un mot de remerciement. Coordonnées reprises de site-astro/src/data/site.ts (legal) : les mettre à jour aux deux endroits.
    invoice_creation: {
      enabled: true,
      invoice_data: {
        description: 'Facture acquittée : réglée en ligne à la commande. Merci pour votre confiance : cette pièce unique, faite à la main à l’atelier, part chez vous emballée avec le plus grand soin.',
        custom_fields: [
          { name: 'Vendeuse', value: 'Adèle Mette EI (Adelem)' },
          { name: 'SIRET', value: '351 073 457 00035' },
          { name: 'Règlement', value: 'Payée en ligne' },
        ],
        footer: 'Adèle Mette EI · Adelem · 116 rue du Vicariat, 82110 Cazes-Mondenard · SIRET 351 073 457 00035 · RCS Montauban 351 073 457 · TVA non applicable, art. 293 B du CGI · contact@adelem.fr',
      },
    },
  });
  const s = await stripe('checkout/sessions', cle, params);
  chrono('stripe');
  if (!s.ok || !(integre ? s.json.client_secret : s.json.url)) {
    console.error('Stripe', s.status, s.json?.error?.message);
    // Échec : on libère la pièce tout de suite.
    await sanity('mutate/production', token, { method: 'POST', body: JSON.stringify({ mutations: [{ patch: { id: o._id, unset: ['reserve_jusqua', 'reserve_jeton', 'reserve_session'] } }] }) });
    return { erreur: [502, 'Paiement momentanément indisponible', 'La page de paiement n’a pas pu s’ouvrir. Réessayez dans un instant, ou écrivez-nous depuis la page Contact.', retour] };
  }
  // Enregistrement de la session (sert seulement si le visiteur recharge la page) : fait après la réponse quand c'est possible.
  const noter = sanity('mutate/production?visibility=async', token, { method: 'POST', body: JSON.stringify({ mutations: [{ patch: { id: o._id, set: { reserve_session: s.json.id } } }] }) });
  if (plusTard) plusTard(noter); else await noter;
  return { session: s.json, jusqua, jeton: nouveauJeton, montant };
}

const retourSur = (r) => (/^\/oeuvres\/[a-z0-9-]+$/.test(r || '') ? r : '/galerie');
const idPropre = (x) => String(x || '').replace(/[^A-Za-z0-9-]/g, '');

// Page Stripe classique (lien direct, ou visiteur sans JavaScript).
export async function GET(request) {
  const url = new URL(request.url);
  const retour = retourSur(url.searchParams.get('retour'));
  const r = await preparer({ id: idPropre(url.searchParams.get('piece')), retour, integre: false });
  if (r.erreur) return page(...r.erreur);
  return new Response(null, { status: 303, headers: { Location: r.session.url, 'Cache-Control': 'no-store' } });
}

// Page de paiement intégrée (/oeuvres/<pièce>/acquerir) : renvoie le secret de session à Stripe.js.
export async function POST(request, ctx) {
  const t0 = Date.now(); let t = t0; const temps = [];
  const chrono = (nom) => { const n = Date.now(); temps.push(`${nom};dur=${n - t}`); t = n; };
  const corps = await request.json().catch(() => ({}));
  const retour = retourSur(corps.retour);
  const r = await preparer({ id: idPropre(corps.piece), retour, integre: true, jeton: typeof corps.jeton === 'string' ? corps.jeton.slice(0, 64) : null, plusTard: ctx?.waitUntil ? (p) => ctx.waitUntil(p) : null, chrono });
  temps.push(`total;dur=${Date.now() - t0}`);
  const json = r.erreur
    ? { erreur: { titre: r.erreur[1], texte: r.erreur[2], retour: r.erreur[3] } }
    : { clientSecret: r.session.client_secret, jusqua: r.jusqua, jeton: r.jeton, montant: r.montant, moyens: r.session.payment_method_types ?? [] };
  return new Response(JSON.stringify(json), { status: r.erreur ? r.erreur[0] : 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Server-Timing': temps.join(', ') } });
}
