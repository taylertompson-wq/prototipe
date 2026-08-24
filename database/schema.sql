-- ==========================================================================
-- SCRIPT DE ESQUEMA DE BASE DE DATOS SQL PARA EL PROYECTO 'CH'
-- ==========================================================================
-- Este archivo define la estructura de datos relacional para el portal indexador:
-- 1. Categorías principales y dinámicas (Juegos, Programas, Emuladores, Mods, etc.)
-- 2. Items / Recursos (Enlaces externos de MEGA, MediaFire, Google Drive, Directo)
-- 3. Marcas y Patrocinadores Publicitarios
-- 4. Experiencias y Juegos de Roblox recomendados
-- 5. Noticias y Comunicados del Editor CH
-- ==========================================================================

-- Tabla de Categorías (Permite creación dinámica desde el panel administrativo)
CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE, -- 'JUEGOS', 'PROGRAMAS', 'EMULADORES'
    slug VARCHAR(100) NOT NULL UNIQUE, -- 'juegos', 'programas', 'emuladores'
    descripcion TEXT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Items / Recursos Indexados (Catálogo de Enlaces Externos)
CREATE TABLE items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    categoria_id INT NOT NULL,
    tipo ENUM('game', 'tool') NOT NULL DEFAULT 'game',
    version VARCHAR(30) NOT NULL DEFAULT 'v1.0.0',
    tamano_archivo VARCHAR(50) NOT NULL, -- Ej. '124.5 MB', '8.9 MB'
    valoracion_inicial INT NOT NULL DEFAULT 5, -- Rango 1-5 estrellas
    descargas_conteo INT NOT NULL DEFAULT 0,
    descripcion_corta VARCHAR(255) NOT NULL,
    descripcion_detallada TEXT NOT NULL,
    url_imagen VARCHAR(255) NOT NULL, -- URL de la portada pixel art
    -- Enlaces de Servidores/Espejos de Descarga Externa
    url_mega VARCHAR(255) NULL,
    url_mediafire VARCHAR(255) NULL,
    url_drive VARCHAR(255) NULL,
    url_directa VARCHAR(255) NULL,
    es_destacado BOOLEAN NOT NULL DEFAULT FALSE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE CASCADE
);

-- Tabla de Publicidad y Patrocinios para Marcas
CREATE TABLE publicidad_marcas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_marca VARCHAR(150) NOT NULL,
    email_contacto VARCHAR(150) NOT NULL,
    sitio_web VARCHAR(255) NULL,
    paquete_plan VARCHAR(50) NOT NULL, -- 'PIXEL 8-BIT', 'NEON 16-BIT', 'ARCADE MASTER'
    detalles_propuesta TEXT NOT NULL,
    estado ENUM('pendiente', 'aprobado', 'rechazado') DEFAULT 'pendiente',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Juegos y Experiencias Roblox Destacadas
CREATE TABLE juegos_roblox (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    creador VARCHAR(100) NOT NULL,
    jugadores_activos VARCHAR(50) NOT NULL, -- Ej. '14.2K'
    porcentaje_likes VARCHAR(20) NOT NULL, -- Ej. '94%'
    genero VARCHAR(50) NOT NULL,
    url_imagen VARCHAR(255) NOT NULL,
    descripcion TEXT NOT NULL,
    url_roblox VARCHAR(255) NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Noticias y Comunicados del Editor CH
CREATE TABLE noticias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    autor VARCHAR(100) NOT NULL DEFAULT 'Editor Jefe CH',
    categoria_noticia VARCHAR(50) NOT NULL DEFAULT 'COMUNICADO OFICIAL',
    contenido TEXT NOT NULL,
    tags VARCHAR(255) NULL, -- Ej. 'Anuncio, Directorio, CH'
    publicado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================================================
-- REGISTROS SEMILLA (SEED DATA)
-- ==========================================================================

-- Categorías
INSERT INTO categorias (id, nombre, slug, descripcion) VALUES
(1, 'JUEGOS', 'juegos', 'Videojuegos independientes, ROM hacks y modificaciones de títulos clásicos'),
(2, 'PROGRAMAS', 'programas', 'Software utilitario, trackers de música de 8 bits y suites artísticas pixel art');

-- Items con enlaces externos
INSERT INTO items (id, titulo, slug, categoria_id, tipo, version, tamano_archivo, valoracion_inicial, descargas_conteo, descripcion_corta, descripcion_detallada, url_imagen, url_mega, url_mediafire, url_drive, url_directa, es_destacado) VALUES
(1, 'Cyberpunk 2099', 'cyberpunk-2099', 1, 'game', 'v2.1.0', '124.5 MB', 5, 124500, 'Explora una ciudad neón llena de crimen.', 'Explora una ciudad neón llena de crimen y secretos.', 'https://picsum.photos/id/180/400/250', 'https://mega.nz', 'https://mediafire.com', 'https://drive.google.com', '#', TRUE),
(2, 'Dragon Quest XXI', 'dragon-quest-xxi', 1, 'game', 'v1.3.2', '89.2 MB', 4, 89200, 'La épica saga de rol pixelado continúa.', 'La épica saga continúa. Recorridos por mazmorras y magia antigua.', 'https://picsum.photos/id/1025/400/250', 'https://mega.nz', 'https://mediafire.com', 'https://drive.google.com', '#', TRUE);

-- Noticias iniciales
INSERT INTO noticias (id, titulo, autor, categoria_noticia, contenido, tags) VALUES
(1, '¡NUEVA ETAPA EN CH! TRANSICIÓN A DIRECTORIO DE ENLACES VERIFICADOS', 'Editor Jefe CH', 'COMUNICADO OFICIAL', 'CH se transforma en un directorio con enlaces en MEGA, MediaFire y Drive.', 'Anuncio, Directorio, CH');
