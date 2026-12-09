
/* ==========================================
   FRESHFARM - CHECKOUT JAVASCRIPT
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


/* ==========================================
   3. CALCULATE CART TOTAL
========================================== */

function calculateTotal() {

    return cart.reduce(function(total, item) {

        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;

        return total + (price * quantity);

    }, 0);

}


/* ==========================================
   4. DISPLAY CHECKOUT SUMMARY
========================================== */

function displayCheckoutSummary() {

    const total = calculateTotal();

    const totalItems = cart.reduce(
        function(sum, item) {

            return sum + (Number(item.quantity) || 1);

        },
        0
    );

    if (checkoutTotal) {

        checkoutTotal.textContent =
            "$" + total.toFixed(2);

    }

    if (cartCount) {

        cartCount.textContent = totalItems;

    }

    if (placeOrderBtn) {

        placeOrderBtn.disabled = cart.length === 0;

    }

}


/* ==========================================
   5. CHECK WHETHER CART IS EMPTY
========================================== */

if (cart.length === 0) {

    alert(
        "Your cart is empty. Please add products before checkout."
    );

    window.location.href = "cart.html";

}


/* ==========================================
   6. HANDLE ORDER SUBMISSION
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


            /* GENERATE ORDER REFERENCE */

            const orderReference =
                "FF-" + Date.now();


            /* CALCULATE ESTIMATED DELIVERY DATE */

            const estimatedDeliveryDate = new Date();

            estimatedDeliveryDate.setDate(
                estimatedDeliveryDate.getDate() + 1
            );

            const deliveryDate =
                estimatedDeliveryDate.getFullYear() + "-" +
                String(estimatedDeliveryDate.getMonth() + 1).padStart(2, "0") + "-" +
                String(estimatedDeliveryDate.getDate()).padStart(2, "0");


            /* PREPARE ORDER */

            const order = {

                orderReference: orderReference,

                estimatedDeliveryDate: deliveryDate,

                customer: {

                    fullName: fullName,

                    phone: phone,

                    address: address

                },

                products: cart,

                paymentMethod: selectedPayment.value,

                total: calculateTotal(),

                orderDate: new Date().toISOString(),

                orderStatus: "Pending"

            };


            /* SAVE ORDER */

            try {

                localStorage.setItem(
                    "freshfarmOrder",
                    JSON.stringify(order)
                );


                /* CLEAR CART */

                localStorage.removeItem("freshfarmCart");


                /* GO TO CONFIRMATION */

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
   7. INITIALISE CHECKOUT
========================================== */

displayCheckoutSummary();

console.log("Freshfarm checkout loaded successfully.");
