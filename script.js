// =========================================================
// Man Mandir Agencies - script.js
// One script for all pages. It is loaded at the bottom of
// <body>, so the HTML above it already exists.
// Each feature first checks that its elements are on the
// current page (not every page has a slider or a form).
// =========================================================


// ---------- 1. Mobile menu toggle (every page) ----------

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰ Menu";
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {
    if (navLinks.classList.contains("open")) {
        closeMenu();
    } else {
        navLinks.classList.add("open");
        menuToggle.textContent = "✕ Close";
        // aria-expanded tells screen readers the menu is now open
        menuToggle.setAttribute("aria-expanded", "true");
    }
});

// The Escape key also closes the menu
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
        closeMenu();
    }
});


// ---------- 2. Picture slider (home page) ----------

const slides = document.querySelectorAll(".slide");
const dotsBox = document.getElementById("slider-dots");
const prevButton = document.getElementById("prev-slide");
const nextButton = document.getElementById("next-slide");
const pauseButton = document.getElementById("pause-slide");
let currentSlide = 0;
let isPlaying = true;

// Show one slide and light up its dot
function showSlide(index) {
    const dots = dotsBox.children;

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        dots[i].classList.remove("active");
        dots[i].setAttribute("aria-current", "false");
    }

    slides[index].classList.add("active");
    dots[index].classList.add("active");
    dots[index].setAttribute("aria-current", "true");
    currentSlide = index;
}

// Go forward one slide; % makes it wrap from the last slide back to 0
function nextSlide() {
    showSlide((currentSlide + 1) % slides.length);
}

// Go back one slide; adding slides.length stops the number going below 0
function previousSlide() {
    showSlide((currentSlide - 1 + slides.length) % slides.length);
}

// When someone uses the buttons, stop the automatic sliding
function stopPlaying() {
    isPlaying = false;
    pauseButton.textContent = "Play";
}

if (slides.length > 0 && dotsBox !== null) {
    // Make one dot button per slide
    for (let i = 0; i < slides.length; i++) {
        const dot = document.createElement("button");
        dot.setAttribute("type", "button");
        dot.setAttribute("aria-label", `Show picture ${i + 1} of ${slides.length}`);
        dot.classList.add("dot");
        dot.addEventListener("click", function () {
            showSlide(i);
            stopPlaying();
        });
        dotsBox.appendChild(dot);
    }

    showSlide(0);

    nextButton.addEventListener("click", function () {
        nextSlide();
        stopPlaying();
    });

    prevButton.addEventListener("click", function () {
        previousSlide();
        stopPlaying();
    });

    // Pause / Play button
    pauseButton.addEventListener("click", function () {
        if (isPlaying) {
            stopPlaying();
        } else {
            isPlaying = true;
            pauseButton.textContent = "Pause";
        }
    });

    // Every 5 seconds, move on only if the slider is playing
    setInterval(function () {
        if (isPlaying) {
            nextSlide();
        }
    }, 5000);
}


// ---------- 3. Product search and filter buttons (products page) ----------

const filterBar = document.getElementById("filter-bar");

if (filterBar !== null) {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");
    const resultCount = document.getElementById("result-count");
    const searchBox = document.getElementById("product-search");
    const noResults = document.getElementById("no-results");
    let currentCategory = "all";

    // Show a card only if it matches BOTH the button and the search words
    const applyFilters = function () {
        const searchText = searchBox.value.trim().toLowerCase();
        let shownCount = 0;

        for (const card of productCards) {
            const matchesCategory = currentCategory === "all" || card.classList.contains(currentCategory);
            const matchesSearch = card.textContent.toLowerCase().indexOf(searchText) !== -1;

            if (matchesCategory && matchesSearch) {
                card.classList.remove("hidden");
                shownCount++;
            } else {
                card.classList.add("hidden");
            }
        }

        // "1 product" but "2 products"
        let word = "products";
        if (shownCount === 1) {
            word = "product";
        }
        resultCount.textContent = `Showing ${shownCount} ${word}`;

        if (shownCount === 0) {
            noResults.classList.add("show");
        } else {
            noResults.classList.remove("show");
        }
    };

    // One listener on the whole bar (event delegation):
    // e.target tells us which button inside it was clicked
    filterBar.addEventListener("click", function (e) {
        const clicked = e.target;

        if (!clicked.classList.contains("filter-btn")) {
            return; // the click was on the gap, not on a button
        }

        currentCategory = clicked.getAttribute("value");

        // Highlight only the clicked button
        for (const button of filterButtons) {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        }
        clicked.classList.add("active");
        clicked.setAttribute("aria-pressed", "true");

        applyFilters();
    });

    // keydown fires before the new letter appears in the box,
    // so setTimeout waits a moment and then reads the box
    searchBox.addEventListener("keydown", function () {
        setTimeout(applyFilters, 0);
    });
}


