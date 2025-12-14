// ============================================
// ORDERS MANAGEMENT PAGE FUNCTIONS
// Gestion Commandes - Order Management
// ============================================

// Extended mock data with more order details
const ordersData = [
    // November 2025
    { id: "b91339b1", date: "2025-11-29", client: "MIZA EQUIPEMENT", type: "Boitier+Abon+Sim", pu: 450, qty: 3, total: 1350, status: "livrée" },
    { id: "c2234a12", date: "2025-11-28", client: "Société Alpha", type: "GPS Standard", pu: 380, qty: 2, total: 760, status: "en cours" },
    { id: "d332ab21", date: "2025-11-27", client: "Société X", type: "Installation", pu: 420, qty: 1, total: 420, status: "annulée" },
    { id: "e441bc32", date: "2025-11-26", client: "BTP Maroc", type: "GPS Premium+Cam", pu: 630, qty: 3, total: 1890, status: "livrée" },
    { id: "f551cd43", date: "2025-11-25", client: "Express Delivery", type: "GPS Standard", pu: 475, qty: 2, total: 950, status: "en cours" },
    { id: "g661de54", date: "2025-11-24", client: "MIZA EQUIPEMENT", type: "Maintenance", pu: 250, qty: 1, total: 250, status: "livrée" },
    { id: "h772ef65", date: "2025-11-23", client: "Société Alpha", type: "Boitier+Abon", pu: 520, qty: 2, total: 1040, status: "livrée" },
    { id: "i883fg76", date: "2025-11-22", client: "BTP Maroc", type: "Installation", pu: 420, qty: 1, total: 420, status: "en cours" },
    
    // October 2025
    { id: "j994gh87", date: "2025-10-30", client: "Express Delivery", type: "GPS Premium", pu: 580, qty: 2, total: 1160, status: "livrée" },
    { id: "k005hi98", date: "2025-10-28", client: "MIZA EQUIPEMENT", type: "GPS Standard", pu: 380, qty: 4, total: 1520, status: "livrée" },
    { id: "l116ij09", date: "2025-10-25", client: "Société X", type: "Maintenance", pu: 300, qty: 1, total: 300, status: "livrée" },
    { id: "m227jk10", date: "2025-10-22", client: "BTP Maroc", type: "Boitier+Abon+Sim", pu: 450, qty: 2, total: 900, status: "livrée" },
    
    // September 2025
    { id: "n338kl21", date: "2025-09-20", client: "Express Delivery", type: "GPS Standard", pu: 475, qty: 3, total: 1425, status: "livrée" },
    { id: "o449lm32", date: "2025-09-15", client: "MIZA EQUIPEMENT", type: "GPS Premium+Cam", pu: 630, qty: 1, total: 630, status: "livrée" },
    { id: "p550mn43", date: "2025-09-10", client: "Société Alpha", type: "Installation", pu: 420, qty: 2, total: 840, status: "livrée" },
];

