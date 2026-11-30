# <img src="app/frontend/public/ingrid-imo-avatar.png" alt="Avatar d’Ingrid IMO" width="48" /> Ingrid IMO

## 💡 Présentation et réflexion initiale

🔗 **Nom du projet** : Ingrid IMO

- **Objectif :**

Donner de la visibilité à Ingrid IMO grâce à des outils simples pour présenter ses actions, attirer de nouveaux membres, mettre en valeur ses financeurs (mairies, Pôle emploi et institutions) et présenter ses services professionnels.

- **Public cible :**

Collectivités locales, partenaires potentiels, bénéficiaires et donateurs.

- **Proposition de valeur :**
Un site vitrine clair pour présenter les missions et les activités de l’association, avec des invitations à agir destinées au public et aux financeurs.

- **Pour aller plus loin :**

Pour découvrir la réflexion initiale et le concept, consultez le document PDF : [Étape 1 – Réflexion initiale](https://github.com/Mornac/MonSite/blob/main/stage1/Portfolio-stage1-Zafira.pdf)

## 📜 Charte du projet

Voici un aperçu synthétique de la charte du projet. Pour en consulter tous les détails, référez-vous au document dédié :

[Étape 2 – Charte du projet](https://github.com/Mornac/MonSite/blob/main/stage2/stage2.pdf)

- **Objectifs (SMART) :**

  1. Attirer au moins trois financeurs institutionnels.
  2. Mettre en place des compteurs pour les bénéficiaires et les dons de vêtements (fonctionnels au 07/11/2025).
  3. Créer une section consacrée aux activités (articles, calendrier et inscriptions aux événements).

- **Parties prenantes et rôles :**

  - En interne : équipe projet (gestion de projet, développement, UI/UX, assurance qualité et documentation).

  - En externe : administrateurs, bénéficiaires, mécènes, donateurs et visiteurs.

  - Services tiers : HelloAsso (dons) et Weezevent (gestion des événements).

- **Périmètre :**

  ✅ Site public, tableau de bord, accès des membres, dons et logos des partenaires.

  ❌ Application mobile, analyses avancées, place de marché des dons et catalogue payant de la fondatrice.

- **Risques :**

  - Délais serrés, dépendance à la livraison des contenus, complexité des API externes et expérience limitée de l’équipe avec Next.js et NestJS.

  - Mesures d’atténuation : prioriser les fonctionnalités du MVP, communiquer clairement, s’appuyer sur l’accompagnement du tuteur, tester et effectuer des sauvegardes.

- **Calendrier prévisionnel :**

  - Étape 1 : réflexion initiale

  - Étape 2 : charte du projet

  - Étape 3 : documentation technique (semaines 5 à 6)

  - Étape 4 : développement du MVP (semaines 7 à 10)

  - Étape 5 : clôture et présentation (semaines 11 à 12)

## 🚀 MVP et principales fonctionnalités

- **Page d’accueil**

  - Présentation de l’association : mission, objectifs et valeurs.

  - Blog : aperçu des deux derniers articles et lien vers l’ensemble du blog.

  - Ateliers : aperçu et lien vers le catalogue détaillé.

  - À propos : aperçu et lien vers le catalogue professionnel de la fondatrice.

  - Événements : activités financées par des institutions et modifiables depuis le tableau de bord.

  - Indicateurs clés : nombre de bénéficiaires et kilogrammes de vêtements collectés, gérés depuis le tableau de bord.

  - Logos des financeurs et donateurs : message « Pour apparaître sur le site, contactez la présidente ».

- **Tableau de bord administrateur**
  - Gestion du blog et des articles.

  - Mise à jour des ateliers et des événements.

  - Ajout et modification des compteurs.

  - Gestion des messages liés aux logos des partenaires et des donateurs.

  - Validation des comptes des bénéficiaires.

  - Suivi simplifié des connexions et des interactions des membres.

- **Espace des bénéficiaires**
  - Création obligatoire d’un compte, soumis à la validation de l’administrateur.
  - Accès au calendrier des événements et aux informations essentielles.
  - Possibilité de publier des témoignages.

- **Accès au catalogue professionnel**
  - Lien vers le catalogue payant personnel de la fondatrice, distinct de l’association.

- **Donateurs**
  - Aucun compte nécessaire.

  - Lien direct vers HelloAsso pour effectuer un don.

## 🛠️ Technologies utilisées

| Technologie            | Rôle / justification |
| ----------------------| ------------------------- |
| Frontend : Next.js     | Application rapide, optimisée pour le référencement et composants réutilisables |
| Backend : NestJS      | Architecture modulaire et évolutive |
| Base de données : PostgreSQL  | Base de données relationnelle fiable |
| Versionnement : GitHub      | Collaboration et gestion des versions du projet |
| Conteneurisation : Docker et Docker Compose      | Environnements de développement et de déploiement identiques |

## 👥 Types d’utilisateurs

- **Administrateur** : accès complet au tableau de bord, validation des comptes, gestion des contenus et suivi des statistiques.

- **Membres bénéficiaires** : accès aux informations et au calendrier, avec la possibilité de publier des témoignages.

- **Partenaires et financeurs** : aucun compte nécessaire ; leur logo peut être affiché après prise de contact avec la présidente.

- **Donateurs** : aucun compte nécessaire ; accès direct au lien de don.

## 📘 Documentation technique (résumé)

L’étape 3 traduit les objectifs du projet en une conception technique concrète pour le MVP.
Ce résumé présente les principaux livrables de cette étape : récits utilisateurs priorisés et maquettes, architecture générale et couches du système, diagrammes de composants et de classes, schéma de base de données (ERD), diagrammes de séquence des principaux parcours, spécifications des API internes et externes, ainsi que plans de gestion du code source et d’assurance qualité.

Ces documents servent de référence technique au développement et contribuent à garantir que le projet reste évolutif, maintenable et conforme aux attentes des parties prenantes.
👉 Pour consulter toute la documentation technique, rendez-vous sur [stage3/README.md](https://github.com/Mornac/MonSite/blob/main/stage3/README.md).

## 🏗️ Architecture et démarrage rapide

### Structure des dossiers

``` bash
.
├── README.md
├── app
│   ├── back_end
│   ├── database
│   ├── docker
│   └── front_end
├── stage1
├── stage2
├── stage3
├── stage4
└── stage5
```

### Principales commandes Docker

- Démarrer tous les conteneurs depuis `app/docker/` :

  `sudo docker-compose up -d`

- Arrêter et supprimer tous les conteneurs, images et volumes :

  `sudo docker-compose down --rmi all --volumes --remove-orphans`

- Vérifier l’état des conteneurs :

  `sudo docker-compose ps`

- Ouvrir un shell dans le conteneur backend (pour exécuter des tests ou des commandes) :

  `sudo docker-compose exec backend sh`

## 🏁 Pour commencer

1. Cloner ce dépôt :

    - `git clone https://github.com/Mornac/MonSite.git`

2. Copier le fichier des variables d’environnement :

    - `cp .env.example .env`

3. Démarrer tous les conteneurs :

    - `sudo docker-compose up -d`

4. Accéder aux services :

   - Frontend : <http://localhost:3000>

   - Backend : <http://localhost:3001>

   - Adminer (base de données) : <http://localhost:8080>

## 🧑‍🏫 Auteurs

👨‍💻 Ingrid Mornac: <https://github.com/Mornac>

👨‍💻 Jeffrey Basset: <https://github.com/JeffToken31>
