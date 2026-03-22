const products = [
    { id: 1, name: "T-Shirt", price: 499 },
    { id: 2, name: "Jeans", price: 999 },
    { id: 3, name: "Shoes", price: 1999 },
    { id: 4, name: "Jacket", price: 1499 }
];

// Load from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Save data
function saveData() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// HOME PAGE
const productContainer = document.getElementById("products");

if (productContainer) {
    displayProducts(products);
}

function displayProducts(items) {
    productContainer.innerHTML = "";

    items.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("product");

        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button class="cart-btn">Add to Cart</button>
            <button class="wish-btn">❤️</button>
        `;

        div.querySelector(".cart-btn").onclick = () => {
            cart.push(p);
            saveData();
            updateCount();
        };

        div.querySelector(".wish-btn").onclick = () => {
            wishlist.push(p);
            saveData();
            updateCount();
        };

        productContainer.appendChild(div);
    });
}

// SEARCH
const search = document.getElementById("search");
if (search) {
    search.addEventListener("input", () => {
        const val = search.value.toLowerCase();
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(val)
        );
        displayProducts(filtered);
    });
}

// UPDATE COUNTS
function updateCount() {
    const cartCount = document.getElementById("cart-count");
    const wishCount = document.getElementById("wishlist-count");

    if (cartCount) cartCount.innerText = cart.length;
    if (wishCount) wishCount.innerText = wishlist.length;
}

updateCount();

// CART PAGE
const cartItemsDiv = document.getElementById("cart-items");
if (cartItemsDiv) {
    let total = 0;

    cart.forEach(item => {
        total += item.price;

        const div = document.createElement("div");
        div.innerHTML = `${item.name} - ₹${item.price}`;
        cartItemsDiv.appendChild(div);
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

// WISHLIST PAGE
const wishDiv = document.getElementById("wishlist-items");
if (wishDiv) {
    wishlist.forEach(item => {
        const div = document.createElement("div");
        div.innerHTML = `${item.name} - ₹${item.price}`;
        wishDiv.appendChild(div);
    });
}