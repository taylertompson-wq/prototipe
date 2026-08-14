# GUÍA DE ARQUITECTURA DE DATOS Y CONEXIÓN RETRO

Esta guía detalla la infraestructura técnica y los pasos necesarios para conectar el Frontend estático pixel art de la página web **CH** con una base de datos relacional (como MySQL o PostgreSQL) o plataformas modernas Serverless (como Supabase o Firebase), a través de un Backend simple en Node.js/Express.

Incluye la lógica requerida para la **Creación Dinámica de Categorías** y la **Autenticación Segura de Usuarios Comunes** (Registro, Comprobación e Inicio de Sesión).

---

## 1. Conexión usando un Backend Tradicional (Node.js + Express + MySQL/PostgreSQL)

En esta arquitectura, el cliente (JavaScript en el navegador) realiza peticiones HTTP (`fetch`) al servidor backend en Node.js, y este se encarga de consultar la base de datos usando las credenciales seguras especificadas en un archivo de variables de entorno `.env`.

### 1.1 Estructura Recomendada del Proyecto Completo

```text
/proyecto-ch-retro
│
├── /config                 # Configuraciones globales
│   └── .env.example        # Plantilla de variables de entorno
│
├── /database               # Modelos y esquemas de BD
│   ├── schema.sql          # Creación de tablas e inserciones iniciales
│   └── db_connection.js    # Conexión pool con el gestor de BD (MySQL/Postgres)
│
├── /public                 # Frontend estático (Servido al cliente)
│   ├── assets/             # Fuentes, imágenes y sprites pixel art
│   ├── index.html          # Portal principal retro con drawer de hamburguesa
│   ├── style.css           # Estilos de alto contraste neón
│   ├── app.js              # Lógica de filtros, búsqueda, login y registro
│   ├── admin.html          # Panel administrativo privado con form de categorías
│   └── admin.js            # Comportamientos del panel admin
│
├── /src                    # Código fuente del Backend (API RESTful)
│   ├── server.js           # Punto de entrada de Node/Express
│   └── /routes             # Controladores de endpoints para la API
│       ├── auth.js         # POST /api/register y POST /api/login (Comprobación en BD)
│       ├── categorias.js   # GET y POST /api/categorias (Creación dinámica)
│       ├── items.js        # GET y POST /api/items (Juegos/Programas)
│       └── donations.js    # POST y GET de donaciones recibidas
│
├── package.json            # Dependencias del servidor Node.js
└── .env                    # Credenciales privadas (NO SUBIR A GIT)
```

### 1.2 Código de Conexión de Base de Datos (`database/db_connection.js`)

A continuación se muestra un ejemplo completamente comentado de cómo configurar una conexión de base de datos relacional MySQL robusta en Node.js mediante Pools de Conexiones:

```javascript
/**
 * ==========================================================================
 * CONECTOR DE BASE DE DATOS RETRO MYSQL (database/db_connection.js)
 * ==========================================================================
 * Este módulo lee las variables de entorno privadas del archivo .env y
 * crea un pool de conexiones reutilizables para optimizar el rendimiento.
 */

const mysql = require('mysql2/promise'); // Módulo moderno con soporte a promesas (async/await)
require('dotenv').config({ path: '../.env' }); // Cargar variables del archivo .env

// Configuración de los parámetros de conexión
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'retro_user',
    password: process.env.DB_PASSWORD || 'secret_pixel_pass',
    database: process.env.DB_NAME || 'ch_retro_portal',
    connectionLimit: 10,               // Número máximo de conexiones simultáneas en el pool
    queueLimit: 0,                     // Sin límite para la cola de solicitudes en espera
    waitForConnections: true           // Esperar que se libere una conexión si se alcanza el límite
};

// Crear el Pool de Conexiones
const pool = mysql.createPool(dbConfig);

console.log(`[DATABASE] Pool de conexiones creado para el host: ${dbConfig.host}:${dbConfig.port}`);

// Exportar el pool de forma segura para realizar consultas SQL desde el backend
module.exports = {
    /**
     * Ejecuta una consulta SQL en la base de datos de forma asíncrona.
     * @param {string} sql - Consulta SQL estructurada (Ej: "SELECT * FROM items WHERE es_destacado = ?")
     * @param {Array} params - Valores sanitizados para prevenir ataques de Inyección SQL
     */
    query: async (sql, params) => {
        try {
            const [results] = await pool.execute(sql, params);
            return results;
        } catch (error) {
            console.error('[DATABASE ERROR] Falló la ejecución de la consulta SQL:', error.message);
            throw error; // Propagar error para manejo en rutas superiores de Express
        }
    }
};
```

