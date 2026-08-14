/**
 * ==========================================================================
 * LÓGICA DE NEGOCIO Y COMPORTAMIENTO INTERACTIVO DE FRONTEND (app.js)
 * ==========================================================================
 * Este archivo implementa:
 * 1. Base de datos simulada en memoria (títulos, categorías, tags, portadas pixeladas).
 * 2. Renderizado dinámico de tarjetas en cuadrícula (DESTACADOS, RECIÉN AGREGADOS).
 * 3. Buscador centralizado y dinámico en tiempo real (autocompletado/filtrado dinámico).
 * 4. Pestañas de filtrado rápido en buscador (TODO, JUEGOS, PROGS).
 * 5. Barra de categorías dinámicas dentro del menú hamburguesa que filtra el contenido sin recarga.
 * 6. Menú hamburguesa deslizable interactivo.
 * 7. Modales de Donaciones, Descarga (con simulador de progreso de 8 bits), y Autenticación.
 * 8. Simulación completa de Registro, Login y Comprobación de credenciales con la base de datos simulada.
 */

// --------------------------------------------------------------------------
// BASE DE DATOS LOCAL SIMULADA (Para Juegos Indie, Mods y Programas Retro)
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
        description: "Explora una ciudad neón llena de crimen y secretos cibernéticos. Edición de coleccionista completa con todos los DLC incluidos.",
        tags: ["RPG", "Open World", "Futurista"],
        image: "https://picsum.photos/id/180/400/250",
        featured: true,
        created_at: "2026-08-01"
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
        description: "La épica saga de rol pixelado continúa. Recorridos por mazmorras, dragones, espadas y magia antigua al estilo 16 bits.",
        tags: ["RPG", "Pixel", "Aventura"],
        image: "https://picsum.photos/id/1025/400/250",
        featured: true,
        created_at: "2026-08-05"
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
        description: "El rey de los juegos de pelea regresa con gráficos pixelados impresionantes, combos dinámicos y 48 personajes elegibles.",
        tags: ["Peleas", "Arcade", "Multijugador"],
        image: "https://picsum.photos/id/1069/400/250",
        featured: true,
        created_at: "2026-08-10"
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
        description: "Mazmorra procedural infinita con muerte permanente (permadeath). Cada run es única y desafiante. ¿Podrás sobrevivir?",
        tags: ["Roguelike", "Pixel", "Indie"],
        image: "https://picsum.photos/id/1015/400/250",
        featured: true,
        created_at: "2026-08-11"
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
        description: "Suite de edición y creación completa para artistas pixel art. Incluye soporte de capas, animación por fotogramas y paletas NES.",
        tags: ["Diseño", "Pixel Art", "Animacion"],
        image: "https://picsum.photos/id/250/400/250",
        featured: false,
        created_at: "2026-08-12"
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
        description: "Sintetizador digital y rastreador (tracker) de 8 canales para música chiptune. Emula chips clásicos como el SID y el Ricoh 2A03.",
        tags: ["Audio", "Musica", "Chiptune"],
        image: "https://picsum.photos/id/364/400/250",
        featured: false,
        created_at: "2026-08-13"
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
        description: "Herramienta definitiva para abrir, modificar y aplicar parches (IPS/BPS) a ROMs clásicas. Incluye visor hexadecimal incorporado.",
        tags: ["Hacking", "ROMs", "Utilidad"],
        image: "https://picsum.photos/id/488/400/250",
        featured: false,
        created_at: "2026-08-14"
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
        description: "Extrae fácilmente spritesheets de tus juegos clásicos preferidos. Detecta automáticamente las transparencias y recorta los frames.",
        tags: ["Sprites", "Graficos", "Extractor"],
        image: "https://picsum.photos/id/1043/400/250",
        featured: false,
        created_at: "2026-08-15"
    }
];

// LISTADO DE CATEGORÍAS (Permite creación dinámica)
const CATEGORIES_DATABASE = ["JUEGOS", "PROGRAMAS"];

