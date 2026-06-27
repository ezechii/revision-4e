# Spécifications du Projet : Site de Révision Estival 4ème (Passage en 3ème) - Version 2.0

Ce document met à jour les spécifications fonctionnelles, techniques et graphiques de la plateforme de révision d'été de 4ème générale pour intégrer l'intégralité du programme officiel de l'Éducation Nationale (24 chapitres), le visionnage de vidéos éducatives interactives et le suivi hebdomadaire avec quota d'XP pour les parents.

---

## 🎯 1. Objectifs du Projet
* **Éduquer & Réviser** : Couvrir **100% du programme obligatoire de 4ème générale** (Français, Mathématiques, Histoire-Géographie, Physique-Chimie, SVT, Technologie) répartis sur 24 chapitres clés (6 par matière).
* **Vidéos Interactives** : Proposer une vidéo de cours intégrée par chapitre (Yvan Monka, L'Antisèche, C'est Pas Sorcier) avec prise de notes (points clés) pour faciliter l'apprentissage autonome.
* **Série hebdomadaire (Quota)** : Inciter à l'assiduité avec un objectif obligatoire de **150 XP par semaine**, matérialisé par un coffre-fort hebdomadaire pour l'élève et un rapport d'archivage historique pour le suivi des parents.
* **Néo-Brutalisme** : Thème graphique fort, lisible, engageant et moderne (Duolingo-like).
* **Autonomie client** : Aucun serveur requis (HTML/CSS/JS natif) avec persistance dans le `localStorage`.

---

## 🛠️ 2. Stack Technique
* **Langages** : HTML5 sémantique, CSS3 (Variables, flexbox/grid, animations 3D), JavaScript (ES6+ natif).
* **Intégration Vidéo** : Lecteur YouTube sécurisé `<iframe>` utilisant `youtube-nocookie.com`.
* **Persistance** : `localStorage` pour l'XP totale, le niveau, la flamme (streak), les quiz complétés, les badges, l'XP de la semaine courante (`weeklyXp`), le début de la semaine en cours (`weeklyStart`), et l'historique d'archivage des quotas parents (`weeklyHistory`).

---

## 📂 3. Structure des Pages et Écrans

### Vue A : Dashboard Principal
1. **Header** :
   - Titre / Logo : "Passeport 3ème" (Design BD).
   - Profil : Niveau, barre de progression XP de niveau (`xp` / `level * 100`), flamme d'assiduité (Streak de jours consécutifs).
2. **Défi Hebdomadaire (Quota)** :
   - Un bloc Néo-brutaliste jaune soleil : **🎯 Défi de la semaine**.
   - Une jauge indiquant la progression par rapport aux `150 XP` obligatoires.
   - Un coffre-fort dessiné en SVG qui s'ouvre lorsque l'objectif est atteint, octroyant un bonus de `+50 XP` et le badge 🛡️ **Gardien du Quota**.
3. **Zone Parents (Sécurisée par défi calculatoire)** :
   - Graphique d'activité de la semaine (cases d'assiduité style GitHub).
   - Jauge "Objectif Vacances" (progression globale basée sur les quiz réussis à plus de 80%).
   - **Historique Hebdomadaire** : Liste des semaines écoulées (ex: *"Semaine du 22/06 au 28/06 : 180/150 XP [Atteint ✅]"*).
   - Tableau complet des scores aux quiz et bouton de réinitialisation sécurisé.
4. **Grille des 4 matières** :
   - Français, Mathématiques, Histoire-Géo, Sciences & Tech. Chaque carte affiche l'icône, le pourcentage interne et un bouton "Réviser".

### Vue B : Menu de Matière
- Titre géant avec la couleur de la matière.
- **Chemin d'apprentissage** (Liste verticale des 6 chapitres) :
  - Chaque chapitre dispose de 4 boutons d'activités :
    - 🎥 **Vidéo Cours** (Statut : Non vue / Vue)
    - 📖 **Fiche Mémo** (Statut : Non lue / Lue)
    - ⚡ **Flashcards** (Statut : À faire / Fait)
    - 🏆 **Défi Quiz** (Note sur 5, couleur verte si validé à $\ge 80\%$)

