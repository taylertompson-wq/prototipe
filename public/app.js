/**
 * ==========================================================================
 * LÓGICA DE NEGOCIO Y COMPORTAMIENTO INTERACTIVO DE FRONTEND (app.js)
 * ==========================================================================
 * Este archivo implementa:
 * 1. Base de datos simulada en memoria para juegos, mods y programas retro.
 * 2. Renderizado dinámico de tarjetas en cuadrícula (DESTACADOS, RECIÉN AGREGADOS).
 * 3. Buscador centralizado y dinámico en tiempo real (autocompletado/filtrado dinámico).
 * 4. Pestañas de filtrado rápido en buscador (TODO, JUEGOS, PROGS).
 * 5. Categorías dinámicas dentro del menú hamburguesa que filtran el contenido sin recarga.
 * 6. Menú hamburguesa deslizable interactivo.
 * 7. Modales de Donaciones y Modal de Enlaces Externos de Descarga (MEGA, MediaFire, Google Drive, Direct Link).
 */

// --------------------------------------------------------------------------
// BASE DE DATOS LOCAL SIMULADA (Catálogo de Enlaces a Juegos y Programas)
// --------------------------------------------------------------------------
const PORTAL_DATABASE = [
    {
        id: 1,
        title: "Cyberpunk 2099",
        category: "JUEGOS",
        type: "game",
        version: "v2.1.0",
        size: "124.5 MB",
        rating: 5,
        downloads: "124.5K",
        description: "Explora una ciudad neón llena de crimen y secretos cibernéticos. Edición de coleccionista completa.",
        tags: ["RPG", "Open World", "Futurista"],
        image: "https://picsum.photos/id/180/400/250",
        featured: true,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    },
    {
        id: 2,
        title: "Dragon Quest XXI",
        category: "JUEGOS",
        type: "game",
        version: "v1.3.2",
        size: "89.2 MB",
        rating: 4,
        downloads: "89.2K",
        description: "La épica saga de rol pixelado continúa. Recorridos por mazmorras, dragones y magia antigua.",
        tags: ["RPG", "Pixel", "Aventura"],
        image: "https://picsum.photos/id/1025/400/250",
        featured: true,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    },
    {
        id: 3,
        title: "Street Kombat 6",
        category: "JUEGOS",
        type: "game",
        version: "v1.0.5",
        size: "210.1 MB",
        rating: 5,
        downloads: "210.1K",
        description: "El rey de los juegos de pelea regresa con gráficos pixelados impresionantes y 48 personajes elegibles.",
        tags: ["Peleas", "Arcade", "Multijugador"],
        image: "https://picsum.photos/id/1069/400/250",
        featured: true,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    },
    {
        id: 4,
        title: "Pixel Dungeon Pro",
        category: "JUEGOS",
        type: "game",
        version: "v4.0.0",
        size: "55.7 MB",
        rating: 4,
        downloads: "55.7K",
        description: "Mazmorra procedural infinita con muerte permanente (permadeath). Cada run es única y desafiante.",
        tags: ["Roguelike", "Pixel", "Indie"],
        image: "https://picsum.photos/id/1015/400/250",
        featured: true,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    },
    {
        id: 5,
        title: "Pixel Studio Suite",
        category: "PROGRAMAS",
        type: "tool",
        version: "v9.4.0",
        size: "18.4 MB",
        rating: 5,
        downloads: "312.4K",
        description: "Suite de edición y creación completa para artistas pixel art. Incluye capas y animación por fotogramas.",
        tags: ["Diseño", "Pixel Art", "Animacion"],
        image: "https://picsum.photos/id/250/400/250",
        featured: false,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    },
    {
        id: 6,
        title: "Chiptune Maker Pro",
        category: "PROGRAMAS",
        type: "tool",
        version: "v5.2.1",
        size: "12.1 MB",
        rating: 4,
        downloads: "94.2K",
        description: "Sintetizador digital y rastreador (tracker) de 8 canales para música chiptune.",
        tags: ["Audio", "Musica", "Chiptune"],
        image: "https://picsum.photos/id/364/400/250",
        featured: false,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    },
    {
        id: 7,
        title: "ROM Hacker Deluxe",
        category: "PROGRAMAS",
        type: "tool",
        version: "v6.7.0",
        size: "8.9 MB",
        rating: 5,
        downloads: "185.0K",
        description: "Herramienta definitiva para abrir, modificar y aplicar parches a ROMs clásicas.",
        tags: ["Hacking", "ROMs", "Utilidad"],
        image: "https://picsum.photos/id/488/400/250",
        featured: false,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    },
    {
        id: 8,
        title: "Retro Sprite Extractor",
        category: "PROGRAMAS",
        type: "tool",
        version: "v4.1.0",
        size: "6.5 MB",
        rating: 4,
        downloads: "62.3K",
        description: "Extrae fácilmente spritesheets de tus juegos clásicos preferidos.",
        tags: ["Sprites", "Graficos", "Extractor"],
        image: "https://picsum.photos/id/1043/400/250",
        featured: false,
        links: {
            mega: "https://mega.nz",
            mediafire: "https://mediafire.com",
            drive: "https://drive.google.com",
            direct: "#"
        }
    }
];

