import "./styles.css";
import {
  advisoryDesks,
  brand,
  destinations,
  faqItems,
  featuredListings,
  galleryImages,
  heroStats,
  navigation,
  propertyCategories,
  services,
  testimonials
} from "./content.js";

const page = document.body.dataset.page || "home";

const headerRoot = document.querySelector("[data-site-header]");
const footerRoot = document.querySelector("[data-site-footer]");

const navMarkup = navigation
  .map(([label, href]) => {
    const active = href.includes(page) || (page === "home" && href === "index.html");
    return `<a href="${href}" class="nav-link${active ? " is-active" : ""}">${label}</a>`;
  })
  .join("");

if (headerRoot) {
  headerRoot.innerHTML = `
    <header class="site-header">
      <div class="shell header-shell">
        <a class="brand-mark" href="index.html" aria-label="${brand.name}">
          <span class="brand-mark__dot"></span>
          <span class="brand-mark__text">${brand.name}</span>
        </a>
        <nav class="nav-desktop" aria-label="Primary navigation">${navMarkup}</nav>
        <div class="header-actions">
          <a class="ghost-link" href="${brand.phoneHref}">${brand.phoneDisplay}</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
        </div>
      </div>
      <div id="mobile-nav" class="mobile-nav" hidden>
        <div class="shell mobile-nav__inner">${navMarkup}</div>
      </div>
    </header>
  `;
}

if (footerRoot) {
  footerRoot.innerHTML = `
    <footer class="site-footer">
      <div class="shell footer-grid">
        <div>
          <p class="eyebrow">Seattle Headquarters</p>
          <h3>${brand.name}</h3>
          <p>${brand.addressLine}</p>
        </div>
        <div>
          <p class="eyebrow">Contact</p>
          <a href="${brand.phoneHref}">${brand.phoneDisplay}</a>
          <a href="${brand.website}" target="_blank" rel="noreferrer">${brand.websiteLabel}</a>
        </div>
        <div>
          <p class="eyebrow">Global Network Notes</p>
          <p>${brand.currentHours}</p>
          <p>${brand.highlights.join(" · ")}</p>
        </div>
      </div>
      <div class="shell footer-bottom">
        <p>Who's Who in Luxury Real Estate (LRE®) · 40 Years of Connections.</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  `;
}

const fillCollection = (selector, items, renderer) => {
  const root = document.querySelector(selector);
  if (!root) return;
  root.innerHTML = items.map(renderer).join("");
};

// Render stats with prefixes and suffixes for the countup animation
fillCollection("[data-hero-stats]", heroStats, (item) => {
  const cleanVal = item.value.replace(/\D/g, "") || 0;
  const prefix = item.value.match(/^\$/) ? "$" : "";
  const suffix = item.value.replace(/^[\d\$]+/, "");
  return `
    <article class="stat-card glow-card" data-animate>
      <span class="stat-card__value" data-countup="${cleanVal}" data-prefix="${prefix}" data-suffix="${suffix}">${item.value}</span>
      <p>${item.label}</p>
    </article>
  `;
});

fillCollection("[data-destinations-grid]", destinations, (item) => `
  <article class="destination-card" data-animate>
    <img src="${item.image}" alt="${item.name}" />
    <div class="destination-overlay">
      <h3>${item.name}</h3>
      <div class="destination-meta">
        <span>${item.listings}</span>
        <span>${item.avgPrice}</span>
      </div>
    </div>
  </article>
`);

fillCollection("[data-property-categories]", propertyCategories, (item) => `
  <article class="editorial-card glow-card" data-tilt data-animate>
    <img src="${item.image}" alt="${item.title}" />
    <div class="editorial-card__copy">
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </div>
  </article>
`);

fillCollection("[data-featured-listings]", featuredListings, (item) => `
  <article class="listing-card glow-card" data-tilt data-animate>
    <img src="${item.image}" alt="${item.title}" />
    <div class="listing-card__body">
      <div class="listing-card__meta">
        <span>${item.location}</span>
        <span>${item.price}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.details}</p>
    </div>
  </article>
`);

fillCollection("[data-services-grid]", services, (item) => `
  <article class="service-card glow-card" data-animate>
    <h3>${item.title}</h3>
    <p>${item.body}</p>
  </article>
`);

