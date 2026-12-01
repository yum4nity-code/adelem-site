// Réglages de l'accueil saisis dans l'administration (document unique « reglages ») :
// pour l'instant, la photo d'ouverture. En cas d'absence ou d'erreur, l'accueil garde son choix automatique.
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from './env';
import { localiser } from './images-locales';

type Photo = { hotspot?: { x: number; y: number } | null; asset?: { _id: string } | null } | null;

const builder = createImageUrlBuilder({ projectId: SANITY_PROJECT_ID, dataset: SANITY_DATASET });

export async function photoOuvertureSanity(): Promise<{ src: string; position: string; alt: string; oeuvreId: string | null } | null> {
  if (process.env.ADELEM_DEMO === '1') return null;
  try {
    const client = createClient({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      apiVersion: SANITY_API_VERSION,
      useCdn: false,
      perspective: 'published',
    });
    const r = await client.fetch<{ photo: Photo; alt?: string | null; oeuvreId?: string | null } | null>(
      `*[_id == "reglages"][0]{ "photo": photoOuverture{ hotspot, asset-> { _id } }, "alt": photoOuvertureAlt, "oeuvreId": oeuvreOuverture._ref }`,
    );
    if (!r?.photo?.asset) return null;
    const h = r.photo.hotspot;
    return await localiser({
      src: builder.image(r.photo).width(1600).auto('format').quality(82).url(),
      // Le point d'intérêt choisi dans l'administration reste visible quel que soit le recadrage de l'écran.
      position: h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : 'center',
      alt: r.alt ?? '',
      oeuvreId: r.oeuvreId ?? null,
    });
  } catch {
    return null;
  }
}

// Textes sous le titre de chaque rubrique de la galerie (document « textesGalerie »). Vide ou erreur : textes par défaut.
export type TextesGalerie = Partial<Record<'vegetaux' | 'signature' | 'contemporain' | 'deco' | 'noire' | 'sculptures' | 'fleurs', string>>;
let cacheTextes: Promise<TextesGalerie> | null = null;
export function textesGalerieSanity(): Promise<TextesGalerie> {
  if (process.env.ADELEM_DEMO === '1') return Promise.resolve({});
  cacheTextes ??= (async () => {
    try {
      const client = createClient({ projectId: SANITY_PROJECT_ID, dataset: SANITY_DATASET, apiVersion: SANITY_API_VERSION, useCdn: false, perspective: 'published' });
      const r = await client.fetch<TextesGalerie | null>(`*[_id == "textesGalerie"][0]{ vegetaux, signature, contemporain, deco, noire, sculptures, fleurs }`);
      return Object.fromEntries(Object.entries(r ?? {}).filter(([, v]) => typeof v === 'string' && v.trim()).map(([k, v]) => [k, (v as string).trim()]));
    } catch {
      return {};
    }
  })();
  return cacheTextes;
}

// Photos de fond des tuiles de la galerie (champs « fond_… » du document « textesGalerie »).
export type FondsGalerie = Partial<Record<'vegetaux' | 'signature' | 'contemporain' | 'deco' | 'noire' | 'sculptures' | 'fleurs', string>>;
let cacheFonds: Promise<FondsGalerie> | null = null;
export function fondsGalerieSanity(): Promise<FondsGalerie> {
  if (process.env.ADELEM_DEMO === '1') return Promise.resolve({});
  cacheFonds ??= (async () => {
    try {
      const client = createClient({ projectId: SANITY_PROJECT_ID, dataset: SANITY_DATASET, apiVersion: SANITY_API_VERSION, useCdn: false, perspective: 'published' });
      const cles = ['vegetaux', 'signature', 'contemporain', 'deco', 'noire', 'sculptures', 'fleurs'];
      const r = await client.fetch<Record<string, string | null> | null>(`*[_id == "textesGalerie"][0]{ ${cles.map((c) => `"${c}": fond_${c}.asset->url`).join(', ')} }`);
      return await localiser(Object.fromEntries(Object.entries(r ?? {}).filter(([, v]) => typeof v === 'string' && v).map(([k, v]) => [k, `${v}?w=1600&q=80&auto=format`])));
    } catch {
      return {};
    }
  })();
  return cacheFonds;
}
