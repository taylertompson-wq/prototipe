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
        title: "Angry Goy 1 CYBERNAZI",
        category: "JUEGOS",
        version: "v1.5.2",
        size: "20-60 MB.",
        rating: 5,
        downloads: "#",
        description: "Angry Goy (también conocido como Angry Goy: The Ethnic Cleansing Video Game) es un videojuego independiente de desplazamiento lateral de temática neonazi lanzado en enero de 2017 por Wheel Maker Studios.",
        caracteristicas: "Es un juego de acción de estilo arcade en 2D con avance lateral (side-scrolling).",
        graficos: "Emplea una estética pixelada de baja resolución que emula los sistemas de 8 y 16 bits.",
        sonora: "Utiliza música de estilo fashwave (una variante del synthwave electrónico con temáticas nacionalistas y de ultraderecha).",
        distribucion: "Fue lanzado originalmente como un software gratuito (freeware)",
        tags: ["RPG", "Open World", "Futurista"],
        image: "img/angry_goy_1_cybernazi.png",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/v0hyg5prtjeykcj/Angry_Goy_1_Cybernazy.rar/file",
        }
    },
    {
        id: 2,
        title: "Angry Goy 2",
        category: "JUEGOS",
        version: "v1.3.2",
        size: "89.2 MB",
        rating: 4,
        downloads: "#",
        description: "El juego está diseñado con una temática explícitamente racista, antisemita y homofóbica",
        tags: ["RPG", "Pixel", "Aventura"],
        image: "img/angry_goy_2_cybernazi.jpg",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/vbfoswr3gu19kj2/Angry_Goy_II_Roflcopter.7z/file",
        }
    },
    {
        id: 3,
        title: "Pryromaniac",
        category: "JUEGOS",
        version: "v1.0.5",
        size: "210.1 MB",
        rating: 5,
        downloads: "210.1K",
        description: "Inspirado en los famosos juegos cy of fear y silent hill Controlas a Nikolas Rendl, un joven de 20 años que despierta sin memoria clara en una ciudad lúgubre, abandonada y agobiante.",
        tags: ["Peleas", "Arcade", "Multijugador"],
        image: "img/pryromaniac.jpg",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/47vx9gru347fwow/Pyromaniac.7z/file",
        }
    },
    {
        id: 4,
        title: "Magness Project Nexus 2",
        category: "JUEGOS",
        version: "v4.0.0",
        size: "55.7 MB",
        rating: 4,
        downloads: "55.7K",
        description: "Mazmorra procedural infinita con muerte permanente (permadeath). Cada run es única y desafiante.",
        tags: ["Roguelike", "Pixel", "Indie"],
        image: "img/madness_prow2.jpg",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/1lquzcmfsvonuls/Madness_Project_Nexus_2.7z/file",
        }
    },
     {
        id: 5,
        title: "OTXO",
        category: "JUEGOS",
        version: "v1.5.2",
        size: "20-60 MB.",
        rating: 5,
        downloads: "#",
        description: "violento videojuego de acción y disparos con perspectiva cenital (vista desde arriba) y mecánicas de tipo roguelite, desarrollado por Lateralis Heavy Industries. Su jugabilidad frenética y oscura recuerda a la de sagas como Hotline Miami",
        caracteristicas: "Es un juego de acción de estilo arcade en 2D con avance lateral (side-scrolling).",
        graficos: "Emplea una estética pixelada de baja resolución que emula los sistemas de 8 y 16 bits.",
        sonora: "Utiliza música de estilo fashwave (una variante del synthwave electrónico con temáticas nacionalistas y de ultraderecha).",
        distribucion: "Fue lanzado originalmente como un software gratuito (freeware)",
        tags: ["RPG", "Open World", "Futurista"],
        image: "img/OTXO.png",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/f6uab49zmvw7a3g/OTXO.7z/file",
        }
    },
     {
        id: 6,
        title: "Undertale",
        category: "JUEGOS",
        version: "v1.5.2",
        size: "20-60 MB.",
        rating: 5,
        downloads: "#",
        description: "videojuego de rol (RPG) independiente en 2D, lanzado en 2015 y creado por el desarrollador estadounidense Toby Fox. En el juego, controlas a un niño humano que cae a un mundo subterráneo llamado el Subsuelo, habitado por monstruos que fueron exiliados allí tras perder una guerra contra la humanidad. El objetivo principal es encontrar el camino de regreso a la superficie.",
        caracteristicas: "Mecánica de misericordia: A diferencia de los RPG tradicionales, puedes elegir no matar a los enemigos. Tienes la opción de hablar, actuar o usar la piedad para resolver los encuentros pacíficamente. Sistema de combate: Durante los turnos de los enemigos, controlas un pequeño corazón en una esquina y debes esquivar ataques en tiempo real con un estilo inspirado en los juegos bullet hell.",
        graficos: "Emplea una estética pixelada de baja resolución que emula los sistemas de 8 y 16 bits.",
        sonora: "Utiliza música de estilo fashwave (una variante del synthwave electrónico con temáticas nacionalistas y de ultraderecha).",
        distribucion: "Fue lanzado originalmente como un software gratuito (freeware)",
        tags: ["RPG", "Open World", "Futurista"],
        image: "img/Undertale.png",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/b18vm62num0l9pg/Undertale.7z/file",
        }
    },
     {
        id: 7,
        title: "Deltarune",
        category: "JUEGOS",
        version: "v1.5.2",
        size: "716 MB.",
        rating: 5,
        downloads: "#",
        description: "Es un videojuego de rol y fantasía por episodios creado por el desarrollador independiente Toby Fox. Ambientado en un mundo paralelo a Undertale, sigues a Kris, un adolescente humano que viaja junto a Susie y Ralsei a Mundos Oscuros para sellar fuentes de caos y mantener el equilibrio.",
        caracteristicas: "Es un juego de acción de estilo arcade en 2D con avance lateral (side-scrolling).",
        graficos: "Emplea una estética pixelada de baja resolución que emula los sistemas de 8 y 16 bits.",
        sonora: "Utiliza música de estilo fashwave (una variante del synthwave electrónico con temáticas nacionalistas y de ultraderecha).",
        distribucion: "Fue lanzado originalmente como un software gratuito (freeware)",
        tags: ["RPG", "Open World", "Futurista"],
        image: "img/Deltarune.jpg",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/iegvenqc8qtv324/DELTARUNE.7z/file",
        }
    },
     {
        id: 8,
        title: "Undertale Yellow",
        category: "JUEGOS",
        version: "v1.5.2",
        size: "20-60 MB.",
        rating: 5,
        downloads: "#",
        description: "Es un videojuego de rol y aventura creado por fans como una precuela oficial del aclamado título Undertale. El juego sigue a Clover, un niño humano con el Alma Amarilla (que representa la Justicia), quien cae al Subsuelo buscando averiguar el destino de otros humanos desaparecidos.",
        caracteristicas: "Es un juego de acción de estilo arcade en 2D con avance lateral (side-scrolling).",
        graficos: "Emplea una estética pixelada de baja resolución que emula los sistemas de 8 y 16 bits.",
        sonora: "Utiliza música de estilo fashwave (una variante del synthwave electrónico con temáticas nacionalistas y de ultraderecha).",
        distribucion: "Fue lanzado originalmente como un software gratuito (freeware)",
        tags: ["RPG", "Open World", "Futurista"],
        image: "img/Undertale_Yellow.png",
        featured: true,
        links: {
            mediafire: "https://www.mediafire.com/file/x2i4bcv7588dsr4/undertale_yellow.7z/file",
        }
    },





    {
        id: 9,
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
        id: 10,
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
        id: 11,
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
        id: 12,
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
        title: "vacio",
        platform: "ROBLOX",
        rating: 5,
        image: "#",
        review: "Excelente mapa de rol con gráficos neón impresionantes, misiones secundarias divertidas y gran optimización.",
        link: "https://www.roblox.com"
    },
    {
        id: 2,
        title: "vacio",
        platform: "MINECRAFT",
        rating: 5,
        image: "#",
        review: "Servidor Survival con textura personalizada de 8 bits, economía basada en esmeraldas y eventos de minijuegos semanales.",
        link: "https://minecraft.net"
    },
    {
        id: 3,
        title: "vacio",
        platform: "DISCORD",
        rating: 4,
        image: "#",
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
        title: "¡Actualizacion disponible!",
        date: "2026-08-23",
        category: "ACTUALIZACIÓN",
        content: "Nueva comunidad en discord."
    },
    {
        id: 2,
        title: "¡Actualizacion disponible!",
        date: "2026-08-23",
        category: "ACTUALIZACIÓN",
        content: "Nueva comunidad en discord." },
    {
        id: 3,
        title: "¡Actualizacion disponible!",
        date: "2026-08-23",
        category: "ACTUALIZACIÓN",
        content: "Nueva comunidad en discord." },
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

// 4. Modal de Donaciones - Versión mejorada
document.addEventListener('DOMContentLoaded', function() {
    const donationTrigger = document.getElementById('donation-trigger');
    const donationModal = document.getElementById('donation-modal');
    const closeModalBtn = document.getElementById('close-donation-modal');

    // Función para abrir el modal
    function openDonationModal() {
        if (donationModal) {
            donationModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevenir scroll
        }
    }

    // Función para cerrar el modal
    function closeDonationModal() {
        if (donationModal) {
            donationModal.classList.add('hidden');
            document.body.style.overflow = 'auto'; // Restaurar scroll
        }
    }

    // Abrir modal al hacer click en el botón
    if (donationTrigger) {
        donationTrigger.addEventListener('click', openDonationModal);
    }

    // Cerrar modal al hacer click en la X
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeDonationModal);
    }

    // Cerrar modal al hacer click fuera del contenido
    if (donationModal) {
        donationModal.addEventListener('click', function(event) {
            if (event.target === donationModal) {
                closeDonationModal();
            }
        });
    }

    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && donationModal && !donationModal.classList.contains('hidden')) {
            closeDonationModal();
        }
    });
});