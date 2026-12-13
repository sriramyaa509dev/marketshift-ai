
/* ==========================================================
   MARKETSHIFT — EXPERIENCE ENGINE 3.0
   Cinematic motion • Interactive universe • Game atmosphere
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  "use strict";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finePointer = window.matchMedia(
    "(pointer: fine)"
  ).matches;

  /* ========================================================
     01. CINEMATIC INTRO
  ======================================================== */

  document.body.classList.add("ms-loaded");

  const hero = document.querySelector(".hero");
  const world = document.querySelector(".hero-world");

  if (hero) {
    hero.classList.add("ms-intro");
  }

  /* ========================================================
     02. PARTICLE UNIVERSE
     Lightweight animated particles behind the market core
  ======================================================== */

  if (world && !reducedMotion) {

    const canvas = document.createElement("canvas");

    canvas.setAttribute("aria-hidden", "true");

    Object.assign(canvas.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: "0"
    });

    world.prepend(canvas);

    const ctx = canvas.getContext("2d");

    if (ctx) {

      let width = 0;
      let height = 0;
      let particles = [];
      let animationFrame;

      const particleCount = window.innerWidth < 760 ? 35 : 75;

      function resizeCanvas() {

        const rect = world.getBoundingClientRect();

        const dpr = Math.min(
          window.devicePixelRatio || 1,
          2
        );

        width = rect.width;
        height = rect.height;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = Array.from(
          { length: particleCount },
          () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.6 + .3,
            speed: Math.random() * .35 + .08,
            opacity: Math.random() * .55 + .15,
            phase: Math.random() * Math.PI * 2
          })
        );

      }

      function drawParticles(time) {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {

          particle.y -= particle.speed;

          if (particle.y < -5) {
            particle.y = height + 5;
            particle.x = Math.random() * width;
          }

          const shimmer =
            .5 + Math.sin(time * .001 + particle.phase) * .35;

          ctx.beginPath();

          ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
          );

          ctx.fillStyle =
            `rgba(150,190,255,${particle.opacity * shimmer})`;

          ctx.fill();

        });

        animationFrame = requestAnimationFrame(drawParticles);

      }

      resizeCanvas();
      drawParticles(0);

      window.addEventListener("resize", resizeCanvas);

      document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
          cancelAnimationFrame(animationFrame);
        } else {
          drawParticles(0);
        }

      });

    }

  }


  /* ========================================================
     03. CINEMATIC SCROLL REVEALS
  ======================================================== */

  const revealSelectors = [
    ".section-overline",
    ".experience-heading",
    ".experience-card",
    ".campaign-section > h2",
    ".campaign-level",
    ".boardroom-heading",
    ".investor",
    ".final-section"
  ];

  const revealElements = document.querySelectorAll(
    revealSelectors.join(",")
  );

  if (!reducedMotion && "IntersectionObserver" in window) {

    revealElements.forEach(element => {
      element.classList.add("ms-reveal");
    });

    const revealObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("ms-visible");

            revealObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: .12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  }


  /* ========================================================
     04. STAGGERED ENTRANCES
  ======================================================== */

  [
    ".experience-card",
    ".investor",
    ".campaign-level"
  ].forEach(selector => {

    document.querySelectorAll(selector).forEach(
      (element, index) => {

        element.style.setProperty(
          "--stagger-delay",
          `${index * 110}ms`
        );

      }
    );

  });


  /* ========================================================
     05. INTERACTIVE CARD LIGHTING
  ======================================================== */

  if (finePointer && !reducedMotion) {

    document.querySelectorAll(
      ".experience-card, .investor"
    ).forEach(card => {

      card.addEventListener("pointermove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX =
          ((y / rect.height) - .5) * -5;

        const rotateY =
          ((x / rect.width) - .5) * 5;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

        card.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

      });

      card.addEventListener("pointerleave", () => {

        card.style.transform = "";

      });

    });

  }


  /* ========================================================
     06. MARKET WORLD PARALLAX
  ======================================================== */

  if (world && finePointer && !reducedMotion) {

    let pointerFrame;

    world.addEventListener("pointermove", event => {

      cancelAnimationFrame(pointerFrame);

      pointerFrame = requestAnimationFrame(() => {

        const rect = world.getBoundingClientRect();

        const x =
          (event.clientX - rect.left) / rect.width - .5;

        const y =
          (event.clientY - rect.top) / rect.height - .5;

        world.style.setProperty(
          "--world-x",
          `${x * 13}px`
        );

        world.style.setProperty(
          "--world-y",
          `${y * 13}px`
        );

      });

    });

    world.addEventListener("pointerleave", () => {

      world.style.setProperty("--world-x", "0px");
      world.style.setProperty("--world-y", "0px");

    });

  }


  /* ========================================================
     07. ANIMATED HERO STATISTICS
  ======================================================== */

  const statElements = document.querySelectorAll(
    ".meta-number"
  );

  function animateStat(element) {

    const target = parseInt(
      element.textContent.replace(/\D/g, ""),
      10
    );

    if (!Number.isFinite(target)) return;

    const duration = 1100;
    const start = performance.now();

    function update(now) {

      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const eased =
        1 - Math.pow(1 - progress, 4);

      const value = Math.round(target * eased);

      element.textContent =
        String(value).padStart(2, "0");

      if (progress < 1) {
        requestAnimationFrame(update);
      }

    }

    requestAnimationFrame(update);

  }

  if (!reducedMotion && "IntersectionObserver" in window) {

    const statObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            animateStat(entry.target);

            statObserver.unobserve(entry.target);

          }

        });

      },
      { threshold: .7 }
    );

    statElements.forEach(stat => {
      statObserver.observe(stat);
    });

  }


  /* ========================================================
     08. CAMPAIGN INTERACTION
  ======================================================== */

  const campaignLevels = document.querySelectorAll(
    ".campaign-level"
  );

  campaignLevels.forEach((level, index) => {

    level.setAttribute("tabindex", "0");
    level.setAttribute("role", "button");

    level.setAttribute(
      "aria-label",
      `Select campaign level ${index + 1}`
    );

    function activateLevel() {

      campaignLevels.forEach(other => {

        other.classList.remove("level-active");

        other.setAttribute("aria-pressed", "false");

      });

      level.classList.add("level-active");

      level.setAttribute("aria-pressed", "true");

    }

    level.addEventListener("click", activateLevel);

    level.addEventListener("keydown", event => {

      if (
        event.key === "Enter" ||
        event.key === " "
      ) {

        event.preventDefault();
        activateLevel();

      }

    });

  });


  /* ========================================================
     09. ACTIVE NAVIGATION
  ======================================================== */

  const navigationTargets = [
    ...document.querySelectorAll(
      "#experience, #campaign, #boardroom"
    )
  ];

  if ("IntersectionObserver" in window) {

    const navigationObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          document.querySelectorAll(".topbar a").forEach(link => {
            link.classList.remove("nav-active");
          });

          const activeLink = document.querySelector(
            `.topbar a[href="#${entry.target.id}"]`
          );

          if (activeLink) {
            activeLink.classList.add("nav-active");
          }

        });

      },
      {
        threshold: .35
      }
    );

    navigationTargets.forEach(section => {
      navigationObserver.observe(section);
    });

  }


  /* ========================================================
     10. SCROLL PROGRESS INDICATOR
  ======================================================== */

  const progress = document.createElement("div");

  progress.className = "ms-scroll-progress";

  Object.assign(progress.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "0%",
    height: "2px",
    background: "linear-gradient(90deg,#4c83ff,#e9bd70)",
    zIndex: "200",
    pointerEvents: "none",
    boxShadow: "0 0 12px rgba(233,189,112,.4)"
  });

  document.body.appendChild(progress);

  let scrollFrame;

  window.addEventListener("scroll", () => {

    if (scrollFrame) return;

    scrollFrame = requestAnimationFrame(() => {

      const scrollable =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percentage = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

      progress.style.width =
        `${Math.min(percentage, 100)}%`;

      scrollFrame = null;

    });

  }, { passive: true });


  /* ========================================================
     11. SMOOTH NAVIGATION
  ======================================================== */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const selector = link.getAttribute("href");

      if (!selector || selector === "#") return;

      const target = document.querySelector(selector);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });

    });

  });


  /* ========================================================
     12. BUTTON FEEDBACK
  ======================================================== */

  document.querySelectorAll(".launch-button").forEach(button => {

    button.addEventListener("pointerdown", () => {

      button.classList.add("button-pressed");

    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(
      eventName => {

        button.addEventListener(eventName, () => {

          button.classList.remove("button-pressed");

        });

      }
    );

  });


  /* ========================================================
     13. PERFORMANCE
  ======================================================== */

  document.addEventListener("visibilitychange", () => {

    document.body.classList.toggle(
      "page-hidden",
      document.hidden
    );

  });


  /* ========================================================
     14. FOOTER YEAR
  ======================================================== */

  const footer = document.querySelector(".footer");

  if (footer && !footer.querySelector(".footer-year")) {

    const year = document.createElement("span");

    year.className = "footer-year";

    year.textContent =
      `© ${new Date().getFullYear()}`;

    footer.appendChild(year);

  }


  console.log(
    "%c MARKETSHIFT ",
    "background:#e9bd70;color:#080d1b;font-weight:bold;padding:8px 14px;"
  );

  console.log(
    "%c THE MARKET IS YOUR BATTLEFIELD. ",
    "color:#598cff;font-weight:bold;"
  );

});

