/**
 * ==========================================================================
 * CH PORTAL RETRO - LÓGICA Y DATOS ESTÁTICOS (app.js)
 * ==========================================================================
 * Este archivo contiene los arrays de datos estáticos para las 5 secciones:
 * 1. BIBLIOTECA: Catálogo general de juegos y software retro.
 * 2. FLASH: Juegos de la era Flash para jugar o descargar.
 * 3. ROBLOX: Experiencias, mapas, scripts y elementos de Roblox.
 * 4. APP: Aplicaciones y herramientas de uso cotidiano (diseño, audio, etc.).
 * 5. COMUNIDAD: Servidores de Discord, alianzas y proyectos independientes.
 *
 * Además, incluye el renderizado modular, buscador y el modal detallado de descarga.
 */

// ==========================================================================
// 1. DATOS ESTÁTICOS DE LAS SECCIONES
// ==========================================================================

// BIBLIOTECA GENERAL DE JUEGOS Y PROGRAMAS
const BIBLIOTECA = [
    {
        id: 1,
        title: "Angry Goy 1 CYBERNAZI",
        category: "JUEGOS",
        version: "v1.5.2",
        size: "20-60 MB",
        rating: 5,
        downloads: "12.4K",
        description: "Angry Goy es un videojuego independiente de desplazamiento lateral de estilo retro arcade en 2D lanzado por Wheel Maker Studios.",
        caracteristicas: "Acción de estilo arcade en 2D con avance lateral (side-scrolling) y ritmo rápido.",
        graficos: "Estética pixelada de 16-bits neón de alta fidelidad.",
        sonora: "Banda sonora estilo synthwave / fashwave chiptune de ritmo frenético.",
        tags: ["Arcade", "Pixel Art", "Side-Scroller"],
        image: "img/angry_goy_1_cybernazi.png",
        screenshots: ["img/angry_goy_1_cybernazi.png", "img/angry_goy_2_cybernazi.jpg"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/v0hyg5prtjeykcj/Angry_Goy_1_Cybernazy.rar/file",
            android: null
        }
    },
    {
        id: 2,
        title: "Angry Goy 2",
        category: "JUEGOS",
        version: "v1.3.2",
        size: "89.2 MB",
        rating: 4,
        downloads: "8.9K",
        description: "Secuela directa con mecánicas ampliadas, nuevos niveles de plataformas arcade y sprites renovados.",
        caracteristicas: "Múltiples personajes jugables y selección de armas chiptune.",
        graficos: "Sprites pixel art detallados de 16 bits.",
        sonora: "Efectos de sonido arcade clásicos y música chiptune.",
        tags: ["Action", "Retro", "Arcade"],
        image: "img/angry_goy_2_cybernazi.jpg",
        screenshots: ["img/angry_goy_2_cybernazi.jpg", "img/angry_goy_1_cybernazi.png"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/vbfoswr3gu19kj2/Angry_Goy_II_Roflcopter.7z/file",
            android: null
        }
    },
    {
        id: 3,
        title: "Pyromaniac",
        category: "JUEGOS",
        version: "v1.0.5",
        size: "210.1 MB",
        rating: 5,
        downloads: "210.1K",
        description: "Inspirado en títulos de supervivencia y terror psicológico retro como Cry of Fear y Silent Hill. Controlas a Nikolas Rendl en una ciudad abandona y opresiva.",
        caracteristicas: "Atmósfera agobiante, acertijos ambientales y combate tenso.",
        graficos: "Gráficos estilo retro PSX / retro 3D de baja resolución.",
        sonora: "Diseño de sonido inmersivo con efectos binaurales y música oscura.",
        tags: ["Terror", "Supervivencia", "Retro 3D"],
        image: "img/pryromaniac.jpg",
        screenshots: ["img/pryromaniac.jpg"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/47vx9gru347fwow/Pyromaniac.7z/file",
            android: null
        }
    },
    {
        id: 4,
        title: "Madness Project Nexus 2",
        category: "JUEGOS",
        version: "v4.0.0",
        size: "55.7 MB",
        rating: 4,
        downloads: "55.7K",
        description: "Acción desenfrenada inspirada en la clásica serie Madness Combat. Mazmorras y enfrentamientos tácticos en 2.5D.",
        caracteristicas: "Armamento masivo, física de combate activa y personalización de equipo.",
        graficos: "Estilo visual fiel a las animaciones Flash de Krinkels.",
        sonora: "Música industrial/metal sintetizada de alta intensidad.",
        tags: ["Acción", "Madness", "Shooter"],
        image: "img/madness_prow2.jpg",
        screenshots: ["img/madness_prow2.jpg"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/1lquzcmfsvonuls/Madness_Project_Nexus_2.7z/file",
            android: null
        }
    },
    {
        id: 5,
        title: "OTXO",
        category: "JUEGOS",
        version: "v1.5.2",
        size: "45.0 MB",
        rating: 5,
        downloads: "34.2K",
        description: "Violento juego de acción y disparos cenital roguelite desarrollado por Lateralis Heavy Industries. Jugabilidad frenética reminiscent a Hotline Miami.",
        caracteristicas: "Más de 150 habilidades/bebidas especiales, cámara cenital y tiempo bala.",
        graficos: "Paleta monocromática con acentos neón en pixel art brutalista.",
        sonora: "Banda sonora de música electrónica / techno industrial de ritmo vertiginoso.",
        tags: ["Roguelite", "Top-Down", "Acción"],
        image: "img/OTXO.png",
        screenshots: ["img/OTXO.png"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/f6uab49zmvw7a3g/OTXO.7z/file",
            android: "https://www.mediafire.com/file/f6uab49zmvw7a3g/OTXO.7z/file"
        }
    },
    {
        id: 6,
        title: "Undertale",
        category: "JUEGOS",
        version: "v1.0.8",
        size: "125 MB",
        rating: 5,
        downloads: "500K",
        description: "El aclamado RPG de Toby Fox donde no tienes que destruir a nadie. Explora el Subsuelo lleno de monstruos memorables.",
        caracteristicas: "Sistema de combate único combina esquivar balas (bullet-hell) con opciones pacíficas.",
        graficos: "Estética retro inspirada en los RPGs de 8-bits de la era NES/SNES.",
        sonora: "Composición sonora legendaria de Toby Fox en chiptune.",
        tags: ["RPG", "Indie", "Historia"],
        image: "img/Undertale.png",
        screenshots: ["img/Undertale.png"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/b18vm62num0l9pg/Undertale.7z/file",
            android: "https://www.mediafire.com/file/b18vm62num0l9pg/Undertale.7z/file"
        }
    },
    {
        id: 7,
        title: "Deltarune",
        category: "JUEGOS",
        version: "v1.1.0",
        size: "716 MB",
        rating: 5,
        downloads: "320K",
        description: "Juego de rol episódico por Toby Fox. Acompaña a Kris, Susie y Ralsei en su viaje por el Mundo Oscuro.",
        caracteristicas: "Sistema de grupo, ataques combinados y múltiples capítulos interactivos.",
        graficos: "Pixel art de 16-bits vibrantemente coloreado con animaciones fluidas.",
        sonora: "Banda sonora orquestal y chiptune electrizante.",
        tags: ["RPG", "Episódico", "Aventura"],
        image: "img/Deltarune.jpg",
        screenshots: ["img/Deltarune.jpg"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/iegvenqc8qtv324/DELTARUNE.7z/file",
            android: null
        }
    },
    {
        id: 8,
        title: "Undertale Yellow",
        category: "JUEGOS",
        version: "v1.1.2",
        size: "240 MB",
        rating: 5,
        downloads: "150K",
        description: "Fangame completo y oficial que sirve como precuela de Undertale, protagonizado por Clover y el alma de la Justicia.",
        caracteristicas: "Nuevas áreas del Subsuelo, jefes desafiantes y rutas múltiples (Pacifista, Genocida, Neutral).",
        graficos: "Fiel recreación pixel art de alta precisión al estilo del juego original.",
        sonora: "Más de 100 temas chiptune originales compuestos por la comunidad.",
        tags: ["Fangame", "RPG", "Precuela"],
        image: "img/Undertale_Yellow.png",
        screenshots: ["img/Undertale_Yellow.png"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com/file/x2i4bcv7588dsr4/undertale_yellow.7z/file",
            android: null
        }
    }
];