// ---------- 4. FAQ open and close (contact page) ----------

const faqButtons = document.querySelectorAll(".faq-question");

for (const button of faqButtons) {
    // The answer is the element right after the <h3> that holds the button
    const answer = button.parentElement.nextElementSibling;

    // Answers are open in the HTML (so they still show if JavaScript is off).
    // Here we close them all to start with.
    answer.classList.add("closed");
    button.setAttribute("aria-expanded", "false");
    button.lastElementChild.textContent = "+";

    button.addEventListener("click", function (e) {
        // currentTarget is always the button, even if the + sign was clicked
        const thisButton = e.currentTarget;
        const thisAnswer = thisButton.parentElement.nextElementSibling;
        const sign = thisButton.lastElementChild;

        thisAnswer.classList.toggle("closed");

        if (thisAnswer.classList.contains("closed")) {
            thisButton.setAttribute("aria-expanded", "false");
            sign.textContent = "+";
        } else {
            thisButton.setAttribute("aria-expanded", "true");
            sign.textContent = "−";
        }
    });
}


// ---------- 5. Enquiry form check (contact page) ----------

const contactForm = document.getElementById("contact-form");

// Returns true only if the text is exactly 10 digits
function isTenDigits(text) {
    if (text.length !== 10) {
        return false;
    }
    for (const character of text) {
        if ("0123456789".indexOf(character) === -1) {
            return false;
        }
    }
    return true;
}

// Show or clear the red message under one field
function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorBox = document.getElementById(fieldId + "-error");
    errorBox.textContent = message;

    if (message === "") {
        errorBox.classList.remove("show");
        field.setAttribute("aria-invalid", "false");
    } else {
        errorBox.classList.add("show");
        // aria-invalid tells screen readers this field has a problem
        field.setAttribute("aria-invalid", "true");
    }
}

if (contactForm !== null) {
    const checkButton = document.getElementById("check-btn");
    const sendButton = document.getElementById("send-btn");
    const formMessage = document.getElementById("form-message");

    // Step 1: "Check My Details" looks at every field
    checkButton.addEventListener("click", function () {
        const shopName = document.getElementById("shop-name").value.trim();
        const ownerName = document.getElementById("owner-name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const town = document.getElementById("town").value.trim();
        const email = document.getElementById("email").value.trim();
        let allGood = true;

        if (shopName.length < 2) {
            setError("shop-name", "Please enter your shop name.");
            allGood = false;
        } else {
            setError("shop-name", "");
        }

        if (ownerName.length < 2) {
            setError("owner-name", "Please enter your name.");
            allGood = false;
        } else {
            setError("owner-name", "");
        }

        if (!isTenDigits(phone)) {
            setError("phone", "Mobile number must be exactly 10 digits, numbers only.");
            allGood = false;
        } else {
            setError("phone", "");
        }

        if (town.length < 2) {
            setError("town", "Please enter your town or area.");
            allGood = false;
        } else {
            setError("town", "");
        }

        // Email is optional, but if it is typed it needs an @
        if (email !== "" && email.indexOf("@") === -1) {
            setError("email", "Please check your email address.");
            allGood = false;
        } else {
            setError("email", "");
        }

        formMessage.classList.remove("success", "error");

        if (allGood) {
            formMessage.textContent = `Thanks ${ownerName}! Everything looks good. Tap "Send Enquiry" to send it.`;
            formMessage.classList.add("success");
            checkButton.classList.add("hidden");
            sendButton.classList.remove("hidden");
        } else {
            formMessage.textContent = "Please fix the fields marked in red.";
            formMessage.classList.add("error");
        }
    });

    // If the user types again after checking, ask them to check again.
    // The keydown event bubbles up from any field to the form.
    contactForm.addEventListener("keydown", function () {
        if (checkButton.classList.contains("hidden")) {
            checkButton.classList.remove("hidden");
            sendButton.classList.add("hidden");
            formMessage.classList.remove("success", "error");
        }
    });

    // Step 2: the form is sending
    contactForm.addEventListener("submit", function () {
        sendButton.textContent = "Sending...";
    });
}
