// ============================================
// MODULE DEPENDENCY GRAPH
// ============================================

/**
 * ES6 Module Dependency Structure
 * Arrows show import direction (A → B means A imports from B)
 */

// =============================================
// INITIALIZATION FLOW
// =============================================

DOMContentLoaded Event
    ↓
main.js (imports all modules)
    ├── Imports: data.js, auth.js, router.js, utils.js, sidebar.js, dashboard.js, clients.js, orders.js, devices.js
    ├── Creates: GeoFleeteApp class
    └── Exposes: window.app

DOMContentLoaded → GeoFleeteApp constructor → initializeApp()
    ├── hideLoadingScreen() [from data.js]
    ├── initializeData() [from data.js]
    ├── initializeEvents()
    │   ├── setupAuthEvents(this) [from auth.js] → calls showToast() [from utils.js]
    │   ├── setupNavigationEvents(this) [from router.js]
    │   └── setupDataEvents()
    ├── checkAuthState(this) [from auth.js]
    └── initializeDateTime() [from sidebar.js]

// =============================================
// MODULE DEPENDENCY TREE
// =============================================

main.js
├── data.js
│   └── (No dependencies - provides demoData, initializeData, hideLoadingScreen)
│
├── auth.js
│   ├── utils.js (imports: showFormError, showToast, validateEmail)
│   └── (Provides: setupAuthEvents, switchAuthTab, handleLogin, handleRegister, checkAuthState, showAuth, showDashboard, handleLogout)
│
├── router.js
│   └── (No external dependencies - provides navigation logic)
│       (Note: Calls app.loadViewData() which triggers clients.js, orders.js, devices.js)
│
├── utils.js
│   └── (No dependencies - pure utility functions)
│       (Provides: validateEmail, showFormError, showToast)
│
├── sidebar.js
│   └── (No dependencies - provides updateUserInfo, initializeDateTime)
│
├── dashboard.js
│   └── (No external dependencies - uses Chart.js from CDN)
│       (Provides: setupDashboardEvents, initializeCharts, loadRecentActivity, updateDashboardCounters)
│
├── clients.js
│   └── (No external dependencies - provides loadClientsData)
│
├── orders.js
│   └── (No external dependencies - provides loadOrdersData)
│
└── devices.js
    └── (No external dependencies - provides loadDevicesData)

// =============================================
// FUNCTIONAL FLOW DURING APP LIFECYCLE
// =============================================

1. APP INITIALIZATION (On Page Load)
   ─────────────────────────────────
   main.js creates GeoFleeteApp instance
   → initializeApp() calls:
     • hideLoadingScreen() [data.js]
     • initializeData() [data.js] - saves demo data to localStorage
     • setupAuthEvents(this) [auth.js]
     • setupNavigationEvents(this) [router.js]
     • setupDataEvents() [local]
     • checkAuthState(this) [auth.js] - determines auth/dashboard view
     • initializeDateTime() [sidebar.js]

2. LOGIN FLOW
   ──────────
   User submits login form
   → handleLogin() [auth.js]
     • Validates credentials against localStorage users
     • Calls showToast() [utils.js] for feedback
     • Sets currentUser and saves to localStorage
     • Calls app.showDashboard()
       → updateUserInfo() [sidebar.js]
       → initializeDashboard()
         → setupDashboardEvents(this) [dashboard.js]
           ├── initializeCharts(this)
           └── loadRecentActivity()
         → updateDashboardCounters(this) [dashboard.js]

3. NAVIGATION FLOW (Clicking sidebar links)
   ─────────────────────────────────────────
   User clicks nav-link
   → setupNavigationEvents listener [router.js]
     → switchView(app, view) [router.js]
       → app.loadViewData(view) [main.js]
         → Based on view type:
           • 'clients': loadClientsData() [clients.js]
           • 'orders': loadOrdersData() [orders.js]
           • 'devices': loadDevicesData() [devices.js]
           • 'dashboard': updateDashboardCounters() [dashboard.js]