// COLECCIÓN DE JUEGOS FLASH
const FLASH = [
    {
        id: 101,
        title: "Gun Mayhem 2",
        category: "FLASH",
        version: "v1.0 Flash",
        size: "15 MB",
        rating: 5,
        downloads: "88K",
        description: "Uno de los brawlers de plataformas más populares de la era Flash. Batallas de hasta 4 jugadores con un arsenal masivo.",
        caracteristicas: "Modo campaña, desafíos personalizados y partidas multijugador local.",
        graficos: "Estilo dibujo animado en vector característico de los años 2010.",
        sonora: "Efectos explosivos y música de acción de ritmo rápido.",
        tags: ["Flash", "Plataformas", "Multijugador"],
        image: "img/angry_goy_1_cybernazi.png",
        screenshots: ["img/angry_goy_1_cybernazi.png"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com",
            online: "https://www.flashgames.com"
        }
    },
    {
        id: 102,
        title: "Super Smash Flash 2",
        category: "FLASH",
        version: "v1.3.1",
        size: "512 MB",
        rating: 5,
        downloads: "420K",
        description: "El fan game definitivo de Super Smash Bros desarrollado en Flash por McLeodGaming.",
        caracteristicas: "Elenco de más de 40 personajes de Nintendo, anime e indies.",
        graficos: "Pixel art de 16 y 32 bits meticulosamente animado a mano.",
        sonora: "Remixes chiptune de temas icónicos de videojuegos.",
        tags: ["Peleas", "Smash", "Flash"],
        image: "img/OTXO.png",
        screenshots: ["img/OTXO.png"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com",
            online: null
        }
    }
];

