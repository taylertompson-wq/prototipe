/**
 * ==========================================================================
 * CH PORTAL RETRO - LÓGICA Y DATOS ESTÁTICOS (app.js)
 * ==========================================================================
 * Este archivo contiene los 3 arrays de datos estáticos fácilmente editables:
 * 1. BIBLIOTECA: Juegos y programas con sus respectivos enlaces de descarga.
 * 2. RESENAS: Análisis de experiencias en Roblox, Minecraft, Discord, etc.
 * 3. AVISOS: Comunicados y noticias del editor (foro simple estático).
 *
 * Además, contiene las funciones de renderizado, búsqueda en tiempo real y modal reutilizable.
 */

// ==========================================================================
// 1. BIBLIOTECA DE APPS (Juegos y Programas)
// ==========================================================================
const BIBLIOTECA = [
    {
        id: 1,
        title: "Cyberpunk 2099",
        category: "JUEGOS",
        version: "v2.1.0",
        size: "124.5 MB",
        rating: 5,
        downloads: "124.5K",
        description: "Explora una ciudad neón llena de crimen y secretos cibernéticos. Edición completa lista para jugar.",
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
        version: "v1.3.2",
        size: "89.2 MB",
        rating: 4,
        downloads: "89.2K",
        description: "La épica saga de rol pixelado continúa. Recorridos por mazmorras, dragones, espadas y magia antigua.",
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

// ==========================================================================
// 2. RESEÑAS (Roblox, Minecraft, Discord, etc.)
// ==========================================================================
const RESENAS = [
    {
        id: 1,
        title: "Mapa: Ciudad Fantasma",
        platform: "ROBLOX",
        rating: 5,
        image: "https://picsum.photos/id/1069/400/250",
        review: "Excelente mapa de rol con gráficos neón impresionantes, misiones secundarias divertidas y gran optimización.",
        link: "https://www.roblox.com"
    },
    {
        id: 2,
        title: "Servidor: Retrocraft SMP",
        platform: "MINECRAFT",
        rating: 5,
        image: "https://picsum.photos/id/1015/400/250",
        review: "Servidor Survival con textura personalizada de 8 bits, economía basada en esmeraldas y eventos de minijuegos semanales.",
        link: "https://minecraft.net"
    },
    {
        id: 3,
        title: "Comunidad: Chiptune Arcade",
        platform: "DISCORD",
        rating: 4,
        image: "https://picsum.photos/id/364/400/250",
        review: "Un servidor de Discord increíble para creadores de música de 8 bits y desarrolladores indie. Gran ambiente.",
        link: "https://discord.gg"
    }
];

// ==========================================================================
// 3. AVISOS / NOTICIAS (Foro Simple Estático)
// ==========================================================================
const AVISOS = [
    {
        id: 1,
        title: "¡Cyberpunk 2099 actualizado a v2.1.0!",
        date: "2026-08-23",
        category: "ACTUALIZACIÓN",
        content: "He subido la nueva versión de Cyberpunk 2099 con enlaces corregidos en MEGA y Google Drive. Incluye mejoras de rendimiento."
    },
    {
        id: 2,
        title: "Nueva sección de Reseñas disponible",
        date: "2026-08-20",
        category: "ANUNCIO",
        content: "Ahora puedes consultar reseñas de servidores de Minecraft y mapas de Roblox recomendados directamente en el portal."
    },
    {
        id: 3,
        title: "Bienvenido a CH Portal Retro",
        date: "2026-08-15",
        category: "NOTICIA",
        content: "Lanzamos oficialmente la biblioteca estática. Todos los enlaces son externos, verificados y libres de virus."
    }
];

// ==========================================================================
// FUNCIONES DE RENDERIZADO Y CONTROL
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    initPortal();
});

function initApp() {
    initPortal();
}

function initPortal() {
    renderBiblioteca(BIBLIOTECA);
    renderResenas();
    renderAvisos();
    setupSearch();
    setupModalEvents();
}

// --------------------------------------------------------------------------
// 1. Renderizar Biblioteca (Destacados y Recientes)
// --------------------------------------------------------------------------
function renderBiblioteca(itemsArray) {
    const destacadosGrid = document.getElementById("destacados-grid");
    const recientesGrid = document.getElementById("recientes-grid");

    if (!destacadosGrid || !recientesGrid) return;

    const destacados = itemsArray.filter(item => item.featured === true);
    const recientes = itemsArray.filter(item => item.featured === false);

    destacadosGrid.innerHTML = destacados.length === 0
        ? `<p style="grid-column: 1/-1; text-align:center; color:var(--color-text-gray);">[ No hay items coincidentes ]</p>`
        : destacados.map(item => createBibliotecaCardHTML(item)).join('');

    recientesGrid.innerHTML = recientes.length === 0
        ? `<p style="grid-column: 1/-1; text-align:center; color:var(--color-text-gray);">[ No hay items coincidentes ]</p>`
        : recientes.map(item => createBibliotecaCardHTML(item)).join('');

    setupDownloadButtons();
}

