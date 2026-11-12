# Passeport 3ème — Plateforme de Révisions Estivales (4ème → 3ème)

Application web interactive conçue pour accompagner les révisions d'été et préparer l'entrée en classe de 3ème de manière ludique et structurée.

---

## 🎯 Fonctionnalités principales

- **Matières couvertes :** Français, Mathématiques, Histoire-Géographie, Sciences & Technologie.
- **Modules pédagogiques variés :**
  - Fiches mémo synthétiques par chapitre (`mementosRead`)
  - Flashcards de mémorisation active (`flashcardsDone`)
  - Quiz interactifs avec suivi des meilleurs scores et historique
  - Suivi de vidéos et d'activités complémentaires
- **Gamification & Motivation :**
  - Système de points d'expérience (**XP**), niveaux et barre de progression
  - Suivi des séries de jours consécutifs (*Streak*)
  - Badges de réussite débloqués par matière et objectif
- **Suivi hebdomadaire :** Historique d'activité et suivi parental des objectifs de la semaine.
- **Persistance 100 % locale :** Sauvegarde automatique de la progression dans le navigateur via `localStorage` (`passport_3e_state`), sans serveur ni compte requis.

---

## 🛠️ Stack technique & Architecture

Projet développé en **Frontend pur (HTML5 / CSS3 / JavaScript Vanilla)** sans framework ni dépendance externe :

```text
revision-4e/
├── index.html      # Structure sémantique de l'application (en-tête, profil, modules)
├── style.css       # Mise en page responsive et interface gamifiée
├── app.js          # Logique applicative, gamification, gestion du state & localStorage
├── database.js     # Base de données locale des chapitres, flashcards et quiz
└── docs/           # Ressources complémentaires
```

---

## 🚀 Lancer le projet en local

Aucune installation ou serveur backend n'est nécessaire :

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/ezechii/revision-4e.git
   ```
2. Ouvrir le fichier `index.html` directement dans n'importe quel navigateur web moderne.

---

## 👤 Auteur

**Ezéchiel DJEBE** — Élève-Ingénieur à l'ISEP Paris  
- GitHub : [@ezechii](https://github.com/ezechii)
