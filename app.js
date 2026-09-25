/* ==========================================================================
   CONFIGURACIÓN PERSONALIZABLE DEL USUARIO
   ✏️ Puedes modificar fácilmente los textos, imágenes, música y mensajes en esta sección
   ========================================================================== */

const CONFIGURACION_USUARIO = {
    // Título y subtítulo principal
    tituloPrincipal: "💛 Para Mi Persona Especial 💛",
    subtituloPrincipal: "Flores amarillas como símbolo de nuestro amor y alegría",

    // Configuración de Música de Fondo
    musica: {
        archivo: "Floricienta.mp3",     // Nombre o ruta del archivo de audio MP3
        reproducirAlFlorecer: true,     // Iniciar la música automáticamente cuando la flor florezca
        volumen: 0.7                    // Nivel de volumen inicial (rango de 0.0 a 1.0)
    },

    // Mensaje dedicatoria que se revela al florecer
    mensajeDedicatoria: [
        "Las flores amarillas iluminan el día, pero tu sonrisa ilumina mi vida entera.",
        "Gracias por compartir cada instante a mi lado y llenar nuestro camino de amor, risas y felicidad."
    ],
    firmaMensaje: "Con todo mi amor hoy y siempre, Tu Amor 💛",

    // Lista de fotos de pareja con sus descripciones (puedes cambiar las rutas y textos aquí)
    fotosPareja: [
        {
            url: "img/pareja-1.svg",
            descripcion: "Donde todo comenzó ✨"
        },
        {
            url: "img/pareja-2.svg",
            descripcion: "Nuestra cita favorita ☕💛"
        },
        {
            url: "img/pareja-3.svg",
            descripcion: "Juntos por siempre 🌹"
        }
    ],

    // Parámetros de animación
    cantidadCorazones: 25, // Número de corazones flotando en el fondo
    velocidadEscribirTexto: 35 // Velocidad del efecto mecanografiado (ms)
};

/* ==========================================================================
   INICIALIZACIÓN DE LA APLICACIÓN AL CARGAR LA PÁGINA
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Inicializar la creación de corazones flotantes
    crearFondoCorazones();

    // 2. Cargar el contenido editable desde la configuración
    cargarContenidoPersonalizado();

    // 3. Configurar la música de fondo
    inicializarMusica();

    // 4. Configurar evento de clic en el botón para florecer
    const botonFlorecer = document.getElementById("boton-florecer");
    if (botonFlorecer) {
        botonFlorecer.addEventListener("click", iniciarAnimacionFlor);
    }
});

/* ==========================================================================
   FUNCIÓN: CREAR FONDO ANIMADO DE CORAZONES FLOTANTES
   Genera elementos HTML <span class="corazon-flotante"> dinámicamente con
   tamaños, posiciones y velocidades aleatorias.
   ========================================================================== */

function crearFondoCorazones() {
    const contenedor = document.getElementById("contenedor-corazones");
    if (!contenedor) return;

    // Símbolos de corazones y destellos para variabilidad visual
    const simbolos = ["❤️", "💛", "💖", "✨", "💕"];

    for (let i = 0; i < CONFIGURACION_USUARIO.cantidadCorazones; i++) {
        const corazon = document.createElement("span");
        corazon.classList.add("corazon-flotante");

        // Seleccionar un símbolo aleatorio
        corazon.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];

        // Propiedades aleatorias para dinamismo
        const posicionX = Math.random() * 100; // Posición horizontal (0% a 100%)
        const tamano = Math.random() * 1.5 + 0.8; // Tamaño (0.8rem a 2.3rem)
        const duracion = Math.random() * 5 + 5; // Duración de animación (5s a 10s)
        const retraso = Math.random() * 5; // Retraso inicial (0s a 5s)

        // Aplicar estilos inline
        corazon.style.left = `${posicionX}vw`;
        corazon.style.fontSize = `${tamano}rem`;
        corazon.style.animationDuration = `${duracion}s`;
        corazon.style.animationDelay = `${retraso}s`;

        // Agregar al contenedor
        contenedor.appendChild(corazon);
    }
}

