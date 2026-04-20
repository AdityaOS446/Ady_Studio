function addToCart(name, price) {
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.push({ name: name, price: price });
localStorage.setItem("cart", JSON.stringify(cart));
alert(name + " added to cart");
}

function displayCart() {
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartItems = document.getElementById("cart-items");
let total = 0;

if (!cartItems) return;

cartItems.innerHTML = "";

if (cart.length === 0) {
cartItems.innerHTML = "<p>Your cart is empty</p>";
document.getElementById("total").textContent = 0;
return;
}

cart.forEach(item => {
let li = document.createElement("li");
li.textContent = item.name + " - ₹" + item.price;
cartItems.appendChild(li);
total += item.price;
});

document.getElementById("total").textContent = total;
}

function clearCart() {
localStorage.removeItem("cart");
displayCart();
}

function searchProducts() {
let input = document.getElementById("search").value.toLowerCase();
let products = document.querySelectorAll(".product");

products.forEach(product => {
let name = product.querySelector("h3").textContent.toLowerCase();
product.style.display = name.includes(input) ? "block" : "none";
});
}

displayCart();