// ==========================================
// MARKETSHIFT — NEXORA BUSINESS SIMULATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const priceChoice = document.getElementById("price-choice");
  const marketingChoice = document.getElementById("marketing-choice");
  const executeButton = document.getElementById("execute-decision");

  const cashDisplay = document.getElementById("cash-value");
  const revenueDisplay = document.getElementById("revenue-value");
  const profitDisplay = document.getElementById("profit-value");
  const shareDisplay = document.getElementById("share-value");

  const outcomeTitle = document.getElementById("outcome-title");
  const outcomeDescription = document.getElementById("outcome-description");
  const ordersDisplay = document.getElementById("new-customers");
  const unitDisplay = document.getElementById("unit-economics");
  const roundDisplay = document.getElementById("round-number");

  if (!executeButton || !priceChoice || !marketingChoice) return;

  let cash = 50;
  let round = 1;

  const startingOrders = 2000;
  const unitCost = 450;
  const fixedCosts = 2;
  const marketSize = 25000;

  function formatLakhs(value) {
    return "₹" + value.toFixed(1) + "L";
  }

  executeButton.addEventListener("click", () => {
    const price = Number(priceChoice.value);
    const marketing = Number(marketingChoice.value);

    // Estimate demand using price sensitivity and marketing reach.
    const priceEffect = Math.pow(999 / price, 1.1);
    const marketingEffect = 1 + (marketing - 5) * 0.10;

    const orders = Math.round(
      startingOrders * priceEffect * marketingEffect
    );

    const revenue = (price * orders) / 100000;
    const costOfGoods = (unitCost * orders) / 100000;
    const profit = revenue - costOfGoods - marketing - fixedCosts;

    cash += profit;

    const marketShare = (orders / marketSize) * 100;
    const contribution = price - unitCost;

    // Update the financial dashboard.
    cashDisplay.textContent = formatLakhs(cash);
    revenueDisplay.textContent = formatLakhs(revenue);
    profitDisplay.textContent = formatLakhs(profit);
    shareDisplay.textContent = marketShare.toFixed(1) + "%";

    // Update decision intelligence.
    ordersDisplay.textContent = orders.toLocaleString("en-IN");
    unitDisplay.textContent = "₹" + contribution.toLocaleString("en-IN");
    
    round++;

    roundDisplay.textContent = String(round).padStart(2, "0");

    // Explain the business consequence.
    if (profit >= 5) {
      outcomeTitle.textContent = "A STRONG PROFITABILITY MOVE.";
      outcomeDescription.textContent =
        "Your current strategy generated a healthy operating profit. " +
        "Consider whether this growth can be sustained as competition increases.";
    } else if (profit >= 2) {
      outcomeTitle.textContent = "GROWTH WITH CAUTION.";
      outcomeDescription.textContent =
        "Your business remains profitable, but your pricing and marketing " +
        "choices leave room to improve your operating performance.";
    } else if (profit >= 0) {
      outcomeTitle.textContent = "MARGINS ARE UNDER PRESSURE.";
      outcomeDescription.textContent =
        "Your business is close to breaking even. Review acquisition costs " +
        "and pricing before committing more capital.";
    } else {
      outcomeTitle.textContent = "A LOSS-MAKING BUSINESS CYCLE.";
      outcomeDescription.textContent =
        "Your costs exceeded your revenue this round. You need to rethink " +
        "your strategy before cash reserves come under further pressure.";
    }

    executeButton.textContent = "DECISION EXECUTED ✓";
    executeButton.disabled = true;

    setTimeout(() => {
      executeButton.textContent = "EXECUTE NEXT DECISION →";
      executeButton.disabled = false;
    }, 1200);
  });
});