fillCollection("[data-testimonials]", testimonials, (item) => `
  <article class="quote-card glow-card" data-animate>
    <p>“${item.quote}”</p>
    <div>
      <strong>${item.name}</strong>
      <span>${item.role}</span>
    </div>
  </article>
`);

fillCollection("[data-advisory-grid]", advisoryDesks, (item) => `
  <article class="advisor-card glow-card" data-animate>
    <span>${item.focus}</span>
    <h3>${item.title}</h3>
    <p>${item.body}</p>
    <small>${item.meta}</small>
  </article>
`);

fillCollection("[data-gallery-grid]", galleryImages, (src, index) => `
  <button class="gallery-card" type="button" data-lightbox data-src="${src}" aria-label="Open gallery image ${index + 1}">
    <img src="${src}" alt="Luxury property interior and architecture study ${index + 1}" />
  </button>
`);

fillCollection("[data-faq-grid]", faqItems, (item) => `
  <details class="faq-card glow-card" data-animate>
    <summary>${item.q}</summary>
    <p>${item.a}</p>
  </details>
`);

// Animations & Observers
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll("[data-animate]").forEach((node) => observer.observe(node));

document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.setProperty("--rotate-x", `${rotateX}deg`);
    card.style.setProperty("--rotate-y", `${rotateY}deg`);
  });
  card.addEventListener("mouseleave", () => {
    card.style.setProperty("--rotate-x", "0deg");
    card.style.setProperty("--rotate-y", "0deg");
  });
});

const heroVisual = document.querySelector("[data-parallax]");
if (heroVisual) {
  window.addEventListener("scroll", () => {
    heroVisual.style.transform = `translate3d(0, ${window.scrollY * 0.08}px, 0)`;
  });
}

const cursor = document.querySelector(".cursor-ring");
if (cursor && window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });
}

// Glow card mouse tracking
const updateGlowCursor = (e) => {
  document.querySelectorAll(".glow-card").forEach((card) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
};
window.addEventListener("pointermove", updateGlowCursor);

// Count up with prefixes/suffixes
document.querySelectorAll("[data-countup]").forEach((node) => {
  const target = Number(node.dataset.countup);
  if (!target) return;
  const prefix = node.dataset.prefix || "";
  const suffix = node.dataset.suffix || "";
  let started = false;
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      const start = performance.now();
      const duration = 1500;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const currentVal = Math.floor(progress * target);
        node.textContent = `${prefix}${currentVal.toLocaleString()}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  });
  counterObserver.observe(node);
});

// Search widget interaction
document.querySelectorAll(".search-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".search-tab-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
  });
});

const searchBtn = document.querySelector(".search-submit-btn");
if (searchBtn) {
  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const originalText = searchBtn.innerHTML;
    searchBtn.disabled = true;
    searchBtn.innerHTML = `
      <svg class="animate-spin" viewBox="0 0 24 24" fill="none" style="display:inline-block; vertical-align:middle; width:16px; height:16px; margin-right:6px; animation: spin 1s linear infinite;">
        <circle style="opacity: 0.25;" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path style="opacity: 0.75;" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg> Connecting...
    `;
    
    if (!document.getElementById("spin-animation-style")) {
      const style = document.createElement("style");
      style.id = "spin-animation-style";
      style.innerHTML = "@keyframes spin { to { transform: rotate(360deg); } }";
      document.head.appendChild(style);
    }

    setTimeout(() => {
      searchBtn.innerHTML = `✓ Connected`;
      searchBtn.style.background = "#c8a96a";
      searchBtn.style.color = "#000";
      setTimeout(() => {
        searchBtn.disabled = false;
        searchBtn.innerHTML = originalText;
        searchBtn.style.background = "";
        searchBtn.style.color = "";
      }, 1500);
    }, 1200);
  });
}

const loader = document.querySelector(".page-loader");
window.addEventListener("load", () => {
  setTimeout(() => loader?.classList.add("is-hidden"), 500);
});

const toggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
toggle?.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  mobileNav.hidden = expanded;
});

const lightbox = document.querySelector("[data-lightbox-modal]");
const lightboxImage = lightbox?.querySelector("img");
document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.src;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
  });
});

lightbox?.addEventListener("click", () => {
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
});
