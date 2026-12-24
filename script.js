// Update the mobile navigation and small page details.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Add the current year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// The project detail links are placeholders until you add real repository URLs.
document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this placeholder with your GitHub repository or project write-up link.");
    }
  });
});

// Draw the LED matrix dots as decorative project artwork.
const ledMatrix = document.querySelector(".led-matrix");
if (ledMatrix) {
  const litDots = new Set([2, 3, 4, 8, 10, 12, 14, 15, 16, 17, 18, 20, 22, 24, 26, 28, 30, 31, 32, 33, 34, 38, 40, 42, 44, 45, 46, 47]);
  for (let i = 0; i < 49; i++) {
    const dot = document.createElement("span");
    if (!litDots.has(i)) dot.style.opacity = ".12";
    ledMatrix.appendChild(dot);
  }
}
