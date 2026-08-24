/**
 * ==========================================================================
 * COMPORTAMIENTO INTERACTIVO DE PUBLICIDAD PARA MARCAS (marcas.js)
 * ==========================================================================
 * Este archivo implementa:
 * 1. Menú hamburguesa deslizable.
 * 2. Selección rápida de paquetes de publicidad y autollenado de formulario.
 * 3. Procesamiento y simulación de envío de solicitudes comerciales de marcas.
 * 4. Sistema de Toast retro.
 */

document.addEventListener("DOMContentLoaded", () => {
    setupMarcasListeners();
});

function setupMarcasListeners() {
    // 1. Drawer Hamburguesa
    const openDrawerBtn = document.getElementById("open-drawer-btn");
    const closeDrawerBtn = document.getElementById("close-drawer-btn");
    const drawer = document.getElementById("hamburger-drawer");

    if (openDrawerBtn && drawer) {
        openDrawerBtn.addEventListener("click", () => drawer.classList.remove("hidden"));
    }
    if (closeDrawerBtn && drawer) {
        closeDrawerBtn.addEventListener("click", () => drawer.classList.add("hidden"));
    }

    // 2. Selección de Planes
    const planButtons = document.querySelectorAll(".select-plan-btn");
    const planSelect = document.getElementById("brand-plan-select");
    const contactSection = document.getElementById("contacto-marcas");

    planButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const chosenPlan = btn.getAttribute("data-plan");
            if (planSelect) planSelect.value = chosenPlan;
            if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
            showToast(`✓ Plan "${chosenPlan}" seleccionado. Completa tus datos.`);
        });
    });

    // 3. Envío de Formulario Comercial de Marcas
    const contactForm = document.getElementById("brand-contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const brandName = document.getElementById("brand-name").value;

            showToast(`✓ ¡SOLICITUD ENVIADA! Gracias por tu interés, ${brandName}.`);
            contactForm.reset();
        });
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 4000);
}