/* ==========================================================================
   FUNCIÓN: CARGAR CONTENIDO PERSONALIZADO EN EL DOM
   Rellena los elementos HTML con los valores configurados en CONFIGURACION_USUARIO
   ========================================================================== */

function cargarContenidoPersonalizado() {
    // Cargar títulos
    const elTitulo = document.querySelector(".titulo-principal");
    const elSubtitulo = document.querySelector(".subtitulo");

    if (elTitulo) elTitulo.textContent = CONFIGURACION_USUARIO.tituloPrincipal;
    if (elSubtitulo) elSubtitulo.textContent = CONFIGURACION_USUARIO.subtituloPrincipal;

    // Cargar galería de fotos
    const contenedorMosaico = document.getElementById("mosaico-fotos");
    if (contenedorMosaico && CONFIGURACION_USUARIO.fotosPareja.length > 0) {
        contenedorMosaico.innerHTML = ""; // Limpiar contenido existente

        CONFIGURACION_USUARIO.fotosPareja.forEach((foto) => {
            const tarjeta = document.createElement("div");
            tarjeta.classList.add("tarjeta-foto");

            tarjeta.innerHTML = `
                <div class="marco-imagen">
                    <img src="${foto.url}" alt="${foto.descripcion}" class="imagen-pareja" onerror="this.src='https://via.placeholder.com/300x300/ffd700/1a031d?text=Nuestra+Foto+💛'">
                </div>
                <p class="pie-foto">${foto.descripcion}</p>
            `;

            contenedorMosaico.appendChild(tarjeta);
        });
    }
}

/* ==========================================================================
   FUNCIÓN: INICIALIZAR Y CONTROLAR MÚSICA DE FONDO
   Configura el elemento de audio y el botón flotante de control (Play/Pause)
   ========================================================================== */

let reproductorAudio = null;

function inicializarMusica() {
    reproductorAudio = document.getElementById("musica-fondo");
    const botonMusica = document.getElementById("boton-musica");

    if (reproductorAudio && CONFIGURACION_USUARIO.musica.archivo) {
        reproductorAudio.src = CONFIGURACION_USUARIO.musica.archivo;
        reproductorAudio.volume = CONFIGURACION_USUARIO.musica.volumen;
    }

    if (botonMusica) {
        botonMusica.addEventListener("click", alternarMusica);
    }
}

/* Alterna entre reproducir y pausar la música */
function alternarMusica() {
    if (!reproductorAudio) return;

    if (reproductorAudio.paused) {
        reproducirMusica();
    } else {
        pausarMusica();
    }
}

/* Inicia la reproducción de la música y actualiza el botón de control */
function reproducirMusica() {
    if (!reproductorAudio) return;

    reproductorAudio.play().then(() => {
        const botonMusica = document.getElementById("boton-musica");
        const iconoMusica = document.getElementById("icono-musica");

        if (botonMusica) botonMusica.classList.add("reproduciendo");
        if (iconoMusica) iconoMusica.textContent = "🎶";
    }).catch((error) => {
        console.warn("La reproducción automática requiere interacción previa del usuario:", error);
    });
}

/* Pausa la música de fondo y actualiza el botón de control */
function pausarMusica() {
    if (!reproductorAudio) return;

    reproductorAudio.pause();
    const botonMusica = document.getElementById("boton-musica");
    const iconoMusica = document.getElementById("icono-musica");

    if (botonMusica) botonMusica.classList.remove("reproduciendo");
    if (iconoMusica) iconoMusica.textContent = "🎵";
}

/* ==========================================================================
   FUNCIÓN: ANIMACIÓN COMPLETA DE FLORECIMIENTO
   Coordina la secuencia: Tallo crece -> Hojas brotan -> Flor se abre ->
   Música inicia -> Sección de mensaje y galería se revelan gradualmente.
   ========================================================================== */

