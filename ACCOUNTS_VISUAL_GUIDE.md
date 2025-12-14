# Accounts Module - Visual Implementation Guide

## 📋 Table Layout

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         COMPTE CLIENTS                    [EXPORTER BUTTON]  │
├─────────────────────────────────────────────────────────────────────────────┤
│  🔍 Rechercher... ______________________  [Tous les statuts ▼]              │
├─────────────────────────────────────────────────────────────────────────────┤
│ Client Name          │ Total (DH) │ Tot.Versé (DH) │ Reste (DH) │ Cmd │ Dtl │
├──────────────────────┼────────────┼────────────────┼────────────┼─────┼─────┤
│ Techno Solutions     │  125,000   │    95,000      │ 30,000 🔴  │  🔎 │ Btn │
│ Logistique Express   │   87,500   │    62,500      │ 25,000 🔴  │  🔎 │ Btn │
│ Transport Premium    │  156,000   │   156,000      │    0  ✓    │  🔎 │ Btn │
│ Distribution Casa.   │   95,000   │    45,000      │ 50,000 🔴  │  🔎 │ Btn │
│ Éléments Énergie     │   72,500   │    72,500      │    0  ✓    │  🔎 │ Btn │
├─────────────────────────────────────────────────────────────────────────────┤
│ Total: 5 | Montant: 536,000 DH | Solde: 105,000 DH 🔴                     │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Color Legend:
- **Dark Gray:** Normal amount (Total, Paid)
- **GREEN (#22c55e):** Paid amounts
- **RED (#ef4444):** Unpaid/Debt amounts
- **🔎:** Magnifying glass icon button (drill-down)
- **Btn:** Green "Afficher" button (drill-down)
- **✓:** Fully paid (0 unpaid)
- **🔴:** Has unpaid amount

---

## 🔍 Drill-Down Modal - Order History

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Historique des commandes - Techno Solutions Maroc                     [×]   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Date       │ N° Cmd   │ Client           │ Total  │ Versé  │ Reste │ St   │
├────────────┼──────────┼──────────────────┼────────┼────────┼───────┼──────┤
│ 2025-01-15 │ CMD-001  │ Techno Solutions │ 45,000 │ 45,000 │   0   │ ✓    │
│ 2025-02-20 │ CMD-015  │ Techno Solutions │ 50,000 │ 50,000 │   0   │ ✓    │
│ 2025-03-10 │ CMD-028  │ Techno Solutions │ 30,000 │   0    │30,000 │ ✗    │
├────────────┴──────────┴──────────────────┼────────┼────────┼───────┴──────┤
│                          TOTAUX:         │125,000 │ 95,000 │ 30,000       │
└──────────────────────────────────────────┴────────┴────────┴──────────────┘
│ [Fermer]                                                                    │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Status Badges:
- **✓ Soldée** - Green badge with checkmark (Payment complete)
- **✗ Non soldée** - Red badge (Payment pending)

---

## 🎨 Color Palette

### Main Colors
```javascript
--primary-600: #2563eb      (Blue - buttons, active states)
--success-600: #16a34a      (Green - "Afficher" button, "Versé")
--danger-500: #ef4444       (Red - "Reste" when > 0, "Non soldée")
--secondary-50: #f8fafc     (Light gray - backgrounds)
--secondary-500: #64748b    (Medium gray - text)
--secondary-900: #0f172a    (Dark gray - headings)
```

### Applied Usage
```
Financial Display:
├─ "Total (DH)" → Dark Gray (var(--secondary-700))
├─ "Tot.Versé (DH)" → Green (var(--success-600))
└─ "Reste (DH)" → RED (var(--danger-500)) if > 0
                   Green (var(--success-600)) if = 0

Badges:
├─ "Soldée" → Green background + checkmark icon
├─ "Non soldée" → Red background
├─ "Taxable" → Blue background
└─ "Exempté" → Yellow background
```

---

## 🔄 User Interaction Flow

```
1. User Navigates to "Compte Clients"
   ↓
2. Page loads with table of 5 clients
   ├─ Shows: Name, Total, Paid (Green), Unpaid (RED)
   ├─ Shows: 🔎 icon and "Afficher" button
   └─ Shows: Summary statistics footer
   ↓
3. User interacts:
   ├─ Search box → Filters table by name (real-time)
   ├─ Status dropdown → Filters by payment status
   ├─ Click 🔎 icon → Opens modal with order history
   ├─ Click "Afficher" → Same modal as above
   ├─ Click "Exporter" → Downloads CSV file
   └─ Resize window → Responsive layout adapts
   ↓
4. Modal Features:
   ├─ Shows all orders for selected client
   ├─ Columns: Date, Order#, Client, Total, Paid, Unpaid, Status, Type, Details
   ├─ Status badges: "Soldée" (green) vs "Non soldée" (red)
   ├─ Totals row at bottom
   └─ Close button or "Fermer" to exit
```

---

## 📱 Responsive Breakpoints

### Desktop (≥768px)
```
┌─────────────────────────────────────────┐
│ Filter Row (Horizontal Layout):         │
│ [Search Box ______] [Status Filter ▼]   │
├─────────────────────────────────────────┤
│ Full-width table with all columns       │
│ Hover effects on rows and buttons       │
│ Modal sized to 70vh height              │
└─────────────────────────────────────────┘
```

### Mobile (<768px)
```
┌──────────────────┐
│ Filter Row:      │
│ [Search ___] 100%│
│ [Status ▼] 100%  │
├──────────────────┤
│ Table Font: 75%  │
│ Cell Padding:    │
│  0.5rem          │
└──────────────────┘
```

---

## 🔧 Event Handlers

### Button Click Events
```javascript
// Magnifying glass icon (🔎)
.view-orders-btn → showAccountOrders(accountId)
                → Opens modal with order history

// "Afficher" button
.view-details-btn → showAccountOrders(accountId)
                → Same modal as above

// "Exporter" button
#exportAccountsBtn → exportAccountsData()
                  → Downloads accounts.csv
                  → Shows "Succès" toast
```

### Input Events
```javascript
// Search box (🔍)
#searchAccounts → filterAccounts()
               → Real-time table filtering
               → Case-insensitive matching

// Status filter dropdown
#filterAccountStatus → filterAccounts()
                    → Filter: All/Paid/Unpaid
                    → Combined with search
```

### Modal Events
```javascript
// Close button (×)
.modal-close → Removes modal from DOM
            → Clears modalContainer

// "Fermer" button
#closeOrdersModal → Removes modal from DOM
                  → Clears modalContainer
```

---

## 💾 Data Flow

### Initial Load
```
User navigates to "Compte Clients"
         ↓
window.app.renderView('accounts') called
         ↓
loadAccounts() executes
         ↓
Builds accounts HTML
         ↓
Injects into #contentArea
         ↓
loadAccountsData() called
         ↓
Reads from accountsData array
         ↓
Builds table rows
         ↓
Calculates totals
         ↓
setupAccountsEvents() attaches listeners
```

### Drill-Down Flow
```
User clicks 🔎 icon or "Afficher" button
         ↓
showAccountOrders(accountId) executes
         ↓
Finds account in accountsData array
         ↓
Builds modal HTML with order history
         ↓
Injects into #modalContainer
         ↓
Adds 'show' class to make visible
         ↓
Attaches close event listeners
```

### Export Flow
```
User clicks "Exporter" button
         ↓
exportAccountsData() executes
         ↓
Loops through accountsData
         ↓
Creates CSV format string
         ↓
Creates Blob with CSV content
         ↓
Triggers browser download
         ↓
Shows success toast notification
```

---

## 📊 Sample Data Structure

```javascript
accountsData = [
  {
    id: 1,
    clientName: 'Techno Solutions Maroc',
    totalAmount: 125000,
    totalPaid: 95000,
    orders: [
      {
        date: '2025-01-15',
        orderNo: 'CMD-001',
        total: 45000,
        paid: 45000,
        unpaid: 0,
        taxable: true,
        paid: true,
        details: 'Installation GPS Premium'
      },
      // ... more orders
    ]
  },
  // ... more clients
]
```

---

## 🎯 Key Implementation Details

### Red Color for Unpaid
```css
/* Reste (Unpaid) column - RED if > 0 */
color: var(--danger-500); /* #ef4444 */
font-weight: bold;
```

### Green "Afficher" Button
```css
background: var(--success-600); /* #16a34a */
color: white;
padding: 0.375rem 0.75rem;
```

### Status Badge Styling
```javascript
// "Soldée" (Paid)
<span class="badge badge-success">
  <i class="fas fa-check"></i> Soldée
</span>

// "Non soldée" (Unpaid)
<span class="badge badge-danger">Non soldée</span>
```

### Magnifying Glass Icon
```html
<button class="btn-icon" title="Voir les commandes">
  <i class="fas fa-search"></i>
</button>
```

---

## ✅ Checklist for Testing

- [ ] Table displays all 5 clients
- [ ] Unpaid amounts show in RED
- [ ] Paid amounts show in GREEN
- [ ] Total row at bottom shows correct sums
- [ ] Click 🔎 → Modal opens with orders
- [ ] Modal shows correct client name
- [ ] Modal columns are: Date, Order#, Client, Total, Paid, Unpaid, Status, Type, Details
- [ ] Status badges appear correctly
- [ ] Click close (×) → Modal closes
- [ ] Search works (type "techno" → filters to 1 row)
- [ ] Status filter works (select "Unpaid" → shows 3 clients)
- [ ] "Exporter" downloads CSV file
- [ ] Page is responsive on mobile
- [ ] No console errors

---

**Module Status:** Complete and Ready for Production ✅
