// ============================================
// DAILY CHALLENGE GENERATOR - JAVASCRIPT
// ============================================

// Storage Keys
const CUSTOM_CHALLENGES_KEY = 'customChallenges';
const COMPLETION_KEY = 'challengeCompletion';
const DAILY_CHALLENGE_COMPLETION_KEY = 'dailyChallengeCompletion';

// Large preloaded list of default challenges
const DEFAULT_CHALLENGES = [
    // Health & Fitness
    'Exercise for 30 minutes',
    'Drink 8 glasses of water',
    'Do 10 minutes of yoga',
    'Take a 20-minute walk',
    'Do 20 push-ups',
    'Stretch for 10 minutes',
    'Go for a run or jog',
    'Do a workout video',
    'Walk 10,000 steps',
    'Do a 5-minute plank',
    
    // Learning & Development
    'Read for 30 minutes',
    'Learn something new',
    'Practice a new skill',
    'Complete a coding challenge',
    'Read one chapter of a book',
    'Listen to an educational podcast',
    'Take an online course lesson',
    'Learn 10 new vocabulary words',
    'Watch a TED talk',
    'Study a new topic for 20 minutes',
    
    // Productivity & Work
    'Complete your most important task',
    'Clear your email inbox',
    'Organize your workspace',
    'Plan your day',
    'Take a productivity break',
    'Review your goals',
    'Write down 3 daily wins',
    'Clean your desk',
    'File important documents',
    'Update your to-do list',
    
    // Mindfulness & Mental Health
    'Meditate for 10 minutes',
    'Practice deep breathing exercises',
    'Journal for 15 minutes',
    'Practice gratitude (write 3 things)',
    'Do a mindfulness exercise',
    'Take a digital detox hour',
    'Practice positive affirmations',
    'Do a body scan meditation',
    'Write your thoughts in a journal',
    'Spend 15 minutes in nature',
    
    // Social & Relationships
    'Call a friend or family member',
    'Send a supportive message to someone',
    'Have a meaningful conversation',
    'Compliment someone',
    'Reach out to an old friend',
    'Help someone today',
    'Practice active listening',
    'Share something positive with others',
    'Check in with a loved one',
    'Join a community activity',
    
    // Creativity & Hobbies
    'Paint or draw something',
    'Write a short story or poem',
    'Play a musical instrument',
    'Create something artistic',
    'Photograph something beautiful',
    'Write in a creative journal',
    'Try a new recipe',
    'Explore a new hobby',
    'Create a mood board',
    'Sketch or doodle for 20 minutes',
    
    // Home & Organization
    'Organize one closet or drawer',
    'Do laundry',
    'Clean your room',
    'Meal prep for the week',
    'Water your plants',
    'Wash your car',
    'Deep clean the bathroom',
    'Organize your digital files',
    'Cook a healthy meal',
    'Do a 10-minute tidy-up',
    
    // Financial & Planning
    'Review your budget',
    'Save a small amount of money',
    'Track your expenses',
    'Plan your finances',
    'Research an investment',
    'Cancel unused subscriptions',
    'Create a savings goal',
    'Review your bank statements',
    'Plan next month\'s budget',
    'Research a financial goal',
    
    // Personal Growth
    'Set a personal goal',
    'Reflect on your progress',
    'Identify an area to improve',
    'Practice a life skill',
    'Learn from a mistake',
    'Read inspiring content',
    'Write down your dreams',
    'Challenge yourself',
    'Practice self-compassion',
    'Review and adjust your goals',
    
    // Sleep & Rest
    'Get 8 hours of sleep',
    'Go to bed 30 minutes early',
    'Create a bedtime routine',
    'Avoid screens 1 hour before bed',
    'Take a relaxing bath',
    'Do a nighttime stretch',
    'Put your phone away',
    'Sleep without distractions',
    'Rest for at least 8 hours',
    'Maintain a consistent sleep schedule',
];

