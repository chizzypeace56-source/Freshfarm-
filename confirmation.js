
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
   3. CURRENCY FORMATTERS
========================================== */

function formatUSD(amount) {

    return "$" + Number(amount).toLocaleString(
        "en-US",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

}


function formatNGN(amount) {

    return "₦" + Number(amount).toLocaleString(
        "en-NG",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

}


/* ==========================================
   4. CHECK WHETHER ORDER EXISTS
========================================== */

if (
    !order ||
    !order.customer ||
    !Array.isArray(order.products)
) {

    alert(
        "No order found. Please complete checkout first."
    );

    window.location.href = "shop.html";

} else {


    /* ==========================================
       5. GET SAVED EXCHANGE RATE
    ========================================== */

    const savedRate = Number(order.exchangeRate);

    const exchangeRate =
        Number.isFinite(savedRate) && savedRate > 0
        ? savedRate
        : 1365.25;


    /* ==========================================
       6. DISPLAY ORDER REFERENCE
    ========================================== */

    if (orderReference) {

        orderReference.textContent =
            order.orderReference || "Not available";

    }


    /* ==========================================
       7. DISPLAY ORDERED PRODUCTS
    ========================================== */

    if (confirmedProducts) {

        confirmedProducts.innerHTML = "";

        order.products.forEach(function(item) {

            const price = Number(item.price) || 0;

            const quantity =
                Number(item.quantity) || 1;

            const itemTotal = price * quantity;

            const nairaTotal =
                itemTotal * exchangeRate;


            const productRow =
                document.createElement("div");

            productRow.className = "product-row";


            const productName =
                document.createElement("span");

            productName.textContent =
                (item.name || "Product") +
                " × " + quantity;


            const productPrice =
                document.createElement("div");

            productPrice.className =
                "confirmed-product-price";

            productPrice.innerHTML = `
                <strong>${formatUSD(itemTotal)}</strong>
                <strong>${formatNGN(nairaTotal)}</strong>
            `;


            productRow.appendChild(productName);

            productRow.appendChild(productPrice);

            confirmedProducts.appendChild(productRow);

        });

    }


    /* ==========================================
       8. DISPLAY ORDER TOTAL
    ========================================== */

    const calculatedUSD = order.products.reduce(
        function(sum, item) {

            return sum +
                (
                    (Number(item.price) || 0) *
                    (Number(item.quantity) || 1)
                );

        },
        0
    );


    const totalUSD =
        Number.isFinite(Number(order.totalUSD))
        ? Number(order.totalUSD)
        : calculatedUSD;


    const totalNGN =
        Number.isFinite(Number(order.totalNGN))
        ? Number(order.totalNGN)
        : totalUSD * exchangeRate;


    if (confirmedTotal) {

        const selectedCurrency =
            order.currency || "USD";

        const selectedTotal =
            selectedCurrency === "NGN"
            ? formatNGN(totalNGN)
            : formatUSD(totalUSD);

        confirmedTotal.innerHTML = `
            <strong>${selectedTotal}</strong>
            <br>
            <span>${formatUSD(totalUSD)}</span>
            <br>
            <strong>${formatNGN(totalNGN)}</strong>
        `;

    }


    /* ==========================================
       9. DISPLAY EXCHANGE RATE
    ========================================== */

    const exchangeRateDisplay =
        document.getElementById("confirmationExchangeRate");

    if (exchangeRateDisplay) {

        exchangeRateDisplay.textContent =
            "Exchange rate: $1 = " +
            formatNGN(exchangeRate);

    }


    /* ==========================================
       10. DISPLAY ESTIMATED DELIVERY DATE
    ========================================== */

    if (estimatedDelivery) {

        if (order.estimatedDeliveryDate) {

            const deliveryDate = new Date(
                order.estimatedDeliveryDate + "T00:00:00"
            );

            estimatedDelivery.textContent =
                deliveryDate.toLocaleDateString(
                    "en-NG",
                    {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    }
                );

        } else {

            estimatedDelivery.textContent =
                "Delivery date unavailable";

        }

    }

}


/* ==========================================
   11. INITIALISE CONFIRMATION PAGE
========================================== */

console.log(
    "Freshfarm confirmation page loaded successfully."
);
