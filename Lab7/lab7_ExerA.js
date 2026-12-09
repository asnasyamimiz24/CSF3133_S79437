// Automatic Slideshow
let slideIndex = 0;

function showSlides() {

    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


// Volunteer Registration Progress Bar
let progress = 0;

const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const registrationMessage = document.getElementById("registration-message");

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");


// Update Progress Bar
function updateProgress() {

    progressBar.style.width = progress + "%";

    progressText.textContent = progress + "%";

    if (progress >= 100) {

        registrationMessage.textContent = "Registration full!";

        joinButton.disabled = true;

    } else {

        registrationMessage.textContent = "";

        joinButton.disabled = false;
    }
}


// Join as Volunteer Button
joinButton.addEventListener("click", function () {

    if (progress < 100) {

        progress = Math.min(progress + 10, 100);

        updateProgress();
    }

});


// Reset Button
resetButton.addEventListener("click", function () {

    progress = 0;

    updateProgress();

});


// FAQ Collapsible Section
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const panel = button.nextElementSibling;

        // Open or close the selected FAQ answer
        const isOpen = panel.classList.toggle("open");

        button.setAttribute("aria-expanded", String(isOpen));

    });

});