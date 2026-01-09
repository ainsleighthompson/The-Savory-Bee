// ========================
// CART MANAGEMENT
// ========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Update cart count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Add item to cart
function addToCart(itemId, quantity) {
    const item = getItemById(itemId);
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: itemId,
            name: item.name,
            price: item.price,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${item.name} added to cart!`);
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

// Update cart item quantity
function updateCartItemQty(itemId, quantity) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
    }
}

// Calculate cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
}

// Update cart display
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        document.getElementById('cart-total').textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-qty">
                <button onclick="updateCartItemQty(${item.id}, ${item.quantity - 1})">−</button>
                <input type="number" value="${item.quantity}" readonly>
                <button onclick="updateCartItemQty(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    document.getElementById('cart-total').textContent = '$' + getCartTotal();
}

// ========================
// USER AUTHENTICATION
// ========================
function signIn(email, password, name) {
    if (!email) {
        showNotification('Please enter an email address', 'error');
        return;
    }

    currentUser = {
        email: email,
        name: name || email.split('@')[0],
        createdAt: new Date().toISOString()
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserButton();
    closeModal('signin-modal');
    showNotification(`Welcome, ${currentUser.name}!`);
}

function signOut() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserButton();
    showNotification('Signed out successfully');
}

function updateUserButton() {
    const userBtn = document.getElementById('user-btn');
    if (currentUser) {
        userBtn.textContent = currentUser.name;
        userBtn.style.backgroundColor = '#8b6f47';
    } else {
        userBtn.textContent = 'Sign In';
        userBtn.style.backgroundColor = 'var(--primary-color)';
    }
}

// ========================
// MODAL MANAGEMENT
// ========================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// ========================
// MENU RENDERING
// ========================
function renderMenuItems(items) {
    const grid = document.getElementById('menu-grid');
    
    if (items.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 2rem;">No items found</p>';
        return;
    }

    grid.innerHTML = items.map(item => `
        <div class="menu-item-card" onclick="openItemDetail(${item.id})">
            <div class="menu-item-image">${item.image}</div>
            <div class="menu-item-content">
                <h3 class="menu-item-name">${item.name}</h3>
                <p class="menu-item-price">$${item.price.toFixed(2)}</p>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-tags">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <button class="menu-item-action" onclick="event.stopPropagation(); openItemDetail(${item.id})">
                    View Details
                </button>
            </div>
        </div>
    `).join('');
}

// ========================
// ITEM DETAIL MODAL
// ========================
function openItemDetail(itemId) {
    const item = getItemById(itemId);
    if (!item) return;

    // Update modal content
    document.getElementById('detail-image').textContent = item.image;
    document.getElementById('detail-name').textContent = item.name;
    document.getElementById('detail-price').textContent = `$${item.price.toFixed(2)}`;
    document.getElementById('detail-description').textContent = item.description;
    document.getElementById('quantity').value = '1';

    // Update related reviews
    const itemReviews = getItemReviews(itemId);
    const reviewsContainer = document.getElementById('item-reviews');
    
    if (itemReviews.length > 0) {
        reviewsContainer.innerHTML = `
            <h4>Loved by Our Customers</h4>
            ${itemReviews.map(review => `
                <div class="item-review">
                    <div class="item-review-author">⭐ ${review.author}</div>
                    <div class="item-review-text">"${review.text}"</div>
                </div>
            `).join('')}
        `;
    } else {
        reviewsContainer.innerHTML = '';
    }

    openModal('item-modal');
}

// ========================
// REVIEWS RENDERING
// ========================
function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    
    grid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <span class="review-author">${review.author}</span>
                <span class="review-source">${review.source}</span>
            </div>
            <div class="review-rating">
                ${Array(review.rating).fill('⭐').join('')}
            </div>
            <p class="review-text">"${review.text}"</p>
            ${review.itemsMentioned.length > 0 ? `
                <div class="review-items">
                    <strong>Mentioned:</strong>
                    ${review.itemsMentioned.map(itemId => {
                        const item = getItemById(itemId);
                        return item ? `<span class="review-item-tag">${item.name}</span>` : '';
                    }).join('')}
                </div>
            ` : ''}
            <div class="review-date">${new Date(review.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            })}</div>
        </div>
    `).join('');
}

// ========================
// NOTIFICATIONS
// ========================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#4caf50' : '#f44336'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================
// EVENT LISTENERS
// ========================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    renderMenuItems(menuItems);
    renderReviews();
    updateCartCount();
    updateUserButton();

    // Handle URL hash for category filtering (from homepage links)
    function filterByHash() {
        const hash = window.location.hash.substring(1); // Remove # from hash
        if (hash && hash !== '') {
            // Map hash values to filter values
            const hashMap = {
                'salads': 'lunch',
                'bowls': 'bowls',
                'breakfast': 'breakfast',
                'desserts': 'desserts',
                'drinks': 'drinks'
            };
            
            const filterValue = hashMap[hash] || 'all';
            const filterBtn = document.querySelector(`[data-filter="${filterValue}"]`);
            
            if (filterBtn) {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                filterBtn.classList.add('active');
                
                const filtered = getItemsByCategory(filterValue);
                renderMenuItems(filtered);
            }
        }
    }
    
    // Check for hash on page load
    filterByHash();
    
    // Listen for hash changes
    window.addEventListener('hashchange', filterByHash);

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.filter;
            const filtered = getItemsByCategory(category);
            renderMenuItems(filtered);
        });
    });

    // Cart button
    document.getElementById('cart-btn').addEventListener('click', function() {
        updateCartDisplay();
        openModal('cart-modal');
    });

    // Sign in button
    document.getElementById('user-btn').addEventListener('click', function() {
        if (currentUser) {
            if (confirm(`Sign out, ${currentUser.name}?`)) {
                signOut();
            }
        } else {
            openModal('signin-modal');
        }
    });

    // Sign in form
    document.getElementById('signin-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const name = document.getElementById('name').value;
        
        signIn(email, password, name);
        this.reset();
    });

    // Quantity controls in item detail
    document.getElementById('qty-plus').addEventListener('click', function() {
        const input = document.getElementById('quantity');
        input.value = parseInt(input.value) + 1;
    });

    document.getElementById('qty-minus').addEventListener('click', function() {
        const input = document.getElementById('quantity');
        if (parseInt(input.value) > 1) {
            input.value = parseInt(input.value) - 1;
        }
    });

    // Add to cart from detail modal
    document.getElementById('add-cart-btn').addEventListener('click', function() {
        const itemName = document.getElementById('detail-name').textContent;
        const itemId = menuItems.find(item => item.name === itemName)?.id;
        const quantity = parseInt(document.getElementById('quantity').value);
        
        if (itemId) {
            addToCart(itemId, quantity);
            closeModal('item-modal');
        }
    });

    // Checkout button
    document.getElementById('checkout-btn').addEventListener('click', function() {
        if (!currentUser) {
            closeModal('cart-modal');
            showNotification('Please sign in to checkout', 'error');
            openModal('signin-modal');
        } else {
            alert('Order placed! Thank you for choosing The Savory Bee.\nTotal: $' + getCartTotal());
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            updateCartDisplay();
            closeModal('cart-modal');
        }
    });

    // Close modals
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    });

    // Close cart and continue shopping
    document.getElementById('close-cart').addEventListener('click', function() {
        closeModal('cart-modal');
    });

    // Close modal on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
});

// ========================
// CSS ANIMATIONS
// ========================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
