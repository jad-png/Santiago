# Accounts Module (Compte Clients) - Documentation

## Overview
The Accounts module provides a comprehensive view of customer financial data, including total amounts, paid amounts, unpaid balances, and drill-down functionality to view order history by client.

## Files Created

### 1. `/js/pages/accounts.js` (Main Module)
**Purpose:** Core JavaScript logic for the Accounts page

**Key Exports:**
- `loadAccounts()` - Main function that renders the accounts page
- `loadAccountsData()` - Loads and displays client financial data in the table

**Key Features:**
- **Mock Financial Data:** 5 sample clients with complete financial records
- **Table Display:** Shows Client Name, Total (DH), Tot.Versé (DH), Reste (DH)
- **Action Buttons:** 
  - Magnifying glass icon to view order history
  - "Afficher" (Show) button for detailed drill-down view
- **Search Filter:** Real-time search by client name
- **Status Filter:** Filter by "All", "Fully Paid", or "Has Unpaid Balance"
- **Export Function:** Export account data as CSV file

**Core Functions:**

#### `loadAccounts()`
Renders the main accounts view with:
- Section header with export button
- Filter controls (search input and status dropdown)
- Table with all accounts data
- Summary statistics (total clients, total revenue, total unpaid)

#### `loadAccountsData()`
Populates the table with account records:
- Calculates unpaid amounts (Total - Paid)
- Applies color coding (red for unpaid amounts)
- Generates action buttons with proper data attributes

#### `setupAccountsEvents()`
Sets up all event listeners:
- View orders button click handlers
- Search input change listeners
- Status filter dropdown listeners
- Export button functionality

#### `filterAccounts()`
Filters the table based on:
- Client name search (case-insensitive)
- Payment status (all, paid, unpaid)

#### `showAccountOrders(accountId)`
Shows a modal with detailed order history for a specific client:
- Order date
- Order number (N° Commande)
- Client name
- Total amount
- Amount paid (Versé)
- Unpaid balance (Reste)
- Payment status with badge ("Soldée" or "Non soldée")
- Tax status ("Taxable" or "Exempté")
- Order details description
- Summary totals row

#### `exportAccountsData()`
Exports account data as CSV:
- File name: `comptes-clients-YYYY-MM-DD.csv`
- Contains: Client, Total, Paid, Unpaid columns
- Automatically triggers download

### 2. `/css/pages/accounts.css` (Styling)
**Purpose:** CSS styling specific to the Accounts page

**Key Styles:**

#### Table Styling
- `.account-row` - Row hover effects and transitions
- `.btn-icon` - Magnifying glass icon buttons
  - Color: primary-600
  - Hover effects with scale transformation
  - Smooth transitions

#### Filter Controls
- `.accounts-filters` - Container for search and dropdown
  - Flexbox layout with gap spacing
  - Background color: secondary-50
  - Responsive design for mobile

#### Modal Styling
- `.modal-header` - Header with close button
- `.modal-body` - Scrollable content area (max-height: 70vh)
- `.modal-footer` - Footer with action buttons
- Modal table with:
  - Header background: secondary-50
  - Alternating row colors
  - Bold totals row at bottom

#### Badge Styles
- `.badge` - Generic badge styling
- `.badge-success` - Green badges for paid/completed
- `.badge-danger` - Red badges for unpaid
- `.badge-info` - Blue badges for taxable
- `.badge-warning` - Yellow badges for exempt

#### Responsive Design
- Mobile adaptations for filters
- Reduced font sizes for smaller screens
- Adjusted table padding on mobile

### 3. `/pages/accounts/accounts.html` (Reference/Demo)
**Purpose:** Static HTML reference showing the module's appearance

**Contents:**
- Sample accounts table with 3 demo clients
- Filter controls (search and status dropdown)
- Modal example showing order history drill-down
- Demonstrates UI layout and styling

### 4. Updated `/index.html`
**Changes:**
- Added CSS link: `<link rel="stylesheet" href="./css/pages/accounts.css">`

