// ============================================
// ROUTER AND NAVIGATION
// ============================================

export function setupNavigationEvents(app) {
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
            switchView(app, view);
            
            if (window.innerWidth < 768) {
                sidebar.classList.remove('show');
            }
        });
    });
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            app.handleLogout();
        });
    }
}

export function switchView(app, view) {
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
    
    app.loadViewData(view);
}

export function loadViewData(app, view) {
    switch (view) {
        case 'clients':
            app.loadClientsData();
            break;
        case 'orders':
            app.loadOrdersData();
            break;
        case 'devices':
            app.loadDevicesData();
            break;
    }
}
