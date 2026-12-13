# Sécurité & vie privée

> État des mécanismes de sécurité de neoFreelance (v0.1.0).

**Dernière mise à jour :** 7 décembre 2026

## 1. Authentification

- Authentification sans mot de passe par lien magique e-mail ou via Google OAuth (NextAuth v5 + Nodemailer + MongoDB adapter).
- Session cookie gérée par Auth.js.
- `proxy.ts` exporte `auth` comme proxy Next.js 16 ; les routes/actions sensibles vérifient aussi la session explicitement.

Points d'attention :
- pas de rate limiting sur l'envoi de liens magiques ;
- dépendance à la délivrabilité SMTP.

## 2. Autorisations

| Action | Public | Connecté | Propriétaire |
| --- | --- | --- | --- |
| Voir offres / profils | Oui | Oui | Oui |
| Créer une offre | Non | Oui | — |
| Modifier une offre | Non | Oui (à durcir) | attendu |
| Supprimer une offre | Non | Oui (à durcir) | attendu |
| Modifier son profil | Non | Oui (soi-même) | Oui |

## 3. Protections en place

- Vérification de session dans les routes dashboard/actions de mutation.
- Pseudos réservés : liste `src/lib/reserved-usernames.ts`, contrôle client + API check-username + API sauvegarde profil (`/api/profile`, `/api/dashboard/profile`).
- Unicité username vérifiée côté serveur avant upsert profil (conflit 409).
- Contenus utilisateurs (descriptions de jobs, bios) rendus en texte brut, sans HTML interprété.
- Secrets via variables d'environnement (`.env*` ignorés).
- `.env.template` sans secret réel.

## 4. Risques / dettes à traiter

### P0 / P1
- **Validation serveur insuffisante sur les jobs** : `createJobPosting` / `updateJobPosting` n'appliquent pas `createJobSchema` côté serveur (types/coercions/tailles non garanties serveur).
- **Contrôle de propriété manquant sur update/delete job** : `updateJobPosting` met à jour par `_id` sans filtrer par `userId`; `DELETE /api/dashboard/jobs` supprime par `_id` sans vérifier le propriétaire.
- **Endpoints trop permissifs** : `POST /api/job` et `POST /api/dashboard/job` acceptent un body arbitraire passé à `findOne({ ...body })` (whitelist recommandée : `slug`/`_id`).
- **Absence de rate limiting** sur auth et endpoints publics.
- **Pas d'index unique** sur `profiles.username` / `jobs.slug` (risque de course).

### P2
- Normaliser les formats d'erreur API.
- Ajouter audit logging minimal des actions sensibles.
- Durcir les en-têtes de sécurité (CSP, etc.) au déploiement.
- Revoir le callback session (éviter d'exposer plus que nécessaire).

## 5. Données personnelles

Données stockées :
- `users` (Auth.js) : e-mail, métadonnées de vérification/session.
- `profiles` : pseudo, nom, bio, compétences, TJM, site, avatar.
- `jobs` : informations d'offre publiées par l'utilisateur.

Bonnes pratiques à prévoir (RGPD) : politique de rétention, suppression de compte/données, export, DPA SMTP/hébergement, minimisation des logs.
