# 🕹️ CH Portal Retro - Página Estática Pixel Art

Este proyecto es una página web totalmente **estática** (sin servidor backend ni base de datos) diseñada con una estética neón retro pixel art de 8-bits y 16-bits.

---

## 📁 ESTRUCTURA DEL PROYECTO

```text
CH/
├── index.html   # Estructura HTML unificada (Biblioteca, Reseñas, Avisos)
├── style.css    # Estilos CSS simplificados (neones, pixel art, responsive)
├── app.js       # Arrays de datos estáticos y lógica de interacción
├── README.md    # Documentación de uso y edición
└── assets/      # Recursos gráficos locales opcionales
```

---

## 🚀 CÓMO EJECUTAR EL PROYECTO

Para ver y probar la página web en tu computadora:

1. Abre directamente el archivo **`index.html`** haciendo doble clic o arrastrándolo a cualquier navegador web (Chrome, Firefox, Edge, Safari, Brave).
2. **No requiere servidor**, ni Node.js, ni bases de datos, ni instalación de paquetes.

---

## ✏️ CÓMO EDITAR Y AÑADIR NUEVO CONTENIDO

Toda la información del portal se gestiona directamente editando el archivo **`app.js`**, el cual contiene 3 arrays de objetos JavaScript muy sencillos:

### 1. 📚 Añadir o modificar Juegos / Programas (`BIBLIOTECA`)

Edita el array `BIBLIOTECA` en `app.js`:

```javascript
const BIBLIOTECA = [
    {
        id: 9,
        title: "Nombre de tu Juego",
        category: "JUEGOS", // "JUEGOS" o "PROGRAMAS"
        version: "v1.0.0",
        size: "150.0 MB",
        rating: 5, // 1 al 5
        downloads: "10.5K",
        description: "Breve descripción de tu juego o programa...",
        tags: ["Retro", "Indie", "Acción"],
        image: "https://enlace-a-tu-imagen.jpg",
        featured: true, // true para destacar arriba, false para recientes
        links: {
            mega: "https://mega.nz/file/...",
            mediafire: "https://mediafire.com/file/...",
            drive: "https://drive.google.com/...",
            direct: "#"
        }
    }
];
```

### 2. 📝 Añadir o modificar Reseñas (`RESENAS`)

Edita el array `RESENAS` en `app.js`:

```javascript
const RESENAS = [
    {
        id: 4,
        title: "Mapa: Mi Ciudad Pixel",
        platform: "ROBLOX", // "ROBLOX", "MINECRAFT", "DISCORD", etc.
        rating: 5,
        image: "https://enlace-a-imagen-del-mapa.jpg",
        review: "Reseña detallada del mapa o experiencia...",
        link: "https://www.roblox.com/games/..."
    }
];
```

### 3. 📰 Añadir o modificar Avisos y Noticias (`AVISOS`)

Edita el array `AVISOS` en `app.js` (se mostrarán automáticamente ordenados del más reciente al más antiguo):

```javascript
const AVISOS = [
    {
        id: 4,
        title: "¡Anuncio de actualización!",
        date: "2026-08-24", // Formato YYYY-MM-DD
        category: "ANUNCIO", // "ANUNCIO", "NOTICIA", "ACTUALIZACIÓN"
        content: "Escribe aquí el comunicado oficial que deseas publicar..."
    }
];
```

---

## 🎨 PERSONALIZACIÓN DE COLORES Y ESTILOS

Si deseas cambiar la paleta neón, abre `style.css` y modifica las variables CSS en la raíz (`:root`):

- `--color-pink-neon`: Color fucsia neón de botones y títulos (`#ff2a74`).
- `--color-blue-neon`: Color azul neón secundario (`#00f3ff`).
- `--color-bg-darker`: Fondo oscuro principal (`#0c0813`).
- `--color-gold`: Color dorado de estrellas (`#ffd700`).
