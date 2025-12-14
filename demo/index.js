
        class GeoFleeteApp {
            constructor() {
                this.currentUser = null;
                this.currentView = 'dashboard';
                this.charts = {};
                this.editingItem = null;
                this.editingType = null;
                
                // Données de démo
                this.demoData = {
                    clients: [
                        { id: 1, name: "MIZA EQUIPEMENT", phone: "0600000000", email: "contact@miza-equip.com", company: "MIZA EQUIPEMENT", orders: 12, status: "active" },
                        { id: 2, name: "Société Alpha", phone: "0600000001", email: "contact@alpha.com", company: "Alpha Logistics", orders: 3, status: "active" },
                        { id: 3, name: "Société X", phone: "0600000002", email: "contact@societe-x.com", company: "GeoFleete", orders: 1, status: "inactive" },
                        { id: 4, name: "BTP Maroc", phone: "0600000003", email: "contact@btp-maroc.com", company: "BTP Maroc SARL", orders: 5, status: "active" },
                        { id: 5, name: "Express Delivery", phone: "0600000004", email: "contact@express-delivery.com", company: "Express Delivery", orders: 8, status: "active" }
                    ],
                    orders: [
                        { id: "b91339b1", date: "2025-11-29", client: "MIZA EQUIPEMENT", amount: 1250, type: "GPS Premium", status: "livrée" },
                        { id: "c2234a12", date: "2025-11-28", client: "Société Alpha", amount: 760, type: "GPS Standard", status: "en cours" },
                        { id: "d332ab21", date: "2025-11-27", client: "Société X", amount: 420, type: "Installation", status: "annulée" },
                        { id: "e441bc32", date: "2025-11-26", client: "BTP Maroc", amount: 1890, type: "GPS Premium + Caméra", status: "livrée" },
                        { id: "f551cd43", date: "2025-11-25", client: "Express Delivery", amount: 950, type: "GPS Standard", status: "en cours" }
                    ],
                    devices: [
                        { id: "GPS-001", name: "Tracker camion 01", type: "GPS Premium", client: "MIZA EQUIPEMENT", vehicle: "Camion 01", status: "actif", lastActivity: "2025-11-29 14:30" },
                        { id: "GPS-002", name: "Tracker camionnette 12", type: "GPS Standard", client: "Société Alpha", vehicle: "Camionnette 12", status: "actif", lastActivity: "2025-11-29 10:15" },
                        { id: "GPS-003", name: "Tracker camion 07", type: "GPS Premium", client: "OUHADOU TRANS", vehicle: "Camion 07", status: "hors ligne", lastActivity: "2025-11-28 16:45" },
                        { id: "GPS-004", name: "Tracker voiture 03", type: "GPS Standard", client: "Express Delivery", vehicle: "Voiture 03", status: "actif", lastActivity: "2025-11-29 09:20" },
                        { id: "GPS-005", name: "Tracker utilitaire 05", type: "GPS Économique", client: "BTP Maroc", vehicle: "Utilitaire 05", status: "maintenance", lastActivity: "2025-11-27 11:00" }
                    ]
                };
                
                this.initializeApp();
            }
            
            initializeApp() {
                this.hideLoadingScreen();
                this.initializeAuth();
                this.initializeEvents();
                this.checkAuthState();
                this.initializeDateTime();
            }
            
            hideLoadingScreen() {
                setTimeout(() => {
                    const loadingScreen = document.getElementById('loadingScreen');
                    if (loadingScreen) {
                        loadingScreen.classList.add('hidden');
                    }
                }, 1000);
            }
            
            initializeAuth() {
                const demoUsers = [
                    {
                        id: 1,
                        username: 'admin',
                        email: 'admin@geofleete.com',
                        fullName: 'GeoFleete pro',
                        company: 'GeoFleete Pro',
                        password: 'admin123',
                        role: 'admin'
                    }
                ];
                
                if (!localStorage.getItem('geofleete_users')) {
                    localStorage.setItem('geofleete_users', JSON.stringify(demoUsers));
                }
                
                // Sauvegarder les données de démo
                localStorage.setItem('geofleete_clients', JSON.stringify(this.demoData.clients));
                localStorage.setItem('geofleete_orders', JSON.stringify(this.demoData.orders));
                localStorage.setItem('geofleete_devices', JSON.stringify(this.demoData.devices));
            }
            
            initializeEvents() {
                this.setupAuthEvents();
                this.setupNavigationEvents();
                this.setupDashboardEvents();
                this.setupDataEvents();
            }
            
            setupAuthEvents() {
                const loginTab = document.getElementById('loginTab');
                const registerTab = document.getElementById('registerTab');
                
                if (loginTab && registerTab) {
                    loginTab.addEventListener('click', () => this.switchAuthTab('login'));
                    registerTab.addEventListener('click', () => this.switchAuthTab('register'));
                }
                
                const loginForm = document.getElementById('loginForm');
                if (loginForm) {
                    loginForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        this.handleLogin();
                    });
                }
                
                const registerForm = document.getElementById('registerForm');
                if (registerForm) {
                    registerForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        this.handleRegister();
                    });
                }
                
                document.querySelectorAll('.toggle-password').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const input = e.target.closest('.password-input').querySelector('input');
                        const icon = e.target.querySelector('i');
                        
                        if (input.type === 'password') {
                            input.type = 'text';
                            icon.classList.remove('fa-eye');
                            icon.classList.add('fa-eye-slash');
                        } else {
                            input.type = 'password';
                            icon.classList.remove('fa-eye-slash');
                            icon.classList.add('fa-eye');
                        }
                    });
                });
            }
            
            switchAuthTab(tab) {
                const loginTab = document.getElementById('loginTab');
                const registerTab = document.getElementById('registerTab');
                const loginForm = document.getElementById('loginForm');
                const registerForm = document.getElementById('registerForm');
                
                if (tab === 'login') {
                    loginTab.classList.add('active');
                    registerTab.classList.remove('active');
                    loginForm.classList.add('active');
                    registerForm.classList.remove('active');
                    loginForm.style.display = 'block';
                    registerForm.style.display = 'none';
                } else {
                    registerTab.classList.add('active');
                    loginTab.classList.remove('active');
                    registerForm.classList.add('active');
                    loginForm.classList.remove('active');
                    registerForm.style.display = 'block';
                    loginForm.style.display = 'none';
                }
            }
            
            async handleLogin() {
                const username = document.getElementById('loginUsername').value.trim();
                const password = document.getElementById('loginPassword').value;
                
                if (!username || !password) {
                    this.showFormError('loginUsernameError', 'Le nom d\'utilisateur est requis');
                    this.showFormError('loginPasswordError', 'Le mot de passe est requis');
                    return;
                }
                
                this.showToast('Connexion en cours...', 'info');
                
                await new Promise(resolve => setTimeout(resolve, 500));
                
                const users = JSON.parse(localStorage.getItem('geofleete_users') || '[]');
                const user = users.find(u => u.username === username && u.password === password);
                
                if (!user) {
                    this.showToast('Erreur de connexion', 'Nom d\'utilisateur ou mot de passe incorrect', 'error');
                    return;
                }
                
                this.currentUser = user;
                localStorage.setItem('geofleete_current_user', JSON.stringify(user));
                
                this.showToast('Connexion réussie', `Bienvenue ${user.fullName} !`, 'success');
                this.showDashboard();
            }
            
            async handleRegister() {
                const fullName = document.getElementById('registerFullName').value.trim();
                const email = document.getElementById('registerEmail').value.trim();
                const company = document.getElementById('registerCompany').value.trim();
                const password = document.getElementById('registerPassword').value;
                const confirmPassword = document.getElementById('registerConfirmPassword').value;
                const acceptTerms = document.getElementById('acceptTerms').checked;
                
                let isValid = true;
                
                if (!fullName) {
                    this.showFormError('registerFullNameError', 'Le nom complet est requis');
                    isValid = false;
                }
                
                if (!email || !this.validateEmail(email)) {
                    this.showFormError('registerEmailError', 'Adresse email invalide');
                    isValid = false;
                }
                
                if (!company) {
                    this.showFormError('registerCompanyError', 'Le nom de la société est requis');
                    isValid = false;
                }
                
                if (password.length < 8) {
                    this.showFormError('registerPasswordError', 'Le mot de passe doit contenir au moins 8 caractères');
                    isValid = false;
                }
                
                if (password !== confirmPassword) {
                    this.showFormError('registerConfirmPasswordError', 'Les mots de passe ne correspondent pas');
                    isValid = false;
                }
                
                if (!acceptTerms) {
                    this.showFormError('termsError', 'Vous devez accepter les conditions d\'utilisation');
                    isValid = false;
                }
                
                if (!isValid) return;
                
                this.showToast('Création du compte en cours...', 'info');
                
                await new Promise(resolve => setTimeout(resolve, 500));
                
                const users = JSON.parse(localStorage.getItem('geofleete_users') || '[]');
                const username = email.split('@')[0];
                
                const newUser = {
                    id: users.length + 1,
                    username,
                    email,
                    fullName,
                    company,
                    password,
                    role: 'user'
                };
                
                users.push(newUser);
                localStorage.setItem('geofleete_users', JSON.stringify(users));
                
                this.showToast('Inscription réussie', 'Votre compte a été créé avec succès', 'success');
                this.switchAuthTab('login');
                
                document.getElementById('loginUsername').value = username;
                document.getElementById('loginPassword').value = '';
            }
            
            checkAuthState() {
                const userData = localStorage.getItem('geofleete_current_user');
                
                if (userData) {
                    try {
                        this.currentUser = JSON.parse(userData);
                        this.showDashboard();
                        return;
                    } catch (error) {
                        console.warn('Session invalide:', error);
                    }
                }
                
                this.showAuth();
            }
            
            showAuth() {
                document.getElementById('authSection').style.display = 'block';
                document.getElementById('appSection').style.display = 'none';
            }
            
            showDashboard() {
                document.getElementById('authSection').style.display = 'none';
                document.getElementById('appSection').style.display = 'flex';
                
                this.updateUserInfo();
                this.initializeDashboard();
            }
            
            updateUserInfo() {
                if (!this.currentUser) return;
                
                const userNameElements = document.querySelectorAll('#currentUserName, .user-name');
                userNameElements.forEach(el => {
                    el.textContent = this.currentUser.fullName;
                });
                
                const greetingElement = document.getElementById('userGreeting');
                if (greetingElement) {
                    const firstName = this.currentUser.fullName.split(' ')[0];
                    greetingElement.textContent = firstName;
                }
            }
            
            setupNavigationEvents() {
                const menuToggle = document.getElementById('menuToggle');
                const sidebarToggle = document.getElementById('sidebarToggle');
                const sidebar = document.getElementById('sidebar');
                
                if (menuToggle) {
                    menuToggle.addEventListener('click', () => {
                        sidebar.classList.toggle('show');
                    });
                }
                
                if (sidebarToggle) {
                    sidebarToggle.addEventListener('click', () => {
                        sidebar.classList.toggle('collapsed');
                    });
                }
                
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        const view = link.dataset.view;
                        this.switchView(view);
                        
                        if (window.innerWidth < 768) {
                            sidebar.classList.remove('show');
                        }
                    });
                });
                
                const logoutBtn = document.getElementById('logoutBtn');
                if (logoutBtn) {
                    logoutBtn.addEventListener('click', () => {
                        this.handleLogout();
                    });
                }
            }
            
            switchView(view) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.dataset.view === view) {
                        link.classList.add('active');
                    }
                });
                
                document.querySelectorAll('.view').forEach(viewEl => {
                    viewEl.classList.remove('active');
                    viewEl.style.display = 'none';
                });
                
                const targetView = document.getElementById(`${view}View`);
                if (targetView) {
                    targetView.classList.add('active');
                    targetView.style.display = 'block';
                }
                
                this.loadViewData(view);
            }
            
            setupDashboardEvents() {
                this.initializeCharts();
                this.loadRecentActivity();
            }
            
            initializeCharts() {
                Chart.defaults.font.family = 'Inter, system-ui, sans-serif';
                Chart.defaults.color = '#64748b';
                
                const revenueCtx = document.getElementById('revenueChart');
                if (revenueCtx) {
                    this.charts.revenue = new Chart(revenueCtx, {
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
                    this.charts.ordersPie = new Chart(ordersCtx, {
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
            
            loadRecentActivity() {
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
            
            setupDataEvents() {
                const addClientBtn = document.getElementById('addClientBtn');
                const addOrderBtn = document.getElementById('addOrderBtn');
                const addDeviceBtn = document.getElementById('addDeviceBtn');
                
                if (addClientBtn) addClientBtn.addEventListener('click', () => this.showCrudModal('client', null));
                if (addOrderBtn) addOrderBtn.addEventListener('click', () => this.showCrudModal('order', null));
                if (addDeviceBtn) addDeviceBtn.addEventListener('click', () => this.showCrudModal('device', null));
            }
            
            loadViewData(view) {
                switch (view) {
                    case 'clients':
                        this.loadClientsData();
                        break;
                    case 'orders':
                        this.loadOrdersData();
                        break;
                    case 'devices':
                        this.loadDevicesData();
                        break;
                }
            }
            
            // ============================================
            // FONCTIONS CRUD POUR CLIENTS
            // ============================================
            
            loadClientsData() {
                const clients = JSON.parse(localStorage.getItem('geofleete_clients') || '[]');
                const tableBody = document.getElementById('clientsTableBody');
                const totalElement = document.getElementById('clientsTotal');
                
                if (!tableBody) return;
                
                tableBody.innerHTML = clients.map(client => `
                    <tr>
                        <td>${client.id}</td>
                        <td><strong>${client.name}</strong></td>
                        <td>${client.phone}</td>
                        <td>${client.email}</td>
                        <td>${client.company}</td>
                        <td>
                            <span class="badge ${client.orders > 5 ? 'badge-success' : 'badge-info'}">
                                ${client.orders} commande${client.orders > 1 ? 's' : ''}
                            </span>
                        </td>
                        <td>
                            <span class="status ${client.status}">
                                <span class="status-dot"></span>
                                ${client.status === 'active' ? 'Actif' : 'Inactif'}
                            </span>
                        </td>
                        <td>
                            <div class="table-actions">
                                <button class="action-btn edit" onclick="app.showCrudModal('client', ${client.id})">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="action-btn delete" onclick="app.deleteItem('client', ${client.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                                <button class="action-btn view" onclick="app.viewDetails('client', ${client.id})">
                                    <i class="fas fa-eye"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('');
                
                if (totalElement) {
                    totalElement.textContent = clients.length;
                }
                
                document.getElementById('clientsCount').textContent = clients.length;
            }
            
            // ============================================
            // FONCTIONS CRUD POUR COMMANDES
            // ============================================
            
            loadOrdersData() {
                const orders = JSON.parse(localStorage.getItem('geofleete_orders') || '[]');
                const tableBody = document.getElementById('ordersTableBody');
                const totalElement = document.getElementById('ordersTotal');
                
                if (!tableBody) return;
                
                tableBody.innerHTML = orders.map(order => `
                    <tr>
                        <td><strong>${order.id}</strong></td>
                        <td>${order.date}</td>
                        <td>${order.client}</td>
                        <td><strong>DH${order.amount.toLocaleString()}</strong></td>
                        <td>${order.type}</td>
                        <td>
                            <span class="badge ${
                                order.status === 'livrée' ? 'badge-success' :
                                order.status === 'en cours' ? 'badge-warning' : 'badge-danger'
                            }">
                                ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                        </td>
                        <td>
                            <div class="table-actions">
                                <button class="action-btn edit" onclick="app.showCrudModal('order', '${order.id}')">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="action-btn delete" onclick="app.deleteItem('order', '${order.id}')">
                                    <i class="fas fa-trash"></i>
                                </button>
                                <button class="action-btn view" onclick="app.viewDetails('order', '${order.id}')">
                                    <i class="fas fa-eye"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('');
                
                if (totalElement) {
                    totalElement.textContent = orders.length;
                }
                
                document.getElementById('ordersCount').textContent = orders.length;
            }
            
            // ============================================
            // FONCTIONS CRUD POUR APPAREILS
            // ============================================
            
            loadDevicesData() {
                const devices = JSON.parse(localStorage.getItem('geofleete_devices') || '[]');
                const tableBody = document.getElementById('devicesTableBody');
                const totalElement = document.getElementById('devicesTotal');
                
                if (!tableBody) return;
                
                tableBody.innerHTML = devices.map(device => `
                    <tr>
                        <td><strong>${device.id}</strong></td>
                        <td>${device.name}</td>
                        <td>${device.type}</td>
                        <td>${device.client}</td>
                        <td>${device.vehicle}</td>
                        <td>
                            <span class="badge ${
                                device.status === 'actif' ? 'badge-success' :
                                device.status === 'hors ligne' ? 'badge-danger' : 'badge-warning'
                            }">
                                ${device.status.charAt(0).toUpperCase() + device.status.slice(1)}
                            </span>
                        </td>
                        <td>${device.lastActivity}</td>
                        <td>
                            <div class="table-actions">
                                <button class="action-btn edit" onclick="app.showCrudModal('device', '${device.id}')">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="action-btn delete" onclick="app.deleteItem('device', '${device.id}')">
                                    <i class="fas fa-trash"></i>
                                </button>
                                <button class="action-btn view" onclick="app.viewDetails('device', '${device.id}')">
                                    <i class="fas fa-eye"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `).join('');
                
                if (totalElement) {
                    totalElement.textContent = devices.length;
                }
                
                document.getElementById('devicesCount').textContent = devices.length;
            }
            
            // ============================================
            // MODAL CRUD GÉNÉRAL
            // ============================================
            
            showCrudModal(type, id) {
                this.editingType = type;
                this.editingItem = id;
                
                let title = '';
                let formHTML = '';
                let itemData = null;
                
                if (id) {
                    // Mode édition
                    const items = JSON.parse(localStorage.getItem(`geofleete_${type}s`) || '[]');
                    if (type === 'client') {
                        itemData = items.find(item => item.id === id);
                    } else {
                        itemData = items.find(item => item.id === id);
                    }
                }
                
                switch (type) {
                    case 'client':
                        title = id ? 'Modifier le client' : 'Nouveau client';
                        formHTML = `
                            <div class="form-group">
                                <label>Nom complet *</label>
                                <input type="text" id="modalClientName" class="form-control" 
                                    value="${itemData ? itemData.name : ''}" 
                                    placeholder="Nom du client" required>
                            </div>
                            <div class="form-group">
                                <label>Téléphone *</label>
                                <input type="tel" id="modalClientPhone" class="form-control"
                                    value="${itemData ? itemData.phone : ''}"
                                    placeholder="0600000000" required>
                            </div>
                            <div class="form-group">
                                <label>Email *</label>
                                <input type="email" id="modalClientEmail" class="form-control"
                                    value="${itemData ? itemData.email : ''}"
                                    placeholder="email@exemple.com" required>
                            </div>
                            <div class="form-group">
                                <label>Société *</label>
                                <input type="text" id="modalClientCompany" class="form-control"
                                    value="${itemData ? itemData.company : ''}"
                                    placeholder="Nom de la société" required>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Nombre de commandes</label>
                                    <input type="number" id="modalClientOrders" class="form-control"
                                        value="${itemData ? itemData.orders : 0}"
                                        min="0">
                                </div>
                                <div class="form-group">
                                    <label>Statut</label>
                                    <select id="modalClientStatus" class="form-control">
                                        <option value="active" ${itemData && itemData.status === 'active' ? 'selected' : ''}>Actif</option>
                                        <option value="inactive" ${itemData && itemData.status === 'inactive' ? 'selected' : ''}>Inactif</option>
                                    </select>
                                </div>
                            </div>
                        `;
                        break;
                        
                    case 'order':
                        title = id ? 'Modifier la commande' : 'Nouvelle commande';
                        const clients = JSON.parse(localStorage.getItem('geofleete_clients') || '[]');
                        const clientOptions = clients.map(client => 
                            `<option value="${client.name}" ${itemData && itemData.client === client.name ? 'selected' : ''}>${client.name}</option>`
                        ).join('');
                        
                        formHTML = `
                            <div class="form-group">
                                <label>ID Commande *</label>
                                <input type="text" id="modalOrderId" class="form-control"
                                    value="${itemData ? itemData.id : 'CMD-' + Date.now().toString().slice(-6)}"
                                    ${id ? 'readonly' : ''} required>
                            </div>
                            <div class="form-group">
                                <label>Date *</label>
                                <input type="date" id="modalOrderDate" class="form-control"
                                    value="${itemData ? itemData.date : new Date().toISOString().split('T')[0]}"
                                    required>
                            </div>
                            <div class="form-group">
                                <label>Client *</label>
                                <select id="modalOrderClient" class="form-control" required>
                                    <option value="">Sélectionner un client</option>
                                    ${clientOptions}
                                </select>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Montant (DH) *</label>
                                    <input type="number" id="modalOrderAmount" class="form-control"
                                        value="${itemData ? itemData.amount : ''}"
                                        placeholder="0.00" step="0.01" min="0" required>
                                </div>
                                <div class="form-group">
                                    <label>Type *</label>
                                    <select id="modalOrderType" class="form-control" required>
                                        <option value="GPS Standard" ${itemData && itemData.type === 'GPS Standard' ? 'selected' : ''}>GPS Standard</option>
                                        <option value="GPS Premium" ${itemData && itemData.type === 'GPS Premium' ? 'selected' : ''}>GPS Premium</option>
                                        <option value="GPS Économique" ${itemData && itemData.type === 'GPS Économique' ? 'selected' : ''}>GPS Économique</option>
                                        <option value="Installation" ${itemData && itemData.type === 'Installation' ? 'selected' : ''}>Installation</option>
                                        <option value="Maintenance" ${itemData && itemData.type === 'Maintenance' ? 'selected' : ''}>Maintenance</option>
                                    </select>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Statut *</label>
                                <select id="modalOrderStatus" class="form-control" required>
                                    <option value="en cours" ${itemData && itemData.status === 'en cours' ? 'selected' : ''}>En cours</option>
                                    <option value="livrée" ${itemData && itemData.status === 'livrée' ? 'selected' : ''}>Livrée</option>
                                    <option value="annulée" ${itemData && itemData.status === 'annulée' ? 'selected' : ''}>Annulée</option>
                                </select>
                            </div>
                        `;
                        break;
                        
                    case 'device':
                        title = id ? 'Modifier l\'appareil' : 'Nouvel appareil';
                        const deviceClients = JSON.parse(localStorage.getItem('geofleete_clients') || '[]');
                        const deviceClientOptions = deviceClients.map(client => 
                            `<option value="${client.name}" ${itemData && itemData.client === client.name ? 'selected' : ''}>${client.name}</option>`
                        ).join('');
                        
                        formHTML = `
                            <div class="form-group">
                                <label>ID Appareil *</label>
                                <input type="text" id="modalDeviceId" class="form-control"
                                    value="${itemData ? itemData.id : 'GPS-' + Date.now().toString().slice(-3)}"
                                    ${id ? 'readonly' : ''} required>
                            </div>
                            <div class="form-group">
                                <label>Nom *</label>
                                <input type="text" id="modalDeviceName" class="form-control"
                                    value="${itemData ? itemData.name : ''}"
                                    placeholder="Ex: Tracker Camion 01" required>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Type *</label>
                                    <select id="modalDeviceType" class="form-control" required>
                                        <option value="GPS Standard" ${itemData && itemData.type === 'GPS Standard' ? 'selected' : ''}>GPS Standard</option>
                                        <option value="GPS Premium" ${itemData && itemData.type === 'GPS Premium' ? 'selected' : ''}>GPS Premium</option>
                                        <option value="GPS Économique" ${itemData && itemData.type === 'GPS Économique' ? 'selected' : ''}>GPS Économique</option>
                                        <option value="Caméra" ${itemData && itemData.type === 'Caméra' ? 'selected' : ''}>Caméra</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Client *</label>
                                    <select id="modalDeviceClient" class="form-control" required>
                                        <option value="">Sélectionner un client</option>
                                        ${deviceClientOptions}
                                    </select>
                                </div>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Véhicule *</label>
                                    <input type="text" id="modalDeviceVehicle" class="form-control"
                                        value="${itemData ? itemData.vehicle : ''}"
                                        placeholder="Nom du véhicule" required>
                                </div>
                                <div class="form-group">
                                    <label>Statut *</label>
                                    <select id="modalDeviceStatus" class="form-control" required>
                                        <option value="actif" ${itemData && itemData.status === 'actif' ? 'selected' : ''}>Actif</option>
                                        <option value="hors ligne" ${itemData && itemData.status === 'hors ligne' ? 'selected' : ''}>Hors ligne</option>
                                        <option value="maintenance" ${itemData && itemData.status === 'maintenance' ? 'selected' : ''}>Maintenance</option>
                                    </select>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Dernière activité</label>
                                <input type="datetime-local" id="modalDeviceLastActivity" class="form-control"
                                    value="${itemData ? itemData.lastActivity.replace(' ', 'T') : new Date().toISOString().slice(0, 16)}">
                            </div>
                        `;
                        break;
                }
                
                const modal = document.createElement('div');
                modal.className = 'modal';
                modal.innerHTML = `
                    <div class="modal-header">
                        <h2>${title}</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="crudForm">
                            ${formHTML}
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" id="modalCancel">Annuler</button>
                        <button class="btn btn-primary" id="modalSubmit">
                            ${id ? 'Mettre à jour' : 'Créer'}
                        </button>
                    </div>
                `;
                
                const container = document.getElementById('modalContainer');
                container.innerHTML = '';
                container.appendChild(modal);
                container.classList.add('show');
                
                modal.querySelector('.modal-close').addEventListener('click', () => {
                    container.classList.remove('show');
                });
                
                modal.querySelector('#modalCancel').addEventListener('click', () => {
                    container.classList.remove('show');
                });
                
                modal.querySelector('#modalSubmit').addEventListener('click', () => {
                    this.saveItem(type, id);
                });
            }
            
            saveItem(type, id) {
                let isValid = true;
                let item = {};
                
                switch (type) {
                    case 'client':
                        const name = document.getElementById('modalClientName').value.trim();
                        const phone = document.getElementById('modalClientPhone').value.trim();
                        const email = document.getElementById('modalClientEmail').value.trim();
                        const company = document.getElementById('modalClientCompany').value.trim();
                        const orders = parseInt(document.getElementById('modalClientOrders').value) || 0;
                        const status = document.getElementById('modalClientStatus').value;
                        
                        if (!name || !phone || !email || !company) {
                            isValid = false;
                            this.showToast('Erreur', 'Veuillez remplir tous les champs obligatoires', 'error');
                            return;
                        }
                        
                        item = {
                            id: id || Date.now(),
                            name,
                            phone,
                            email,
                            company,
                            orders,
                            status
                        };
                        break;
                        
                    case 'order':
                        const orderId = document.getElementById('modalOrderId').value.trim();
                        const date = document.getElementById('modalOrderDate').value;
                        const client = document.getElementById('modalOrderClient').value;
                        const amount = parseFloat(document.getElementById('modalOrderAmount').value);
                        const orderType = document.getElementById('modalOrderType').value;
                        const orderStatus = document.getElementById('modalOrderStatus').value;
                        
                        if (!orderId || !date || !client || !amount || amount <= 0) {
                            isValid = false;
                            this.showToast('Erreur', 'Veuillez remplir tous les champs obligatoires', 'error');
                            return;
                        }
                        
                        item = {
                            id: orderId,
                            date,
                            client,
                            amount,
                            type: orderType,
                            status: orderStatus
                        };
                        break;
                        
                    case 'device':
                        const deviceId = document.getElementById('modalDeviceId').value.trim();
                        const deviceName = document.getElementById('modalDeviceName').value.trim();
                        const deviceType = document.getElementById('modalDeviceType').value;
                        const deviceClient = document.getElementById('modalDeviceClient').value;
                        const vehicle = document.getElementById('modalDeviceVehicle').value.trim();
                        const deviceStatus = document.getElementById('modalDeviceStatus').value;
                        const lastActivity = document.getElementById('modalDeviceLastActivity').value.replace('T', ' ');
                        
                        if (!deviceId || !deviceName || !deviceType || !deviceClient || !vehicle) {
                            isValid = false;
                            this.showToast('Erreur', 'Veuillez remplir tous les champs obligatoires', 'error');
                            return;
                        }
                        
                        item = {
                            id: deviceId,
                            name: deviceName,
                            type: deviceType,
                            client: deviceClient,
                            vehicle,
                            status: deviceStatus,
                            lastActivity
                        };
                        break;
                }
                
                if (!isValid) return;
                
                const items = JSON.parse(localStorage.getItem(`geofleete_${type}s`) || '[]');
                
                if (id) {
                    // Mode édition
                    const index = type === 'client' 
                        ? items.findIndex(item => item.id === id)
                        : items.findIndex(item => item.id === id);
                    
                    if (index !== -1) {
                        items[index] = item;
                        this.showToast('Succès', `${type === 'client' ? 'Client' : type === 'order' ? 'Commande' : 'Appareil'} mis à jour avec succès`, 'success');
                    }
                } else {
                    // Mode création
                    items.push(item);
                    this.showToast('Succès', `${type === 'client' ? 'Client' : type === 'order' ? 'Commande' : 'Appareil'} créé avec succès`, 'success');
                }
                
                localStorage.setItem(`geofleete_${type}s`, JSON.stringify(items));
                document.getElementById('modalContainer').classList.remove('show');
                
                // Recharger les données
                this.loadViewData(type + 's');
                
                // Mettre à jour les compteurs du dashboard
                this.updateDashboardCounters();
            }
            
            deleteItem(type, id) {
                if (!confirm(`Êtes-vous sûr de vouloir supprimer ce ${type} ?`)) {
                    return;
                }
                
                const items = JSON.parse(localStorage.getItem(`geofleete_${type}s`) || '[]');
                let filteredItems;
                
                if (type === 'client') {
                    filteredItems = items.filter(item => item.id !== id);
                } else {
                    filteredItems = items.filter(item => item.id !== id);
                }
                
                localStorage.setItem(`geofleete_${type}s`, JSON.stringify(filteredItems));
                this.showToast('Succès', `${type === 'client' ? 'Client' : type === 'order' ? 'Commande' : 'Appareil'} supprimé avec succès`, 'success');
                
                // Recharger les données
                this.loadViewData(type + 's');
                
                // Mettre à jour les compteurs du dashboard
                this.updateDashboardCounters();
            }
            
            viewDetails(type, id) {
                const items = JSON.parse(localStorage.getItem(`geofleete_${type}s`) || '[]');
                let item;
                
                if (type === 'client') {
                    item = items.find(item => item.id === id);
                } else {
                    item = items.find(item => item.id === id);
                }
                
                if (!item) return;
                
                let detailsHTML = '';
                let title = '';
                
                switch (type) {
                    case 'client':
                        title = `Détails du client: ${item.name}`;
                        detailsHTML = `
                            <div style="display: grid; gap: 1rem;">
                                <div>
                                    <strong>ID:</strong> ${item.id}
                                </div>
                                <div>
                                    <strong>Nom:</strong> ${item.name}
                                </div>
                                <div>
                                    <strong>Téléphone:</strong> ${item.phone}
                                </div>
                                <div>
                                    <strong>Email:</strong> ${item.email}
                                </div>
                                <div>
                                    <strong>Société:</strong> ${item.company}
                                </div>
                                <div>
                                    <strong>Commandes:</strong> ${item.orders}
                                </div>
                                <div>
                                    <strong>Statut:</strong> 
                                    <span class="status ${item.status}">
                                        <span class="status-dot"></span>
                                        ${item.status === 'active' ? 'Actif' : 'Inactif'}
                                    </span>
                                </div>
                            </div>
                        `;
                        break;
                        
                    case 'order':
                        title = `Détails de la commande: ${item.id}`;
                        detailsHTML = `
                            <div style="display: grid; gap: 1rem;">
                                <div>
                                    <strong>ID Commande:</strong> ${item.id}
                                </div>
                                <div>
                                    <strong>Date:</strong> ${item.date}
                                </div>
                                <div>
                                    <strong>Client:</strong> ${item.client}
                                </div>
                                <div>
                                    <strong>Montant:</strong> DH${item.amount.toLocaleString()}
                                </div>
                                <div>
                                    <strong>Type:</strong> ${item.type}
                                </div>
                                <div>
                                    <strong>Statut:</strong> 
                                    <span class="badge ${
                                        item.status === 'livrée' ? 'badge-success' :
                                        item.status === 'en cours' ? 'badge-warning' : 'badge-danger'
                                    }">
                                        ${item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                    </span>
                                </div>
                            </div>
                        `;
                        break;
                        
                    case 'device':
                        title = `Détails de l'appareil: ${item.id}`;
                        detailsHTML = `
                            <div style="display: grid; gap: 1rem;">
                                <div>
                                    <strong>ID Appareil:</strong> ${item.id}
                                </div>
                                <div>
                                    <strong>Nom:</strong> ${item.name}
                                </div>
                                <div>
                                    <strong>Type:</strong> ${item.type}
                                </div>
                                <div>
                                    <strong>Client:</strong> ${item.client}
                                </div>
                                <div>
                                    <strong>Véhicule:</strong> ${item.vehicle}
                                </div>
                                <div>
                                    <strong>Statut:</strong> 
                                    <span class="badge ${
                                        item.status === 'actif' ? 'badge-success' :
                                        item.status === 'hors ligne' ? 'badge-danger' : 'badge-warning'
                                    }">
                                        ${item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                    </span>
                                </div>
                                <div>
                                    <strong>Dernière activité:</strong> ${item.lastActivity}
                                </div>
                            </div>
                        `;
                        break;
                }
                
                const modal = document.createElement('div');
                modal.className = 'modal';
                modal.innerHTML = `
                    <div class="modal-header">
                        <h2>${title}</h2>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        ${detailsHTML}
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" id="modalClose">Fermer</button>
                    </div>
                `;
                
                const container = document.getElementById('modalContainer');
                container.innerHTML = '';
                container.appendChild(modal);
                container.classList.add('show');
                
                modal.querySelector('.modal-close').addEventListener('click', () => {
                    container.classList.remove('show');
                });
                
                modal.querySelector('#modalClose').addEventListener('click', () => {
                    container.classList.remove('show');
                });
            }
            
            updateDashboardCounters() {
                const clients = JSON.parse(localStorage.getItem('geofleete_clients') || '[]');
                const orders = JSON.parse(localStorage.getItem('geofleete_orders') || '[]');
                const devices = JSON.parse(localStorage.getItem('geofleete_devices') || '[]');
                
                // Mettre à jour les KPIs
                document.getElementById('kpiClients').textContent = clients.length;
                document.getElementById('kpiOrders').textContent = orders.length;
                document.getElementById('kpiDevices').textContent = devices.length;
                
                // Calculer le revenu total
                const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
                document.getElementById('kpiRevenue').textContent = `DH${totalRevenue.toLocaleString()}`;
                
                // Mettre à jour les badges
                document.getElementById('clientsCount').textContent = clients.length;
                document.getElementById('ordersCount').textContent = orders.length;
                document.getElementById('devicesCount').textContent = devices.length;
            }
            
            handleLogout() {
                localStorage.removeItem('geofleete_current_user');
                this.currentUser = null;
                this.showAuth();
                this.showToast('Déconnexion', 'Vous avez été déconnecté avec succès', 'info');
            }
            
            initializeDateTime() {
                this.updateDateTime();
                setInterval(() => this.updateDateTime(), 60000);
            }
            
            updateDateTime() {
                const now = new Date();
                const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                const timeOptions = { hour: '2-digit', minute: '2-digit' };
                
                const currentDate = document.getElementById('currentDate');
                const currentTime = document.getElementById('currentTime');
                
                if (currentDate) {
                    currentDate.textContent = now.toLocaleDateString('fr-FR', dateOptions);
                }
                
                if (currentTime) {
                    currentTime.textContent = now.toLocaleTimeString('fr-FR', timeOptions);
                }
            }
            
            // Utilitaires
            validateEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }
            
            showFormError(elementId, message) {
                const element = document.getElementById(elementId);
                if (element) {
                    element.textContent = message;
                    element.classList.add('show');
                }
            }
            
            showToast(title, message, type = 'info') {
                const toastContainer = document.getElementById('toastContainer');
                if (!toastContainer) return;
                
                const toastId = 'toast-' + Date.now();
                const icons = {
                    success: 'check-circle',
                    error: 'exclamation-circle',
                    warning: 'exclamation-triangle',
                    info: 'info-circle'
                };
                
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;
                toast.id = toastId;
                toast.innerHTML = `
                    <div class="toast-icon">
                        <i class="fas fa-${icons[type] || 'info-circle'}"></i>
                    </div>
                    <div class="toast-content">
                        <div class="toast-title">${title}</div>
                        <div class="toast-message">${message}</div>
                    </div>
                    <button class="toast-close">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                toastContainer.appendChild(toast);
                
                toast.querySelector('.toast-close').addEventListener('click', () => {
                    toast.remove();
                });
                
                setTimeout(() => {
                    const toastElement = document.getElementById(toastId);
                    if (toastElement) {
                        toastElement.style.opacity = '0';
                        toastElement.style.transform = 'translateX(100%)';
                        setTimeout(() => toastElement.remove(), 300);
                    }
                }, 5000);
            }
        }

        // Démarrer l'application
        document.addEventListener('DOMContentLoaded', () => {
            window.app = new GeoFleeteApp();
        });