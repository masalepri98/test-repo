// App State
let currentFilter = 'all';
let completedChallenges = new Set();

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    renderChallenges();
    updateStats();
    setupEventListeners();
});

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('offsec-progress');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            completedChallenges = new Set(data.completed || []);
        } catch (e) {
            console.error('Failed to load progress:', e);
            completedChallenges = new Set();
        }
    }
}

// Save progress to localStorage
function saveProgress() {
    const data = {
        completed: Array.from(completedChallenges),
        lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('offsec-progress', JSON.stringify(data));
}

// Render challenges
function renderChallenges() {
    const container = document.getElementById('challengesContainer');
    container.innerHTML = '';

    const filteredChallenges = currentFilter === 'all'
        ? challenges
        : challenges.filter(c => c.category === currentFilter);

    filteredChallenges.forEach(challenge => {
        const card = createChallengeCard(challenge);
        container.appendChild(card);
    });
}

// Create challenge card element
function createChallengeCard(challenge) {
    const card = document.createElement('div');
    card.className = 'challenge-card';
    if (completedChallenges.has(challenge.day)) {
        card.classList.add('completed');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'challenge-checkbox';
    checkbox.checked = completedChallenges.has(challenge.day);
    checkbox.addEventListener('change', (e) => {
        handleCheckboxChange(challenge.day, e.target.checked);
    });

    const content = document.createElement('div');
    content.className = 'challenge-content';

    const header = document.createElement('div');
    header.className = 'challenge-header';

    const day = document.createElement('div');
    day.className = 'challenge-day';
    day.textContent = `Day ${challenge.day}`;

    const category = document.createElement('span');
    category.className = `challenge-category category-${challenge.category}`;
    category.textContent = challenge.category;

    header.appendChild(day);
    header.appendChild(category);

    const title = document.createElement('div');
    title.className = 'challenge-title';
    title.textContent = challenge.title;

    const description = document.createElement('div');
    description.className = 'challenge-description';
    description.textContent = challenge.description;

    content.appendChild(header);
    content.appendChild(title);
    content.appendChild(description);

    card.appendChild(checkbox);
    card.appendChild(content);

    return card;
}

// Handle checkbox change
function handleCheckboxChange(day, checked) {
    if (checked) {
        completedChallenges.add(day);
    } else {
        completedChallenges.delete(day);
    }
    saveProgress();
    updateStats();
    renderChallenges();
}

// Update statistics
function updateStats() {
    const completed = completedChallenges.size;
    const percentage = Math.round((completed / 100) * 100);

    document.getElementById('completedCount').textContent = completed;
    document.getElementById('progressPercent').textContent = `${percentage}%`;
    document.getElementById('progressBar').style.width = `${percentage}%`;

    // Calculate streak
    const streak = calculateStreak();
    document.getElementById('currentStreak').textContent = streak;
}

// Calculate current streak
function calculateStreak() {
    if (completedChallenges.size === 0) return 0;

    let streak = 0;
    const sortedDays = Array.from(completedChallenges).sort((a, b) => b - a);

    // Find the latest completed day
    let currentDay = sortedDays[0];

    // Count consecutive days backwards from the latest
    for (let day of sortedDays) {
        if (day === currentDay) {
            streak++;
            currentDay--;
        } else if (day < currentDay) {
            break;
        }
    }

    return streak;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderChallenges();
        });
    });

    // Reset button
    document.getElementById('resetBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            completedChallenges.clear();
            saveProgress();
            updateStats();
            renderChallenges();
        }
    });

    // Export button
    document.getElementById('exportBtn').addEventListener('click', exportProgress);
}

// Export progress as JSON
function exportProgress() {
    const data = {
        completed: Array.from(completedChallenges).sort((a, b) => a - b),
        total: 100,
        percentage: Math.round((completedChallenges.size / 100) * 100),
        streak: calculateStreak(),
        exportedAt: new Date().toISOString(),
        completedChallenges: challenges
            .filter(c => completedChallenges.has(c.day))
            .map(c => ({
                day: c.day,
                category: c.category,
                title: c.title
            }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `offsec-progress-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + E to export
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        exportProgress();
    }
});