### Vue C : Zone d'Activité
- **Vidéo Cours** :
  - Lecteur intégré YouTube sécurisé (`youtube-nocookie.com`).
  - Bloc latéral néo-brutaliste contenant **« Les 3 points clés à retenir de ce cours »**.
  - Bouton "J'ai terminé la vidéo ! (+5 XP)".
- **Fiche Mémo** :
  - Synthèse courte, structurée.
  - Formules interactives (`span.interactive-formula`) révélant des exemples complets (`div.interactive-example-box`) d'un simple clic.
  - Bouton de validation (+10 XP).
- **Flashcards** :
  - Pile de 5 cartes recto-verso avec flip 3D (clic pour retourner, boutons "À revoir" / "Acquis !"). Validation finale (+15 XP).
- **Quiz** :
  - 5 questions QCM, feedback immédiat en vert/rouge au clic avec explications, calcul du score final, XP et badges.
  - Confettis en cas de score parfait ($5/5$).

---

## 📅 4. Le Programme Officiel (24 Chapitres)

### 📚 1. Français (Matière Violette - `#7C3AED`)
1. **Grammaire - Les Classes & Fonctions de Mots** : Mots variables/invariables, sujet, COD, COI.
   - Vidéo : `https://www.youtube.com/embed/g92zG_2tO1A` (L'Antisèche)
2. **Syntaxe - La Phrase Complexe** : Propositions coordonnées, juxtaposées, subordonnées (relatives, conjonctives).
   - Vidéo : `https://www.youtube.com/embed/N-0-D8w94w4` (L'Antisèche)
3. **Conjugaison - Les Temps du Récit** : Imparfait et Passé Simple (conjugaison et valeurs d'emploi).
   - Vidéo : `https://www.youtube.com/embed/9BqL9vUom4Q` (L'Antisèche)
4. **Orthographe - L'Accord du Participe Passé** : Règles d'accord avec être et avoir (COD placé avant).
   - Vidéo : `https://www.youtube.com/embed/5T5z4oMplkE` (L'Antisèche)
5. **Littérature - Dire l'Amour & Poésie Lyrique** : L'expression littéraire et poétique des sentiments.
   - Vidéo : `https://www.youtube.com/embed/e_qKxXn_6kE` (L'Antisèche)
6. **Littérature - Le Réalisme & le Fantastique** : Interroger le réel par la fiction (Guy de Maupassant, Edgar Allan Poe).
   - Vidéo : `https://www.youtube.com/embed/4x7y8Q1wBsg` (Le fantastique)

### 📐 2. Mathématiques (Matière Bleue - `#2563EB`)
1. **Nombres & Calculs - Relatifs & Fractions** : Règle des signes, simplification, addition/multiplication de fractions.
   - Vidéo : `https://www.youtube.com/embed/tM6q_Lw_4v0` (Yvan Monka)
2. **Nombres & Calculs - Puissances & Racines** : Puissances de 10, exposants négatifs, carrés parfaits, racine carrée.
   - Vidéo : `https://www.youtube.com/embed/N2-H3oYQ3S8` (Yvan Monka)
3. **Algèbre - Calcul Littéral & Équations** : Distributivité simple et double, résoudre une équation $ax + b = c$.
   - Vidéo : `https://www.youtube.com/embed/1vRzszU8k3A` (Yvan Monka)
4. **Géométrie - Le Théorème de Pythagore** : Calculer une longueur, vérifier si un triangle est rectangle (réciproque).
   - Vidéo : `https://www.youtube.com/embed/2uV0G-j9E7k` (Yvan Monka)
5. **Proportionnalité - Pourcentages & Échelles** : Appliquer/calculer un taux, vitesse moyenne ($v = d / t$).
   - Vidéo : `https://www.youtube.com/embed/f3W1w7vK4tM` (Yvan Monka)
6. **Statistiques & Probabilités** : Calcul d'effectifs, moyennes, fréquences, probabilités simples d'événements.
   - Vidéo : `https://www.youtube.com/embed/J72lT2rVd0E` (Yvan Monka)

### ⏳ 3. Histoire-Géographie (Matière Orange - `#EA580C`)
1. **Histoire - Commerce & Traites Négrières au XVIIIe siècle** : Le commerce triangulaire et l'esclavage colonial.
   - Vidéo : `https://www.youtube.com/embed/r9K3-352yQ4` (L'Antisèche)
2. **Histoire - La Révolution Française & l'Empire (1789-1815)** : Fin de la monarchie, la DDHC et le nouvel ordre.
   - Vidéo : `https://www.youtube.com/embed/c-Z72vO294c` (L'Antisèche)
3. **Histoire - La Révolution Industrielle au XIXe siècle** : La machine à vapeur, le prolétariat, les usines et l'exode rural.
   - Vidéo : `https://www.youtube.com/embed/8vB83a3WpE4` (L'Antisèche)
4. **Géographie - L'Urbanisation du Monde & Métropoles** : Connexion des grandes villes aux flux mondiaux.
   - Vidéo : `https://www.youtube.com/embed/uGv22rLSkf0` (L'Antisèche)
5. **Géographie - Les Mobilités Humaines Transnationales** : Migrations internationales de travail et tourisme mondial.
   - Vidéo : `https://www.youtube.com/embed/9Bv_3wN9K8Q` (L'Histoire par les cartes)
6. **Géographie - Mers & Océans au cœur de la mondialisation** : Transports maritimes, conteneurs, canaux stratégiques.
   - Vidéo : `https://www.youtube.com/embed/8eWzP4w9t5A` (Géographie cycle 4)

### 🧪 4. Sciences & Technologie (Matière Verte - `#059669`)
1. **Physique-Chimie - Atomes, Molécules & Chimie** : Noyaux, électrons, équations chimiques, conservation de la masse.
   - Vidéo : `https://www.youtube.com/embed/2X6_2JjK_Wc` (Physique Chimie Facile)
2. **Physique-Chimie - Électricité & Loi d'Ohm** : Tension, intensité, puissance ($P = U \times I$, $E = P \times t$), loi d'Ohm.
   - Vidéo : `https://www.youtube.com/embed/Pj15b6N-3zE` (Physique Chimie Facile)
3. **Physique-Chimie - Vitesse & Mouvements** : Trajectoires, forces, différence entre Poids et Masse ($P = m \times g$).
   - Vidéo : `https://www.youtube.com/embed/R96F0zYm0jQ` (Physique Chimie Facile)
4. **SVT - Tectonique des Plaques, Volcans & Séismes** : Plaques lithosphériques, séismes, volcanisme effusif/explosif.
   - Vidéo : `https://www.youtube.com/embed/Rk_eNcsP2c8` (C'est Pas Sorcier)
5. **SVT - Corps Humain : Système Nerveux & Puberté** : Hormones sexuelles, organes génitaux, influx nerveux et cerveau.
   - Vidéo : `https://www.youtube.com/embed/Q4Z1jZ-jG0I` (C'est Pas Sorcier)
6. **Technologie - Réseaux & Programmation Scratch** : Adresses IP, routeurs, boucles et variables sous Scratch.
   - Vidéo : `https://www.youtube.com/embed/f9N2QpD-wK8` (Bases d'algorithmique)

---

## 🏆 5. Mécanique de Jeu (Gamification)
* **Streak (Flamme)** : jours d'activité consécutifs.
* **Niveaux** : $100\text{ XP}$ par niveau.
* **Quota Hebdomadaire** : Jauge réinitialisée chaque lundi. Si validé, bonus $+50\text{ XP}$ et badge débloqué.

---

## 🧪 6. Plan de Vérification
* **Vérification Manuelle** :
  - Ouvrir `index.html` dans le navigateur.
  - Vérifier que la jauge "Défi de la Semaine" et le coffre-fort se mettent à jour lorsque l'XP augmente.
  - Vérifier que le bouton "Vidéo Cours" d'un chapitre ouvre bien l'iFrame YouTube sans erreur de restriction.
  - Vérifier que le coin parent montre correctement l'historique hebdomadaire des quotas après simulation de changement de semaine (modification manuelle de `weeklyStart` dans le `localStorage`).
