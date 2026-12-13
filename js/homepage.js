document.addEventListener("DOMContentLoaded", function () {
  const productGrid = document.getElementById("welcome-products");
  if (productGrid) {
    const categories = ["Antibiotics", "Antimalarials", "Pain Relief", "Vitamins", "Other Products"];
    const featuredProducts = categories.map(function (category) {
      return window.PRODUCTS.find(function (product) {
        return product.category === category;
      });
    }).filter(Boolean);

    const additionalAntimalarial = window.PRODUCTS.find(function (product) {
      return product.id === "LonartDs-antimalarial";
    });
    if (additionalAntimalarial) featuredProducts.splice(2, 0, additionalAntimalarial);

    productGrid.innerHTML = featuredProducts.map(function (product) {
      const escape = window.escapeHTML;
      const displayCategory = product.category === "Vitamins"
        ? "Vitamins and supplements"
        : product.category;
      const detailUrl = "product-detail.html?id=" + encodeURIComponent(product.id);
      const inquiryUrl = window.whatsappHrefForProduct(product);
      return `
        <article class="welcome-product product-card">
          <a class="welcome-product__photo product-image" href="${detailUrl}" tabindex="-1" aria-hidden="true">
            <img src="${escape(product.image)}" alt="" loading="lazy">
            <span class="product-image__fallback">
              <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
              <small>Product photo not supplied</small>
            </span>
            <span class="welcome-product__tag">Original</span>
          </a>
          <div class="welcome-product__body">
            <span class="welcome-product__category">${escape(displayCategory)}</span>
            <h3><a href="${detailUrl}">${escape(product.name)}</a></h3>
            <p>${escape(product.packInformation)}</p>
            <div class="welcome-product__actions">
              <a class="welcome-action welcome-action--outline" href="${detailUrl}">View details</a>
              <a class="welcome-action welcome-action--green" href="${escape(inquiryUrl)}" data-whatsapp-link data-product-id="${escape(product.id)}" target="_blank" rel="noopener noreferrer">Make an inquiry</a>
            </div>
          </div>
        </article>`;
    }).join("");

    window.watchProductImages(productGrid);
  }

  const year = document.getElementById("welcome-year");
  if (year) year.textContent = String(new Date().getFullYear());

  document.querySelectorAll(".welcome-menu nav a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function () {
      link.closest(".welcome-menu").open = false;
    });
  });
});
