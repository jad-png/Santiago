// ============================================
// DEVICES PAGE FUNCTIONS
// ============================================

export function loadDevices() {
    const contentArea = document.getElementById('contentArea');
    if (!contentArea) return;

    // Build devices page HTML
    const devicesHTML = `
        <div class="section-header">
            <h2>Gestion des appareils GPS</h2>
            <button class="btn btn-primary" id="addDeviceBtn">
                <i class="fas fa-plus"></i> Nouvel appareil
            </button>
        </div>
        <div class="card">
            <table class="table">
                <thead>
                    <tr>
                        <th>ID Appareil</th>
                        <th>Nom</th>
                        <th>Type</th>
                        <th>Client</th>
                        <th>Véhicule</th>
                        <th>Statut</th>
                        <th>Dernière activité</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="devicesTableBody">
                    <!-- Devices loaded dynamically -->
                </tbody>
            </table>
            <div class="table-info" style="margin-top: 1rem; color: var(--secondary-500); font-size: 0.875rem;">
                Total: <span id="devicesTotal">0</span> appareils
            </div>
        </div>
    `;

    // Clear content area and inject devices view
    contentArea.innerHTML = devicesHTML;

    // Load the data
    loadDevicesData();

    // Setup event listener for add button
    const addDeviceBtn = document.getElementById('addDeviceBtn');
    if (addDeviceBtn && window.app) {
        addDeviceBtn.addEventListener('click', () => {
            window.app.showCrudModal('device', null);
        });
    }
}

export function loadDevicesData() {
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
                    <button class="action-btn edit" onclick="window.app.showCrudModal('device', '${device.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="window.app.deleteItem('device', '${device.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                    <button class="action-btn view" onclick="window.app.viewDetails('device', '${device.id}')">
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