// LISTADO DE USUARIOS REGISTRADOS EN MEMORIA (Para comprobación de Auth)
const USERS_DATABASE = [
    { username: "admin", password: "123", role: "ADMIN", email: "admin@ch.com" },
    { username: "pixel", password: "123", role: "USER", email: "pixel@ch.com" }
];

// Variables de Estado de la Aplicación
let currentSelectedCategory = "ALL";
let currentSearchQuery = "";
let currentSearchTypeFilter = "todo";
let activeItemForDownload = null;
let simulatedProgressInterval = null;
let loggedInUser = null; // Guarda el usuario de la sesión actual

// Elementos del DOM Cacheables
const DOM = {
    // Rejillas
    destacadosGrid: document.getElementById("destacados-grid"),
    recientesGrid: document.getElementById("recientes-grid"),
    // Buscador
    searchInput: document.getElementById("main-search-input"),
    searchBtn: document.getElementById("search-action-btn"),
    searchSuggestions: document.getElementById("search-suggestions"),
    titlesCount: document.getElementById("titles-count"),
    statsTotalTitles: document.getElementById("stats-total-titles"),
    countGames: document.getElementById("count-games"),
    countTools: document.getElementById("count-tools"),
    searchFilterTabs: document.querySelectorAll(".filter-tab"),
    // Cajon Hamburguesa
    hamburgerDrawer: document.getElementById("hamburger-drawer"),
    openDrawerBtn: document.getElementById("open-drawer-btn"),
    closeDrawerBtn: document.getElementById("close-drawer-btn"),
    drawerCategoriesList: document.getElementById("drawer-categories-list"),
    // Auth en Drawer
    drawerAuthLoggedOut: document.getElementById("drawer-auth-logged-out"),
    drawerAuthLoggedIn: document.getElementById("drawer-auth-logged-in"),
    loggedUsername: document.getElementById("logged-username"),
    loggedRole: document.getElementById("logged-role"),
    openLoginModalBtn: document.getElementById("open-login-modal-btn"),
    logoutBtn: document.getElementById("logout-btn"),
    // Modales y botones de cierre
    donationModal: document.getElementById("donation-modal"),
    downloadModal: document.getElementById("download-modal"),
    authModal: document.getElementById("auth-modal"),
    closeDonationBtn: document.getElementById("close-donation-btn"),
    closeAuthModalBtn: document.getElementById("close-auth-modal-btn"),
    dlCloseBtn: document.getElementById("dl-close"),
    // Triggers de Donación
    drawerDonateTrigger: document.getElementById("drawer-donate-trigger"),
    footerDonateBtn: document.getElementById("footer-donate-btn"),
    // Simulación descarga
    startDownloadBtn: document.getElementById("start-download-btn"),
    progressContainer: document.getElementById("progress-container"),
    progressBarInner: document.getElementById("progress-bar-inner"),
    progressStatusText: document.getElementById("progress-status-text"),
    downloadCompleteMsg: document.getElementById("download-complete-msg"),
    // Auth Modal Internos
    tabLogin: document.getElementById("tab-login"),
    tabRegister: document.getElementById("tab-register"),
    loginForm: document.getElementById("login-form"),
    registerForm: document.getElementById("register-form"),
    authFeedback: document.getElementById("auth-feedback")
};

// --------------------------------------------------------------------------
// INICIALIZACIÓN DE LA APLICACIÓN
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // Cargar localStorage de categorías adicionales si existen
    const localCats = JSON.parse(localStorage.getItem("retro_categories") || "[]");
    localCats.forEach(cat => {
        if (!CATEGORIES_DATABASE.includes(cat)) {
            CATEGORIES_DATABASE.push(cat);
        }
    });

    // Cargar localStorage de usuarios creados
    const localUsers = JSON.parse(localStorage.getItem("retro_users") || "[]");
    localUsers.forEach(user => {
        if (!USERS_DATABASE.some(u => u.username.toLowerCase() === user.username.toLowerCase())) {
            USERS_DATABASE.push(user);
        }
    });

    // Comprobar si hay una sesión activa persistida
    const sessionUser = JSON.parse(sessionStorage.getItem("retro_active_user") || "null");
    if (sessionUser) {
        loggedInUser = sessionUser;
        updateUserSessionUI();
    }

    renderCategoryButtons();
    updateCategoryAndSiteStats();
    renderContentGrids();
    setupEventListeners();
}

