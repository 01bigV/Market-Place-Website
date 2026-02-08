function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + encodeURIComponent(value) + expires + "; path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        let c = cookies[i].trim();
        if (c.indexOf(nameEQ) === 0) {
            return decodeURIComponent(c.substring(nameEQ.length));
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
}

if (
    getCookie("registered") === "true" &&
    window.location.pathname.includes("registration.html")
) {
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", function () {
    const isRegistered = getCookie("registered");
    const username = getCookie("username");
    const navLinks = document.querySelector(".nav-links");

    if (isRegistered === "true" && navLinks) {
        const regLink = navLinks.querySelector('a[href="registration.html"]');
        if (regLink) {
            regLink.parentElement.remove();
        }

        const welcome = document.createElement("li");
        welcome.textContent = "Welcome, " + username;
        welcome.style.fontWeight = "bold";
        navLinks.appendChild(welcome);
    }
});
const searchInput = document.getElementById("searchInput");
if(searchInput){
    const items = document.querySelectorAll(".item-card");

searchInput.addEventListener("keyup", function() {
    const searchValue = searchInput.value.toLowerCase();

    items.forEach(function(item) {
        const h3 = item.querySelector("h3");
        if (!h3) return;

        const productName = h3.textContent.toLowerCase();
        if (productName.includes(searchValue)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
});
}

const form = document.getElementById("registrationForm");
if(form){
form.addEventListener("submit", function(event){
    event.preventDefault();
    validateForm();
});
function validateForm(){
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const accnum = document.getElementById("accnum").value.trim();
    const terms = document.getElementById("terms").checked;
    const privacy = document.getElementById("privacy").checked;

    const errorMessages = document.querySelectorAll(".error-msg");
    errorMessages.forEach(msg => msg.remove());

    let isValid = true;

    function showError(input, message) {
        const error = document.createElement("div");
        error.className = "error-msg";
        error.style.color = "red";
        error.style.fontSize = "0.9em";
        error.textContent = message;
        input.parentNode.insertBefore(error, input.nextSibling);
        isValid = false;
    }
    if(name === "") {
        showError(document.getElementById("name"), "Please enter your name");
    }
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!emailPattern.test(email)) {
        showError(document.getElementById("email"), "Please enter a valid email");
    }
    if(password.length < 6) {
        showError(document.getElementById("password"), "Password must be at least 6 characters");
    }
    const accPattern = /^[1-9][0-9]{7,11}$/;
    if(!accPattern.test(accnum)) {
        showError(document.getElementById("accnum"), "Enter a valid account number (8–12 digits, no leading zeros)");
    }
    if(!terms) {
        showError(document.getElementById("terms"), "You must agree to the terms");
    }
    if(!privacy) {
        showError(document.getElementById("privacy"), "You must agree to the privacy policy");
    }
    if(isValid) {
        setCookie("registered", "true", 7);
            setCookie("username", name, 7);

            alert("Registration successful!");
            form.submit();
    }
}
}
const purchaseLinks = document.querySelectorAll(".item-card a");

purchaseLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        if (getCookie("registered") !== "true") {
            e.preventDefault();
            alert("Please register to purchase products.");
            window.location.href = "registration.html";
        }
    });
});
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        deleteCookie("registered");
        deleteCookie("username");
        window.location.href = "registration.html";
    });
}