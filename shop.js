
/* =========================================
   FRESHFARM - SHOP PAGE JAVASCRIPT
========================================= */


/* =========================================
   1. CART STORAGE
========================================= */

let cart = [];

try {

    const savedCart = JSON.parse(
        localStorage.getItem("freshfarmCart")
    );

    cart = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {

    console.warn("Cart storage unavailable:", error);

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
   3. INITIALISE CURRENCY
========================================= */

async function initialiseShopCurrency() {

    await FreshfarmCurrency.initialize();

    document.querySelectorAll(".shop-product-card")
        .forEach(card => {

            const button =
                card.querySelector(".shop-add-btn");

            const priceDisplay =
                card.querySelector(".shop-price");

            if (!button || !priceDisplay) return;

            const dollarPrice =
                Number(button.dataset.price);

            if (!Number.isFinite(dollarPrice)) return;

            const nairaPrice =
                FreshfarmCurrency.toNaira(dollarPrice);

            const originalText =
                priceDisplay.textContent;

            priceDisplay.innerHTML = "";

            const usd = document.createElement("span");

            usd.textContent = originalText;

            const ngn = document.createElement("strong");

            ngn.textContent =
                FreshfarmCurrency.formatNGN(nairaPrice);

            const line = document.createElement("span");

            line.textContent = "Estimated naira price";

            line.style.display = "block";
            line.style.fontSize = "12px";

            ngn.style.display = "block";

            priceDisplay.appendChild(usd);
            priceDisplay.appendChild(ngn);
            priceDisplay.appendChild(line);

        });

}


/* =========================================
   4. UPDATE CART DISPLAY
========================================= */

function updateShopCart() {

    const totalItems = cart.reduce(
        (total, item) => {

            return total + (Number(item.quantity) || 0);

        },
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

        console.error("Unable to save cart:", error);

    }

}


/* =========================================
   5. ADD PRODUCTS TO CART
========================================= */

shopAddButtons.forEach(button => {

    button.addEventListener("click", function() {

        const productName = this.dataset.product;

        const productPrice =
            Number(this.dataset.price);

        if (
            !productName ||
            !Number.isFinite(productPrice) ||
            productPrice <= 0
        ) {

            alert("Invalid product information.");

            return;

        }

        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 0) + 1;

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
   6. CROP SEARCH
========================================= */

if (cropSearch) {

    cropSearch.addEventListener("input", function() {

        const searchValue =
            this.value.toLowerCase().trim();

        let visibleProducts = 0;

        productCards.forEach(card => {

            const cropName =
                (card.dataset.name || "").toLowerCase();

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
   7. NOTIFY ME BUTTON
========================================= */

notifyButtons.forEach(button => {

    button.addEventListener("click", function() {

        const productName = this.dataset.product;

        alert(
            "Thank you for your interest in " +
            productName +
            "! We will notify you when it becomes available."
        );

    });

});


/* =========================================
   8. INITIALISE SHOP
========================================= */

updateShopCart();

initialiseShopCurrency();

console.log("Freshfarm shop loaded successfully.");