// COLECCIÓN DE ROBLOX & ELEMENTOS
const ROBLOX = [
    {
        id: 201,
        title: "99 Noches en la Selva",
        category: "ROBLOX",
        version: "v2.1",
        size: "Roblox Place",
        rating: 5,
        downloads: "45K",
        description: "Experiencia de supervivencia y misterio en Roblox. Explora campamentos antiguos y sobrevive a los peligros nocturnos.",
        caracteristicas: "Ciclo día/noche dinámico, inventario de recursos y misiones cooperativas.",
        graficos: "Construcción detallada de bloques retro con iluminación neón.",
        sonora: "Ambiente nocturno con efectos de bosque y tensión.",
        tags: ["Roblox", "Supervivencia", "Coop"],
        image: "img/pryromaniac.jpg",
        screenshots: ["img/pryromaniac.jpg"],
        featured: true,
        links: {
            pc: "https://www.roblox.com",
            android: "https://www.roblox.com"
        }
    }
];

// APLICACIONES Y UTILIDADES GENERALES
const APP = [
    {
        id: 301,
        title: "Procreate Pixel Suite",
        category: "APPS",
        version: "v5.2",
        size: "45 MB",
        rating: 5,
        downloads: "95K",
        description: "Paquete de pinceles, paletas de colores retro y plantillas de grillas optimizadas para crear Pixel Art.",
        caracteristicas: "Pinceles pixel-perfect de 8px, 16px y 32px con soporte de capas.",
        graficos: "Interfaz adaptada con temas neón retro.",
        sonora: "N/A",
        tags: ["Diseño", "Pixel Art", "Utilidades"],
        image: "img/D950773.png",
        screenshots: ["img/D950773.png"],
        featured: true,
        links: {
            pc: "https://www.mediafire.com",
            android: "https://www.mediafire.com"
        }
    }
];

// COMUNIDADES, ALIANZAS Y PUBLICIDAD
const COMUNIDAD = [
    {
        id: 401,
        title: "Retrov-CH Discord Oficial",
        category: "DISCORD",
        version: "Oficial",
        rating: 5,
        image: "img/D950773.png",
        description: "Servidor oficial de Discord de Retrov-CH. Comparte hallazgos retro, juegos indie, mods y conversatorios.",
        link: "https://discord.gg/EZRuNKCbJ"
    },
    {
        id: 402,
        title: "Sombrero Studios",
        category: "COMUNIDAD",
        version: "Aliado",
        rating: 5,
        image: "img/D950773.png",
        description: "Comunidad aliada de desarrolladores independientes y creadores de contenido retro.",
        link: "https://discord.gg/EZRuNKCbJ"
    }
];

// ==========================================================================
// 2. CONFIGURACIÓN DE PAGINACIÓN Y ORDENAMIENTO ALFABÉTICO
// ==========================================================================

// Constante que define el número máximo de elementos a mostrar por página (9 por cuadrícula)
const ITEMS_PER_PAGE = 9;

// Objeto global para mantener el número de página actual de cada catálogo
const currentPages = {
    biblioteca: 1,
    flash: 1,
    roblox: 1,
    app: 1
};