// LISTADO DE CATEGORÍAS
const CATEGORIES_DATABASE = ["JUEGOS", "PROGRAMAS"];

// Variables de Estado
let currentSelectedCategory = "ALL";
let currentSearchQuery = "";
let currentSearchTypeFilter = "todo";
let activeItemForDownload = null;

// Elementos del DOM Cacheables
const DOM = {
    destacadosGrid: document.getElementById("destacados-grid"),
    recientesGrid: document.getElementById("recientes-grid"),
    searchInput: document.getElementById("main-search-input"),
    searchBtn: document.getElementById("search-action-btn"),
    searchSuggestions: document.getElementById("search-suggestions"),
    titlesCount: document.getElementById("titles-count"),
    statsTotalTitles: document.getElementById("stats-total-titles"),
    countGames: document.getElementById("count-games"),
    countTools: document.getElementById("count-tools"),
    searchFilterTabs: document.querySelectorAll(".filter-tab"),
    // Drawer
    hamburgerDrawer: document.getElementById("hamburger-drawer"),
    openDrawerBtn: document.getElementById("open-drawer-btn"),
    closeDrawerBtn: document.getElementById("close-drawer-btn"),
    drawerCategoriesList: document.getElementById("drawer-categories-list"),
    // Modales
    donationModal: document.getElementById("donation-modal"),
    downloadModal: document.getElementById("download-modal"),
    closeDonationBtn: document.getElementById("close-donation-btn"),
    dlCloseBtn: document.getElementById("dl-close"),
    // Triggers Donación
    drawerDonateTrigger: document.getElementById("drawer-donate-trigger"),
    footerDonateBtn: document.getElementById("footer-donate-btn")
};

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // Cargar categorías guardadas localmente
    const localCats = JSON.parse(localStorage.getItem("retro_categories") || "[]");
    localCats.forEach(cat => {
        if (!CATEGORIES_DATABASE.includes(cat)) {
            CATEGORIES_DATABASE.push(cat);
        }
    });

    renderCategoryButtons();
    updateCategoryAndSiteStats();
    renderContentGrids();
    setupEventListeners();
}

function updateCategoryAndSiteStats() {
    const totalTitles = PORTAL_DATABASE.length;
    const totalGames = PORTAL_DATABASE.filter(item => item.category === "JUEGOS").length;
    const totalTools = PORTAL_DATABASE.filter(item => item.category === "PROGRAMAS").length;

    if (DOM.titlesCount) DOM.titlesCount.textContent = totalTitles;
    if (DOM.statsTotalTitles) DOM.statsTotalTitles.textContent = totalTitles;
    if (DOM.countGames) DOM.countGames.textContent = totalGames;
    if (DOM.countTools) DOM.countTools.textContent = totalTools;
}

function renderCategoryButtons() {
    if (!DOM.drawerCategoriesList) return;

    let listHTML = `<li><button class="category-btn ${currentSelectedCategory === 'ALL' ? 'active' : ''}" data-category="ALL">✦ TODO</button></li>`;

    CATEGORIES_DATABASE.forEach(cat => {
        const isActive = currentSelectedCategory === cat ? 'active' : '';
        listHTML += `<li><button class="category-btn ${isActive}" data-category="${cat}">✦ ${cat}</button></li>`;
    });

    DOM.drawerCategoriesList.innerHTML = listHTML;

    const newCatBtns = DOM.drawerCategoriesList.querySelectorAll(".category-btn");
    newCatBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            newCatBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentSelectedCategory = btn.getAttribute("data-category");
            renderContentGrids();
        });
    });
}

