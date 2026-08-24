# GUÍA DE ARQUITECTURA DE DATOS Y CONEXIÓN RETRO

Esta guía detalla la infraestructura técnica y los pasos necesarios para conectar el Frontend estático pixel art del portal **CH** con una base de datos relacional (como MySQL o PostgreSQL) o plataformas Serverless (como Supabase/Firebase), enfocada en un directorio de enlaces de descarga externa (MEGA, MediaFire, Drive), gestión de publicidad para marcas, escaparate de Roblox y sección de noticias del Editor.

---

## 1. Conexión usando un Backend Tradicional (Node.js + Express + MySQL/PostgreSQL)

En esta arquitectura, el cliente realiza peticiones HTTP (`fetch`) al servidor backend en Node.js, y este se encarga de consultar la base de datos usando las credenciales seguras especificadas en un archivo de variables de entorno `.env`.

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
│   ├── index.html          # Catálogo principal con modal de espejos
│   ├── marcas.html         # Publicidad personalizada para marcas
│   ├── roblox.html         # Muestrario de juegos y experiencias Roblox
│   ├── noticias.html       # Noticias y comunicados del Editor CH
│   ├── style.css           # Estilos de alto contraste neón
│   ├── app.js              # Lógica de catálogo, filtros y autocompletado
│   ├── marcas.js           # Lógica de selección de paquetes comerciales
│   ├── roblox.js           # Lógica de experiencias Roblox
│   ├── noticias.js         # Lógica de feed de boletines
│   ├── admin.html          # Panel administrativo privado
│   └── admin.js            # Comportamientos del panel admin
│
├── /src                    # Código fuente del Backend (API RESTful)
│   ├── server.js           # Punto de entrada de Node/Express
│   └── /routes             # Controladores de endpoints para la API
│       ├── items.js        # GET y POST de catálogo de enlaces
│       ├── marcas.js       # POST de solicitudes publicitarias
│       ├── noticias.js     # GET y POST de publicaciones del editor
│       └── roblox.js       # GET y POST de juegos de Roblox
│
├── package.json            # Dependencias del servidor Node.js
└── .env                    # Credenciales privadas (NO SUBIR A GIT)
```

### 1.2 Código de Conexión de Base de Datos (`database/db_connection.js`)

```javascript
/**
 * ==========================================================================
 * CONECTOR DE BASE DE DATOS MYSQL (database/db_connection.js)
 * ==========================================================================
 */
const mysql = require('mysql2/promise');
require('dotenv').config({ path: '../.env' });

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'retro_user',
    password: process.env.DB_PASSWORD || 'secret_pass',
    database: process.env.DB_NAME || 'ch_retro_portal',
    connectionLimit: 10,
    queueLimit: 0,
    waitForConnections: true
};

const pool = mysql.createPool(dbConfig);

module.exports = {
    query: async (sql, params) => {
        try {
            const [results] = await pool.execute(sql, params);
            return results;
        } catch (error) {
            console.error('[DATABASE ERROR]:', error.message);
            throw error;
        }
    }
};
```

### 1.3 Servidor Express y Rutas de Enlaces y Noticias (`src/server.js`)

```javascript
const express = require('express');
const cors = require('cors');
const db = require('../database/db_connection');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('../public'));

/**
 * 1. GET /api/items (Obtener catálogo de enlaces)
 */
app.get('/api/items', async (req, res) => {
    try {
        const sql = `
            SELECT i.*, c.nombre AS categoria_nombre
            FROM items i
            INNER JOIN categorias c ON i.categoria_id = c.id
            ORDER BY i.creado_en DESC
        `;
        const items = await db.query(sql);
        res.json({ success: true, data: items });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error en la base de datos.' });
    }
});

/**
 * 2. POST /api/marcas (Recibir solicitud de publicidad)
 */
app.post('/api/marcas', async (req, res) => {
    try {
        const { nombre_marca, email_contacto, sitio_web, paquete_plan, detalles_propuesta } = req.body;
        const sql = `
            INSERT INTO publicidad_marcas (nombre_marca, email_contacto, sitio_web, paquete_plan, detalles_propuesta)
            VALUES (?, ?, ?, ?, ?)
        `;
        await db.query(sql, [nombre_marca, email_contacto, sitio_web || null, paquete_plan, detalles_propuesta]);
        res.status(201).json({ success: true, message: 'Solicitud enviada con éxito.' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'No se pudo registrar la solicitud.' });
    }
});

/**
 * 3. GET /api/noticias (Obtener noticias del Editor CH)
 */
app.get('/api/noticias', async (req, res) => {
    try {
        const noticias = await db.query('SELECT * FROM noticias ORDER BY publicado_en DESC');
        res.json({ success: true, data: noticias });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error consultando noticias.' });
    }
});

app.listen(PORT, () => {
    console.log(`[BACKEND CH] Servidor escuchando en http://localhost:${PORT}`);
});
```

---

## 2. Variables de Entorno `.env`

Asegúrate de copiar el archivo `config/.env.example` como `.env` e ingresar las claves del servidor.
