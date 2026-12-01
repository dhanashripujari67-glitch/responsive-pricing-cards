/* Billing Toggle */

const billingSwitch = document.getElementById("billingSwitch");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

const prices = document.querySelectorAll(".amount");
const billingNotes = document.querySelectorAll(".billing-note");

let yearly = false;


/* Update Pricing */

function updateBilling() {

    yearly = billingSwitch.getAttribute("aria-checked") === "true";

    monthlyLabel.classList.toggle("active", !yearly);
    yearlyLabel.classList.toggle("active", yearly);

    prices.forEach(price => {

        price.style.opacity = "0";

        setTimeout(() => {

            if (yearly) {
                price.textContent = price.dataset.year;
            } else {
                price.textContent = price.dataset.month;
            }

            price.style.opacity = "1";

        }, 150);

    });

    billingNotes.forEach(note => {

        if (yearly) {
            note.textContent = "Billed yearly · Save 20%";
        } else {
            note.textContent = "Billed monthly";
        }

    });

}


/* Switch Button */

billingSwitch.addEventListener("click", function() {

    yearly = !yearly;

    billingSwitch.setAttribute(
        "aria-checked",
        String(yearly)
    );

    updateBilling();

});


/* Plan Button Interaction */

const planButtons = document.querySelectorAll(".plan-button");

const toast = document.getElementById("toast");

let toastTimer;

planButtons.forEach(button => {

    button.addEventListener("click", function() {

        const selectedPlan = button.dataset.plan;

        toast.textContent =
            selectedPlan + " plan selected!";

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function() {

            toast.classList.remove("show");

        }, 2500);

    });

});