// Signup
function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;
    let cpass = document.getElementById("cpassword").value;

    if (name === "" || email === "" || pass === "" || cpass === "") {
        alert("All fields required");
        return;
    }

    if (pass !== cpass) {
        alert("Passwords do not match");
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPass", pass);
    alert("Signup successful");
    window.location.href = "login.html";
}

// Login
function login() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    let savedEmail = localStorage.getItem("userEmail");
    let savedPass = localStorage.getItem("userPass");

    if (email === savedEmail && pass === savedPass) {
        alert("Login successful");
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html";
    } else {
        alert("Invalid login details");
    }
}

// Add to Cart
function addToCart(product, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ product, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart");
}

// Load Cart
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let output = "";
    let total = 0;

    cart.forEach(item => {
        output += `<p>${item.product} - ₹${item.price}</p>`;
        total += item.price;
    });

    document.getElementById("cartItems").innerHTML = output;
    document.getElementById("total").innerHTML = "Total: ₹" + total;
}
