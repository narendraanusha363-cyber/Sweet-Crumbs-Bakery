// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("active");
});

document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
    });
});


// SHOPPING CART

let cart = JSON.parse(localStorage.getItem("bakeryCart")) || [];


// SAVE CART

function saveCart() {
    localStorage.setItem("bakeryCart", JSON.stringify(cart));
}


// DISPLAY CART

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";
    }

    cart.forEach(function(item, index) {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price} × ${item.quantity}</p>
                    <strong>₹${itemTotal}</strong>
                </div>

                <div class="cart-controls">

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <button class="remove-btn"
                            onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>
        `;

    });

    cartTotal.textContent = total;

    saveCart();

}


// ADD PRODUCTS TO CART

document.querySelectorAll(".add-cart-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;

        const price = Number(button.dataset.price);

        const existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        displayCart();

        button.textContent = "Added! ✓";

        setTimeout(function() {
            button.textContent = "Add to Cart";
        }, 1000);

    });

});


// CHANGE PRODUCT QUANTITY

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();

}


// REMOVE PRODUCT

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}


// PROCEED TO ORDER

document.getElementById("checkoutBtn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    let orderDetails = "My Bakery Order:\n\n";

    let total = 0;

    cart.forEach(function(item) {

        let amount = item.price * item.quantity;

        orderDetails += item.name + " - " +
            item.quantity + " × ₹" + item.price +
            " = ₹" + amount + "\n";

        total += amount;

    });

    orderDetails += "\nTotal Amount: ₹" + total;

    document.getElementById("message").value = orderDetails;

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });

});


// CONTACT FORM

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("result").textContent =
        "Thank you, " + name +
        "! Your enquiry has been received successfully.";

    orderForm.reset();

    cart = [];

    displayCart();

});


// SHOW SAVED CART WHEN WEBSITE OPENS

displayCart();

// WHATSAPP ORDER FUNCTION

document.getElementById("whatsappOrder").addEventListener("click", function() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    // Check customer details

    if (!name || !email || !phone) {
        alert("Please enter your name, email and phone number.");
        document.getElementById("orderForm").reportValidity();
        return;
    }

    // Check shopping cart

    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    // Calculate total

    let total = 0;

    let orderMessage = "Hello Sweet Crumbs Bakery!\n";
    orderMessage += "I would like to place an order.\n\n";

    orderMessage += "Customer Name: " + name + "\n";
    orderMessage += "Email: " + email + "\n";
    orderMessage += "Phone: " + phone + "\n\n";

    orderMessage += "ORDER DETAILS:\n";

    cart.forEach(function(item) {

        let amount = item.price * item.quantity;

        orderMessage += item.name + "\n";
        orderMessage += "Quantity: " + item.quantity + "\n";
        orderMessage += "Price: ₹" + amount + "\n\n";

        total += amount;

    });

    orderMessage += "Total Amount: ₹" + total + "\n\n";

    orderMessage += "Additional Details: " + message;

    // Replace this with the bakery's WhatsApp number

    const bakeryNumber = "919876543210";

    const whatsappURL =
        "https://wa.me/" + bakeryNumber +
        "?text=" + encodeURIComponent(orderMessage);

    window.open(whatsappURL, "_blank");

});