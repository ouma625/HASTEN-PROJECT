const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Prevent customers from selecting a date in the past.
const dateInput = document.getElementById("delivery-date");
if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  dateInput.min = localToday;
}

// Update copyright year automatically.
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Demo booking behaviour: opens the visitor's email app with a prepared request.
// Replace the email address below with Hasten's official business email before launch.
const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);
    const details = [
      "HASTEN DELIVERY REQUEST",
      "",
      `Sender: ${data.get("sender")}`,
      `Sender phone: ${data.get("senderPhone")}`,
      `Pickup location: ${data.get("pickup")}`,
      `Recipient: ${data.get("recipient")}`,
      `Recipient phone: ${data.get("recipientPhone")}`,
      `Delivery location: ${data.get("destination")}`,
      `Parcel description: ${data.get("parcel")}`,
      `Preferred delivery date: ${data.get("date")}`,
      "",
      "Please contact me to confirm availability and pricing."
    ].join("\n");

    const businessEmail = "REPLACE-WITH-HASTEN-EMAIL@example.com";
    const subject = encodeURIComponent("New Hasten delivery request");
    const body = encodeURIComponent(details);

    if (businessEmail.includes("REPLACE-WITH")) {
      formStatus.textContent = "The form is ready, but Hasten's official email address must be added in script.js before requests can be sent.";
      return;
    }

    formStatus.textContent = "Opening your email application with your delivery request…";
    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  });
}


async function loadComponent(elementId, filePath) {
    const element = document.getElementById(elementId);

    if (!element) return;

    try {
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error(`Unable to load ${filePath}`);
        }

        element.innerHTML = await response.text();

    } catch (error) {
        console.error(error);
    }
}


async function initializeLayout() {

    // Load navbar
    await loadComponent("navbar", "components/navbar.html");

    // Load footer
    await loadComponent("footer", "components/footer.html");

    // MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const primaryNav = document.querySelector(".primary-nav");

    if (menuToggle && primaryNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = primaryNav.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu after clicking a link
        primaryNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                primaryNav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");

            });

        });

    }

    // AUTOMATIC COPYRIGHT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

}


// Start layout
document.addEventListener("DOMContentLoaded", initializeLayout);
