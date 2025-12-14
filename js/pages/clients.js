// ============================================
// CLIENTS PAGE FUNCTIONS
// ============================================

export function loadClients() {
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;

    // Build clients page HTML
    const clientsHTML = `
        <div class="section-header">
            <h2>Gestion des clients</h2>
            <button class="btn btn-primary" id="addClientBtn">
                <i class="fas fa-plus"></i> Nouveau client
            </button>
        </div>
        <div class="card">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Téléphone</th>
                        <th>Email</th>
                        <th>Société</th>
                        <th>Commandes</th>
                        <th>Statut</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="clientsTableBody">
                    <!-- Clients loaded dynamically -->
                </tbody>
            </table>
            <div class="table-info" style="margin-top: 1rem; color: var(--secondary-500); font-size: 0.875rem;">
                Total: <span id="clientsTotal">0</span> clients
            </div>
        </div>
    `;

    // Clear content area and inject clients view
    contentArea.innerHTML = clientsHTML;

    // Load the data
    loadClientsData();

    // Setup event listener for add button
    const addClientBtn = document.getElementById('addClientBtn');
    if (addClientBtn && window.app) {
        addClientBtn.addEventListener('click', () => {
            window.app.showCrudModal('client', null);
        });
    }
}

export function loadClientsData() {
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
                    <button class="action-btn edit" onclick="window.app.showCrudModal('client', ${client.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="window.app.deleteItem('client', ${client.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                    <button class="action-btn view" onclick="window.app.viewDetails('client', ${client.id})">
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