### 1.3 Controladores de Autenticación de Usuarios (`src/routes/auth.js`)

Este módulo maneja el **registro** de personas comunes, encripta contraseñas usando `bcrypt`, y comprueba las credenciales guardadas en la base de datos física para **iniciar sesión**:

```javascript
/**
 * ==========================================================================
 * CONTROLADOR DE AUTENTICACIÓN Y USUARIOS COMUNES (src/routes/auth.js)
 * ==========================================================================
 * Rutas destinadas a registrar nuevos perfiles de usuario en la base de datos
 * y comprobar credenciales de forma segura usando bcrypt.
 */

const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt'); // Librería estándar para hashing seguro
const db = require('../../database/db_connection');

// Salt rounds para encriptación bcrypt
const SALT_ROUNDS = 12;

/**
 * 1. POST /api/register
 * Registra un usuario común desde el formulario de la página web.
 */
router.post('/register', async (req, res) => {
    try {
        const { username, email, password, discord_tag } = req.body;

        // Validación de campos obligatorios
        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: 'Faltan campos requeridos.' });
        }

        // Comprobar si el usuario o email ya existen
        const userExists = await db.query(
            'SELECT id FROM usuarios WHERE username = ? OR email = ? LIMIT 1',
            [username, email]
        );

        if (userExists.length > 0) {
            return res.status(400).json({ success: false, message: 'El usuario o correo electrónico ya están registrados.' });
        }

        // Encriptar la contraseña antes de guardarla en la base de datos
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        // Guardar el nuevo usuario con rol_id = 2 (Usuario Común)
        const sql = `
            INSERT INTO usuarios (username, email, password_hash, rol_id, discord_tag)
            VALUES (?, ?, ?, 2, ?)
        `;
        const result = await db.query(sql, [username, email, hashedPassword, discord_tag || null]);

        res.status(201).json({
            success: true,
            message: '¡Usuario registrado correctamente!',
            data: { id: result.insertId, username, email, role: 'USER' }
        });

    } catch (error) {
        console.error('[AUTH ERROR] Error en registro:', error.message);
        res.status(500).json({ success: false, message: 'Error interno al procesar el registro.' });
    }
});

/**
 * 2. POST /api/login
 * Comprueba las credenciales en la base de datos e inicia sesión.
 */
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Usuario y contraseña requeridos.' });
        }

        // Buscar el usuario y su rol en la base de datos
        const users = await db.query(
            `SELECT u.*, r.nombre_rol
             FROM usuarios u
             INNER JOIN roles r ON u.rol_id = r.id
             WHERE u.username = ? LIMIT 1`,
            [username]
        );

        if (users.length === 0) {
            return res.status(401).json({ success: false, message: 'Credenciales inválidas. Comprobación fallida.' });
        }

        const user = users[0];

        // Comprobar si el hash de la contraseña coincide
        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) {
            return res.status(401).json({ success: false, message: 'Credenciales inválidas. Comprobación fallida.' });
        }

        // Autenticación exitosa (Aquí se generaría opcionalmente un JWT Token)
        res.json({
            success: true,
            message: 'Comprobación exitosa. ¡Conectado!',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.nombre_rol.toUpperCase()
            }
        });

    } catch (error) {
        console.error('[AUTH ERROR] Error en inicio de sesión:', error.message);
        res.status(500).json({ success: false, message: 'Error interno en el servidor.' });
    }
});

module.exports = router;
```