### 5. Updated `/js/main.js`
**Changes:**
- Added import: `import { loadAccounts } from './pages/accounts.js';`
- Added 'accounts' to viewLabels: `'accounts': 'Compte Clients'`
- Added case in renderView() switch statement:
  ```javascript
  case 'accounts':
      loadAccounts();
      break;
  ```

## Data Structure

### Account Object
```javascript
{
    id: Number,
    clientName: String,
    totalAmount: Number (in DH),
    totalPaid: Number (in DH),
    orders: [Order Array]
}
```

### Order Object (within Account)
```javascript
{
    date: String (YYYY-MM-DD),
    orderNo: String (e.g., "CMD-001"),
    total: Number (in DH),
    paid: Number (in DH),
    unpaid: Number (calculated),
    taxable: Boolean,
    paid: Boolean (payment status),
    details: String (description)
}
```

## Features Implemented

### ✅ Table Display
- Client Name column
- Total (Currency) column - right-aligned, dark text
- Tot.Versé (Paid) column - right-aligned, green text
- Reste (Unpaid) column - right-aligned, RED text if > 0
- Commandes (Orders) column - magnifying glass icon button
- Toutes les ventes (Show) column - green "Afficher" button

### ✅ Color Coding
- Red (#ef4444) for unpaid/debt amounts
- Green (#22c55e) for paid amounts
- Dark gray for neutral amounts
- Status badges with appropriate background colors

### ✅ Drill-Down Feature
- Clicking magnifying glass icon opens modal with:
  - Client order history
  - Columns: Date, N° Commande, Client, Total, Versé, Reste, Soldée, Taxable, Détails
  - Status badges: "Non soldée" (red) and "Soldée" (green with checkmark)
  - Totals row showing summary

### ✅ Additional Features
- Real-time search filter
- Status filter (All/Paid/Unpaid)
- Export to CSV functionality
- Responsive design
- Summary statistics footer
- Modal overlay system
- Toast notifications for export success

## Integration Points

### Navigation
The accounts module is integrated into the main SPA router:
- Route name: `accounts`
- Display name: `Compte Clients`
- Can be accessed by clicking nav link with `data-view="accounts"`

### Data Flow
1. User clicks "Compte Clients" in navigation
2. `renderView('accounts')` is called
3. `loadAccounts()` is executed
4. `loadAccountsData()` populates the table
5. `setupAccountsEvents()` attaches event listeners

### Modal System
Uses the existing `#modalContainer` system:
- Modal appears in front of main content
- Close button (×) and footer button dismiss modal
- Integrated with toast notification system

## Usage Example

To navigate to the accounts page programmatically:
```javascript
window.app.renderView('accounts');
```

To show the orders for a specific account:
```javascript
showAccountOrders(1); // Shows orders for account with id=1
```

## Styling Variables Used
All CSS uses consistent design system variables:
- Primary colors: `var(--primary-600)`, `var(--primary-700)`, etc.
- Secondary colors: `var(--secondary-50)` to `var(--secondary-900)`
- Success: `var(--success-600)`, `var(--success-50)`, etc.
- Danger: `var(--danger-500)`, `var(--danger-600)`, etc.
- Spacing: `var(--space-6)` (1.5rem)
- Border radius: `var(--radius-md)`, `var(--radius-xl)`
- Shadows: `var(--shadow-md)`
- Transitions: `var(--transition-fast)`

## Responsive Design
- **Desktop (≥768px):** Full filters row with inputs side-by-side
- **Mobile (<768px):** Stacked filters, reduced padding, smaller fonts
- Modal adapts to screen size with max-height

## Performance Considerations
- Mock data is hardcoded (can be replaced with API calls)
- Filter operations are O(n) on table rows
- Modal content is created dynamically on-demand
- Event delegation used for dynamic buttons

## Future Enhancements
1. Replace mock data with API endpoints
2. Add pagination for large datasets
3. Add sorting by columns
4. Add date range filters
5. Add payment status update capability
6. Add invoice generation
7. Add payment reminder emails
8. Add financial reports/analytics
9. Add client balance history charts
10. Add multi-export format support (Excel, PDF)