// Función helper para ordenar un array de elementos alfabéticamente por título
function sortAlphabetically(itemsArray) {
    if (!Array.isArray(itemsArray)) return itemsArray;
    return itemsArray.sort((a, b) => {
        const titleA = (a.title || "").toLowerCase();
        const titleB = (b.title || "").toLowerCase();
        return titleA.localeCompare(titleB, 'es', { sensitivity: 'base' });
    });
}

// INICIALIZACIÓN DEL PORTAL AL CARGAR EL DOM
document.addEventListener("DOMContentLoaded", () => {
    initPortal();
});

function initPortal() {
    // Ordenar automáticamente los datos de todas las secciones de manera alfabética A-Z
    sortAlphabetically(BIBLIOTECA);
    sortAlphabetically(FLASH);
    sortAlphabetically(ROBLOX);
    sortAlphabetically(APP);
    sortAlphabetically(COMUNIDAD);

    // Renderizar vistas con paginación
    renderBiblioteca(BIBLIOTECA, currentPages.biblioteca);
    renderFlash(FLASH, currentPages.flash);
    renderRoblox(ROBLOX, currentPages.roblox);
    renderApp(APP, currentPages.app);
    renderComunidad(COMUNIDAD);

    // Inicializar listeners del buscador y modales
    setupSearch();
    setupModalEvents();
}

// Helper para obtener todos los items de descarga combinados
function getAllItems() {
    return [...BIBLIOTECA, ...FLASH, ...ROBLOX, ...APP];
}

// --------------------------------------------------------------------------
// RENDERIZADORES DE VISTAS Y CONTROLES DE PAGINACIÓN PIXEL
// --------------------------------------------------------------------------

/**
 * Renderiza la sección Biblioteca con paginación y ordenamiento alfabético.
 * @param {Array} itemsArray - Lista de objetos a renderizar.
 * @param {number} page - Número de página actual.
 */
