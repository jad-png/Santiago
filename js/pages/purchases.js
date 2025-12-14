// ============================================
// PURCHASES PAGE FUNCTIONS - Stock Entry
// ============================================

import { showToast } from '../core/utils.js';

// Sample purchases data
const purchasesData = [
    {
        id: 1,
        date: "2025-12-10",
        brand: "TK103",
        qty: 5,
        unitPrice: 1500,
        total: 7500,
        note: "Achat initial de traceurs TK103"
    },
    {
        id: 2,
        date: "2025-12-08",
        brand: "Coban",
        qty: 3,
        unitPrice: 2000,
        total: 6000,
        note: "Renouvellement stock Coban"
    },
    {
        id: 3,
        date: "2025-12-05",
        brand: "Teltonika",
        qty: 2,
        unitPrice: 2500,
        total: 5000,
        note: "Dispositifs Teltonika pour clients premium"
    },
    {
        id: 4,
        date: "2025-11-28",
        brand: "u-blox",
        qty: 10,
        unitPrice: 800,
        total: 8000,
        note: "Composants GPS u-blox"
    },
    {
        id: 5,
        date: "2025-11-20",
        brand: "Quectel",
        qty: 7,
        unitPrice: 1200,
        total: 8400,
        note: "Modules Quectel pour intégration"
    },
    {
        id: 6,
        date: "2025-11-15",
        brand: "TK103",
        qty: 4,
        unitPrice: 1500,
        total: 6000,
        note: "Stock supplémentaire TK103"
    },
    {
        id: 7,
        date: "2025-10-30",
        brand: "Coban",
        qty: 6,
        unitPrice: 1950,
        total: 11700,
        note: "Lot d'achat Coban - réduction volume"
    },
    {
        id: 8,
        date: "2025-10-15",
        brand: "Teltonika",
        qty: 3,
        unitPrice: 2400,
        total: 7200,
        note: "Appareils Teltonika avancés"
    },
    {
        id: 9,
        date: "2025-09-28",
        brand: "TK103",
        qty: 8,
        unitPrice: 1450,
        total: 11600,
        note: "Achat volumineux pour projet logistique"
    },
    {
        id: 10,
        date: "2025-09-10",
        brand: "u-blox",
        qty: 15,
        unitPrice: 750,
        total: 11250,
        note: "Composants GPS haute quantité"
    }
];

// Brand options (for autocomplete context)
const brandOptions = [
    { id: 1, name: "TK103", category: "Traceur" },
    { id: 2, name: "Coban", category: "Traceur" },
    { id: 3, name: "Teltonika", category: "Traceur" },
    { id: 4, name: "Quectel", category: "Module GPS" },
    { id: 5, name: "u-blox", category: "Composant GPS" }
];

