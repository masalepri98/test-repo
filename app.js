// OSINT Recon Automator - Main Application Logic

// Application State
const appState = {
    target: '',
    targetType: 'domain',
    scanResults: {},
    isScanning: false
};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
    // Start scan button
    document.getElementById('startScanBtn').addEventListener('click', startRecon);

    // Enter key in target input
    document.getElementById('targetInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            startRecon();
        }
    });

    // Export buttons
    document.getElementById('exportJsonBtn').addEventListener('click', exportAsJSON);
    document.getElementById('exportHtmlBtn').addEventListener('click', exportAsHTML);
    document.getElementById('clearResultsBtn').addEventListener('click', clearResults);
}

// Start reconnaissance scan
async function startRecon() {
    const targetInput = document.getElementById('targetInput');
    const targetType = document.getElementById('targetType').value;
    const target = targetInput.value.trim();

    if (!target) {
        alert('Please enter a target to scan');
        return;
    }

    if (appState.isScanning) {
        return;
    }

    // Update state
    appState.target = target;
    appState.targetType = targetType;
    appState.isScanning = true;
    appState.scanResults = {};

    // Update UI
    document.getElementById('startScanBtn').disabled = true;
    document.getElementById('startScanBtn').textContent = 'Scanning...';
    document.getElementById('scanProgress').style.display = 'block';

    // Reset all modules
    resetModules();

    // Define modules to run based on target type
    const modules = getModulesForTargetType(targetType);

    // Run all modules
    let completed = 0;
    const total = modules.length;

    for (const module of modules) {
        await runModule(module, target);
        completed++;
        updateProgress(completed, total, `Running ${module.name}...`);
    }

    // Scan complete
    appState.isScanning = false;
    document.getElementById('startScanBtn').disabled = false;
    document.getElementById('startScanBtn').textContent = 'Start Reconnaissance';
    document.getElementById('scanStatus').textContent = 'Scan Complete!';
    document.getElementById('progressBar').style.width = '100%';

    // Enable export buttons
    document.getElementById('exportJsonBtn').disabled = false;
    document.getElementById('exportHtmlBtn').disabled = false;
    document.getElementById('clearResultsBtn').disabled = false;
}

// Get modules to run based on target type
function getModulesForTargetType(type) {
    const allModules = [
        { id: 'domain', name: 'Domain Intelligence', func: OSINTModules.domainIntelligence, types: ['domain'] },
        { id: 'dns', name: 'DNS Enumeration', func: OSINTModules.dnsEnumeration, types: ['domain', 'ip'] },
        { id: 'subdomains', name: 'Subdomain Discovery', func: OSINTModules.subdomainDiscovery, types: ['domain'] },
        { id: 'email', name: 'Email Intelligence', func: OSINTModules.emailIntelligence, types: ['domain', 'email'] },
        { id: 'tech', name: 'Technology Detection', func: OSINTModules.technologyDetection, types: ['domain'] },
        { id: 'social', name: 'Social Media Presence', func: OSINTModules.socialMediaPresence, types: ['domain', 'username'] },
        { id: 'breaches', name: 'Breach Intelligence', func: OSINTModules.breachIntelligence, types: ['domain', 'email'] },
        { id: 'exposure', name: 'Public Exposure', func: OSINTModules.publicExposure, types: ['domain'] }
    ];

    return allModules.filter(module => module.types.includes(type));
}