// DOM Elements
const challengeInput = document.getElementById('challengeInput');
const addBtn = document.getElementById('addBtn');
const defaultChallengesList = document.getElementById('defaultChallengesList');
const customChallengesList = document.getElementById('customChallengesList');
const clearCustomBtn = document.getElementById('clearCustomBtn');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const customCount = document.getElementById('customCount');
const featuredChallenge = document.getElementById('featuredChallenge');
const dailyChallengeCheckbox = document.getElementById('dailyChallengeCheckbox');
const dateDisplay = document.getElementById('dateDisplay');
const allChallengesTab = document.getElementById('allChallengesTab');
const completedChallengesTab = document.getElementById('completedChallengesTab');
const pendingChallengesTab = document.getElementById('pendingChallengesTab');

// Filter state
let currentFilter = 'all';

// ============================================
// CHALLENGE OF THE DAY LOGIC
// ============================================

/**
 * Get the challenge of the day based on current date
 * @returns {string} Challenge text for today
 */
function getChallengeOfTheDay() {
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const index = dayOfYear % DEFAULT_CHALLENGES.length;
    return DEFAULT_CHALLENGES[index];
}

/**
 * Check if today's challenge is marked as completed
 * @returns {boolean} Whether today's challenge is completed
 */
function isDailyChallengeCompleted() {
    const today = new Date().toDateString();
    const completion = JSON.parse(localStorage.getItem(DAILY_CHALLENGE_COMPLETION_KEY) || '{}');
    return completion[today] || false;
}

/**
 * Mark today's challenge as completed
 * @param {boolean} isCompleted - Whether the challenge is completed
 */
function setDailyChallengeCompletion(isCompleted) {
    const today = new Date().toDateString();
    const completion = JSON.parse(localStorage.getItem(DAILY_CHALLENGE_COMPLETION_KEY) || '{}');
    completion[today] = isCompleted;
    localStorage.setItem(DAILY_CHALLENGE_COMPLETION_KEY, JSON.stringify(completion));
}

/**
 * Render the challenge of the day
 */
function renderChallengeOfTheDay() {
    const challenge = getChallengeOfTheDay();
    const today = new Date();
    
    // Format date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = today.toLocaleDateString('en-US', options);
    
    featuredChallenge.textContent = challenge;
    dateDisplay.textContent = formattedDate;
    dailyChallengeCheckbox.checked = isDailyChallengeCompleted();
}

// ============================================
// CUSTOM CHALLENGE MANAGEMENT FUNCTIONS
// ============================================

/**
 * Load custom challenges from localStorage
 * @returns {Array} Array of custom challenge objects
 */
function loadCustomChallenges() {
    const stored = localStorage.getItem(CUSTOM_CHALLENGES_KEY);
    return stored ? JSON.parse(stored) : [];
}

/**
 * Save custom challenges to localStorage
 * @param {Array} challenges - Array of custom challenge objects
 */
function saveCustomChallenges(challenges) {
    localStorage.setItem(CUSTOM_CHALLENGES_KEY, JSON.stringify(challenges));
}

/**
 * Add a new custom challenge
 * @param {string} text - Challenge description
 */
function addCustomChallenge(text) {
    if (!text.trim()) {
        alert('Please enter a challenge!');
        return;
    }

    const challenges = loadCustomChallenges();
    const newChallenge = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
    };

    challenges.push(newChallenge);
    saveCustomChallenges(challenges);

    challengeInput.value = '';
    challengeInput.focus();

    renderChallenges();
}

/**
 * Toggle custom challenge completion status
 * @param {number} id - Challenge ID
 */
function toggleCustomChallenge(id) {
    const challenges = loadCustomChallenges();
    const challenge = challenges.find(c => c.id === id);

    if (challenge) {
        challenge.completed = !challenge.completed;
        saveCustomChallenges(challenges);
        renderChallenges();
    }
}

/**
 * Delete a custom challenge
 * @param {number} id - Challenge ID
 */
function deleteCustomChallenge(id) {
    const challenges = loadCustomChallenges();
    const filtered = challenges.filter(c => c.id !== id);
    saveCustomChallenges(filtered);
    renderChallenges();
}

/**
 * Clear all custom challenges after confirmation
 */
function clearAllCustomChallenges() {
    if (confirm('Are you sure you want to delete all custom challenges? This cannot be undone.')) {
        localStorage.removeItem(CUSTOM_CHALLENGES_KEY);
        renderChallenges();
    }
}

