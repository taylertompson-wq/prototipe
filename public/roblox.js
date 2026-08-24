/**
 * ==========================================================================
 * LÓGICA DE MOSTRADARIO DE ROBLOX (roblox.js)
 * ==========================================================================
 * Este archivo implementa:
 * 1. Lista en memoria de juegos y experiencias de Roblox destacadas.
 * 2. Renderizado dinámico de tarjetas con enlace directo al juego en Roblox.com.
 * 3. Menú hamburguesa deslizable.
 */

const ROBLOX_GAMES = [
    {
        id: 1,
        title: "Retro Arcade Tycoon 8-Bit",
        creator: "CH Games Studio",
        active_players: "14.2K",
        likes: "94%",
        genre: "Tycoon / Retro",
        image: "https://picsum.photos/id/1069/400/250",
        description: "Construye tu propio centro de arcades clásico con máquinas de 8 y 16 bits, desbloquea consolas legendarias y atrae a miles de clientes.",
        roblox_link: "https://www.roblox.com"
    },
    {
        id: 2,
        title: "Pixel Dungeon Quest",
        creator: "BlockyDevs",
        active_players: "28.9K",
        likes: "97%",
        genre: "RPG / Aventura",
        image: "https://picsum.photos/id/1015/400/250",
        description: "Un RPG de acción dentro de Roblox con mazmorras infinitas, jefes gigantescos, espadas místicas y recompensas únicas.",
        roblox_link: "https://www.roblox.com"
    },
    {
        id: 3,
        title: "Cyber City Simulator",
        creator: "NeonVibes Team",
        active_players: "8.5K",
        likes: "91%",
        genre: "Simulador / Neón",
        image: "https://picsum.photos/id/180/400/250",
        description: "Explora una metrópolis retro-futurista de luces de neón, conduce vehículos voladores y personaliza tu departamento cyber.",
        roblox_link: "https://www.roblox.com"
    },
    {
        id: 4,
        title: "Chiptune Concert Obby",
        creator: "PixelSound",
        active_players: "5.1K",
        likes: "89%",
        genre: "Obby / Música",
        image: "https://picsum.photos/id/364/400/250",
        description: "Supera pistas de obstáculos al ritmo de pistas de audio chiptune sincronizadas con plataformas de neón.",
        roblox_link: "https://www.roblox.com"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    initRobloxPage();
});

function initRobloxPage() {
    setupRobloxDrawer();
    renderRobloxGrid();
}

function setupRobloxDrawer() {
    const openDrawerBtn = document.getElementById("open-drawer-btn");
    const closeDrawerBtn = document.getElementById("close-drawer-btn");
    const drawer = document.getElementById("hamburger-drawer");

    if (openDrawerBtn && drawer) {
        openDrawerBtn.addEventListener("click", () => drawer.classList.remove("hidden"));
    }
    if (closeDrawerBtn && drawer) {
        closeDrawerBtn.addEventListener("click", () => drawer.classList.add("hidden"));
    }
}

function renderRobloxGrid() {
    const grid = document.getElementById("roblox-grid");
    if (!grid) return;

    grid.innerHTML = ROBLOX_GAMES.map(game => `
        <article class="pixel-card">
            <div class="card-img-container">
                <span class="card-badge roblox-badge">ROBLOX</span>
                <span class="card-size-badge" style="background-color:#00f3ff; color:#000;">🔥 ${game.active_players} Jugando</span>
                <img class="card-img" src="${game.image}" alt="${game.title}" loading="lazy">
            </div>

            <div class="card-body-info">
                <div class="card-header-info">
                    <h3 class="card-title">${game.title}</h3>
                </div>
                <div style="font-size:16px; color: var(--color-blue-neon); margin-bottom: 8px;">
                    Creador: <strong>${game.creator}</strong> • 👍 ${game.likes}
                </div>
                <p class="card-desc">${game.description}</p>
                <div class="card-tags">
                    <span class="tag">${game.genre}</span>
                    <span class="tag">Roblox</span>
                </div>
            </div>

            <div class="card-footer">
                <a href="${game.roblox_link}" target="_blank" class="pixel-btn play-roblox-btn">▶ JUGAR EN ROBLOX</a>
            </div>
        </article>
    `).join('');
}
