/* ==========================================================================
   VELORA PERFUMES - APPLICATION LOGIC
   ========================================================================== */

// 1. Product Database
const products = [
  {
    id: 'men-1',
    name: 'Royal Oud',
    price: 145,
    category: 'men',
    tag: 'Signature',
    notes: { top: 'Cardamom', middle: 'Oud Wood', base: 'Amber' },
    image: 'images/men_royal_oud.png',
    description: 'A majestic blend of precious oud wood, glowing amber, and spicy cardamom. Royal Oud defines masculine sophistication and luxury.'
  },
  {
    id: 'men-2',
    name: 'Gold Intense',
    price: 135,
    category: 'men',
    tag: 'Intense',
    notes: { top: 'Bergamot', middle: 'Leather', base: 'Vanilla' },
    image: 'images/men_gold_intense.png',
    description: 'An intoxicating blend of fresh citrus, rich leather notes, and sweet warm vanilla. Built for the modern gentleman.'
  },
  {
    id: 'women-1',
    name: 'Velvet Rose',
    price: 125,
    category: 'women',
    tag: 'Romantic',
    notes: { top: 'Rose Petals', middle: 'Jasmine', base: 'White Musk' },
    image: 'images/women_velvet_rose.png',
    description: 'A blooming bouquet of rare roses and delicate jasmine, finished with a smooth trail of soft white musk. Elegant and timeless.'
  },
  {
    id: 'women-2',
    name: 'Aurum Bloom',
    price: 155,
    category: 'women',
    tag: 'Prestige',
    notes: { top: 'Neroli', middle: 'Orange Blossom', base: 'Patchouli' },
    image: 'images/women_aurum_bloom.png',
    description: 'A luminous floral composition featuring neroli and warm patchouli, wrapped in intricate gold patterns of elegance.'
  },
  {
    id: 'bestseller-1',
    name: 'Oud Imperial',
    price: 185,
    category: 'bestseller',
    tag: 'Best Seller',
    notes: { top: 'Incense', middle: 'Dark Oud', base: 'Tobacco Leaf' },
    image: 'images/bestseller_oud_imperial.png',
    description: 'An imperial masterpiece of smoky incense, heavy black oud, and rich tobacco. Captivating and extraordinarily long-lasting.'
  },
  {
    id: 'bestseller-2',
    name: 'Mystic Amber',
    price: 160,
    category: 'bestseller',
    tag: 'Best Seller',
    notes: { top: 'Saffron', middle: 'Amberwood', base: 'Fir Resin' },
    image: 'images/bestseller_mystic_amber.png',
    description: 'A mysterious blend of warm saffron, sweet amberwood, and earthy fir resin. Velora\'s highly coveted amber signature.'
  },
  {
    id: 'new-1',
    name: 'Gilded Musk',
    price: 140,
    category: 'new',
    tag: 'New Arrival',
    notes: { top: 'Pear', middle: 'White Musk', base: 'Sandalwood' },
    image: 'images/new_gilded_musk.png',
    description: 'A clean, modern composition of juicy pear, soft musk, and rich sandalwood. Radiates elegance and freshness.'
  },
  {
    id: 'new-2',
    name: 'Noir Lumina',
    price: 170,
    category: 'new',
    tag: 'New Arrival',
    notes: { top: 'Pink Pepper', middle: 'Black Orchid', base: 'Vetiver' },
    image: 'images/new_noir_lumina.png',
    description: 'A sophisticated fragrance featuring a burst of pink pepper, dark black orchid, and earthy vetiver. Captures the beauty of midnight.'
  }
];

// 2. State Management
let cart = JSON.parse(localStorage.getItem('velora_cart')) || [];
let activeCategory = 'all';
let currentSelectedSize = '100ml';

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartIconBtn = document.getElementById('cart-icon-btn');
const cartBadge = document.querySelector('.cart-badge');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const cartDrawer = document.getElementById('cart-drawer');
const btnCloseCart = document.getElementById('btn-close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalVal = document.getElementById('cart-total-val');
const btnCheckout = document.getElementById('btn-checkout');

// Modals
const modalOverlay = document.getElementById('modal-overlay');
const btnCloseModal = document.getElementById('btn-close-modal');
const modalImage = document.getElementById('modal-image');
const modalCat = document.getElementById('modal-cat');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDesc = document.getElementById('modal-desc');
const modalNoteTop = document.getElementById('modal-note-top');
const modalNoteMid = document.getElementById('modal-note-mid');
const modalNoteBase = document.getElementById('modal-note-base');
const sizeBtns = document.querySelectorAll('.size-btn');
const btnModalAdd = document.getElementById('btn-modal-add');

// Toast Container
const toastContainer = document.getElementById('toast-container');

// Success Checkout Modal
const successModal = document.getElementById('success-modal');
const btnCloseSuccess = document.getElementById('btn-close-success');

// Mobile Navigation
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

// Sticky Header on Scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle
if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const isOpened = navMenu.classList.contains('open');
    menuToggle.innerHTML = isOpened ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });
  
  // Close menu when clicking nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

