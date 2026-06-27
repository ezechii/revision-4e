/**
 * PASSEPORT 3ÈME - RÉVISIONS ESTIVALES DE LA 4ÈME
 * logique d'application globale, persistance locale, gamification et gestion d'activités.
 */

// ==========================================
// 1. ÉTAT DE L'APPLICATION & PERSISTANCE
// ==========================================

let state = {
    xp: 0,
    level: 1,
    streak: 0,
    lastActiveDate: "",
    mementosRead: [],     // Liste des IDs de chapitres lus (ex: ["fr-ch1"])
    flashcardsDone: [],   // Liste des IDs de chapitres finis
    quizScores: {},       // Meilleur score par ID de chapitre (ex: {"fr-ch1": 5})
    quizHistory: [],      // Historique des quiz faits
    unlockedBadges: [],   // Liste des IDs de badges débloqués (ex: ["major-maths"])
    activityDays: [],     // Dates actives au format YYYY-MM-DD
    weeklyXp: 0,          // XP gagnés cette semaine
    weeklyStart: "",      // Début de la semaine en cours (lundi précédent)
    weeklyHistory: [],    // Historique des quotas parents
    completedActivities: [] // Liste des vidéos visionnées ou autres activités validées
};

// Sauvegarde l'état actuel dans le localStorage
function saveState() {
    localStorage.setItem('passport_3e_state', JSON.stringify(state));
}

// Charge l'état depuis le localStorage
function loadState() {
    const saved = localStorage.getItem('passport_3e_state');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state = { ...state, ...parsed };
            if (!state.weeklyHistory) state.weeklyHistory = [];
            if (state.weeklyXp === undefined) state.weeklyXp = 0;
            if (!state.weeklyStart) state.weeklyStart = "";
            if (!state.completedActivities) state.completedActivities = [];
        } catch (e) {
            console.error("Erreur lors de la lecture des données de progression sauvées :", e);
        }
    }
}

// ==========================================
// 2. UTILITAIRES DE DATE & CALCULS DE STREAK
// ==========================================

// Retourne la date au format local YYYY-MM-DD
function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Retourne la date d'hier au format local YYYY-MM-DD
function getYesterdayDateString() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getLocalDateString(d);
}

// Calcule la date du lundi de la semaine en cours à 00:00:00
function getStartOfWeek() {
    const d = new Date();
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    return monday;
}

// Vérifie si la semaine a changé et effectue la réinitialisation si nécessaire
function checkWeeklyReset() {
    const mondayStr = getLocalDateString(getStartOfWeek());
    
    if (!state.weeklyStart) {
        state.weeklyStart = mondayStr;
        state.weeklyXp = 0;
        state.weeklyHistory = state.weeklyHistory || [];
        saveState();
    } else if (state.weeklyStart !== mondayStr) {
        // Archivage du résultat précédent dans weeklyHistory
        const prevWeeklyXp = state.weeklyXp || 0;
        const reached = prevWeeklyXp >= 150 ? "Atteint" : "Échoué";
        
        // Obtenir le format DD/MM pour l'ancienne date de début de semaine
        let datePart = "";
        try {
            const prevStart = new Date(state.weeklyStart);
            const d = String(prevStart.getDate()).padStart(2, '0');
            const m = String(prevStart.getMonth() + 1).padStart(2, '0');
            datePart = `${d}/${m}`;
        } catch(e) {
            datePart = state.weeklyStart;
        }
        
        const archiveEntry = `Semaine du ${datePart} : ${prevWeeklyXp}/150 XP [${reached}]`;
        
        state.weeklyHistory = state.weeklyHistory || [];
        state.weeklyHistory.push(archiveEntry);
        
        // Réinitialisation du quota
        state.weeklyXp = 0;
        state.weeklyStart = mondayStr;
        saveState();
    }
}


// Appelé à chaque fois qu'une action/activité est validée
function markActivityDone() {
    const todayStr = getLocalDateString();
    
    // 1. Ajouter le jour d'activité si absent
    if (!state.activityDays.includes(todayStr)) {
        state.activityDays.push(todayStr);
    }
    
    // 2. Gérer la flamme (streak)
    if (state.lastActiveDate !== todayStr) {
        const yesterdayStr = getYesterdayDateString();
        if (state.lastActiveDate === yesterdayStr) {
            state.streak += 1;
        } else {
            // Premier jour ou streak cassée
            state.streak = 1;
        }
        state.lastActiveDate = todayStr;
    }
    
    // 3. Vérifier les badges (comme Habitude d'Acier)
    checkAndUnlockBadges();
    
    // 4. Persister
    saveState();
    
    // 5. Mettre à jour l'affichage
    updateDashboardStats();
}

// ==========================================
// 3. BASE DE DONNÉES DU SYSTÈME DES BADGES
// ==========================================

