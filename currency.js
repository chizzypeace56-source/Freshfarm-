
/* =========================================
   FRESHFARM - SHARED CURRENCY SYSTEM
========================================= */

const FreshfarmCurrency = (() => {

    const API_URL =
        "https://open.er-api.com/v6/latest/USD";

    const STORAGE_KEY =
        "freshfarmExchangeRate";

    // Demonstration fallback only.
    const FALLBACK_RATE = 1365.25;

    let exchangeRate = FALLBACK_RATE;
    let rateSource = "Demonstration fallback";
    let lastUpdated = null;

    function loadCachedRate() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            if (
                saved &&
                Number(saved.rate) > 0 &&
                Number(saved.expiresAt) > Date.now()
            ) {

                exchangeRate = Number(saved.rate);
                rateSource = "Cached exchange rate";
                lastUpdated = saved.updatedAt;

                return true;

            }

        } catch (error) {

            console.warn("Currency cache unavailable.");

        }

        return false;

    }


    async function initialize() {

        loadCachedRate();

        try {

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Exchange rate request failed.");
            }

            const data = await response.json();

            const rate = Number(data.rates?.NGN);

            if (
                data.result !== "success" ||
                !Number.isFinite(rate) ||
                rate <= 0
            ) {

                throw new Error("Invalid exchange rate.");

            }

            exchangeRate = rate;
            rateSource = "ExchangeRate-API";
            lastUpdated = data.time_last_update_utc;

            try {

                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify({

                        rate: exchangeRate,

                        updatedAt: lastUpdated,

                        expiresAt:
                            Number(data.time_next_update_unix) * 1000

                    })
                );

            } catch (error) {

                console.warn("Unable to cache exchange rate.");

            }

        } catch (error) {

            console.warn(
                "Using available fallback or cached exchange rate:",
                error
            );

        }

        return exchangeRate;

    }


    function toNaira(amount) {

        return Number(amount) * exchangeRate;

    }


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


    return {

        initialize,

        toNaira,

        formatUSD,

        formatNGN,

        getRate: () => exchangeRate,

        getRateSource: () => rateSource,

        getLastUpdated: () => lastUpdated

    };

})();

