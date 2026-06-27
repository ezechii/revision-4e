# Plan d'Implémentation v2.0 - Site de Révision Estival 4ème

> **Pour l'agent de développement :** SOUS-COMPÉTENCE REQUISE : Utiliser `superpowers:subagent-driven-development` ou `superpowers:executing-plans` pour exécuter ce plan étape par étape. Suivre la progression en cochant les cases (`- [ ]`).

**Objectif :** Faire évoluer l'application `revision-4e` vers la version 2.0 pour couvrir 100% du programme officiel de 4ème générale (24 chapitres), ajouter le module vidéo (iFrame YouTube nocookie) et le système de quota hebdomadaire (150 XP, coffre d'XP, archives parentales).
**Architecture :** Application Single Page. L'état dans `localStorage` gère désormais les variables hebdomadaires `weeklyXp`, `weeklyStart` et `weeklyHistory`.

---

## ⚙️ Tâches d'Implémentation

### Tâche 1 : Mise à jour de la structure HTML (`index.html`)

**Fichiers :**
- Modifier : `index.html`

- [ ] **Étape 1 : Ajouter le module de Défi Hebdomadaire (Quota) dans le Dashboard**
  *Code HTML à insérer juste au-dessus des matières :*
  ```html
  <!-- Défi de la Semaine -->
  <section class="neo-card weekly-challenge-card" id="weekly-card">
      <div class="weekly-header">
          <span class="challenge-icon">🎯</span>
          <div>
              <h2>Défi de la semaine</h2>
              <p>Atteins ton quota de points pour ouvrir le coffre de la semaine !</p>
          </div>
      </div>
      <div class="weekly-progress-box">
          <div class="progress-bar-outer">
              <div class="progress-bar-inner" id="weekly-progress-fill" style="width: 0%;"></div>
          </div>
          <span class="weekly-xp-lbl" id="weekly-xp-text">0 / 150 XP</span>
      </div>
      <div class="weekly-reward-box">
          <div class="chest-icon closed" id="weekly-chest">🔒</div>
          <span class="reward-desc" id="weekly-reward-desc">Coffre hebdomadaire (+50 XP bonus)</span>
      </div>
  </section>
  ```

- [ ] **Étape 2 : Ajouter la liste d'Historique Hebdomadaire dans la Zone Parent**
  *Code HTML à insérer dans `.parent-stats-grid` :*
  ```html
  <div class="stat-card">
      <h3>Historique Hebdomadaire (Quotas)</h3>
      <ul class="parent-weekly-history" id="parent-weekly-history-list">
          <!-- Rempli dynamiquement en JS (ex: "Semaine du 22/06 : 180 / 150 XP [Atteint]") -->
      </ul>
  </div>
  ```

- [ ] **Étape 3 : Ajouter le module Vidéo dans la Zone d'Activité**
  *Code HTML à insérer dans `#view-activity` juste au-dessus de `#module-memo` :*
  ```html
  <!-- Module 0 : Vidéo Cours -->
  <div id="module-video" class="activity-module hidden">
      <div class="video-activity-container">
          <div class="video-wrapper">
              <iframe id="video-iframe" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div class="neo-card video-notes-card">
              <h3>💡 Les 3 points clés à retenir :</h3>
              <ul id="video-keypoints-list" class="notes-list">
                  <!-- Rempli en JS -->
              </ul>
          </div>
      </div>
      <button id="btn-complete-video" class="neo-btn">🎥 J'ai fini de regarder ! (+5 XP)</button>
  </div>
  ```

- [ ] **Étape 4 : Commiter index.html**
  Commande : `git add index.html && git commit -m "feat(html): add weekly challenge dashboard and video activity structures"`

---

### Tâche 2 : Mise à jour des styles CSS (`style.css`)

**Fichiers :**
- Modifier : `style.css`

