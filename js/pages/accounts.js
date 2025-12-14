// ============================================
// ACCOUNTS PAGE FUNCTIONS - Customer Financials
// ============================================

import { showToast } from '../core/utils.js';

// Mock financial data for clients
const accountsData = [
    {
        id: 1,
        clientName: 'Techno Solutions Maroc',
        totalAmount: 125000,
        totalPaid: 95000,
        orders: [
            { date: '2025-01-15', orderNo: 'CMD-001', total: 45000, paid: 45000, unpaid: 0, taxable: true, paid: true, details: 'Installation GPS Premium' },
            { date: '2025-02-20', orderNo: 'CMD-015', total: 50000, paid: 50000, unpaid: 0, taxable: true, paid: true, details: 'Service maintenance annuel' },
            { date: '2025-03-10', orderNo: 'CMD-028', total: 30000, paid: 0, unpaid: 30000, taxable: true, paid: false, details: 'Renouvellement 10 trackers GPS' }
        ]
    },
    {
        id: 2,
        clientName: 'Logistique Express',
        totalAmount: 87500,
        totalPaid: 62500,
        orders: [
            { date: '2025-01-08', orderNo: 'CMD-002', total: 35000, paid: 35000, unpaid: 0, taxable: true, paid: true, details: 'Trackers GPS x5' },
            { date: '2025-02-28', orderNo: 'CMD-018', total: 27500, paid: 27500, unpaid: 0, taxable: true, paid: true, details: 'Installation et formation' },
            { date: '2025-03-15', orderNo: 'CMD-032', total: 25000, paid: 0, unpaid: 25000, taxable: true, paid: false, details: 'Extension service 6 mois' }
        ]
    },
    {
        id: 3,
        clientName: 'Transport Premium',
        totalAmount: 156000,
        totalPaid: 156000,
        orders: [
            { date: '2024-12-01', orderNo: 'CMD-003', total: 65000, paid: 65000, unpaid: 0, taxable: true, paid: true, details: 'GPS Premium x8' },
            { date: '2025-01-20', orderNo: 'CMD-010', total: 45000, paid: 45000, unpaid: 0, taxable: true, paid: true, details: 'Installation complète' },
            { date: '2025-02-15', orderNo: 'CMD-022', total: 46000, paid: 46000, unpaid: 0, taxable: true, paid: true, details: 'Abonnement annuel 12 mois' }
        ]
    },
    {
        id: 4,
        clientName: 'Distribution Casablanca',
        totalAmount: 95000,
        totalPaid: 45000,
        orders: [
            { date: '2025-02-01', orderNo: 'CMD-005', total: 35000, paid: 35000, unpaid: 0, taxable: true, paid: true, details: 'GPS Standard x6' },
            { date: '2025-03-05', orderNo: 'CMD-027', total: 60000, paid: 10000, unpaid: 50000, taxable: true, paid: false, details: 'Système complet tracking' }
        ]
    },
    {
        id: 5,
        clientName: 'Éléments Énergie',
        totalAmount: 72500,
        totalPaid: 72500,
        orders: [
            { date: '2024-11-10', orderNo: 'CMD-004', total: 40000, paid: 40000, unpaid: 0, taxable: true, paid: true, details: 'GPS Économique x10' },
            { date: '2025-01-30', orderNo: 'CMD-012', total: 32500, paid: 32500, unpaid: 0, taxable: true, paid: true, details: 'Maintenance et support' }
        ]
    }
];

export function loadAccounts() {
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;

    // Build accounts page HTML
    const accountsHTML = `
        <div class="section-header">
            <h2>Compte Clients</h2>
            <button class="btn btn-success" id="exportAccountsBtn">
                <i class="fas fa-download"></i> Exporter
            </button>
        </div>
        <div class="card">
            <div class="accounts-filters" style="margin-bottom: 1.5rem; display: flex; gap: 1rem; align-items: center;">
                <input type="text" id="searchAccounts" class="form-control" placeholder="Rechercher un client..." style="flex: 1; max-width: 300px;">
                <select id="filterAccountStatus" class="form-control" style="max-width: 200px;">
                    <option value="all">Tous les statuts</option>
                    <option value="paid">Entièrement payé</option>
                    <option value="unpaid">Avec solde impayé</option>
                </select>
            </div>
            <table class="table">
                <thead>
                    <tr>
                        <th>Client</th>
                        <th style="text-align: right;">Total (DH)</th>
                        <th style="text-align: right;">Tot.Versé (DH)</th>
                        <th style="text-align: right;">Reste (DH)</th>
                        <th style="text-align: center;">Commandes</th>
                        <th style="text-align: center;">Détails</th>
                    </tr>
                </thead>
                <tbody id="accountsTableBody">
                    <!-- Accounts loaded dynamically -->
                </tbody>
            </table>
            <div class="table-info" style="margin-top: 1rem; color: var(--secondary-500); font-size: 0.875rem;">
                Total clients: <span id="accountsTotal">0</span> | Montant total: <span id="totalRevenue">0 DH</span> | Solde impayé: <span id="totalUnpaid" style="color: var(--danger-500);">0 DH</span>
            </div>
        </div>
    `;

    // Clear content area and inject accounts view
    contentArea.innerHTML = accountsHTML;

    // Load the data
    loadAccountsData();

    // Setup event listeners
    setupAccountsEvents();
}

