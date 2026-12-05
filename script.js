const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }

});
const contactForm = document.getElementById("contactForm");

const emailInput = document.getElementById("email");

const emailError = document.getElementById("emailError");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Please enter your email address.";

    }

    else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";

    }

    else {

        emailError.textContent = "";

        alert("Your email is valid! Form submitted successfully.");

        contactForm.reset();

    }

});
// Back to Top Button

const backToTop = document.getElementById("backToTop");

// Show button when scrolling

window.addEventListener("scroll", function() {

    if (window.scrollY > 200) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

// Scroll smoothly to the top

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});