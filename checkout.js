
/* ==========================================
   FRESHFARM - CHECKOUT JAVASCRIPT
   DEMONSTRATION PAYMENT SYSTEM
========================================== */


/* ==========================================
   1. RETRIEVE SAVED CART
========================================== */

let cart = [];

try {

    const savedCart = JSON.parse(
        localStorage.getItem("freshfarmCart")
    );

    cart = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {

    cart = [];

}


/* ==========================================
   2. GET HTML ELEMENTS
========================================== */

const checkoutForm =
    document.getElementById("checkoutForm");

const checkoutTotal =
    document.getElementById("checkoutTotal");

const cartCount =
    document.getElementById("cartCount");

const placeOrderBtn =
    document.getElementById("placeOrderBtn");

const paymentCurrency =
    document.getElementById("paymentCurrency");

const cardPaymentPanel =
    document.getElementById("cardPaymentPanel");

const bankTransferPanel =
    document.getElementById("bankTransferPanel");

const deliveryPaymentPanel =
    document.getElementById("deliveryPaymentPanel");

const paymentStatus =
    document.getElementById("paymentStatus");

const demoCardPaymentBtn =
    document.getElementById("demoCardPaymentBtn");

const demoTransferBtn =
    document.getElementById("demoTransferBtn");

const paymentReference =
    document.getElementById("paymentReference");


/* ==========================================
   3. PAYMENT VARIABLES
========================================== */

let paymentCompleted = false;

let currentPaymentMethod = "Card";

let currencyReady = false;

const demoReference =
    "FF-DEMO-" + Date.now().toString().slice(-8);


/* ==========================================
   4. CALCULATE CART TOTAL IN USD
========================================== */

function calculateTotal() {

    return cart.reduce(function(total, item) {

        const price = Number(item.price) || 0;

        const quantity = Number(item.quantity) || 1;

        return total + (price * quantity);

    }, 0);

}


/* ==========================================
   5. CONVERT AND FORMAT CHECKOUT TOTAL
========================================== */

function getSelectedCurrencyTotal() {

    const usdTotal = calculateTotal();

    if (
        paymentCurrency &&
        paymentCurrency.value === "NGN"
    ) {

        return FreshfarmCurrency.toNaira(usdTotal);

    }

    return usdTotal;

}


function formatCheckoutAmount() {

    const total = calculateTotal();

    if (
        paymentCurrency &&
        paymentCurrency.value === "NGN"
    ) {

        return FreshfarmCurrency.formatNGN(
            FreshfarmCurrency.toNaira(total)
        );

    }

    return FreshfarmCurrency.formatUSD(total);

}


/* ==========================================
   6. DISPLAY CHECKOUT SUMMARY
========================================== */

function displayCheckoutSummary() {

    const totalItems = cart.reduce(
        function(sum, item) {

            return sum + (Number(item.quantity) || 1);

        },
        0
    );


    if (checkoutTotal) {

        checkoutTotal.textContent =
            formatCheckoutAmount();

    }


    if (cartCount) {

        cartCount.textContent = totalItems;

    }


    if (placeOrderBtn) {

        placeOrderBtn.disabled =
            cart.length === 0 || !currencyReady;

    }

}


/* ==========================================
   7. DISPLAY PAYMENT REFERENCE
========================================== */

if (paymentReference) {

    paymentReference.textContent = demoReference;

}


/* ==========================================
   8. SWITCH PAYMENT PANELS
========================================== */

function updatePaymentPanel() {

    const selectedPayment =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        );

    if (!selectedPayment) return;

    currentPaymentMethod = selectedPayment.value;

    paymentCompleted = false;

    if (paymentStatus) {

        paymentStatus.textContent = "";

    }

    if (cardPaymentPanel) {

        cardPaymentPanel.hidden =
            currentPaymentMethod !== "Card";

    }

    if (bankTransferPanel) {

        bankTransferPanel.hidden =
            currentPaymentMethod !== "Bank transfer";

    }

    if (deliveryPaymentPanel) {

        deliveryPaymentPanel.hidden =
            currentPaymentMethod !== "Pay on delivery";

    }

    if (placeOrderBtn) {

        placeOrderBtn.textContent =
            currentPaymentMethod === "Pay on delivery"
            ? "Place Order"
            : "Complete Demo Payment First";

    }

}


