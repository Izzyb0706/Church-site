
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

// Demo contact form
document.getElementById("contactForm").addEventListener(
  "submit",
  (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const formNote = document.getElementById("formNote");

    formNote.textContent =
      `Thank you, ${name}! This is a demo form. ` +
      "Your message has not been sent.";
  }
);