4. CRUD OPERATIONS (Create/Edit/Delete)
   ────────────────────────────────────
   User clicks Add/Edit button
   → app.showCrudModal(type, id) [main.js]
     • Generates dynamic form based on type
     • Loads existing data if editing
   
   User submits form
   → app.saveItem(type, id) [main.js]
     • Validates form data
     • Updates localStorage
     • Calls showToast() [utils.js]
     • Reloads view data
     • Updates dashboard counters [dashboard.js]

5. LOGOUT FLOW
   ───────────
   User clicks logout
   → handleLogout() [auth.js]
     • Clears currentUser from localStorage
     • Calls showAuth()
     • Calls showToast() [utils.js]

// =============================================
// IMPORT STATEMENTS IN main.js
// =============================================

import { demoData, initializeData, hideLoadingScreen } from './core/data.js';
import { setupAuthEvents, switchAuthTab, handleLogin, handleRegister, checkAuthState, showAuth, showDashboard, handleLogout } from './core/auth.js';
import { setupNavigationEvents, switchView, loadViewData } from './core/router.js';
import { showToast } from './core/utils.js';
import { updateUserInfo, initializeDateTime } from './layouts/sidebar.js';
import { setupDashboardEvents, initializeCharts, loadRecentActivity, updateDashboardCounters } from './pages/dashboard.js';
import { loadClientsData } from './pages/clients.js';
import { loadOrdersData } from './pages/orders.js';
import { loadDevicesData } from './pages/devices.js';

// =============================================
// EXTERNAL DEPENDENCIES (from CDN)
// =============================================

- Chart.js (https://cdn.jsdelivr.net/npm/chart.js)
  Used in: dashboard.js for revenue and orders charts
  
- Font Awesome 6.4.0 (https://cdnjs.cloudflare.com/ajax/libs/font-awesome/)
  Used in: All templates for icons
  
- Google Fonts - Inter (https://fonts.googleapis.com/)
  Used in: global.css for typography
  
- HTML5 localStorage API
  Used in: All modules for data persistence

// =============================================
// MODULE INTERACTION SUMMARY
// =============================================

CORE MODULES (Shared functionality across app):
└── data.js: Demo data initialization
└── auth.js: User authentication state management
└── router.js: Page navigation
└── utils.js: Common utility functions

LAYOUT MODULES (UI structure):
└── sidebar.js: User info display, date/time

PAGE MODULES (Feature-specific logic):
└── dashboard.js: Dashboard visualization
└── clients.js: Client data display
└── orders.js: Order data display
└── devices.js: Device data display

ORCHESTRATOR:
└── main.js: Ties everything together with GeoFleeteApp class

// =============================================
// CALL CHAIN FOR COMMON OPERATIONS
// =============================================

Showing a Toast:
main.js → showToast() [imported from utils.js]

Loading Clients Data:
main.js (loadViewData) → loadClientsData() [imported from clients.js]

Initializing Sidebar:
main.js (initializeDateTime) → initializeDateTime() [imported from sidebar.js]

Creating/Editing Item:
main.js (saveItem) → uses localStorage + showToast() [imported from utils.js]
→ app.loadViewData() → appropriate page module (clients/orders/devices.js)
→ updateDashboardCounters() [imported from dashboard.js]

// =============================================
// NOTES FOR DEVELOPERS
// =============================================

1. All modules export named functions/objects (not default exports)
2. Main.js is the entry point and orchestrator
3. No circular dependencies - linear import chain
4. Page modules (clients.js, orders.js, devices.js) are isolated from each other
5. Utils.js is imported by auth.js only (could be imported by others)
6. Dashboard.js uses Chart.js from CDN (not imported as module)
7. GeoFleeteApp class acts as a bridge/controller between modules
8. Window.app exposes the instance globally for onclick handlers in HTML
9. All original IDs and class names preserved from monolithic version
10. localStorage keys follow pattern: 'geofleete_' + resourceType
