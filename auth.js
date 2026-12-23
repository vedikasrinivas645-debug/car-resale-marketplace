const API_URL = "http://localhost:8081/api/users";

function showAuthMessage(form, message, success = false) {
    let output = document.getElementById("authMessage");

    if (!output) {
        output = document.createElement("p");
        output.id = "authMessage";
        form.appendChild(output);
    }

    output.textContent = message;
    output.style.color = success ? "green" : "red";
}

async function registerUser(event) {
    event.preventDefault();

    const form = event.target;
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        showAuthMessage(form, "Password must contain at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showAuthMessage(form, "Passwords do not match.");
        return;
    }

    const user = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        dob: document.getElementById("dob").value,
        city: document.getElementById("city").value.trim(),
        password: password
    };

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.error || "Registration failed.");
        }

        showAuthMessage(form, "Registration successful! Redirecting to login...", true);

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);

    } catch (error) {
        showAuthMessage(form, error.message || "Unable to connect to server.");
    }
}

async function loginUser(event) {
    event.preventDefault();

    const form = event.target;

    const credentials = {
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(credentials)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.error || "Invalid email or password.");
        }

        localStorage.setItem("loggedInUser", JSON.stringify(data));

        showAuthMessage(form, "Login successful! Redirecting...", true);

        setTimeout(() => {
            window.location.href = "../index.html";
        }, 1000);

    } catch (error) {
        showAuthMessage(form, error.message || "Unable to connect to server.");
    }
}
