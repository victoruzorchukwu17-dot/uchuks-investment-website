(function () {
  const preloader = document.querySelector(".site-preloader");
  const navigationKey = "uchuks-preloader-navigation";
  const minimumDuration = 400;
  const maximumDuration = 3000;
  const startedAt = performance.now();
  let dismissed = false;

  function dismiss() {
    if (dismissed || !preloader) return;
    dismissed = true;
    preloader.classList.add("is-hidden");
    preloader.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("preloader-active");
  }

  function dismissAfterMinimum() {
    const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt));
    window.setTimeout(dismiss, remaining);
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === window.location.pathname &&
        destination.search === window.location.search &&
        destination.hash) return;

    try {
      sessionStorage.setItem(navigationKey, JSON.stringify({
        path: destination.pathname,
        time: Date.now()
      }));
    } catch (error) {
      // Navigation remains native when session storage is unavailable.
    }
  });

  if (preloader && document.documentElement.classList.contains("preloader-active")) {
    if (document.readyState === "complete") {
      dismissAfterMinimum();
    } else {
      window.addEventListener("load", dismissAfterMinimum, { once: true });
    }
    window.setTimeout(dismiss, maximumDuration);
  }
})();
