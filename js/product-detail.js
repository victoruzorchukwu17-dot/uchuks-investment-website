document.addEventListener("DOMContentLoaded", function () {
  const detail = document.getElementById("product-detail");
  const productId = new URLSearchParams(window.location.search).get("id");
  const product = (window.PRODUCTS || []).find(function (item) {
    return item.id === productId;
  });
  const breadcrumb = document.getElementById("detail-breadcrumb");
  const related = document.getElementById("related-products");
  const displayValue = function (value) {
    return Array.isArray(value) ? value.filter(Boolean).join(", ") : value;
  };

  if (!product) {
    detail.innerHTML = `
      <div class="not-found-card">
        <span class="eyebrow">Catalogue</span><h2>Product details unavailable</h2>
        <p>Select an item from the catalogue to view its available information. Product details must be confirmed with the business.</p>
        <a class="button button--navy" href="products.html">Browse Products</a>
      </div>`;
    if (related) related.innerHTML = window.PRODUCTS.slice(0, 4).map(function (item) {
      return window.productCardMarkup(item, true);
    }).join("");
    if (related) window.watchProductImages(related);
    return;
  }

  try {
    const recentKey = "uchuks-recent";
    let recent = JSON.parse(window.localStorage.getItem(recentKey) || "[]");
    if (!Array.isArray(recent)) recent = [];
    recent = recent.filter(function (id) { return id !== product.id; }).concat(product.id).slice(-6);
    recent = recent.filter(function (id) { return window.PRODUCTS.some(function (item) { return item.id === id; }); });
    window.localStorage.setItem(recentKey, JSON.stringify(recent));
  } catch (error) {}

  const facts = [
    ["Brand name", product.brandName || product.brand],
    ["Generic name", product.genericName],
    ["Manufacturer", product.manufacturer],
    ["Active ingredient(s)", product.activeIngredients || product.activeIngredient],
    ["Strength", product.strength],
    ["Dosage form", product.dosageForm],
    ["Category", product.category],
    ["Pack information", product.packInformation]
  ].filter(function (entry) {
    return entry[1] && !/to be confirmed|not verified|unverified/i.test(String(displayValue(entry[1])));
  });

  document.title = product.name + " | U-Chuks Investment LTD";
  breadcrumb.textContent = product.name;
  detail.innerHTML = `
    <div class="product-detail__image product-image">
      <img src="${window.escapeHTML(product.image)}" alt="" fetchpriority="high">
      <span class="product-image__fallback"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg><small>Product photo not supplied</small></span>
      <span class="product-image__tag">Original</span>
    </div>
    <div class="product-detail__content">
      <a class="back-link" href="products.html">← Back to Products</a>
      <span class="product-category">${window.escapeHTML(product.category)}</span>
      <h2>${window.escapeHTML(product.name)}</h2>
      <p class="product-detail__description">${window.escapeHTML(product.shortDescription || product.description)}</p>
      <p class="product-detail__description">${window.escapeHTML(product.productInformation || product.description)}</p>
      <div class="detail-facts">${facts.map(function (entry) {
        return "<div><strong>" + window.escapeHTML(entry[0]) + "</strong><span>" +
          window.escapeHTML(displayValue(entry[1])) + "</span></div>";
      }).join("")}</div>
      <p class="verification-note">${window.escapeHTML(product.verificationStatus || "Product details should be confirmed with the business.")} Confirm product identity, packaging and availability directly with the business. No treatment or use guidance is provided.</p>
      <div class="product-detail__actions">
        <button class="button button--outline" type="button" data-detail-favourite="${window.escapeHTML(product.id)}">Add to favourites</button>
        <button class="button button--outline" type="button" data-detail-enquiry="${window.escapeHTML(product.id)}">Add to enquiry</button>
      </div>
      <a class="button button--green button--chat" href="${window.escapeHTML(window.whatsappHrefForProduct(product))}" data-whatsapp-link data-product-id="${window.escapeHTML(product.id)}">WhatsApp Inquiry <span aria-hidden="true">→</span></a>
    </div>`;
  window.watchProductImages(detail);

  const similar = window.PRODUCTS.filter(function (item) {
    return item.id !== product.id && item.category === product.category;
  });
  const relatedProducts = (similar.concat(window.PRODUCTS.filter(function (item) {
    return item.id !== product.id && item.category !== product.category;
  }))).slice(0, 4);
  related.innerHTML = relatedProducts.map(function (item) {
    return window.productCardMarkup(item, true);
  }).join("");
  window.watchProductImages(related);

  const detailFavourite = document.querySelector("[data-detail-favourite]");
  if (detailFavourite && window.UchuksCatalogueTools) {
    const active = window.UchuksCatalogueTools.isFavourite(product.id);
    detailFavourite.textContent = active ? "Saved to favourites" : "Add to favourites";
    detailFavourite.setAttribute("aria-pressed", String(active));
  }

  document.addEventListener("click", function (event) {
    const favourite = event.target.closest("[data-detail-favourite]");
    if (favourite) {
      const active = window.UchuksCatalogueTools.toggleFavourite(product.id);
      favourite.textContent = active ? "Saved to favourites" : "Add to favourites";
      favourite.setAttribute("aria-pressed", String(active));
    }
    const enquiry = event.target.closest("[data-detail-enquiry]");
    if (enquiry) {
      const drawerOpen = document.getElementById("open-enquiry");
      if (window.UchuksCatalogueTools) {
        const items = window.UchuksStorage.get("uchuks-enquiry", {});
        items[product.id] = Math.max(1, Number(items[product.id] || 0) + 1);
        window.UchuksStorage.set("uchuks-enquiry", items);
        window.UchuksCatalogueTools.updateCounts();
      }
      enquiry.textContent = "Added to enquiry";
      if (drawerOpen) drawerOpen.focus();
    }
  });

  try {
    const recentIds = JSON.parse(window.localStorage.getItem("uchuks-recent") || "[]");
    const recentProducts = (Array.isArray(recentIds) ? recentIds : [])
      .slice().reverse()
      .filter(function (id) { return id !== product.id; })
      .map(function (id) { return window.PRODUCTS.find(function (item) { return item.id === id; }); })
      .filter(Boolean)
      .slice(0, 4);
    if (recentProducts.length) {
      const section = document.createElement("section");
      section.className = "section page-width recently-viewed";
      section.innerHTML = '<div class="section-heading"><div><span class="eyebrow">Continue browsing</span><h2>Recently Viewed</h2></div></div><div class="product-grid product-grid--featured" id="recently-viewed"></div>';
      const relatedSection = related.closest(".section");
      if (relatedSection) relatedSection.parentNode.insertBefore(section, relatedSection);
      const recentGrid = section.querySelector("#recently-viewed");
      recentGrid.innerHTML = recentProducts.map(function (item) {
        return window.productCardMarkup(item, true);
      }).join("");
      window.watchProductImages(recentGrid);
    }
  } catch (error) {}
});
