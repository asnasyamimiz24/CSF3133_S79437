// Get the membership form and its fields
const form = document.getElementById("membership-form");

const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const activityField = document.getElementById("activity");

// Get progress bar elements
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const progressMessage = document.getElementById("progress-message");

// Store all form fields in an array
const fields = [
    nameField,
    emailField,
    phoneField,
    activityField
];

// Function to update the progress bar
function updateProgress() {

    let completedFields = 0;

    // Count the fields that have been filled in
    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Calculate progress percentage
    let progress = completedFields * 25;

    // Update progress bar width and percentage text
    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";

    // Display message when all fields are completed
    if (progress === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

// Update progress whenever a field changes
fields.forEach(function(field) {

    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);

});

// Handle form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for joining KampusFit Club!");

    // Clear all form fields after submission
    form.reset();

    // Reset the progress bar
    updateProgress();

});