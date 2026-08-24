/**
 * ==========================================================================
 * LÓGICA DE NEGOCIO DEL PANEL DE ADMINISTRACIÓN (admin.js)
 * ==========================================================================
 * Este archivo implementa:
 * 1. Simulación de listado de base de datos actual de enlaces indexados.
 * 2. Eventos de envío de formularios para indexar nuevos enlaces (MEGA, MediaFire, Drive).
 * 3. Creación de nuevas categorías en la base de datos simulada con persistencia en localStorage.
 * 4. Animación de "Toast notifications" retro pixel.
 */

const ADMIN_DATABASE = [
    { id: 1, title: "Cyberpunk 2099", category: "JUEGOS", version: "v2.1.0", size: "124.5 MB" },
    { id: 2, title: "Dragon Quest XXI", category: "JUEGOS", version: "v1.3.2", size: "89.2 MB" },
    { id: 3, title: "Street Kombat 6", category: "JUEGOS", version: "v1.0.5", size: "210.1 MB" },
    { id: 4, title: "Pixel Dungeon Pro", category: "JUEGOS", version: "v4.0.0", size: "55.7 MB" },
    { id: 5, title: "Pixel Studio Suite", category: "PROGRAMAS", version: "v9.4.0", size: "18.4 MB" },
    { id: 6, title: "Chiptune Maker Pro", category: "PROGRAMAS", version: "v5.2.1", size: "12.1 MB" },
    { id: 7, title: "ROM Hacker Deluxe", category: "PROGRAMAS", version: "v6.7.0", size: "8.9 MB" },
    { id: 8, title: "Retro Sprite Extractor", category: "PROGRAMAS", version: "v4.1.0", size: "6.5 MB" }
];

const ADMIN_CATEGORIES = ["JUEGOS", "PROGRAMAS"];

document.addEventListener("DOMContentLoaded", () => {
    initAdmin();
});

function initAdmin() {
    const savedCats = JSON.parse(localStorage.getItem("retro_categories") || "[]");
    savedCats.forEach(cat => {
        if (!ADMIN_CATEGORIES.includes(cat)) {
            ADMIN_CATEGORIES.push(cat);
        }
    });

    populateCategoriesSelect();
    renderAdminTable();
    setupAdminEventListeners();
}

function populateCategoriesSelect() {
    const select = document.getElementById("item-category");
    if (!select) return;

    select.innerHTML = ADMIN_CATEGORIES.map(cat => `
        <option value="${cat}">${cat.toUpperCase()}</option>
    `).join('');
}

function renderAdminTable() {
    const tbody = document.getElementById("admin-items-table-body");
    if (!tbody) return;

    tbody.innerHTML = ADMIN_DATABASE.map(item => `
        <tr>
            <td>#${item.id}</td>
            <td style="color: var(--color-blue-neon); font-weight: bold;">${item.title}</td>
            <td>${item.category}</td>
            <td>${item.version}</td>
            <td>
                <button class="pixel-btn edit-btn" style="padding: 4px 8px; font-size: 8px; background-color: var(--color-bg-darker); border-color: var(--color-purple-grid);" onclick="triggerAction('EDIT', '${item.title}')">EDITAR ENLACES</button>
                <button class="pixel-btn delete-btn" style="padding: 4px 8px; font-size: 8px; background-color: #f44336; border-color: #fff;" onclick="triggerAction('DELETE', '${item.title}')">BORRAR</button>
            </td>
        </tr>
    `).join('');
}

function setupAdminEventListeners() {
    const addForm = document.getElementById("add-item-form");
    if (addForm) {
        addForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const title = document.getElementById("item-title").value;
            const category = document.getElementById("item-category").value;
            const version = document.getElementById("item-version").value;
            const size = document.getElementById("item-size").value;

            const nextId = ADMIN_DATABASE.length + 1;
            const newItem = { id: nextId, title, category, version, size };
            ADMIN_DATABASE.push(newItem);

            renderAdminTable();
            showToast(`✓ ¡INDEXADO EN DIRECTORIO! #${nextId} ${title} añadido.`);
            addForm.reset();
        });
    }

    const addCategoryForm = document.getElementById("add-category-form");
    if (addCategoryForm) {
        addCategoryForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const catName = document.getElementById("cat-name").value.trim().toUpperCase();

            if (ADMIN_CATEGORIES.includes(catName)) {
                showToast(`⚠ ERROR: La categoría "${catName}" ya existe.`);
                return;
            }

            ADMIN_CATEGORIES.push(catName);

            const savedCats = JSON.parse(localStorage.getItem("retro_categories") || "[]");
            savedCats.push(catName);
            localStorage.setItem("retro_categories", JSON.stringify(savedCats));

            populateCategoriesSelect();
            showToast(`✓ CATEGORÍA GUARDADA: "${catName}" incorporada.`);
            addCategoryForm.reset();
        });
    }

    const menuCategoriasBtn = document.getElementById("menu-categorias-btn");
    if (menuCategoriasBtn) {
        menuCategoriasBtn.addEventListener("click", () => {
            const section = document.getElementById("categoria-creation-section");
            if (section) section.scrollIntoView({ behavior: "smooth" });
        });
    }
}

window.triggerAction = function(action, title) {
    if (action === "EDIT") {
        showToast(`MODAL SIMULADO: Modificando espejos de descarga de "${title}"`);
    } else if (action === "DELETE") {
        if (confirm(`¿Eliminar "${title}" del catálogo de enlaces?`)) {
            showToast(`✓ ELIMINADO: "${title}" removido de la base de datos.`);
        }
    }
};

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 4000);
}
