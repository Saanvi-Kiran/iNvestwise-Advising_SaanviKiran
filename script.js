/* =========================================================
   iNvestwise Advising (iA) - Course-Compliant JavaScript
   Modules 6 & 7: DOM Manipulation, Events, Loops & Logic
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    setupMobileMenu();
    updateOfficeStatus();
    setupAumCalculator();
    setupServiceFilter();
    setupSipSimulator();
    setupContactValidation();
});

/* 1. Mobile Navigation Menu Toggle */
function setupMobileMenu() {
    const menuBtn = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });
    }
}

/* 2. Live Office Hours Status Indicator (10:00 AM - 5:00 PM, Mon-Sat) */
function updateOfficeStatus() {
    const statusBadge = document.getElementById("office-status");
    if (!statusBadge) {
        return;
    }

    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    if (day >= 1 && day <= 6 && hour >= 10 && hour < 17) {
        statusBadge.textContent = "Office Open Now (10:00 AM – 5:00 PM)";
        statusBadge.classList.remove("closed");
    } else {
        statusBadge.textContent = "Hours: Mon–Sat, 10:00 AM – 5:00 PM (Currently Closed)";
        statusBadge.classList.add("closed");
    }
}

/* 3. Interactive AUM Fee & Profit-Share Calculator */
function setupAumCalculator() {
    const calcBtn = document.getElementById("calc-fee-btn");
    if (!calcBtn) {
        return;
    }

    function calculateFees() {
        const aumInput = document.getElementById("aum-input");
        const returnInput = document.getElementById("return-input");
        const cycleRadios = document.querySelectorAll('input[name="fee-cycle"]');

        const rawAum = aumInput.value.trim();
        const rawReturn = returnInput.value.trim();

        if (rawAum === "" || rawReturn === "") {
            document.getElementById("res-profit").textContent = "Rs. 0";
            document.getElementById("res-fixed").textContent = "Rs. 0";
            document.getElementById("res-perf").textContent = "Rs. 0";
            document.getElementById("res-total").textContent = "Rs. 0";
            document.getElementById("res-note").textContent = "Please enter both your AUM and expected return above.";
            return;
        }

        let aum = parseInt(rawAum, 10);
        let returnRate = parseInt(rawReturn, 10);

        if (aum < 0 || aum !== aum) {
            aum = 0;
        }
        if (returnRate !== returnRate) {
            returnRate = 0;
        }

        let selectedCycle = "yearly";
        for (const radio of cycleRadios) {
            if (radio.checked) {
                selectedCycle = radio.value;
                break;
            }
        }

        // Fixed 0.50% brokerage on AUM regardless of profit or loss
        const fixedFee = Math.round(aum * 0.005);

        // Estimated profit
        const estimatedProfit = Math.round(aum * (returnRate / 100));

        // Additional 0.45% of AUM applies ONLY if profit exceeds 12%
        let performanceFee = 0;
        let noteText = "Return is 12% or less: Only the fixed 0.50% AUM fee applies.";

        if (returnRate > 12 && estimatedProfit > 0) {
            performanceFee = Math.round(aum * 0.0045);
            if (selectedCycle === "triennial") {
                noteText = "Profit exceeds 12%: 0.45% additional AUM fee applies (assessed once every 3 years).";
            } else {
                noteText = "Profit exceeds 12%: 0.45% additional AUM fee applies (assessed yearly).";
            }
        }

        const totalFee = fixedFee + performanceFee;

        document.getElementById("res-profit").textContent = "Rs. " + estimatedProfit;
        document.getElementById("res-fixed").textContent = "Rs. " + fixedFee;
        document.getElementById("res-perf").textContent = "Rs. " + performanceFee;
        document.getElementById("res-total").textContent = "Rs. " + totalFee;
        document.getElementById("res-note").textContent = noteText;
    }

    calcBtn.addEventListener("click", calculateFees);
}

/* 4. Services Category Filter (All 8 Services) */
function setupServiceFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const serviceCards = document.querySelectorAll(".service-item");

    if (filterButtons.length === 0 || serviceCards.length === 0) {
        return;
    }

    for (const btn of filterButtons) {
        btn.addEventListener("click", function (e) {
            for (const item of filterButtons) {
                item.classList.remove("active");
            }
            e.currentTarget.classList.add("active");

            const chosenCategory = e.currentTarget.getAttribute("data-filter");

            for (const card of serviceCards) {
                const cardCategory = card.getAttribute("data-category");
                if (chosenCategory === "all" || cardCategory === chosenCategory) {
                    card.classList.remove("hidden-item");
                } else {
                    card.classList.add("hidden-item");
                }
            }
        });
    }
}

