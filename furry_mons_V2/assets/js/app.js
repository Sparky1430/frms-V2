// Furry Mons — Vanilla JS UI helpers
const BADGE_URL = "https://furry-mons-boutique.sumupstore.com/"; // <-- remplace par ton lien externe

async function injectPartial(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return;
  const res = await fetch(url, { cache: "no-store" });
  el.innerHTML = await res.text();
}

function setActiveNav() {
  const path = location.pathname.replace(/\/index\.html$/, "/index.html");
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const href = a.getAttribute("href");
    const isActive = href && path.endsWith(href);
    a.classList.toggle("is-active", !!isActive);
  });
}

function setupMobileNav() {
  const btn = document.getElementById("navToggle");
  const drawer = document.getElementById("navDrawer");
  if (!btn || !drawer) return;
  btn.addEventListener("click", () => {
    drawer.classList.toggle("hidden");
  });
}

function setupBadgeLinks() {
  const a1 = document.getElementById("badgeLink");
  const a2 = document.getElementById("badgeLinkMobile");
  [a1, a2].forEach((a) => {
    if (!a) return;
    a.setAttribute("href", BADGE_URL);
  });
}

function setupYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

async function boot() {
  await injectPartial("#siteHeader", "/_partials/header.html");
  await injectPartial("#siteFooter", "/_partials/footer.html");
  setupBadgeLinks();
  setupMobileNav();
  setActiveNav();
  setupYear();
}

boot().catch(console.error);
