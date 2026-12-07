# Changelog

Tous les changements notables de neoFreelance sont documentés dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [Non publié]

### Ajouté

- Documentation technique et produit dans `doc/` (architecture, modèle de données, API, sécurité, développement, feuille de route).
- Ce fichier `CHANGELOG.md`.
- Validation des pseudos réservés (`src/lib/reserved-usernames.ts`) côté client et côté API (check username + sauvegarde de profil).

### Modifié

- Mise à jour vers **Next.js 16.5.1** et **React 19.3.1**.
- Migration Next.js 16 : `middleware.ts` remplacé par `proxy.ts` (`export { auth as proxy }`).
- Auth.js / NextAuth aligné sur la configuration stable du projet (`next-auth@5.0.0-beta.32`, `@auth/mongodb-adapter@3.11.3`, `nodemailer@8.0.11`).
- Plausible intégré via le composant `next/script` (suppression de la dépendance `next-plausible`).
- Configuration ESLint migrée en flat config compatible Next 16.
- `README.md` mis à jour (Next 16 / Node 20.9, lien vers la documentation).

### Sécurité

- Durcissement de la sauvegarde de profil : refus des pseudos réservés et des pseudos déjà pris côté serveur (`/api/profile` et `/api/dashboard/profile`).

## [0.1.0] - 2026-01-09

Version initiale.

### Ajouté

- Authentification sans mot de passe par lien magique e-mail (NextAuth v5 + MongoDB Adapter + Nodemailer).
- Publication d'offres (titre, type, entreprise, lieu, compétences, salaire, devise, description, lien de candidature, pourcentage, statut).
- Liste publique des offres avec filtres (titre, type, entreprise, lieu) et pagination.
- Page détail d'une offre.
- Profils publics (pseudo, nom, bio, compétences, TJM, site web, avatar).
- Tableau de bord : gestion de ses offres et de son profil.
- Vérification de disponibilité du pseudo.
- Interface responsive avec Tailwind CSS, shadcn/ui et Sonner.
- Pages légales (CGU, politique de confidentialité) et page À propos.