export function loadAccountsData() {
    const tableBody = document.getElementById('accountsTableBody');
    const totalElement = document.getElementById('accountsTotal');
    const revenueElement = document.getElementById('totalRevenue');
    const unpaidElement = document.getElementById('totalUnpaid');
    
    if (!tableBody) return;

    let totalRevenue = 0;
    let totalUnpaid = 0;

    tableBody.innerHTML = accountsData.map(account => {
        const unpaidAmount = account.totalAmount - account.totalPaid;
        totalRevenue += account.totalAmount;
        totalUnpaid += unpaidAmount;

        const isUnpaid = unpaidAmount > 0;
        const statusClass = isUnpaid ? 'unpaid' : 'paid';

        return `
            <tr class="account-row" data-account-id="${account.id}">
                <td><strong>${account.clientName}</strong></td>
                <td style="text-align: right; color: var(--secondary-700); font-weight: 500;">
                    ${account.totalAmount.toLocaleString()} DH
                </td>
                <td style="text-align: right; color: var(--success-600); font-weight: 500;">
                    ${account.totalPaid.toLocaleString()} DH
                </td>
                <td style="text-align: right; color: ${isUnpaid ? 'var(--danger-500)' : 'var(--success-600)'}; font-weight: ${isUnpaid ? 'bold' : '500'};">
                    ${unpaidAmount.toLocaleString()} DH
                </td>
                <td style="text-align: center;">
                    <button class="btn-icon view-orders-btn" data-account-id="${account.id}" title="Voir les commandes">
                        <i class="fas fa-search"></i>
                    </button>
                </td>
                <td style="text-align: center;">
                    <button class="btn btn-sm btn-success view-details-btn" data-account-id="${account.id}" style="padding: 0.375rem 0.75rem; font-size: 0.75rem;">
                        Afficher
                    </button>
                </td>
            </tr>
        `;
    }).join('');
    
    if (totalElement) {
        totalElement.textContent = accountsData.length;
    }
    if (revenueElement) {
        revenueElement.textContent = totalRevenue.toLocaleString() + ' DH';
    }
    if (unpaidElement) {
        unpaidElement.textContent = totalUnpaid.toLocaleString() + ' DH';
    }
}

function setupAccountsEvents() {
    // View orders button
    document.querySelectorAll('.view-orders-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const accountId = parseInt(btn.dataset.accountId);
            showAccountOrders(accountId);
        });
    });

    // View details button
    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const accountId = parseInt(btn.dataset.accountId);
            showAccountOrders(accountId);
        });
    });

    // Search filter
    const searchInput = document.getElementById('searchAccounts');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            filterAccounts();
        });
    }

    // Status filter
    const statusFilter = document.getElementById('filterAccountStatus');
    if (statusFilter) {
        statusFilter.addEventListener('change', () => {
            filterAccounts();
        });
    }

    // Export button
    const exportBtn = document.getElementById('exportAccountsBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportAccountsData);
    }
}

function filterAccounts() {
    const searchValue = document.getElementById('searchAccounts').value.toLowerCase();
    const statusValue = document.getElementById('filterAccountStatus').value;
    const rows = document.querySelectorAll('.account-row');

    rows.forEach(row => {
        const clientName = row.querySelector('td:first-child').textContent.toLowerCase();
        const unpaidAmount = parseInt(row.querySelector('td:nth-child(4)').textContent.replace(/[^\d]/g, ''));
        const isPaid = unpaidAmount === 0;

        let showRow = true;

        // Check search filter
        if (searchValue && !clientName.includes(searchValue)) {
            showRow = false;
        }

        // Check status filter
        if (statusValue !== 'all') {
            if (statusValue === 'paid' && !isPaid) {
                showRow = false;
            } else if (statusValue === 'unpaid' && isPaid) {
                showRow = false;
            }
        }

        row.style.display = showRow ? '' : 'none';
    });
}

