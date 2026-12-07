# Documentation neoFreelance

> Documentation technique et produit de **neoFreelance**, plateforme de mise en relation entre freelances et clients autour d'offres de mission.

**Version documentée :** `0.1.0`  
**Dernière mise à jour :** 7 décembre 2026

## Documents

| Document | Contenu |
| --- | --- |
| [Architecture](./architecture.md) | Stack, organisation du code, flux applicatifs, décisions techniques |
| [Modèle de données](./data-model.md) | Collections MongoDB, schémas Mongoose, relations |
| [API](./api.md) | Routes HTTP, Server Actions, formats et erreurs |
| [Sécurité & vie privée](./security.md) | Authentification, autorisations, risques connus |
| [Développement](./development.md) | Installation, scripts, conventions, déploiement |
| [Feuille de route](./roadmap.md) | Priorités et prochaines versions |
| [Changelog](../CHANGELOG.md) | Historique des changements |

## neoFreelance en bref

neoFreelance permet à un **client/recruteur** de publier une offre (mission/freelance/job) et à des **freelances** de consulter les offres et de présenter un profil public (compétences, TJM, bio, liens).

### Fiche d'identité

| Élément | Valeur |
| --- | --- |
| Nom | neoFreelance |
| Site | <https://neofreelance.com> |
| Dépôt | <https://github.com/nazimboudeffa/neofreelance> |
| Version | `0.1.0` |
| Langue | Français (UI) / Anglais (code) |
| Licence | GNU AGPL |
| Stack | Next.js 16, React 19, TypeScript, MongoDB, NextAuth v5 |

## Structure du dépôt

```text
neofreelance/
├── doc/                  # Documentation
├── public/               # Assets statiques
├── src/
│   ├── app/              # Routes/pages/API (App Router)
│   ├── components/       # Composants UI et métier
│   └── lib/              # Auth, DB, modèles, validations, helpers
├── proxy.ts              # Proxy Auth.js (Next.js 16)
└── package.json
```

## Conventions de documentation

- Le français est utilisé pour la documentation produit.
- Le code, les routes et les noms de champs restent en anglais.
- Les écarts entre le code actuel et l'état cible sont signalés explicitement.