// --------------------------------------------------------------------------
// ACTUALIZACIÓN DE ESTADÍSTICAS Y CATEGORÍAS
// --------------------------------------------------------------------------
function updateCategoryAndSiteStats() {
    const totalTitles = PORTAL_DATABASE.length;
    const totalGames = PORTAL_DATABASE.filter(item => item.category === "JUEGOS").length;
    const totalTools = PORTAL_DATABASE.filter(item => item.category === "PROGRAMAS").length;

    if (DOM.titlesCount) DOM.titlesCount.textContent = totalTitles;
    if (DOM.statsTotalTitles) DOM.statsTotalTitles.textContent = totalTitles;
    if (DOM.countGames) DOM.countGames.textContent = totalGames;
    if (DOM.countTools) DOM.countTools.textContent = totalTools;
}

/**
 * Renderiza dinámicamente la lista de categorías en el menú hamburguesa.
 * Esto permite añadir categorías dinámicas desde el Panel de Administración.
 */
function renderCategoryButtons() {
    if (!DOM.drawerCategoriesList) return;

    // Crear lista de botones comenzando por "TODO"
    let listHTML = `<li><button class="category-btn ${currentSelectedCategory === 'ALL' ? 'active' : ''}" data-category="ALL">✦ TODO</button></li>`;

    CATEGORIES_DATABASE.forEach(cat => {
        const isActive = currentSelectedCategory === cat ? 'active' : '';
        listHTML += `<li><button class="category-btn ${isActive}" data-category="${cat}">✦ ${cat}</button></li>`;
    });

    DOM.drawerCategoriesList.innerHTML = listHTML;

    // Volver a enlazar los clicks en los botones generados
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

// --------------------------------------------------------------------------
// RENDERIZADO DINÁMICO DE TARJETAS (DOM Manipulation)
// --------------------------------------------------------------------------
function renderContentGrids() {
    const filteredData = PORTAL_DATABASE.filter(item => {
        // 1. Filtrado por Categoría Lateral/Hamburguesa (JUEGOS, PROGRAMAS, o categorías nuevas)
        if (currentSelectedCategory !== "ALL" && item.category !== currentSelectedCategory) {
            return false;
        }

        // 2. Filtrado por Pestaña de Búsqueda (todo, juegos, progs)
        if (currentSearchTypeFilter === "juegos" && item.category !== "JUEGOS") {
            return false;
        }
        if (currentSearchTypeFilter === "progs" && item.category !== "PROGRAMAS") {
            return false;
        }

        // 3. Filtrado por texto en el buscador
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

    // Renderizar DESTACADOS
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

    // Renderizar RECIÉN AGREGADOS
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
                <button class="dl-btn" data-action-id="${item.id}">DESCARGAR</button>
            </div>
        </article>
    `;
}

// --------------------------------------------------------------------------
// LÓGICA DE EVENTOS (Event Listeners)
// --------------------------------------------------------------------------
function setupEventListeners() {

    // 1. Buscador Central Dinámico: Autocompletado y Filtrado en Tiempo Real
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
            if (DOM.searchInput) {
                currentSearchQuery = DOM.searchInput.value;
            }
            hideSuggestions();
            renderContentGrids();
        });
    }

    document.addEventListener("click", (e) => {
        if (DOM.searchInput && !DOM.searchInput.contains(e.target) && DOM.searchSuggestions && !DOM.searchSuggestions.contains(e.target)) {
            hideSuggestions();
        }
    });

    // 2. Pestañas de Filtro del Buscador (TODO, JUEGOS, PROGS)
    DOM.searchFilterTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            DOM.searchFilterTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentSearchTypeFilter = tab.getAttribute("data-search-filter");
            renderContentGrids();
        });
    });

    // 3. Controladores del Menú Hamburguesa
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

    // 4. Triggers de Modales de Donaciones
    const openDonationModal = () => {
        if (DOM.donationModal) DOM.donationModal.classList.remove("hidden");
    };

    if (DOM.drawerDonateTrigger) DOM.drawerDonateTrigger.addEventListener("click", openDonationModal);
    if (DOM.footerDonateBtn) DOM.footerDonateBtn.addEventListener("click", openDonationModal);

    // 5. Botones de Cierre de Modales
    if (DOM.closeDonationBtn) {
        DOM.closeDonationBtn.addEventListener("click", () => {
            if (DOM.donationModal) DOM.donationModal.classList.add("hidden");
        });
    }

    if (DOM.dlCloseBtn) {
        DOM.dlCloseBtn.addEventListener("click", () => {
            if (DOM.downloadModal) DOM.downloadModal.classList.add("hidden");
            resetDownloadProgress();
        });
    }

    if (DOM.closeAuthModalBtn) {
        DOM.closeAuthModalBtn.addEventListener("click", () => {
            if (DOM.authModal) DOM.authModal.classList.add("hidden");
            clearAuthFeedback();
        });
    }

    // Cerrar modales clicando fuera del recuadro
    window.addEventListener("click", (e) => {
        if (e.target === DOM.donationModal) DOM.donationModal.classList.add("hidden");
        if (e.target === DOM.downloadModal) {
            DOM.downloadModal.classList.add("hidden");
            resetDownloadProgress();
        }
        if (e.target === DOM.authModal) {
            DOM.authModal.classList.add("hidden");
            clearAuthFeedback();
        }
    });

    // 6. Simulación de Descarga interactiva
    if (DOM.startDownloadBtn) {
        DOM.startDownloadBtn.addEventListener("click", () => {
            startSimulatedDownload();
        });
    }

    // 7. Modales de Autenticación (Login / Registro)
    if (DOM.openLoginModalBtn) {
        DOM.openLoginModalBtn.addEventListener("click", () => {
            if (DOM.authModal) DOM.authModal.classList.remove("hidden");
        });
    }

    if (DOM.logoutBtn) {
        DOM.logoutBtn.addEventListener("click", () => {
            loggedInUser = null;
            sessionStorage.removeItem("retro_active_user");
            updateUserSessionUI();
        });
    }

    // Intercambio de Pestañas en Auth Modal
    if (DOM.tabLogin && DOM.tabRegister) {
        DOM.tabLogin.addEventListener("click", () => {
            DOM.tabLogin.classList.add("active");
            DOM.tabRegister.classList.remove("active");
            if (DOM.loginForm) DOM.loginForm.classList.remove("hidden");
            if (DOM.registerForm) DOM.registerForm.classList.add("hidden");
            clearAuthFeedback();
        });

        DOM.tabRegister.addEventListener("click", () => {
            DOM.tabRegister.classList.add("active");
            DOM.tabLogin.classList.remove("active");
            if (DOM.registerForm) DOM.registerForm.classList.remove("hidden");
            if (DOM.loginForm) DOM.loginForm.classList.add("hidden");
            clearAuthFeedback();
        });
    }

    // Envío del Formulario de Inicio de Sesión (Login)
    if (DOM.loginForm) {
        DOM.loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const usernameInput = document.getElementById("login-username").value.trim();
            const passwordInput = document.getElementById("login-password").value;

            // COMPROBACIÓN CONTRA LA BASE DE DATOS
            const userMatch = USERS_DATABASE.find(user =>
                user.username.toLowerCase() === usernameInput.toLowerCase() &&
                user.password === passwordInput
            );

            if (userMatch) {
                loggedInUser = userMatch;
                sessionStorage.setItem("retro_active_user", JSON.stringify(userMatch));

                showAuthFeedback("¡CONEXIÓN ESTABLECIDA! Bienvenido de vuelta.", true);

                setTimeout(() => {
                    if (DOM.authModal) DOM.authModal.classList.add("hidden");
                    updateUserSessionUI();
                    clearAuthFeedback();
                }, 1500);
            } else {
                showAuthFeedback("FALLO DE COMPROBACIÓN: Usuario o contraseña incorrectos.", false);
            }
        });
    }

    // Envío del Formulario de Registro (Creación de usuario)
    if (DOM.registerForm) {
        DOM.registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const usernameInput = document.getElementById("reg-username").value.trim();
            const emailInput = document.getElementById("reg-email").value.trim();
            const passwordInput = document.getElementById("reg-password").value;
            const discordInput = document.getElementById("reg-discord").value.trim();

            if (passwordInput.length < 6) {
                showAuthFeedback("REGISTRO RECHAZADO: La contraseña requiere mínimo 6 caracteres.", false);
                return;
            }

            // Validar que el usuario no exista previamente
            const exists = USERS_DATABASE.some(user => user.username.toLowerCase() === usernameInput.toLowerCase());
            if (exists) {
                showAuthFeedback("ERROR: Ese nombre de usuario ya está registrado en el host.", false);
                return;
            }

            // CREAR Y REGISTRAR EL NUEVO USUARIO
            const newUser = {
                username: usernameInput,
                password: passwordInput,
                email: emailInput,
                role: "USER",
                discord: discordInput
            };

            // Guardar en la base de datos temporal de memoria
            USERS_DATABASE.push(newUser);

            // Persistir localmente en localStorage para conservar los datos si recarga
            const localUsers = JSON.parse(localStorage.getItem("retro_users") || "[]");
            localUsers.push(newUser);
            localStorage.setItem("retro_users", JSON.stringify(localUsers));

            // Logear automáticamente al usuario recién registrado
            loggedInUser = newUser;
            sessionStorage.setItem("retro_active_user", JSON.stringify(newUser));

            showAuthFeedback("¡REGISTRO COMPLETADO! Datos volcados en la base de datos.", true);

            setTimeout(() => {
                if (DOM.authModal) DOM.authModal.classList.add("hidden");
                updateUserSessionUI();
                clearAuthFeedback();
                // Limpiar formulario
                DOM.registerForm.reset();
            }, 1800);
        });
    }
}

function setupCardDownloadButtons() {
    const downloadBtns = document.querySelectorAll(".dl-btn");
    downloadBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const itemId = parseInt(btn.getAttribute("data-action-id"));
            openDownloadModal(itemId);
        });
    });
}

// --------------------------------------------------------------------------
// ACTUALIZACIÓN DE UI DE SESIÓN DE USUARIO
// --------------------------------------------------------------------------
function updateUserSessionUI() {
    if (loggedInUser) {
        // Mostrar panel logeado
        if (DOM.drawerAuthLoggedOut) DOM.drawerAuthLoggedOut.classList.add("hidden");
        if (DOM.drawerAuthLoggedIn) DOM.drawerAuthLoggedIn.classList.remove("hidden");

        if (DOM.loggedUsername) DOM.loggedUsername.textContent = loggedInUser.username;
        if (DOM.loggedRole) {
            DOM.loggedRole.textContent = loggedInUser.role;
            DOM.loggedRole.style.backgroundColor = loggedInUser.role === "ADMIN" ? "#ffd700" : "var(--color-pink-neon)";
            DOM.loggedRole.style.color = loggedInUser.role === "ADMIN" ? "#000" : "#fff";
        }
    } else {
        // Mostrar panel deslogeado
        if (DOM.drawerAuthLoggedOut) DOM.drawerAuthLoggedOut.classList.remove("hidden");
        if (DOM.drawerAuthLoggedIn) DOM.drawerAuthLoggedIn.classList.add("hidden");
    }
}

// --------------------------------------------------------------------------
// SUGERENCIAS DE BÚSQUEDA DINÁMICA (Autocompletado)
// --------------------------------------------------------------------------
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
                <span>No hay coincidencias retro...</span>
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

// --------------------------------------------------------------------------
// VENTANAS MODALES E INTERACCIONES DE DESCARGA
// --------------------------------------------------------------------------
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
    const dlRating = document.getElementById("dl-rating");
    const dlDownloadsCount = document.getElementById("dl-downloads-count");

    if (dlTitle) dlTitle.textContent = `📥 DESCARGAR: ${item.title}`;
    if (dlImage) dlImage.src = item.image;
    if (dlDesc) dlDesc.textContent = item.description;
    if (dlCategory) dlCategory.textContent = item.category;
    if (dlVersion) dlVersion.textContent = item.version;
    if (dlSize) dlSize.textContent = item.size;
    if (dlRating) dlRating.textContent = "⭐".repeat(item.rating) + "☆".repeat(5 - item.rating);
    if (dlDownloadsCount) dlDownloadsCount.textContent = item.downloads;

    resetDownloadProgress();

    if (DOM.downloadModal) {
        DOM.downloadModal.classList.remove("hidden");
    }
}

function resetDownloadProgress() {
    if (simulatedProgressInterval) {
        clearInterval(simulatedProgressInterval);
        simulatedProgressInterval = null;
    }

    if (DOM.startDownloadBtn) DOM.startDownloadBtn.classList.remove("hidden");
    if (DOM.progressContainer) DOM.progressContainer.classList.add("hidden");
    if (DOM.progressBarInner) DOM.progressBarInner.style.width = "0%";
    if (DOM.progressStatusText) DOM.progressStatusText.textContent = "Conectando con el servidor de espejos retro... 0%";
    if (DOM.downloadCompleteMsg) DOM.downloadCompleteMsg.classList.add("hidden");
}

function startSimulatedDownload() {
    if (!activeItemForDownload) return;

    if (DOM.startDownloadBtn) DOM.startDownloadBtn.classList.add("hidden");
    if (DOM.progressContainer) DOM.progressContainer.classList.remove("hidden");

    let progress = 0;
    const stages = [
        "Negociando protocolo con el host...",
        "Descargando bloques de cabecera...",
        "Descomprimiendo archivos de recursos...",
        "Extrayendo ejecutables retro de 16 bits...",
        "Verificando checksum SHA-256..."
    ];

    simulatedProgressInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 4;

        if (progress >= 100) {
            progress = 100;
            clearInterval(simulatedProgressInterval);
            simulatedProgressInterval = null;

            if (DOM.progressBarInner) DOM.progressBarInner.style.width = "100%";
            if (DOM.progressStatusText) DOM.progressStatusText.textContent = "✓ ¡Listo para jugar!";
            if (DOM.downloadCompleteMsg) DOM.downloadCompleteMsg.classList.remove("hidden");
        } else {
            if (DOM.progressBarInner) DOM.progressBarInner.style.width = `${progress}%`;

            const currentStageIndex = Math.floor((progress / 100) * stages.length);
            const statusText = stages[currentStageIndex] || "Descargando...";
            if (DOM.progressStatusText) {
                DOM.progressStatusText.textContent = `${statusText} ${progress}%`;
            }
        }
    }, 150);
}

// --------------------------------------------------------------------------
// MÉTODOS DE FEEDBACK DE AUTENTICACIÓN
// --------------------------------------------------------------------------
function showAuthFeedback(message, isSuccess = false) {
    if (!DOM.authFeedback) return;
    DOM.authFeedback.textContent = message;
    DOM.authFeedback.classList.remove("hidden");
    if (isSuccess) {
        DOM.authFeedback.classList.add("success");
    } else {
        DOM.authFeedback.classList.remove("success");
    }
}

function clearAuthFeedback() {
    if (DOM.authFeedback) {
        DOM.authFeedback.classList.add("hidden");
        DOM.authFeedback.textContent = "";
        DOM.authFeedback.classList.remove("success");
    }
}