const badgesData = [
    {
        id: "major-maths",
        name: "Major des Maths",
        description: "Obtenez un score parfait de 5/5 à tous les quiz de Mathématiques.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
            <rect x="4" y="4" width="56" height="56" rx="8" fill="#BFDBFE" stroke="#1A1A1A" stroke-width="3"/>
            <path d="M12 44 L24 20 L32 36 L42 16 L52 44" fill="none" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M22 14 L32 6 L42 14 L48 24 L16 24 Z" fill="#F59E0B" stroke="#1A1A1A" stroke-width="2"/>
            <circle cx="32" cy="6" r="3" fill="#DC2626" stroke="#1A1A1A" stroke-width="1.5"/>
            <circle cx="22" cy="14" r="2.5" fill="#2563EB" stroke="#1A1A1A" stroke-width="1.5"/>
            <circle cx="42" cy="14" r="2.5" fill="#2563EB" stroke="#1A1A1A" stroke-width="1.5"/>
        </svg>`
    },
    {
        id: "plume-or",
        name: "Plume d'Or",
        description: "Lisez attentivement toutes les fiches mémo de Français.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
            <rect x="4" y="4" width="56" height="56" rx="8" fill="#DDD6FE" stroke="#1A1A1A" stroke-width="3"/>
            <path d="M44 16 L24 36 L20 44 L28 40 L48 20 Z" fill="#F59E0B" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round"/>
            <path d="M24 36 L28 40" stroke="#1A1A1A" stroke-width="2"/>
            <path d="M14 48 L50 48" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
            <path d="M40 20 L44 24" stroke="#1A1A1A" stroke-width="2"/>
        </svg>`
    },
    {
        id: "voyageur-temporel",
        name: "Voyageur Temporel",
        description: "Obtenez un score d'au moins 4/5 à tous les quiz d'Histoire-Géographie.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
            <rect x="4" y="4" width="56" height="56" rx="8" fill="#FFEDD5" stroke="#1A1A1A" stroke-width="3"/>
            <path d="M18 16 H46 L36 32 L46 48 H18 L28 32 Z" fill="#F59E0B" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round"/>
            <rect x="22" y="42" width="20" height="4" fill="#EA580C" stroke="#1A1A1A" stroke-width="1.5"/>
            <circle cx="32" cy="32" r="2" fill="#1A1A1A"/>
        </svg>`
    },
    {
        id: "einstein-ete",
        name: "Einstein de l'été",
        description: "Complétez toutes les activités (Mémo, Flashcards et Quiz) pour tous les chapitres de Sciences.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
            <rect x="4" y="4" width="56" height="56" rx="8" fill="#A7F3D0" stroke="#1A1A1A" stroke-width="3"/>
            <path d="M24 16 V24 L14 44 H50 L40 24 V16 Z" fill="#34D399" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round"/>
            <line x1="22" y1="16" x2="42" y2="16" stroke="#1A1A1A" stroke-width="4" stroke-linecap="round"/>
            <line x1="20" y1="38" x2="44" y2="38" stroke="#1A1A1A" stroke-width="2"/>
            <circle cx="28" cy="30" r="3" fill="#FFFDF6" stroke="#1A1A1A" stroke-width="1.5"/>
            <circle cx="36" cy="34" r="2" fill="#FFFDF6" stroke="#1A1A1A" stroke-width="1.5"/>
        </svg>`
    },
    {
        id: "habitude-acier",
        name: "Habitude d'Acier",
        description: "Cumulez une série d'assiduité (flamme) de 5 jours ou plus.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
            <rect x="4" y="4" width="56" height="56" rx="8" fill="#FCD34D" stroke="#1A1A1A" stroke-width="3"/>
            <path d="M32 8 C32 8 46 22 46 36 C46 46 38 54 32 54 C26 54 18 46 18 36 C18 22 32 8 32 8 Z" fill="#EF4444" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round"/>
            <path d="M32 20 C32 20 40 30 40 38 C40 44 36 48 32 48 C28 48 24 44 24 38 C24 30 32 20 32 20 Z" fill="#F59E0B" stroke="#1A1A1A" stroke-width="2" stroke-linejoin="round"/>
        </svg>`
    },
    {
        id: "gardien-quota",
        name: "Gardien du Quota",
        description: "Atteignez le quota hebdomadaire de 150 XP de la semaine.",
        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
            <rect x="4" y="4" width="56" height="56" rx="8" fill="#FEE2E2" stroke="#1A1A1A" stroke-width="3"/>
            <path d="M32 12 L48 20 V36 C48 46 32 52 32 52 C32 52 16 46 16 36 V20 Z" fill="#EF4444" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round"/>
            <path d="M32 20 L38 32 H26 Z" fill="#FFFDF6" stroke="#1A1A1A" stroke-width="2"/>
        </svg>`
    }
];

// Vérifie si des conditions de déblocage de badges sont satisfaites
function checkAndUnlockBadges() {
    const newlyUnlocked = [];
    
    // 1. Major des Maths
    if (!state.unlockedBadges.includes('major-maths') && database['mathématiques']) {
        const mathChapters = database['mathématiques'].chapters;
        const allPerfect = mathChapters.every(ch => state.quizScores[ch.id] === 5);
        if (allPerfect) newlyUnlocked.push('major-maths');
    }
    
    // 2. Plume d'Or
    if (!state.unlockedBadges.includes('plume-or') && database['français']) {
        const frenchChapters = database['français'].chapters;
        const allMementosRead = frenchChapters.every(ch => state.mementosRead.includes(ch.id));
        if (allMementosRead) newlyUnlocked.push('plume-or');
    }
    
    // 3. Voyageur Temporel
    if (!state.unlockedBadges.includes('voyageur-temporel') && database['histoire-géographie']) {
        const hgChapters = database['histoire-géographie'].chapters;
        const allPassed = hgChapters.every(ch => state.quizScores[ch.id] >= 4);
        if (allPassed) newlyUnlocked.push('voyageur-temporel');
    }
    
    // 4. Einstein de l'été
    if (!state.unlockedBadges.includes('einstein-ete') && database['sciences-technologie']) {
        const sciChapters = database['sciences-technologie'].chapters;
        const allCompleted = sciChapters.every(ch => 
            state.mementosRead.includes(ch.id) &&
            state.flashcardsDone.includes(ch.id) &&
            state.quizScores.hasOwnProperty(ch.id)
        );
        if (allCompleted) newlyUnlocked.push('einstein-ete');
    }
    
    // 5. Habitude d'Acier
    if (!state.unlockedBadges.includes('habitude-acier')) {
        if (state.streak >= 5) {
            newlyUnlocked.push('habitude-acier');
        }
    }

    // 6. Gardien du Quota (quota hebdo de 150 XP)
    if (!state.unlockedBadges.includes('gardien-quota')) {
        if (state.weeklyXp >= 150) {
            newlyUnlocked.push('gardien-quota');
        }
    }
    
    if (newlyUnlocked.length > 0) {
        state.unlockedBadges.push(...newlyUnlocked);
        saveState();
    }
    
    return newlyUnlocked;
}

// ==========================================
// 4. GAIN D'XP & NIVEAU PROGRESSIF
// ==========================================

