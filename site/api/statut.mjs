// État d'un paiement, lu chez Stripe, pour la page /merci-achat (2026-11-22).
// Avec PayPal ou Alma, le client revient sur le site même si le paiement a échoué ou a été annulé :
// la page ne dit « merci » que si Stripe confirme que la session est payée.
// Adresse : /api/statut?session_id=cs_…  →  { etat: 'paye' | 'en_cours' | 'echec' | 'expire' | 'inconnu', retour }
// Ne renvoie rien de personnel (ni nom, ni e-mail, ni montant) : l'identifiant de session suffit à interroger.

const forme = /^cs_(live|test)_[A-Za-z0-9]{10,200}$/;
const retourSur = (r) => (/^\/oeuvres\/[a-z0-9-]+$/.test(r || '') ? r : '/galerie');

function reponse(corps, status = 200) {
  return new Response(JSON.stringify(corps), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

// Traduction de la session Stripe en état lisible par la page.
export function etatDe(session) {
  if (session.status === 'complete') return session.payment_status === 'unpaid' ? 'en_cours' : 'paye';
  if (session.status === 'expired') return 'expire';
  if (session.status === 'open') return 'echec'; // revenu sans payer : annulé chez PayPal, refusé par Alma, carte refusée…
  return 'inconnu';
}

export async function GET(request) {
  const id = new URL(request.url).searchParams.get('session_id') || '';
  if (!forme.test(id)) return reponse({ etat: 'inconnu', retour: '/galerie' }, 400);
  const cle = process.env.STRIPE_API_KEY;
  if (!cle) return reponse({ etat: 'inconnu', retour: '/galerie' }, 503);
  const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${cle}` } });
  const s = await r.json().catch(() => ({}));
  if (!r.ok) {
    console.error('Statut Stripe', r.status, s?.error?.message);
    return reponse({ etat: 'inconnu', retour: '/galerie' }, r.status === 404 ? 404 : 502);
  }
  return reponse({ etat: etatDe(s), retour: retourSur(s.metadata?.retour) });
}
