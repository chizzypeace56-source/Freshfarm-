
/* =========================================
   FRESHFARM - SHOP PAGE JAVASCRIPT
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

const shopCartCount =
    document.getElementById("shopCartCount");

const bottomShopCartCount =
    document.getElementById("bottomShopCartCount");

const shopAddButtons =
    document.querySelectorAll(".shop-add-btn");

const cropSearch =
    document.getElementById("cropSearch");

const productCards =
    document.querySelectorAll(".shop-product-card");

const noProductsMessage =
    document.getElementById("noProductsMessage");

const notifyButtons =
    document.querySelectorAll(".notify-btn");


/* =========================================
   3. UPDATE CART DISPLAY
========================================= */

function updateShopCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    if (shopCartCount) {
        shopCartCount.textContent = totalItems;
    }

    if (bottomShopCartCount) {
        bottomShopCartCount.textContent = totalItems;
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

shopAddButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.product;

        const productPrice =
            Number(this.dataset.price);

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

        updateShopCart();

        alert(productName + " added to your cart!");

    });

});


/* =========================================
   5. CROP SEARCH
========================================= */

if (cropSearch) {

    cropSearch.addEventListener("input", function () {

        const searchValue =
            this.value.toLowerCase().trim();

        let visibleProducts = 0;

        productCards.forEach(card => {

            const cropName =
                card.dataset.name.toLowerCase();

            if (cropName.includes(searchValue)) {

                card.style.display = "block";

                visibleProducts++;

            } else {

                card.style.display = "none";

            }

        });

        if (noProductsMessage) {

            noProductsMessage.style.display =
                visibleProducts === 0 ? "block" : "none";

        }

    });

}


/* =========================================
   6. NOTIFY ME BUTTON
========================================= */

notifyButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.product;

        alert(
            "Thank you for your interest in " +
            productName +
            "! We will notify you when it becomes available."
        );

    });

});


/* =========================================
   7. INITIAL CART DISPLAY
========================================= */

updateShopCart();


/* =========================================
   8. CHECK HTML ELEMENTS
========================================= */

console.log("Shop cart:", shopCartCount);

console.log("Bottom cart:", bottomShopCartCount);

console.log("Crop search:", cropSearch);

console.log("Shop page JavaScript loaded successfully.");