function addXp(amount) {
    // 1. Ajouter aux XP globaux
    const oldLevel = Math.floor(state.xp / 100) + 1;
    state.xp += amount;
    const newLevel = Math.floor(state.xp / 100) + 1;
    
    if (newLevel > oldLevel) {
        state.level = newLevel;
        // Effet visuel d'élévation de niveau
        setTimeout(() => {
            alert(`🎉 Super ! Niveau supérieur débloqué ! Vous êtes maintenant Niveau ${newLevel} ! 🚀`);
        }, 300);
    }
    
    // 2. Ajouter aux XP hebdomadaires
    const oldWeeklyXp = state.weeklyXp || 0;
    state.weeklyXp = (state.weeklyXp || 0) + amount;
    
    saveState();
    
    // 3. Vérifier le déblocage du coffre hebdo (150 XP franchis pour la première fois)
    if (oldWeeklyXp < 150 && state.weeklyXp >= 150) {
        // Ajouter le bonus de 50 XP sans affecter weeklyXp
        const lvlBeforeBonus = Math.floor(state.xp / 100) + 1;
        state.xp += 50;
        const lvlAfterBonus = Math.floor(state.xp / 100) + 1;
        if (lvlAfterBonus > lvlBeforeBonus) {
            state.level = lvlAfterBonus;
            setTimeout(() => {
                alert(`🎉 Super ! Niveau supérieur débloqué ! Vous êtes maintenant Niveau ${lvlAfterBonus} ! 🚀`);
            }, 600);
        }
        
        let msg = `🏆 Défi Hebdomadaire réussi ! Vous avez atteint les 150 XP de la semaine !\n🎁 Coffre ouvert : +50 XP Bonus obtenu !`;
        
        if (!state.unlockedBadges.includes('gardien-quota')) {
            state.unlockedBadges.push('gardien-quota');
            msg = `🏆 Défi Hebdomadaire réussi ! Vous avez atteint les 150 XP de la semaine !\n🎁 Coffre ouvert : +50 XP Bonus & Badge "🛡️ Gardien du Quota" débloqué !`;
        }
        
        setTimeout(() => {
            alert(msg);
        }, 400);
        
        saveState();
    }
    
    updateDashboardStats();
}

// ==========================================
// 5. NAVIGATION / GESTION DES VUES
// ==========================================

function switchView(viewId) {
    document.querySelectorAll('.app-view').forEach(view => {
        if (view.id === viewId) {
            view.classList.remove('hidden');
        } else {
            view.classList.add('hidden');
        }
    });
    // Remonter en haut de page
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigation retour
document.getElementById('btn-back-dashboard').addEventListener('click', () => {
    updateDashboardStats();
    switchView('view-dashboard');
});

document.getElementById('btn-back-subject').addEventListener('click', () => {
    const flashcardsDoneVisible = !document.getElementById('flashcards-completion-box').classList.contains('hidden');
    const quizDoneVisible = !document.getElementById('quiz-completion-box').classList.contains('hidden');
    const isMemo = !document.getElementById('activity-subview-memo').classList.contains('hidden');
    const isVideo = !document.getElementById('module-video').classList.contains('hidden') && 
                    !document.getElementById('module-video').querySelector('.video-activity-container').classList.contains('hidden');
    
    // Renvoyer l'URL à vide pour couper le son de la vidéo YouTube si l'utilisateur quitte l'activité
    const iframe = document.getElementById('video-iframe');
    if (iframe) iframe.src = "";
    
    if (isMemo || isVideo || (!flashcardsDoneVisible && !quizDoneVisible)) {
        if (confirm("Voulez-vous vraiment quitter cette activité ? Votre progression en cours ne sera pas sauvegardée.")) {
            renderSubjectMenu(currentSubject);
            switchView('view-subject');
        }
    } else {
        renderSubjectMenu(currentSubject);
        switchView('view-subject');
    }
});

// ==========================================
// 6. RENDU DU TABLEAU DE BORD PRINCIPAL
// ==========================================

let isParentUnlocked = false;
let parentChallengeAnswer = 0;
let currentSubject = "";
let currentChapterId = "";

// Met à jour la carte de Défi Hebdomadaire (quota de 150 XP)
function updateWeeklyChallenge() {
    const progressFill = document.getElementById('weekly-progress-fill');
    const xpText = document.getElementById('weekly-xp-text');
    const chest = document.getElementById('weekly-chest');
    const rewardDesc = document.getElementById('weekly-reward-desc');
    
    if (progressFill && xpText && chest && rewardDesc) {
        const weeklyXp = state.weeklyXp || 0;
        const pct = Math.min(100, Math.round((weeklyXp / 150) * 100));
        progressFill.style.width = `${pct}%`;
        xpText.textContent = `${weeklyXp} / 150 XP`;
        
        if (weeklyXp >= 150) {
            chest.className = 'chest-icon open';
            chest.textContent = '🔓';
            rewardDesc.textContent = 'Coffre ouvert ! (+50 XP bonus octroyé)';
        } else {
            chest.className = 'chest-icon closed';
            chest.textContent = '🔒';
            rewardDesc.textContent = 'Coffre hebdomadaire (+50 XP bonus)';
        }
    }
}

// Met à jour les statistiques de l'en-tête, les barres des matières et les badges
function updateDashboardStats() {
    // 1. Stats de profil dans l'en-tête
    document.getElementById('streak-counter').textContent = state.streak;
    document.getElementById('xp-counter').textContent = `${state.xp} XP`;
    document.getElementById('level-badge-value').textContent = `Niveau ${state.level}`;
    document.getElementById('xp-progress').style.width = `${state.xp % 100}%`;
    
    // 2. Rendu de la carte de Défi Hebdomadaire
    updateWeeklyChallenge();
    
    // 3. Barres de progression par matière
    for (const key in database) {
        const subject = database[key];
        const chapters = subject.chapters;
        
        let completedActivitiesCount = 0;
        const totalActivities = chapters.length * 4; // 4 activités par chapitre (Vidéo, Mémo, Flashcards, Quiz)
        let completedChapters = 0;
        
        chapters.forEach(ch => {
            const isVideo = state.completedActivities && state.completedActivities.includes(`${ch.id}-video`);
            const isMemo = state.mementosRead.includes(ch.id);
            const isFlash = state.flashcardsDone.includes(ch.id);
            const isQuiz = state.quizScores.hasOwnProperty(ch.id);
            
            if (isVideo) completedActivitiesCount++;
            if (isMemo) completedActivitiesCount++;
            if (isFlash) completedActivitiesCount++;
            if (isQuiz) completedActivitiesCount++;
            
            if (isVideo && isMemo && isFlash && isQuiz) {
                completedChapters++;
            }
        });
        
        const pct = totalActivities > 0 ? Math.round((completedActivitiesCount / totalActivities) * 100) : 0;
        
        const pctEl = document.getElementById(`progress-pct-${key}`);
        const textEl = document.getElementById(`progress-text-${key}`);
        const barEl = document.getElementById(`progress-bar-${key}`);
        
        if (pctEl) pctEl.textContent = `${pct}%`;
        if (textEl) textEl.textContent = `${completedChapters}/${chapters.length} chapitres`;
        if (barEl) barEl.style.width = `${pct}%`;
    }
    
    // 4. Rendu des Badges débloqués
    renderBadges();
}

// Affiche les badges
function renderBadges() {
    const container = document.getElementById('badges-container-list');
    container.innerHTML = '';
    
    badgesData.forEach(badge => {
        const isUnlocked = state.unlockedBadges.includes(badge.id);
        const card = document.createElement('div');
        card.className = `badge-card ${isUnlocked ? 'unlocked' : ''}`;
        card.title = badge.description;
        
        card.innerHTML = `
            <div class="badge-icon">${badge.iconSvg}</div>
            <div class="badge-name">${badge.name}</div>
        `;
        container.appendChild(card);
    });
}

// ==========================================
// 7. ESPACE PARENTS SÉCURISÉ
// ==========================================

// Déploiement / fermeture de l'accordéon parents
document.getElementById('btn-parent-toggle').addEventListener('click', () => {
    const toggleBtn = document.getElementById('btn-parent-toggle');
    const content = document.getElementById('parent-zone-content');
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    toggleBtn.classList.toggle('expanded', !isExpanded);
    content.classList.toggle('hidden', isExpanded);
    
    if (!isExpanded) {
        // En ouverture
        if (isParentUnlocked) {
            document.getElementById('parent-security-box').classList.add('hidden');
            document.getElementById('parent-stats-dashboard').classList.remove('hidden');
            renderParentStats();
        } else {
            document.getElementById('parent-security-box').classList.remove('hidden');
            document.getElementById('parent-stats-dashboard').classList.add('hidden');
            generateParentChallenge();
        }
    }
});

// Génère une question de multiplication aléatoire (entre 2 et 9)
function generateParentChallenge() {
    const num1 = Math.floor(Math.random() * 8) + 2;
    const num2 = Math.floor(Math.random() * 8) + 2;
    parentChallengeAnswer = num1 * num2;
    
    document.getElementById('math-num1').textContent = num1;
    document.getElementById('math-num2').textContent = num2;
    document.getElementById('input-security-answer').value = '';
    document.getElementById('parent-security-error').classList.add('hidden');
}

// Soumission du calcul
const btnSubmitSecurity = document.getElementById('btn-submit-security');
btnSubmitSecurity.addEventListener('click', () => {
    const val = parseInt(document.getElementById('input-security-answer').value, 10);
    const err = document.getElementById('parent-security-error');
    
    if (val === parentChallengeAnswer) {
        isParentUnlocked = true;
        err.classList.add('hidden');
        document.getElementById('parent-security-box').classList.add('hidden');
        document.getElementById('parent-stats-dashboard').classList.remove('hidden');
        renderParentStats();
    } else {
        err.classList.remove('hidden');
        generateParentChallenge();
    }
});

// Permet de soumettre en appuyant sur Entrée
document.getElementById('input-security-answer').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        btnSubmitSecurity.click();
    }
});

