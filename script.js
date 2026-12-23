
// ==========================================
// CAR RESALE MARKETPLACE
// COMPLETE JAVASCRIPT
// ==========================================


// ==========================================
// 1. HOME PAGE - SEARCH CARS
// ==========================================

function searchCars() {

    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase().trim();

    const carCards = document.querySelectorAll("#cars .car-card");

    carCards.forEach(function(card) {

        const heading = card.querySelector("h3");

        if (!heading) return;

        const carName = heading.textContent.toLowerCase();

        card.style.display =
            carName.includes(searchText) ? "" : "none";

    });

}

const homeSearchInput = document.getElementById("searchInput");

const homeSearchButton = document.querySelector(
    ".hero .search-box button"
);

if (homeSearchButton) {
    homeSearchButton.addEventListener("click", searchCars);
}

if (homeSearchInput) {

    homeSearchInput.addEventListener("input", searchCars);

    homeSearchInput.addEventListener("keyup", function(event) {

        if (event.key === "Enter") {
            searchCars();
        }

    });

}


// ==========================================
// 2. BUY CARS PAGE - ADVANCED SEARCH FILTER
// ==========================================

function filterCars() {

    const input = document.getElementById("carSearch");
    const brandFilter = document.getElementById("brandFilter");
    const priceFilter = document.getElementById("priceFilter");
    const yearFilter = document.getElementById("yearFilter");

    if (!input || !brandFilter || !priceFilter || !yearFilter) {
        return;
    }

    const searchText = input.value.toLowerCase().trim();
    const selectedBrand = brandFilter.value;
    const selectedPrice = priceFilter.value;
    const selectedYear = yearFilter.value;

    const cars = document.querySelectorAll(
        "#carContainer .car-card"
    );

    cars.forEach(function(car) {

        const heading = car.querySelector("h3");

        if (!heading) return;

        const carName = heading.textContent.toLowerCase();

        const brand = car.dataset.brand || "";
        const price = Number(car.dataset.price);
        const year = car.dataset.year || "";

        const matchesSearch = carName.includes(searchText);

        const matchesBrand =
            selectedBrand === "" ||
            brand.toLowerCase() === selectedBrand.toLowerCase();

        const matchesYear =
            selectedYear === "" ||
            year === selectedYear;

        let matchesPrice = true;

        if (selectedPrice === "under10") {
            matchesPrice = price < 1000000;
        }
        else if (selectedPrice === "10to20") {
            matchesPrice = price >= 1000000 && price <= 2000000;
        }
        else if (selectedPrice === "20to50") {
            matchesPrice = price > 2000000 && price <= 5000000;
        }
        else if (selectedPrice === "above50") {
            matchesPrice = price > 5000000;
        }

        car.style.display =
            matchesSearch &&
            matchesBrand &&
            matchesPrice &&
            matchesYear ? "" : "none";

    });

}


// Search when typing or pressing Enter

const buySearchInput = document.getElementById("carSearch");

if (buySearchInput) {

    buySearchInput.addEventListener("input", filterCars);

    buySearchInput.addEventListener("keyup", function(event) {

        if (event.key === "Enter") {
            filterCars();
        }

    });

}


// Apply filters when dropdowns change

["brandFilter", "priceFilter", "yearFilter"].forEach(function(id) {

    const filter = document.getElementById(id);

    if (filter) {
        filter.addEventListener("change", filterCars);
    }

});


// ==========================================
// 3. RESET CAR FILTERS
// ==========================================

function resetCarFilters() {

    const input = document.getElementById("carSearch");
    const brand = document.getElementById("brandFilter");
    const price = document.getElementById("priceFilter");
    const year = document.getElementById("yearFilter");

    if (!input || !brand || !price || !year) {
        return;
    }

    input.value = "";
    brand.value = "";
    price.value = "";
    year.value = "";

    filterCars();

}


// ==========================================
// 4. LOGIN FUNCTION
// ==========================================

function loginUser(event) {

    event.preventDefault();

    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    if (!emailInput || !passwordInput) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (email === "" || password === "") {

        alert("Please enter email and password.");
        return;

    }

    alert("Login successful!");

    window.location.href = "../index.html";

}


// ==========================================
// 5. SHOW / HIDE PASSWORD
// ==========================================

function togglePassword() {

    const password = document.getElementById("password");
    const checkbox = document.getElementById("showPassword");

    if (!password || !checkbox) return;

    password.type = checkbox.checked ? "text" : "password";

}


// ==========================================
// 6. REGISTRATION FUNCTION
// ==========================================

function registerUser(event) {

    event.preventDefault();

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("confirmPassword");

    if (!nameInput || !phoneInput || !passwordInput || !confirmInput) {
        return;
    }

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    if (name === "" || phone === "" || password === "") {

        alert("Please fill in all required fields.");
        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        return;

    }

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");
        return;

    }

    if (password !== confirmPassword) {

        alert("Passwords do not match!");
        return;

    }

    alert("Registration successful! Welcome " + name);

    window.location.href = "login.html";

}