let animacionEjecutada = false;

function iniciarAnimacionFlor() {
    if (animacionEjecutada) return; // Evitar reinicios múltiples
    animacionEjecutada = true;

    // Reproducir música si está activada en la configuración
    if (CONFIGURACION_USUARIO.musica.reproducirAlFlorecer) {
        reproducirMusica();
    }

    const tallo = document.querySelector(".tallo");
    const hojas = document.querySelectorAll(".hoja");
    const cabezaFlor = document.getElementById("cabeza-flor");
    const boton = document.getElementById("boton-florecer");

    // Deshabilitar/ocultar botón suavemente
    if (boton) {
        boton.style.opacity = "0";
        boton.style.transform = "scale(0.8)";
        setTimeout(() => {
            boton.style.display = "none";
        }, 400);
    }

    // Paso 1: Crecer el tallo (0s)
    if (tallo) {
        tallo.classList.add("crecer");
    }

    // Paso 2: Mostrar las hojas (a los 1.2s)
    setTimeout(() => {
        hojas.forEach((hoja) => hoja.classList.add("mostrar"));
    }, 1200);

    // Paso 3: Abrir la flor amarillenta (a los 1.8s)
    setTimeout(() => {
        if (cabezaFlor) {
            cabezaFlor.classList.add("florecer");
        }
    }, 1800);

    // Paso 4: Revelar el mensaje de texto con dedicatoria (a los 2.8s)
    setTimeout(() => {
        const seccionMensaje = document.getElementById("seccion-mensaje");
        if (seccionMensaje) {
            seccionMensaje.classList.add("visible");
            escribirEfectoMensaje();
        }
    }, 2800);

    // Paso 5: Revelar la galería de fotos de pareja (a los 3.8s)
    setTimeout(() => {
        const seccionGaleria = document.querySelector(".seccion-galeria");
        if (seccionGaleria) {
            seccionGaleria.classList.add("visible");
        }
    }, 3800);
}

/* ==========================================================================
   FUNCIÓN: EFECTO MECANOGRAFIADO PARA EL MENSAJE DE DEDICATORIA
   Escribe progresivamente el texto para darle una sensación más romántica.
   ========================================================================== */

function escribirEfectoMensaje() {
    const contenedorTexto = document.getElementById("texto-dedicatoria");
    if (!contenedorTexto) return;

    // Limpiar contenido inicial
    contenedorTexto.innerHTML = "";

    const párrafos = CONFIGURACION_USUARIO.mensajeDedicatoria;
    let parrafoIndex = 0;
    let caracterIndex = 0;

    // Crear primer elemento de párrafo
    let pActual = document.createElement("p");
    pActual.classList.add("parrafo-mensaje");
    contenedorTexto.appendChild(pActual);

    function escribirSiguienteCaracter() {
        if (parrafoIndex < párrafos.length) {
            const textoParrafoActual = párrafos[parrafoIndex];

            if (caracterIndex < textoParrafoActual.length) {
                pActual.textContent += textoParrafoActual.charAt(caracterIndex);
                caracterIndex++;
                setTimeout(escribirSiguienteCaracter, CONFIGURACION_USUARIO.velocidadEscribirTexto);
            } else {
                // Siguiente párrafo
                parrafoIndex++;
                caracterIndex = 0;
                if (parrafoIndex < párrafos.length) {
                    pActual = document.createElement("p");
                    pActual.classList.add("parrafo-mensaje");
                    contenedorTexto.appendChild(pActual);
                    setTimeout(escribirSiguienteCaracter, 300);
                } else {
                    // Agregar firma al terminar todos los párrafos
                    const firma = document.querySelector(".firma-amor");
                    if (firma) {
                        firma.textContent = CONFIGURACION_USUARIO.firmaMensaje;
                    }
                }
            }
        }
    }

    escribirSiguienteCaracter();
}
