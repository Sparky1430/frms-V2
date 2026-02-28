// 📸 Albums — tu mets tes liens Google Photos (liens de partage)
// cover = image locale (recommandé) dans /assets/img/albums/
const ALBUMS = [
  {
    title: "FurBar février 2026",
    type: "MEET",
    date: "2026-02-07",
    location: "Citizen Fox",
    desc: "Photos de la soirée FurBar et du tournois billard.",
    url: "https://photos.app.goo.gl/JLoKByVBaVG2b3Ck9",
    cover: "/assets/img/albums/meet-fev-2026.webp"
  },
  {
    title: "FurBar janvier 2026",
    type: "MEET",
    date: "2026-01-10",
    location: "Citizen Fox",
    desc: "Photos de la soirée FurBar.",
    url: "https://photos.app.goo.gl/i4hhFsqRE1W4XAe57",
    cover: "/assets/img/albums/meet-jan-2026.webp"
  },
  {
    title: "FurBar décembre 2025",
    type: "MEET",
    date: "2025-12-13",
    location: "Citizen Fox",
    desc: "Photos du furBar editions noël 2025.",
    url: "https://photos.app.goo.gl/VKapy5smHu84DZrk9",
    cover: "/assets/img/albums/meet-noel-2025.webp"
  }
];

const grid = document.getElementById("albumGrid");
const tpl = document.getElementById("albumCardTpl");
const search = document.getElementById("albumSearch");

function formatDate(iso) {
  if (!iso) return "—";
  try {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("fr-BE", { day: "2-digit", month: "short", year: "numeric" });
  } catch {
    return iso;
  }
}

function render(list) {
  grid.innerHTML = "";
  list.forEach((a) => {
    const node = tpl.content.cloneNode(true);

    // cover
    const cover = node.querySelector("[data-cover]");
    cover.src = a.cover || "/assets/img/favicon.png";
    cover.alt = `Couverture album : ${a.title}`;

    // text
    node.querySelector("[data-title]").textContent = a.title || "Album";
    node.querySelector("[data-type]").textContent = (a.type || "MEET").toUpperCase();
    node.querySelector("[data-date]").textContent = formatDate(a.date);

    const meta = [a.location].filter(Boolean).join(" • ");
    node.querySelector("[data-meta]").textContent = meta;

    node.querySelector("[data-desc]").textContent = a.desc || "";

    // links
    const openA = node.querySelector("[data-open]");
    const openB = node.querySelector("[data-open2]");
    openA.href = a.url;
    openB.href = a.url;

    // copy link
    node.querySelector("[data-copy]").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(a.url);
        openB.textContent = "Lien copié ✅";
        setTimeout(() => (openB.textContent = "Ouvrir l’album"), 1200);
      } catch {
        alert("Copie impossible. Voici le lien :\n" + a.url);
      }
    });

    grid.appendChild(node);
  });

  if (!list.length) {
    grid.innerHTML = `
      <div class="sm:col-span-2 lg:col-span-3 rounded-3xl border border-black/10 bg-white/70 shadow-soft p-8 text-center">
        <div class="font-display text-2xl">Aucun album</div>
        <p class="mt-2 opacity-80">Essaie un autre mot-clé.</p>
      </div>
    `;
  }
}

function filterAlbums(q) {
  q = (q || "").toLowerCase().trim();
  if (!q) return ALBUMS;

  return ALBUMS.filter(a => {
    const hay = [
      a.title, a.type, a.location, a.desc, a.date
    ].filter(Boolean).join(" ").toLowerCase();
    return hay.includes(q);
  });
}

search?.addEventListener("input", () => render(filterAlbums(search.value)));
render(ALBUMS);