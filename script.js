// Shopping cart
let cartCount = 0;

// Select all Add to Cart buttons
const cartButtons = document.querySelectorAll(".add-to-cart");

// Create a cart counter
const cartDisplay = document.createElement("p");
cartDisplay.id = "cart-counter";
cartDisplay.textContent = "🛍️ Cart: 0 items";
document.querySelector(".navbar").appendChild(cartDisplay);

// Add functionality to every product button
cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        cartCount++;

        cartDisplay.textContent = "🛍️ Cart: " + cartCount + " items";

        alert("Product successfully added to your cart!");
    });
});

// Welcome message in the browser console
console.log("Welcome to LUMIÈRE BEAUTY!");
console.log("Website JavaScript loaded successfully.");