function renderBiblioteca(itemsArray, page = 1) {
    const grid = document.getElementById("destacados-grid");
    if (!grid) return;

    // Asegurar ordenamiento alfabético
    const sortedItems = sortAlphabetically([...itemsArray]);
    const totalPages = Math.ceil(sortedItems.length / ITEMS_PER_PAGE) || 1;
    if (page > totalPages) page = totalPages;
    if (page < 1) page = 1;
    currentPages.biblioteca = page;

    // Obtener los 9 elementos correspondientes a la página actual
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const paginatedItems = sortedItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    grid.innerHTML = paginatedItems.length === 0
        ? `<p class="no-items-msg">[ No hay elementos coincidentes ]</p>`
        : paginatedItems.map(item => createStandardCardHTML(item)).join('');

    // Renderizar o actualizar los botones de paginación retro
    renderPaginationControls("biblioteca-pagination", totalPages, page, (newPage) => {
        renderBiblioteca(sortedItems, newPage);
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    setupDownloadButtons();
}

/**
 * Renderiza la sección Flash con paginación y ordenamiento alfabético.
 * @param {Array} itemsArray - Lista de juegos Flash.
 * @param {number} page - Número de página actual.
 */
function renderFlash(itemsArray, page = 1) {
    const grid = document.getElementById("flash-grid");
    if (!grid) return;

    const sortedItems = sortAlphabetically([...itemsArray]);
    const totalPages = Math.ceil(sortedItems.length / ITEMS_PER_PAGE) || 1;
    if (page > totalPages) page = totalPages;
    if (page < 1) page = 1;
    currentPages.flash = page;

    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const paginatedItems = sortedItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    grid.innerHTML = paginatedItems.length === 0
        ? `<p class="no-items-msg">[ No hay juegos Flash coincidentes ]</p>`
        : paginatedItems.map(item => createStandardCardHTML(item)).join('');

    renderPaginationControls("flash-pagination", totalPages, page, (newPage) => {
        renderFlash(sortedItems, newPage);
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    setupDownloadButtons();
}

/**
 * Renderiza la sección Roblox con paginación y ordenamiento alfabético.
 * @param {Array} itemsArray - Lista de experiencias de Roblox.
 * @param {number} page - Número de página actual.
 */
function renderRoblox(itemsArray, page = 1) {
    const grid = document.getElementById("roblox-grid");
    if (!grid) return;

    const sortedItems = sortAlphabetically([...itemsArray]);
    const totalPages = Math.ceil(sortedItems.length / ITEMS_PER_PAGE) || 1;
    if (page > totalPages) page = totalPages;
    if (page < 1) page = 1;
    currentPages.roblox = page;

    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const paginatedItems = sortedItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    grid.innerHTML = paginatedItems.length === 0
        ? `<p class="no-items-msg">[ No hay experiencias de Roblox coincidentes ]</p>`
        : paginatedItems.map(item => createStandardCardHTML(item)).join('');

    renderPaginationControls("roblox-pagination", totalPages, page, (newPage) => {
        renderRoblox(sortedItems, newPage);
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    setupDownloadButtons();
}

/**
 * Renderiza la sección de Aplicaciones con paginación y ordenamiento alfabético.
 * @param {Array} itemsArray - Lista de aplicaciones.
 * @param {number} page - Número de página actual.
 */
function renderApp(itemsArray, page = 1) {
    const grid = document.getElementById("app-grid");
    if (!grid) return;

    const sortedItems = sortAlphabetically([...itemsArray]);
    const totalPages = Math.ceil(sortedItems.length / ITEMS_PER_PAGE) || 1;
    if (page > totalPages) page = totalPages;
    if (page < 1) page = 1;
    currentPages.app = page;

    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const paginatedItems = sortedItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    grid.innerHTML = paginatedItems.length === 0
        ? `<p class="no-items-msg">[ No hay aplicaciones coincidentes ]</p>`
        : paginatedItems.map(item => createStandardCardHTML(item)).join('');

    renderPaginationControls("app-pagination", totalPages, page, (newPage) => {
        renderApp(sortedItems, newPage);
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    setupDownloadButtons();
}

/**
 * Genera el componente de paginación retro con flechas de píxel y botones numéricos.
 * @param {string} containerId - ID del elemento HTML donde se insertará la paginación.
 * @param {number} totalPages - Total de páginas disponibles.
 * @param {number} currentPage - Página seleccionada actualmente.
 * @param {function} onPageChange - Callback ejecutado al cambiar de página.
 */
function renderPaginationControls(containerId, totalPages, currentPage, onPageChange) {
    let container = document.getElementById(containerId);
    if (!container) return;

    // Si solo hay 1 página o no hay elementos, se renderiza una paginación compacta o deshabilitada
    let buttonsHTML = '';

    // Botón de Retroceder (Flecha Píxel Izquierda)
    const prevDisabled = currentPage <= 1 ? 'disabled' : '';
    buttonsHTML += `<button class="pixel-btn pagination-btn page-arrow ${prevDisabled}" data-page="${currentPage - 1}" ${prevDisabled}>◀</button>`;

    // Botones Numéricos de Páginas
    for (let i = 1; i <= totalPages; i++) {
        const activeClass = i === currentPage ? 'active' : '';
        buttonsHTML += `<button class="pixel-btn pagination-btn page-num ${activeClass}" data-page="${i}">${i}</button>`;
    }

    // Botón de Avanzar (Flecha Píxel Derecha)
    const nextDisabled = currentPage >= totalPages ? 'disabled' : '';
    buttonsHTML += `<button class="pixel-btn pagination-btn page-arrow ${nextDisabled}" data-page="${currentPage + 1}" ${nextDisabled}>▶</button>`;

    container.innerHTML = `
        <div class="pixel-pagination-box">
            ${buttonsHTML}
        </div>
    `;

    // Asignar eventos click a los botones de paginación
    const paginationBtns = container.querySelectorAll(".pagination-btn");
    paginationBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            if (btn.hasAttribute("disabled")) return;
            const targetPage = parseInt(btn.getAttribute("data-page"));
            if (!isNaN(targetPage) && targetPage !== currentPage && targetPage >= 1 && targetPage <= totalPages) {
                onPageChange(targetPage);
            }
        });
    });
}

function renderComunidad(itemsArray) {
    const grid = document.getElementById("comunidad-grid");
    if (!grid) return;

    grid.innerHTML = itemsArray.map(item => `
        <article class="pixel-card community-card">
            <div class="card-img-container">
                <span class="card-badge platform-badge">${item.category}</span>
                <img class="card-img" src="${item.image}" alt="${item.title}" loading="lazy">
            </div>

            <div class="card-body-info">
                <div class="card-header-info">
                    <h3 class="card-title">${item.title}</h3>
                </div>
                <div class="card-rating">⭐⭐⭐⭐⭐</div>
                <p class="card-desc">${item.description}</p>
            </div>

            <div class="card-footer" style="margin-top: 15px;">
                <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="pixel-btn" style="width:100%;">💬 UNIRSE / VISITAR</a>
            </div>
        </article>
    `).join('');
}

// Plantilla de Tarjeta Estándar
function createStandardCardHTML(item) {
    const stars = "⭐".repeat(item.rating) + "☆".repeat(5 - item.rating);
    const badgeClass = item.category === "PROGRAMAS" || item.category === "APPS" ? "card-badge prog-badge" : "card-badge";

    return `
        <article class="pixel-card">
            <div class="card-img-container">
                <span class="${badgeClass}">${item.category}</span>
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
                    ${(item.tags || []).map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>

            <div class="card-footer">
                <div class="card-downloads">
                    <span>📥</span> ${item.downloads || "#"}
                </div>
                <button class="dl-btn pixel-btn" data-id="${item.id}">🔍 VER / DESCARGAR</button>
            </div>
        </article>
    `;
}

// --------------------------------------------------------------------------
// 3. BUSCADOR EN TIEMPO REAL
// --------------------------------------------------------------------------
function setupSearch() {
    const searchInput = document.getElementById("main-search-input");
    const searchBtn = document.getElementById("search-action-btn");

    if (!searchInput) return;

    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();

        if (document.getElementById("destacados-grid")) {
            const filtered = BIBLIOTECA.filter(i => matchItem(i, query));
            renderBiblioteca(filtered, 1);
        } else if (document.getElementById("flash-grid")) {
            const filtered = FLASH.filter(i => matchItem(i, query));
            renderFlash(filtered, 1);
        } else if (document.getElementById("roblox-grid")) {
            const filtered = ROBLOX.filter(i => matchItem(i, query));
            renderRoblox(filtered, 1);
        } else if (document.getElementById("app-grid")) {
            const filtered = APP.filter(i => matchItem(i, query));
            renderApp(filtered, 1);
        }
    };

    searchInput.addEventListener("input", performSearch);
    if (searchBtn) searchBtn.addEventListener("click", performSearch);
}

function matchItem(item, query) {
    if (query === "") return true;
    const matchTitle = item.title.toLowerCase().includes(query);
    const matchDesc = item.description.toLowerCase().includes(query);
    const matchTags = (item.tags || []).some(t => t.toLowerCase().includes(query));
    const matchCategory = item.category.toLowerCase().includes(query);
    return matchTitle || matchDesc || matchTags || matchCategory;
}

// --------------------------------------------------------------------------
// 4. ENHANCED DETAILED ITEM MODAL (Vista Detallada con Capturas y Opciones)
// --------------------------------------------------------------------------
function setupDownloadButtons() {
    const dlBtns = document.querySelectorAll(".dl-btn");
    dlBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.getAttribute("data-id"));
            openDetailedModal(id);
        });
    });
}

