const TRANSACTION_API = "http://localhost:8081/api/transactions";
const LISTINGS_API = "http://localhost:8081/api/listings";

const form = document.getElementById("transactionForm");
const resultBox = document.getElementById("transactionResult");
const message = document.getElementById("transactionMessage");

let selectedListing = null;

function showMessage(text) {
    message.textContent = text;
}

function formatCurrency(amount) {
    return Number(amount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}

async function loadTransactionDetails() {
    const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");
    const listingId = new URLSearchParams(window.location.search).get("listingId");

    if (!user || !user.userId) {
        showMessage("Please log in before purchasing a car.");
        form.querySelector('button[type="submit"]').disabled = true;
        return;
    }

    if (!listingId) {
        showMessage("No car selected. Please select a car from the Buy Cars page.");
        form.querySelector('button[type="submit"]').disabled = true;
        return;
    }

    document.getElementById("buyerName").value = user.name || "";
    document.getElementById("buyerEmail").value = user.email || "";
    document.getElementById("buyerPhone").value = user.phone || "";

    try {
        const response = await fetch(LISTINGS_API);

        if (!response.ok) {
            throw new Error("Could not load car listings.");
        }

        const listings = await response.json();
        selectedListing = listings.find(
            car => String(car.listingId) === String(listingId)
        );

        if (!selectedListing) {
            throw new Error("This car is unavailable or no longer listed.");
        }

        const carName = `${selectedListing.make} ${selectedListing.model}`;

        document.getElementById("transactionCar").value = carName;
        document.getElementById("carPrice").value = selectedListing.price;

        document.getElementById("transactionCar").readOnly = true;
        document.getElementById("carPrice").readOnly = true;

        updateSummary();

    } catch (error) {
        showMessage(error.message);
        form.querySelector('button[type="submit"]').disabled = true;
    }
}

function updateSummary() {
    if (!selectedListing) return;

    const price = Number(selectedListing.price);
    const tax = price * 0.18;
    const total = price + tax;

    document.getElementById("summaryPrice").textContent = formatCurrency(price);
    document.getElementById("summaryTax").textContent = formatCurrency(tax);
    document.getElementById("summaryTotal").textContent = formatCurrency(total);
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");

    if (!user || !selectedListing) {
        showMessage("Please log in and select an available car.");
        return;
    }

    const payMode = document.getElementById("paymentMethod").value;
    const buyerAddress = document.getElementById("buyerAddress").value.trim();
    const submitButton = form.querySelector('button[type="submit"]');

    if (!payMode || !buyerAddress) {
        showMessage("Please enter your address and select a payment method.");
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Processing...";
    showMessage("Processing your purchase...");

    try {
        const response = await fetch(TRANSACTION_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                listingId: selectedListing.listingId,
                buyerId: user.userId,
                payMode: payMode,
                buyerAddress: buyerAddress
            })
        });

        const responseText = await response.text();
        let data;

        try {
            data = JSON.parse(responseText);
        } catch {
            data = responseText;
        }

        if (!response.ok) {
            throw new Error(
                typeof data === "string"
                    ? data
                    : "Purchase failed. Please try again."
            );
        }

        document.getElementById("invoiceNumber").textContent = data.invoiceNo;
        document.getElementById("confirmedDate").textContent =
            new Date(data.txnDate).toLocaleString("en-IN");
        document.getElementById("confirmedBuyer").textContent = data.buyerName;
        document.getElementById("confirmedCar").textContent =
            `${data.make} ${data.model} (${data.year})`;
        document.getElementById("confirmedPayment").textContent = data.payMode;
        document.getElementById("confirmedAmount").textContent =
            formatCurrency(data.total);

        form.style.display = "none";
        resultBox.style.display = "block";
        showMessage("");

    } catch (error) {
        showMessage(error.message);
        submitButton.disabled = false;
        submitButton.textContent = "Confirm Purchase";
    }
});

loadTransactionDetails();