export function loadOrders() {
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;

    // Build orders page HTML
    const ordersHTML = `
        <div class="section-header orders-header">
            <div class="orders-title-section">
                <h2>Liste des ventes</h2>
                <span class="orders-badge" id="ordersCountBadge">0</span>
            </div>
            <div class="orders-controls">
                <div class="date-filter">
                    <label>Filtrer par:</label>
                    <select id="monthFilter" class="form-control">
                        <option value="">Tous les mois</option>
                        <option value="2025-11">Novembre 2025</option>
                        <option value="2025-10">Octobre 2025</option>
                        <option value="2025-09">Septembre 2025</option>
                    </select>
                </div>
                <button class="btn btn-primary" id="addOrderBtn">
                    <i class="fas fa-plus"></i> Nouvelle vente
                </button>
            </div>
        </div>

        <div class="card">
            <table class="table orders-table">
                <thead>
                    <tr>
                        <th style="width: 12%;">Date</th>
                        <th style="width: 15%;">N° Commande</th>
                        <th style="width: 18%;">Clients</th>
                        <th style="width: 20%;">Type</th>
                        <th style="width: 10%; text-align: right;">PU</th>
                        <th style="width: 8%; text-align: right;">Qté</th>
                        <th style="width: 12%; text-align: right;">Total</th>
                        <th style="width: 10%; text-align: center;">Actions</th>
                    </tr>
                </thead>
                <tbody id="ordersTableBody">
                    <!-- Orders loaded dynamically -->
                </tbody>
            </table>

            <!-- Floating Summary Stats -->
            <div class="orders-summary">
                <div class="summary-stat">
                    <i class="fas fa-shopping-cart"></i>
                    <div>
                        <span class="stat-label">Total enregistrements</span>
                        <span class="stat-value" id="totalRecords">0</span>
                    </div>
                </div>
                <div class="summary-stat">
                    <i class="fas fa-money-bill-wave"></i>
                    <div>
                        <span class="stat-label">Montant total (DH)</span>
                        <span class="stat-value" id="totalAmount">0 DH</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Clear content area and inject orders view
    contentArea.innerHTML = ordersHTML;

    // Load the data
    loadOrdersData();

    // Setup event listeners
    setupOrdersEvents();
}

export function loadOrdersData() {
    const monthFilter = document.getElementById('monthFilter');
    const filterValue = monthFilter ? monthFilter.value : '';
    
    const tableBody = document.getElementById('ordersTableBody');
    const badgeElement = document.getElementById('ordersCountBadge');
    const totalRecordsElement = document.getElementById('totalRecords');
    const totalAmountElement = document.getElementById('totalAmount');
    
    if (!tableBody) return;

    // Filter orders based on selected month
    let filteredOrders = ordersData;
    if (filterValue) {
        filteredOrders = ordersData.filter(order => order.date.startsWith(filterValue));
    }

    // Calculate totals
    let totalAmount = 0;
    filteredOrders.forEach(order => {
        totalAmount += order.total;
    });

    // Build table rows
    tableBody.innerHTML = filteredOrders.map(order => {
        const statusClass = order.status === 'livrée' ? 'delivered' : 
                           order.status === 'en cours' ? 'pending' : 'cancelled';
        const statusLabel = order.status === 'livrée' ? 'Livrée' :
                           order.status === 'en cours' ? 'En cours' : 'Annulée';

        return `
            <tr class="order-row">
                <td><strong>${order.date}</strong></td>
                <td><code>${order.id}</code></td>
                <td>${order.client}</td>
                <td><span class="badge badge-info">${order.type}</span></td>
                <td style="text-align: right; font-weight: 500;">${order.pu} DH</td>
                <td style="text-align: right; font-weight: 500;">${order.qty}</td>
                <td style="text-align: right; font-weight: 600; color: var(--primary-600);">
                    ${order.total.toLocaleString()} DH
                </td>
                <td style="text-align: center;">
                    <div class="order-actions">
                        <span class="status-badge ${statusClass}">${statusLabel}</span>
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    // Update badge and summary
    if (badgeElement) {
        badgeElement.textContent = filteredOrders.length;
    }
    if (totalRecordsElement) {
        totalRecordsElement.textContent = filteredOrders.length;
    }
    if (totalAmountElement) {
        totalAmountElement.textContent = totalAmount.toLocaleString() + ' DH';
    }
}

function setupOrdersEvents() {
    // Month filter change
    const monthFilter = document.getElementById('monthFilter');
    if (monthFilter) {
        monthFilter.addEventListener('change', () => {
            loadOrdersData();
        });
    }

    // Add order button
    const addOrderBtn = document.getElementById('addOrderBtn');
    if (addOrderBtn && window.app) {
        addOrderBtn.addEventListener('click', () => {
            window.app.showCrudModal('order', null);
        });
    }
}

// Export data as CSV
export function exportOrdersData() {
    const monthFilter = document.getElementById('monthFilter');
    const filterValue = monthFilter ? monthFilter.value : '';
    
    let filteredOrders = ordersData;
    if (filterValue) {
        filteredOrders = ordersData.filter(order => order.date.startsWith(filterValue));
    }

    // Generate CSV
    let csv = 'Date,N° Commande,Client,Type,PU (DH),Qté,Total (DH),Statut\n';
    let totalAmount = 0;

    filteredOrders.forEach(order => {
        const status = order.status === 'livrée' ? 'Livrée' : 
                      order.status === 'en cours' ? 'En cours' : 'Annulée';
        csv += `${order.date},"${order.id}","${order.client}","${order.type}",${order.pu},${order.qty},${order.total},"${status}"\n`;
        totalAmount += order.total;
    });

    csv += `\nTOTAUX:,,,,,${filteredOrders.length},${totalAmount}\n`;

    // Trigger download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `ventes-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
}