/* ==========================================
   9. LISTEN FOR PAYMENT METHOD CHANGES
========================================== */

document.querySelectorAll(
    'input[name="paymentMethod"]'
).forEach(function(option) {

    option.addEventListener("change", function() {

        updatePaymentPanel();

    });

});


/* ==========================================
   10. CURRENCY SELECTION
========================================== */

if (paymentCurrency) {

    paymentCurrency.addEventListener(
        "change",
        function() {

            displayCheckoutSummary();

            paymentCompleted = false;

            if (paymentStatus) {

                paymentStatus.textContent =
                    "Currency changed. Please complete the demo payment again.";

            }

            if (placeOrderBtn) {

                placeOrderBtn.textContent =
                    currentPaymentMethod === "Pay on delivery"
                    ? "Place Order"
                    : "Complete Demo Payment First";

            }

        }
    );

}


/* ==========================================
   11. CARD PAYMENT DEMONSTRATION
========================================== */

if (demoCardPaymentBtn) {

    demoCardPaymentBtn.addEventListener(
        "click",
        function() {

            const selectedCard =
                document.querySelector(
                    'input[name="cardType"]:checked'
                );

            if (!selectedCard) {

                alert("Please select a card network.");
                return;

            }

            if (cart.length === 0) {

                alert("Your cart is empty.");
                return;

            }

            if (!currencyReady) {

                alert("Please wait for currency conversion to load.");
                return;

            }

            paymentCompleted = true;

            if (paymentStatus) {

                paymentStatus.textContent =
                    "Demo card payment successful using " +
                    selectedCard.value +
                    ". You can now place your order.";

            }

            if (placeOrderBtn) {

                placeOrderBtn.textContent = "Place Order";

            }

            alert(
                "DEMO PAYMENT SUCCESSFUL!\n\n" +
                "Card: " + selectedCard.value +
                "\nAmount: " + formatCheckoutAmount() +
                "\n\nNo real money was charged."
            );

        }
    );

}


/* ==========================================
   12. BANK TRANSFER DEMONSTRATION
========================================== */

if (demoTransferBtn) {

    demoTransferBtn.addEventListener(
        "click",
        function() {

            if (cart.length === 0) {

                alert("Your cart is empty.");
                return;

            }

            if (!currencyReady) {

                alert("Please wait for currency conversion to load.");
                return;

            }

            paymentCompleted = true;

            if (paymentStatus) {

                paymentStatus.textContent =
                    "Demo transfer confirmation successful. " +
                    "You can now place your order.";

            }

            if (placeOrderBtn) {

                placeOrderBtn.textContent = "Place Order";

            }

            alert(
                "DEMO TRANSFER CONFIRMED!\n\n" +
                "Reference: " + demoReference +
                "\nAmount: " + formatCheckoutAmount() +
                "\n\nThis is a simulation only. " +
                "No real bank transfer was received."
            );

        }
    );

}


/* ==========================================
   13. CHECK WHETHER CART IS EMPTY
========================================== */

if (cart.length === 0) {

    alert(
        "Your cart is empty. Please add products before checkout."
    );

    window.location.href = "cart.html";

}


/* ==========================================
   14. HANDLE ORDER SUBMISSION
========================================== */

