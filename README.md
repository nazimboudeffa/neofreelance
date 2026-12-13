# neoFreelance

Plateforme de mise en relation entre freelances et recruteurs/clients, développée avec **Next.js 16** et **MongoDB**.

## Fonctionnalités

- Publication d'offres (mission, freelance, CDI/CDD, etc.)
- Profils publics (compétences, TJM, bio, liens)
- Recherche et filtrage des offres (titre, type, entreprise, lieu)
- Tableau de bord (mes offres, mon profil)
- Authentification sans mot de passe par lien magique (e-mail) ou via Google

## Stack

- Next.js 16 (App Router) / React 19 / TypeScript
- MongoDB + Mongoose
- NextAuth v5 (Auth.js) + Nodemailer + Google OAuth
- Tailwind CSS + shadcn/ui

## Prérequis

- Node.js >= 20.9
- MongoDB (local ou Atlas)
- Un serveur SMTP pour l'envoi des liens de connexion
- Des identifiants OAuth Google (client ID + secret) pour la connexion Google

## Installation

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/nazimboudeffa/neofreelance.git
   cd neofreelance
   ```

2. Installer les dépendances :

   ```bash
   npm install
   ```

3. Configurer les variables d'environnement :

   Créez un fichier `.env.local` à la racine :

   ```env
   MONGODB_URI=mongodb://localhost:27017/neofreelance
   NEXTAUTH_URL=http://localhost:3000
   AUTH_SECRET=super_secret
   AUTH_GOOGLE_ID=
   AUTH_GOOGLE_SECRET=
   EMAIL_SERVER=smtp://<username>:<password>@<smtp-host>:<port>
   EMAIL_FROM=youremail@example.com
   ```

4. Lancer le serveur de développement :

   ```bash
   npm run dev
   ```

5. Ouvrir [http://localhost:3000](http://localhost:3000).

## Documentation

La documentation technique et produit est disponible dans [`doc/`](./doc/README.md) :

- [Architecture](./doc/architecture.md)
- [Modèle de données](./doc/data-model.md)
- [API](./doc/api.md)
- [Sécurité & vie privée](./doc/security.md)
- [Développement](./doc/development.md)
- [Feuille de route](./doc/roadmap.md)
- [Changelog](./CHANGELOG.md)

## Contribuer

Les contributions sont les bienvenues :

- Forkez le projet.
- Créez une branche : `git checkout -b feature/ma-fonctionnalite`.
- Soumettez une Pull Request.

## Licence

GNU AGPL. Voir [LICENSE](./LICENSE).
