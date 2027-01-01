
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

    // Mobile navigation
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

        primaryNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                primaryNav.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            });
        });
    }

    // Automatic copyright year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

document.addEventListener("DOMContentLoaded", initializeLayout);