if (checkoutForm) {

    checkoutForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            if (cart.length === 0) {

                alert("Your cart is empty.");

                window.location.href = "cart.html";
                return;

            }

            if (!currencyReady) {

                alert("Please wait for currency conversion to load.");
                return;

            }


            /* CUSTOMER DETAILS */

            const fullName =
                document.getElementById("fullName").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const address =
                document.getElementById("address").value.trim();


            /* PAYMENT METHOD */

            const selectedPayment =
                document.querySelector(
                    'input[name="paymentMethod"]:checked'
                );


            if (!fullName || !phone || !address) {

                alert("Please complete all delivery details.");
                return;

            }

            if (!selectedPayment) {

                alert("Please select a payment method.");
                return;

            }


            const paymentMethod = selectedPayment.value;


            /* REQUIRE DEMO PAYMENT */

            if (
                paymentMethod !== "Pay on delivery" &&
                !paymentCompleted
            ) {

                alert(
                    "Please complete the payment demonstration first."
                );

                return;

            }


            /* GENERATE ORDER REFERENCE */

            const orderReference =
                "FF-" + Date.now();


            /* ESTIMATED DELIVERY DATE */

            const estimatedDeliveryDate = new Date();

            estimatedDeliveryDate.setDate(
                estimatedDeliveryDate.getDate() + 1
            );

            const deliveryDate =
                estimatedDeliveryDate.getFullYear() + "-" +
                String(
                    estimatedDeliveryDate.getMonth() + 1
                ).padStart(2, "0") + "-" +
                String(
                    estimatedDeliveryDate.getDate()
                ).padStart(2, "0");


            /* CALCULATE BOTH CURRENCY TOTALS */

            const totalUSD = calculateTotal();

            const exchangeRate =
                FreshfarmCurrency.getRate();

            const totalNGN =
                FreshfarmCurrency.toNaira(totalUSD);

            const selectedCurrency =
                paymentCurrency
                ? paymentCurrency.value
                : "USD";

            const selectedTotal =
                selectedCurrency === "NGN"
                ? totalNGN
                : totalUSD;


            /* PREPARE CUSTOMER ORDER */

            const order = {

                orderReference: orderReference,

                paymentReference:
                    paymentMethod === "Pay on delivery"
                    ? null
                    : demoReference,

                estimatedDeliveryDate: deliveryDate,

                customer: {

                    fullName: fullName,

                    phone: phone,

                    address: address

                },

                products: cart,

                paymentMethod: paymentMethod,

                currency: selectedCurrency,

                total: selectedTotal,

                totalUSD: totalUSD,

                totalNGN: totalNGN,

                exchangeRate: exchangeRate,

                exchangeRateSource:
                    FreshfarmCurrency.getRateSource(),

                exchangeRateUpdatedAt:
                    FreshfarmCurrency.getLastUpdated(),

                paymentStatus:
                    paymentMethod === "Pay on delivery"
                    ? "Pending payment"
                    : "Demo payment successful",

                orderDate: new Date().toISOString(),

                orderStatus: "Pending",

                paymentMode: "DEMONSTRATION ONLY"

            };


            /* SAVE ORDER */

            try {

                localStorage.setItem(
                    "freshfarmOrder",
                    JSON.stringify(order)
                );


                /* CLEAR SHOPPING CART */

                localStorage.removeItem("freshfarmCart");


                /* OPEN CONFIRMATION PAGE */

                window.location.href = "confirmation.html";

            } catch (error) {

                alert(
                    "Unable to save your order. Please try again."
                );

            }

        }
    );

}


/* ==========================================
   15. INITIALISE CHECKOUT
========================================== */

async function initialiseCheckout() {

    try {

        await FreshfarmCurrency.initialize();

        currencyReady = true;

        updatePaymentPanel();

        displayCheckoutSummary();

        console.log(
            "Exchange rate:",
            FreshfarmCurrency.getRate()
        );

        console.log(
            "Freshfarm checkout loaded successfully."
        );

    } catch (error) {

        console.error(
            "Currency initialisation failed:",
            error
        );

        if (paymentStatus) {

            paymentStatus.textContent =
                "Unable to load currency conversion. Please refresh.";

        }

    }

}

initialiseCheckout();
