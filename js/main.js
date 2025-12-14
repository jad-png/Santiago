// ============================================
// MAIN APPLICATION - SPA ROUTER & ORCHESTRATOR
// ============================================

import { demoData, initializeData, hideLoadingScreen } from './core/data.js';
import { setupAuthEvents, checkAuthState, showAuth, showDashboard, handleLogout } from './core/auth.js';
import { showToast } from './core/utils.js';
import { updateUserInfo, initializeDateTime } from './layouts/sidebar.js';
import { loadDashboard, updateDashboardCounters } from './pages/dashboard.js';
import { loadClients } from './pages/clients.js';
import { loadOrders } from './pages/orders.js';
import { loadDevices } from './pages/devices.js';
import { loadAccounts } from './pages/accounts.js';
import { loadPurchases } from './pages/purchases.js';
import { loadNotes } from './pages/notes.js';

// ============================================
// GEOFLEETAPP CLASS - Core Application Logic
// ============================================

class GeoFleeteApp {
    constructor() {
        this.currentUser = null;
        this.currentView = 'dashboard';
        this.charts = {};
        this.editingItem = null;
        this.editingType = null;
        this.demoData = demoData;
        
        this.initializeApp();
    }
    
    initializeApp() {
        hideLoadingScreen();
        initializeData();
        setupAuthEvents(this);
        this.setupNavigationEvents();
        this.setupDataEvents();
        checkAuthState(this);
        initializeDateTime();
    }

    // ============================================
    // Authentication Methods
    // ============================================

    showAuth() {
        showAuth();
    }

    showDashboard() {
        showDashboard(this);
        this.updateUserInfo();
        // Load default dashboard view
        this.renderView('dashboard');
    }

    updateUserInfo() {
        updateUserInfo(this.currentUser);
    }

    handleLogout() {
        handleLogout(this);
    }

    // ============================================
    // SPA Router - View Rendering
    // ============================================

