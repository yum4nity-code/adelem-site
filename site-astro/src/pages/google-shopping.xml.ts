// Flux produits pour Google Merchant Center (fiches gratuites de l'onglet Shopping), 2026-12-01.
// Une ligne par pièce visible à la vente, régénérée à chaque construction : une pièce vendue ou réservée disparaît
// du flux à la reconstruction qui suit la vente. Adresse à donner à Merchant Center : https://www.adelem.fr/google-shopping.xml
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const echapper = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nombre = (n: number) => String(n).replace('.', ',');
const TYPES = { tableau: 'Tableau en végétaux stabilisés', sculpture: 'Sculpture en grès', fleurs: 'Fleurs stabilisées' } as const;

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.href ?? 'https://www.adelem.fr/').replace(/\/$/, '');
  const absolu = (u: string) => (/^https?:/.test(u) ? u : `${base}${u.startsWith('/') ? '' : '/'}${u}`);
  const pieces = (await getCollection('oeuvres')).filter((o) => !o.data.demo && o.data.statut === 'disponible' && o.data.prix && o.data.photos.length);
  const items = pieces.map((o) => {
    const d = o.data;
    const genre = TYPES[d.type];
    const dims = `${nombre(d.largeur_cm)} × ${nombre(d.hauteur_cm)}${d.profondeur_cm ? ` × ${nombre(d.profondeur_cm)}` : ''} cm`;
    const description = [
      d.histoire?.trim() || d.sous_titre?.trim() || '',
      `${genre}, pièce unique faite main en France${d.matieres.length ? ` (${d.matieres.join(', ')})` : ''}${d.cadre ? `, ${d.cadre}` : ''}. ${dims}. Livraison offerte en France métropolitaine.`,
    ].filter(Boolean).join(' ').slice(0, 4900);
    const [premiere, ...autres] = d.photos;
    return `    <item>
      <g:id>${echapper(o.id)}</g:id>
      <title>${echapper(`${d.titre} · ${genre}, pièce unique`.slice(0, 150))}</title>
      <description>${echapper(description)}</description>
      <link>${base}/oeuvres/${o.id}</link>
      <g:image_link>${echapper(absolu(premiere.src))}</g:image_link>
${autres.slice(0, 10).map((p) => `      <g:additional_image_link>${echapper(absolu(p.src))}</g:additional_image_link>\n`).join('')}      <g:availability>in_stock</g:availability>
      <g:price>${d.prix!.toFixed(2)} EUR</g:price>
      <g:condition>new</g:condition>
      <g:brand>Adelem</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:product_type>${echapper(genre)}</g:product_type>
      <g:shipping><g:country>FR</g:country><g:price>0.00 EUR</g:price></g:shipping>
    </item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Adelem</title>
    <link>${base}</link>
    <description>Pièces uniques Adelem : tableaux en végétaux stabilisés et sculptures en grès</description>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
