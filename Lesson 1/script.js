const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function setActiveLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${sectionId}`,
        );
      });
    }
  });
}

function animateProgressBars() {
  const progressBars = document.querySelectorAll(".progress-fill");

  progressBars.forEach((bar) => {
    const value = bar.dataset.value;
    bar.style.width = value;
  });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", () => {
  animateProgressBars();
  setActiveLink();
});

const contactForm = document.getElementById("contact-form");
const contactMessage = document.getElementById("contact-message");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactMessage.textContent =
      "Thanks! Your message is sent and I will reply soon.";
    contactMessage.classList.add("visible");
    contactForm.reset();
    setTimeout(() => {
      contactMessage.classList.remove("visible");
    }, 4500);
  });
}