/* ==========================================
   MARKETSHIFT — NEXORA SIMULATION ENGINE
========================================== */

(() => {
  "use strict";

  const get = (id) => document.getElementById(id);

  const priceChoice = get("price-choice");
  const marketingChoice = get("marketing-choice");
  const executeButton = get("execute-decision");

  const cashDisplay = get("cash-value");
  const revenueDisplay = get("revenue-value");
  const profitDisplay = get("profit-value");
  const shareDisplay = get("share-value");

  const outcomeTitle = get("outcome-title");
  const outcomeDescription = get("outcome-description");
  const ordersDisplay = get("new-customers");
  const unitDisplay = get("unit-economics");
  const roundDisplay = get("round-number");

  if (
    !priceChoice || !marketingChoice || !executeButton ||
    !cashDisplay || !revenueDisplay || !profitDisplay ||
    !shareDisplay || !outcomeTitle || !outcomeDescription ||
    !ordersDisplay || !unitDisplay || !roundDisplay
  ) {
    console.error("MARKETSHIFT: A required game element is missing.");
    return;
  }

  let cash = 50;
  let round = 0;

  const startingOrders = 2000;
  const unitCost = 450;
  const fixedCosts = 2;
  const marketSize = 25000;

  const formatLakhs = (value) => {
    return (value < 0 ? "-₹" : "₹") +
      Math.abs(value).toFixed(2) + "L";
  };

  executeButton.addEventListener("click", () => {
    const price = Number(priceChoice.value);

    // Convert the selected marketing budget from rupees to lakhs.
    const marketingLakhs =
      Number(marketingChoice.value) / 100000;

    if (!Number.isFinite(price) || !Number.isFinite(marketingLakhs)) {
      outcomeTitle.textContent = "INVALID STRATEGY";
      outcomeDescription.textContent =
        "Please select valid pricing and marketing options.";
      return;
    }

    // Illustrative business simulation.
    const priceEffect = Math.pow(999 / price, 1.1);
    const marketingEffect =
      1 + (marketingLakhs - 5) * 0.10;

    const orders = Math.round(
      startingOrders * priceEffect * marketingEffect
    );

    const revenue = (price * orders) / 100000;
    const costOfGoods = (unitCost * orders) / 100000;
    const profit =
      revenue - costOfGoods - marketingLakhs - fixedCosts;

    cash += profit;

    const marketShare = (orders / marketSize) * 100;
    const contribution = price - unitCost;

    // Update the financial dashboard.
    cashDisplay.textContent = formatLakhs(cash);
    revenueDisplay.textContent = formatLakhs(revenue);
    profitDisplay.textContent = formatLakhs(profit);
    shareDisplay.textContent = marketShare.toFixed(1) + "%";

    // Update the decision report.
    ordersDisplay.textContent =
      orders.toLocaleString("en-IN");

    unitDisplay.textContent =
      "₹" + contribution.toLocaleString("en-IN");

    round += 1;
    roundDisplay.textContent =
      String(round).padStart(2, "0");

    if (profit >= 5) {
      outcomeTitle.textContent = "A STRONG PROFITABILITY MOVE.";
      outcomeDescription.textContent =
        "Your strategy generated a strong operating profit. " +
        "Can you sustain this performance as the market changes?";
    } else if (profit >= 2) {
      outcomeTitle.textContent = "GROWTH WITH CAUTION.";
      outcomeDescription.textContent =
        "Your business remains profitable. Review your pricing " +
        "and marketing mix to improve performance.";
    } else if (profit >= 0) {
      outcomeTitle.textContent = "MARGINS ARE UNDER PRESSURE.";
      outcomeDescription.textContent =
        "Your business is close to breaking even. Reconsider " +
        "your acquisition costs and pricing strategy.";
    } else {
      outcomeTitle.textContent = "A LOSS-MAKING BUSINESS CYCLE.";
      outcomeDescription.textContent =
        "Your operating costs exceeded revenue. Rework your " +
        "strategy before committing more capital.";
    }

    executeButton.textContent = "DECISION EXECUTED ✓";

    console.log("MARKETSHIFT simulation:", {
      round,
      price,
      marketingLakhs,
      orders,
      revenue,
      profit,
      cash
    });
  });

  console.log("MARKETSHIFT: Simulation engine connected.");
})();
