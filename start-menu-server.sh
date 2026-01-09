#!/bin/bash

# The Savory Bee - Menu System Test Server
# Run this script to start a local server and view the menu system

echo "🐝 The Savory Bee - Menu System"
echo "================================"
echo ""
echo "Starting local web server..."
echo ""
echo "📝 Files ready:"
echo "   ✓ menu.html (Menu page)"
echo "   ✓ menu-styles.css (Menu styling)"
echo "   ✓ menu-script.js (Cart & features)"
echo "   ✓ menu-data.js (Items & reviews)"
echo ""
echo "🎯 Testing features:"
echo "   1. Click 'Menu' in navigation"
echo "   2. View menu items"
echo "   3. Click 'View Details' on any item"
echo "   4. See customer reviews for that item"
echo "   5. Add to cart"
echo "   6. Sign in"
echo "   7. Checkout"
echo ""
echo "Starting server at http://localhost:8000"
echo "Press Ctrl+C to stop"
echo ""

cd "$(dirname "$0")"
python3 -m http.server 8000