// Remplir l'historique hebdomadaire des quotas
function renderWeeklyHistory() {
    const list = document.getElementById('parent-weekly-history-list');
    if (!list) return;
    list.innerHTML = '';
    
    const history = state.weeklyHistory || [];
    if (history.length === 0) {
        const li = document.createElement('li');
        li.className = 'empty-history-item';
        li.textContent = "Aucune archive hebdomadaire pour le moment.";
        list.appendChild(li);
        return;
    }
    
    history.forEach(item => {
        const li = document.createElement('li');
        li.className = 'weekly-history-item';
        li.textContent = item;
        list.appendChild(li);
    });
}

// Rendu des stats parents
function renderParentStats() {
    // 1. Calcul du pourcentage global d'Objectif Vacances
    let successfulQuizzes = 0;
    let totalChaptersCount = 0;
    
    for (const key in database) {
        const chapters = database[key].chapters;
        totalChaptersCount += chapters.length;
        chapters.forEach(ch => {
            if (state.quizScores[ch.id] >= 4) {
                successfulQuizzes++;
            }
        });
    }
    
    const pctVal = totalChaptersCount > 0 ? Math.round((successfulQuizzes / totalChaptersCount) * 100) : 0;
    document.getElementById('parent-overall-percentage').textContent = `${pctVal}%`;
    
    // 2. Rendu de la heatmap d'assiduité (Style GitHub)
    renderHeatmap();
    
    // 3. Tableau d'historique des quiz
    renderQuizHistory();
    
    // 4. Remplir l'historique hebdomadaire des quotas
    renderWeeklyHistory();
}

// Génère la grille de régularité d'assiduité (les 28 derniers jours)
function renderHeatmap() {
    const container = document.getElementById('parent-heatmap');
    if (!container) return;
    container.innerHTML = '';
    
    const today = new Date();
    // 28 jours en arrière dans l'ordre chronologique
    for (let i = 27; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        const dateStr = getLocalDateString(d);
        const isActive = state.activityDays.includes(dateStr);
        
        const cell = document.createElement('div');
        cell.className = 'heatmap-cell' + (isActive ? ' active' : '');
        
        const dateDisplay = d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
        cell.setAttribute('data-date', `${dateDisplay} : ${isActive ? 'Actif' : 'Inactif'}`);
        
        container.appendChild(cell);
    }
}

