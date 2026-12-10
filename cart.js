
/* =========================================
   FRESHFARM - CART PAGE JAVASCRIPT
========================================= */


/* =========================================
   1. LOAD SAVED CART
========================================= */

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("freshfarmCart")
    );

    cart = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {
    cart = [];
}


/* =========================================
   2. PRODUCT IMAGES
========================================= */

const productImages = {
    "Pepper": "image/pepper.jpg",
    "Onion": "image/onion.jpg",
    "Cocoa": "image/cocoa.jpg",
    "Millet": "image/millet.jpg"
};


/* =========================================
   3. GET HTML ELEMENTS
========================================= */

const cartItems =
    document.getElementById("cartItems");

const cartSubtotal =
    document.getElementById("cartSubtotal");

const cartTotal =
    document.getElementById("cartTotal");

const cartCount =
    document.getElementById("cartCount");

const checkoutBtn =
    document.getElementById("checkoutBtn");


/* =========================================
   4. PRICE AND QUANTITY HELPERS
========================================= */

function getItemPrice(item) {
    const price = Number(item.price);

    return Number.isFinite(price) && price >= 0
        ? price
        : 0;
}


function getItemQuantity(item) {
    const quantity = parseInt(item.quantity, 10);

    return Number.isInteger(quantity) && quantity > 0
        ? quantity
        : 1;
}


/* =========================================
   5. SAVE CART
========================================= */

function saveCart() {
    try {
        localStorage.setItem(
            "freshfarmCart",
            JSON.stringify(cart)
        );

    } catch (error) {
        console.log("Unable to save cart.");
    }
}


/* =========================================
   6. DISPLAY CART PRODUCTS
========================================= */

function displayCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>

                <p>
                    You haven't added any fresh crops yet.
                </p>

                <a href="shop.html">
                    Start Shopping
                </a>
            </div>
        `;

        updateCartSummary();
        return;
    }


    cart.forEach((item, index) => {

        const price = getItemPrice(item);
        const quantity = getItemQuantity(item);
        const itemTotal = price * quantity;

        const nairaPrice =
            FreshfarmCurrency.toNaira(price);

        const nairaTotal =
            FreshfarmCurrency.toNaira(itemTotal);

        const image =
            productImages[item.name] || "image/freshfarm.jpg";


        const product = document.createElement("div");

        product.className = "cart-item";


        product.innerHTML = `

            <img
                src="${image}"
                alt="${item.name}"
                onerror="this.style.display='none'"
            >

            <div class="cart-item-details">

                <h3>${item.name}</h3>

                <p>
                    ${FreshfarmCurrency.formatUSD(price)}
                    per basket
                </p>

                <strong>
                    ${FreshfarmCurrency.formatNGN(nairaPrice)}
                    per basket
                </strong>

                <div class="quantity-controls">

                    <button
                        class="quantity-btn"
                        data-action="decrease"
                        data-index="${index}"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span class="quantity">
                        ${quantity}
                    </span>

                    <button
                        class="quantity-btn"
                        data-action="increase"
                        data-index="${index}"
                        aria-label="Increase quantity"
                    >+</button>

                </div>

            </div>


            <div class="cart-item-right">

                <strong class="item-total">
                    ${FreshfarmCurrency.formatUSD(itemTotal)}
                </strong>

                <strong>
                    ${FreshfarmCurrency.formatNGN(nairaTotal)}
                </strong>

                <button
                    class="remove-btn"
                    data-action="remove"
                    data-index="${index}"
                >
                    Remove
                </button>

            </div>

        `;

        cartItems.appendChild(product);

    });


    updateCartSummary();
}


/* =========================================
   7. QUANTITY AND REMOVE BUTTONS
========================================= */

if (cartItems) {

    cartItems.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const index = Number(button.dataset.index);
        const action = button.dataset.action;

        if (
            !Number.isInteger(index) ||
            !cart[index]
        ) return;


        if (action === "increase") {

            cart[index].quantity =
                getItemQuantity(cart[index]) + 1;
        }


        if (action === "decrease") {

            const currentQuantity =
                getItemQuantity(cart[index]);

            if (currentQuantity > 1) {

                cart[index].quantity =
                    currentQuantity - 1;
            }
        }


        if (action === "remove") {
            cart.splice(index, 1);
        }


        saveCart();
        displayCart();

    });

}


/* =========================================
   8. UPDATE ORDER SUMMARY
========================================= */


function updateCartSummary() {

    // Calculate total quantity and order amount
    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(item => {

        const price = getItemPrice(item);
        const quantity = getItemQuantity(item);

        subtotal += price * quantity;
        totalItems += quantity;

    });

    // Convert total to naira
    const nairaSubtotal =
        FreshfarmCurrency.toNaira(subtotal);

    // Display subtotal
    if (cartSubtotal) {

        cartSubtotal.innerHTML = `
            ${FreshfarmCurrency.formatUSD(subtotal)}
            <br>
            <strong>
                ${FreshfarmCurrency.formatNGN(nairaSubtotal)}
            </strong>
        `;

    }

    // Display actual cart total
    if (cartTotal) {

        cartTotal.innerHTML = `
            ${FreshfarmCurrency.formatUSD(subtotal)}
            <br>
            <strong>
                ${FreshfarmCurrency.formatNGN(nairaSubtotal)}
            </strong>
        `;

    }

    // Update cart item count
    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    // Disable checkout if cart is empty
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }

}


/* =========================================
   9. PROCEED TO CHECKOUT
========================================= */

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", function() {

        if (cart.length === 0) {

            alert(
                "Your cart is empty. Please add products first."
            );

            return;
        }

        window.location.href = "checkout.html";

    });

}



/* =========================================
   10. INITIALISE CART PAGE
========================================= */

async function initialiseCart() {

    // Initialise currency system
    await FreshfarmCurrency.initialize();

    // Display cart products
    displayCart();

    // Debugging information
    console.log("Freshfarm cart loaded successfully.");

    console.log("Saved cart products:", cart);

    // Calculate cart subtotal
    const subtotal = cart.reduce(
        (total, item) => {

            const price = Number(item.price);
            const quantity = Number(item.quantity);

            return total + (price * quantity);

        },
        0
    );

    console.log("Cart subtotal:", subtotal);

    // Display exchange rate
    console.log(
        "Exchange rate:",
        FreshfarmCurrency.getRate()
    );

}

// Run cart initialisation
initialiseCart();