// ============================================
// DEFAULT CHALLENGES COMPLETION TRACKING
// ============================================

/**
 * Load completion status for default challenges
 * @returns {Object} Object with challenge text as key and completion status as value
 */
function loadDefaultChallengeCompletion() {
    const stored = localStorage.getItem(COMPLETION_KEY);
    return stored ? JSON.parse(stored) : {};
}

/**
 * Save completion status for default challenges
 * @param {Object} completion - Completion status object
 */
function saveDefaultChallengeCompletion(completion) {
    localStorage.setItem(COMPLETION_KEY, JSON.stringify(completion));
}

/**
 * Toggle default challenge completion status
 * @param {string} challengeText - Challenge text
 */
function toggleDefaultChallenge(challengeText) {
    const completion = loadDefaultChallengeCompletion();
    completion[challengeText] = !completion[challengeText];
    saveDefaultChallengeCompletion(completion);
    renderChallenges();
}

// ============================================
// RENDERING FUNCTIONS
// ============================================

/**
 * Render custom challenges to the DOM
 */
function renderCustomChallenges() {
    const challenges = loadCustomChallenges();

    customChallengesList.innerHTML = '';

    if (challenges.length === 0) {
        customChallengesList.innerHTML = '<p class="empty-state">No custom challenges yet. Add one above!</p>';
        clearCustomBtn.disabled = true;
        return;
    }

    challenges.forEach(challenge => {
        const challengeItem = createChallengeElement(challenge, 'custom');
        customChallengesList.appendChild(challengeItem);
    });

    clearCustomBtn.disabled = false;
}

/**
 * Render default challenges to the DOM based on filter
 */
function renderDefaultChallenges() {
    const completion = loadDefaultChallengeCompletion();
    let filteredChallenges = DEFAULT_CHALLENGES;

    if (currentFilter === 'completed') {
        filteredChallenges = DEFAULT_CHALLENGES.filter(c => completion[c]);
    } else if (currentFilter === 'pending') {
        filteredChallenges = DEFAULT_CHALLENGES.filter(c => !completion[c]);
    }

    defaultChallengesList.innerHTML = '';

    if (filteredChallenges.length === 0) {
        defaultChallengesList.innerHTML = `<p class="empty-state">No ${currentFilter} challenges found.</p>`;
        return;
    }

    filteredChallenges.forEach(challengeText => {
        const isCompleted = completion[challengeText] || false;
        const challengeItem = createDefaultChallengeElement(challengeText, isCompleted);
        defaultChallengesList.appendChild(challengeItem);
    });
}

/**
 * Create a custom challenge DOM element
 * @param {Object} challenge - Challenge object
 * @param {string} type - Type of challenge ('custom')
 * @returns {HTMLElement} Challenge item element
 */
function createChallengeElement(challenge, type) {
    const div = document.createElement('div');
    div.className = `challenge-item ${challenge.completed ? 'completed' : ''}`;

    div.innerHTML = `
        <input 
            type="checkbox" 
            class="challenge-checkbox"
            ${challenge.completed ? 'checked' : ''}
            data-id="${challenge.id}"
        >
        <span class="challenge-text">${escapeHtml(challenge.text)}</span>
        <button class="challenge-delete" data-id="${challenge.id}" title="Delete">
            ✕
        </button>
    `;

    const checkbox = div.querySelector('.challenge-checkbox');
    const deleteBtn = div.querySelector('.challenge-delete');

    if (type === 'custom') {
        checkbox.addEventListener('change', () => toggleCustomChallenge(challenge.id));
        deleteBtn.addEventListener('click', () => deleteCustomChallenge(challenge.id));
    }

    return div;
}

/**
 * Create a default challenge DOM element
 * @param {string} challengeText - Challenge text
 * @param {boolean} isCompleted - Whether challenge is completed
 * @returns {HTMLElement} Challenge item element
 */
function createDefaultChallengeElement(challengeText, isCompleted) {
    const div = document.createElement('div');
    div.className = `challenge-item ${isCompleted ? 'completed' : ''}`;

    div.innerHTML = `
        <input 
            type="checkbox" 
            class="challenge-checkbox"
            ${isCompleted ? 'checked' : ''}
            data-challenge="${escapeHtml(challengeText)}"
        >
        <span class="challenge-text">${escapeHtml(challengeText)}</span>
    `;

    const checkbox = div.querySelector('.challenge-checkbox');
    checkbox.addEventListener('change', () => toggleDefaultChallenge(challengeText));

    return div;
}