// ==========================================================================
// RENDER PRODUCTS
// ==========================================================================
function renderProducts() {
  productsGrid.innerHTML = '';
  
  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);
    
  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = '<p class="text-center w-full col-span-3 text-gray">No products found.</p>';
    return;
  }
  
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card fade-in-section';
    
    // Determine category display name
    let catDisplayName = 'Fragrance';
    if (product.category === 'men') catDisplayName = "Men's Perfume";
    else if (product.category === 'women') catDisplayName = "Women's Perfume";
    else if (product.category === 'bestseller') catDisplayName = "Best Seller";
    else if (product.category === 'new') catDisplayName = "New Arrival";

    card.innerHTML = `
      <div class="product-image-container">
        <div class="product-badges">
          <span class="badge badge-gold">${product.tag}</span>
        </div>
        <img class="product-img" src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-overlay">
          <button class="btn-view-detail" data-id="${product.id}">View Details</button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-cat">${catDisplayName}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-notes">Notes: ${product.notes.top}, ${product.notes.middle}, ${product.notes.base}</p>
        <div class="product-meta">
          <span class="product-price">$${product.price}</span>
          <button class="btn-add-cart" data-id="${product.id}" aria-label="Add ${product.name} to cart">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    `;
    
    productsGrid.appendChild(card);
  });
  
  // Set up detail modal listeners on newly created buttons
  document.querySelectorAll('.btn-view-detail').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      openProductModal(id);
    });
  });
  
  // Set up add to cart listeners on cards
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      // Handle button nested icon click
      const id = e.currentTarget.getAttribute('data-id');
      addToCart(id, '100ml', 1);
    });
  });
  
  // Trigger animations for loaded elements
  setTimeout(() => {
    const cards = productsGrid.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('is-visible');
      }, index * 100);
    });
  }, 50);
}

// Category Tabs Interaction
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.getAttribute('data-category');
    renderProducts();
  });
});

