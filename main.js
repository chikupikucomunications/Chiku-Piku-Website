let cart = JSON.parse(localStorage.getItem('cp_shop_cart')) || [];

function updateCartUI() {
    const count = document.getElementById('cart-count');
    if(count) count.innerText = cart.length;
}

function addToCart(name, price) {
    const item = { name, price, id: Date.now() };
    cart.push(item);
    localStorage.setItem('cp_shop_cart', JSON.stringify(cart));
    updateCartUI();
    
    // Tiny toast notification
    alert(`${name} added to your list!`);
}

// Logic for the Cart Page (cart.html)
function renderCart() {
    const display = document.getElementById('cart-display');
    const totalDisplay = document.getElementById('total-amount');
    if(!display) return;

    if(cart.length === 0) {
        display.innerHTML = "<h3>Your cart is empty.</h3>";
        totalDisplay.innerText = "0";
        return;
    }

    let total = 0;
    display.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <div class="card" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span>${item.name}</span>
                <span>₹${item.price}</span>
                <button onclick="removeFromCart(${index})" style="background:red; color:white; border:none; padding:5px 10px; border-radius:4px;">X</button>
            </div>
        `;
    }).join('');
    totalDisplay.innerText = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cp_shop_cart', JSON.stringify(cart));
    renderCart();
    updateCartUI();
}

window.onload = () => {
    updateCartUI();
    renderCart();
};
// Add this to the very bottom of your existing main.js
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    if (typeof renderCart === "function") {
        renderCart();
    }
});