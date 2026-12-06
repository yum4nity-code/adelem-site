import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Images locales (2026-12-01, incident de bande passante Sanity du 25/11) : les photos téléchargées pendant la
// construction (src/sanity/images-locales.ts) sont copiées dans dist/img/, servies par Cloudflare et non plus par Sanity.
const imagesLocales = {
  name: 'adelem-images-locales',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const r = globalThis.__adelemImages;
      if (!r?.fichiers?.size) return logger.info('aucune image Sanity à copier');
      const cible = path.join(fileURLToPath(dir), 'img');
      mkdirSync(cible, { recursive: true });
      for (const [nom, fichier] of r.fichiers) copyFileSync(fichier, path.join(cible, nom));
      logger.info(`${r.fichiers.size} images copiées dans dist/img (${r.telecharges} téléchargées, ${(r.octets / 1e6).toFixed(1)} Mo ; ${r.repris} reprises du cache)`);
    },
  },
};

export default defineConfig({
  site: 'https://www.adelem.fr',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Redirections (pages statiques de renvoi). Herbier retiré du menu le 2026-10-26 : sa page source est gardée en _herbier.
  redirects: { '/herbier': '/a-propos', '/sur-mesure': '/galerie', '/sculptures': '/galerie/sculptures' },
  integrations: [
    // Espace d'administration d'Adèle sur /admin (Sanity Studio, chargé seulement sur cette page).
    sanity({
      projectId: 'b9pobh76',
      dataset: 'production',
      apiVersion: '2025-02-19',
      useCdn: false,
      studioBasePath: '/admin',
    }),
    react(),
    imagesLocales,
    // Pages exclues du sitemap tant qu'elles sont incomplètes (retirer /cgv et /mentions-legales une fois validées)
    sitemap({ filter: (page) => !['/merci', '/cgv', '/mentions-legales', '/admin', '/herbier', '/maquettes', '/outils', '/acquerir', '/stats'].some((p) => page.includes(p)) }),
  ],
});
