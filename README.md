# Job Board SaaS - Next.js & MongoDB

Un tableau d'affichage des offres d'emploi moderne et Ã©volutif, dÃ©veloppÃ© avec **Next.js 16** et **MongoDB**. Ce projet vise Ã  simplifier la mise en relation entre recruteurs et candidats.

## ðŸŒŸ FonctionnalitÃ©s

- Publier des offres d'emploi
- Gestion des utilisateurs (recruteurs et candidats)
- Recherche et filtrage des offres d'emploi
- Interface moderne et responsive

---

## ðŸš€ AperÃ§u

![AperÃ§u](public/screenshot-1.png)

---

## ðŸ› ï¸ Installation

L'installation peut aussi se faire avec un PaaS comme [DokPloy](https://github.com/Dokploy)

### PrÃ©requis

- Node.js >= 20.9
- Next.js >= 16
- MongoDB en local ou via un service cloud comme Atlas

### Ã‰tapes

1. Clonez le dÃ©pÃ´t :

   ```bash
   git clone https://github.com/nazimboudeffa/neofreelance.git
   cd neofreelance

2. Installez les dÃ©pendances :

   ```bash
   npm install
   
4. Configurez les variables d'environnement :

   CrÃ©ez un fichier .env.local Ã  la racine avec les clÃ©s suivantesâ€¯:

   ```env
   MONGO_URI=mongodb://localhost:27017/neofreelance
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=nextauth_something
   EMAIL_SERVER=smtp://<username>:<password>@<smtp-host>:<port>
   EMAIL_FROM=youremail@example.com

5. Lancez le serveur de dÃ©veloppement :

   ```bash
   npm run dev

7. Ouvrez http://localhost:3000 dans votre navigateur pour accÃ©der Ã  l'application.

## ðŸ¤ Contribuer

Les contributions sont les bienvenuesâ€¯! Voici commentâ€¯:

- Forkez le projet.
- CrÃ©ez une branche pour votre fonctionnalitÃ©â€¯: git checkout -b feature/ma-fonctionnalite.
- Soumettez une Pull Request.

## ðŸ“œ Licence

GNU/AFFERO

## Documentation

La documentation technique et produit est disponible dans le dossier [doc/](./doc/README.md) :
- [Architecture](./doc/architecture.md)
- [Modèle de données](./doc/data-model.md)
- [API](./doc/api.md)
- [Sécurité & vie privée](./doc/security.md)
- [Développement](./doc/development.md)
- [Feuille de route](./doc/roadmap.md)
- [Changelog](./CHANGELOG.md)