function showAccountOrders(accountId) {
    const account = accountsData.find(acc => acc.id === accountId);
    if (!account) return;

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.zIndex = '1000';

    let ordersRows = '';
    let totalModalAmount = 0;
    let totalModalPaid = 0;
    let totalModalUnpaid = 0;

    account.orders.forEach(order => {
        const unpaid = order.total - order.paid;
        totalModalAmount += order.total;
        totalModalPaid += order.paid;
        totalModalUnpaid += unpaid;

        const statusBadge = order.paid 
            ? '<span class="badge badge-success"><i class="fas fa-check"></i> Soldée</span>'
            : '<span class="badge badge-danger" style="background: var(--danger-50); color: var(--danger-600); border: 1px solid var(--danger-200);">Non soldée</span>';

        ordersRows += `
            <tr>
                <td>${order.date}</td>
                <td><strong>${order.orderNo}</strong></td>
                <td>${account.clientName}</td>
                <td style="text-align: right; font-weight: 500;">${order.total.toLocaleString()} DH</td>
                <td style="text-align: right; color: var(--success-600); font-weight: 500;">${order.paid.toLocaleString()} DH</td>
                <td style="text-align: right; color: ${unpaid > 0 ? 'var(--danger-500)' : 'var(--success-600)'}; font-weight: ${unpaid > 0 ? 'bold' : '500'};">
                    ${unpaid.toLocaleString()} DH
                </td>
                <td style="text-align: center;">${statusBadge}</td>
                <td style="text-align: center;">
                    <span class="badge ${order.taxable ? 'badge-info' : 'badge-warning'}">
                        ${order.taxable ? 'Taxable' : 'Exempté'}
                    </span>
                </td>
                <td style="font-size: 0.875rem; color: var(--secondary-600);">${order.details}</td>
            </tr>
        `;
    });

    modal.innerHTML = `
        <div class="modal-header">
            <h2>Historique des commandes - ${account.clientName}</h2>
            <button class="modal-close" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--secondary-500);">&times;</button>
        </div>
        <div class="modal-body" style="max-height: 70vh; overflow-y: auto;">
            <table class="table" style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
                <thead>
                    <tr style="background: var(--secondary-50);">
                        <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Date</th>
                        <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">N° Commande</th>
                        <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Client</th>
                        <th style="padding: 0.75rem; text-align: right; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Total</th>
                        <th style="padding: 0.75rem; text-align: right; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Versé</th>
                        <th style="padding: 0.75rem; text-align: right; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Reste</th>
                        <th style="padding: 0.75rem; text-align: center; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Statut</th>
                        <th style="padding: 0.75rem; text-align: center; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Type</th>
                        <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid var(--secondary-200); font-weight: 600;">Détails</th>
                    </tr>
                </thead>
                <tbody style="background: white;">
                    ${ordersRows}
                    <tr style="background: var(--secondary-50); font-weight: bold; border-top: 2px solid var(--secondary-200);">
                        <td colspan="2" style="padding: 0.75rem;"></td>
                        <td style="padding: 0.75rem; text-align: right;">TOTAUX:</td>
                        <td style="padding: 0.75rem; text-align: right;">${totalModalAmount.toLocaleString()} DH</td>
                        <td style="padding: 0.75rem; text-align: right; color: var(--success-600);">${totalModalPaid.toLocaleString()} DH</td>
                        <td style="padding: 0.75rem; text-align: right; color: var(--danger-500);">${totalModalUnpaid.toLocaleString()} DH</td>
                        <td colspan="3"></td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="modal-footer">
            <button class="btn btn-secondary" id="closeOrdersModal">Fermer</button>
        </div>
    `;

    const container = document.getElementById('modalContainer');
    container.innerHTML = '';
    container.appendChild(modal);
    container.classList.add('show');

    modal.querySelector('.modal-close').addEventListener('click', () => {
        container.classList.remove('show');
    });

    modal.querySelector('#closeOrdersModal').addEventListener('click', () => {
        container.classList.remove('show');
    });
}

function exportAccountsData() {
    // Generate CSV data
    let csv = 'Client,Total (DH),Versé (DH),Reste (DH)\n';
    
    accountsData.forEach(account => {
        const unpaid = account.totalAmount - account.totalPaid;
        csv += `"${account.clientName}",${account.totalAmount},${account.totalPaid},${unpaid}\n`;
    });

    // Create and trigger download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `comptes-clients-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();

    showToast('Succès', 'Données exportées avec succès', 'success');
}