// ==========================================
// 7. SELL CAR FUNCTION
// ==========================================


async function sellCar(event) {
    event.preventDefault();

    const form = event.target;
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");

    if (!loggedInUser || !loggedInUser.userId) {
        alert("Please log in before selling your car.");
        window.location.href = "login.html";
        return;
    }

    const imageInput = document.getElementById("carImage");
    const carImage = imageInput.files[0];

    if (!carImage || !carImage.type.startsWith("image/")) {
        alert("Please upload a valid car image.");
        return;
    }

    const formData = new FormData();

    formData.append("sellerId", loggedInUser.userId);
    formData.append("brand", document.getElementById("brand").value.trim());
    formData.append("model", document.getElementById("model").value.trim());
    formData.append("year", document.getElementById("year").value);
    formData.append("fuel", document.getElementById("fuel").value);
    formData.append("mileage", document.getElementById("mileage").value);
    formData.append("colour", document.getElementById("colour").value.trim());
    formData.append("price", document.getElementById("price").value);
    formData.append("location", document.getElementById("location").value.trim());
    formData.append("description", document.getElementById("description").value.trim());
    formData.append("carImage", carImage);

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Submitting...";

    try {
        const response = await fetch("http://localhost:8081/api/listings", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(typeof result === "string" ? result : JSON.stringify(result));
        }

        alert("Car listing saved successfully in MySQL!");
        form.reset();

    } catch (error) {
        alert("Error: " + error.message);
    } finally {
        button.disabled = false;
        button.textContent = "Submit Listing";
    }
}


// ==========================================
// 8. TRANSACTION ORDER SUMMARY
// ==========================================

function updateOrderSummary() {

    const priceInput = document.getElementById("carPrice");

    const summaryPrice = document.getElementById("summaryPrice");
    const summaryTax = document.getElementById("summaryTax");
    const summaryTotal = document.getElementById("summaryTotal");

    if (!priceInput || !summaryPrice || !summaryTax || !summaryTotal) {
        return;
    }

    const price = Number(priceInput.value) || 0;

    const tax = price * 0.05;

    const total = price + tax;

    summaryPrice.textContent =
        "₹" + price.toLocaleString("en-IN");

    summaryTax.textContent =
        "₹" + tax.toLocaleString("en-IN");

    summaryTotal.textContent =
        "₹" + total.toLocaleString("en-IN");

}


// Update order summary when price changes

const carPriceInput = document.getElementById("carPrice");

if (carPriceInput) {

    carPriceInput.addEventListener("input", updateOrderSummary);

    updateOrderSummary();

}


// ==========================================
// 9. TRANSACTION FUNCTION
// ==========================================

function completeTransaction(event) {

    event.preventDefault();

    const nameInput = document.getElementById("buyerName");
    const emailInput = document.getElementById("buyerEmail");
    const phoneInput = document.getElementById("buyerPhone");
    const addressInput = document.getElementById("buyerAddress");
    const carInput = document.getElementById("transactionCar");
    const priceInput = document.getElementById("carPrice");
    const paymentInput = document.getElementById("paymentMethod");

    const result = document.getElementById("transactionResult");

    if (
        !nameInput || !emailInput || !phoneInput ||
        !addressInput || !carInput || !priceInput ||
        !paymentInput || !result
    ) {
        alert("Some transaction form fields are missing.");
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const car = carInput.value.trim();
    const price = Number(priceInput.value);
    const payment = paymentInput.value;

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        return;

    }

    if (!Number.isFinite(price) || price <= 0) {

        alert("Please enter a valid car price.");
        return;

    }

    if (!name || !email || !address || !car || !payment) {

        alert("Please fill in all transaction details.");
        return;

    }

    // Calculate tax and transaction amount

    const tax = price * 0.05;

    const total = price + tax;

    // Generate demo invoice number

    const invoice = "DEMO-" + Date.now();

    // Generate transaction date

    const transactionDate = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    // Display invoice number

    document.getElementById("invoiceNumber").textContent = invoice;

    // Display transaction date

    document.getElementById("confirmedDate").textContent = transactionDate;

    document.getElementById("transactionDate").textContent = transactionDate;

    // Display buyer and car information

    document.getElementById("confirmedBuyer").textContent = name;

    document.getElementById("confirmedCar").textContent = car;

    document.getElementById("confirmedPayment").textContent = payment;

    // Display transaction amount

    document.getElementById("confirmedAmount").textContent =
        "₹" + total.toLocaleString("en-IN");

    // Display confirmation section

    result.style.display = "block";

    alert("Transaction submitted successfully!");

}


// ==========================================
// 10. CUSTOMER REVIEW FUNCTION
// ==========================================

