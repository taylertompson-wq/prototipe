/**
 * ==========================================================================
 * LÓGICA DE NOTICIAS Y COMUNICADOS DEL EDITOR (noticias.js)
 * ==========================================================================
 * Este archivo implementa:
 * 1. Base de datos simulada en memoria para noticias y publicaciones del editor CH.
 * 2. Renderizado dinámico de tarjetas tipo blog retro.
 * 3. Menú hamburguesa deslizable.
 */

const EDITOR_NEWS = [
    {
        id: 1,
        title: "¡NUEVA ETAPA EN CH! TRANSICIÓN A DIRECTORIO DE ENLACES VERIFICADOS",
        date: "2026-08-14",
        author: "Editor Jefe CH",
        category: "COMUNICADO OFICIAL",
        body: "Hola a todos los miembros de la comunidad retro. Queremos informar que hemos actualizado la estructura del sitio: CH ya no alojará ejecutables directamente en sus servidores, sino que nos transformamos en un directorio de enlaces verificado con espejos en MEGA, MediaFire y Google Drive para garantizar descargas más rápidas y cero enlaces caídos.",
        tags: ["Anuncio", "Directorio", "CH"]
    },
    {
        id: 2,
        title: "NUEVAS SECCIONES IMPLEMENTADAS: ESPACIOS PARA MARCAS Y JUEGOS ROBLOX",
        date: "2026-08-12",
        author: "Editor de Contenidos",
        category: "NOVEDAD",
        body: "Damos la bienvenida a dos nuevas áreas en el portal: 'Marcas' para patrocinios comerciales de hardware/periféricos y 'Roblox' para dar visibilidad a mapas y experiencias con temática retro creadas por la comunidad.",
        tags: ["Marcas", "Roblox", "Update"]
    },
    {
        id: 3,
        title: "SEMANA DEL RETRO GAMING: RESEÑA DE LOS MEJORES ROM HACKS DE NES",
        date: "2026-08-10",
        author: "Redacción Retro",
        category: "ARTÍCULO",
        body: "Analizamos las modificaciones más impresionantes de la escena romhacking del último año. Desde parches en español neutro hasta rebalanceos completos de dificultad en clásicos de 8 bits.",
        tags: ["NES", "ROMHacks", "PixelArt"]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    initNewsPage();
});

function initNewsPage() {
    setupNewsDrawer();
    renderNewsFeed();
}

function setupNewsDrawer() {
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

function renderNewsFeed() {
    const container = document.getElementById("news-feed-container");
    if (!container) return;

    container.innerHTML = EDITOR_NEWS.map(post => `
        <article class="news-card">
            <div class="news-card-header">
                <h3 class="news-post-title">📢 ${post.title}</h3>
                <span class="news-post-date">${post.date}</span>
            </div>
            <div class="news-post-author">
                <span>✍️ Por: <strong>${post.author}</strong></span> • <span class="neon-cyan">[${post.category}]</span>
            </div>
            <p class="news-post-body">${post.body}</p>
            <div class="news-post-tags">
                ${post.tags.map(t => `<span class="tag">#${t}</span>`).join('')}
            </div>
        </article>
    `).join('');
}