export function loadPurchases() {
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;

    // Build purchases page HTML
    const purchasesHTML = `
        <div class="purchases-header">
            <div class="purchases-title-section">
                <h2 class="purchases-title">Gestion Achats</h2>
            </div>
            <span class="purchases-badge" id="purchasesBadge">0</span>
            <button class="btn btn-primary" id="addPurchaseBtn">
                <i class="fas fa-plus"></i> Nouvel Achat
            </button>
        </div>

        <div class="purchases-controls">
            <div class="date-filter">
                <label for="monthFilter">Mois/Année:</label>
                <select id="monthFilter" class="form-control">
                    <option value="">Tous les mois</option>
                    <option value="2025-12">Décembre 2025</option>
                    <option value="2025-11">Novembre 2025</option>
                    <option value="2025-10">Octobre 2025</option>
                    <option value="2025-09">Septembre 2025</option>
                </select>
            </div>
            <div class="brand-filter">
                <label for="brandFilter">Marque:</label>
                <select id="brandFilter" class="form-control">
                    <option value="">Toutes les marques</option>
                    <option value="TK103">TK103</option>
                    <option value="Coban">Coban</option>
                    <option value="Teltonika">Teltonika</option>
                    <option value="Quectel">Quectel</option>
                    <option value="u-blox">u-blox</option>
                </select>
            </div>
        </div>

        <div class="card">
            <table class="table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Marque</th>
                        <th style="text-align: right;">Qté</th>
                        <th style="text-align: right;">P.U. (DH)</th>
                        <th style="text-align: right;">Total (DH)</th>
                        <th>Note</th>
                        <th style="text-align: center;">Actions</th>
                    </tr>
                </thead>
                <tbody id="purchasesTableBody">
                    <!-- Purchases loaded dynamically -->
                </tbody>
            </table>
            <div class="table-info">
                Total: <span id="purchasesTotal">0</span> achats | 
                Montant total: <span id="purchasesTotalAmount">0</span> DH
            </div>
        </div>

        <div class="purchases-summary">
            <div class="summary-stat">
                <div class="stat-icon"><i class="fas fa-shopping-bag"></i></div>
                <div class="stat-content">
                    <div class="stat-label">Total Achats</div>
                    <div class="stat-value" id="summaryTotalPurchases">0</div>
                </div>
            </div>
            <div class="summary-stat">
                <div class="stat-icon"><i class="fas fa-coins"></i></div>
                <div class="stat-content">
                    <div class="stat-label">Montant Total</div>
                    <div class="stat-value" id="summaryTotalAmount">0 DH</div>
                </div>
            </div>
            <div class="summary-stat">
                <div class="stat-icon"><i class="fas fa-cube"></i></div>
                <div class="stat-content">
                    <div class="stat-label">Total Qté</div>
                    <div class="stat-value" id="summaryTotalQty">0</div>
                </div>
            </div>
        </div>
    `;

    // Clear content area and inject purchases view
    contentArea.innerHTML = purchasesHTML;

    // Load the data
    loadPurchasesData();

    // Setup event listeners
    setupPurchasesEvents();
}

