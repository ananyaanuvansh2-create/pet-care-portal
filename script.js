
// ===============================
// PETCARE APPOINTMENT BOOKING
// ===============================

// Select HTML elements
let form = document.getElementById("appointmentForm");
let message = document.getElementById("bookingMessage");

// Handle form submission
   if (form && message) {
    form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form values
    let owner = document.getElementById("ownerName").value.trim();
    let pet = document.getElementById("petName").value.trim();
    let petType = document.getElementById("petType").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("appointmentDate").value;

    // Check empty fields
    if (owner === "" || pet === "" || petType === "" ||
        service === "" || date === "") {

        message.innerHTML = "Please fill in all the fields.";
        return;
    }

    // Check appointment date
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let selectedDate = new Date(date + "T00:00:00");

    if (selectedDate < today) {
        message.innerHTML = "Please select today or a future date.";
        return;
    }

    // Display booking confirmation
    message.innerHTML =
        "<h3>Appointment Booked Successfully!</h3>" +
        "<p>Owner Name: " + owner + "</p>" +
        "<p>Pet Name: " + pet + "</p>" +
        "<p>Pet Type: " + petType + "</p>" +
        "<p>Service: " + service + "</p>" +
        "<p>Appointment Date: " + date + "</p>";

    // Clear the form
        form.reset();

    });
}
