# Spécifications du Projet : Site de Révision Estival 4ème (Passage en 3ème)

Ce document décrit en détail les spécifications fonctionnelles, techniques et graphiques de la plateforme web de révision et d'apprentissage pour un élève passant de la 4ème à la 3ème.

---

## 🎯 1. Objectifs du Projet
* **Éduquer & Réviser** : Proposer un programme ciblé sur les 16 chapitres incontournables de la classe de 4ème en Français, Mathématiques, Histoire-Géographie et Sciences & Technologie.
* **Motiver** : Intégrer des éléments de gamification (XP, niveaux, badges, jours consécutifs/streak) basés sur le style graphique Néo-Brutaliste.
* **Suivre (Parents)** : Fournir un tableau de bord parental simple pour évaluer la régularité et l'avancement durant les vacances d'été.
* **Rapidité & Autonomie** : Application Single Page (SPA) entièrement exécutable côté client (HTML/CSS/JS natif) avec sauvegarde automatique locale (`localStorage`).

---

## 🛠️ 2. Stack Technique
* **Langages** : HTML5 sémantique, CSS3 moderne (Variables CSS, Flexbox/Grid, transitions physiques) et JavaScript (ES6+ natif).
* **Persistance** : `localStorage` pour enregistrer l'XP totale, le niveau, la date de dernière connexion, la flamme (streak), les quiz complétés et leurs notes, ainsi que les badges débloqués.
* **Hébergement & Exécution** : Client unique, exécution directe par double-clic sur `index.html`. Aucune dépendance externe requise (toutes les polices et icônes sont soit embarquées en SVG/standard, soit chargées de manière résiliente).

---

## 🎨 3. Identité Graphique (Néo-Brutalisme)
* **Police d'Écriture** : 
  * Titres : `Rubik` (Police Google Fonts, grasse et arrondie).
  * Corps de texte : `Plus Jakarta Sans` (Aérée et très lisible).
* **Couleurs Sémantiques** :
  * Fond général : `#FFFDF6` (Blanc crème chaud et reposant).
  * Français (Matière Violette) : `#7C3AED`
  * Mathématiques (Matière Bleue) : `#2563EB`
  * Histoire-Géographie (Matière Orange) : `#EA580C`
  * Sciences & Technologie (Matière Verte) : `#059669`
  * XP, Boutons & Succès (Jaune Soleil) : `#F59E0B`
  * Noir Brutaliste (Bordures/Texte) : `#1A1A1A`
* **Style des Composants** :
  * Bordures : `3px solid #1A1A1A` sur toutes les cartes, entrées et boutons.
  * Ombres : Ombres dures décalées de `5px 5px 0px #1A1A1A`.
  * Interaction Boutons : 
    * `hover` : translation de `-2px -2px` et augmentation de l'ombre à `7px 7px 0px #1A1A1A`.
    * `active` : translation de `4px 4px` et réduction de l'ombre à `1px 1px 0px #1A1A1A`.

---

## 📂 4. Structure des Pages et Écrans

L'application est découpée en 3 vues commutées dynamiquement en JS via la classe `.hidden` :

### Vue A : Dashboard Principal
1. **Header** :
   - Titre / Logo : "Passeport 3ème" (Design bande dessinée).
   - Profil élève : Niveau (Badge jaune), XP Actuelle (Barre de progression XP), Flamme (Icône de feu avec le nombre de jours consécutifs).
2. **Zone Parent (Ressort Repliable - Protection par Défi)** :
   - Graphique hebdomadaire d'assiduité (Grille de commits style GitHub : cases vertes représentant les jours où le travail a été effectué).
   - Jauge "Objectif Vacances" : Pourcentage global de progression (Calculé sur les quiz réussis avec au moins 80%).
   - Tableau historique des quiz complétés (Matière, chapitre, score, date).
   - Bouton de réinitialisation caché sous un défi de sécurité simple (ex: multiplier deux nombres à un chiffre).
3. **Cartes Matières (4 colonnes ou grille 2x2)** :
   - Français, Mathématiques, Histoire-Géo, Sciences & Tech.
   - Affiche l'icône de la matière, le pourcentage de progression interne, le nombre de chapitres finis (ex: "2/4"), et un bouton d'accès.

### Vue B : Menu de Matière
- Bouton de retour en haut à gauche.
- En-tête colorée selon la matière avec son titre géant.
- **Chemin d'apprentissage** (Liste verticale des 4 chapitres de la matière) :
  - Chaque chapitre se présente sous forme de carte contenant son titre et 3 boutons d'actions interactifs :
    - 📖 **Fiche Mémo** (Statut : Non lu / Lu)
    - ⚡ **Flashcards** (Statut : À faire / Fait)
    - 🏆 **Défi Quiz** (Affiche la meilleure note sur 5 ou 10, couleur verte si validé à plus de 80%, orange sinon).

### Vue C : Zone d'Activité
S'adapte dynamiquement selon l'activité sélectionnée :
- **Fiche Mémo** :
  - Lecture claire avec des boutons interactifs de mise en avant (ex: cliquer sur une formule mathématique pour faire apparaître un exemple visuel).
  - Bouton "J'ai fini de lire !" en bas pour débloquer les XP et marquer la fiche comme lue.