function openDetailedModal(id) {
    const all = getAllItems();
    const item = all.find(x => x.id === id);
    if (!item) return;

    const modal = document.getElementById("download-modal");
    const modalTitle = document.getElementById("modal-item-title");
    const modalBody = document.getElementById("modal-detail-body");

    if (!modal || !modalBody) return;

    if (modalTitle) {
        modalTitle.textContent = `🕹️ ${item.title.toUpperCase()} (${item.version})`;
    }

    const stars = "⭐".repeat(item.rating) + "☆".repeat(5 - item.rating);
    const screenshots = item.screenshots && item.screenshots.length > 0 ? item.screenshots : [item.image];

    // Generar enlaces de descarga por plataforma
    const pcLink = item.links && item.links.pc
        ? `<a href="${item.links.pc}" target="_blank" rel="noopener noreferrer" class="pixel-btn btn-platform btn-pc">💻 DESCARGAR PARA PC (MediaFire / Directo)</a>`
        : `<button class="pixel-btn btn-disabled" disabled>💻 PC: NO DISPONIBLE</button>`;

    const androidLink = item.links && item.links.android
        ? `<a href="${item.links.android}" target="_blank" rel="noopener noreferrer" class="pixel-btn btn-platform btn-android">📱 DESCARGAR PARA ANDROID (APK)</a>`
        : `<button class="pixel-btn btn-disabled" disabled>📱 ANDROID: NO DISPONIBLE</button>`;

    const onlineLink = item.links && item.links.online
        ? `<a href="${item.links.online}" target="_blank" rel="noopener noreferrer" class="pixel-btn btn-platform btn-online">⚡ JUGAR EN LÍNEA AHORA</a>`
        : '';

    modalBody.innerHTML = `
        <div class="modal-detail-wrapper">

            <!-- Portada Principal Destacada y Galería -->
            <div class="modal-media-section">
                <div class="modal-cover-box">
                    <img id="main-modal-img" src="${item.image}" alt="${item.title}" class="modal-cover-img">
                </div>

                ${screenshots.length > 1 ? `
                    <div class="modal-gallery-label">📷 CAPTURAS DE GAMEPLAY / VISTA PREVIA:</div>
                    <div class="modal-gallery-thumbs">
                        ${screenshots.map((shot, idx) => `
                            <img src="${shot}" alt="Gameplay ${idx + 1}" class="gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="switchModalImage('${shot}', this)">
                        `).join('')}
                    </div>
                ` : ''}
            </div>

            <!-- Información General y Ficha Técnica -->
            <div class="modal-info-section">
                <div class="modal-meta-badges">
                    <span class="card-badge">${item.category}</span>
                    <span class="card-size-badge">TAMAÑO: ${item.size}</span>
                    <span class="modal-rating-badge">${stars}</span>
                </div>

                <div class="modal-description-box">
                    <h4>📝 DESCRIPCIÓN:</h4>
                    <p>${item.description}</p>
                </div>

                ${item.caracteristicas ? `
                    <div class="modal-spec-item">
                        <strong>⚡ CARACTERÍSTICAS:</strong> ${item.caracteristicas}
                    </div>
                ` : ''}

                ${item.graficos ? `
                    <div class="modal-spec-item">
                        <strong>🎨 GRÁFICOS:</strong> ${item.graficos}
                    </div>
                ` : ''}

                ${item.sonora ? `
                    <div class="modal-spec-item">
                        <strong>🎵 BANDA SONORA:</strong> ${item.sonora}
                    </div>
                ` : ''}

                <div class="modal-tags-box">
                    ${(item.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}
                </div>

                <!-- Sección de Opciones de Descarga por Plataforma -->
                <div class="modal-download-actions">
                    <h4>📥 OPCIONES DE DESCARGA DISPONIBLES:</h4>
                    <div class="platform-buttons-grid">
                        ${pcLink}
                        ${androidLink}
                        ${onlineLink}
                    </div>
                </div>

            </div>

        </div>
    `;

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

// Cambio de imagen activa en la galería
window.switchModalImage = function(src, thumbElement) {
    const mainImg = document.getElementById("main-modal-img");
    if (mainImg) mainImg.src = src;

    const thumbs = document.querySelectorAll(".gallery-thumb");
    thumbs.forEach(t => t.classList.remove("active"));
    if (thumbElement) thumbElement.classList.add("active");
};

function setupModalEvents() {
    const dlModal = document.getElementById("download-modal");
    const dlCloseBtn = document.getElementById("dl-close-btn");
    const donationModal = document.getElementById("donation-modal");
    const donationTrigger = document.getElementById("donation-trigger");
    const closeDonationBtn = document.getElementById("close-donation-modal");

    // Modal Descarga
    if (dlCloseBtn && dlModal) {
        dlCloseBtn.addEventListener("click", () => {
            dlModal.classList.add("hidden");
            document.body.style.overflow = "auto";
        });
    }

    // Modal Donaciones
    if (donationTrigger && donationModal) {
        donationTrigger.addEventListener("click", () => {
            donationModal.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        });
    }

    if (closeDonationBtn && donationModal) {
        closeDonationBtn.addEventListener("click", () => {
            donationModal.classList.add("hidden");
            document.body.style.overflow = "auto";
        });
    }

    // Cierre al hacer clic fuera del contenido del modal
    window.addEventListener("click", (e) => {
        if (e.target === dlModal) {
            dlModal.classList.add("hidden");
            document.body.style.overflow = "auto";
        }
        if (e.target === donationModal) {
            donationModal.classList.add("hidden");
            document.body.style.overflow = "auto";
        }
    });

    // Cierre con tecla ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (dlModal) dlModal.classList.add("hidden");
            if (donationModal) donationModal.classList.add("hidden");
            document.body.style.overflow = "auto";
        }
    });
}
