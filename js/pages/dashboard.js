// ============================================
// DASHBOARD PAGE FUNCTIONS
// ============================================

export function loadDashboard() {
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;

    // Build dashboard HTML
    const dashboardHTML = `
        <!-- Welcome Banner -->
        <div class="welcome-banner">
            <div class="welcome-content">
                <h1>Bonjour, <span id="userGreeting">Admin</span> ! 👋</h1>
                <p>Voici votre tableau de bord GeoFleete Pro.</p>
                <div class="welcome-stats">
                    <div class="stat">
                        <i class="fas fa-calendar-day"></i>
                        <span id="currentDate">Chargement...</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-clock"></i>
                        <span id="currentTime">--:--</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- KPI Cards -->
        <div class="kpi-grid">
            <div class="kpi-card primary">
                <div class="kpi-icon"><i class="fas fa-money-bill-wave"></i></div>
                <div class="kpi-content">
                    <h3 class="kpi-value" id="kpiRevenue">DH12,450</h3>
                    <p class="kpi-label">Revenu mensuel</p>
                    <div class="kpi-trend positive"><i class="fas fa-arrow-up"></i><span>12.5%</span></div>
                </div>
            </div>

            <div class="kpi-card success">
                <div class="kpi-icon"><i class="fas fa-shopping-cart"></i></div>
                <div class="kpi-content">
                    <h3 class="kpi-value" id="kpiOrders">48</h3>
                    <p class="kpi-label">Commandes</p>
                    <div class="kpi-trend positive"><i class="fas fa-arrow-up"></i><span>8.2%</span></div>
                </div>
            </div>

            <div class="kpi-card info">
                <div class="kpi-icon"><i class="fas fa-users"></i></div>
                <div class="kpi-content">
                    <h3 class="kpi-value" id="kpiClients">127</h3>
                    <p class="kpi-label">Clients actifs</p>
                    <div class="kpi-trend positive"><i class="fas fa-arrow-up"></i><span>3 nouveaux</span></div>
                </div>
            </div>

            <div class="kpi-card warning">
                <div class="kpi-icon"><i class="fas fa-satellite-dish"></i></div>
                <div class="kpi-content">
                    <h3 class="kpi-value" id="kpiDevices">89</h3>
                    <p class="kpi-label">Appareils actifs</p>
                    <div class="kpi-trend negative"><i class="fas fa-exclamation-circle"></i><span>2 en panne</span></div>
                </div>
            </div>
        </div>

        <!-- Charts -->
        <div class="charts-grid">
            <div class="chart-card">
                <div class="chart-header">
                    <h3>Revenu mensuel</h3>
                </div>
                <div class="chart-container">
                    <canvas id="revenueChart" height="250"></canvas>
                </div>
            </div>

            <div class="chart-card">
                <div class="chart-header">
                    <h3>Distribution des commandes</h3>
                </div>
                <div class="chart-container">
                    <canvas id="ordersPie" height="250"></canvas>
                </div>
            </div>
        </div>

        <!-- Activity -->
        <div class="activity-section">
            <div class="section-header">
                <h3>Activité récente</h3>
                <a href="#activity" class="view-all">Voir tout</a>
            </div>
            <div class="activity-list" id="activityList">
                <!-- Activities loaded dynamically -->
            </div>
        </div>
    `;

    // Clear content area and inject dashboard
    contentArea.innerHTML = dashboardHTML;

    // Initialize dashboard components
    setupDashboardEvents();
    loadRecentActivity();
    updateDashboardCounters();
}

export function setupDashboardEvents() {
    initializeCharts();
    loadRecentActivity();
}

export function initializeCharts() {
    // Store charts globally for later updates
    window.app = window.app || {};
    window.app.charts = window.app.charts || {};

    Chart.defaults.font.family = 'Inter, system-ui, sans-serif';
    Chart.defaults.color = '#64748b';
    
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        window.app.charts.revenue = new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                datasets: [{
                    label: 'Revenu mensuel',
                    data: [8200, 9400, 10020, 8900, 11230, 12500],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(226, 232, 240, 0.5)' },
                        ticks: {
                            callback: function(value) {
                                return 'DH' + value.toLocaleString();
                            }
                        }
                    },
                    x: {
                        grid: { color: 'rgba(226, 232, 240, 0.5)' }
                    }
                }
            }
        });
    }
    
    const ordersCtx = document.getElementById('ordersPie');
    if (ordersCtx) {
        window.app.charts.ordersPie = new Chart(ordersCtx, {
            type: 'doughnut',
            data: {
                labels: ['Livrée', 'En cours', 'Annulée'],
                datasets: [{
                    data: [45, 30, 25],
                    backgroundColor: ['#22c55e', '#3b82f6', '#ef4444'],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
}

export function loadRecentActivity() {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;
    
    const activities = [
        {
            type: 'success',
            icon: 'shopping-cart',
            title: 'Nouvelle commande',
            description: 'Commande #B91339B1 pour MIZA EQUIPEMENT',
            time: 'Il y a 5 minutes'
        },
        {
            type: 'info',
            icon: 'user-plus',
            title: 'Nouveau client',
            description: 'Société Alpha ajoutée',
            time: 'Il y a 1 heure'
        },
        {
            type: 'warning',
            icon: 'exclamation-triangle',
            title: 'Appareil hors ligne',
            description: 'Tracker GPS-003 hors ligne',
            time: 'Il y a 2 heures'
        }
    ];
    
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item ${activity.type}">
            <div class="activity-icon">
                <i class="fas fa-${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-description">${activity.description}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

export function updateDashboardCounters() {
    const clients = JSON.parse(localStorage.getItem('geofleete_clients') || '[]');
    const orders = JSON.parse(localStorage.getItem('geofleete_orders') || '[]');
    const devices = JSON.parse(localStorage.getItem('geofleete_devices') || '[]');
    
    // Update KPIs
    document.getElementById('kpiClients').textContent = clients.length;
    document.getElementById('kpiOrders').textContent = orders.length;
    document.getElementById('kpiDevices').textContent = devices.length;
    
    // Calculate total revenue
    const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
    document.getElementById('kpiRevenue').textContent = `DH${totalRevenue.toLocaleString()}`;
    
    // Update badges
    document.getElementById('clientsCount').textContent = clients.length;
    document.getElementById('ordersCount').textContent = orders.length;
    document.getElementById('devicesCount').textContent = devices.length;
}