- **Flashcards** :
  - Compteur de cartes (ex: "Carte 2 / 5").
  - Carte centrale Néo-Brutaliste géante avec effet de retournement (Flip 3D en CSS via `transform-style: preserve-3d`).
  - Au clic sur la carte, elle se retourne pour montrer la réponse.
  - Deux boutons apparaissent sous la carte retournée :
    - ❌ **À revoir** : Repousse la carte à la fin du tas.
    -  **Acquis !** : Valide la carte et passe à la suivante.
  - Écran de fin avec gain d'XP.
- **Quiz** :
  - Barre de progression des questions.
  - Question géante et 4 options de réponse présentées sous forme de boutons néo-brutalistes.
  - Après sélection : feedback immédiat. Le bon bouton devient Vert Fluide, le bouton incorrect cliqué devient Rouge. Un bloc d'explication textuelle apparaît.
  - Bouton "Suivant".
  - Écran de bilan : Score sur 5 ou 10, confettis en JS si réussite parfaite, récapitulatif des XP gagnés et des badges obtenus.

---

## 📅 5. Contenu Éducatif (Base de Données)

L'application intègre en dur dans `database.js` les contenus suivants pour les 16 chapitres :

| Matière | Chapitre | Fiche Mémo | Nombre de Flashcards | Nombre de Questions de Quiz |
| :--- | :--- | :--- | :---: | :---: |
| **Français** | 1. Classes & Fonctions | Noms, adjectifs, déterminants, verbes, pronoms, adverbes + fonctions sujet, COD/COI. | 5 | 5 |
| **Français** | 2. Imparfait & Passé Simple | Terminaisons et valeurs d'emploi (arrière-plan vs action de premier plan). | 5 | 5 |
| **Français** | 3. Accord du Participe Passé | Accord avec être, avec avoir (COD avant le verbe), et absence d'accord. | 5 | 5 |
| **Français** | 4. Réalisme & Fantastique | Définitions, caractéristiques, auteurs clés (Maupassant) et frontières du réel. | 5 | 5 |
| **Mathématiques** | 1. Nombres Relatifs & Fractions | Règle des signes, addition/multiplication de fractions. | 5 | 5 |
| **Mathématiques** | 2. Théorème de Pythagore | Formule $a^2 = b^2 + c^2$, égalité dans le triangle rectangle. | 5 | 5 |
| **Mathématiques** | 3. Calcul Littéral & Équations | Distributivité simple $k(a+b)$, résolution de $ax + b = c$. | 5 | 5 |
| **Mathématiques** | 4. Proportionnalité & Pourcentages | Appliquer un pourcentage, vitesse $v = d/t$. | 5 | 5 |
| **Histoire-Géo** | 1. Révolution & Empire | Chronologie (1789, 1792, 1799, 1815), DDHC, fin de la monarchie absolue. | 5 | 5 |
| **Histoire-Géo** | 2. Révolution Industrielle | Vapeur, charbon, usines, prolétariat, bourgeoisie, exode rural au XIXe siècle. | 5 | 5 |
| **Histoire-Géo** | 3. Métropoles & Mondialisation | Définition d'une métropole, fonctions de commandement, étalement urbain. | 5 | 5 |
| **Histoire-Géo** | 4. Mers, Océans & Mondialisation | Routes maritimes, canaux, conteneurisation, détroits stratégiques. | 5 | 5 |
| **Sciences & Tech** | 1. Atomes, Molécules & Chimie | Constitution de l'atome (noyau, électrons), molécules ($CO_2$, $H_2O$), équilibrer une équation. | 5 | 5 |
| **Sciences & Tech** | 2. Vitesse & Interactions | Formule de vitesse, forces (gravitation, poids vs masse $P = m \times g$). | 5 | 5 |
| **Sciences & Tech** | 3. Tectonique, Volcans & Séismes | Dérive des continents, plaques, séismes, volcanisme effusif vs explosif. | 5 | 5 |
| **Sciences & Tech** | 4. Algorithmes & Scratch | Structures conditionnelles (Si alors sinon), boucles répéter, variables. | 5 | 5 |

---

## 🏆 6. Plan de Gamification & Badges
* **Flamme (Streak)** : Suivi par comparaison de la date actuelle et de la date du dernier exercice enregistré dans `localStorage`. Si `dateDiff == 1`, le streak augmente. Si `dateDiff > 1`, le streak retombe à 0.
* **Badges** : Détectés automatiquement à la fin d'un quiz et stockés dans un tableau de chaînes de caractères. Affichent des cartes illustrées en SVG dans le profil de l'élève.

---

## 🧪 7. Plan de Vérification
* **Vérification Manuelle** :
  - Déployer localement dans le navigateur.
  - Tester chaque transition de page.
  - Tester la sauvegarde locale en rechargeant la page (vérifier si les points et les quiz complétés restent présents).
  - Tester les animations des boutons Néo-Brutalistes lors du survol et du clic.
  - Simuler un score de quiz à 100% pour vérifier l'apparition des confettis et le déblocage du badge.
  - Valider l'accès à la "Zone Parent" via le calcul de sécurité.
