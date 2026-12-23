
// Shopping Cart
let cart = [];
const products = [
    {
        name: "Espresso",
        price: 1.75,
        buttonId: "espressoBtn"
    },
    {
        name: "Latte",
        price: 1.93,
        buttonId: "latteBtn"
    },
    {
        name: "Cappuccino",
        price: 1.99,
        buttonId: "cappuccinoBtn"
    },
    {
        name: "Cake",
        price: 1.29,
        buttonId: "cakeBtn"
    }
];
products.forEach(function(product) {
    const button = document.getElementById(product.buttonId);
    if (button) {
        button.addEventListener("click", function() {
            cart.push(product);
            updateCart();
        });
    }
});
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    if (!cartItems || !cartCount || !cartTotal) {
        return;
    }
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(function(item) {
        const paragraph = document.createElement("p");
        paragraph.textContent =
            item.name + " - $" + item.price.toFixed(2);
        cartItems.appendChild(paragraph);
        total += item.price;
    });
    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);
}
// Contact Form Validation
const orderForm = document.getElementById("orderForm");
if (orderForm) {
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const product = document.getElementById("product").value;
        const quantity = Number(document.getElementById("quantity").value);
        const message = document.getElementById("formMessage");
        if (name.length < 3) {
            message.textContent = "Please enter a valid name.";
            return;
        }
        if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
            message.textContent = "Please enter a valid phone number.";
            return;
        }
        if (product === "") {
            message.textContent = "Please choose a product.";
            return;
        }
        if (!Number.isInteger(quantity) || quantity < 1 || quantity >20 ) {
            message.textContent = "Quantity must be between 1 and 20.";
            return;
        }
        message.textContent =
            "Thank you" + name +"your order has been recived."
            orderForm.requestFullscreen();
    });
}