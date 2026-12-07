# Feuille de route

> Priorités et évolutions prévues pour neoFreelance.

**Dernière mise à jour :** 7 décembre 2026  
**Version actuelle :** `0.1.0`

Les horizons sont indicatifs.

## 1. Vision

Permettre aux freelances et aux clients de se connecter simplement via des offres claires et des profils publics crédibles.

## 2. Versions

| Version | Objectif | Statut |
| --- | --- | --- |
| `0.1.0` | MVP : auth, offres, profils, dashboard | Livré |
| `0.2.0` | Qualité & sécurité (validation serveur, contrôle propriétaire, index) | Planifié |
| `0.3.0` | Recherche/UX (filtres avancés, SEO, pagination/tri améliorés) | Planifié |
| `0.4.0` | Confiance (modération, signalement, rôles admin) | Planifié |
| `1.0.0` | Production-ready (tests CI, observabilité, RGPD, hardening) | Planifié |

## 3. v0.2.0 — Fondations (prioritaire)

- [ ] Valider les payloads job côté serveur avec Zod (`createJobSchema`) dans les Server Actions.
- [ ] Vérifier la propriété (`userId`) sur update/delete job (action + API).
- [ ] Whitelist des champs acceptés par `POST /api/job` et `POST /api/dashboard/job`.
- [ ] Ajouter index uniques : `profiles.username`, `profiles.userId`, `jobs.slug`.
- [ ] Corriger le nom package (`neofreelance`) et métadonnées.
- [ ] Ajouter script `typecheck` + CI (lint + tsc + build).
- [ ] Rate limiting sur endpoints sensibles (auth / check-username).

## 4. v0.3.0 — Produit

- [ ] Filtres avancés (skills, fourchette salaire, remote, devise).
- [ ] SEO (metadata par page offre/profil, sitemap).
- [ ] Améliorer la gestion des statuts d'offre (draft/open/closed) côté UI.
- [ ] Édition/suppression sécurisée avec feedback et confirmations cohérents.
- [ ] Pagination/tri côté dashboard.

## 5. v0.4.0 — Confiance

- [ ] Signalement/modération des offres et profils.
- [ ] Rôle admin basique.
- [ ] Journalisation des actions sensibles.

## 6. v1.0.0 — Production ready

- [ ] Tests (unitaires + e2e parcours critiques).
- [ ] Observabilité (logs structurés, erreurs).
- [ ] Parcours RGPD (suppression/export compte).
- [ ] Audit sécurité et durcissement headers/CSP.