// Rendu du tableau d'historique des quiz
function renderQuizHistory() {
    const tbody = document.getElementById('parent-history-tbody');
    tbody.innerHTML = '';
    
    if (state.quizHistory.length === 0) {
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="5">Aucune activité enregistrée pour le moment.</td>
            </tr>
        `;
        return;
    }
    
    // Copie de l'historique dans l'ordre décroissant (plus récent en premier)
    const sortedHistory = [...state.quizHistory].reverse();
    sortedHistory.forEach(item => {
        const tr = document.createElement('tr');
        const displaySubject = item.subject.charAt(0).toUpperCase() + item.subject.slice(1);
        
        tr.innerHTML = `
            <td><strong>${displaySubject}</strong></td>
            <td>${item.chapterTitle}</td>
            <td>${item.activity || 'Défi Quiz'}</td>
            <td><span class="score-value">${item.score} / ${item.maxScore}</span></td>
            <td>${item.date}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Bouton réinitialiser
document.getElementById('btn-reset-data').addEventListener('click', () => {
    if (confirm("⚠️ ATTENTION DANGER : Voulez-vous vraiment effacer toute votre progression ? Cette action réinitialisera les scores, l'historique des quiz, les badges et vos XP à zéro.")) {
        state = {
            xp: 0,
            level: 1,
            streak: 0,
            lastActiveDate: "",
            mementosRead: [],
            flashcardsDone: [],
            quizScores: {},
            quizHistory: [],
            unlockedBadges: [],
            activityDays: [],
            weeklyXp: 0,
            weeklyStart: getLocalDateString(getStartOfWeek()),
            weeklyHistory: [],
            completedActivities: []
        };
        saveState();
        isParentUnlocked = false;
        
        // Verrouiller la vue parent
        generateParentChallenge();
        document.getElementById('parent-security-box').classList.remove('hidden');
        document.getElementById('parent-stats-dashboard').classList.add('hidden');
        
        // Mettre à jour l'interface
        updateDashboardStats();
        
        alert("🔄 Progression réinitialisée à zéro ! C'est reparti pour réviser de plus belle.");
    }
});

// ==========================================
// 8. MENU MATIÈRE & CHEMIN D'APPRENTISSAGE
// ==========================================

function renderSubjectMenu(subjectKey) {
    currentSubject = subjectKey;
    const subjectData = database[subjectKey];
    
    // Configurer l'en-tête de la matière
    const headerBg = document.getElementById('subject-header-bg');
    headerBg.className = 'subject-header-container';
    headerBg.classList.add(`card-${subjectKey}`);
    
    document.getElementById('subject-title-display').textContent = `${subjectData.icon} ${subjectKey.charAt(0).toUpperCase() + subjectKey.slice(1)}`;
    
    // Calcul de la progression dans la matière
    const chapters = subjectData.chapters;
    let completedActivitiesCount = 0;
    const totalActivities = chapters.length * 4; // 4 activités par chapitre
    
    chapters.forEach(ch => {
        const isVideo = state.completedActivities && state.completedActivities.includes(`${ch.id}-video`);
        if (isVideo) completedActivitiesCount++;
        if (state.mementosRead.includes(ch.id)) completedActivitiesCount++;
        if (state.flashcardsDone.includes(ch.id)) completedActivitiesCount++;
        if (state.quizScores.hasOwnProperty(ch.id)) completedActivitiesCount++;
    });
    
    const pct = totalActivities > 0 ? Math.round((completedActivitiesCount / totalActivities) * 100) : 0;
    document.getElementById('subject-progress-summary-text').textContent = `Progression : ${pct}% (${completedActivitiesCount}/${totalActivities} activités faites)`;
    
    // Rendu de la liste verticale des chapitres
    const listContainer = document.getElementById('chapters-list-container');
    listContainer.innerHTML = '';
    
    chapters.forEach(ch => {
        const card = document.createElement('article');
        card.className = 'chapter-card';
        
        const isVideoDone = state.completedActivities && state.completedActivities.includes(`${ch.id}-video`);
        const isMemoDone = state.mementosRead.includes(ch.id);
        const isFlashDone = state.flashcardsDone.includes(ch.id);
        const isQuizDone = state.quizScores.hasOwnProperty(ch.id);
        const quizScore = state.quizScores[ch.id];
        
        card.innerHTML = `
            <div class="chapter-info">
                <h3>${ch.title}</h3>
                <p>Progressez pas à pas sur ce thème en validant chaque type d'activité.</p>
            </div>
            <div class="chapter-actions">
                <button class="btn-act btn-video ${isVideoDone ? 'completed' : ''}" data-chapter-id="${ch.id}" data-activity="video">
                    🎥 Vidéo ${isVideoDone ? '✅' : ''}
                </button>
                <button class="btn-act btn-memo ${isMemoDone ? 'completed' : ''}" data-chapter-id="${ch.id}" data-activity="memo">
                    📖 Fiche ${isMemoDone ? '✅' : ''}
                </button>
                <button class="btn-act btn-flashcards ${isFlashDone ? 'completed' : ''}" data-chapter-id="${ch.id}" data-activity="flashcards">
                    ⚡ Cartes ${isFlashDone ? '✅' : ''}
                </button>
                <button class="btn-act btn-quiz ${isQuizDone ? 'completed' : ''}" data-chapter-id="${ch.id}" data-activity="quiz">
                    🏆 Quiz ${isQuizDone ? `(${quizScore}/5) ✅` : ''}
                </button>
            </div>
        `;
        
        // Attacher des gestionnaires aux boutons d'activités
        card.querySelectorAll('.btn-act').forEach(btn => {
            btn.addEventListener('click', () => {
                const chapterId = btn.getAttribute('data-chapter-id');
                const activityType = btn.getAttribute('data-activity');
                startActivity(subjectKey, chapterId, activityType);
            });
        });
        
        listContainer.appendChild(card);
    });
}

// Accéder à une activité spécifique
function startActivity(subjectKey, chapterId, activityType) {
    currentSubject = subjectKey;
    currentChapterId = chapterId;
    
    const chapter = database[subjectKey].chapters.find(c => c.id === chapterId);
    
    // Configuration de l'entête de l'activité
    const tagEl = document.getElementById('activity-subject-tag');
    tagEl.textContent = subjectKey.toUpperCase();
    tagEl.className = 'activity-subject-tag';
    tagEl.classList.add(`card-${subjectKey}`);
    
    let activityLabel = "";
    if (activityType === 'video') activityLabel = "Vidéo Cours";
    else if (activityType === 'memo') activityLabel = "Fiche Mémo";
    else if (activityType === 'flashcards') activityLabel = "Flashcards";
    else if (activityType === 'quiz') activityLabel = "Défi Quiz";
    
    document.getElementById('activity-title-text').textContent = `${chapter.title} - ${activityLabel}`;
    
    // Cacher toutes les sous-vues d'activité
    document.getElementById('activity-subview-memo').classList.add('hidden');
    document.getElementById('activity-subview-flashcards').classList.add('hidden');
    document.getElementById('activity-subview-quiz').classList.add('hidden');
    document.getElementById('module-video').classList.add('hidden');
    
    // Lancer la sous-vue correspondante
    if (activityType === 'video') {
        initVideoActivity(chapter);
    } else if (activityType === 'memo') {
        const box = document.getElementById('memo-content-box');
        box.innerHTML = chapter.memo;
        document.getElementById('btn-complete-memo').textContent = `📖 J'ai lu et compris la fiche ! (+10 XP)`;
        setupMemoInteractiveElements();
        document.getElementById('activity-subview-memo').classList.remove('hidden');
    } else if (activityType === 'flashcards') {
        document.getElementById('flashcards-completion-box').querySelector('.xp-reward').textContent = `+15 XP`;
        initFlashcards(chapter);
        document.getElementById('activity-subview-flashcards').classList.remove('hidden');
    } else if (activityType === 'quiz') {
        initQuiz(chapter);
        document.getElementById('activity-subview-quiz').classList.remove('hidden');
    }
    
    switchView('view-activity');
}

// Initialise le module vidéo
function initVideoActivity(chapter) {
    const moduleVideo = document.getElementById('module-video');
    const container = moduleVideo.querySelector('.video-activity-container');
    const completeBtn = document.getElementById('btn-complete-video');
    const openYtBtn = document.getElementById('btn-open-youtube');
    
    // Rétablir la visibilité initiale du cours vidéo
    container.classList.remove('hidden');
    completeBtn.classList.remove('hidden');
    if (openYtBtn) {
        openYtBtn.classList.remove('hidden');
        if (chapter.videoUrl) {
            openYtBtn.href = chapter.videoUrl.replace('/embed/', '/watch?v=');
        }
    }
    
    // Supprimer l'écran de complétion précédent s'il existe
    const oldCompletion = moduleVideo.querySelector('.video-completion-box-custom');
    if (oldCompletion) {
        oldCompletion.remove();
    }
    
    // Charger la vidéo de manière sécurisée (vérifier qu'il s'agit bien d'un lien embed youtube)
    const iframe = document.getElementById('video-iframe');
    if (chapter.videoUrl && chapter.videoUrl.startsWith('https://www.youtube.com/embed/')) {
        iframe.src = chapter.videoUrl;
    } else {
        iframe.src = "";
        console.error("URL de vidéo invalide ou non sécurisée.");
    }
    
    // Remplir les points clés
    const list = document.getElementById('video-keypoints-list');
    list.innerHTML = '';
    if (chapter.videoKeypoints && Array.isArray(chapter.videoKeypoints)) {
        chapter.videoKeypoints.forEach(kp => {
            const li = document.createElement('li');
            li.textContent = kp;
            list.appendChild(li);
        });
    }
    
    // Gérer le clic de complétion
    completeBtn.onclick = () => {
        const videoId = `${chapter.id}-video`;
        const alreadyCompleted = state.completedActivities && state.completedActivities.includes(videoId);
        
        if (!alreadyCompleted) {
            if (!state.completedActivities) {
                state.completedActivities = [];
            }
            state.completedActivities.push(videoId);
            addXp(5);
        }
        markActivityDone();
        
        // Arrêter la vidéo en vidant l'iframe
        iframe.src = "";
        
        // Cacher les éléments de travail
        container.classList.add('hidden');
        completeBtn.classList.add('hidden');
        if (openYtBtn) openYtBtn.classList.add('hidden');
        
        // Créer et afficher l'écran de bilan de la vidéo
        const completionBox = document.createElement('div');
        completionBox.className = 'activity-completion-card neo-card video-completion-box-custom';
        completionBox.innerHTML = `
            <div class="completion-icon">🎥</div>
            <h3>Vidéo de Cours Visionnée !</h3>
            <p>Superbe ! Vous avez visionné le cours vidéo avec succès et assimilé ses points fondamentaux.</p>
            <p class="xp-reward">+5 XP</p>
            <button class="btn-action-primary" id="btn-finish-video">Retour au chapitre</button>
        `;
        moduleVideo.appendChild(completionBox);
        
        // Confettis
        triggerConfetti();
        
        // Clic pour fermer
        document.getElementById('btn-finish-video').addEventListener('click', () => {
            renderSubjectMenu(currentSubject);
            switchView('view-subject');
        });
    };
    
    moduleVideo.classList.remove('hidden');
}

// ==========================================
// 9. ACTIVITÉ : RENDU DE FICHE MÉMO INTERACTIVE
// ==========================================

function setupMemoInteractiveElements() {
    const memoBox = document.getElementById('memo-content-box');
    const formulas = memoBox.querySelectorAll('.interactive-formula');
    
    formulas.forEach(formula => {
        // Ignorer les formules qui sont déjà imbriquées dans une boîte d'explication
        if (formula.closest('.interactive-example-box')) {
            return;
        }
        
        // Trouver la boîte d'explication (exemple) associée dans le même conteneur (li ou p)
        const container = formula.closest('li, p');
        if (!container) return;
        
        const exampleBox = container.querySelector('.interactive-example-box');
        if (exampleBox && !exampleBox.contains(formula)) {
            // Masquer la boîte par défaut
            exampleBox.classList.add('hidden');
            
            // Styliser la formule pour indiquer l'interactivité
            formula.style.cursor = 'pointer';
            formula.style.textDecoration = 'underline dashed var(--purple)';
            formula.title = "Cliquez pour voir un exemple concret";
            
            // Clic pour toggle
            formula.addEventListener('click', (e) => {
                e.stopPropagation();
                exampleBox.classList.toggle('hidden');
            });
        }
    });
}

// Clic de confirmation de lecture
document.getElementById('btn-complete-memo').addEventListener('click', () => {
    if (!state.mementosRead.includes(currentChapterId)) {
        state.mementosRead.push(currentChapterId);
        addXp(10);
    }
    markActivityDone();
    renderSubjectMenu(currentSubject);
    switchView('view-subject');
});

// ==========================================
// 10. ACTIVITÉ : LE PILE FLASHCARDS (LEITNER)
// ==========================================

let flashcardsQueue = [];

function initFlashcards(chapter) {
    const cards = chapter.flashcards;
    
    // Placer les cartes avec leur index original dans la pile de révision
    flashcardsQueue = cards.map((c, index) => ({ ...c, index }));
    
    // Réinitialiser les affichages
    document.getElementById('flashcard-counter').classList.remove('hidden');
    document.querySelector('.flashcard-container').classList.remove('hidden');
    document.getElementById('flashcard-actions-box').classList.add('hidden');
    document.getElementById('flashcards-completion-box').classList.add('hidden');
    
    renderNextFlashcard();
}

function renderNextFlashcard() {
    if (flashcardsQueue.length === 0) {
        showFlashcardsCompletionScreen();
        return;
    }
    
    const card = flashcardsQueue[0];
    
    // Compteur
    document.getElementById('flashcard-counter').textContent = `Cartes restantes : ${flashcardsQueue.length}`;
    
    // Contenu recto / verso
    document.getElementById('flashcard-front-text').textContent = card.question;
    document.getElementById('flashcard-back-text').textContent = card.answer;
    
    // Remise à zéro de l'effet 3D
    const cardEl = document.getElementById('flashcard-element');
    cardEl.classList.remove('flipped');
    
    // Cacher les boutons de feedback
    document.getElementById('flashcard-actions-box').classList.add('hidden');
}

// Clic sur la carte pour pivoter (recto/verso)
document.getElementById('flashcard-element').addEventListener('click', () => {
    const cardEl = document.getElementById('flashcard-element');
    const isFlipped = cardEl.classList.toggle('flipped');
    
    const actionsBox = document.getElementById('flashcard-actions-box');
    if (isFlipped) {
        actionsBox.classList.remove('hidden');
    } else {
        actionsBox.classList.add('hidden');
    }
});

// Clic "Acquis !" (la carte sort définitivement de la pile)
document.getElementById('btn-eval-success').addEventListener('click', (e) => {
    e.stopPropagation(); // Évite de faire re-pivoter la carte au clic sur le bouton
    flashcardsQueue.shift();
    
    // Effet visuel fluide
    const cardEl = document.getElementById('flashcard-element');
    cardEl.classList.remove('flipped');
    document.getElementById('flashcard-actions-box').classList.add('hidden');
    
    setTimeout(() => {
        renderNextFlashcard();
    }, 300);
});

// Clic "À revoir" (la carte est remise à la fin de la pile)
document.getElementById('btn-eval-fail').addEventListener('click', (e) => {
    e.stopPropagation();
    
    const failed = flashcardsQueue.shift();
    flashcardsQueue.push(failed);
    
    const cardEl = document.getElementById('flashcard-element');
    cardEl.classList.remove('flipped');
    document.getElementById('flashcard-actions-box').classList.add('hidden');
    
    setTimeout(() => {
        renderNextFlashcard();
    }, 300);
});

// Fin de la session de flashcards
function showFlashcardsCompletionScreen() {
    document.getElementById('flashcard-counter').classList.add('hidden');
    document.querySelector('.flashcard-container').classList.add('hidden');
    document.getElementById('flashcard-actions-box').classList.add('hidden');
    
    const finishBox = document.getElementById('flashcards-completion-box');
    finishBox.classList.remove('hidden');
    
    if (!state.flashcardsDone.includes(currentChapterId)) {
        state.flashcardsDone.push(currentChapterId);
        addXp(15);
    }
    markActivityDone();
}

document.getElementById('btn-finish-flashcards').addEventListener('click', () => {
    renderSubjectMenu(currentSubject);
    switchView('view-subject');
});

// ==========================================
// 11. ACTIVITÉ : DÉFI QUIZ ÉVALUATION
// ==========================================

let quizQuestions = [];
let quizCurrentIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function initQuiz(chapter) {
    quizQuestions = chapter.quiz;
    quizCurrentIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    
    document.querySelector('.quiz-progress-section').classList.remove('hidden');
    document.querySelector('.quiz-question-card').classList.remove('hidden');
    document.getElementById('quiz-options-container').classList.remove('hidden');
    document.getElementById('quiz-feedback-box').classList.add('hidden');
    document.getElementById('btn-quiz-next').classList.add('hidden');
    document.getElementById('quiz-completion-box').classList.add('hidden');
    
    renderQuizQuestion();
}

function renderQuizQuestion() {
    quizAnswered = false;
    const q = quizQuestions[quizCurrentIndex];
    
    // Mises à jour des indicateurs de progression
    document.getElementById('quiz-question-counter').textContent = `Question ${quizCurrentIndex + 1} / ${quizQuestions.length}`;
    const pct = ((quizCurrentIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('quiz-progress').style.width = `${pct}%`;
    
    // Remplissage du texte de la question
    document.getElementById('quiz-question-text').textContent = q.question;
    
    // Remplissage des boutons d'options
    const optionsGrid = document.getElementById('quiz-options-container');
    optionsGrid.innerHTML = '';
    
    q.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.textContent = choice;
        btn.addEventListener('click', () => {
            if (quizAnswered) return;
            handleQuizAnswer(index);
        });
        optionsGrid.appendChild(btn);
    });
    
    // Masquage du feedback et du bouton suivant
    document.getElementById('quiz-feedback-box').classList.add('hidden');
    document.getElementById('btn-quiz-next').classList.add('hidden');
}

// Traitement de la réponse cliquée
function handleQuizAnswer(selectedIndex) {
    quizAnswered = true;
    const q = quizQuestions[quizCurrentIndex];
    const grid = document.getElementById('quiz-options-container');
    const buttons = grid.querySelectorAll('.quiz-option-btn');
    
    // Désactiver tous les choix et colorer la bonne réponse
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === q.answerIndex) {
            btn.classList.add('correct');
        }
    });
    
    const feedbackBox = document.getElementById('quiz-feedback-box');
    const feedbackStatus = document.getElementById('quiz-feedback-status');
    const feedbackExplanation = document.getElementById('quiz-feedback-explanation');
    
    if (selectedIndex === q.answerIndex) {
        quizScore++;
        feedbackBox.className = 'quiz-feedback-box neo-card correct';
        feedbackStatus.textContent = 'Correct ! 🎉';
    } else {
        buttons[selectedIndex].classList.add('wrong');
        feedbackBox.className = 'quiz-feedback-box neo-card wrong';
        feedbackStatus.textContent = 'Incorrect ❌';
    }
    
    feedbackExplanation.textContent = q.explanation;
    feedbackBox.classList.remove('hidden');
    
    // Actionner le bouton Continuer
    const nextBtn = document.getElementById('btn-quiz-next');
    if (quizCurrentIndex === quizQuestions.length - 1) {
        nextBtn.textContent = 'Voir le Bilan 🏁';
    } else {
        nextBtn.textContent = 'Continuer →';
    }
    nextBtn.classList.remove('hidden');
}

