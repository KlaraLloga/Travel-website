// =========================
// MOBILE MENU TOGGLE
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// =========================
// CLOSE MENU AFTER CLICK
// =========================

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// =========================
// SCROLL ANIMATIONS
// =========================

const animatedElements = document.querySelectorAll(".animate");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

animatedElements.forEach((element) => observer.observe(element));

// =========================
// CONTACT FORM VALIDATION
// =========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!fullName || !email || !phone || !message) {
      formMessage.textContent = "Please fill in all fields.";
      formMessage.style.color = "#c0392b";
      return;
    }

    if (!validateEmail(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "#c0392b";
      return;
    }

    formMessage.textContent = "Thank you! Your message has been sent successfully.";
    formMessage.style.color = "#0b8f77";

    contactForm.reset();
  });
}

// Email validation function
function validateEmail(email) {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
  return emailPattern.test(email);
}