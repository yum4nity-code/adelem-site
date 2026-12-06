# Journal des décisions

## 2026-09-13

### Base historique
- La V2 parallax est conservée intacte dans `archive/v2-parallax.html`
- Elle reste une référence esthétique et rédactionnelle, pas une base à modifier sans réflexion

### Positionnement provisoire
- Galerie marchande hybride
- Haut de gamme sans prétention
- Identité artiste-artisane
- Désir avant vente, clarté au moment d'acheter

### Règles déjà actées
- Aucun point final dans les titres
- Pas de promotions artificielles
- Prix visibles par défaut
- Œuvres vendues conservées dans les archives
- Homepage immersive, pages d'achat fonctionnelles
- Les sculptures font partie du langage AdeleM

### En attente
- Réponses au questionnaire de 58 questions
- Positionnement définitif
- Gamme et politique de prix
- Cible prioritaire
- Poids du sur-mesure
- Place personnelle d'AdeleM sur le site

## 2026-09-28

### Nouveau site
- Abandon de Lovable : le site est reconstruit en Astro (dossier `site-astro/`), hébergé sur Vercel, déployé depuis la branche `main`
- Direction visuelle retenue par Gwen : « Accrochage » (mur de galerie, œuvres à l'échelle réelle, cartels de musée), mur clair
- Variante « salle sombre » (vert forêt très foncé, pas noir) gardée en option (`site.salle` dans `site-astro/src/data/site.ts`), à faire choisir par Adèle
- Aucune image générée par IA ; vraies photos uniquement, avec retouches de lumière autorisées
- Gwen est directeur de la publication
- Espace d'administration prévu : Sanity (offre gratuite), pour qu'Adèle ajoute œuvres, photos et textes seule
- adelem.fr ne bascule sur le nouveau site qu'avec : 6 vraies œuvres, formulaire de contact actif, mentions légales complètes
- Les œuvres actuellement en ligne sur le nouveau site sont des exemples (`"demo": true`) avec des prix alignés sur le questionnaire (grands formats vers 350 à 690 €)

## 2026-09-28 — Espace d'administration Sanity branché

- Projet Sanity `b9pobh76`, jeu de données `production` (lecture publique). Studio embarqué sur `/admin` (noindex), interface en français.
- Fiche « Œuvre » : photos (la 1re = face, recadrée), titre, disponibilité, prix, dimensions cadre compris ; détails facultatifs (type, année, matières, cadre, provenance, texte, poids, mise en avant accueil).
- Calculé automatiquement : format (≤ 40 cm Petit format, ≤ 70 cm Format signature, au-delà Grand format, sur le plus grand côté), adresse de la page (depuis le titre), recadrage de la vue de face aux proportions réelles.
- Tant qu'aucune œuvre n'est publiée dans Sanity, le site affiche les œuvres d'exemple. Si Sanity est injoignable, la construction échoue et la version en ligne reste en place.
- Mise à jour du site après publication : webhook Sanity → Deploy Hook Vercel (à créer par Gwen).

## 2026-09-28 — Audit technique et alignement sur la doctrine

- Audit du site avec les skills de revue de design et les Web Interface Guidelines (Vercel) : corrections directes de tout ce qui était sans risque et réversible (accessibilité clavier, lien d'évitement, focus, contraste des liens, LCP de la galerie, apostrophes et espaces insécables français dans tout le contenu affiché).
- Palier intermédiaire de la gamme renommé « Moyen format » → **Format signature**, pour correspondre aux 4 paliers du document de doctrine (Petit format / Format signature / Grand format / Sur mesure). Sous-titres doctrinaux ajoutés sous chaque palier sur la page Œuvres, et renvoi vers le sur-mesure en bas de cette page.
- Section « Chez vous » (promesse de photomontage personnalisé) déjà retirée précédemment ; remplacée par une ligne de conseil sur la taille, formulée sans promettre de visuel produit (« nous vous conseillons la taille »), à la demande explicite de Gwen.
- Deux champs facultatifs de la doctrine, absents jusqu'ici, ajoutés à la fiche œuvre (Sanity + site) : **Entretien** et **Certificat / signature particulière**. Volontairement vides par défaut et à remplir par Adèle avec ses propres mots — aucun texte générique inventé, conformément à la règle du projet contre les promesses non vérifiées. Les œuvres d'exemple montrent un rendu possible, texte marqué « d'exemple ».
- Toujours en attente (voir mémoire projet) : Deploy Hook Vercel + webhook Sanity, invitation d'Adèle en Administrateur sur Sanity, adresse et coordonnées manquantes dans les mentions légales, passages à préciser dans les CGV, case de consentement et service d'envoi réel pour le formulaire de contact, décision sur un outil de mesure d'audience.

## 2026-09-28 — Refonte visuelle « Nocturne »

- Gwen a jugé la direction « Accrochage » (mur clair) insuffisamment haut de gamme après avoir comparé le site à des références du luxe (David Zwirner, Trudon, Astier de Villatte, Gagosian). Décision, prise par Gwen en tant que directeur de la publication : bascule vers une identité sombre permanente (« Nocturne »), inspirée de ces références.
- La variante « salle sombre » optionnelle actée le 2026-09-28 (`site.salle`) est abandonnée : au lieu d'un choix laissé à Adèle entre mur clair et mur sombre, le mur sombre devient l'identité unique et permanente du site. Raison : les Web Interface Guidelines et le skill de refonte déconseillent explicitement les sections sombres ponctuelles dans un site par ailleurs clair (effet de patchwork) ; un site cohérent doit trancher entre les deux, pas les faire cohabiter.
- Palette : fond `#1B211B`, texte crème `#ECE9E0`/`#C9C6B8`, accent doré `#C9AF78`, tous vérifiés à plus de 7:1 de contraste (AAA) sur le fond. Signature Adelem existante (`adelem-wordmark-charcoal.svg`) réutilisée en blanc (inversion CSS) à la place d'un texte "Adelem" — solution provisoire en attendant une signature dédiée à la nouvelle direction, à revoir avec Adèle.
- Page d'accueil : nouvelle ouverture avec la signature fixée à l'écran pendant le défilement puis libérée (technique inspirée de Loewe.com), sur une photo d'ambiance tirée d'une œuvre réelle. Décision technique : cette mise en scène utilise toujours une photo rectangulaire ordinaire (jamais un détourage/fond transparent), pour rester compatible avec le circuit réel d'ajout de photos par Adèle dans Sanity, qui ne produit que des recadrages rectangulaires.
- Accès à la « boîte aux idées » (Google Doc partagé) indisponible au moment de cette décision (accès refusé) : la bascule a été faite sur la seule autorisation de Gwen, sans vérification croisée avec une éventuelle idée récente d'Adèle. Gwen en a été informé ; cette refonte reste soumise à sa validation et à celle d'Adèle avant mise en ligne définitive.

## 2026-09-28 — Herbier en vraies photos, bouton d'achat direct, clickabilité

- Boîte aux idées vérifiée avant cette session : toujours vide (aucune entrée d'Adèle au 2026-09-28).
- Les illustrations vectorielles de l'Herbier (jugées trop « bon marché » par Gwen) sont remplacées par de vraies photos macro sous licence libre (Unsplash, usage commercial), composées en petits cadres sobres (mat crème + bois foncé), délibérément plus discrets que les cadres dorés des œuvres uniques.
- Gwen confirme que tout le stock présenté (œuvres, sculptures, trios Herbier) est fait à l'avance, jamais sur commande : un achat immédiat est donc honnête à proposer, contrairement à une fabrication sur devis.
- Ajout d'un champ facultatif **Lien de paiement** (`lien_paiement`) sur les fiches Œuvre et Herbier (Sanity + site) : tant qu'il est vide, seul le formulaire de demande s'affiche (comportement actuel inchangé) ; rempli, un bouton « Acheter — [prix] » apparaît à côté du formulaire. Choix technique : un lien de paiement externe (ex. Stripe Payment Links) plutôt qu'un vrai panier, pour rester dans le budget/complexité du projet ; la création du compte de paiement revient à Gwen ou Adèle (ne peut pas être faite par l'assistant).
- Clickabilité : sur le Mur (œuvres + sculptures) et sur l'Herbier, ajout d'un survol plus marqué (légère mise à l'échelle + ombre approfondie, teinte dorée du titre) et d'un appel discret masqué par défaut (« Voir l'œuvre » / « Découvrir le trio ») révélé au survol/focus. Le recadrage serré et la grille asymétrique déjà suggérés ne sont volontairement pas appliqués au Mur : l'accrochage à l'échelle réelle (chaque pièce à sa vraie largeur relative) est déjà la version « haut de gamme » de ces deux idées et resterait la référence différenciante du site.

## 2026-09-28 — Emballage, livraison mondiale, retours, et matière stabilisée

- Gwen tranche trois points de vente restés en `.todo` dans les CGV : livraison dans le monde entier (Adelem expédie partout) ; chaque œuvre emballée séparément, sauf les triptyques Herbier qui voyagent comme un seul envoi ; frais de retour à la charge de l'acheteur en cas de rétractation.
- Vérifié : c'est légal (art. L221-23 du Code de la consommation) à la seule condition de le dire clairement avant l'achat — ce que fait maintenant la nouvelle page `/livraison`, en plus des CGV.
- Pas de calculateur de frais de port par poids/dimension construit sur le site : chaque œuvre a déjà son propre lien de paiement Stripe (`lien_paiement`), donc son propre tarif de port par zone, configuré une fois par Gwen/Adèle au moment de créer le lien (le champ `poids_kg` existe déjà pour ça). Stripe gère nativement plusieurs tarifs de port par zone dans un même lien de paiement, sans code : construire un vrai calculateur temps réel (API transporteur) serait disproportionné pour un volume de vente artisanal.
- CGV mises à jour (sections 4, 5, 6, 7) avec ces décisions. Restent en `.todo`, faute de réponse à ce jour : régime de TVA (art. 3), pourcentage d'acompte sur-mesure (art. 4-5), délai d'expédition en jours d'une œuvre disponible (art. 6), nom du médiateur de la consommation (art. 9).
- Réassurance sur la matière : une ligne fixe, identique sur toutes les fiches (œuvres non-sculptures + Herbier), juste après la liste des matières, précise qu'il s'agit de végétal stabilisé sans entretien particulier. Objectif : ne jamais dépendre du fait qu'Adèle pense à le préciser au cas par cas. Proposé en plus, non construit à ce stade : une page « Le végétal stabilisé » jumelle de « Cadres anciens », pour qui veut comprendre la technique plus en détail.
- Textes d'exemple du champ « histoire » (Canopée, Clairière, Sous-bois) réécrits comme modèles de ton pour Adèle : geste et matière d'abord, jamais grandiloquent, toujours marqués « texte d'exemple, à adapter ».

## 2026-09-28 — Retrait des mentions vide-grenier/brocante, TVA et délai d'expédition tranchés

- Gwen juge les mentions « vide-grenier » et « brocante » trop kitsch pour le positionnement du site ; « chiné » reste acceptable. Retiré de : provenance et histoire de Clairière, histoire et provenance de Sous-bois, pages Atelier et Cadres anciens, titre et illustration du carnet `cadre-brocante` (renommé `cadre-chine`), et de l'exemple dans le schéma Sanity (champ titre du carnet).
- TVA tranchée : non applicable, art. 293 B du CGI (franchise en base, micro-entreprise). Section 3 des CGV sortie du statut `.todo`.
- Délai d'expédition tranché : 3 à 5 jours ouvrés, souvent moins, avant même de compter le transport. Ajouté aux CGV (section 6) et à la page `/livraison`. Ce délai ne concerne que la préparation/l'envoi depuis l'atelier ; le délai de transport proprement dit continue de dépendre de la destination et s'affiche au moment du paiement (tarifs Stripe par zone).
- Reste en `.todo`, faute de réponse à ce jour : pourcentage d'acompte sur-mesure (art. 4-5), nom du médiateur de la consommation (art. 9) — obligatoire avant la mise en ligne définitive d'une vente en ligne.

## 2026-09-29 — Relecture éditoriale à la lumière de la V2

- Audit V2 (`archive/v2-parallax.html`) contre le site actuel, avec pour règle que le site actuel reste la référence. Boîte aux idées consultée : vide. La V2 fournit l'esprit, pas le skin (Nocturne reste acté).
- Retenu et appliqué : titre de la page Atelier « Artiste, oui / Artisane, surtout » (sur-titre « L'atelier d'Adèle Mette ») ; phrase sur la part artistique (« dans l'œil et dans le choix ») ; étape Composer « … jusqu'à ce que l'ensemble tienne » ; bloc atelier de l'accueil titré « Un vrai travail de main ».
- Adèle ne veut plus de la baseline « La matière du végétal, composée à la main » : retirée de l'ouverture de l'accueil. Point final retiré du titre principal de l'accueil (règle des titres) ; « Tableaux végétaux, pièces uniques » réduit à « Pièces uniques » (montrer avant de catégoriser ; « tableaux végétaux » reste dans les métadonnées).
- On parle du mur, pas du cadre du client : Adèle ne s'interdit pas de travailler dans un cadre apporté, mais ne veut plus en faire mention. Retiré de l'accueil, du sur-mesure, de la galerie, de Cadres anciens et de la page Contact. Titres « Une œuvre pour votre mur » et « Parlons de votre mur ».
- Le nom d'Adèle avait été ajouté sur l'Atelier et les formulaires : **erreur, annulée le jour même**.
- Sur-mesure : Adèle n'est pas enthousiaste pour le moment et ne veut pas de clients aux contraintes démesurées. La page reste en ligne telle quelle en attendant une discussion ; l'étape « une direction proposée avant de composer » n'est pas ajoutée tant que ce fonctionnement n'est pas confirmé.
- Non repris de la V2 : « Le végétal, autrement » (vague) ; « Chaque pièce part des végétaux eux-mêmes » (contredit le site : chaque œuvre part d'un cadre ancien) ; « aucun besoin d'entretien » (trop fort). En réserve, seulement si Adèle s'y reconnaît : « Pas de grand manifeste… », « sans chercher à en faire trop », « simple à vivre, mais jamais banal ». « Le geste avant le discours » et la règle sur le luxe sont inscrits dans la doctrine comme règles d'écriture, pas comme texte visible.
- Signalé : les photos de l'Herbier sont des photos de stock, à remplacer par les vraies pièces d'Adèle avant toute vente.

## 2026-09-29 — Aucun nom propre hors mentions légales

- Règle actée par Gwen : le nom d'Adèle Mette n'apparaît **nulle part** sur le site en dehors des pages légales (mentions légales, CGV). La marque est Adelem, c'est tout. Cela tranche le point « Place personnelle d'AdeleM sur le site », en attente depuis le 2026-09-13.
- Retiré : sur-titre de l'Atelier, formulaires, pages Contact et Merci, pied de page (« Adelem, tableaux végétaux d'Adèle Mette » devient « Adelem »), notes « à adapter avec Adèle » des textes d'exemple, données structurées Google (auteur et fondatrice remplacés par l'organisation Adelem).

## 2026-09-29 — Sur-mesure retiré du site

- Décision de Gwen : tout le sur-mesure est retiré. Raison : le formulaire gratuit (Formspree) ne permet pas d'envoyer une photo du mur, point de départ indispensable d'une demande sur mesure ; et Adèle ne veut pas, en l'état, de demandes aux contraintes démesurées. La façon de le réintroduire reste à réfléchir.
- Retiré : page `/sur-mesure` (redirigée temporairement vers `/galerie`), entrée du menu, bloc de l'accueil, renvoi en bas de la galerie, lien « Imaginer une œuvre dans cet esprit » des œuvres vendues (remplacé par « Voir les œuvres disponibles »), clauses sur-mesure des CGV (acompte, confirmation écrite, exclusion du droit de rétractation art. L221-28).
- Le point « pourcentage d'acompte sur-mesure » des CGV disparaît avec. Reste en `.todo` : le médiateur de la consommation.
- La doctrine garde sa section « Sur mesure » comme cible, non active.

## 2026-09-29 — Première sculpture d'exemple, correctif de débordement

- Sculpture d'exemple « Au vent » ajoutée à la demande de Gwen (`"demo": true`) : photo fournie par Gwen, titre, prix (520 €), dimensions, matières et textes **inventés** pour la démonstration. La photo n'est pas une pièce d'Adèle et a l'aspect d'une image générée : elle contrevient à la règle « vraies photos uniquement » et doit être remplacée avant la mise en ligne définitive.
- Fil d'Ariane des fiches : une sculpture renvoie désormais vers « Sculptures », plus vers « Œuvres ».
- Correctif : le champ caché anti-robots des formulaires débordait et créait un défilement horizontal sur toutes les pages avec formulaire (fiches, contact). Classe `.visually-hidden` renforcée.
- Constat de Gwen, à traiter : le discours du site tourne presque entièrement autour du cadre ancien, ce qui laisse les sculptures sans place dans le récit. Le ton est à revoir avant de développer la partie sculpture.

## 2026-09-29 — Le récit passe du cadre à la main

- Constat de Gwen : tout tournait autour du cadre ancien, ce qui laissait les sculptures sans place. Le cadre reste la signature des tableaux, pas la définition d'Adelem ; le fil commun devient la main et la matière.
- Réécrits : titre de l'accueil (« Tableaux de mousses et de lichens, sculptures, faits à la main »), description du site pour Google, ouverture de l'Atelier (matière d'abord, cadre ensuite pour les tableaux, « Les sculptures naissent du même regard »), étapes Chercher et Préparer (ex-Restaurer), introduction de la page Sculptures (la rareté dite comme une rareté, plus comme une excuse).
- Gwen : ne pas préciser la matière des sculptures (« pas en grès, juste sculptures »). Toute mention du grès retirée du site, y compris sur la sculpture d'exemple.

## 2026-09-29 — Chapitre Sculptures, cartels, témoignages, lieux

- Inspiré du site d'Anne-Laure Pérès (sculptrice), validé par Gwen :
  - **Accueil en chapitres** : après le mur des tableaux, un chapitre « Sculptures » (jusqu'à 3 sculptures disponibles, lien vers la page). Apparaît seulement s'il y a des sculptures disponibles.
  - **Cartels** des murs : le statut passe sur sa propre ligne, en petites capitales (Disponible en doré, Réservée, Collection privée) ; le prix reste à côté des dimensions pour les pièces disponibles.
  - **« Où voir les pièces »** : liste de galeries, dépôts ou expositions, alimentée dans `site.ts` (`lieux`). Invisible tant qu'elle est vide ; n'y mettre que des lieux réels.
  - **Témoignages** : sélection éditoriale sans étoiles ni widget tiers (les widgets reconnus, Trustpilot et autres, imposent badges et étoiles peu compatibles avec le positionnement ; les galeries et artisans haut de gamme n'en affichent pas). Alimentée dans `site.ts` (`temoignages`), invisible tant qu'elle est vide. Mentions exigées par les art. L111-7-2 et D111-17 du Code de la consommation affichées sous la sélection (accord, absence de contrepartie, absence de contrôle, classement chronologique, dates) et dans les mentions légales. Fiche Google Business Profile recommandée comme source complète des avis (`contact.google`), liée sous la sélection. À préciser : délai de publication et durée de conservation.
- Défiscalisation (art. 238 bis AB CGI, prolongé jusqu'au 31/12/2028 par la loi n° 2026-103) : recherche faite, rien publié. L'éligibilité des tableaux végétaux comme « œuvres originales » n'est pas établie ; à présenter seulement avec réserve, si Gwen le décide.

## 2026-09-29 — Défiscalisation dans les CGV, durée des témoignages, certificat

- Défiscalisation (art. 238 bis AB CGI) : ajoutée uniquement dans les CGV (section 9 « Acheteurs professionnels »), avec réserve sur l'éligibilité et mention « information générale ». Pas d'encart ailleurs.
- Adèle propose un certificat d'authenticité avec chaque pièce (document pas encore créé) : mentionné dans cette section des CGV.
- Témoignages : publiés dans le mois suivant leur réception, conservés dix ans (mentions légales).
- Gwen crée la fiche Google Business Profile d'Adelem ; son lien ira dans `contact.google`.

## 2026-09-29 — Boutons d'achat

- Mot retenu : « Acquérir — [prix] » (vocabulaire de galerie ; hypothèse prise faute de réponse de Gwen, facile à changer). Paiement en 3 fois : oui, et annoncé sous le bouton.
- Sous le bouton, une ligne : « Paiement sécurisé, en une fois ou en 3 fois · 14 jours pour changer d'avis ». Affichée seulement quand un lien de paiement existe.
- Nouveau champ facultatif « Livraison en France (€) » (œuvres et Herbier, Sanity + site), affiché sur la fiche ; ailleurs, tarif calculé au paiement.
- Mobile : barre d'achat fixée en bas de l'écran (titre, prix, « Acquérir ») quand on a défilé au-delà du bouton.
- Pièce vendue ou trio épuisé : plus d'impasse, inscription « Être prévenu des prochaines pièces » (via le formulaire Formspree) et lien vers les pièces disponibles.
- Page `/merci-achat` (non indexée) : suite après paiement (emballage, certificat, expédition sous 3 à 5 jours ouvrés, réception). À renseigner comme redirection de chaque lien Stripe.
- Réglages Stripe à faire par Gwen : `docs/stripe-reglages.md` (dont « limiter à 1 paiement » : une pièce unique ne doit pas pouvoir être vendue deux fois).

## 2026-09-29 — Nom Adelem, référencement Google

- Une SARL « ADELEM » existe (SIREN 880 525 407, Rhône, créée en 2020, services administratifs / gestion), sans lien avec Adelem. Une autre, à Paris, est radiée depuis 2024. Aucune **marque** « ADELEM » déposée dans la base INPI (vérifié le 2026-09-29). Recommandation : déposer la marque Adelem à l'INPI dans les classes utiles.
- Le résultat Google actuel (« Galerie d'œuvres végétales et sculptures… créations sur mesure », sans logo) est l'ancienne version Lovable gardée en mémoire par Google : le nouveau site est volontairement non indexé tant qu'il montre des œuvres d'exemple. Il se mettra à jour après l'activation de l'indexation (`PUBLIC_INDEX=true` sur Vercel) et le passage de Google.
- Titre de l'accueil pour Google : « Adelem, tableaux végétaux et sculptures » (au lieu de « … et cadres anciens »). Icône 96 × 96 ajoutée : Google demande une icône d'au moins 48 px, multiple de 48.

## 2026-09-29 — Échelle des sculptures

- Constat de Gwen : sur mobile, une sculpture seule paraissait minuscule (échelle réelle calée pour qu'un tableau de 90 cm tienne à l'écran). Les murs de sculptures (page Sculptures, chapitre de l'accueil) ont désormais leur propre échelle : la pièce la plus haute atteint au moins 330 px, la hauteur d'un grand tableau. Les murs de tableaux gardent l'échelle commune, pour que les formats restent comparables entre eux.

## 2026-09-29 — Année des œuvres

- Demande d'Adèle, validée par Gwen : l'année de création n'est plus affichée pour les pièces disponibles ou réservées (effet « invendu » et, pour du végétal stabilisé, question de l'âge de la matière). Elle reste affichée pour les pièces vendues (archives, continuité du travail), figure sur le certificat et la facture, et reste saisie dans l'administration.

## 2026-09-29 — Nouvelle signature

- Signature manuscrite fournie par Adèle, extraite d'une photo et vectorisée (`public/logo/adelem-signature.svg`), validée par Gwen. Elle remplace l'ancienne dans l'en-tête (150 px de large, la nouvelle étant plus allongée) et sur l'ouverture de l'accueil. L'ancien fichier `adelem-wordmark-charcoal.svg` est conservé dans le dépôt mais n'est plus utilisé.

## 2026-09-29 — Ouverture de l'accueil (mobile d'abord)

- Constat : photo d'ouverture floue et ternie par un voile trop sombre, deux signatures à l'écran (en-tête et ouverture), un écran et demi à faire défiler sur mobile avant la première œuvre.
- Appliqué : en-tête transparent posé sur la photo d'ouverture, sa signature masquée sur l'accueil (une seule signature à la fois) ; voile allégé au centre, plus sombre en haut (menu) et en bas (fondu) ; ombre douce sous la signature ; invitation « Découvrir » en bas ; ouverture raccourcie sur mobile (108 % de la hauteur d'écran au lieu de 140 %).
- Nouveau dans l'administration : **Accueil › Photo d'ouverture** (document unique), avec consigne (verticale, nette, bien éclairée, idéalement une vraie pièce) et point d'intérêt réglable. Sans photo choisie, l'accueil garde le choix automatique.
- Photo d'ouverture d'attente choisie par Gwen : celle de la V2 (mur de bois sombre, pièce végétale encadrée éclairée ; Unsplash, licence libre), chargée directement depuis Unsplash. Ce n'est pas une pièce d'Adelem : à remplacer par une vraie photo via Accueil › Photo d'ouverture.

## 2026-09-29 — Lisibilité du menu sur la photo d'ouverture

- Voile sombre en dégradé sur les 220 px du haut de la photo d'ouverture (indépendant de la photo choisie).
- Menu : caractères en poids 500 et 0,8 rem (au lieu de 400 et 0,72 rem), bouton « Menu » mobile aligné.
- Écartés : bandeau flouté (coupe la photo), recadrage (ne vaut que pour une photo), ombre sous les lettres (gardée en réserve).

## 2026-09-29 — Paiement de test Stripe sur les pièces d'exemple

- Compte Stripe « Adelem sandbox » (mode test) relié via le connecteur Stripe : 4 produits et 4 liens de paiement test créés (Canopée, Clairière, Sous-bois, Au vent), aux prix des fiches.
- Réglages des liens : 1 paiement maximum, adresse de livraison (FR, BE, LU, CH, MC, DE, IT, ES, NL) et téléphone demandés, pas de codes promo, redirection vers /merci-achat, rappel CGV et 14 jours sous le bouton.
- Case « J'accepte les CGV » non activée : Stripe exige d'abord l'URL des CGV dans Paramètres › Informations publiques.
- Pas de tarif de livraison dans les liens de test (montants à fixer).
- Liens posés dans les JSON de démo (champ lien_paiement) : ils disparaissent avec les pièces d'exemple.

## 2026-10-02 — Ouverture de l'accueil « mur de galerie »

- Décision de Gwen : la photo d'ouverture par défaut devient le tableau sous-bois aux arbres rouges, redressé, détouré au ras du cadre et posé sur un mur vert sombre éclairé en galerie (variante « B3 » choisie parmi plâtre blanc, lin et vert sauge). C'est un **photomontage** : le tableau est réel, le mur, l'ombre et la lumière sont reconstitués.
- Mise en page : la signature quitte le centre de la photo et se place au-dessus du tableau, comme le nom de l'artiste sur le mur d'une galerie. Une image portrait dédiée au mobile garde le tableau entier à l'écran.
- Ce mode (`mode: 'mur'` dans `src/data/site.ts`) ne s'applique qu'à la photo par défaut du site. Une photo choisie dans l'administration (Accueil › Photo d'ouverture) garde l'ouverture plein cadre habituelle : la règle « photos rectangulaires ordinaires » pour le circuit d'Adèle reste inchangée.
- Limite connue : photo source en basse définition (1269 × 952) ; à refaire depuis l'original du téléphone ou une nouvelle prise de vue pour la version définitive.
- 2026-10-03 : photo source remplacée par une nouvelle prise de vue de face envoyée par Adèle (2000 × 1500, redressée à 1791 × 1419). Même ratio de cadre (1,262), même emplacement dans les deux montages : la position de la signature est inchangée. Limite de basse définition levée. En attente de validation d'Adèle, comme toute l'identité Nocturne.

## 2026-10-10 — Fiche Œuvre de l'admin sur une seule page

- Constat de Gwen : impossible de trouver où saisir la description, le cadre et les matières. Les champs existaient, mais dans un second onglet « Détails » que l'admin n'ouvre pas par défaut.
- Appliqué : plus d'onglets, une seule page dans l'ordre de saisie : Photos, Titre, Type, Description, Disponibilité, Prix, dimensions, Matières, Le cadre (précisions), Provenance du cadre, Année, Poids, Entretien, Certificat, Lien de paiement, Livraison en France, Mise en avant.
- « Quelques mots sur l'œuvre » devient « Description ». « Le cadre » devient « Le cadre (précisions) », sur deux lignes (bois, style, époque, état, restauration).
- Pour une sculpture, Matières, Le cadre et Provenance du cadre sont masqués (règle : la matière des sculptures n'est pas indiquée). Aucune donnée existante n'est modifiée : mêmes noms de champs.

## 2026-10-10 — Fiches : photo principale + vignettes

- Demande de Gwen : comme une fiche produit, les photos suivantes apparaissent en petit sous la photo principale ; un clic les affiche en grand à sa place. Pour tous les produits.
- Œuvres et sculptures : la vue de face reste à l'échelle réelle ; une autre photo s'affiche entière dans le même cadre (la page ne saute pas). L'ancienne section des grandes photos plus bas est supprimée (doublon).
- Herbier : nouveau champ facultatif « Autres photos » dans l'admin (avec légende). Une photo de détail y prend sa hauteur naturelle (70 % de l'écran au plus), le bandeau du trio étant trop bas.
- Composant commun `src/components/Vignettes.astro`. Sans JavaScript, chaque vignette ouvre la photo. Vignettes Sanity carrées de 240 px (recadrage et point d'intérêt respectés).

## 2026-10-25 — Murs de tableaux : échelle adoucie
- Demande d'Adèle, validée par Gwen : les petits formats (21 × 29 cm) étaient à peine visibles avec l'accrochage à l'échelle réelle.
- Les murs de tableaux (accueil, galerie) n'affichent plus la largeur réelle mais une largeur « adoucie » : 95 × (largeur / 95)^0,3 en cm d'affichage (d'abord 0,55, jugé encore trop petit par Gwen le même soir). L'ordre des tailles est conservé, l'écart est fortement resserré (un 21 cm fait environ les trois quarts d'un 62 cm). Sur téléphone (une œuvre par rangée), chaque tableau occupe au moins 72 % de la largeur de l'écran et son cartel est centré dessous. Les proportions de chaque tableau ne changent pas.
- La mention « présentées à leur échelle réelle » est remplacée par « Dimensions exactes indiquées sous chaque œuvre ». Les murs de sculptures gardent leur échelle locale.

## 2026-10-26 — Photos : recadrage automatique du fond vide
- Incident : Balade d'automne a paru rapetisser sur les murs après une modification dans l'admin. Cause réelle : sa photo de face avait été remplacée par un PNG détouré carré (2500 × 2500, fond transparent), le cadre n'occupant qu'environ 57 % de la largeur. Le titre n'y était pour rien.
- Décision : à chaque construction, chaque photo est analysée (`site-astro/src/sanity/cadrage.ts`). Un fond transparent ou uni (quatre coins de même couleur) est retiré, puis la vue de face est mise aux proportions du cadre en élargissant la zone (sans rogner l'œuvre quand c'est possible). Un recadrage fait dans l'admin reste respecté. Photo non analysable : gardée telle quelle (avertissement dans le journal de construction).
- `sharp` passe en dépendance directe.

## 2026-10-26 — Murs de tableaux : taille d'après le plus grand côté
- Constat (Gwen, sur téléphone) : avec le minimum de 72 % de l'écran, le 21 × 29 (en hauteur) paraissait plus grand que Balade d'automne (62 × 49, en largeur).
- Décision : la taille affichée suit le plus grand côté du cadre, à la puissance 0,35 (référence 95 cm), sur ordinateur comme sur téléphone. Un petit tableau reste bien visible mais plus petit qu'un grand dans les deux sens. Le minimum de 72 % est retiré pour les tableaux et gardé pour les murs de sculptures.
- Repères à 390 px : 62 × 49 ≈ 295 × 233 px, 47,5 × 38 ≈ 268 × 215 px, 21 × 29 ≈ 163 × 226 px. Sur ordinateur : 450 × 356, 410 × 328, 250 × 345.

## 2026-10-26 — Liste de modifications d'Adèle (« ADELEM modifs site »)
- Galerie classée par collection et non plus par taille : Signature (tout cadre ancien, petit ou grand, avec le texte d'Adèle), Cadres contemporains, Déco et cadeaux. Nouveau champ « Collection » dans /admin (Signature par défaut, masqué pour les sculptures). Une rubrique vide n'apparaît pas.
- Menu : mots écrits normalement (« Galerie », « À propos »), même police sur téléphone et ordinateur ; plus de petites capitales espacées.
- Herbier retiré du menu, remplacé par une page À propos (infos générales : végétal stabilisé, entretien, fait main en France, cadres anciens, sculptures, livraison). /herbier renvoie vers /a-propos (redirection Astro dans astro.config.mjs : les redirections de vercel.json ne sont pas appliquées sur ce projet, /sur-mesure y est passée aussi) ; pages Herbier gardées en src/pages/_herbier* (ignorées par Astro) ; le type Herbier reste dans l'admin, rien n'est supprimé.
- Sculptures : le grès est désormais mentionné (page À propos), à la demande d'Adèle. Règle de Gwen (2026-10-26) : on suit les demandes d'Adèle tant qu'elles ne nuisent pas au site.
- En attente d'Adèle : provenance des végétaux, inspiration des sculptures.

## 2026-10-27 — Galerie en trois thèmes, menu sans Sculptures
- Galerie : trois thèmes, avec des liens en haut de page — Végétaux stabilisés (collections Signature, Cadres contemporains, Déco & cadeaux), Sculptures, Fleurs en porcelaine froide. Le thème vient du champ « Type » de l'admin (Végétaux stabilisés / Sculpture / Fleurs en porcelaine froide), la collection du champ « Collection » (visible pour les végétaux seulement). Un thème sans pièce affiche « Les pièces arrivent bientôt. ». La mention « Dimensions exactes… » sous le titre Galerie est retirée (elle reste sous le mur de l'accueil).
- Menu : Galerie, Atelier, À propos, Contact. /sculptures renvoie vers /galerie#sculptures ; page source gardée en _sculptures.astro.
- Titres Galerie, Atelier, À propos à la même taille (classe .titre-page). Atelier : « Artiste, oui / Artisane, surtout » devient une accroche plus petite sous le titre.
- Accueil : l'invitation à défiler (« Découvrir » + trait) n'est plus affichée sur ordinateur (souris), gardée sur téléphone.
- La phrase « matières stabilisées » des fiches ne s'affiche que pour les végétaux (pas pour la porcelaine froide).
- Mise à jour du même jour (Gwen) : pas tout à la suite, une page par menu. /galerie = trois titres (Végétaux stabilisés, Sculptures, Fleurs en porcelaine froide) ; /galerie/vegetaux-stabilises = trois titres (Signature, Cadres contemporains, Déco & cadeaux) ; chaque collection et chaque autre thème a sa page (/galerie/vegetaux-stabilises/signature, …/cadres-contemporains, …/deco-et-cadeaux, /galerie/sculptures, /galerie/fleurs-en-porcelaine-froide), avec ses pièces vendues en bas. Arborescence dans src/data/galerie.ts. Fiche d'œuvre : fil d'Ariane et retour vers sa page de galerie.

## 2026-10-27 — Page Atelier : texte d'Adèle
- Titre « L'atelier » (taille des titres de page) ; « Artiste, oui / Artisane, surtout » à la taille des titres du menu de la galerie (« Végétaux stabilisés »).
- Nouveau texte d'Adèle (document « Atelier »), typographie seule ajustée. Provenance : « végétaux du monde entier, traités en France », reprise dans À propos.
- Les dates des cadres (1850–1970) disparaissent du texte Atelier à sa demande ; elles restent sur À propos et Cadres anciens tant qu'Adèle n'a pas tranché.

## 2026-10-27 — Menus de la galerie : une photo derrière chaque titre
- Chaque titre (Galerie et Végétaux stabilisés) est une tuile posée sur une photo assombrie. Téléphone : la tuile au milieu de l'écran s'éclaire ; ordinateur : au survol.
- Photo choisie : l'œuvre cochée « Photo de la rubrique » dans l'admin (nouveau champ), sinon la plus récente de la rubrique (disponibles d'abord ; sa 2e photo si elle existe, sinon la vue de face).
- Rubrique sans œuvre : image d'ambiance Unsplash (mousse, lichen, mains dans la terre, pétales), servie depuis images.unsplash.com, jamais un objet fini. Remplacée automatiquement dès la première pièce publiée.

## 2026-10-27 — Parcours client : accueil → fiche → rebond
- Photo d'accueil cliquable : elle mène à la fiche de l'œuvre montrée (légende discrète « Titre → »). Photo choisie dans l'admin : nouveau champ « Œuvre montrée sur la photo » (Réglages de l'accueil) ; vide = photo non cliquable. Photo par défaut (photomontage) : Balade d'automne, par son identifiant Sanity (stable même si le titre change).
- Destination tranchée : la fiche de l'œuvre (ni la galerie, ni le paiement direct).
- Fiche : retour visible « ← Rubrique » en haut ; en bas, « Dans la même collection » (3 pièces, complétées par d'autres rubriques si besoin) + liens « Toute la collection … » et « La galerie ».

## 2026-10-27 — Bas de page refait
- Bande de confiance (Pièce unique · Fait main en France · Emballage sur mesure), signature, colonnes Explorer / Acheter / Contact (e-mail, Instagram, formulaire), « © Adelem · Mentions légales ». Espace vide au-dessus réduit.
- « Recevoir les nouvelles pièces » : champ e-mail envoyé par Formspree (même formulaire que le contact). Adèle reçoit un e-mail par inscription ; Formspree conserve les adresses (point de départ de la future newsletter, à monter avec Gwen). Plan gratuit Formspree : 50 envois par mois, tous formulaires confondus.

## 2026-10-27 — Ouverture à Google et mentions légales
- Indexation ouverte (décision de Gwen) : plus de « noindex » par défaut ; PUBLIC_INDEX=false dans Vercel pour la couper. Adresse canonique : https://www.adelem.fr (adelem.fr y redirige), plan du site et robots.txt alignés.
- Mentions légales complètes : adresse 116 rue du Vicariat, 82110 Cazes-Mondenard (fournie par Gwen, message d’Adèle du 28/09), téléphone +33 6 80 37 54 01, « TVA non applicable, art. 293 B du CGI » (confirmé par Gwen), hébergeur Vercel Inc. (vercel.com/legal/privacy-notice).
- Mentions du « triptyque Herbier » retirées des pages Livraison et CGV.
- À faire (Gwen en parle à Adèle) : le titre de l'accueil et le titre Google ne citent pas les fleurs en porcelaine froide.

## 2026-10-27 — Aperçus de partage et données pour Google
- Image de partage par défaut (public/partage.jpg, 1200 × 630) : le photomontage de l'accueil sous la signature, pour toutes les pages sans image propre (accueil, galerie, atelier…).
- Fiches d'œuvres : aperçu 1200 × 630 dédié, l'œuvre entière sur le fond vert du site (les PNG détourés ne sortent plus noirs ou blancs).
- Accueil : données « WebSite » (nom Adelem) pour que Google affiche le nom du site.
- Icône du site (choix de Gwen, 2026-10-27) : image fournie par Gwen — badge « Adelem » en cuivre sur vert, cercle garni de mousse, lichen, écorce et feuillage (public/logo/adelem-badge-vegetal-photo.png), déclinée en 16 à 512 px. Essais écartés : « A » de la signature seul, icônes Canva, badge vectoriel avec mousse dessinée.

## 2026-10-27 — Textes des rubriques modifiables dans l'admin
- Nouveau document unique « Textes de la galerie » dans /admin : un texte par rubrique (Végétaux stabilisés, Signature, Cadres contemporains, Déco & cadeaux, Sculptures, Fleurs en porcelaine froide), affiché sous le titre de la page. Vide = rien n'est affiché ; Signature garde son texte actuel tant que la case est vide. Les retours à la ligne sont respectés.
- Webhook Sanity → Vercel vérifié le 2026-10-27 : aucun filtre (création, modification, suppression de tout document du jeu production) ; les textes de la galerie et la photo d’ouverture relancent donc bien la mise à jour du site. Rien à changer.

## 2026-10-27 — Ouverture de l'accueil en pleine définition (ordinateur)
- Le tableau n'est plus incrusté dans la photo du mur (2560 px de large, tableau à 940 px : flou sur grand écran). Sur ordinateur, le mur seul (public/images/ouverture-mur-fond-desktop.webp, 3840 × 2160, tableau retiré) sert de fond, et le tableau est posé par-dessus depuis sa photo détourée dans l'admin (≈ 1 400 px de cadre, servie par Sanity), avec une ombre portée en CSS. Même place, même taille que l'ancien montage (calcul dans index.astro).
- Téléphone : photomontage d'origine inchangé. Sans photo détourée (photo choisie dans l'admin, ou autre œuvre), retour automatique à l'ancien comportement.

## 2026-10-27 — Netteté des images sur ordinateur (audit des pages)
- Mesuré en ligne (définition de l'image ÷ taille affichée) sur accueil, galerie, rubriques, fiche, atelier.
- Seul défaut corrigible : les vignettes « D'autres pièces » de la fiche (240 px servis pour ≈ 275 px affichés) → vignettes en 640 px.
- Limites qui viennent des photos elles-mêmes (non corrigeables côté site) : certaines photos de détail envoyées dans l'admin sont petites (ex. PNG 1200 px où l'œuvre occupe ≈ 640 px) ; photo de l'atelier en 900 px. Pour plus de netteté : envoyer des photos plus grandes (≥ 2000 px côté œuvre).

## 2026-10-27 — Fond d'ouverture sans marches de couleur (ordinateur)
- Constat : le dégradé du mur avançait par paliers visibles (« banding ») : ≈ 40 teintes de vert seulement, et la compression WebP (42 Ko en 4K) aplatissait les nuances en plaques.
- Correction : dégradé recalculé en précision continue (lissage large, la lumière du mur est inchangée : écart moyen < 0,3 niveau), grain fin + tramage ajoutés, enregistré en JPEG qualité 90 sans sous-échantillonnage des couleurs (≈ 400 Ko), format qui conserve le grain (le WebP l'effaçait, même en qualité 92).
- Fichier : public/images/ouverture-mur-fond-desktop.jpg (l'ancien .webp reste dans l'historique Git). Téléphone inchangé (ne charge pas cette image).
- Même traitement pour l'image du téléphone (public/images/ouverture-mur-mobile.jpg, ≈ 370 Ko) : mur lissé + grain, tableau et ombre de contact gardés pixel pour pixel (zone du cadre x 99–981, y 947–1597 conservée telle quelle).

## 2026-10-27 — Signature d'accueil remontée de 18 px (mobile et ordinateur)
- L'écart signature → cadre (≈ 22 px) était plus petit que cadre → accroche ; la signature paraissait posée sur le cadre. Écart porté à 40 px (index.astro, .hero-mur .marque-hero), taille de la signature inchangée.

## 2026-10-27 — Mode test des paiements Stripe
- Un lien de paiement Stripe de test (buy.stripe.com/test_…) collé dans l'admin n'affiche PAS le bouton « Acquérir » aux visiteurs : ils voient toujours « Demander cette œuvre ».
- Pour tester : ouvrir une fiche avec `?test-paiement` (mémorisé sur l'appareil, mention « Mode test · aucun vrai paiement ») ; `?test-paiement=non` pour revenir à la vue visiteur.
- Un vrai lien (sans « test_ ») s'affiche pour tout le monde, sans rien changer au code : c'est le passage en production.

## 2026-10-27 — Paiements Stripe en mode test (compte « Adelem sandbox »)
- Tarifs de livraison : France 0 € (livraison offerte) ; Europe ≤ 2 kg 25 € ; 2 à 5 kg 30 € ; > 5 kg 50 € (poids emballé de l'admin).
- Un seul lien de paiement par pièce (une pièce unique ne doit pas pouvoir être vendue deux fois) : pays FR, MC, BE, LU, CH, DE, IT, ES, NL ; deux options proposées : « Livraison offerte en France » et le forfait Europe de la pièce. Stripe ne sait pas lier un tarif à un pays sur un lien de paiement : un client européen pourrait choisir l'option France ; message affiché au paiement pour l'éviter, à contrôler à l'expédition.
- Réglages : 1 paiement maximum, téléphone demandé, facture avec « TVA non applicable, art. 293 B du CGI », redirection /merci-achat, message si la pièce est déjà vendue.
- Liens de test collés dans l'admin pour les 4 pièces disponibles ; invisibles des visiteurs (voir « Mode test des paiements »).
- Reste : case CGV obligatoire (URL des CGV à renseigner dans Stripe › Paramètres › Informations publiques), puis refaire produits/tarifs/liens sur le compte réel au moment de l'activation (nouveau SIRET).

## 2026-10-27 — Bouton d'achat : « Acquérir » seul, plus de bouton grisé au retour
- Libellé « Acquérir » sans le prix (le prix est affiché juste au-dessus) — demande de Gwen.
- Bouton grisé après « Précédent » sur téléphone : le survol (:hover) restait collé après le toucher, avec un fond sombre qui rendait le texte illisible. Survol réservé aux souris (`@media (hover: hover)`) et éclairci (#d9d3c6) pour rester lisible ; vérifié sur téléphone simulé (clic, retour) et ordinateur.
- PayPal : non disponible sur le compte Stripe tant qu'il n'est pas activé dans le tableau de bord (Paramètres › Moyens de paiement › PayPal, conditions à accepter par le titulaire du compte) ; impossible par l'API.

## 2026-10-28 — Fiche avec achat en ligne : formulaire de question, barre d'achat

- Constat de Gwen (mobile, mode test) : sous le bouton « Acquérir », le formulaire restait titré « Demander [œuvre] », et la barre d'achat fixée en bas recouvrait le bouton « Envoyer ».
- Décision de Gwen (même jour, après un premier essai qui gardait le formulaire retitré « Une question sur… ? ») : formulaire jugé trop lourd sous le bouton d'achat, d'autant que l'inscription aux nouvelles pièces suit en bas de page. Quand une pièce a un lien de paiement, **plus de formulaire sur la fiche** : seul le lien « Une question sur cette pièce ? » reste, vers `/contact?piece=[titre]`, qui reprend la pièce dans l'objet (« Question : … »), un champ caché et le début du message. Sans lien de paiement, rien ne change (formulaire « Demander [œuvre] »). En mode test, l'affichage suit le mode test.
- La barre d'achat mobile s'efface tant que le formulaire est à l'écran ; elle revient plus bas (suggestions).

## 2026-10-28 — Phrase fixe sur le végétal stabilisé corrigée (demande d'Adèle)

- Adèle : la phrase automatique des fiches était fausse (« à l’abri de la lumière directe ») ; c'est le **soleil direct** qu'il faut éviter, pas la lumière. Elle demande aussi de retirer « courant » après « entretien », et de garder la phrase.
- Nouvelle phrase (fiches œuvres non-sculptures + Herbier) : « Matières naturelles stabilisées : elles gardent forme et couleur sans arrosage ni entretien, à l’abri du soleil direct. »
## 2026-10-28 — Fiche œuvre réorganisée (proposition de Gwen, ajustée) + livraison offerte en France
- Ordre : étiquette-retour « ← Signature · Pièce unique » ; titre ; accroche (sous-titre) ; prix et dimensions sur une ligne ; bouton pleine largeur « Acquérir cette pièce » ; « Livraison offerte en France · Sans arrosage ni entretien » ; « Une question sur cette pièce ? » ; histoire (3 lignes + Lire la suite) ; volets « Matières et dimensions », « Entretien », « Livraison et retours ».
- Gardé le style du site (serif, angles droits, pas de carte arrondie) et la vue du tableau à l'échelle avec ses vignettes.
- Retiré la ligne « Paiement sécurisé… » (Gwen : déjà visible sur la page de paiement).
- Livraison offerte en France validée par Adèle : page Livraison, CGV (art. 3 et 6) et fiche mises à jour. Le champ « Livraison en France (€) » n'est plus affiché.

## 2026-10-28 — Texte « Adelem » d'Adèle sur À propos ; plus aucune date de cadre
- Texte d'Adèle placé en tête de À propos (titre « Adelem », 3 paragraphes). Corrections validées par Gwen : « garantie 10 ans par les fournisseurs » → « au moins 10 ans selon les fournisseurs » (ne pas laisser croire à une garantie Adelem), « terre cuite » → « la terre » (le grès n'est pas de la terre cuite), « vintages » → « anciens ».
- « Ancien » plutôt que « vintage » (plus haut de gamme, cohérent avec la collection Signature) ; Atelier corrigé aussi.
- Adèle craint de devoir prouver l'âge des cadres : une date ou un siècle associé à un objet engage le vendeur (décret n° 81-255) ; « ancien » seul n'en donne pas. Fourchette « 1850 à 1970 » retirée de À propos et Cadres anciens. Règle : aucune date ni siècle sur une fiche sans preuve (étiquette, facture, expertise) ; décrire le cadre plutôt que son âge.

## 2026-10-28 — Pièce réservée
- Plus de gros bouton « Demander cette œuvre » sur une pièce réservée (faux espoir, demandes à refuser). À la place : « Réservée » + prix en petit, inscription « Être prévenu si elle se libère » (sujet du mail : « Être prévenu si « titre » se libère »), lien « Voir les pièces disponibles ». Ni « Livraison offerte », ni question, ni formulaire en bas pour une pièce réservée.
- Dimensions de la ligne prix au format français (47,5 et non 47.5).

## 2026-10-28 — Vente Stripe → pièce « Vendue » automatiquement
- Fonction Vercel `api/stripe-webhook.mjs` (https://www.adelem.fr/api/stripe-webhook) : Stripe l'appelle après un paiement ; signature vérifiée (HMAC, 5 min de tolérance) ; pièce retrouvée par la métadonnée « oeuvre » du lien, sinon (clé restreinte facultative) par l'adresse du lien collée dans l'admin ; statut passé à « vendue » (version publiée + brouillon s'il existe). Le webhook Sanity existant reconstruit le site.
- Secrets uniquement dans Vercel (STRIPE_WEBHOOK_SECRET, SANITY_WRITE_TOKEN, STRIPE_API_KEY facultative), créés par Gwen.
- Testé hors ligne : vente → 2 mises à jour ; signature fausse ou trop vieille → refus ; autres événements et paiements non aboutis ignorés.

## 2026-10-28 — Sculpture démesurée sur téléphone
- Le minimum de 72 % de largeur des murs de sculptures rendait une pièce haute et étroite énorme (plus haute que l'écran). Hauteur plafonnée à 62 % de l'écran (largeur = 62svh × largeur/hauteur) ; testé : 26 × 39 inchangé, 15 × 40 passe de ≈ 790 px à 520 px de haut.

## 2026-10-30 — Collection noire ; Herbier retiré de l'admin
- Admin : « Herbier (petits formats) » retiré du menu et des nouveaux documents (les données restent, rien n'est supprimé). Nouvelle valeur de collection « Collection noire » (œuvres de type tableau) et texte « Collection noire » dans « Textes de la galerie ».
- Site : 4e tuile sous Végétaux stabilisés → /galerie/vegetaux-stabilises/collection-noire (même fonctionnement que les autres ; « bientôt » tant qu'il n'y a pas de pièce).
- Image d'ambiance provisoire : gros plan Unsplash d'un coin de cadre en bois (photo-1634970064884-88918a3be8c8), passé en noir et blanc sombre par filtre CSS. Remplacée automatiquement par la photo de la première pièce de la collection. Aucune photo libre de droits de cadre noir ancien trouvée et vérifiable.
- (2026-10-30) Ordre des collections : Signature, Cadres contemporains, Collection noire, Déco & cadeaux (site et admin). Pages des collections : collection retrouvée par sa clé, plus par sa position.
- (2026-10-30) Fiche œuvre sur ordinateur : la photo s'aligne en haut, au niveau des infos (avant : centrée verticalement, donc trop basse quand le texte est long).

## 2026-10-30 — Page Contact embellie
- Téléphone en chiffres alignés (la serif affichait des chiffres « à l'ancienne » qui montaient et descendaient).
- Colonne gauche : lien « Écrire sur WhatsApp » (wa.me, même numéro), « L'atelier se visite sur rendez-vous, à Cazes-Mondenard (Tarn-et-Garonne) » (validé par Gwen ; à confirmer avec Adèle), carte de correspondance couleur papier : badge végétal Adelem + « Je lis et je réponds moi-même à chaque message. » + signature à l'encre.
- Colonne formulaire : rappel de la pièce quand on vient d'une fiche (?piece=Titre : photo, titre, prix, « ← Revenir à la pièce ») ; sujet en un clic (Une pièce / Un cadeau / Autre chose, champ « objet », « Une pièce » pré-coché depuis une fiche).
- (2026-10-30) Retiré : « L'atelier se visite sur rendez-vous » — pas de visite de l'atelier (Gwen). Ne jamais proposer de visite.
- (2026-10-30) Bas de page épuré : bande de confiance inchangée ; deux blocs (signature + phrase, « Recevoir les nouvelles pièces ») ; une ligne de liens (e-mail · Instagram · Livraison · Conditions de vente · Mentions légales · ©). Colonnes « Explorer » (doublon du menu) et « Écrire à l'atelier » (doublon de l'e-mail) retirées. Contact page : carte plus inclinée (3,5°) et badge agrandi.

## 2026-10-30 — Audit webmaster (sécurité, visibilité, référencement, organisation)
- Corrigé : en-têtes de sécurité sur tout le site (X-Content-Type-Options, Referrer-Policy, X-Frame-Options SAMEORIGIN, Permissions-Policy) ; HTTPS strict (HSTS) déjà fourni par Vercel. Pas de CSP pour l'instant (Studio, Stripe, Formspree, Sanity, Unsplash : à faire en « report-only » d'abord).
- Corrigé : descriptions Google de 150 à 160 caractères (fiches : histoire résumée à un mot entier ; rubriques : texte de la rubrique ou phrase par défaut ; Contact).
- Vérifié : aucun lien interne cassé, un seul titre principal par page, toutes les images ont un texte alternatif, robots.txt et sitemap en place, données structurées (WebSite, VisualArtwork/Offer).
- À faire par Gwen/Adèle : DMARC absent (enregistrement _dmarc dans OVH) ; double authentification sur GitHub, Vercel, Sanity, Stripe, OVH ; médiateur de la consommation (obligatoire avant de vendre, CGV art. 9) ; nouveau SIRET ; fiche Google Business ; sauvegarde régulière de l'admin.
- (2026-10-30) Le projet Vercel lit site-astro/ (pas la racine) : en-têtes déplacés dans site-astro/vercel.json, et la fonction webhook déplacée dans site-astro/api/stripe-webhook.mjs (à la racine elle n'était pas déployée).
- (2026-10-30) Adaptateur Vercel ANNULÉ après mise en ligne : tout le site répondait 404 pendant environ 5 minutes (Vercel publie le dossier « dist » tel quel, réglage du tableau de bord ; l'adaptateur met les pages dans .vercel/output). Site rétabli et vérifié (accueil, contact, rubriques, fiche, admin en 200). À refaire seulement après avoir lu les réglages « Build and Deployment » du projet Vercel.
- (2026-10-30) Contact (ordinateur) : la carte manuscrite descend en bas de la colonne gauche, son bas aligné sur le bas du formulaire (bouton Envoyer), avec ou sans rappel de pièce.
- (2026-10-30) Contact (ordinateur), révisé à la demande de Gwen : carte remise sous les coordonnées ; formulaire resserré (espacements réduits), le champ Message s'allonge pour que le bas du formulaire rejoigne le bas de la carte ; rappel de la pièce déplacé dans la colonne gauche (au-dessus de la carte) pour garder l'alignement.

## 2026-10-30 — Photos de fond des tuiles de la galerie
- Nouvelle section « Photos de fond des tuiles » dans « Textes de la galerie » (admin) : une photo par tuile (Végétaux stabilisés, Signature, Cadres contemporains, Collection noire, Déco & cadeaux, Sculptures, Fleurs), prioritaire sur tout le reste.
- Sans photo choisie : la vue de face de la pièce (nette, recadrée au cadre) au lieu d'une photo de détail (souvent floue ou prise sous verre), puis l'ambiance.
- (2026-10-30) Pièces des tuiles choisies par Gwen (data/galerie.ts, par titre) : Végétaux stabilisés = Balade d'automne ; Sculptures = Rêveuse du soleil levant, haut de la statue en plan large (photo d'origine petite) ; Signature = Cœur de forêt ; Cadres contemporains = Le secret du vieux tronc ; Fleurs : inchangé. Une photo de fond mise dans l'admin reste prioritaire.

## 2026-10-30 — Questions sur une pièce : toujours vers /contact
- « Demander cette œuvre » et « Une question sur cette pièce ? » mènent toujours à /contact?piece=Titre (miniature + « Revenir à la pièce »), y compris pour les pièces sans lien de paiement. Formulaire sous la fiche supprimé (demande de Gwen). Automatique pour toute nouvelle œuvre.

## 2026-10-30 — Animations discrètes (demande de Gwen, 5 idées validées)
- Téléphone : menu « rideau » (fond vert sombre qui descend, mots qui montent un par un ; bouton « Fermer »).
- Fil d’or : trait doré tracé de gauche à droite au survol des liens du menu et du bas de page ; page en cours soulignée en clair.
- Galerie : les pièces apparaissent en fondu au défilement et leur ombre se pose.
- Fiche : loupe ×2,5 sur la photo à la souris (ordinateur uniquement), avec une phrase d’indication.
- Pièce vendue : étiquette « Collection privée » en biais avec pastille rouge (galerie + fiche).
- Tout est désactivé avec « réduire les animations » ; rien n’est caché sans JavaScript.

## 2026-10-30 — Contact tient sans défiler (ordinateur)
- Espaces resserrés, carte un peu plus petite et collée en bas de la colonne : tout est visible jusqu’à la pointe de la carte sur un écran 1920 × 1080 zoomé à 125 %, avec ou sans rappel de pièce.

## 2026-10-31 — « Emballage sur mesure » retiré partout (demande d’Adèle)
- Bandeau du bas : remplacé par « Livraison offerte en France ». Fiches, Livraison, CGV, À propos, merci-achat, descriptions Google : plus de « sur mesure » pour l’emballage.

## 2026-10-31 — Prix affiché = prix atelier + envoi France (calcul automatique)
- Règle (data/prix-envoi.ts) : prix saisi + forfait selon le poids emballé (≤1 kg +13, ≤2 +15, ≤5 +24, ≤10 +35, ≤15 +42, ≤30 +50 ; Colissimo 2026 + emballage), arrondi au 5 € supérieur. Sans poids : estimé par le plus grand côté (≤30 cm 1 kg, ≤50 2 kg, ≤80 5 kg, sinon 10 kg).
- Rétroactif et automatique : le champ Prix de l’admin devient « Votre prix (hors envoi) », avec le prix affiché calculé en dessous et dans la liste.
- Liens Stripe de test : montants anciens, à régénérer au lancement (automatisation prévue). Forfaits Europe Stripe inchangés en attendant la décision d’Adèle.

## 2026-10-31 — Menu rideau : sous-titres et bande de matière
- Téléphone : une ligne en italique sous chaque mot du menu, et en bas une bande de gros plan de mousse/lichen (photo « détail » ou « matière » d’un tableau, au hasard), fondue vers le haut, zoom lent de 20 s. Ne recouvre jamais les liens.

## 2026-10-31 — Menu : retouches
- Bande de matière : « Éclats de bouleau » exclu (reflet dans la vitre).
- Page en cours : trait plus discret (gris, atténué) et plus court (60 % du mot).

## 2026-10-31 — Menu téléphone : toute la ligne cliquable
- Mot + sous-titre dans le même lien, sur toute la largeur, sans espace mort entre les lignes.

## 2026-10-31 — Cause trouvée : Vercel lit site/vercel.json
- Réglages Vercel (vus le 2026-10-31) : Root Directory = site, Framework = Other, pas de surcharge. Le seul vercel.json pris en compte est site/vercel.json (il lance la construction de site-astro et copie dist). Les vercel.json de la racine et de site-astro sont ignorés.
- En-têtes de sécurité ajoutés dans site/vercel.json : nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN, Permissions-Policy, HSTS 1 an.
- Webhook Stripe déplacé dans site/api/stripe-webhook.mjs (fonction Vercel servie par le projet Root Directory = site). Reste à régler par Gwen : variables STRIPE_WEBHOOK_SECRET et SANITY_WRITE_TOKEN dans Vercel, et l’adresse du webhook dans Stripe.

## 2026-10-31 — Option B : paiement créé au clic (go de Gwen)
- « Acquérir » → /api/acheter (site/api/acheter.mjs) : lit la pièce dans Sanity, vérifie disponible + prix + pas déjà réservée, la réserve 31 min (reserve_jusqua, modification atomique ifRevisionID), crée la session Stripe au prix du site (envoi France compris), redirige vers Stripe. Retour annulé → la fiche.
- Livraison : France + Monaco offerte ; « Ailleurs en Europe » = forfait Europe (25/30/50 € selon poids) moins l’envoi France déjà inclus (souvent 6 à 15 €). À valider par Adèle.
- Webhook : passe en vendue et retire la réservation. Plus besoin de créer des liens de paiement par pièce.
- Mode : site.paiement = 'test' (bouton visible seulement avec ?test-paiement) ; 'actif' au lancement.
- Règle de prix dupliquée dans site/api/_prix.mjs ; scripts/verifier-prix.mjs bloque la construction si elle diverge.
- Variable Vercel à créer par Gwen : STRIPE_API_KEY (clé restreinte Checkout Sessions en écriture).

## 2026-10-31 — Facture Stripe : mention « acquittée »
- Le modèle standard de facture Stripe affiche « à régler / Montant dû » même payée. Ajout sur chaque facture : description « Facture acquittée : réglée en ligne à la commande » et champ « Règlement : Payée en ligne » (la facture n’est créée qu’après paiement réussi).
- Au lancement : nom « Prénom Nom EI » (obligatoire aussi pour un auto-entrepreneur), adresse et SIRET sur la facture, les mentions légales et les CGV.

## 2026-11-01 — « signée au dos » → « signée » (demande d’Adèle)
- Inexact pour les sculptures. Fiches (volet Matières) et aide de l’admin : « Pièce unique, signée. » pour tout.

## 2026-11-01 — Carnet d’atelier en vignettes (demande d’Adèle)
- Grille « auto-fill » de vignettes d’au moins 320 px : 3 par rangée sur ordinateur, 2 sur tablette, 1 sur téléphone. Une entrée seule reste une vignette (environ 400 px de large sur ordinateur) au lieu d’une grande photo. Remplace la grille fixe à 2 colonnes du même jour.

## 2026-11-01 — Carnet d'atelier : vignette à gauche, plusieurs photos par entrée

- À la demande d'Adèle (via Gwen) : chaque entrée du carnet s'affiche sur une ligne, petite photo à gauche et texte à droite ; un clic agrandit la photo. Remplace la grille de vignettes (3 par rangée) du même jour.
- Admin : nouveau champ « Photos » (plusieurs photos, glisser pour l'ordre). L'ancien champ « Photo » reste pour les entrées déjà saisies et n'apparaît que s'il est rempli ; il passe en tête des photos.

## 2026-11-01 — Page de paiement intégrée sur adelem.fr (go de Gwen)
- « Acquérir » ouvre /oeuvres/<pièce>/acquerir : à gauche la pièce (photo, cartel, prix envoi compris, engagements, heure de fin de réservation), à droite le formulaire Stripe intégré (Embedded Checkout, ui_mode embedded_page) dans une carte crème. Le client ne quitte plus le site. Téléphone : pièce en bandeau compact au-dessus.
- /api/acheter en POST renvoie le secret de session ; le GET (page Stripe classique) reste pour les navigateurs sans JavaScript.
- Le visiteur qui revient (retour arrière, rechargement) retrouve sa réservation et sa session : jeton gardé dans son navigateur, seule son empreinte SHA-256 est stockée (reserve_jeton, reserve_session), la base étant publique.
- Clé publique Stripe dans site.ts (stripePublique), à passer en pk_live au lancement.

## 2026-11-01 — Paiement : réservation mise en avant
- Encadré doré sous le prix : « Réservée pour vous », temps restant (30 min annoncées, mis à jour toutes les 15 s), heure de fin, « Pendant ce temps, personne d’autre ne peut l’acquérir ». Version compacte sur téléphone. À expiration : « Réservation terminée », invitation à recharger. Photo réduite pour que l’encadré soit visible sans défiler.
- PayPal : à activer au lancement dans Stripe (Moyens de paiement), aucun changement de code (le formulaire intégré l’affiche automatiquement).

## 2026-11-01 — Paiement : « 14 jours pour changer d’avis » retiré de la page (Gwen)
- Le droit de rétractation reste obligatoire et figure dans les CGV ; la page de paiement porte « En validant le paiement, vous acceptez les conditions de vente » (lien /cgv) sous le formulaire.
- Fiche (volet « Livraison et retours ») : mention des 14 jours retirée aussi. Elle reste dans les CGV (obligatoire) et sur la page Livraison.

## 2026-11-01 — « France métropolitaine » partout (Gwen)
- Bandeau du bas, fiches, page de paiement, Livraison, CGV, description Google, et formulaire Stripe (« France métropolitaine et Monaco : livraison offerte » ; message : outre-mer et autres pays sur demande via Contact). Stripe : FR = métropole + Corse ; les DOM ont leurs propres codes pays et ne sont pas proposés.
- Livraison/CGV/fiches : « un supplément selon le poids du colis » au lieu des montants 25/30/50 €, qui ne correspondaient plus au supplément réellement facturé (forfait Europe moins l’envoi France inclus).

## 2026-11-01 — À propos : textes d’Adèle
- « Le végétal stabilisé » : « Ce n’est pas du plastique ni de la soie ou du tissu » (le séché est du vrai végétal).
- « L’entretien » : ajout du sèche-cheveux sur froid, à puissance minimale.

## 2026-11-01 — Carnet d’atelier : version A validée par Adèle
- Grille de vignettes (3 par rangée sur ordinateur) ; au toucher, la pensée s’ouvre en grand (flèches, glissement, Échap). Ordinateur : photo à gauche, date, nom et texte à droite. Téléphone : photo à gauche, date et nom à droite, texte sous la photo. Une seule photo affichée par pensée (la première). Page de maquettes supprimée.

## 2026-11-01 — Carnet : publication programmée

- Une pensée datée dans le futur reste cachée et apparaît ce jour-là (heure de Paris). Filtre dans `site-astro/src/sanity/carnet.ts`.
- Le site est reconstruit chaque matin par `.github/workflows/publication-quotidienne.yml` : chaque matin, s’il existe une pensée datée du jour, un petit commit relance Vercel. Aucun secret nécessaire.
- Aide sous le champ Date dans l'admin. Demande d'Adèle.

## 2026-11-01 — Photo atelier

- Photo de banque d’images (main sur mousse) remplacée par une vraie photo de la main d’Adèle tenant une fougère pourpre (accueil + page Atelier). Ancienne gardée dans `docs/archives-images/`.

## 2026-11-01 — Atelier Instagram

- Page outil non référencée `/outils/instagram` (noindex, hors sitemap, Disallow robots) : carrousel 3:4 d’"'une pièce (couverture pièce entière + titre, photos recadrables, extrait de l’"histoire,- 2026-11-01 : outil Instagram — bouton « Copier le lien de la pièce » (autocollant Lien des stories) et QR code optionnel sur la fiche finale (petit carré crème, mène à la fiche de la pièce ; testé lisible).
- 2026-11-01 : fiches des pièces — icône de partage seule (flèche Apple sur iPhone/Mac, trois points ailleurs) à droite des dimensions ; menu de partage natif sur téléphone, sinon « Lien copié ». Pas de Pinterest pour le moment.
- 2026-11-01 : aperçus de partage des fiches — description commençant par le prix (ou « Collection privée » / « Réservée ») · Pièce unique · Livraison offerte en France métropolitaine ; pièces verticales avec 2 photos ou plus : image composée vue de face + gros plan (/partage/<id>.jpg, générée à la construction, sans blocage si une photo manque).
- 2026-11-01 : rétractation précisée (inquiétude d'Adèle sur les renvois « pour rien ») — Livraison et CGV art. 7 : prévenir par écrit sous 14 j, renvoi sous 14 j après, à la charge et sous la responsabilité de l'acheteur (suivi et assuré conseillé), retenue possible pour dépréciation (L221-23), remboursement au plus tard 14 j après la demande, différable jusqu'à réception ou preuve d'expédition (L221-24). Le droit lui-même (L221-18) reste obligatoire. Titre « Eclat de prune » corrigé en « Éclat de prune » dans l'admin.
- 2026-11-01 : galerie — « Disponible » remplacé par « Découvrir la pièce → » (doré, la flèche avance au survol) ; « N photos » sous le cartel quand il y en a plusieurs ; sur tactile la pièce s'enfonce légèrement au toucher. Aperçu de partage des pièces verticales : la pièce au centre (carré sûr pour les miniatures WhatsApp), gros plans de part et d'autre.
- 2026-11-01 : tuiles de la galerie — une pièce cochée « photo de rubrique » dans l'admin passe désormais avant la pièce fixée dans le code (Sculptures : Douce attente, montrée entière, à la place de Rêveuse du soleil levant).
- 2026-11-01 : nouveau champ facultatif « Poids de la pièce (kg) » (œuvre seule), affiché dans « Matières et dimensions » ; distinct du poids emballé qui sert au prix d'envoi. Douce attente : 3 kg.
- 2026-11-01 : fiche — photo principale plafonnée à 72 % de la hauteur d'écran (Rêveuse du soleil levant, 6 × 26 cm, faisait 4 écrans de haut sur téléphone).
- 2026-11-02 : outil Instagram — 5 hashtags maximum par légende (limite d'Instagram), choisis par type de pièce ; sculptures sans hashtag « végétal » ; #cadreancien réservé à la collection Signature.
- 2026-11-02 : outil Instagram sur ordinateur — bouton de partage masqué (Windows/Mac ne proposent pas Instagram) ; après « Télécharger les images », lien « Ouvrir Instagram → » et mode d'emploi. Téléphone inchangé.
- 2026-11-02 : admin — « Bilan des ventes » : valeur des pièces en vente (disponibles + réservées) et vendues, au prix du site et au prix d'Adèle, avec la liste des pièces.
- 2026-11-02 : préparation du passage à Cloudflare Pages (Vercel Hobby interdit l'usage commercial) — fonctions Cloudflare dans site/functions qui réutilisent site/api (aucune duplication), site-astro/public/_headers, site/wrangler.toml ; pages construites au format fichier (galerie.html) pour garder des adresses sans « / » final sur les deux hébergeurs. Testé : Cloudflare en local (pages, en-têtes, webhook signé) et aperçu Vercel avec les vraies pièces. Reste : compte Cloudflare (Gwen), clés, déclencheur Sanity, webhook Stripe, DNS OVH.
- 2026-11-02 : Cloudflare a créé un « Worker » (et non un projet Pages) : configuration adaptée — wrangler.jsonc à la racine (pages statiques site-astro/dist, /api/* vers site/worker.mjs qui réutilise site/api), adaptateurs Pages retirés. Testé en local (pages, adresses sans « / », en-têtes, 404, webhook signé). Projet Cloudflare « adelem », dépôt yum4nity-code/adelem-site, construction « npm run build » puis « npx wrangler deploy ».
- 2026-11-02 : CGV — retrait du bandeau jaune « Brouillon » et du surlignage du médiateur (sa mère partage le site) ; mention neutre « adhésion en cours » jusqu'à l'inscription CM2C.

## 2026-11-06 — Fiche pièce sur téléphone, vignettes, texte d'emballage
- Téléphone : photo plafonnée à 46 % de l'écran (et écran − 350 px), marges resserrées → l'œuvre, son nom et son prix tiennent sur le même écran (testé iPhone SE, iPhone 13, Pixel 7).
- Vignettes toujours sur une seule ligne : la rangée défile au doigt, fondu sur le bord quand il y a d'autres photos.
- Emballage : texte de la mère, mot pour mot : « Chaque pièce est emballée avec le plus grand soin, expédiée quand cela est possible dans des cartons recyclés par souci écologique. » (Livraison, À propos ; CGV adaptées). « Voyage seule » retiré partout. Description de la page Livraison corrigée (« monde entier » → hors Europe sur devis).

## 2026-11-06 — Atelier : renvoi vers le carnet
- Phrase d'Adèle ajoutée après « …le cœur du travail reste artisanal. » (sa 1re proposition) : « Pour découvrir mes réflexions, mon travail en cours au fil des jours, en bas de page, suivre : carnet d'atelier. » — « carnet d'atelier » est un lien vers /atelier/carnet. Sa 2e proposition (juste « CARNET D'ATELIER en bas de page ») reste possible si elle préfère.

## 2026-11-07 — Bouton de partage : secours si le menu du téléphone ne s'ouvre pas
- Signalé par Gwen sur Android : rien ne se passait au toucher. Le code fonctionne (testé sur ordinateur et en émulation Pixel 7), mais si le menu de partage du téléphone échoue, l'erreur était avalée en silence. Désormais : annulation → rien ; autre erreur → lien copié avec « Lien copié ».

## 2026-11-09 — Search Console « Exclue par la balise noindex »
- Cause : les pages /oeuvres/…/acquerir (étape d'achat, volontairement non indexées) figuraient dans le plan du site. Google signalait la contradiction. Elles sont retirées du plan du site ; elles restent non indexées, c'est voulu. Les autres pages en noindex (merci, CGV, outils, 404, mentions légales tant qu'incomplètes) sont aussi volontaires et déjà hors du plan du site.

## 2026-11-10 — Bouton du menu (téléphone) : trois traits qui se croisent
- Le mot « Menu » / « Fermer » est remplacé par trois traits fins (couleur du texte) qui glissent en croix à l'ouverture, comme sur pqhaus.com (demande de Gwen). Libellé lu par les lecteurs d'écran : « Ouvrir le menu » / « Fermer le menu ». Animation coupée si l'appareil demande moins de mouvement. Revenir au mot : restaurer le bouton dans Base.astro.

## 2026-11-19 — Nouveau SIRET après transfert de l'entreprise d'Adèle
- Formalité Guichet unique J00301810776 validée le 2026-11-19 (INSEE, CMA, greffe) : établissement transféré à Cazes-Mondenard, nom commercial ADELEM, activité principale « créations artisanales en végétaux stabilisés » + vente par internet (activité commerciale → inscription au RCS).
- Mentions légales et CGV : SIRET 351 073 457 00027 → 351 073 457 00035 (l'ancien établissement est fermé). Nouvelle ligne RCS : « Immatriculation en cours » tant que la mention exacte du Kbis n'est pas reportée dans `legal.rcs` (site-astro/src/data/site.ts). Adresse et mention TVA (art. 293 B) étaient déjà à jour.

## 2026-11-19 — Matière des sculptures
- Remarque d'une cliente (Cathy, via contact) : la matière des sculptures n'apparaissait pas dans « Matières et dimensions ». Le champ « Matières » de l'admin, masqué pour les sculptures depuis la consigne « pas de matière » (levée le 2026-10-26 pour le grès), est rouvert pour elles. Adèle le remplit ; affichage automatique sur la fiche.

## 2026-11-19 — Formulaire de contact en erreur
- Constat : une cliente a eu « Le message n'a pas pu être envoyé » ; Formspree n'affiche que 5 envois sur 30 jours (pas de dépassement de quota) et aucun message de contact réussi depuis le retour en formule gratuite (13/10), alors que l'inscription du bas de page (sans champ _next) fonctionnait le 27/10.
- Cause retenue : le champ caché _next (redirection personnalisée, fonction payante de Formspree) dans le formulaire de contact et dans « Être prévenu ». Retiré ; la redirection vers /merci est faite par le script de la page ; « Être prévenu » passe aussi par un envoi sans quitter la page.

## 2026-11-20 — RCS
- Extrait Kbis du 19/11/2026 reçu : immatriculation « 351 073 457 R.C.S. Montauban », nom commercial ADELEM, établissement 116 rue du Vicariat, Cazes-Mondenard, début d'activité 26/10/2026. Mention « RCS Montauban 351 073 457 » ajoutée aux mentions légales et aux CGV (remplace « Immatriculation en cours »). SIRET …00035 inchangé (le Kbis n'affiche pas le SIRET ; à confirmer sur l'avis de situation INSEE si besoin).

## 2026-11-20 — Harmonisation des textes courts des fiches (Sanity)
- Règle : majuscule initiale puis minuscules (y compris après virgule entre matières), « À » accentué, pas d'espace ni de point final, « … ».
- Typographie : matières des 3 sculptures (« Grès, patine… »), cadres Balade d'automne / L'arbre aux fleurs framboises / Le secret du vieux tronc / Un vase singulier, « Grès émaillé » (Rêveuse), « amarante… » (Cœur de forêt).
- Formulation (validée par Gwen) : « À poser ou à accrocher » (Le tronc habité, Éclat de prune) ; « Cadre contemporain en bois, bords et angles arrondis » (Cascade d'amarante) ; L'arbre aux reflets de prune : cadre « Cadre ancien » sorti des matières ; Balade d'automne : matières en deux étiquettes ; Rêveuse : sous-titre « Grès émaillé, cuit à plus de 1 100 °C » ; titre « Là où le temps s'arrête » (majuscule).
- Non renseignés (à compléter par Adèle) : cadre/matières de Couronne prune, Un automne en miniature, Éclats de bouleau, Entre les branches.

## 2026-11-20 — Sélection de l'accueil
- Avant : les 5 derniers tableaux ajoutés (d'où 3 petits formats 12 × 17 en tête).
- Maintenant : les pièces cochées « Mettre en avant sur la page d'accueil » (tableaux ou sculptures, 5 au plus), rangées par le nouveau champ « Place sur l'accueil » ; sans case cochée, les plus grands tableaux disponibles. Aucune pièce en double sur la page (œuvre de la photo d'ouverture exclue de la grille ; bloc Sculptures et pièce vedette sans les pièces déjà montrées).
- Sélection choisie par Gwen (« B avec une sculpture », sans doublon) : 1 Cœur de forêt, 2 Entre les branches, 3 Ado à la capuche, 4 Couronne prune, 5 Éclat de prune (Balade d'automne reste la photo d'ouverture).

## 2026-11-20 — Haut de l'accueil et porcelaine froide
- L'accroche « La nature entre chez vous » est conservée (Gwen). La légende de la photo d'ouverture passe sous l'accroche, centrée : « Balade d'automne · 62 × 49 cm  VOIR LA PIÈCE → » (avant : seule dans le coin bas droit, et lue avant l'accroche).
- Fleurs en porcelaine froide masquées tant qu'aucune pièce de ce type n'existe : tuile de la galerie, description de la galerie, mention du pied de page, page /galerie/fleurs-en-porcelaine-froide (plus générée, donc absente du plan du site). Le type reste dans l'admin : tout réapparaît automatiquement à la première pièce publiée. Le récit d'Adèle (À propos) qui évoque ses débuts en porcelaine froide est gardé tel quel.
- Titre de la sélection de l'accueil (option A, Gwen) : « Une sélection de l'atelier », petite ligne « Tableaux végétaux et sculptures · pièces uniques, faites à la main » (remplace « Tableaux de mousses et de lichens, sculptures, faits à la main » / « Pièces uniques »).
- Haut de l'accueil, version finale (Gwen) : accroche « La nature entre chez vous » au-dessus du cadre (la signature remonte d'autant) ; sous le cadre, cartel « Balade d'automne · 62 × 49 cm » puis lien « Voir la pièce » au style des autres liens du site. La photo reste cliquable en entier.

## 2026-11-20 — Stripe réel
- Compte Stripe activé en production (entreprise d'Adèle, SIRET 351 073 457 00035). Webhook réel : https://www.adelem.fr/api/stripe-webhook (checkout.session.completed, checkout.session.async_payment_succeeded). STRIPE_API_KEY et STRIPE_WEBHOOK_SECRET remplacés dans Vercel (Production) par Gwen ; Cloudflare à faire au moment de la bascule.
- Clé publique pk_live dans site.ts. Achats toujours réservés au mode test sur l'appareil (site.paiement = 'test') tant que l'adhésion CM2C n'est pas faite ; le bandeau affiche alors « Accès réservé · paiement RÉEL » (et non plus « Mode test ») puisque les clés sont réelles.
- Facture Stripe complétée (2026-11-20) : champs « Vendeuse : Adèle Mette EI (Adelem) », « SIRET », « Règlement : Payée en ligne » ; pied de page avec nom + EI, adresse, SIRET, RCS Montauban, mention TVA 293 B, contact ; description avec un mot de remerciement. Paramètres validés sur le compte de test (session créée sans erreur).

## 2026-11-20 — Bascule de l'hébergement vers Cloudflare
- Zone adelem.fr créée sur Cloudflare (offre gratuite) ; les 14 enregistrements OVH recopiés et vérifiés un à un (MX, SPF, DMARC, 2 DKIM ovhmo-selector-1/2, SRV _autodiscover, vérification Google, ftp). Messagerie toujours chez OVH (enregistrements en « DNS only »).
- Serveurs DNS changés chez OVH : grannbo.ns.cloudflare.com / ridge.ns.cloudflare.com (anciens dns111/ns111.ovh.net). DNSSEC OVH désactivé par Gwen (à réactiver plus tard côté Cloudflare si voulu). Zone « Active » le jour même.
- Secrets du Worker « adelem » ajoutés par Gwen (STRIPE_API_KEY nouvelle clé « cloudflare », STRIPE_WEBHOOK_SECRET, SANITY_WRITE_TOKEN nouveau jeton « cloudflare ») ; l'ancienne clé Stripe et l'ancien jeton Sanity servent encore à Vercel, à révoquer une fois Vercel abandonné.
- www.adelem.fr : CNAME vers Vercel supprimé, domaine personnalisé du Worker. adelem.fr : enregistrement A factice 192.0.2.1 proxifié + règle de redirection 301 https://adelem.fr/* → https://www.adelem.fr/${1} (paramètres conservés) ; « Always Use HTTPS » activé (http → https).
- Vérifié : 32 pages du plan du site en 200, images OK, 404, robots.txt, redirections adelem.fr et http, webhook Stripe (refuse une signature invalide, donc secret présent). Paiement réel non testé (test d'achat prévu avec Gwen).
- À faire : le webhook Sanity appelle encore le Deploy Hook Vercel → remplacer par le Deploy Hook Cloudflare (Settings › Builds), sinon les publications d'Adèle ne mettent plus le site à jour.
- Constat : le webhook Sanity appelle déjà le Deploy Hook Cloudflare (« sanity - deploy hook »). Sa construction de 12:57 UTC a échoué sur une coupure réseau en téléchargeant une photo pour l'image d'aperçu /partage/le-secret-du-vieux-tronc.jpg. Correctif : 3 essais (30 s max chacun) par photo ; si la photo principale reste injoignable, l'image d'aperçu générale (partage.jpg) est servie au lieu de faire échouer toute la mise à jour.
- Messagerie vérifiée après bascule : mail reçu sur contact@adelem.fr (Gwen, 2026-11-20).

## 2026-11-20 — Médiateur, hébergeur, mesure d'audience
- Adhésion au CM2C payée par Gwen (48 €, 3 ans, 2026-11-20). CGV § 10 : « CM2C (Centre de la médiation de la consommation de conciliateurs de justice), 49 rue de Ponthieu, 75008 Paris — saisine en ligne sur www.cm2c.net » (coordonnées : liste européenne des organismes de médiation, rapport 2025 du CM2C). Le mail de confirmation du CM2C reste à vérifier (adresse identique).
- Mentions légales : hébergeur = Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107 (politique de confidentialité Cloudflare, section 19) ; remplace Vercel.
- Vercel Web Analytics retiré (ne fonctionne plus hors de Vercel). Mesure d'audience = statistiques de l'hébergeur (Cloudflare, sans cookie ni script). Texte des mentions mis à jour, avec la mention des cookies strictement nécessaires de Stripe sur la page de paiement.

## 2026-11-20 — Supplément Europe recalculé sur les vrais tarifs
- Remarque de Gwen : 6 € de supplément Europe pour Balade d'automne (5 kg) paraissait trop bas. Exact selon l'ancienne règle provisoire (forfait 30 € − 24 € d'envoi France inclus), mais cette règle ne reposait sur aucun tarif réel et sous-estimait fortement au-delà de 5 kg (ex. 15 kg : 8 € au lieu de ~36 €).
- Nouvelle règle (site/api/_prix.mjs) : supplément = Colissimo International UE/Suisse − Colissimo France domicile, tarifs en ligne 2026 relevés sur laposte.fr le 2026-11-20, arrondi à l'euro supérieur : ≤1 kg 10 €, ≤2 kg 11 €, ≤5 kg 12 €, ≤10 kg 22 €, ≤15 kg 36 €, ≤30 kg 49 €. L'emballage reste couvert par l'envoi France compris dans le prix. Balade d'automne : 6 € → 12 € (coût réel ≈ 28,59 € + emballage, couvert par 24 + 12 €).
- Les textes du site (« supplément selon le poids du colis, affiché au paiement ») restent justes. À faire valider par Adèle comme l'ancienne.

## 2026-11-20 — Bouton d'achat visible sans défiler sur téléphone
- Demande de Gwen : sur téléphone, pour chaque pièce, « Acquérir cette pièce » visible en entier sans faire défiler. Mesure sur le site réel (393 × 740) : 10 pièces sur 17 dépassaient (jusqu'à 120 px), la marge fixe de 350 px ne tenant pas compte des titres longs, sous-titres et de la mention de test.
- Correctif : un script calcule la hauteur maximale de la photo d'après la position réelle du bas du bouton (marge 14 px, photo jamais sous 150 px) ; recalcul après chargement des polices et au changement de largeur. Sans script, le plafond CSS (46 % de l'écran) reste la valeur de départ.
- Complément : deuxième passe du calcul (la largeur dépend de la hauteur) et resserrage sur petits écrans (hauteur ≤ 700 px : marges, titre 2rem, prix 1,5rem, vignettes 50 px). Vérifié en émulation mobile (Playwright, données réelles des 17 pièces disponibles) : 17/17 en 393×740, 390×664, 360×640 et 375×553 (iPhone SE) en mode public ; en mode test, seules 2 pièces dépassent sur le plus petit écran (375×553), ce que les visiteurs ne voient pas.

## 2026-11-20 — Nouvelle page de paiement (formulaire Adelem)
- Demande de Gwen : Link inconnu en France, ajouter PayPal, page « mal agencée » ; « construis-le en moderne ». Le formulaire Stripe tout fait (Embedded Checkout) ne permettait de changer ni l'ordre ni la disposition.
- Remplacé par un formulaire construit avec les éléments Stripe (Checkout Sessions, ui_mode « elements », Stripe.js « clover ») : 1) récapitulatif (bandeau repliable sur téléphone, colonne avec total sur ordinateur) ; 2) paiement express (Apple Pay, Google Pay, PayPal) en tête quand disponible ; 3) coordonnées (e-mail, téléphone) ; 4) adresse avec suggestions, le pays choisit seul le tarif (France/Monaco offerte, Europe + supplément) ; 5) carte bancaire et Klarna ; bouton « Payer 245,00 € » mis à jour en direct ; garanties et CGV. Couleurs et polices du site.
- Session : wallet_options.link = never ; Amazon Pay, Bancontact et moyens étrangers exclus ; adaptive_pricing désactivé (prix en euros). Facture, réservation 30 min, webhook « vendue » inchangés. La page Stripe classique (lien sans JavaScript) reste en secours.
- Vérifié sur le site avec une session du compte de test (aperçu #cs=…&pk=…, sans réservation) : affichage ordinateur et téléphone, passage France → Allemagne (+12 €, total 257 €), messages d'erreur, e-mail et téléphone français acceptés par Stripe. Paiement réel non testé : à faire avec Gwen.
- À faire par Gwen dans Stripe (compte réel) : activer PayPal (Moyens de paiement), désactiver Link, enregistrer le domaine www.adelem.fr (Paramètres › Domaines des moyens de paiement) pour Apple Pay / Google Pay.
- Correctif (2026-11-20, 22 h) : premier essai réel de Gwen (Douce attente) refusé par Stripe : « custom_text » non accepté en ui_mode « elements » (relevé dans les journaux Cloudflare ; la réservation a été libérée automatiquement). custom_text et branding_settings réservés à la page Stripe classique. Contrôle ajouté : la requête exacte envoyée par le serveur a été capturée hors ligne puis rejouée sur le compte de test (acceptée), ainsi que celle de la page classique.
- 2026-11-21 : phrase sous les moyens de paiement « Klarna permet de payer en plusieurs fois… », affichée seulement si Klarna figure dans les moyens de la session (renvoyés par /api/acheter). La ligne Klarna elle-même est dessinée par Stripe et ne se modifie pas.
- 2026-11-21 : la phrase Klarna (« payer en plusieurs fois ») contredisait le message de Stripe « Payez la totalité ». Remplacée par les options réellement proposées par Klarna en France d'après la documentation Stripe (comptant, en 3 fois sans intérêts de 1 à 4 500 €, à 30 jours jusqu'à 3 000 €), choisies sur la page Klarna selon l'acceptation.
- 2026-11-21 : Klarna remplacé par Alma (décision de Gwen : 2, 3 ou 4 fois sans intérêts, 50 à 5 000 €, France). Klarna ajouté aux moyens exclus, Alma retiré de la liste ; phrase « Alma : payez en 2, 3 ou 4 fois sans intérêts, après acceptation par Alma » affichée seulement si Alma est proposé et le montant ≥ 50 €. Alma doit être activé par Gwen dans Stripe.
- 2026-11-21 : Google Pay apparaissait dans la liste des moyens au lieu du paiement express. Le formulaire de carte est désormais créé après la réponse du paiement express : un portefeuille présent en express est retiré de la liste (option wallets), sinon il y reste (aucun moyen perdu) ; repli sans l'option si Stripe la refusait. Journal console « [paiement] express prêt » pour le diagnostic.

## 2026-11-21 — Page de paiement plus rapide
- Retour de Gwen : chargement bien plus long qu'avec l'ancien formulaire. Mesure : /api/acheter ≈ 2,5 s, lancé seulement après le téléchargement de Stripe.js ; le formulaire de carte attendait en plus la réponse du paiement express (jusqu'à 6 s).
- Correctifs : 1) la demande de réservation part dès l'affichage de la page, en parallèle de Stripe.js ; 2) le formulaire de carte s'affiche sans attendre le paiement express (les portefeuilles déjà en express sont retirés ensuite de la liste) ; 3) côté serveur, écritures Sanity sans attente de réindexation (visibility=async, l'écriture reste atomique) et enregistrement de la session fait après la réponse (ctx.waitUntil). En-tête Server-Timing (lecture, réservation, stripe, total) pour mesurer.
- 2026-11-21 : demande de réservation lancée en haut de page ; Stripe initialisé avec le secret en promesse, pour charger ses composants pendant que le serveur répond. Mesures (ordinateur, fibre) : serveur 2,5 s → 0,3 à 0,8 s.
- 2026-11-21 : formulaire affiché immédiatement (coordonnées utilisables tout de suite) ; zones Stripe (adresse, paiement) en reflet gris jusqu'à leur chargement ; bouton Payer actif quand le paiement est prêt.
- 2026-11-21 : Google Pay absent du paiement express alors que le domaine www.adelem.fr est validé (capture de Gwen) : avec « auto », Stripe ne montre le bouton express que si une carte est enregistrée dans le portefeuille. Passage à « always » pour Apple Pay et Google Pay.
- 2026-11-21 : panier écarté pour l'instant (Gwen : « le panier a moins de sens ») ; une pièce par paiement. Retenu pour plus tard : sur la fiche, pendant une réservation par un autre visiteur, remplacer le bouton par une ligne sobre « Une autre personne est en train d'acquérir cette pièce… disponible vers HH h » (sans compte à rebours).
- 2026-11-21 : bloc « paiement express » retiré : il restait vide sur le téléphone Android de Gwen malgré le domaine validé et le réglage « always ». Les portefeuilles (Apple Pay, Google Pay, puis PayPal) sont placés en tête de la liste des moyens de paiement (paymentMethodOrder, repli sans l'option). Une iframe Stripe de moins : page plus légère.

## 2026-11-22 — Page de confirmation vérifiée auprès de Stripe
- PayPal activé par Gwen dans Stripe (compte PayPal de sa mère). Avec PayPal ou Alma, le client revient sur /merci-achat même si le paiement a été annulé ou refusé : la page affichait « Merci, la pièce est à vous » dans tous les cas.
- Nouvelle adresse /api/statut?session_id=cs_… (site/api/statut.mjs, branchée dans site/worker.mjs) : lit la session Stripe et renvoie seulement un état (payé, en cours, échec, expiré, inconnu) et la page de la pièce. Aucune donnée personnelle renvoyée.
- /merci-achat : avec un session_id, « Un instant… » puis le message correspondant ; en cas d'échec, lien « Reprendre le paiement » vers /oeuvres/<pièce>/acquerir (la réservation et la session du visiteur sont reprises). Sans session_id (ancienne page Stripe, qui ne revient qu'après succès) : merci direct, comme avant.
- La page de la pièce est ajoutée aux métadonnées de la session Stripe (metadata.retour) pour ce lien. Testé : 7 états de la page (navigateur) et l'adresse /api/statut avec réponses Stripe simulées.
- 2026-11-22 : Alma « non éligible » dans Stripe pour une entreprise individuelle. Gwen choisit de ne pas proposer de paiement en plusieurs fois (Klarna écarté). Alma ajouté aux moyens exclus, retiré de l'ordre d'affichage et sa phrase supprimée du formulaire ; mention « en 3 fois » retirée de la page herbier (non publiée). Exclusion « alma » acceptée par l'API Stripe (vérifié en sandbox).

## 2026-11-23 — Ventes ouvertes
- Achat test réel sur une pièce « Test » à 15 € avec PayPal (Gwen, compte perso) : paiement accepté, retour « Merci, la pièce est à vous », reçu reçu, pièce passée en vendue ; remboursé, pièce test supprimée (Gwen : « Tout a fonctionné »). PayPal de Gwen réglé en USD : conversion côté acheteur (15,70 € débités), la commande reste en euros, rien à changer sur le site.
- site.paiement passe de 'test' à 'actif' : bouton Acquérir visible pour tous les visiteurs sur les pièces disponibles avec prix.
- 2026-11-23 : Noël. Dernier jour de commande fixé par Adèle au 14 décembre (site.noelJusqua). Bandeau discret en haut des pages (« Noël · commandez avant le 14 décembre pour être livré avant le 25 en France métropolitaine », version courte sur téléphone), sauf pages d'œuvre et de confirmation ; sur les pages d'œuvre, ligne « Livrée avant Noël si commandée avant le 14 décembre » sous la livraison offerte, pour ne pas repousser le bouton Acquérir (vérifié 375×667 : bouton visible). Délai réel, sans compte à rebours (doctrine : pas de fausse urgence). Tout disparaît seul après le 14 décembre 23 h 59, même sans reconstruction (testé).
- 2026-11-23 : Noël plus visible (Gwen : « on le découvre trop tard » ; options 1 + 2 retenues, texte B). Bandeau doré (fond --or, texte couleur du mur) avec un brin de houx dessiné au trait, tout le bandeau mène à la galerie : « Un cadeau qui n'existe qu'une fois · livré avant Noël pour toute commande avant le 14 décembre » (téléphone : « Livré avant Noël · commande avant le 14 décembre », une ligne). Accueil : sous le cartel de l'œuvre d'ouverture, ligne dorée cliquable « Pour Noël, une pièce unique livrée avant le 25 → » vers la galerie, affichée même si l'œuvre d'ouverture change ; masquée sur les écrans trop bas pour la voir sans défiler (téléphone < 640 px de haut, ordinateur < 760 px), le bandeau restant visible. « La nature entre chez vous » inchangée. Vérifié en captures 360×640 à 1440×900 ; disparition après le 14 décembre testée.
- 2026-11-24 : Mentions légales, « Données personnelles » complétée pour les achats (Stripe demande une politique de confidentialité claire) : données recueillies, usage, destinataires (Stripe, PayPal, La Poste), données bancaires jamais sur nos serveurs, conservation des factures dix ans, droits d'accès/rectification/effacement via contact@adelem.fr, CNIL. Ancre #donnees-personnelles pour le lien demandé par Stripe.

## 2026-11-25 / 2026-12-01 — Incident Sanity : quota de bande passante dépassé, images servies par le site
- Constat (rapport de Gwen, journaux Sanity du 18 au 25/11) : 100,26 Go sur 100 Go du plan gratuit, images bloquées jusqu'au 1er décembre ; 98 % téléchargés par les constructions (Cloudflare et Vercel construisaient tous les deux à chaque commit). Causes vérifiées dans le code : partage/[id].jpg.ts retéléchargeait 2 ou 3 photos par pièce en 1600-1800 px en retirant auto=format (PNG d'origine) ; zonesOccupees() retéléchargeait chaque photo en PNG 400 px ; aucun cache ; les pages chargeaient les images depuis cdn.sanity.io (quota consommé par chaque visiteur).
- Décisions de Gwen : Vercel déconnecté de GitHub le 25/11 (plus de construction en double) ; pas de passage au plan payant, attente de la remise à zéro du 1er décembre.
- Correctif (mis en ligne le 1er décembre) : src/sanity/images-locales.ts télécharge une seule fois chaque image utilisée, en WebP (JPEG pour les aperçus), la garde en cache à la racine (node_modules/.astro/adelem-images, dossier conservé par Workers Builds pour Astro, sans garantie) ; l'intégration d'astro.config.mjs la copie dans dist/img/ : Cloudflare la sert, Sanity ne sert plus qu'à l'admin. Images de partage lues sur le disque (zéro téléchargement), analyse de cadrage en WebP et mise en cache par identifiant d'image. Image injoignable : adresse Sanity gardée, la construction ne casse pas. ADELEM_IMAGES_SANITY=1 rétablit l'ancien comportement.
- Testé avec un faux cdn.sanity.io : 1re construction 48 images + 18 analyses, aucune en PNG, images de partage sans téléchargement ; 2e construction 0 téléchargement ; plus aucune adresse cdn.sanity.io dans les pages (hors admin). Estimation réelle : environ 30 Mo par construction sans cache, contre environ 600 Mo par construction et par hébergeur avant.
- 2026-12-01 : Google Shopping. La Search Console signale que les produits n'apparaissent pas dans l'onglet Shopping (mail du 25/11). Nouveau flux /google-shopping.xml (RSS Google Merchant) : une ligne par pièce disponible avec prix affiché (envoi France inclus), photos locales /img/, livraison France 0 €, marque Adelem, sans code-barres (identifier_exists=no) ; régénéré à chaque construction, donc une pièce vendue en sort à la reconstruction suivante. Reste à Gwen : créer le compte Merchant Center (contact@adelem.fr), le relier à la Search Console et y déclarer ce flux.

## 2026-12-06 — Compteur de visites en temps réel pour Adèle
- Demande de Gwen : que sa mère ait un compteur en temps réel, sans compte Cloudflare (les statistiques Cloudflare demandent une connexion et mélangent robots et visiteurs ; Web Analytics sous-compte à cause des bloqueurs).
- Compteur interne : chaque page affichée envoie un signal à /api/v (premier parti, donc non bloqué par les bloqueurs de pub ; ni les robots qui ne lancent pas le JavaScript ni les navigateurs automatisés ne sont comptés). Un Durable Object Cloudflare avec stockage SQLite (site/compteur.mjs, offert sur le plan gratuit) tient : personnes « en ce moment » (5 dernières minutes), visiteurs et pages vues par jour, pages les plus vues du jour.
- Vie privée : aucun cookie, aucune IP conservée ; visiteur reconnu une journée par une empreinte SHA-256 (IP + navigateur + date + sel secret), effacée après 2 jours ; mentions légales complétées (Mesure d'audience).
- Page privée /stats (noindex, hors plan du site) : gros chiffre « En ce moment », aujourd'hui, hier, 7 jours, pages du jour ; rafraîchie toutes les 15 s. Chiffres servis seulement avec la clé STATS_CLE (secret Cloudflare, jamais dans le dépôt, qui est public) ; lien à donner : https://www.adelem.fr/stats?cle=… (clé ensuite retenue par le navigateur et retirée de la barre d'adresse).
- Testé en local (wrangler dev) : comptage, exclusion des robots et de /stats, clé absente ou fausse refusée, page sur téléphone.
- 2026-12-06 (suite) : Gwen veut des statistiques précises plutôt qu'un simple compteur (« les pays c'est bien, fais un chouette truc »). /stats devient un tableau de bord : en direct (nombre et liste des pages regardées avec pays, ville, appareil), visiteurs, pages vues, paiements ouverts (formulaire d'achat affiché) sur aujourd'hui / 7 jours / 30 jours avec comparaison à la période précédente, visiteurs par jour sur 30 jours, heures de visite, pays, villes, provenance (Instagram, Facebook, Google, TikTok, Pinterest, accès direct, utm_source), appareils, navigateurs et applis (Instagram, Facebook), pièces les plus vues. Pays et ville fournis par Cloudflare, comptés seulement en totaux par jour. Code d'accès choisi par Gwen (secret STATS_CLE, saisi par lui dans Cloudflare, jamais dans le dépôt public). Testé en local : robots exclus, provenances et applis reconnues, pas d'erreur sur téléphone et ordinateur.

## 2026-12-06 — Reprise de l'historique des visites dans /stats
- Demande de Gwen : que le compteur reprenne ce qui avait déjà été comptabilisé avant sa mise en service (6/12 vers 21 h).
- Source : journaux Cloudflare (GraphQL, pages HTML vues par de vrais navigateurs), agrégés dans le navigateur de Gwen ; robots retirés par l'agent utilisateur ; aucune IP n'est envoyée ni stockée, seulement des totaux par jour (vues, visiteurs, pays, appareil, navigateur, pages, heures).
- POST /api/compteur/import?cle=… (clé STATS_CLE), import unique : la table meta garde une marque, un second envoi est refusé.
- /stats l'indique en pied de page (« chiffres reconstitués… »). Pas de ville ni de provenance avant cette date (non disponibles sur l'offre gratuite).
- Import effectué le 6/12 : 93 visiteurs réels et 936 pages vues du 20/11 au 6/12 (critère « vrai navigateur » : l'IP+navigateur a aussi chargé les polices/CSS/images du site ; sinon robot). Les ~3 000 « visiteurs uniques » affichés par Cloudflare sont presque tous des robots.
- « Paiements ouverts » ne compte qu'à partir du 6/12 (avant, surtout nos essais du paiement) et ignore la pièce test. Heure du pied de page forcée en heure de Paris.