document.getElementById('btn-quiz-next').addEventListener('click', () => {
    quizCurrentIndex++;
    if (quizCurrentIndex < quizQuestions.length) {
        renderQuizQuestion();
    } else {
        showQuizCompletionScreen();
    }
});

// Écran de fin du quiz
function showQuizCompletionScreen() {
    // Masquer la zone de questions
    document.querySelector('.quiz-progress-section').classList.add('hidden');
    document.querySelector('.quiz-question-card').classList.add('hidden');
    document.getElementById('quiz-options-container').classList.add('hidden');
    document.getElementById('quiz-feedback-box').classList.add('hidden');
    document.getElementById('btn-quiz-next').classList.add('hidden');
    
    // Calcul des gains
    const scoreVal = quizScore;
    const baseXP = scoreVal * 5;
    let bonusXP = 0;
    
    if (scoreVal === 5) {
        bonusXP = 30; // 100% juste
    } else if (scoreVal >= 4) {
        bonusXP = 10; // >=80% juste
    }
    
    const totalXP = baseXP + bonusXP;
    
    // Enregistrement de la meilleure performance
    const previousBest = state.quizScores[currentChapterId] || 0;
    state.quizScores[currentChapterId] = Math.max(previousBest, quizScore);
    
    // Enregistrement dans l'historique
    const chapter = database[currentSubject].chapters.find(c => c.id === currentChapterId);
    const historyItem = {
        subject: currentSubject,
        chapterId: currentChapterId,
        chapterTitle: chapter.title,
        score: quizScore,
        maxScore: quizQuestions.length,
        activity: 'Défi Quiz',
        date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    };
    state.quizHistory.push(historyItem);
    
    // Application de la progression et de l'XP
    addXp(totalXP);
    markActivityDone();
    
    // Vérification des badges
    const newBadges = checkAndUnlockBadges();
    
    // Remplir la vue de Bilan
    document.getElementById('quiz-final-score').textContent = `${quizScore} / ${quizQuestions.length}`;
    
    let xpMsg = `+${baseXP} XP pour vos réponses`;
    if (bonusXP > 0) {
        xpMsg += ` + ${bonusXP} XP de Bonus !`;
    }
    document.getElementById('quiz-xp-reward').textContent = xpMsg;
    
    const badgeReward = document.getElementById('quiz-badge-reward');
    if (newBadges.length > 0) {
        badgeReward.classList.remove('hidden');
        const badgeNames = newBadges.map(id => badgesData.find(b => b.id === id).name);
        badgeReward.innerHTML = `🏅 <strong>Badge(s) Débloqué(s) :</strong> ${badgeNames.join(', ')} !`;
    } else {
        badgeReward.classList.add('hidden');
    }
    
    // Activer l'affichage
    document.getElementById('quiz-completion-box').classList.remove('hidden');
    
    // Déclenchement des confettis
    triggerConfetti();
}

