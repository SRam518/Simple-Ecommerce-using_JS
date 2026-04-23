// Products data
const products = [
    { id: 1, name: 'Product 1', price: 10, description: 'Description 1' },
    { id: 2, name: 'Product 2', price: 20, description: 'Description 2' },
    { id: 3, name: 'Product 3', price: 30, description: 'Description 3' },
];

// Check login
function checkLogin() {
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'index.html';
    }
}

// Login form
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        if (username && password) {
            localStorage.setItem('loggedIn', 'true');
            window.location.href = 'home.html';
        } else {
            alert('Please enter username and password');
        }
    });
}

// Logout
if (document.getElementById('logout')) {
    document.getElementById('logout').addEventListener('click', function() {
        localStorage.removeItem('loggedIn');
        window.location.href = 'index.html';
    });
}

// Display products on home
if (document.getElementById('products')) {
    const productsDiv = document.getElementById('products');
    products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <div>
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
            </div>
            <button onclick="viewProduct(${product.id})">View</button>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsDiv.appendChild(div);
    });
}

// View product
function viewProduct(id) {
    checkLogin();
    window.location.href = `product.html?id=${id}`;
}

// Add to cart
function addToCart(id) {
    checkLogin();
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
}

// Display product details
if (document.getElementById('productDetails')) {
    checkLogin();
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('productDetails').innerHTML = `
            <h2>${product.name}</h2>
            <p>${product.description}</p>
            <p>$${product.price}</p>
        `;
        document.getElementById('addToCart').onclick = () => addToCart(id);
    }
}

// Display cart
if (document.getElementById('cartItems')) {
    checkLogin();
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartDiv = document.getElementById('cartItems');
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>$${item.price}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartDiv.appendChild(div);
    });
    document.getElementById('total').innerHTML = `<h3>Total: $${total}</h3>`;
    document.getElementById('checkout').onclick = () => {
        alert('Checkout successful!');
        localStorage.removeItem('cart');
        window.location.href = 'home.html';
    };
}

// Handle auth in nav
if (document.getElementById('auth')) {
    const authDiv = document.getElementById('auth');
    if (localStorage.getItem('loggedIn')) {
        authDiv.innerHTML = '<button id="logout">Logout</button>';
        document.getElementById('logout').addEventListener('click', function() {
            localStorage.removeItem('loggedIn');
            window.location.href = 'index.html';
        });
    } else {
        authDiv.innerHTML = '<a href="index.html">Login</a>';
    }
}