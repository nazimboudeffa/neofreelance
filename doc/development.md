# Développement

> Installer, lancer et modifier neoFreelance.

**Dernière mise à jour :** 7 décembre 2026

## 1. Prérequis

- Node.js `>= 20.9.0` (Next.js 16)
- npm
- MongoDB (local/Atlas)
- SMTP pour les liens magiques
- Identifiants OAuth Google (`AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`)

## 2. Installation

```bash
git clone https://github.com/nazimboudeffa/neofreelance.git
cd neofreelance
npm install
```

Créer `.env.local` :

```env
MONGODB_URI=mongodb://localhost:27017/neofreelance
NEXTAUTH_URL=http://localhost:3000
AUTH_SECRET=super_secret
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
EMAIL_SERVER=smtp://<username>:<password>@<smtp-host>:<port>
EMAIL_FROM=youremail@example.com
```

Lancer :

```bash
npm run dev
```

Ouvrir http://localhost:3000.

## 3. Scripts

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production |
| `npm start` | Démarre le build |
| `npm run lint` | ESLint |

Vérifications utiles :

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 4. Conventions

- Code/routes/champs en anglais ; UI et docs en français.
- TypeScript strict, alias `@/*` -> `src/*`.
- Composants serveur par défaut ; `"use client"` seulement si nécessaire.
- Validation formulaires via Zod (`src/lib/validations.ts`).
- Appeler `connectDB()` avant les requêtes Mongoose.
- Ne pas exposer de secrets ; utiliser `.env.local`.

## 5. Ajout / modification courants

### Ajouter un champ à une offre
1. `src/lib/models/Job.ts` (schéma Mongoose)
2. `src/lib/types/job.ts` (type)
3. `src/lib/validations.ts` (`createJobSchema`)
4. formulaires new/edit + composants d'affichage
5. server actions / API concernées

### Ajouter une règle de pseudo réservé
- Modifier `src/lib/reserved-usernames.ts` (source unique).

## 6. Déploiement

- Fonctionne sur un hébergeur Node compatible Next.js (Dokploy/Nixpacks/Railpack, Vercel, etc.).
- Variables d'env requises : `MONGODB_URI`, `NEXTAUTH_URL`, `AUTH_SECRET`, `EMAIL_SERVER`, `EMAIL_FROM`.
- `package.json` déclare `"engines": { "node": ">=20.9.0" }` (important pour Nixpacks/Next 16).

## 7. Dépannage

- **`npm ci` échoue (lock mismatch)** : regénérer le lock avec `npm install` et committer `package-lock.json`.
- **Build Nixpacks utilise Node 18** : vérifier `engines.node` et la config de build du provider.
- **Lien magique non reçu** : vérifier `EMAIL_SERVER`, `EMAIL_FROM`, `NEXTAUTH_URL`, spam.
- **Erreur Mongo** : vérifier `MONGODB_URI` et accessibilité réseau.
- **Routes auth en Next 16** : le projet utilise `proxy.ts` (pas `middleware.ts`).