// Run a single module
async function runModule(module, target) {
    const moduleCard = document.querySelector(`[data-module="${module.id}"]`);
    const statusEl = moduleCard.querySelector('.module-status');
    const resultsEl = moduleCard.querySelector('.info-list');

    // Update status to running
    statusEl.setAttribute('data-status', 'running');
    statusEl.textContent = 'Running';

    try {
        // Run the module function
        const results = await module.func(target);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1500));

        // Store results
        appState.scanResults[module.id] = results;

        // Update UI with results
        resultsEl.innerHTML = '';
        if (results && results.length > 0) {
            results.forEach(result => {
                const li = document.createElement('li');
                li.className = 'finding';
                li.innerHTML = `
                    <span class="finding-label">${result.label}:</span>
                    <span class="finding-value">${result.value}</span>
                `;
                resultsEl.appendChild(li);
            });

            statusEl.setAttribute('data-status', 'completed');
            statusEl.textContent = 'Completed';
        } else {
            resultsEl.innerHTML = '<li class="placeholder">No data found</li>';
            statusEl.setAttribute('data-status', 'completed');
            statusEl.textContent = 'No Results';
        }

    } catch (error) {
        console.error(`Error running module ${module.name}:`, error);
        statusEl.setAttribute('data-status', 'error');
        statusEl.textContent = 'Error';
        resultsEl.innerHTML = '<li class="placeholder" style="color: var(--danger)">An error occurred</li>';
    }
}

// Update progress bar
function updateProgress(completed, total, status) {
    const percentage = Math.round((completed / total) * 100);
    document.getElementById('progressBar').style.width = `${percentage}%`;
    document.getElementById('scanStatus').textContent = status;
    document.getElementById('scanCounter').textContent = `${completed}/${total} modules`;
}

// Reset all modules to idle state
function resetModules() {
    document.querySelectorAll('.module-card').forEach(card => {
        const statusEl = card.querySelector('.module-status');
        const resultsEl = card.querySelector('.info-list');

        statusEl.setAttribute('data-status', 'idle');
        statusEl.textContent = 'Idle';
        resultsEl.innerHTML = '<li class="placeholder">No data collected yet</li>';
    });
}

// Export results as JSON
function exportAsJSON() {
    const exportData = {
        target: appState.target,
        targetType: appState.targetType,
        scannedAt: new Date().toISOString(),
        results: appState.scanResults
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `osint-report-${appState.target.replace(/[^a-z0-9]/gi, '_')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Export results as HTML report
function exportAsHTML() {
    let html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>OSINT Report - ${appState.target}</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; background: #f5f5f5; }
        h1 { color: #333; }
        .meta { background: #fff; padding: 15px; margin-bottom: 20px; border-radius: 5px; }
        .module { background: #fff; padding: 20px; margin-bottom: 20px; border-radius: 5px; }
        .module h2 { color: #00ff41; margin-top: 0; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #00ff41; color: #000; }
    </style>
</head>
<body>
    <h1>OSINT Reconnaissance Report</h1>
    <div class="meta">
        <p><strong>Target:</strong> ${appState.target}</p>
        <p><strong>Type:</strong> ${appState.targetType}</p>
        <p><strong>Scanned:</strong> ${new Date().toLocaleString()}</p>
    </div>
`;

    for (const [moduleId, results] of Object.entries(appState.scanResults)) {
        const moduleName = moduleId.charAt(0).toUpperCase() + moduleId.slice(1).replace(/([A-Z])/g, ' $1');
        html += `
    <div class="module">
        <h2>${moduleName}</h2>
        <table>
            <thead><tr><th>Finding</th><th>Value</th></tr></thead>
            <tbody>
`;
        results.forEach(result => {
            html += `<tr><td>${result.label}</td><td>${result.value}</td></tr>\n`;
        });
        html += `
            </tbody>
        </table>
    </div>
`;
    }

    html += `
</body>
</html>
`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `osint-report-${appState.target.replace(/[^a-z0-9]/gi, '_')}-${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Clear all results
function clearResults() {
    if (confirm('Clear all scan results?')) {
        appState.scanResults = {};
        resetModules();
        document.getElementById('scanProgress').style.display = 'none';
        document.getElementById('exportJsonBtn').disabled = true;
        document.getElementById('exportHtmlBtn').disabled = true;
        document.getElementById('clearResultsBtn').disabled = true;
    }
}