/**
 * Update statistics display
 */
function updateStats() {
    const defaultCompletion = loadDefaultChallengeCompletion();
    const customChallenges = loadCustomChallenges();
    
    const totalChallenges = DEFAULT_CHALLENGES.length + customChallenges.length;
    const completedDefault = Object.values(defaultCompletion).filter(Boolean).length;
    const completedCustom = customChallenges.filter(c => c.completed).length;
    const totalCompleted = completedDefault + completedCustom;

    totalCount.textContent = totalChallenges;
    completedCount.textContent = totalCompleted;
    customCount.textContent = customChallenges.length;
}

/**
 * Render all challenges
 */
function renderChallenges() {
    renderDefaultChallenges();
    renderCustomChallenges();
    updateStats();
}

/**
 * Escape HTML special characters to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// EVENT LISTENERS
// ============================================

// Add custom challenge when button is clicked
addBtn.addEventListener('click', () => {
    addCustomChallenge(challengeInput.value);
});

// Add custom challenge when Enter key is pressed
challengeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addCustomChallenge(challengeInput.value);
    }
});

// Clear all custom challenges
clearCustomBtn.addEventListener('click', clearAllCustomChallenges);

// Daily challenge checkbox
dailyChallengeCheckbox.addEventListener('change', () => {
    setDailyChallengeCompletion(dailyChallengeCheckbox.checked);
    updateStats();
});

// Tab filter buttons
allChallengesTab.addEventListener('click', () => {
    currentFilter = 'all';
    updateTabButtons();
    renderDefaultChallenges();
});

completedChallengesTab.addEventListener('click', () => {
    currentFilter = 'completed';
    updateTabButtons();
    renderDefaultChallenges();
});

pendingChallengesTab.addEventListener('click', () => {
    currentFilter = 'pending';
    updateTabButtons();
    renderDefaultChallenges();
});

/**
 * Update active tab button styling
 */
function updateTabButtons() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-filter') === currentFilter) {
            tab.classList.add('active');
        }
    });
}

// ============================================
// DARK MODE FUNCTIONALITY
// ============================================

const THEME_KEY = 'theme-preference';
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

/**
 * Check if system prefers dark mode
 * @returns {boolean} True if system prefers dark mode
 */
function systemPrefersDark() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Get user's theme preference from localStorage or system preference
 * @returns {string} 'dark' or 'light'
 */
function getThemePreference() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) {
        return stored;
    }
    return systemPrefersDark() ? 'dark' : 'light';
}

/**
 * Apply theme to the document
 * @param {string} theme - 'dark' or 'light'
 */
function applyTheme(theme) {
    if (theme === 'dark') {
        htmlElement.classList.add('dark-mode');
        updateThemeIcon('☀️');
    } else {
        htmlElement.classList.remove('dark-mode');
        updateThemeIcon('🌙');
    }
    localStorage.setItem(THEME_KEY, theme);
}

/**
 * Update the theme toggle icon
 * @param {string} icon - Icon emoji to display
 */
function updateThemeIcon(icon) {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = icon;
    }
}

/**
 * Get current theme
 * @returns {string} 'dark' or 'light'
 */
function getCurrentTheme() {
    return htmlElement.classList.contains('dark-mode') ? 'dark' : 'light';
}

/**
 * Toggle between dark and light mode
 */
function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
}

/**
 * Listen for system theme changes
 */
function setupThemeListener() {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    darkModeQuery.addEventListener('change', (e) => {
        // Only auto-update if user hasn't set a preference
        if (!localStorage.getItem(THEME_KEY)) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Setup theme
    const theme = getThemePreference();
    applyTheme(theme);
    setupThemeListener();

    // Theme toggle button
    themeToggle.addEventListener('click', toggleTheme);
    themeToggle.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTheme();
        }
    });

    // Render challenges
    renderChallengeOfTheDay();
    renderChallenges();
    challengeInput.focus();
});

