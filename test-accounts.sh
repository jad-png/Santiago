#!/bin/bash
# Quick Setup & Testing Guide for Accounts Module

# ==================================================
# ACCOUNTS MODULE - Quick Start Guide
# ==================================================

# 1. VERIFY FILES ARE CREATED
echo "Checking if all files exist..."
test -f "js/pages/accounts.js" && echo "✓ accounts.js" || echo "✗ accounts.js NOT FOUND"
test -f "css/pages/accounts.css" && echo "✓ accounts.css" || echo "✗ accounts.css NOT FOUND"
test -f "pages/accounts/accounts.html" && echo "✓ accounts.html (reference)" || echo "✗ accounts.html NOT FOUND"

# 2. VERIFY INTEGRATION
echo ""
echo "Checking HTML integration..."
grep -q "accounts.css" index.html && echo "✓ CSS linked in index.html" || echo "✗ CSS NOT linked"

echo ""
echo "Checking JavaScript integration..."
grep -q "loadAccounts" js/main.js && echo "✓ Import found in main.js" || echo "✗ Import NOT found"
grep -q "case 'accounts'" js/main.js && echo "✓ Router case found in main.js" || echo "✗ Router case NOT found"

# 3. COUNT LINES
echo ""
echo "File Statistics:"
echo "accounts.js: $(wc -l < js/pages/accounts.js) lines"
echo "accounts.css: $(wc -l < css/pages/accounts.css) lines"

# 4. QUICK TEST INFO
echo ""
echo "==================================================
# TEST INFORMATION
==================================================

To test the Accounts module:

1. Start your development server
2. Navigate to http://localhost:PORT/
3. Login with demo credentials
4. Click 'Compte Clients' in the sidebar
5. You should see:
   - Table with 5 sample clients
   - Financial data with proper formatting
   - Red text for unpaid amounts
   - Green text for paid amounts
   - Magnifying glass icon buttons
   - 'Afficher' (Show) buttons

TEST ACTIONS:
- Click magnifying glass icon → Modal with order history
- Search by client name → Real-time table filtering
- Select status filter → Filter by payment status
- Click 'Exporter' → Download CSV file
- Resize window → Responsive design test

SAMPLE CLIENT DATA:
- Techno Solutions Maroc: 125,000 DH (30,000 unpaid)
- Logistique Express: 87,500 DH (25,000 unpaid)
- Transport Premium: 156,000 DH (fully paid)
- Distribution Casablanca: 95,000 DH (50,000 unpaid)
- Éléments Énergie: 72,500 DH (fully paid)

TOTAL: 536,000 DH (105,000 DH unpaid)

==================================================
"

# 5. OPTIONAL: Check for syntax errors in JavaScript
echo ""
echo "Checking for syntax errors (requires Node.js)..."
if command -v node &> /dev/null; then
    node -c js/pages/accounts.js 2>/dev/null && echo "✓ No syntax errors in accounts.js" || echo "! Possible syntax error in accounts.js"
else
    echo "⚠ Node.js not available for syntax checking"
fi

echo ""
echo "Setup complete! Ready to test the Accounts module."