function createBibliotecaCardHTML(item) {
    const stars = "⭐".repeat(item.rating) + "☆".repeat(5 - item.rating);
    const badgeClass = item.category === "PROGRAMAS" ? "card-badge prog-badge" : "card-badge";
    const badgeText = item.category === "PROGRAMAS" ? "PROG" : "GAME";

    return `
        <article class="pixel-card">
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
                <button class="dl-btn" data-id="${item.id}">DESCARGAR</button>
            </div>
        </article>
    `;
}

// --------------------------------------------------------------------------
// 2. Renderizar Reseñas (Estilo de tarjeta consistente)
// --------------------------------------------------------------------------
function renderResenas() {
    const resenasGrid = document.getElementById("resenas-grid");
    if (!resenasGrid) return;

    resenasGrid.innerHTML = RESENAS.map(item => {
        const stars = "⭐".repeat(item.rating) + "☆".repeat(5 - item.rating);
        return `
            <article class="pixel-card">
                <div class="card-img-container">
                    <span class="card-badge platform-badge">${item.platform}</span>
                    <img class="card-img" src="${item.image}" alt="${item.title}" loading="lazy">
                </div>

                <div class="card-body-info">
                    <div class="card-header-info">
                        <h3 class="card-title">${item.title}</h3>
                    </div>

                    <div class="card-rating">${stars}</div>
                    <p class="card-desc" style="-webkit-line-clamp: 3; height: 70px;">${item.review}</p>
                </div>

                <div class="card-footer" style="margin-top: 15px;">
                    <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="pixel-btn" style="width:100%; font-size:10px;">🎮 VISITAR EXPERIENCIA</a>
                </div>
            </article>
        `;
    }).join('');
}

// --------------------------------------------------------------------------
// 3. Renderizar Avisos (Orden Cronológico Inverso)
// --------------------------------------------------------------------------
function renderAvisos() {
    const avisosContainer = document.getElementById("avisos-feed-container");
    if (!avisosContainer) return;

    // Ordenar de más reciente a más antiguo por fecha
    const sortedAvisos = [...AVISOS].sort((a, b) => new Date(b.date) - new Date(a.date));

    avisosContainer.innerHTML = sortedAvisos.map(aviso => `
        <article class="aviso-card">
            <div class="aviso-header">
                <h3 class="aviso-title">📢 ${aviso.title}</h3>
                <div class="aviso-meta">
                    <span class="aviso-cat-badge">${aviso.category}</span>
                    <span class="aviso-date">📅 ${aviso.date}</span>
                </div>
            </div>
            <p class="aviso-content">${aviso.content}</p>
        </article>
    `).join('');
}

// --------------------------------------------------------------------------
// 4. Buscador en Tiempo Real
// --------------------------------------------------------------------------
function setupSearch() {
    const searchInput = document.getElementById("main-search-input");
    const searchBtn = document.getElementById("search-action-btn");

    if (!searchInput) return;

    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        if (query === "") {
            renderBiblioteca(BIBLIOTECA);
            return;
        }

        const filtered = BIBLIOTECA.filter(item => {
            const matchTitle = item.title.toLowerCase().includes(query);
            const matchDesc = item.description.toLowerCase().includes(query);
            const matchTags = item.tags.some(t => t.toLowerCase().includes(query));
            const matchCategory = item.category.toLowerCase().includes(query);
            return matchTitle || matchDesc || matchTags || matchCategory;
        });

        renderBiblioteca(filtered);
    };

    searchInput.addEventListener("input", performSearch);
    if (searchBtn) searchBtn.addEventListener("click", performSearch);
}

// --------------------------------------------------------------------------
// 5. Modal Reutilizable de Descargas
// --------------------------------------------------------------------------
function setupDownloadButtons() {
    const dlBtns = document.querySelectorAll(".dl-btn");
    dlBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.getAttribute("data-id"));
            openDownloadModal(id);
        });
    });
}

function openDownloadModal(id) {
    const item = BIBLIOTECA.find(x => x.id === id);
    if (!item) return;

    const modal = document.getElementById("download-modal");
    const title = document.getElementById("modal-item-title");
    const linkMega = document.getElementById("link-mega");
    const linkMediafire = document.getElementById("link-mediafire");
    const linkDrive = document.getElementById("link-drive");
    const linkDirect = document.getElementById("link-direct");

    if (title) title.textContent = `📥 DESCARGAR: ${item.title.toUpperCase()}`;

    // Configurar enlaces externos en nueva pestaña
    if (linkMega) linkMega.href = item.links.mega || "#";
    if (linkMediafire) linkMediafire.href = item.links.mediafire || "#";
    if (linkDrive) linkDrive.href = item.links.drive || "#";
    if (linkDirect) linkDirect.href = item.links.direct || "#";

    if (modal) modal.classList.remove("hidden");
}

function setupModalEvents() {
    const modal = document.getElementById("download-modal");
    const closeBtn = document.getElementById("dl-close-btn");

    if (closeBtn && modal) {
        closeBtn.addEventListener("click", () => {
            modal.classList.add("hidden");
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
        }
    });
}
