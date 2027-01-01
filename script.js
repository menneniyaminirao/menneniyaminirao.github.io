// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#navMenu");

if (menuButton && navMenu) {
  menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu after choosing a section
  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal sections gently as they enter the screen
const revealItems = document.querySelectorAll(
  ".section-heading, .about-lead, .about-facts, .track-card, .project-card, .timeline-item, .learning-panel, .experience-card"
);

if ("IntersectionObserver" in window) {
  revealItems.forEach(function (item) {
    item.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });
} else {
  // Fallback for browsers without IntersectionObserver
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

// Keep the footer year current
const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
