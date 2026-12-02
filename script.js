
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

// Toggle the mobile navigation menu
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Close the menu after clicking a navigation link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Automatically update the copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Contact form
document.getElementById("contactForm").addEventListener(
  "submit",
  (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formNote = document.getElementById("formNote");

    if (!name || !email || !message) {
      formNote.textContent = "Please fill out all fields.";
      return;
    }

    document.getElementById("contactForm").reset();
  }
);