function renderContentGrids() {
    const filteredData = PORTAL_DATABASE.filter(item => {
        if (currentSelectedCategory !== "ALL" && item.category !== currentSelectedCategory) {
            return false;
        }

        if (currentSearchTypeFilter === "juegos" && item.category !== "JUEGOS") {
            return false;
        }
        if (currentSearchTypeFilter === "progs" && item.category !== "PROGRAMAS") {
            return false;
        }

        if (currentSearchQuery.trim() !== "") {
            const query = currentSearchQuery.toLowerCase();
            const matchTitle = item.title.toLowerCase().includes(query);
            const matchDesc = item.description.toLowerCase().includes(query);
            const matchTags = item.tags.some(t => t.toLowerCase().includes(query));
            return matchTitle || matchDesc || matchTags;
        }

        return true;
    });

    const destacados = filteredData.filter(item => item.featured === true);
    const recientes = filteredData.filter(item => item.featured === false);

    if (DOM.destacadosGrid) {
        if (destacados.length === 0) {
            DOM.destacadosGrid.innerHTML = `
                <div class="pixel-box" style="grid-column: 1 / -1; text-align: center; color: var(--color-text-gray);">
                    [ NO SE ENCONTRARON DESTACADOS ]
                </div>
            `;
        } else {
            DOM.destacadosGrid.innerHTML = destacados.map(item => createCardHTML(item)).join('');
        }
    }

    if (DOM.recientesGrid) {
        if (recientes.length === 0) {
            DOM.recientesGrid.innerHTML = `
                <div class="pixel-box" style="grid-column: 1 / -1; text-align: center; color: var(--color-text-gray);">
                    [ NO SE ENCONTRARON TÍTULOS RECIENTES ]
                </div>
            `;
        } else {
            DOM.recientesGrid.innerHTML = recientes.map(item => createCardHTML(item)).join('');
        }
    }

    setupCardDownloadButtons();
}

function createCardHTML(item) {
    const stars = "⭐".repeat(item.rating) + "☆".repeat(5 - item.rating);
    const badgeText = item.category === "PROGRAMAS" ? "PROG" : "GAME";
    const badgeClass = item.category === "PROGRAMAS" ? "card-badge prog-badge" : "card-badge";

    return `
        <article class="pixel-card" data-id="${item.id}">
            <div class="card-img-container">
                <span class="${badgeClass}">${badgeText}</span>
                <span class="card-size-badge">${item.size}</span>
                <img class="card-img" src="${item.image}" alt="${item.title}" loading="lazy">
            </div>

            <div class="card-body-info">
                <div class="card-header-info">
                    <h3 class="card-title">${item.title}</h3>
                    <span class="card-version">${item.version}</span>
                </div>

                <div class="card-rating">${stars}</div>
                <p class="card-desc">${item.description}</p>

                <div class="card-tags">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>

            <div class="card-footer">
                <div class="card-downloads">
                    <span>📥</span> ${item.downloads}
                </div>
                <button class="dl-btn" data-action-id="${item.id}">OBTENER ENLACES</button>
            </div>
        </article>
    `;
}

function setupEventListeners() {
    if (DOM.searchInput) {
        DOM.searchInput.addEventListener("input", (e) => {
            currentSearchQuery = e.target.value;
            renderContentGrids();
            showSearchSuggestions(currentSearchQuery);
        });

        DOM.searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                currentSearchQuery = e.target.value;
                hideSuggestions();
                renderContentGrids();
            }
        });
    }

    if (DOM.searchBtn) {
        DOM.searchBtn.addEventListener("click", () => {
            if (DOM.searchInput) currentSearchQuery = DOM.searchInput.value;
            hideSuggestions();
            renderContentGrids();
        });
    }

    document.addEventListener("click", (e) => {
        if (DOM.searchInput && !DOM.searchInput.contains(e.target) && DOM.searchSuggestions && !DOM.searchSuggestions.contains(e.target)) {
            hideSuggestions();
        }
    });

    DOM.searchFilterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            DOM.searchFilterTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentSearchTypeFilter = tab.getAttribute("data-search-filter");
            renderContentGrids();
        });
    });

    if (DOM.openDrawerBtn) {
        DOM.openDrawerBtn.addEventListener("click", () => {
            if (DOM.hamburgerDrawer) DOM.hamburgerDrawer.classList.remove("hidden");
        });
    }

    if (DOM.closeDrawerBtn) {
        DOM.closeDrawerBtn.addEventListener("click", () => {
            if (DOM.hamburgerDrawer) DOM.hamburgerDrawer.classList.add("hidden");
        });
    }

    const openDonationModal = () => {
        if (DOM.donationModal) DOM.donationModal.classList.remove("hidden");
    };

    if (DOM.drawerDonateTrigger) DOM.drawerDonateTrigger.addEventListener("click", openDonationModal);
    if (DOM.footerDonateBtn) DOM.footerDonateBtn.addEventListener("click", openDonationModal);

    if (DOM.closeDonationBtn) {
        DOM.closeDonationBtn.addEventListener("click", () => {
            if (DOM.donationModal) DOM.donationModal.classList.add("hidden");
        });
    }

    if (DOM.dlCloseBtn) {
        DOM.dlCloseBtn.addEventListener("click", () => {
            if (DOM.downloadModal) DOM.downloadModal.classList.add("hidden");
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === DOM.donationModal) DOM.donationModal.classList.add("hidden");
        if (e.target === DOM.downloadModal) DOM.downloadModal.classList.add("hidden");
    });
}

