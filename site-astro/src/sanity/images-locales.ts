// Images servies par le site lui-même (2026-12-01, suite à l'incident de bande passante Sanity du 25/11).
// Avant : chaque page pointait vers cdn.sanity.io (chaque visiteur consommait le quota Sanity) et chaque construction
// retéléchargeait les photos en grand format, parfois en PNG d'origine (98 % des 100 Go mensuels du plan gratuit).
// Maintenant : à la construction, chaque image utilisée est téléchargée une seule fois, en WebP (ou JPEG quand c'est
// demandé), gardée dans un cache entre deux constructions quand l'hébergeur le conserve, puis copiée dans dist/img/
// par l'intégration d'astro.config.mjs. Cloudflare la sert ensuite gratuitement ; Sanity ne sert plus qu'à l'admin.
// Une image injoignable garde son adresse Sanity d'origine : la construction n'échoue jamais pour une photo.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const HOTE = 'https://cdn.sanity.io/images/';
export const DOSSIER_PUBLIC = 'img';
// Cache à la racine du dépôt (la construction fait « cd site-astro && npm ci », qui efface site-astro/node_modules).
// node_modules/.astro fait partie des dossiers que Cloudflare Workers Builds garde entre deux constructions Astro.
export const DOSSIER_CACHE = process.env.ADELEM_CACHE_IMAGES ?? path.resolve(process.cwd(), '..', 'node_modules/.astro/adelem-images');

type Registre = { fichiers: Map<string, string>; telecharges: number; octets: number; repris: number };
const registre: Registre = ((globalThis as any).__adelemImages ??= { fichiers: new Map(), telecharges: 0, octets: 0, repris: 0 });

// « auto=format » choisit le format selon le navigateur : à la construction il n'y a pas de navigateur, Sanity renvoie
// alors le format d'origine (souvent un PNG de plusieurs Mo). On demande explicitement du WebP (transparence gardée).
const explicite = (url: string) => (/[?&]fm=/.test(url) ? url : url.replace(/([?&])auto=format(&|$)/, '$1fm=webp$2'));
const extension = (url: string) => (/[?&]fm=jpg/.test(url) ? 'jpg' : /[?&]fm=png/.test(url) ? 'png' : 'webp');
const nomDe = (url: string) => `${createHash('sha1').update(url).digest('hex').slice(0, 20)}.${extension(url)}`;

// Chemin du fichier en cache pour une adresse locale « /img/… » (utilisé par les images de partage).
export const fichierCache = (src: string) => (src.startsWith(`/${DOSSIER_PUBLIC}/`) ? path.join(DOSSIER_CACHE, src.slice(DOSSIER_PUBLIC.length + 2)) : null);

async function telecharger(url: string, fichier: string) {
  let erreur: unknown;
  for (let essai = 1; essai <= 3; essai++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const octets = Buffer.from(await r.arrayBuffer());
      writeFileSync(`${fichier}.part`, octets);
      renameSync(`${fichier}.part`, fichier);
      registre.telecharges++;
      registre.octets += octets.length;
      return;
    } catch (e) {
      erreur = e;
      if (essai < 3) await new Promise((ok) => setTimeout(ok, 1500 * essai));
    }
  }
  throw erreur;
}

// Remplace, dans n'importe quelle donnée, chaque adresse d'image Sanity par sa copie locale « /img/… ».
export async function localiser<T>(donnees: T): Promise<T> {
  if (process.env.ADELEM_IMAGES_SANITY === '1') return donnees; // échappatoire : garder les adresses Sanity
  const adresses = new Set<string>();
  const parcourir = (v: unknown) => {
    if (typeof v === 'string') { if (v.startsWith(HOTE)) adresses.add(v); }
    else if (Array.isArray(v)) v.forEach(parcourir);
    else if (v && typeof v === 'object') Object.values(v).forEach(parcourir);
  };
  parcourir(donnees);
  if (!adresses.size) return donnees;
  mkdirSync(DOSSIER_CACHE, { recursive: true });
  const locales = new Map<string, string>();
  const liste = [...adresses];
  const traiter = async (origine: string) => {
    const url = explicite(origine);
    const nom = nomDe(url);
    const fichier = path.join(DOSSIER_CACHE, nom);
    try {
      if (existsSync(fichier)) registre.repris++;
      else await telecharger(url, fichier);
      registre.fichiers.set(nom, fichier);
      locales.set(origine, `/${DOSSIER_PUBLIC}/${nom}`);
    } catch (e) {
      console.warn(`[images] ${url} injoignable (${(e as Error).message}) : adresse Sanity gardée.`);
    }
  };
  for (let k = 0; k < liste.length; k += 6) await Promise.all(liste.slice(k, k + 6).map(traiter));
  const remplacer = (v: any): any => {
    if (typeof v === 'string') return locales.get(v) ?? v;
    if (Array.isArray(v)) return v.map(remplacer);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, remplacer(x)]));
    return v;
  };
  return remplacer(donnees);
}
