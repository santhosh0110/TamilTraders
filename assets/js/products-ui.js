/**
 * TAMIL TRADERS — Dynamic Product Rendering, Filtering, Search & Quick-View Modal
 */
(function () {
  "use strict";

  const data = window.TAMIL_TRADERS_DATA;
  if (!data) return;

  const currency = data.brand.currencySymbol || "₹";

  function createProductCardHTML(product, delayClass) {
    return `
      <article class="product-card reveal ${delayClass || ""}" data-tilt data-product-id="${product.id}">
        <div class="product-card__media">
          <span class="product-card__badge">${product.badge}</span>
          <img
            src="${product.image}"
            alt="${product.name} — Tamil Traders Premium Harvest"
            loading="lazy"
            width="640"
            height="480"
          />
        </div>
        <div class="product-card__body">
          <div class="product-card__head">
            <div>
              <h3 class="product-card__title">${product.name}</h3>
              <p class="product-card__tamil">${product.tamilName}</p>
            </div>
            <span class="product-card__origin">${product.origin.split(",")[0]}</span>
          </div>
          <p class="product-card__summary">${product.summary}</p>
          <div class="product-card__specs">
            <div>
              <div class="product-spec__label">Aging</div>
              <div class="product-spec__val">${product.aging}</div>
            </div>
            <div>
              <div class="product-spec__label">Purity</div>
              <div class="product-spec__val">${product.brokenMax}</div>
            </div>
          </div>
          <div class="product-card__footer">
            <div>
              <div class="product-price__retail">${currency}${product.retailPricePerKg} <span style="font-size:0.75rem;font-weight:400;color:var(--color-text-soft)">/ kg</span></div>
              <div class="product-price__wholesale">Wholesale: ${currency}${product.wholesalePrice25kg.toLocaleString("en-IN")} / ${product.wholesaleUnit}</div>
            </div>
            <button type="button" class="btn btn--outline-forest btn--sm js-open-product" data-product-id="${product.id}">
              Inspect
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- Homepage Featured Products ---------- */
  function renderFeaturedProducts() {
    const grid = document.getElementById("featured-products-grid");
    if (!grid) return;

    const featured = data.products.filter((p) => p.featured).slice(0, 4);
    grid.innerHTML = featured
      .map((p, idx) => createProductCardHTML(p, `reveal-delay-${idx % 3}`))
      .join("");

    if (window.TamilTradersUI) {
      window.TamilTradersUI.refreshDynamicEffects();
    }
  }

  /* ---------- Products Page Catalogue, Filters & Search ---------- */
  function initCataloguePage() {
    const grid = document.getElementById("catalogue-products-grid");
    const filtersWrap = document.getElementById("category-filters");
    const searchInput = document.getElementById("product-search");
    const clearBtn = document.getElementById("search-clear");
    const countLabel = document.getElementById("catalogue-count");
    const emptyState = document.getElementById("catalogue-empty");
    const resetBtn = document.getElementById("reset-filters-btn");

    if (!grid || !filtersWrap) return;

    let activeCategory = "all";
    let searchQuery = "";

    // Check URL query param e.g. ?category=heritage-aromatic
    const urlParams = new URLSearchParams(window.location.search);
    const paramCat = urlParams.get("category");
    if (paramCat && data.categories.some((c) => c.id === paramCat)) {
      activeCategory = paramCat;
    }

    // Render Filter Pills
    filtersWrap.innerHTML = data.categories
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-pill ${cat.id === activeCategory ? "is-active" : ""}"
            data-category="${cat.id}"
            aria-pressed="${cat.id === activeCategory ? "true" : "false"}"
          >
            ${cat.label}
          </button>
        `
      )
      .join("");

    function renderCatalogue() {
      const q = searchQuery.trim().toLowerCase();

      const filtered = data.products.filter((p) => {
        const matchesCat =
          activeCategory === "all" ||
          p.category === activeCategory ||
          (Array.isArray(p.tags) && p.tags.includes(activeCategory));

        if (!matchesCat) return false;
        if (!q) return true;

        const haystack = [
          p.name,
          p.tamilName,
          p.origin,
          p.grainType,
          p.summary,
          p.culinaryNotes,
          p.badge
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(q);
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${data.products.length} rice varieties`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = "";
        if (emptyState) emptyState.style.display = "block";
      } else {
        if (emptyState) emptyState.style.display = "none";
        grid.innerHTML = filtered
          .map((p, idx) => createProductCardHTML(p, `reveal-delay-${idx % 3}`))
          .join("");
      }

      if (window.TamilTradersUI) {
        window.TamilTradersUI.refreshDynamicEffects();
      }
    }

    filtersWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-category") || "all";

      filtersWrap.querySelectorAll(".filter-pill").forEach((pill) => {
        const isCurrent = pill === btn;
        pill.classList.toggle("is-active", isCurrent);
        pill.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      });

      renderCatalogue();
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        if (clearBtn) {
          clearBtn.classList.toggle("is-visible", searchQuery.length > 0);
        }
        renderCatalogue();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        clearBtn.classList.remove("is-visible");
        renderCatalogue();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        if (clearBtn) clearBtn.classList.remove("is-visible");
        filtersWrap.querySelectorAll(".filter-pill").forEach((pill) => {
          const isAll = pill.getAttribute("data-category") === "all";
          pill.classList.toggle("is-active", isAll);
          pill.setAttribute("aria-pressed", isAll ? "true" : "false");
        });
        renderCatalogue();
      });
    }

    renderCatalogue();
  }

  /* ---------- Wholesale Pricing Table ---------- */
  function renderWholesalePricingTable() {
    const tbody = document.getElementById("wholesale-pricing-body");
    if (!tbody) return;

    tbody.innerHTML = data.products
      .map(
        (p) => `
          <tr>
            <td>
              <strong style="color:var(--color-primary);font-family:var(--font-display);font-size:1.05rem">${p.name}</strong>
              <div style="font-family:var(--font-tamil);font-size:0.78rem;color:var(--color-secondary)">${p.tamilName}</div>
            </td>
            <td>${p.origin}</td>
            <td>${p.aging}</td>
            <td>${p.packSizes.join(", ")}</td>
            <td><strong>${currency}${p.retailPricePerKg} / kg</strong></td>
            <td><strong style="color:var(--color-secondary)">${currency}${p.wholesalePrice25kg.toLocaleString("en-IN")} / ${p.wholesaleUnit}</strong></td>
            <td>
              <a href="wholesale.html?product=${encodeURIComponent(p.name)}#enquiry-form" class="btn btn--outline-forest btn--sm">
                Enquire
              </a>
            </td>
          </tr>
        `
      )
      .join("");
  }

  /* ---------- Product Detail Modal ---------- */
  function initProductModal() {
    const modal = document.getElementById("product-modal");
    if (!modal) return;

    const closeBtn = document.getElementById("modal-close-btn");
    const imgEl = document.getElementById("modal-product-img");
    const badgeEl = document.getElementById("modal-product-badge");
    const titleEl = document.getElementById("modal-product-title");
    const tamilEl = document.getElementById("modal-product-tamil");
    const descEl = document.getElementById("modal-product-desc");
    const culinaryEl = document.getElementById("modal-product-culinary");
    const specsEl = document.getElementById("modal-product-specs");
    const pricingEl = document.getElementById("modal-product-pricing");
    const wholesaleCta = document.getElementById("modal-wholesale-cta");

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function openModal(productId) {
      const product = data.products.find((p) => p.id === productId);
      if (!product) return;

      if (imgEl) {
        imgEl.src = product.image;
        imgEl.alt = `${product.name} — Tamil Traders`;
      }
      if (badgeEl) badgeEl.textContent = product.badge;
      if (titleEl) titleEl.textContent = product.name;
      if (tamilEl) tamilEl.textContent = product.tamilName;
      if (descEl) descEl.textContent = product.summary;
      if (culinaryEl) culinaryEl.textContent = product.culinaryNotes;
      if (specsEl) {
        specsEl.innerHTML = `
          <div><div class="product-spec__label">Origin</div><div class="product-spec__val">${product.origin}</div></div>
          <div><div class="product-spec__label">Aging</div><div class="product-spec__val">${product.aging}</div></div>
          <div><div class="product-spec__label">Grain Profile</div><div class="product-spec__val">${product.grainType}</div></div>
          <div><div class="product-spec__label">Moisture / Purity</div><div class="product-spec__val">${product.moistureMax} | ${product.brokenMax}</div></div>
          <div style="grid-column:1 / -1"><div class="product-spec__label">Available Pack Sizes</div><div class="product-spec__val">${product.packSizes.join(" • ")}</div></div>
        `;
      }
      if (pricingEl) {
        pricingEl.innerHTML = `
          <div class="product-price__retail">${currency}${product.retailPricePerKg} <span style="font-size:0.8rem;font-weight:400;color:var(--color-text-soft)">/ kg (Indicative Retail)</span></div>
          <div class="product-price__wholesale">Wholesale Benchmark: ${currency}${product.wholesalePrice25kg.toLocaleString("en-IN")} per ${product.wholesaleUnit}</div>
        `;
      }
      if (wholesaleCta) {
        wholesaleCta.href = `wholesale.html?product=${encodeURIComponent(product.name)}#enquiry-form`;
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".js-open-product");
      if (trigger) {
        const id = trigger.getAttribute("data-product-id");
        openModal(id);
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderFeaturedProducts();
    initCataloguePage();
    renderWholesalePricingTable();
    initProductModal();
  });
})();