### 1.4 Controlador de Creación Dinámica de Categorías (`src/routes/categorias.js`)

Este módulo maneja el endpoint consultado desde el formulario administrativo para insertar y dar de alta nuevas casillas de filtrado:

```javascript
/**
 * ==========================================================================
 * CONTROLADOR DE CATEGORÍAS DINÁMICAS (src/routes/categorias.js)
 * ==========================================================================
 * Rutas destinadas a obtener todas las categorías e insertar nuevas desde el panel.
 */

const express = require('express');
const router = express.Router();
const db = require('../../database/db_connection');

/**
 * 1. GET /api/categorias
 * Obtiene todas las categorías activas en el sistema para renderizar filtros.
 */
router.get('/', async (req, res) => {
    try {
        const list = await db.query('SELECT * FROM categorias ORDER BY nombre ASC');
        res.json({ success: true, data: list });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al consultar categorías.' });
    }
});

/**
 * 2. POST /api/categorias (ENDPOINT PRIVADO - ADMIN)
 * Inserta una nueva categoría enviada desde el panel administrativo de CH.
 */
router.post('/', async (req, res) => {
    try {
        const { nombre, slug, descripcion } = req.body;

        if (!nombre || !slug) {
            return res.status(400).json({ success: false, message: 'Nombre y Slug son requeridos.' });
        }

        // Sanitizar el nombre a mayúsculas
        const catName = nombre.toUpperCase();
        const catSlug = slug.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        // Insertar en la BD relacional
        const sql = `
            INSERT INTO categorias (nombre, slug, descripcion)
            VALUES (?, ?, ?)
        `;
        const result = await db.query(sql, [catName, catSlug, descripcion || null]);

        res.status(201).json({
            success: true,
            message: 'Categoría creada e incorporada dinámicamente.',
            data: { id: result.insertId, nombre: catName, slug: catSlug }
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ success: false, message: 'Esa categoría o slug ya existen en la base de datos.' });
        }
        res.status(500).json({ success: false, message: 'Error interno al registrar categoría.' });
    }
});

module.exports = router;
```

---

## 2. Integración Serverless (BaaS - Supabase / Firebase)

Si decides prescindir de un servidor propio en Node.js, puedes usar los SDKs nativos de estas plataformas para registrar usuarios y categorías directamente desde tu JS de cliente:

### 2.1 Conexión y Autenticación con SUPABASE
Supabase automatiza el proceso de registro y comprobación de datos sin tener que escribir código bcrypt manual, ya que lo hace internamente:

```javascript
// REGISTRAR USUARIO DIRECTAMENTE EN SUPABASE
async function registerUserInSupabase(email, password, username, discord) {
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                username: username,
                discord_tag: discord
            }
        }
    });
    if (error) {
        console.error("Fallo de registro:", error.message);
    } else {
        console.log("Registrado con éxito:", data.user);
    }
}

// INICIAR SESIÓN Y COMPROBAR DATOS
async function loginUserInSupabase(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });
    if (error) {
        console.error("Error al comprobar credenciales:", error.message);
    } else {
        console.log("Inicio de sesión completado:", data.user);
    }
}
```

---

## 3. Seguridad, Credenciales y Variables de Entorno

**REGLA DE ORO DE SEGURIDAD RETRO:** Nunca escribas contraseñas, tokens de API o hashes secretos directamente en archivos de código fuente que se suben a repositorios públicos de GitHub.

### 3.1 El archivo `.env`
Este archivo contiene las credenciales de tu PC. **Debe ser agregado al archivo `.gitignore`** para evitar fugas de contraseñas.
Vea la plantilla de ejemplo proporcionada en `/config/.env.example`.