- [ ] **Étape 1 : Ajouter les styles pour le Défi Hebdomadaire, les iFrames vidéo et l'historique parents**
  *Styles CSS à ajouter à la fin de `style.css` :*
  ```css
  /* Weekly Challenge Card */
  .weekly-challenge-card {
      background-color: #FEF3C7;
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-bottom: 20px;
  }
  .weekly-header {
      display: flex;
      align-items: center;
      gap: 15px;
  }
  .challenge-icon {
      font-size: 36px;
  }
  .weekly-header h2 {
      font-family: var(--font-title);
      font-size: 22px;
  }
  .weekly-progress-box {
      display: flex;
      align-items: center;
      gap: 15px;
  }
  .weekly-progress-box .progress-bar-outer {
      flex-grow: 1;
  }
  .weekly-xp-lbl {
      font-family: var(--font-title);
      font-weight: 700;
      font-size: 16px;
  }
  .weekly-reward-box {
      display: flex;
      align-items: center;
      gap: 12px;
      border-top: 2px dashed var(--border-color);
      padding-top: 10px;
  }
  .chest-icon {
      font-size: 28px;
      cursor: pointer;
      transition: transform 0.2s;
  }
  .chest-icon.open {
      transform: scale(1.2);
  }
  .reward-desc {
      font-weight: 700;
      font-size: 14px;
  }

  /* Parent Weekly History */
  .parent-weekly-history {
      list-style-type: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 14px;
  }
  .parent-weekly-history li {
      border: 2px solid var(--border-color);
      background-color: var(--light-grey);
      border-radius: 6px;
      padding: 6px 12px;
      font-weight: 600;
      display: flex;
      justify-content: space-between;
  }
  .parent-weekly-history li.success {
      background-color: #D1FAE5;
  }

  /* Video Layout */
  .video-activity-container {
      display: grid;
      grid-template-columns: 3fr 2fr;
      gap: 20px;
      margin: 15px 0;
  }
  @media (max-width: 768px) {
      .video-activity-container {
          grid-template-columns: 1fr;
      }
  }
  .video-wrapper {
      position: relative;
      padding-bottom: 56.25%; /* Ratio 16:9 */
      height: 0;
      border: 3px solid var(--border-color);
      border-radius: 12px;
      box-shadow: 4px 4px 0px var(--border-color);
      overflow: hidden;
      background-color: #000000;
  }
  .video-wrapper iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
  }
  .video-notes-card h3 {
      font-family: var(--font-title);
      font-size: 18px;
      margin-bottom: 12px;
  }
  .notes-list {
      list-style-type: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
  }
  .notes-list li {
      position: relative;
      padding-left: 20px;
      font-size: 14px;
      line-height: 1.5;
      font-weight: 500;
  }
  .notes-list li::before {
      content: "📌";
      position: absolute;
      left: 0;
      top: 0;
  }
  ```

- [ ] **Étape 2 : Commiter style.css**
  Commande : `git add style.css && git commit -m "feat(css): style video containers and weekly challenge cards"`

---

### Tâche 3 : Remplissage complet de la Base de Données (`database.js`)

**Fichiers :**
- Modifier : `database.js`

- [ ] **Étape 1 : Mettre à jour `database.js` pour y inclure les 24 chapitres officiels de l'Éducation Nationale (6 par matière) avec leur lien vidéo et points clés**
  *(Voir les thèmes et liens vidéos listés dans la section 4 des spécifications)*

- [ ] **Étape 2 : Commiter database.js**
  Commande : `git add database.js && git commit -m "feat(database): expand to 24 chapters and integrate video metadata"`

---

### Tâche 4 : Implémentation de la Logique Hebdomadaire et Vidéo (`app.js`)

**Fichiers :**
- Modifier : `app.js`

- [ ] **Étape 1 : Gérer les nouveaux attributs d'état (weeklyXp, weeklyStart, weeklyHistory) dans le contrôleur principal, avec réinitialisation le lundi**

- [ ] **Étape 2 : Implémenter le calcul de progression hebdomadaire et le déverrouillage du coffre**

- [ ] **Étape 3 : Gérer le routage d'activité pour l'iFrame vidéo, le rendu des points clés et le gain d'XP**

- [ ] **Étape 4 : Adapter l'affichage des chapitres par matière pour afficher 6 chapitres au lieu de 4**

- [ ] **Étape 5 : Commiter app.js**
  Commande : `git add app.js && git commit -m "feat(js): implement weekly quota mechanics and embedded video controls"`
