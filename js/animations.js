(function () {
  function initializeMotion() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.classList.add("motion-enabled");

    function setEntrance(element, type, delay) {
      if (!element) return;
      element.dataset.entrance = type || "";
      element.style.setProperty("--entrance-delay", delay + "ms");
    }

    if (document.body.classList.contains("welcome-page")) {
      setEntrance(document.querySelector(".welcome-brand > img"), "fade", 80);
      setEntrance(document.querySelector(".welcome-header__contact"), "", 140);
      [
        ".welcome-kicker",
        ".welcome-copy h1",
        ".welcome-copy__tagline",
        ".welcome-copy__description",
        ".welcome-enter"
      ].forEach(function (selector, index) {
        setEntrance(document.querySelector(selector), "", 150 + index * 95);
      });
      setEntrance(document.querySelector(".welcome-photo"), "image", 360);
    } else {
      setEntrance(document.querySelector(".home-hero__content"), "", 90);
      setEntrance(document.querySelector(".home-hero__media"), "image", 220);
    }

    let revealObserver = null;
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
          if (entry.target.classList.contains("product-card")) {
            window.setTimeout(function () {
              entry.target.style.removeProperty("--reveal-delay");
            }, 650);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    }

    function observe(element, delay) {
      if (element.hasAttribute("data-reveal")) return;
      element.setAttribute("data-reveal", "");
      if (delay) element.style.setProperty("--reveal-delay", delay + "ms");
      if (!revealObserver) {
        element.classList.add("is-visible");
        return;
      }
      revealObserver.observe(element);
    }

    document.querySelectorAll([
      ".welcome-services",
      ".welcome-bottom",
      ".long-home-section",
      ".welcome-footer",
      ".page-banner",
      ".trust-strip",
      ".home-page .section",
      ".home-page .intro-section",
      ".about-intro",
      ".values-grid",
      ".why-section",
      ".location-section",
      ".contact-layout",
      ".product-detail",
      ".chat-card",
      ".site-footer"
    ].join(",")).forEach(function (element) {
      observe(element);
    });

    function observeProductCards(container) {
      container.querySelectorAll(".product-card:not([data-reveal])").forEach(function (card, index) {
        observe(card, Math.min(index, 4) * 55);
      });
    }

    document.querySelectorAll(".product-grid").forEach(function (grid) {
      observeProductCards(grid);
      if ("MutationObserver" in window && revealObserver) {
        const mutationObserver = new MutationObserver(function () {
          observeProductCards(grid);
        });
        mutationObserver.observe(grid, { childList: true });
      }
    });
  }

  if (document.readyState === "loading" || document.readyState === "interactive") {
    document.addEventListener("DOMContentLoaded", initializeMotion, { once: true });
  } else {
    initializeMotion();
  }
})();
