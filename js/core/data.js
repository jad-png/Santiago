// ============================================
// DEMO DATA AND INITIALIZATION
// ============================================

export const demoData = {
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

export function initializeData() {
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
    
    // Save demo data
    localStorage.setItem('geofleete_clients', JSON.stringify(demoData.clients));
    localStorage.setItem('geofleete_orders', JSON.stringify(demoData.orders));
    localStorage.setItem('geofleete_devices', JSON.stringify(demoData.devices));
}

export function hideLoadingScreen() {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }, 1000);
}
