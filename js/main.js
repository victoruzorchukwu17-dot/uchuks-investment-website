document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  const currentPage = window.location.pathname.split("/").pop() || "home.html";
  const navItems = [
    { href: "home.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "contact.html", label: "Contact" }
  ];
  const footerLinks = [
    navItems[0],
    navItems[1],
    { href: "products.html", label: "Products" },
    navItems[2]
  ];
  const productCategories = [
    "Antibiotics",
    "Antimalarials",
    "Pain Relief",
    "Fever and Flu",
    "Vitamins",
    "Blood Tonics",
    "Digestive Health",
    "Skin Care",
    "Injection",
    "Other Products"
  ];
  const icons = {
    shield: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>',
    truck: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 17h4V5H2v12h3"/><path d="M14 9h4l4 4v4h-3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/><path d="M14 17h-4"/></svg>',
    headset: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><path d="M5 14h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Zm14 0h-1a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Z"/><path d="M17 21c-1 1-2 1-4 1"/></svg>',
    phone: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z"/></svg>',
    search: '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    menu: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    chevron: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'
  };

  if (header) {
    header.innerHTML = `
      <div class="top-strip">
        <div class="top-strip__inner page-width">
          <span class="top-strip__item">${icons.shield}<strong>Product information confirmed on inquiry</strong></span>
          <span class="top-strip__item">${icons.truck}<strong>Wholesale inquiries welcome</strong></span>
          <span class="top-strip__item">${icons.headset}<strong>Professional business support</strong></span>
          <span class="top-strip__item">${icons.phone}<strong>08036743261</strong></span>
        </div>
      </div>
      <header class="site-header">
        <div class="header-inner page-width">
          <a class="brand" href="home.html" aria-label="U-Chuks Investment LTD home">
            <img src="assets/icons/favicon-32.png" alt="">
            <span class="brand-copy"><strong>U-Chuks</strong><small>Investment LTD</small></span>
          </a>
          <nav class="primary-navigation" id="primary-navigation" aria-label="Main navigation">
            ${navItems.slice(0, 2).map(function (item) {
              const active = currentPage === item.href;
              return `<a href="${item.href}"${active ? ' aria-current="page"' : ""}>${item.label}</a>`;
            }).join("")}
            <div class="nav-dropdown">
              <a class="nav-dropdown__trigger" href="products.html"${currentPage === "products.html" || currentPage === "product-detail.html" ? ' aria-current="page"' : ""}>Products ${icons.chevron}</a>
              <div class="nav-dropdown__menu">
                <a href="products.html">All Products</a>
                ${productCategories.map(function (category) {
                  return `<a href="products.html?category=${encodeURIComponent(category)}">${category}</a>`;
                }).join("")}
              </div>
            </div>
            ${navItems.slice(2).map(function (item) {
              return `<a href="${item.href}"${currentPage === item.href ? ' aria-current="page"' : ""}>${item.label}</a>`;
            }).join("")}
          </nav>
          <form class="header-search" id="header-search" role="search">
            <label class="sr-only" for="header-search-input">Search products</label>
            <input id="header-search-input" type="search" placeholder="Search for a drug..." autocomplete="off">
            <button type="submit" aria-label="Search products">${icons.search}</button>
          </form>
          <a class="header-whatsapp" href="chat.html" data-whatsapp-link aria-label="Chat with us on WhatsApp"><img src="assets/icons/whatsapp.svg" alt=""></a>
          <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="primary-navigation">${icons.menu}</button>
        </div>
      </header>`;

    const menuToggle = header.querySelector(".menu-toggle");
    const navigation = header.querySelector(".primary-navigation");
    if (currentPage !== "index.html") {
      const headerInner = header.querySelector(".header-inner");
      const brand = header.querySelector(".brand");
      const mobileDrawerHeader = document.createElement("div");
      mobileDrawerHeader.className = "mobile-drawer__header";
      const closeButton = document.createElement("button");
      closeButton.className = "mobile-drawer__close";
      closeButton.type = "button";
      closeButton.setAttribute("aria-label", "Close navigation menu");
      closeButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';
      mobileDrawerHeader.appendChild(closeButton);
      navigation.prepend(mobileDrawerHeader);

      const menuOverlay = document.createElement("button");
      menuOverlay.className = "mobile-menu-overlay";
      menuOverlay.type = "button";
      menuOverlay.setAttribute("aria-label", "Close navigation menu");
      menuOverlay.setAttribute("aria-hidden", "true");
      menuOverlay.disabled = true;
      document.body.appendChild(menuOverlay);

      const mobileMenuQuery = window.matchMedia("(max-width: 680px)");
      let savedScrollY = 0;
      const originalBodyStyles = {};

      function restoreBrand() {
        if (brand.parentElement === mobileDrawerHeader) {
          headerInner.insertBefore(brand, navigation);
        }
      }

      function closeMobileMenu(restoreFocus) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        navigation.classList.remove("is-open");
        menuOverlay.classList.remove("is-visible");
        menuOverlay.setAttribute("aria-hidden", "true");
        menuOverlay.disabled = true;
        document.documentElement.style.overflow = originalBodyStyles.documentOverflow;
        document.body.style.overflow = originalBodyStyles.bodyOverflow;
        document.body.style.position = originalBodyStyles.bodyPosition;
        document.body.style.top = originalBodyStyles.bodyTop;
        document.body.style.width = originalBodyStyles.bodyWidth;
        window.scrollTo(0, savedScrollY);
        window.setTimeout(function () {
          if (!navigation.classList.contains("is-open")) restoreBrand();
        }, 300);
        if (restoreFocus) menuToggle.focus();
      }

      function openMobileMenu() {
        if (brand.parentElement !== mobileDrawerHeader) {
          mobileDrawerHeader.prepend(brand);
        }
        savedScrollY = window.scrollY;
        originalBodyStyles.documentOverflow = document.documentElement.style.overflow;
        originalBodyStyles.bodyOverflow = document.body.style.overflow;
        originalBodyStyles.bodyPosition = document.body.style.position;
        originalBodyStyles.bodyTop = document.body.style.top;
        originalBodyStyles.bodyWidth = document.body.style.width;
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        document.body.style.position = "fixed";
        document.body.style.top = "-" + savedScrollY + "px";
        document.body.style.width = "100%";
        menuOverlay.disabled = false;
        menuOverlay.setAttribute("aria-hidden", "false");
        menuOverlay.classList.add("is-visible");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
        navigation.classList.add("is-open");
        closeButton.focus();
      }

      menuToggle.addEventListener("click", function () {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        if (mobileMenuQuery.matches) {
          if (expanded) closeMobileMenu(true);
          else openMobileMenu();
          return;
        }
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
        navigation.classList.toggle("is-open", !expanded);
      });

      closeButton.addEventListener("click", function () {
        closeMobileMenu(true);
      });
      menuOverlay.addEventListener("click", function () {
        closeMobileMenu(true);
      });

      navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          if (mobileMenuQuery.matches) {
            closeMobileMenu(false);
            return;
          }
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Open navigation menu");
          navigation.classList.remove("is-open");
        });
      });

      window.addEventListener("resize", function () {
        if (!mobileMenuQuery.matches && navigation.classList.contains("is-open")) {
          closeMobileMenu(false);
          restoreBrand();
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navigation.classList.contains("is-open")) {
          if (mobileMenuQuery.matches) {
            closeMobileMenu(true);
            return;
          }
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Open navigation menu");
          navigation.classList.remove("is-open");
          menuToggle.focus();
        }
      });
    } else {
      menuToggle.addEventListener("click", function () {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
        navigation.classList.toggle("is-open", !expanded);
      });

      navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Open navigation menu");
          navigation.classList.remove("is-open");
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navigation.classList.contains("is-open")) {
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Open navigation menu");
          navigation.classList.remove("is-open");
          menuToggle.focus();
        }
      });
    }

    header.querySelector("#header-search").addEventListener("submit", function (event) {
      event.preventDefault();
      const value = header.querySelector("#header-search-input").value.trim();
      const query = value ? "?search=" + encodeURIComponent(value) : "";
      window.location.href = "products.html" + query;
    });
    window.smartProductSearch.attach(
      header.querySelector("#header-search"),
      header.querySelector("#header-search-input")
    );
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner page-width">
          <div class="footer-about">
            <a class="brand brand--footer" href="home.html"><img class="brand-mark" src="assets/icons/favicon.svg" alt=""><span class="brand-copy"><strong>U-Chuks</strong><small>Investment LTD</small></span></a>
            <p>A professional point of contact for pharmaceutical wholesale and retail inquiries.</p>
            <small>All Company details are verified</small>
          </div>
          <div class="footer-links"><h2>Quick Links</h2>${footerLinks.map(function (item) {
            return `<a href="${item.href}">${item.label}</a>`;
          }).join("")}</div>
          <div class="footer-contact"><h2>Contact Info</h2><span>Phone: 08036743162</span><span>Email: puzochukwu78@gmail.com</span><span>Address: BridgeHead Market</span><a href="contact.html">Contact our team</a></div>
          <div class="footer-follow"><h2>Chat with us</h2><a href="chat.html" data-whatsapp-link aria-label="WhatsApp inquiries"><img src="assets/icons/whatsapp.svg" alt=""></a></div>
        </div>
        <div class="footer-bottom page-width"><span>© ${new Date().getFullYear()} U-Chuks Investment LTD</span><span>Verified product details.</span></div>
      </footer>`;
  }

  const config = window.SITE_CONFIG || { whatsappNumber: "" };
  const chatProductId = currentPage === "chat.html"
    ? new URLSearchParams(window.location.search).get("product")
    : "";
  const chatProduct = chatProductId && window.PRODUCTS
    ? window.PRODUCTS.find(function (product) { return product.id === chatProductId; })
    : null;
  document.querySelectorAll("[data-whatsapp-link]").forEach(function (link) {
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    const status = document.querySelector("[data-whatsapp-status]");
    if (chatProduct && link.closest(".chat-card")) {
      link.dataset.productId = chatProduct.id;
      if (status) {
        status.textContent = number
          ? "Opens WhatsApp for an inquiry about " + chatProduct.name + "."
          : "Set the business WhatsApp number in js/products.js to enable an inquiry about " + chatProduct.name + ".";
      }
    }
    const productId = link.dataset.productId;
    const product = productId && window.PRODUCTS
      ? window.PRODUCTS.find(function (item) { return item.id === productId; })
      : null;
    if (number) {
      link.href = product
        ? window.whatsappHrefForProduct(product)
        : "https://wa.me/" + number + "?text=" + encodeURIComponent("Hello, I would like to make a general business inquiry.");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
      if (status && !product) status.textContent = "Opens WhatsApp for a general business inquiry.";
    } else {
      link.href = product
        ? "chat.html?product=" + encodeURIComponent(product.id)
        : "chat.html";
      link.removeAttribute("aria-disabled");
      if (status && !product) {
        status.textContent = "Set the business WhatsApp number in js/products.js to enable chat.";
      }
    }
  });
});
