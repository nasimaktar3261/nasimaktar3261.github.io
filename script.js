
let cart = [];

function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            qty: 1
        });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    if (!cartItems || !totalEl) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        const li = document.createElement("li");
        li.textContent = `${item.name} x ${item.qty} — ₹${itemTotal}`;
        cartItems.appendChild(li);
    });

    totalEl.innerText = total;
}
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    updateCart();
}

function updateCart() {
    const list = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    list.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name + " - ₹" + item.price;
        list.appendChild(li);
    });

    totalEl.textContent = total;
}