function setupCardDownloadButtons() {
    const downloadBtns = document.querySelectorAll(".dl-btn");
    downloadBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const itemId = parseInt(btn.getAttribute("data-action-id"));
            openDownloadModal(itemId);
        });
    });
}

function showSearchSuggestions(query) {
    if (!DOM.searchSuggestions) return;

    if (query.trim() === "") {
        hideSuggestions();
        return;
    }

    const matches = PORTAL_DATABASE.filter(item => {
        if (currentSearchTypeFilter === "juegos" && item.category !== "JUEGOS") return false;
        if (currentSearchTypeFilter === "progs" && item.category !== "PROGRAMAS") return false;

        return item.title.toLowerCase().includes(query.toLowerCase());
    }).slice(0, 5);

    if (matches.length === 0) {
        DOM.searchSuggestions.innerHTML = `
            <div class="suggestion-item" style="color: var(--color-text-gray); cursor: default;">
                <span>No hay coincidencias en el catálogo...</span>
            </div>
        `;
    } else {
        DOM.searchSuggestions.innerHTML = matches.map(item => `
            <div class="suggestion-item" data-id="${item.id}">
                <span class="suggestion-title">🕹️ ${item.title}</span>
                <span class="suggestion-meta">${item.category} • ${item.version}</span>
            </div>
        `).join('');

        const items = DOM.searchSuggestions.querySelectorAll(".suggestion-item");
        items.forEach(item => {
            item.addEventListener("click", () => {
                const id = parseInt(item.getAttribute("data-id"));
                const match = PORTAL_DATABASE.find(x => x.id === id);
                if (match) {
                    if (DOM.searchInput) DOM.searchInput.value = match.title;
                    currentSearchQuery = match.title;
                    hideSuggestions();
                    renderContentGrids();
                    openDownloadModal(id);
                }
            });
        });
    }

    DOM.searchSuggestions.classList.remove("hidden");
}

function hideSuggestions() {
    if (DOM.searchSuggestions) {
        DOM.searchSuggestions.classList.add("hidden");
    }
}

function openDownloadModal(id) {
    const item = PORTAL_DATABASE.find(x => x.id === id);
    if (!item) return;

    activeItemForDownload = item;

    const dlTitle = document.getElementById("dl-title");
    const dlImage = document.getElementById("dl-image");
    const dlDesc = document.getElementById("dl-desc");
    const dlCategory = document.getElementById("dl-category");
    const dlVersion = document.getElementById("dl-version");
    const dlSize = document.getElementById("dl-size");

    const linkMega = document.getElementById("link-mega");
    const linkMediafire = document.getElementById("link-mediafire");
    const linkDrive = document.getElementById("link-drive");
    const linkDirect = document.getElementById("link-direct");

    if (dlTitle) dlTitle.textContent = `📥 ENLACES EXTERNOS: ${item.title}`;
    if (dlImage) dlImage.src = item.image;
    if (dlDesc) dlDesc.textContent = item.description;
    if (dlCategory) dlCategory.textContent = item.category;
    if (dlVersion) dlVersion.textContent = item.version;
    if (dlSize) dlSize.textContent = item.size;

    // Asignar URLs a los botones de espejo
    if (linkMega) linkMega.href = item.links.mega || "#";
    if (linkMediafire) linkMediafire.href = item.links.mediafire || "#";
    if (linkDrive) linkDrive.href = item.links.drive || "#";
    if (linkDirect) linkDirect.href = item.links.direct || "#";

    if (DOM.downloadModal) {
        DOM.downloadModal.classList.remove("hidden");
    }
}