document.getElementById('btn-finish-quiz').addEventListener('click', () => {
    renderSubjectMenu(currentSubject);
    switchView('view-subject');
});

// ==========================================
// 12. EFFET PREMIUM CONFETTI (HTML5 CANVAS)
// ==========================================

function triggerConfetti() {
    const holder = document.getElementById('confetti-canvas-holder');
    if (!holder) return;
    
    holder.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    
    holder.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const colors = ['#7C3AED', '#2563EB', '#EA580C', '#059669', '#F59E0B', '#EF4444'];
    const confettiCount = 120;
    const confettis = [];
    
    for (let i = 0; i < confettiCount; i++) {
        confettis.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltAngleIncremental: Math.random() * 0.07 + 0.02,
            tiltAngle: 0
        });
    }
    
    let frames = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = false;
        
        confettis.forEach((c, index) => {
            c.tiltAngle += c.tiltAngleIncremental;
            c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
            c.x += Math.sin(c.tiltAngle);
            c.tilt = Math.sin(c.tiltAngle - index / 3) * 15;
            
            if (c.y < canvas.height) {
                active = true;
            }
            
            ctx.beginPath();
            ctx.lineWidth = c.r;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r / 2, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 2);
            ctx.stroke();
        });
        
        frames++;
        if (active && frames < 220) {
            requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            canvas.remove();
        }
    }
    
    draw();
}

