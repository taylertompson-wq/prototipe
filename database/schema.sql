-- ==========================================================================
-- SCRIPT DE ESQUEMA DE BASE DE DATOS SQL PARA EL PROYECTO 'CH'
-- ==========================================================================
-- Este archivo define las tablas lógicas requeridas para almacenar:
-- 1. Usuarios y Roles (Permisos de administradores, donantes, y usuarios comunes)
-- 2. Categorías principales y dinámicas (Juegos, Programas, Emuladores, etc.)
-- 3. Items de Contenido (Juegos, Mods, Herramientas, portadas, metadatos)
-- 4. Registro de Donaciones recibidas
-- ==========================================================================

-- Tabla de Roles de Usuario
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL UNIQUE, -- 'admin', 'user', 'donator'
    descripcion VARCHAR(255) NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Usuarios (Comunes y Administradores)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- Contraseña encriptada en el host (p. ej. bcrypt)
    rol_id INT NOT NULL DEFAULT 2, -- Por defecto 'user' (Usuario Común)
    discord_tag VARCHAR(50) NULL, -- Integración con Discord opcional para insignias
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE RESTRICT
);

-- Tabla de Categorías (Permite añadir categorías dinámicas creadas desde el panel)
CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE, -- 'JUEGOS', 'PROGRAMAS', 'EMULADORES'
    slug VARCHAR(100) NOT NULL UNIQUE, -- 'juegos', 'programas', 'emuladores'
    descripcion TEXT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Juegos y Programas (Items / Contenido)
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
    url_descarga VARCHAR(255) NOT NULL, -- URL del ejecutable/zip retro
    es_destacado BOOLEAN NOT NULL DEFAULT FALSE, -- Destacado en pantalla de inicio
    creado_por INT NOT NULL, -- ID del Admin/User que lo subió
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE CASCADE,
    FOREIGN KEY (creado_por) REFERENCES usuarios(id) ON DELETE RESTRICT
);

-- Tabla de Historial de Donaciones (Para control administrativo y desbloqueo de insignias)
CREATE TABLE donaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NULL, -- NULL si es donación anónima
    metodo VARCHAR(50) NOT NULL, -- 'bitcoin', 'paypal', 'patreon'
    monto DECIMAL(10, 2) NOT NULL, -- Monto en USD
    transaccion_hash VARCHAR(255) NULL, -- Hash de transacción cripto o id de pasarela
    mensaje TEXT NULL, -- Mensaje de apoyo para mostrar
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

-- ==========================================================================
-- REGISTROS DE PRUEBA / SEMILLAS DE BASE DE DATOS (SEED DATA)
-- ==========================================================================

-- Insertar Roles
INSERT INTO roles (id, nombre_rol, descripcion) VALUES
(1, 'admin', 'Administrador con acceso total al panel de carga y edición'),
(2, 'user', 'Usuario general que puede descargar, registrarse y donar'),
(3, 'donator', 'Usuario que ha apoyado económicamente y tiene privilegios visuales');

-- Insertar Categorías iniciales
INSERT INTO categorias (id, nombre, slug, descripcion) VALUES
(1, 'JUEGOS', 'juegos', 'Videojuegos independientes, ROM hacks y modificaciones de títulos clásicos'),
(2, 'PROGRAMAS', 'programas', 'Software utilitario, trackers de música de 8 bits y suites artísticas pixel art');

-- Insertar Usuario Administrador inicial (La contraseña es un hash de prueba para 'admin123')
INSERT INTO usuarios (id, username, email, password_hash, rol_id, discord_tag) VALUES
(1, 'AdminRetro', 'admin@ch.com', '$2b$12$6K/GidZ6Z/M74q9M6gX6re7U5Z5N4Y7K7v7S7H7O7G7e7T7C7H7O', 1, 'admin_ch#1337');

-- Insertar Usuario Común de prueba (La contraseña es un hash de prueba para 'usuario123')
INSERT INTO usuarios (id, username, email, password_hash, rol_id, discord_tag) VALUES
(2, 'PixelGamer', 'user@ch.com', '$2b$12$R6aY.eD06N4gW9M8t9b7O.3UuE2qG0v6P6a9F9e9D9i9N9j9S9O', 2, 'pixel_gamer#1995');

-- Insertar Registros de Contenido iniciales (Mismo contenido de app.js)
INSERT INTO items (id, titulo, slug, categoria_id, tipo, version, tamano_archivo, valoracion_inicial, descargas_conteo, descripcion_corta, descripcion_detallada, url_imagen, url_descarga, es_destacado, creado_por) VALUES
(1, 'Cyberpunk 2099', 'cyberpunk-2099', 1, 'game', 'v2.1.0', '124.5 MB', 5, 124500, 'Explora una ciudad neón llena de crimen.', 'Explora una ciudad neón llena de crimen y secretos. Edición completa con todos los DLC.', 'https://picsum.photos/id/180/400/250', '#', TRUE, 1),
(2, 'Dragon Quest XXI', 'dragon-quest-xxi', 1, 'game', 'v1.3.2', '89.2 MB', 4, 89200, 'La épica saga de rol pixelado continúa.', 'La épica saga continúa. Recorridos por mazmorras, dragones y magia antigua.', 'https://picsum.photos/id/1025/400/250', '#', TRUE, 1),
(5, 'Pixel Studio Suite', 'pixel-studio-suite', 2, 'tool', 'v9.4.0', '18.4 MB', 5, 312400, 'Suite de edición y creación pixel art.', 'Suite de edición y creación completa para artistas pixel art. Incluye capas y animación.', 'https://picsum.photos/id/250/400/250', '#', FALSE, 1);