function loadPurchasesData() {
    const monthFilter = document.getElementById('monthFilter')?.value || '';
    const brandFilter = document.getElementById('brandFilter')?.value || '';

    // Filter purchases based on selections
    let filteredPurchases = purchasesData;

    if (monthFilter) {
        filteredPurchases = filteredPurchases.filter(purchase => 
            purchase.date.startsWith(monthFilter)
        );
    }

    if (brandFilter) {
        filteredPurchases = filteredPurchases.filter(purchase => 
            purchase.brand === brandFilter
        );
    }

    // Render table rows
    const tableBody = document.getElementById('purchasesTableBody');
    if (tableBody) {
        tableBody.innerHTML = '';

        filteredPurchases.forEach(purchase => {
            const row = document.createElement('tr');
            const dateObj = new Date(purchase.date);
            const formattedDate = dateObj.toLocaleDateString('fr-FR');

            row.innerHTML = `
                <td>${formattedDate}</td>
                <td><span class="brand-badge">${purchase.brand}</span></td>
                <td style="text-align: right;">${purchase.qty}</td>
                <td style="text-align: right;">${purchase.unitPrice.toLocaleString('fr-FR')}</td>
                <td style="text-align: right;">${purchase.total.toLocaleString('fr-FR')}</td>
                <td><span class="note-text" title="${purchase.note}">${purchase.note || '-'}</span></td>
                <td style="text-align: center;">
                    <button class="btn-icon edit-purchase" data-id="${purchase.id}" title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon delete delete-purchase" data-id="${purchase.id}" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    // Update badge count
    const badgeElement = document.getElementById('purchasesBadge');
    if (badgeElement) {
        badgeElement.textContent = filteredPurchases.length;
    }

    // Calculate totals
    let totalAmount = 0;
    let totalQty = 0;

    filteredPurchases.forEach(purchase => {
        totalAmount += purchase.total;
        totalQty += purchase.qty;
    });

    // Update summary section
    const totalElement = document.getElementById('purchasesTotal');
    const totalAmountElement = document.getElementById('purchasesTotalAmount');
    const summaryTotalPurchases = document.getElementById('summaryTotalPurchases');
    const summaryTotalAmount = document.getElementById('summaryTotalAmount');
    const summaryTotalQty = document.getElementById('summaryTotalQty');

    if (totalElement) totalElement.textContent = filteredPurchases.length;
    if (totalAmountElement) totalAmountElement.textContent = totalAmount.toLocaleString('fr-FR');
    if (summaryTotalPurchases) summaryTotalPurchases.textContent = filteredPurchases.length;
    if (summaryTotalAmount) summaryTotalAmount.textContent = totalAmount.toLocaleString('fr-FR') + ' DH';
    if (summaryTotalQty) summaryTotalQty.textContent = totalQty;

    // Attach event listeners to action buttons
    document.querySelectorAll('.edit-purchase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.dataset.id;
            const purchase = purchasesData.find(p => p.id == id);
            if (purchase) {
                showPurchaseModal(purchase);
            }
        });
    });

    document.querySelectorAll('.delete-purchase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.dataset.id;
            if (confirm('Êtes-vous sûr de vouloir supprimer cet achat?')) {
                const index = purchasesData.findIndex(p => p.id == id);
                if (index > -1) {
                    purchasesData.splice(index, 1);
                    loadPurchasesData();
                    showToast('Achat supprimé avec succès', 'success');
                }
            }
        });
    });
}

function setupPurchasesEvents() {
    // Month filter change
    const monthFilter = document.getElementById('monthFilter');
    if (monthFilter) {
        monthFilter.addEventListener('change', () => {
            loadPurchasesData();
        });
    }

    // Brand filter change
    const brandFilter = document.getElementById('brandFilter');
    if (brandFilter) {
        brandFilter.addEventListener('change', () => {
            loadPurchasesData();
        });
    }

    // Add new purchase button
    const addPurchaseBtn = document.getElementById('addPurchaseBtn');
    if (addPurchaseBtn) {
        addPurchaseBtn.addEventListener('click', () => {
            showPurchaseModal(null);
        });
    }
}

function showPurchaseModal(purchaseData = null) {
    const isEditing = purchaseData !== null;
    const title = isEditing ? 'Modifier Achat' : 'Nouvel Achat';

    // Create modal HTML
    const modalHTML = `
        <div class="modal-header">
            <h3>${title}</h3>
            <button class="modal-close" id="closePurchaseModal">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="modal-body">
            <form id="purchaseForm">
                <div class="form-group">
                    <label for="purchaseDate">Date:</label>
                    <input 
                        type="date" 
                        id="purchaseDate" 
                        class="form-control" 
                        required
                        value="${purchaseData ? purchaseData.date : new Date().toISOString().split('T')[0]}"
                    >
                </div>

                <div class="form-group">
                    <label for="purchaseBrand">Marque:</label>
                    <select id="purchaseBrand" class="form-control" required>
                        <option value="">-- Sélectionnez une marque --</option>
                        <option value="TK103" ${purchaseData?.brand === 'TK103' ? 'selected' : ''}>TK103</option>
                        <option value="Coban" ${purchaseData?.brand === 'Coban' ? 'selected' : ''}>Coban</option>
                        <option value="Teltonika" ${purchaseData?.brand === 'Teltonika' ? 'selected' : ''}>Teltonika</option>
                        <option value="Quectel" ${purchaseData?.brand === 'Quectel' ? 'selected' : ''}>Quectel</option>
                        <option value="u-blox" ${purchaseData?.brand === 'u-blox' ? 'selected' : ''}>u-blox</option>
                    </select>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="purchaseQty">Qté:</label>
                        <input 
                            type="number" 
                            id="purchaseQty" 
                            class="form-control" 
                            min="1" 
                            required
                            value="${purchaseData ? purchaseData.qty : ''}"
                        >
                    </div>

                    <div class="form-group">
                        <label for="purchasePrice">Prix Unitaire (DH):</label>
                        <input 
                            type="number" 
                            id="purchasePrice" 
                            class="form-control" 
                            step="0.01"
                            min="0"
                            required
                            value="${purchaseData ? purchaseData.unitPrice : ''}"
                        >
                    </div>
                </div>

                <div class="form-group">
                    <label for="purchaseTotal">Total (DH): <span id="totalPreview">0</span></label>
                    <div class="form-info">Calculé automatiquement (Qté × Prix)</div>
                </div>

                <div class="form-group">
                    <label for="purchaseNote">Note:</label>
                    <textarea 
                        id="purchaseNote" 
                        class="form-control" 
                        rows="3"
                        placeholder="Ex: Détails de l'achat, conditions spéciales, etc."
                    >${purchaseData ? purchaseData.note : ''}</textarea>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button id="cancelPurchaseBtn" class="btn btn-secondary">Annuler</button>
            <button id="submitPurchaseBtn" class="btn btn-success">
                <i class="fas fa-check"></i> Ajouter
            </button>
        </div>
    `;

    // Show modal using window.app if available
    if (window.app && window.app.showCrudModal) {
        window.app.showCrudModal(modalHTML, 'purchase');
    } else {
        // Fallback: create simple modal
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `<div class="modal-content">${modalHTML}</div>`;
        document.body.appendChild(modal);
    }

    // Setup form calculations and events
    setupPurchaseFormEvents(purchaseData, isEditing);
}

function setupPurchaseFormEvents(purchaseData, isEditing) {
    const qtyInput = document.getElementById('purchaseQty');
    const priceInput = document.getElementById('purchasePrice');
    const totalPreview = document.getElementById('totalPreview');
    const submitBtn = document.getElementById('submitPurchaseBtn');
    const cancelBtn = document.getElementById('cancelPurchaseBtn');
    const closeBtn = document.getElementById('closePurchaseModal');
    const form = document.getElementById('purchaseForm');

    // Function to calculate and update total
    const updateTotal = () => {
        const qty = parseFloat(qtyInput?.value || 0);
        const price = parseFloat(priceInput?.value || 0);
        const total = qty * price;

        if (totalPreview) {
            totalPreview.textContent = total.toLocaleString('fr-FR');
        }

        // Store in data attribute for later use
        if (form) {
            form.dataset.calculatedTotal = total;
        }
    };

    // Auto-calculate total on input change
    if (qtyInput) {
        qtyInput.addEventListener('input', updateTotal);
    }
    if (priceInput) {
        priceInput.addEventListener('input', updateTotal);
    }

    // Initial calculation
    updateTotal();

    // Submit handler
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            if (!form.checkValidity()) {
                showToast('Veuillez remplir tous les champs obligatoires', 'error');
                return;
            }

            // Collect form data
            const newPurchase = {
                id: isEditing ? purchaseData.id : Math.max(...purchasesData.map(p => p.id || 0)) + 1,
                date: document.getElementById('purchaseDate').value,
                brand: document.getElementById('purchaseBrand').value,
                qty: parseInt(document.getElementById('purchaseQty').value),
                unitPrice: parseFloat(document.getElementById('purchasePrice').value),
                total: parseFloat(form.dataset.calculatedTotal || 0),
                note: document.getElementById('purchaseNote').value
            };

            // Validate data
            if (newPurchase.qty <= 0 || newPurchase.unitPrice < 0) {
                showToast('Quantité et prix doivent être valides', 'error');
                return;
            }

            // Update or add purchase
            if (isEditing) {
                const index = purchasesData.findIndex(p => p.id === purchaseData.id);
                if (index > -1) {
                    purchasesData[index] = newPurchase;
                    showToast('Achat modifié avec succès', 'success');
                }
            } else {
                purchasesData.push(newPurchase);
                showToast('Achat ajouté avec succès', 'success');
            }

            // Close modal and refresh table
            const modal = document.querySelector('.modal.active');
            if (modal) {
                modal.remove();
            }

            loadPurchasesData();
        });
    }

    // Cancel and close handlers
    const closeModal = () => {
        const modal = document.querySelector('.modal.active');
        if (modal) {
            modal.remove();
        }
    };

    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Export data function
export function exportPurchasesData() {
    const monthFilter = document.getElementById('monthFilter')?.value || '';
    const brandFilter = document.getElementById('brandFilter')?.value || '';

    let filteredPurchases = purchasesData;

    if (monthFilter) {
        filteredPurchases = filteredPurchases.filter(purchase => 
            purchase.date.startsWith(monthFilter)
        );
    }

    if (brandFilter) {
        filteredPurchases = filteredPurchases.filter(purchase => 
            purchase.brand === brandFilter
        );
    }

    // Create CSV content
    let csv = 'Date,Marque,Qté,P.U. (DH),Total (DH),Note\n';
    
    filteredPurchases.forEach(purchase => {
        const date = new Date(purchase.date).toLocaleDateString('fr-FR');
        const note = (purchase.note || '').replace(/"/g, '""'); // Escape quotes
        csv += `"${date}","${purchase.brand}",${purchase.qty},"${purchase.unitPrice.toLocaleString('fr-FR')}","${purchase.total.toLocaleString('fr-FR')}","${note}"\n`;
    });

    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `achats_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Données exportées avec succès', 'success');
}
