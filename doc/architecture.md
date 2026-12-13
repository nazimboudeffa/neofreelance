# Architecture

> Vue d'ensemble technique de neoFreelance.

**Dernière mise à jour :** 7 décembre 2026  
**Version applicable :** `0.1.0`

## 1. Résumé

neoFreelance est une application web **Next.js 16** (App Router) en **TypeScript**, avec persistance **MongoDB**.

- Les **pages** (principalement client) consomment des **Route Handlers** (`/api/*`) pour les lectures/écritures.
- Les **Server Actions** gèrent la création et la modification d'offres (`jobs`).
- **NextAuth v5 (Auth.js)** gère l'authentification sans mot de passe par lien magique (Nodemailer) ou via Google OAuth, avec adaptateur MongoDB.
- **Mongoose** est utilisé pour les modèles applicatifs (`Job`, `Profile`) ; le driver MongoDB natif est utilisé par l'adaptateur Auth.js.

## 2. Stack

| Domaine | Choix | Détail |
| --- | --- | --- |
| Framework | Next.js | `16.5.1` (App Router) |
| UI | React | `19.3.1` |
| Langage | TypeScript | strict |
| Styles | Tailwind CSS | `3.4.x` + `tailwindcss-animate` |
| UI kit | shadcn/ui (Radix) | composants dans `src/components/ui` |
| BDD | MongoDB | `mongodb` + `mongoose` |
| Auth | NextAuth / Auth.js | `5.0.0-beta.32`, providers Nodemailer + Google, MongoDB adapter |
| E-mail | Nodemailer | SMTP via `EMAIL_SERVER` |
| Validation | Zod + React Hook Form | formulaires côté client ; validation serveur partielle |
| Notifications | Sonner | toasts |
| Analytics | Plausible | script chargé via `next/script` |

**Prérequis :** Node.js `>= 20.9.0`, MongoDB, serveur SMTP.

## 3. Organisation du code

```text
src/
├── app/
│   ├── layout.tsx                 # Layout racine (AuthProvider, Navbar, Footer, Toaster, Plausible)
│   ├── page.tsx                   # Landing
│   ├── about/, docs/, tos/, privacy-policy/
│   ├── auth/                      # sign-in, verify-request
│   ├── jobs/                      # liste, détail [slug], création /new
│   ├── u/                         # annuaire profils, profil public [username]
│   ├── dashboard/                 # tableau de bord, profil, jobs
│   ├── job-submitted|edited|deleted/
│   └── api/                       # Route Handlers
├── components/                    # Composants métier + ui/
└── lib/
    ├── auth.ts                    # Config NextAuth
    ├── db.ts                      # MongoClient (adaptateur Auth.js)
    ├── config-db.ts               # connexion Mongoose
    ├── models/                    # Job.ts, Profile.ts
    ├── types/                     # Types TS
    ├── validations.ts             # Schémas Zod
    ├── helpers.ts                 # formatMoney, slug, dates
    ├── reserved-usernames.ts      # pseudos réservés
    └── job-types/currencies/status.ts
proxy.ts                           # export { auth as proxy } (Next.js 16)
```

## 4. Flux principaux

### Authentification
1. L'utilisateur se connecte via Google ou saisit son e-mail sur `/auth/sign-in`.
2. NextAuth (Google OAuth ou Nodemailer) authentifie l'utilisateur.
3. Le callback Auth.js crée/trouve l'utilisateur (adapter MongoDB) et pose la session cookie.
4. `proxy.ts` expose `auth` comme proxy Next.js 16 (le contrôle d'accès reste aussi vérifié dans les routes/actions sensibles).

### Publication d'une offre
1. Formulaire client (`/jobs/new`) validé par Zod (`createJobSchema`).
2. Soumission via Server Action `createJobPosting`.
3. La Server Action vérifie la session, se connecte à MongoDB, génère un slug (`toSlug(title)-nanoid(10)`) et insère le document `Job`.
4. Redirection vers `/job-submitted`.

### Consultation des offres
1. Page `/jobs` appelle `POST /api/jobs` avec filtres + pagination.
2. L'API filtre (regex insensible à la casse sur titre/entreprise/lieu, type) et renvoie `{ jobs, total }`.

### Profil
1. `/dashboard/profile` charge le profil (`GET /api/dashboard/profile`).
2. La sauvegarde passe par `POST /api/dashboard/profile` (upsert par `userId`), avec contrôle de pseudo réservé/disponible.
3. Le profil public est exposé par `/u/[username]` via `/api/profile?username=` / `/api/profiles`.

## 5. Décisions & dette

- **Simplicité volontaire** : pas de couche service/repository.
- **Double client Mongo** : MongoClient natif (Auth adapter) + Mongoose (app). Les deux utilisent `MONGODB_URI`.
- **Validation serveur incomplète** : les Server Actions job n'utilisent pas `createJobSchema` côté serveur (validation surtout client). À renforcer.
- **Proxy vs middleware** : Next.js 16 utilise `proxy.ts`; le contrôle fin d'autorisation doit rester dans chaque handler/action.
- **Nommage historique** : le package s'appelle encore `authjs-starter-next15-mongodb` (héritage du starter).
