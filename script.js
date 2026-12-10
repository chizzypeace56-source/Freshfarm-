
/* =========================================
   FRESHFARM - MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. CART STORAGE
========================================= */

let cart = [];

try {

    cart = JSON.parse(
        localStorage.getItem("freshfarmCart")
    ) || [];

} catch (error) {

    cart = [];

}


/* =========================================
   2. GET HTML ELEMENTS
========================================= */

// CART COUNTERS

const cartCount =
    document.getElementById("cartCount");

const bottomCartCount =
    document.getElementById("bottomCartCount");


// ADD TO CART BUTTONS

const addCartButtons =
    document.querySelectorAll(".add-cart-btn");


// SHOP BUTTON

const shopNowBtn =
    document.getElementById("shopNowBtn");


/* =========================================
   3. UPDATE CART DISPLAY
========================================= */

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    if (cartCount) {

        cartCount.textContent = totalItems;

    }

    if (bottomCartCount) {

        bottomCartCount.textContent = totalItems;

    }

    try {

        localStorage.setItem(
            "freshfarmCart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.log("Cart storage unavailable.");

    }

}


/* =========================================
   4. ADD PRODUCTS TO CART
========================================= */

addCartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName =
            this.dataset.product;

        const productPrice =
            Number(this.dataset.price) || 0;

        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({

                name: productName,

                price: productPrice,

                quantity: 1

            });

        }

        updateCartCount();

        alert(productName + " added to your cart!");

    });

});


/* =========================================
   5. SHOP NOW BUTTON
========================================= */

if (shopNowBtn) {

    shopNowBtn.addEventListener("click", function () {

        window.location.href = "shop.html";

    });

}


/* =========================================
   6. INITIAL CART DISPLAY
========================================= */

updateCartCount();


/* =========================================
   7. CHECK HOMEPAGE ELEMENTS
========================================= */

console.log("FreshFarm homepage loaded.");

console.log("Cart:", cart);

console.log("Cart counter:", cartCount);

console.log("Bottom cart counter:", bottomCartCount);