/* 5. Monthly Investment Compounding Simulator */
function setupSipSimulator() {
    const sipBtn = document.getElementById("calc-sip-btn");
    if (!sipBtn) {
        return;
    }

    function simulateGrowth() {
        const rawMonthly = document.getElementById("sip-amount").value.trim();
        const rawYears = document.getElementById("sip-years").value.trim();
        const rawRate = document.getElementById("sip-rate").value.trim();

        if (rawMonthly === "" || rawYears === "" || rawRate === "") {
            document.getElementById("sip-invested").textContent = "Rs. 0";
            document.getElementById("sip-gain").textContent = "Rs. 0";
            document.getElementById("sip-total").textContent = "Rs. 0";
            return;
        }

        let monthly = parseInt(rawMonthly, 10);
        let years = parseInt(rawYears, 10);
        let rate = parseInt(rawRate, 10);

        if (monthly < 0 || monthly !== monthly) {
            monthly = 0;
        }
        if (years < 1 || years !== years) {
            years = 1;
        }
        if (rate < 0 || rate !== rate) {
            rate = 0;
        }

        const months = years * 12;
        const monthlyRate = rate / 12 / 100;
        const invested = monthly * months;
        let futureValue = invested;

        if (monthlyRate > 0) {
            const factor = (1 + monthlyRate) ** months;
            futureValue = monthly * ((factor - 1) / monthlyRate) * (1 + monthlyRate);
        }

        const roundedCorpus = Math.round(futureValue);
        const wealthGain = roundedCorpus - invested;

        document.getElementById("sip-invested").textContent = "Rs. " + invested;
        document.getElementById("sip-gain").textContent = "Rs. " + wealthGain;
        document.getElementById("sip-total").textContent = "Rs. " + roundedCorpus;
    }

    sipBtn.addEventListener("click", simulateGrowth);
    simulateGrowth();
}

/* 6. Contact Form Validation & Safe DOM Confirmation */
function setupContactValidation() {
    const contactForm = document.getElementById("contact-form");
    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", function (e) {
        const nameVal = document.getElementById("client-name").value.trim();
        const emailVal = document.getElementById("client-email").value.trim();
        const phoneVal = document.getElementById("client-phone").value.trim();
        const serviceCheckboxes = document.querySelectorAll('input[name="Selected_Services"]');

        const chosenServices = [];
        for (const checkbox of serviceCheckboxes) {
            if (checkbox.checked) {
                chosenServices.push(checkbox.value);
            }
        }

        const errName = document.getElementById("err-name");
        const errEmail = document.getElementById("err-email");
        const errPhone = document.getElementById("err-phone");
        const errService = document.getElementById("err-service");
        const feedbackBox = document.getElementById("form-feedback");

        errName.classList.remove("visible");
        errEmail.classList.remove("visible");
        errPhone.classList.remove("visible");
        errService.classList.remove("visible");
        if (feedbackBox) {
            feedbackBox.classList.remove("visible");
        }

        let isValid = true;

        if (nameVal.length < 2) {
            errName.classList.add("visible");
            isValid = false;
        }

        const atIndex = emailVal.indexOf("@");
        const dotIndex = emailVal.indexOf(".", atIndex);
        if (emailVal.indexOf(" ") !== -1 || atIndex < 1 || dotIndex < atIndex + 2 || dotIndex === emailVal.length - 1) {
            errEmail.classList.add("visible");
            isValid = false;
        }

        // Count digits and allow only digits, +, spaces, or -
        let digitCount = 0;
        let hasInvalidChar = false;
        for (let i = 0; i < phoneVal.length; i++) {
            const ch = phoneVal[i];
            if (ch >= "0" && ch <= "9") {
                digitCount++;
            } else if (ch !== "+" && ch !== " " && ch !== "-") {
                hasInvalidChar = true;
            }
        }
        if (hasInvalidChar || digitCount < 10) {
            errPhone.classList.add("visible");
            isValid = false;
        }

        if (chosenServices.length === 0) {
            errService.classList.add("visible");
            isValid = false;
        }

        if (!isValid) {
            e.preventDefault();
            return;
        }

        let serviceSummary = "";
        for (let i = 0; i < chosenServices.length; i++) {
            if (i > 0) {
                serviceSummary += ", ";
            }
            serviceSummary += chosenServices[i];
        }

        if (feedbackBox) {
            feedbackBox.textContent = "";
            const titleEl = document.createElement("strong");
            titleEl.textContent = "Consultation Inquiry Verified for " + nameVal + "!";

            const bodyEl = document.createElement("p");
            bodyEl.textContent = "Selected Services: " + serviceSummary + ". Your default email app will open to send this inquiry to kiranprabhu.dp@gmail.com.";

            feedbackBox.appendChild(titleEl);
            feedbackBox.appendChild(bodyEl);
            feedbackBox.classList.add("visible");
        }
    });
}