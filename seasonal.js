
/* =========================================
   FRESHFARM - SEASONAL PAGE JAVASCRIPT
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
   2. CART COUNTERS
========================================= */

const seasonalCartCount =
    document.getElementById("seasonalCartCount");

const bottomSeasonalCartCount =
    document.getElementById("bottomSeasonalCartCount");


/* =========================================
   3. UPDATE CART DISPLAY
========================================= */

function updateSeasonalCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    if (seasonalCartCount) {

        seasonalCartCount.textContent = totalItems;

    }

    if (bottomSeasonalCartCount) {

        bottomSeasonalCartCount.textContent = totalItems;

    }

}


/* =========================================
   4. INITIAL CART DISPLAY
========================================= */

updateSeasonalCart();


/* =========================================
   5. CHECK PAGE
========================================= */

console.log("FreshFarm Seasonal page loaded successfully.");

/* =================================
   SEASONAL GUIDE TOGGLE
================================= */

const seasonGuideBtn =
    document.getElementById("seasonGuideBtn");

const seasonGuideContent =
    document.getElementById("seasonGuideContent");

if (seasonGuideBtn && seasonGuideContent) {

    seasonGuideBtn.addEventListener("click", function() {

        const isExpanded =
            this.getAttribute("aria-expanded") === "true";

        seasonGuideContent.hidden = isExpanded;

        this.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        this.textContent = isExpanded
            ? "What do these labels mean? +"
            : "Close seasonal guide −";

    });

}
alert("Seasonal JavaScript is running!");
