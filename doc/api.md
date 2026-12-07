# API

> Routes HTTP et Server Actions de neoFreelance.

**Dernière mise à jour :** 7 décembre 2026  
**Version applicable :** `0.1.0`

## 1. Conventions

- JSON pour les Route Handlers (`Content-Type: application/json`).
- Auth via session NextAuth (cookie). Routes protégées : `401` si non connecté.
- Réponses d'erreur généralement `{ "error": "..." }` (certaines routes historiques renvoient `{ "message": "Error", "error": ... }`).
- Pas de versionnement `/api/v1`.

## 2. Vue d'ensemble

| Méthode | Route | Auth | Usage |
| --- | --- | --- | --- |
| POST | `/api/jobs` | Public | Lister/filtrer les offres (pagination) |
| POST | `/api/job` | Public | Détail d'une offre (par slug dans le body) |
| GET | `/api/profiles` | Public | Liste des profils, ou un profil via `?username=` |
| GET | `/api/profile?username=` | Public | Profil public par username |
| POST | `/api/profile` | Oui | Upsert de son profil (route historique) |
| POST | `/api/username` | Public | Résoudre un username depuis un body (usage interne) |
| GET | `/api/dashboard/jobs` | Oui | Mes offres |
| DELETE | `/api/dashboard/jobs` | Oui | Supprimer une offre (`{ jobId }`) |
| POST | `/api/dashboard/job` | Oui | Charger une offre par critères body (édition) |
| GET | `/api/dashboard/profile` | Oui | Mon profil |
| POST | `/api/dashboard/profile` | Oui | Créer/mettre à jour mon profil |
| GET | `/api/dashboard/avatar` | Oui | Mon avatar |
| POST | `/api/dashboard/check-username` | Public | Vérifier disponibilité/réservation d'un pseudo |
| GET/POST | `/api/auth/[...nextauth]` | Public | Handlers Auth.js |

### Server Actions

| Action | Fichier | Auth | Usage |
| --- | --- | --- | --- |
| `createJobPosting(formData)` | `src/app/jobs/new/actions.ts` | Oui | Créer une offre |
| `updateJobPosting(formData)` | `src/app/dashboard/jobs/edit/[slug]/actions.ts` | Oui | Mettre à jour une offre |

## 3. Détails principaux

### `POST /api/jobs`
Body (optionnel) : `title`, `type`, `company`, `location`, `page` (défaut 1), `jobsPerPage` (défaut 10).
- Filtres texte en regex case-insensitive (title/company/location).
- `type` ignoré si vide ou `"Any"`.
- Réponse `200` : `{ "jobs": [...], "total": number }`.

### `POST /api/job`
Body : critères de recherche (ex. `{ "slug": "..." }`).
- Réponse `200` : `{ "job": { ... } | null }`.
- Note : l'implémentation actuelle fait `findOne({ ...body })` sans whitelist de champs.

### `GET /api/profiles`
- Sans query : `{ "profiles": [...] }`.
- Avec `?username=` : `{ "profile": {...} }` ou `404`.

### `GET /api/profile?username=...`
- `{ "profile": {...} }` ou `404`.

### `POST /api/profile` (auth)
Upsert du profil de l'utilisateur connecté.
- Body attendu : champs profil (`username`, `name`, `bio`, `skills`, `salary`, `website`, `image`).
- Contrôles serveur : auth, username requis, pseudo réservé refusé, pseudo déjà pris refusé (`409`).
- Réponse `200` : `{ "profile": {...} }`.

### `POST /api/dashboard/profile` (auth)
Même comportement d'upsert que `/api/profile` (utilisé par le dashboard).
- Contrôles serveur : auth, username requis, pseudo réservé refusé, pseudo déjà pris refusé (`409`).

### `POST /api/dashboard/check-username`
Body : `{ "username": string, "userId"?: string }`.
- `400` si username manquant.
- `200 { isAvailable: false, reason: "reserved" }` si réservé.
- `200 { isAvailable: true|false }` selon disponibilité (le propre username de l'utilisateur est accepté).

### `GET /api/dashboard/jobs` (auth)
Retourne les offres du user connecté (mappées). `200 { "jobs": [...] }`.

### `DELETE /api/dashboard/jobs` (auth)
Body : `{ "jobId": string }`. Supprime l'offre. `200 { "message": "Job deleted" }`.
- Note : la suppression ne vérifie pas actuellement la propriété (`userId`) côté requête (à corriger).

### `POST /api/dashboard/job` (auth)
Body : critères (ex. `{ "slug": "..." }`). Retourne `{ "job": ... }`.
- Note : pas de filtre par propriétaire dans l'implémentation actuelle.

### Server Action `createJobPosting(formData)`
- Auth requise.
- Crée un job avec slug `toSlug(title)-nanoid(10)`, `userId` de session.
- Note : pas de validation Zod serveur actuellement (le formulaire client valide).

### Server Action `updateJobPosting(formData)`
- Auth requise.
- Met à jour par `_id` (`$set`). Ne modifie pas le slug.
- Note : pas de validation Zod serveur ni vérification de propriété explicite dans la requête update.

## 4. Erreurs

| Code | Signification |
| --- | --- |
| 200 | OK |
| 400 | Requête invalide (champ requis manquant / username réservé) |
| 401 | Non authentifié |
| 403 | ID utilisateur absent de la session |
| 404 | Ressource introuvable |
| 409 | Conflit (username déjà pris) |
| 500 | Erreur serveur |
