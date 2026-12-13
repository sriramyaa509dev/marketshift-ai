
/* =========================================
   MARKETSHIFT — INTERACTION ENGINE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // 1. Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // 2. Reveal sections when they enter the screen
  const revealElements = document.querySelectorAll(
    ".feature-card, .campaign-stage, .investor-card, .section h2"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // 3. Investor card interaction
  const investorCards = document.querySelectorAll(".investor-card");

  investorCards.forEach(card => {
    card.addEventListener("click", () => {
      investorCards.forEach(otherCard => {
        otherCard.classList.remove("selected");
      });

      card.classList.add("selected");
    });

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });
  });

  // 4. Active navigation highlighting
  const sections = document.querySelectorAll(
    "#experience, #campaign, #investors"
  );

  const navLinks = document.querySelectorAll(".nav-links a");

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    threshold: 0.4
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // 5. Dynamic year in footer
  const footerText = document.querySelector("footer p");

  if (footerText) {
    footerText.textContent =
      `© ${new Date().getFullYear()} MARKETSHIFT · TEAM STRATOS`;
  }

  // 6. Dashboard chart entrance animation
  const chart = document.querySelector(".chart-visual svg path:nth-of-type(2)");

  if (chart) {
    const length = chart.getTotalLength();

    chart.style.strokeDasharray = length;
    chart.style.strokeDashoffset = length;

    chart.style.transition = "stroke-dashoffset 2s ease";

    requestAnimationFrame(() => {
      chart.style.strokeDashoffset = "0";
    });
  }

  console.log("MARKETSHIFT initialized successfully.");

});