function submitReview(event) {

    event.preventDefault();

    const nameInput = document.getElementById("reviewName");
    const ratingInput = document.getElementById("reviewRating");
    const commentInput = document.getElementById("reviewComment");

    const reviewContainer = document.getElementById("reviewContainer");

    if (!reviewContainer || !nameInput || !ratingInput || !commentInput) {

        alert("Review form or review section not found.");
        return;

    }

    const name = nameInput.value.trim();
    const rating = Number(ratingInput.value);
    const comment = commentInput.value.trim();

    if (name === "" || comment === "") {

        alert("Please enter your name and review.");
        return;

    }

    if (rating < 1 || rating > 5 || !Number.isInteger(rating)) {

        alert("Please select a valid rating.");
        return;

    }

    // Generate current review date

    const today = new Date();

    const reviewDate = today.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    // Generate star rating

    const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

    // Create review card

    const reviewCard = document.createElement("div");

    reviewCard.className = "review-card";

    const heading = document.createElement("h3");
    heading.textContent = name;

    const ratingText = document.createElement("p");
    ratingText.textContent = stars;

    const commentText = document.createElement("p");
    commentText.textContent = comment;

    const dateText = document.createElement("p");
    dateText.textContent = "Review Date: " + reviewDate;

    reviewCard.appendChild(heading);
    reviewCard.appendChild(ratingText);
    reviewCard.appendChild(commentText);
    reviewCard.appendChild(dateText);

    reviewContainer.appendChild(reviewCard);

    alert("Thank you! Your review has been submitted.");

    event.target.reset();

}


// ==========================================
// 11. CONTACT FORM FUNCTION
// ==========================================

function submitContact(event) {

    event.preventDefault();

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const phoneInput = document.getElementById("contactPhone");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");

    if (
        !nameInput || !emailInput || !phoneInput ||
        !subjectInput || !messageInput
    ) {
        alert("Some contact form fields are missing.");
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const subject = subjectInput.value;
    const message = messageInput.value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        return;

    }

    alert(
        "Thank you, " + name + "!\n\n" +
        "Your enquiry has been submitted.\n" +
        "Email: " + email +
        "\nPhone: " + phone +
        "\nSubject: " + subject +
        "\nMessage: " + message
    );

    event.target.reset();

}


// ==========================================
// END OF CAR RESALE MARKETPLACE JAVASCRIPT
// ==========================================

// ==========================================
// 8. LOAD CARS FROM MYSQL DATABASE
// ==========================================

async function loadDatabaseCars() {
    const container = document.getElementById("carContainer");
    if (!container) return;

    container.innerHTML = "<p>Loading available cars...</p>";

    try {
        const response = await fetch("http://localhost:8081/api/listings");

        if (!response.ok) {
            throw new Error("Unable to load cars from database.");
        }

        const cars = await response.json();
        container.innerHTML = "";

        if (cars.length === 0) {
            container.innerHTML = "<p>No cars available currently.</p>";
            return;
        }

        const brandFilter = document.getElementById("brandFilter");

        cars.forEach(function(car) {
            const card = document.createElement("div");
            card.className = "car-card";

            card.dataset.brand = car.make;
            card.dataset.price = car.price;
            card.dataset.year = car.year;

            if (brandFilter && !Array.from(brandFilter.options).some(
                option => option.value.toLowerCase() === car.make.toLowerCase()
            )) {
                const option = document.createElement("option");
                option.value = car.make;
                option.textContent = car.make;
                brandFilter.appendChild(option);
            }

            if (car.imageUrl) {
                const img = document.createElement("img");
                img.src = car.imageUrl.startsWith("http")
                    ? car.imageUrl
                    : "http://localhost:8081" + car.imageUrl;
                img.alt = car.make + " " + car.model;
                card.appendChild(img);
            }

            const title = document.createElement("h3");
            title.textContent = car.make + " " + car.model;
            card.appendChild(title);

            const details = [
                "Year: " + car.year,
                "Mileage: " + Number(car.mileage).toLocaleString("en-IN") + " km",
                "Fuel: " + car.fuelType,
                "Location: " + car.location,
                "Colour: " + car.color
            ];

            details.forEach(function(detail) {
                const p = document.createElement("p");
                p.textContent = detail;
                card.appendChild(p);
            });

            const price = document.createElement("h3");
            price.className = "price";
            price.textContent = "₹" + Number(car.price).toLocaleString("en-IN");
            card.appendChild(price);

            const link = document.createElement("a");
            link.href = "car-details.html?id=" + car.listingId;
            link.className = "details-btn";
            link.textContent = "View Details";
            card.appendChild(link);

            container.appendChild(card);
        });

        filterCars();

    } catch (error) {
        container.innerHTML =
            "<p>Unable to load cars. Please check that the backend is running.</p>";
        console.error(error);
    }
}

if (document.getElementById("carContainer")) {
    loadDatabaseCars();
}

