# Plan d'Implémentation - Site de Révision Estival 4ème

> **Pour l'agent de développement :** SOUS-COMPÉTENCE REQUISE : Utiliser `superpowers:subagent-driven-development` ou `superpowers:executing-plans` pour exécuter ce plan étape par étape. Suivre la progression en cochant les cases (`- [ ]`).

**Objectif :** Créer une application web Single Page (SPA) autonome en HTML/CSS/JS natif, proposant 16 chapitres de révision de 4ème avec fiches mémos, flashcards, quiz interactifs, un système de progression gamifié (XP, niveau, streak) et un tableau de bord de suivi pour les parents, le tout stylisé en Néo-Brutalisme.
**Architecture :** Application web statique s'appuyant sur un état centralisé persistant dans `localStorage` (avec réinitialisation sécurisée par défi calculatoire). Le contenu est structuré dans un fichier de données JS distinct (`database.js`).
**Stack Technique :** HTML5, CSS3 (Néo-brutaliste, flexbox/grid, animations 3D), JavaScript natif (ES6+).

---

## 📂 Structure des Fichiers
Le projet sera structuré de la manière suivante :
- `index.html` : L'interface utilisateur structurée contenant les trois vues (Dashboard, Menu Matière, Zone d'Activité).
- `style.css` : Le design system Néo-Brutaliste et les animations de transition et de flip.
- `database.js` : La base de données en dur contenant toutes les fiches, flashcards et quiz pour les 16 chapitres.
- `app.js` : Le contrôleur JavaScript de l'application gérant l'état, la persistance locale et le rendu dynamique.

---

## ⚙️ Tâches d'Implémentation

### Tâche 1 : Structure HTML Globale

**Fichiers :**
- Créer : `index.html`

- [ ] **Étape 1 : Créer le fichier `index.html` avec la structure de base des trois vues**
  *(Voir le code HTML dans la spécification)*

- [ ] **Étape 2 : Commiter le fichier `index.html`**
  Commande : `git add index.html && git commit -m "feat: add HTML layout shell"`

---

### Tâche 2 : Design System CSS Néo-Brutaliste

**Fichiers :**
- Créer : `style.css`

- [ ] **Étape 1 : Créer le fichier `style.css` avec les variables, resets et animations**
  *(Voir le code CSS dans la spécification)*

- [ ] **Étape 2 : Commiter le fichier `style.css`**
  Commande : `git add style.css && git commit -m "feat: add Neo-Brutalist styles"`

---

### Tâche 3 : Contenu de la Base de Données

**Fichiers :**
- Créer : `database.js`

- [ ] **Étape 1 : Créer le fichier `database.js` contenant tous les contenus éducatifs (les 16 chapitres réels sans placeholders)**
  *(Nous fournissons le code exact du fichier, comprenant l'intégralité du contenu)*

- [ ] **Étape 2 : Commiter le fichier `database.js`**
  Commande : `git add database.js && git commit -m "feat: add educational content database"`

---

### Tâche 4 : Contrôleur d'Application JavaScript

**Fichiers :**
- Créer : `app.js`

- [ ] **Étape 1 : Créer le fichier `app.js` pour gérer l'état de l'application, les vues, et la persistance locale**

- [ ] **Étape 2 : Commiter le fichier `app.js`**
  Commande : `git add app.js && git commit -m "feat: add application logic and local storage persistence"`

---

### Tâche 5 : Manuel de Vérification et Célébration

- [ ] **Étape 1 : Ouvrir `index.html` localement et effectuer la validation de toutes les fonctionnalités**
- [ ] **Étape 2 : Commiter les dernières retouches et finaliser**
