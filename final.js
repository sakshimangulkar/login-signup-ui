// Function to show login form
function showLogin() {
    document.getElementById("signupBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

// Function to show signup form
function showSignup() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("signupBox").classList.remove("hidden");
}

// Login form validation
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let error = document.getElementById("loginError");

    // clear old error
    error.textContent = "";

    // check email
    if (email === "") {
        error.textContent = "Please enter email.";
        return;
    }

    // check password
    if (password.length < 6) {
        error.textContent = "Password should be at least 6 characters.";
        return;
    }

    // success
    alert("Login successful!");
});

// Signup form validation
document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value.trim();
    let error = document.getElementById("signupError");

    // clear old error
    error.textContent = "";

    // check name
    if (name === "") {
        error.textContent = "Please enter your name.";
        return;
    }

    // check email
    if (email === "") {
        error.textContent = "Please enter email.";
        return;
    }

    // check password
    if (password.length < 6) {
        error.textContent = "Password must be at least 6 characters.";
        return;
    }

    // success
    alert("Signup successful!");
});
