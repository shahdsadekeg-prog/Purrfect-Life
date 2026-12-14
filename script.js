// خلفية متحركة: آثار أقدام قطط وهالات دافئة
const canvas = document.getElementById('paw-canvas');
const ctx = canvas.getContext('2d');

let width, height;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const items = [];
const totalItems = 34;

for (let i = 0; i < totalItems; i++) {
    const isPaw = i % 3 !== 0;
    items.push({
        type: isPaw ? 'paw' : 'glow',
        x: Math.random() * width,
        y: Math.random() * height,
        size: isPaw ? 14 + Math.random() * 14 : 28 + Math.random() * 55,
        speedY: 0.25 + Math.random() * 0.55,
        swaySpeed: 0.008 + Math.random() * 0.015,
        swayRange: 0.4 + Math.random() * 0.8,
        angle: (Math.random() - 0.5) * 0.7,
        phase: Math.random() * Math.PI * 2,
        color: isPaw
            ? (i % 2 === 0 ? 'rgba(255, 225, 197, 0.22)' : 'rgba(6, 49, 36, 0.12)')
            : (i % 2 === 0 ? 'rgba(255, 114, 49, 0.14)' : 'rgba(255, 225, 197, 0.14)')
    });
}

function drawPawPrint(x, y, size, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;

    ctx.beginPath();
    ctx.ellipse(0, size * 0.22, size * 0.42, size * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();

    const toes = [
        { dx: -size * 0.36, dy: -size * 0.16, r: size * 0.16, rot: -0.3 },
        { dx: -size * 0.13, dy: -size * 0.34, r: size * 0.17, rot: -0.1 },
        { dx: size * 0.13,  dy: -size * 0.34, r: size * 0.17, rot: 0.1 },
        { dx: size * 0.36,  dy: -size * 0.16, r: size * 0.16, rot: 0.3 }
    ];

    for (const toe of toes) {
        ctx.beginPath();
        ctx.ellipse(toe.dx, toe.dy, toe.r * 0.85, toe.r * 1.15, toe.rot, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

function animateBackground() {
    ctx.clearRect(0, 0, width, height);

    for (const item of items) {
        item.phase += item.swaySpeed;
        item.x += Math.sin(item.phase) * item.swayRange;
        item.y -= item.speedY;

        if (item.y < -80) {
            item.y = height + 80;
            item.x = Math.random() * width;
        }
        if (item.x < -80) item.x = width + 80;
        if (item.x > width + 80) item.x = -80;

        if (item.type === 'paw') {
            drawPawPrint(item.x, item.y, item.size, item.angle + Math.sin(item.phase) * 0.15, item.color);
        } else {
            ctx.beginPath();
            ctx.arc(item.x, item.y, item.size, 0, Math.PI * 2);
            ctx.fillStyle = item.color;
            ctx.fill();
        }
    }

    requestAnimationFrame(animateBackground);
}
animateBackground();

// البحث الفوري
const searchInput = document.getElementById('input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const searchableCards = document.querySelectorAll('.frame-item, .info-card');

        searchableCards.forEach(card => {
            const text = card.innerText.toLowerCase();
            card.style.display = text.includes(query) ? '' : 'none';
        });
    });

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value.trim();
            const hasCardsHere = document.querySelectorAll('.frame-item, .info-card').length > 0;
            if (!hasCardsHere && query) {
                window.location.href = `breeds.html?q=${encodeURIComponent(query)}`;
            }
        }
    });

    window.addEventListener('DOMContentLoaded', () => {
        const params = new URLSearchParams(window.location.search);
        const q = params.get('q');
        if (q) {
            searchInput.value = q;
            searchInput.dispatchEvent(new Event('input'));
        }
    });
}

// إدارة سلة المشتريات
let cart = JSON.parse(localStorage.getItem('purrfect_cart')) || [];

const cartToggle = document.getElementById('cart-toggle');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalPriceEl = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

function saveAndRenderCart() {
    localStorage.setItem('purrfect_cart', JSON.stringify(cart));

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartCountEl) cartCountEl.textContent = totalCount;
    if (cartTotalPriceEl) cartTotalPriceEl.textContent = `$${totalPrice}`;

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty right now.</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item-row">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <span>$${item.price} × ${item.qty} = $${item.price * item.qty}</span>
            </div>
            <div class="cart-qty-controls">
                <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
                <strong>${item.qty}</strong>
                <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

window.updateCartQty = function (index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveAndRenderCart();
};

function openCart() {
    cartDrawer?.classList.add('open');
    cartOverlay?.classList.add('open');
}

function closeCart() {
    cartDrawer?.classList.remove('open');
    cartOverlay?.classList.remove('open');
}

cartToggle?.addEventListener('click', openCart);
closeCartBtn?.addEventListener('click', closeCart);
cartOverlay?.addEventListener('click', closeCart);

document.querySelectorAll('.frame-item').forEach(card => {
    const btn = card.querySelector('.card-btn');
    const title = card.querySelector('.card-title')?.innerText.trim();
    const priceText = card.querySelector('.card-price')?.innerText || '0';
    const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;

    btn?.addEventListener('click', () => {
        const existing = cart.find(item => item.title === title);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ title, price, qty: 1 });
        }
        saveAndRenderCart();

        const originalHTML = btn.innerHTML;
        btn.innerHTML = 'Added!';
        setTimeout(() => { btn.innerHTML = originalHTML; }, 900);
    });
});

checkoutBtn?.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty! Add some treats for your cat first.');
        return;
    }
    alert('Thank you for your order! Your cat treats are on the way.');
    cart = [];
    saveAndRenderCart();
    closeCart();
});

saveAndRenderCart();