// ==========================================================================
// SHOPPING CART LOGIC
// ==========================================================================
function updateCartUI() {
  // Update badge count
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalCount;
  
  if (totalCount === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty-message">
        <i class="fas fa-shopping-bag cart-empty-icon"></i>
        <p>Your luxury collection is empty.</p>
      </div>
    `;
    cartTotalVal.textContent = '$0.00';
    btnCheckout.disabled = true;
    btnCheckout.style.opacity = '0.5';
    btnCheckout.style.cursor = 'not-allowed';
    return;
  }
  
  btnCheckout.disabled = false;
  btnCheckout.style.opacity = '1';
  btnCheckout.style.cursor = 'pointer';
  
  cartItemsContainer.innerHTML = '';
  let totalPrice = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;
    
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        <span class="cart-item-size">${item.size}</span>
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
        <div class="cart-item-controls">
          <div class="qty-control">
            <button class="qty-btn dec-qty" data-id="${item.id}" data-size="${item.size}">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn inc-qty" data-id="${item.id}" data-size="${item.size}">+</button>
          </div>
          <button class="btn-remove-item" data-id="${item.id}" data-size="${item.size}">Remove</button>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(cartItem);
  });
  
  cartTotalVal.textContent = `$${totalPrice.toFixed(2)}`;
  
  // Setup event listeners for cart item controls
  document.querySelectorAll('.dec-qty').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const size = e.target.getAttribute('data-size');
      changeQuantity(id, size, -1);
    });
  });
  
  document.querySelectorAll('.inc-qty').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const size = e.target.getAttribute('data-size');
      changeQuantity(id, size, 1);
    });
  });
  
  document.querySelectorAll('.btn-remove-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const size = e.target.getAttribute('data-size');
      removeFromCart(id, size);
    });
  });
}

function addToCart(id, size = '100ml', quantity = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  // Calculate price based on size (100ml is base price, 50ml is $30 cheaper)
  let itemPrice = product.price;
  if (size === '50ml') {
    itemPrice = product.price - 30;
  }
  
  // Check if item already exists with the same size
  const existingItemIndex = cart.findIndex(item => item.id === id && item.size === size);
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: itemPrice,
      size: size,
      image: product.image,
      quantity: quantity
    });
  }
  
  // Sync, notify and update UI
  localStorage.setItem('velora_cart', JSON.stringify(cart));
  updateCartUI();
  showToast(`Added ${quantity}x ${product.name} (${size}) to collection.`);
}

function changeQuantity(id, size, delta) {
  const itemIndex = cart.findIndex(item => item.id === id && item.size === size);
  if (itemIndex === -1) return;
  
  cart[itemIndex].quantity += delta;
  
  if (cart[itemIndex].quantity <= 0) {
    cart.splice(itemIndex, 1);
  }
  
  localStorage.setItem('velora_cart', JSON.stringify(cart));
  updateCartUI();
}

function removeFromCart(id, size) {
  cart = cart.filter(item => !(item.id === id && item.size === size));
  localStorage.setItem('velora_cart', JSON.stringify(cart));
  updateCartUI();
  showToast('Item removed from collection.');
}

// Toast Notifications
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fas fa-check-circle toast-success-icon"></i>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Drawer Open/Close Controls
cartIconBtn.addEventListener('click', () => {
  cartDrawerOverlay.classList.add('open');
  cartDrawer.classList.add('open');
});

btnCloseCart.addEventListener('click', closeCartDrawer);
cartDrawerOverlay.addEventListener('click', closeCartDrawer);

function closeCartDrawer() {
  cartDrawerOverlay.classList.remove('open');
  cartDrawer.classList.remove('open');
}

// ==========================================================================
// DETAIL MODAL LOGIC
// ==========================================================================
function openProductModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  // Set default size and adjust active styles
  currentSelectedSize = '100ml';
  sizeBtns.forEach(btn => {
    if (btn.getAttribute('data-size') === '100ml') {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  // Bind data to modal elements
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalDesc.textContent = product.description;
  
  // Render category
  let catDisplayName = 'Luxury Perfume';
  if (product.category === 'men') catDisplayName = "Men's Luxury Perfume";
  else if (product.category === 'women') catDisplayName = "Women's Luxury Perfume";
  else if (product.category === 'bestseller') catDisplayName = "Best Seller";
  else if (product.category === 'new') catDisplayName = "New Arrival";
  modalCat.textContent = catDisplayName;
  
  // Render base price
  modalPrice.textContent = `$${product.price}`;
  
  // Scent notes
  modalNoteTop.textContent = product.notes.top;
  modalNoteMid.textContent = product.notes.middle;
  modalNoteBase.textContent = product.notes.base;
  
  // Store reference to current product id on add button
  btnModalAdd.setAttribute('data-id', product.id);
  
  // Open modal animation
  modalOverlay.classList.add('open');
}

// Modal Size Selector Click
sizeBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    sizeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentSelectedSize = btn.getAttribute('data-size');
    
    // Update price display dynamically
    const productId = btnModalAdd.getAttribute('data-id');
    const product = products.find(p => p.id === productId);
    if (product) {
      const calculatedPrice = currentSelectedSize === '50ml' ? product.price - 30 : product.price;
      modalPrice.textContent = `$${calculatedPrice}`;
    }
  });
});

// Modal Add To Cart
btnModalAdd.addEventListener('click', () => {
  const id = btnModalAdd.getAttribute('data-id');
  addToCart(id, currentSelectedSize, 1);
  closeProductModal();
});

btnCloseModal.addEventListener('click', closeProductModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeProductModal();
  }
});

function closeProductModal() {
  modalOverlay.classList.remove('open');
}

// ==========================================================================
// SIMULATE CHECKOUT & CONTACT SUBMIT
// ==========================================================================
btnCheckout.addEventListener('click', () => {
  // Close cart drawer
  closeCartDrawer();
  
  // Display success checkout modal
  successModal.classList.add('open');
  
  // Empty cart and sync storage
  cart = [];
  localStorage.setItem('velora_cart', JSON.stringify(cart));
  updateCartUI();
});

btnCloseSuccess.addEventListener('click', () => {
  successModal.classList.remove('open');
});

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    
    showToast(`Thank you, ${name}! We will contact you at ${email} shortly.`);
    contactForm.reset();
  });
}

// Newsletter Form Handler
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('.newsletter-input');
    const email = emailInput.value;
    
    showToast(`Subscribed successfully with ${email}!`);
    emailInput.value = '';
  });
}

// Scroll Fade-in Intersection Observer
const faders = document.querySelectorAll('.fade-in-section');
const appearOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  
  // Start observing fade-ins
  document.querySelectorAll('.fade-in-section').forEach(fader => {
    appearOnScroll.observe(fader);
  });
});