    setupNavigationEvents() {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.getElementById('menuToggle');
        const sidebarToggle = document.getElementById('sidebarToggle');

        // Mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('show');
            });
        }

        // Sidebar collapse toggle
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
            });
        }

        // Navigation links - Route to views
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.dataset.view;
                if (view) {
                    this.renderView(view);
                    
                    // Close mobile menu on small screens
                    if (window.innerWidth < 768) {
                        sidebar.classList.remove('show');
                    }
                }
            });
        });

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }
    }

    renderView(viewName) {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.view === viewName) {
                link.classList.add('active');
            }
        });

        // Update breadcrumb
        const breadcrumb = document.querySelector('.breadcrumb ol');
        if (breadcrumb) {
            const viewLabels = {
                'dashboard': 'Tableau de bord',
                'clients': 'Clients',
                'orders': 'Commandes',
                'devices': 'Appareils',
                'accounts': 'Compte Clients',
                'purchases': 'Gestion Achats',
                'notes': 'Notes Admin',
                'map': 'Carte en direct',
                'alerts': 'Alertes'
            };
            breadcrumb.innerHTML = `<li><a href="#${viewName}">${viewLabels[viewName] || viewName}</a></li>`;
        }

        // Render the appropriate view
        switch (viewName) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'clients':
                loadClients();
                break;
            case 'orders':
                loadOrders();
                break;
            case 'devices':
                loadDevices();
                break;
            case 'accounts':
                loadAccounts();
                break;
            case 'purchases':
                loadPurchases();
                break;
            case 'notes':
                loadNotes();
                break;
            case 'map':
                this.renderNotImplemented('Carte en direct');
                break;
            case 'alerts':
                this.renderNotImplemented('Alertes');
                break;
            default:
                loadDashboard();
        }

        this.currentView = viewName;
    }

    renderNotImplemented(featureName) {
        const contentArea = document.getElementById('contentArea');
        if (contentArea) {
            contentArea.innerHTML = `
                <div style="padding: 2rem; text-align: center; color: var(--secondary-500);">
                    <i class="fas fa-wrench" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                    <h2>${featureName}</h2>
                    <p>Cette fonctionnalité est en cours de développement.</p>
                </div>
            `;
        }
    }

    // ============================================
    // Data Events Setup
    // ============================================

    setupDataEvents() {
        // These will be bound after view loads
        document.addEventListener('click', (e) => {
            if (e.target.closest('#addClientBtn')) {
                this.showCrudModal('client', null);
            }
            if (e.target.closest('#addOrderBtn')) {
                this.showCrudModal('order', null);
            }
            if (e.target.closest('#addDeviceBtn')) {
                this.showCrudModal('device', null);
            }
        });
    }

    // ============================================
    // CRUD Modal Operations
    // ============================================

    showCrudModal(type, id) {
        this.editingType = type;
        this.editingItem = id;
        
        let title = '';
        let formHTML = '';
        let itemData = null;
        
        if (id) {
            const items = JSON.parse(localStorage.getItem(`geofleete_${type}s`) || '[]');
            itemData = items.find(item => item.id === id);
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
                    showToast('Erreur', 'Veuillez remplir tous les champs obligatoires', 'error');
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
                    showToast('Erreur', 'Veuillez remplir tous les champs obligatoires', 'error');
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
                    showToast('Erreur', 'Veuillez remplir tous les champs obligatoires', 'error');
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
            const index = items.findIndex(item => item.id === id);
            if (index !== -1) {
                items[index] = item;
                showToast('Succès', `${type === 'client' ? 'Client' : type === 'order' ? 'Commande' : 'Appareil'} mis à jour avec succès`, 'success');
            }
        } else {
            items.push(item);
            showToast('Succès', `${type === 'client' ? 'Client' : type === 'order' ? 'Commande' : 'Appareil'} créé avec succès`, 'success');
        }
        
        localStorage.setItem(`geofleete_${type}s`, JSON.stringify(items));
        document.getElementById('modalContainer').classList.remove('show');
        
        // Reload the current view
        this.renderView(this.currentView);
        
        // Update dashboard counters
        updateDashboardCounters();
    }
    
    deleteItem(type, id) {
        if (!confirm(`Êtes-vous sûr de vouloir supprimer ce ${type} ?`)) {
            return;
        }
        
        const items = JSON.parse(localStorage.getItem(`geofleete_${type}s`) || '[]');
        const filteredItems = items.filter(item => item.id !== id);
        
        localStorage.setItem(`geofleete_${type}s`, JSON.stringify(filteredItems));
        showToast('Succès', `${type === 'client' ? 'Client' : type === 'order' ? 'Commande' : 'Appareil'} supprimé avec succès`, 'success');
        
        // Reload the current view
        this.renderView(this.currentView);
        
        // Update dashboard counters
        updateDashboardCounters();
    }
    
    viewDetails(type, id) {
        const items = JSON.parse(localStorage.getItem(`geofleete_${type}s`) || '[]');
        const item = items.find(item => item.id === id);
        
        if (!item) return;
        
        let detailsHTML = '';
        let title = '';
        
        switch (type) {
            case 'client':
                title = `Détails du client: ${item.name}`;
                detailsHTML = `
                    <div style="display: grid; gap: 1rem;">
                        <div><strong>ID:</strong> ${item.id}</div>
                        <div><strong>Nom:</strong> ${item.name}</div>
                        <div><strong>Téléphone:</strong> ${item.phone}</div>
                        <div><strong>Email:</strong> ${item.email}</div>
                        <div><strong>Société:</strong> ${item.company}</div>
                        <div><strong>Commandes:</strong> ${item.orders}</div>
                        <div><strong>Statut:</strong> <span class="status ${item.status}"><span class="status-dot"></span>${item.status === 'active' ? 'Actif' : 'Inactif'}</span></div>
                    </div>
                `;
                break;
                
            case 'order':
                title = `Détails de la commande: ${item.id}`;
                detailsHTML = `
                    <div style="display: grid; gap: 1rem;">
                        <div><strong>ID Commande:</strong> ${item.id}</div>
                        <div><strong>Date:</strong> ${item.date}</div>
                        <div><strong>Client:</strong> ${item.client}</div>
                        <div><strong>Montant:</strong> DH${item.amount.toLocaleString()}</div>
                        <div><strong>Type:</strong> ${item.type}</div>
                        <div><strong>Statut:</strong> <span class="badge ${item.status === 'livrée' ? 'badge-success' : item.status === 'en cours' ? 'badge-warning' : 'badge-danger'}">${item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span></div>
                    </div>
                `;
                break;
                
            case 'device':
                title = `Détails de l'appareil: ${item.id}`;
                detailsHTML = `
                    <div style="display: grid; gap: 1rem;">
                        <div><strong>ID Appareil:</strong> ${item.id}</div>
                        <div><strong>Nom:</strong> ${item.name}</div>
                        <div><strong>Type:</strong> ${item.type}</div>
                        <div><strong>Client:</strong> ${item.client}</div>
                        <div><strong>Véhicule:</strong> ${item.vehicle}</div>
                        <div><strong>Statut:</strong> <span class="badge ${item.status === 'actif' ? 'badge-success' : item.status === 'hors ligne' ? 'badge-danger' : 'badge-warning'}">${item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span></div>
                        <div><strong>Dernière activité:</strong> ${item.lastActivity}</div>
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
}

// ============================================
// Application Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    window.app = new GeoFleeteApp();
});
