
/* ==========================================
   FRESHFARM - CONFIRMATION JAVASCRIPT
========================================== */


/* ==========================================
   1. RETRIEVE SAVED ORDER
========================================== */

let order = null;

try {

    order = JSON.parse(
        localStorage.getItem("freshfarmOrder")
    );

} catch (error) {

    order = null;

}


/* ==========================================
   2. GET HTML ELEMENTS
========================================== */

const orderReference =
    document.getElementById("orderReference");

const confirmedProducts =
    document.getElementById("confirmedProducts");

const confirmedTotal =
    document.getElementById("confirmedTotal");

const estimatedDelivery =
    document.getElementById("estimatedDeliveryDate");


/* ==========================================
   3. CHECK WHETHER ORDER EXISTS
========================================== */

if (
    !order ||
    !order.customer ||
    !Array.isArray(order.products)
) {

    alert("No order found. Please complete checkout first.");

    window.location.href = "shop.html";

} else {


    /* ==========================================
       4. DISPLAY ORDER REFERENCE
    ========================================== */

    orderReference.textContent =
        order.orderReference || "Not available";


    /* ==========================================
       5. DISPLAY ORDERED PRODUCTS
    ========================================== */

    confirmedProducts.innerHTML = "";

    order.products.forEach(function(item) {

        const productRow =
            document.createElement("div");

        productRow.className = "product-row";


        const productName =
            document.createElement("span");

        productName.textContent =
            (item.name || "Product") +
            " × " +
            (Number(item.quantity) || 1);


        const productPrice =
            document.createElement("strong");

        const itemTotal =
            (Number(item.price) || 0) *
            (Number(item.quantity) || 1);

        productPrice.textContent =
            "₦" + itemTotal.toFixed(2);


        productRow.appendChild(productName);

        productRow.appendChild(productPrice);

        confirmedProducts.appendChild(productRow);

    });


    /* ==========================================
       6. DISPLAY TOTAL AMOUNT
    ========================================== */

    const total = order.products.reduce(
        function(sum, item) {

            return sum +
                (
                    (Number(item.price) || 0) *
                    (Number(item.quantity) || 1)
                );

        },
        0
    );

    confirmedTotal.textContent =
        "₦" + total.toFixed(2);


    /* ==========================================
       7. DISPLAY ESTIMATED DELIVERY DATE
    ========================================== */

    if (order.estimatedDeliveryDate) {

        const deliveryDate = new Date(
            order.estimatedDeliveryDate + "T00:00:00"
        );

        estimatedDelivery.textContent =
            deliveryDate.toLocaleDateString("en-NG", {

                weekday: "long",

                day: "numeric",

                month: "long",

                year: "numeric"

            });

    } else {

        estimatedDelivery.textContent =
            "Delivery date unavailable";

    }

}


/* ==========================================
   8. INITIALISE CONFIRMATION PAGE
========================================== */

console.log(
    "Freshfarm confirmation page loaded successfully."
);
