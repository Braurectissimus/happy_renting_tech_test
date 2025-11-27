# Happy Renting - Tech Test

## Étapes réalisées

1. **Initialisation du projet**
   - Clone du dépôt initial fourni.
   - Configuration du frontend React avec Vite.
   - Installation des dépendances nécessaires (React Router, Formik).
   - Création de la db.


2. **Création du modèle `Project`**
   - Génération de la migration `CreateProjects` avec les champs `title`, `description` et `user_id`.
   - Ajout des relations :
     - `Project` `belongs_to :user`
     - `User` `has_many :projects`
   - Ajout des validations pour le modèle `Project` (`title` obligatoire).

3. **Mise à jour du modèle `User`**
   - Ajout de la relation `has_many :projects`.
   - Maintien des validations et du décorateur existants.

4. **Création du backend API pour `Project`**
   - `Api::Web::ProjectsController` avec les actions CRUD (`index`, `show`, `create`, `update`, `destroy`).
   - Gestion des erreurs et des réponses JSON cohérentes.

5. **Création des actions frontend pour `Project`**
   - `projectActions.js` avec fonctions `getProjects`, `getProject`, `createProject`, `updateProject`, `deleteProject`.

6. **Création des composants React**
   - `Projects.jsx` pour afficher la liste des projets.
   - `NewProject.jsx` pour créer un projet.
   - `ProjectForm.jsx` pour le formulaire réutilisable.

7. **Ajout du filtre de recherche sur Users**
   - Création du composant `UserSearch.jsx` pour rechercher par email.
   - Débounce de 300ms pour limiter les appels API.
   - Intégration dans `Users.jsx` via un composant wrapper.

---

## Points à améliorer avec plus de temps

- Ajouter des tests unitaires et d’intégration pour les composants React et les contrôleurs Rails.
- Ajouter la pagination pour la liste des projets et des utilisateurs.
- Ajouter une authentification et gestion des rôles pour sécuriser l’accès aux CRUD.

---

## Technologies utilisées

- **Backend** : Ruby on Rails 8, ActiveRecord, PostgreSQL
- **Frontend** : React, Vite, React Router, Formik, React-Toastify
- **Autres** : ESLint, PropTypes