// ==========================================
// 13. BOOTSTRAP DE L'APPLICATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Charger l'état
    loadState();
    
    // 1b. Gérer le reset hebdomadaire si la semaine a changé
    checkWeeklyReset();
    
    // 2. Calculer/Valider la flamme (streak)
    const todayStr = getLocalDateString();
    const yesterdayStr = getYesterdayDateString();
    
    if (state.lastActiveDate) {
        if (state.lastActiveDate !== todayStr && state.lastActiveDate !== yesterdayStr) {
            state.streak = 0;
            saveState();
        }
    } else {
        state.streak = 0;
    }
    
    // 3. Vue initiale (Dashboard)
    switchView('view-dashboard');
    updateDashboardStats();
    
    // 4. Configurer les cartes du dashboard
    document.querySelectorAll('.subject-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Éviter le double déclenchement si on clique sur le bouton lui-même
            if (e.target.tagName === 'BUTTON') return;
            const subject = card.getAttribute('data-subject');
            if (subject) {
                renderSubjectMenu(subject);
                switchView('view-subject');
            }
        });
    });
    
    // Boutons d'accès direct
    document.querySelectorAll('.btn-enter-subject').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const subject = btn.getAttribute('data-subject');
            if (subject) {
                renderSubjectMenu(subject);
                switchView('view-subject');
            }
        });
    });
});
