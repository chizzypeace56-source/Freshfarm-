
/* =========================================
   FRESHFARM - PRODUCT DETAILS JAVASCRIPT
========================================= */


/* =========================================
   1. PRODUCT DATABASE
========================================= */

const products = {

    pepper: {
        name: "Pepper",
        image: "image/pepper.jpg",
        price: 5,
        season: "In season",
        stock: 150000,
        available: true
    },

    onion: {
        name: "Onion",
        image: "image/onion.jpg",
        price: 10,
        season: "In season",
        stock: 120000,
        available: true
    },

    cocoa: {
        name: "Cocoa",
        image: "image/cocoa.jpg",
        price: 20,
        season: "Low stock",
        stock: 50,
        available: true
    },

    millet: {
        name: "Millet",
        image: "image/millet.jpg",
        price: 15,
        season: "Out of season",
        stock: 0,
        available: false
    }

};


/* =========================================
   2. GET SELECTED PRODUCT
========================================= */

const urlParameters =
    new URLSearchParams(window.location.search);

const selectedProduct =
    urlParameters.get("product") || "pepper";

const product = products[selectedProduct];


/* =========================================
   3. GET HTML ELEMENTS
========================================= */

const productImage =
    document.getElementById("productImage");

const productName =
    document.getElementById("productName");

const productSeason =
    document.getElementById("productSeason");

const productPrice =
    document.getElementById("productPrice");

const productStock =
    document.getElementById("productStock");

const productQuantity =
    document.getElementById("productQuantity");

const addProductToCart =
    document.getElementById("addProductToCart");

const sendInquiry =
    document.getElementById("sendInquiry");

const productCartCount =
    document.getElementById("productCartCount");

const bottomProductCartCount =
    document.getElementById("bottomProductCartCount");


/* =========================================
   4. CART STORAGE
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
   5. DISPLAY PRODUCT INFORMATION
========================================= */

if (product) {

    productImage.src = product.image;

    productImage.alt = "Fresh " + product.name;

    productName.textContent = product.name;

    productSeason.textContent = product.season;

    productPrice.textContent =
        "$" + product.price + " per basket";

    if (product.available) {

        productStock.textContent =
            "In stock: " +
            product.stock.toLocaleString() +
            " baskets available for sale";

    } else {

        productStock.textContent =
            "Currently unavailable. This crop is out of season.";

        addProductToCart.disabled = true;

        addProductToCart.textContent =
            "Currently unavailable";

        addProductToCart.style.background = "gray";

    }

} else {

    productName.textContent = "Product not found";

    productStock.textContent =
        "Please return to the shop and select a valid product.";

    addProductToCart.disabled = true;

}


/* =========================================
   6. UPDATE CART COUNTER
========================================= */

function updateProductCart() {

    const totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity),
        0
    );

    if (productCartCount) {

        productCartCount.textContent = totalItems;

    }

    if (bottomProductCartCount) {

        bottomProductCartCount.textContent = totalItems;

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
   7. ADD PRODUCT TO CART
========================================= */

if (addProductToCart) {

    addProductToCart.addEventListener(
        "click",
        function () {

            if (!product || !product.available) {
                return;
            }

            const quantity =
                Number(productQuantity.value);

            if (
                !Number.isInteger(quantity) ||
                quantity < 1
            ) {

                alert("Please enter a valid quantity.");

                return;

            }

            if (quantity > product.stock) {

                alert("Requested quantity exceeds available stock.");

                return;

            }

            const existingProduct = cart.find(
                item => item.name === product.name
            );

            const newQuantity =
                existingProduct
                    ? existingProduct.quantity + quantity
                    : quantity;

            if (newQuantity > product.stock) {

                alert("There is not enough stock for this quantity.");

                return;

            }

            if (existingProduct) {

                existingProduct.quantity = newQuantity;

            } else {

                cart.push({

                    name: product.name,

                    price: product.price,

                    quantity: quantity

                });

            }

            updateProductCart();

            alert(
                quantity +
                " basket(s) of " +
                product.name +
                " added to your cart!"
            );

        }

    );

}


/* =========================================
   8. SEND PRODUCT INQUIRY
========================================= */

if (sendInquiry) {

    sendInquiry.addEventListener(
        "click",
        function () {

            if (!product) {
                return;
            }

            const message =
                "Hello FreshFarm, I would like to make an inquiry about " +
                product.name +
                ".";

            const whatsappNumber = "";

            if (!whatsappNumber) {

                alert(
                    "Thank you for your interest in " +
                    product.name +
                    "! Please contact FreshFarm for more information."
                );

                return;

            }

            const whatsappLink =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            window.open(whatsappLink, "_blank");

        }

    );

}


/* =========================================
   9. INITIALIZE CART
========================================= */

updateProductCart();


console.log(
    "FreshFarm product page loaded successfully."
);
