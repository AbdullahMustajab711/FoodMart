 // Product data
        const products = [
            {
                id: 1,
                name: "Organic Red Apples",
                category: "fruits",
                price: 3.99,
                unit: "per lb",
                rating: 4.5,
                image: "https://picsum.photos/seed/apples/300/200",
                badge: "Organic"
            },
            {
                id: 2,
                name: "Fresh Broccoli",
                category: "vegetables",
                price: 2.49,
                unit: "per bunch",
                rating: 4.3,
                image: "https://picsum.photos/seed/broccoli/300/200",
                badge: null
            },
            {
                id: 3,
                name: "Free-Range Eggs",
                category: "dairy",
                price: 4.99,
                unit: "per dozen",
                rating: 4.8,
                image: "https://picsum.photos/seed/eggs/300/200",
                badge: "Local"
            },
            {
                id: 4,
                name: "Organic Whole Milk",
                category: "dairy",
                price: 3.79,
                unit: "per gallon",
                rating: 4.6,
                image: "https://picsum.photos/seed/milk/300/200",
                badge: "Organic"
            },
            {
                id: 5,
                name: "Fresh Salmon",
                category: "meat",
                price: 12.99,
                unit: "per lb",
                rating: 4.7,
                image: "https://picsum.photos/seed/salmon/300/200",
                badge: "Wild Caught"
            },
            {
                id: 6,
                name: "Artisan Sourdough",
                category: "bakery",
                price: 5.49,
                unit: "per loaf",
                rating: 4.4,
                image: "https://picsum.photos/seed/bread/300/200",
                badge: "Fresh Daily"
            },
            {
                id: 7,
                name: "Roma Tomatoes",
                category: "vegetables",
                price: 2.99,
                unit: "per lb",
                rating: 4.2,
                image: "https://picsum.photos/seed/tomatoes/300/200",
                badge: null
            },
            {
                id: 8,
                name: "Greek Yogurt",
                category: "dairy",
                price: 6.99,
                unit: "32 oz",
                rating: 4.5,
                image: "https://picsum.photos/seed/yogurt/300/200",
                badge: "Probiotic"
            }
        ];

        // Offers data
        const offers = [
            {
                id: 1,
                title: "Weekend Fruit Bonanza",
                description: "Get 30% off on all fresh fruits this weekend",
                discount: "30% OFF",
                image: "https://picsum.photos/seed/fruit-offer/400/200",
                endTime: "2d 14h 23m"
            },
            {
                id: 2,
                title: "Dairy Deal",
                description: "Buy 2 Get 1 Free on selected dairy products",
                discount: "BOGO",
                image: "https://picsum.photos/seed/dairy-offer/400/200",
                endTime: "1d 8h 45m"
            },
            {
                id: 3,
                title: "Meat Monday",
                description: "Fresh cuts at unbeatable prices",
                discount: "25% OFF",
                image: "https://picsum.photos/seed/meat-offer/400/200",
                endTime: "3d 22h 10m"
            }
        ];

        // Recipes data
        const recipes = [
            {
                id: 1,
                title: "Fresh Garden Salad",
                description: "A healthy mix of seasonal vegetables with our special dressing",
                time: "15 min",
                difficulty: 1,
                image: "https://picsum.photos/seed/salad/300/200"
            },
            {
                id: 2,
                title: "Grilled Salmon",
                description: "Perfectly seasoned salmon with lemon butter sauce",
                time: "25 min",
                difficulty: 2,
                image: "https://picsum.photos/seed/grilled-salmon/300/200"
            },
            {
                id: 3,
                title: "Homemade Pizza",
                description: "Fresh dough topped with organic vegetables",
                time: "45 min",
                difficulty: 3,
                image: "https://picsum.photos/seed/pizza/300/200"
            },
            {
                id: 4,
                title: "Berry Smoothie Bowl",
                description: "Nutritious breakfast bowl with fresh berries",
                time: "10 min",
                difficulty: 1,
                image: "https://picsum.photos/seed/smoothie/300/200"
            }
        ];

        // Shopping cart
        let cart = [];
        let currentCategory = 'all';

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            loadProducts();
            loadOffers();
            loadRecipes();
        });

        // Load products
        function loadProducts(category = 'all') {
            const productGrid = document.getElementById('productGrid');
            const filteredProducts = category === 'all' 
                ? products 
                : products.filter(p => p.category === category);
            
            productGrid.innerHTML = filteredProducts.map(product => `
                <div class="col-lg-3 col-md-6">
                    <div class="product-card">
                        <div class="product-image">
                            <img src="${product.image}" alt="${product.name}">
                            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                            <div class="product-actions">
                                <button class="action-btn" onclick="addToWishlist(${product.id})">
                                    <i class="bi bi-heart"></i>
                                </button>
                                <button class="action-btn" onclick="quickView(${product.id})">
                                    <i class="bi bi-eye"></i>
                                </button>
                            </div>
                        </div>
                        <div class="product-info">
                            <h3 class="product-name">${product.name}</h3>
                            <div class="product-meta">
                                <div>
                                    <span class="product-price">$${product.price}</span>
                                    <span class="product-unit">/${product.unit}</span>
                                </div>
                                <div class="product-rating">
                                    <i class="bi bi-star-fill"></i> ${product.rating}
                                </div>
                            </div>
                            <button class="add-to-cart" onclick="addToCart(${product.id})">
                                <i class="bi bi-cart-plus"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Load offers
        function loadOffers() {
            const offersGrid = document.getElementById('offersGrid');
            offersGrid.innerHTML = offers.map(offer => `
                <div class="col-md-4">
                    <div class="offer-card">
                        <div class="offer-image">
                            <img src="${offer.image}" alt="${offer.title}" style="width: 100%; height: 100%; object-fit: cover;">
                            <span class="offer-badge">${offer.discount}</span>
                        </div>
                        <div class="offer-content">
                            <h3 class="offer-title">${offer.title}</h3>
                            <p class="offer-description">${offer.description}</p>
                            <div class="offer-timer">
                                <i class="bi bi-clock"></i>
                                <div class="timer-item">
                                    <div class="timer-value">${offer.endTime.split(' ')[0]}</div>
                                    <div class="timer-label">Days</div>
                                </div>
                                <div class="timer-item">
                                    <div class="timer-value">${offer.endTime.split(' ')[1]}</div>
                                    <div class="timer-label">Hours</div>
                                </div>
                                <div class="timer-item">
                                    <div class="timer-value">${offer.endTime.split(' ')[2]}</div>
                                    <div class="timer-label">Mins</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Load recipes
        function loadRecipes() {
            const recipeGrid = document.getElementById('recipeGrid');
            recipeGrid.innerHTML = recipes.map(recipe => `
                <div class="col-lg-3 col-md-6">
                    <div class="recipe-card" onclick="viewRecipe(${recipe.id})">
                        <div class="recipe-image">
                            <img src="${recipe.image}" alt="${recipe.title}" style="width: 100%; height: 100%; object-fit: cover;">
                            <span class="recipe-time"><i class="bi bi-clock"></i> ${recipe.time}</span>
                        </div>
                        <div class="recipe-content">
                            <h3 class="recipe-title">${recipe.title}</h3>
                            <p class="recipe-description">${recipe.description}</p>
                            <div class="recipe-meta">
                                <div class="recipe-difficulty">
                                    ${[1,2,3].map(level => `
                                        <div class="difficulty-dot ${level <= recipe.difficulty ? 'filled' : ''}"></div>
                                    `).join('')}
                                </div>
                                <button class="btn btn-sm btn-outline-success">View Recipe</button>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Add to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (product) {
                const existingItem = cart.find(item => item.id === productId);
                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({ ...product, quantity: 1 });
                }
                updateCart();
                showToast(`${product.name} added to cart!`);
            }
        }

        // Update cart
        function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="text-center text-muted py-4">Your cart is empty</p>';
                cartTotal.textContent = '$0.00';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price}</div>
                        </div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                `).join('');
                
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                cartTotal.textContent = `$${total.toFixed(2)}`;
            }
        }

        // Update quantity
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    cart = cart.filter(item => item.id !== productId);
                }
                updateCart();
            }
        }

        // Toggle cart
        function toggleCart() {
            const cartSidebar = document.getElementById('cartSidebar');
            const overlay = document.getElementById('overlay');
            cartSidebar.classList.toggle('open');
            overlay.classList.toggle('show');
        }

        // Filter category
        function filterCategory(category) {
            currentCategory = category;
            
            // Update active category
            document.querySelectorAll('.category-item').forEach(item => {
                item.classList.remove('active');
            });
            event.target.classList.add('active');
            
            // Load filtered products
            loadProducts(category);
        }

        // Search products
        function searchProducts() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            if (searchTerm) {
                const filtered = products.filter(p => 
                    p.name.toLowerCase().includes(searchTerm)
                );
                if (filtered.length > 0) {
                    showToast(`Found ${filtered.length} products`);
                    // Display filtered products
                    const productGrid = document.getElementById('productGrid');
                    productGrid.innerHTML = filtered.map(product => `
                        <div class="col-lg-3 col-md-6">
                            <div class="product-card">
                                <div class="product-image">
                                    <img src="${product.image}" alt="${product.name}">
                                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                                </div>
                                <div class="product-info">
                                    <h3 class="product-name">${product.name}</h3>
                                    <div class="product-meta">
                                        <div>
                                            <span class="product-price">$${product.price}</span>
                                            <span class="product-unit">/${product.unit}</span>
                                        </div>
                                        <div class="product-rating">
                                            <i class="bi bi-star-fill"></i> ${product.rating}
                                        </div>
                                    </div>
                                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                                        <i class="bi bi-cart-plus"></i> Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('');
                } else {
                    showToast('No products found');
                }
            }
        }

        // Show toast notification
        function showToast(message) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            toastMessage.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Other functions
        function scrollToProducts() {
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }

        function addToWishlist(productId) {
            const product = products.find(p => p.id === productId);
            showToast(`${product.name} added to wishlist!`);
        }

        function quickView(productId) {
            const product = products.find(p => p.id === productId);
            showToast(`Quick view: ${product.name}`);
        }

        function viewRecipe(recipeId) {
            const recipe = recipes.find(r => r.id === recipeId);
            showToast(`Opening recipe: ${recipe.title}`);
        }

        function checkout() {
            if (cart.length > 0) {
                showToast('Proceeding to checkout...');
                // Here you would typically redirect to checkout page
            }
        }