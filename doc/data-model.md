# Modèle de données

> Collections MongoDB et schémas Mongoose de neoFreelance.

**Dernière mise à jour :** 7 décembre 2026  
**Version applicable :** `0.1.0`

## 1. Vue d'ensemble

Base MongoDB configurée par `MONGODB_URI` (défaut local : `mongodb://localhost:27017/neofreelance`).

| Collection | Origine | Rôle |
| --- | --- | --- |
| `users` | Auth.js adapter | Comptes utilisateurs (e-mail) |
| `accounts` | Auth.js adapter | Comptes fournisseur |
| `sessions` | Auth.js adapter | Sessions |
| `verification_tokens` | Auth.js adapter | Tokens de lien magique |
| `profiles` | Mongoose `Profile` | Profil public freelance/utilisateur |
| `jobs` | Mongoose `Job` | Offres publiées |

## 2. `users` (Auth.js)

Gérée par l'adaptateur MongoDB (non modélisée dans le code). Champs usuels : `_id`, `email`, `emailVerified`, `name`, `image`.

La session expose `session.user.id` (voir callback dans `src/lib/auth.ts`).

## 3. `profiles`

**Modèle :** `src/lib/models/Profile.ts`  
**Type :** `src/lib/types/profile.ts`

| Champ | Type | Requis | Description |
| --- | --- | --- | --- |
| `userId` | ObjectId (ref `User`) | oui | Propriétaire |
| `username` | string | oui | Pseudo public (`/u/[username]`) |
| `name` | string | oui | Nom affiché |
| `website` | string | non | Site/lien |
| `bio` | string | oui | Bio (texte brut, sauts de ligne préservés) |
| `salary` | number | oui | TJM / taux journalier (affiché en USD) |
| `skills` | string[] | oui | Compétences (max 3 côté validation formulaire) |
| `image` | string | non | Nom de fichier avatar |
| `createdAt`/`updatedAt` | Date | auto | timestamps |

Notes :
- Pas d'index unique sur `username` au niveau schéma (à ajouter). L'unicité est vérifiée applicativement.
- Création paresseuse via upsert sur `/dashboard/profile`.

## 4. `jobs`

**Modèle :** `src/lib/models/Job.ts`  
**Type :** `src/lib/types/job.ts`

| Champ | Type | Requis | Défaut | Description |
| --- | --- | --- | --- | --- |
| `userId` | ObjectId (ref `User`) | oui | — | Auteur de l'offre |
| `title` | string | oui | — | Titre |
| `slug` | string | oui | — | Slug unique lisible (titre + nanoid) |
| `skills` | string[] | oui | — | Compétences |
| `type` | string | oui | — | Full-time / Part-time / Contract / Temporary / Internship / Volunteer / Donation |
| `company` | string | oui | — | Entreprise/client |
| `location` | string | oui | — | Lieu |
| `currency` | enum | non | `EUR` | `USD` / `EUR` / `DZD` |
| `salaryMin` | number | oui | — | Min |
| `salaryMax` | number | oui | — | Max |
| `description` | string | oui | — | Description (texte brut, sauts de ligne préservés) |
| `urlToApply` | string | oui (schéma) | — | Lien de candidature/contact |
| `percentage` | number | non | `0` | % (0-100) |
| `status` | enum | non | `draft` | `open` / `closed` / `draft` |
| `createdAt`/`updatedAt` | Date | auto | timestamps | Dates |

Notes :
- `slug` n'a pas d'index unique déclaré dans le schéma (unicité pratique via nanoid).
- Certaines routes font `Job.findOne({ ...body })` (voir sécurité/API) : à restreindre.

## 5. Relations

- `users (1) -> (0..1) profiles` via `profiles.userId`
- `users (1) -> (0..n) jobs` via `jobs.userId`

## 6. Index recommandés (cibles)

- `profiles.userId` unique
- `profiles.username` unique
- `jobs.slug` unique
- `jobs.userId`, `jobs.createdAt` (liste dashboard/récents)
- index de recherche selon besoins sur `jobs.title/company/location`
