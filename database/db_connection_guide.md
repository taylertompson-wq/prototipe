# GUÍA DE ARQUITECTURA DE DATOS Y CONEXIÓN RETRO

Esta guía detalla la infraestructura técnica y los pasos necesarios para conectar el Frontend estático pixel art de la página web **CH** con una base de datos relacional (como MySQL o PostgreSQL) o plataformas modernas Serverless (como Supabase o Firebase), a través de un Backend simple en Node.js/Express.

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
│   ├── index.html          # Portal principal retro
│   ├── style.css           # Estilos de alto contraste neón
│   ├── app.js              # Lógica de renderizado y filtros dinámicos
│   ├── admin.html          # Panel administrativo privado
│   └── admin.js            # Comportamientos del panel admin
│
├── /src                    # Código fuente del Backend (API RESTful)
│   ├── server.js           # Punto de entrada de Node/Express
│   └── /routes             # Controladores de endpoints para la API
│       ├── items.js        # GET, POST, PUT, DELETE de juegos/programas
│       └── donations.js    # POST y GET de donaciones recibidas
│
├── package.json            # Dependencias del servidor Node.js
└── .env                    # Credenciales privadas (NO SUBIR A GIT)
```

### 1.2 Código del Conector de Base de Datos (`database/db_connection.js`)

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

### 1.3 Ejemplo de Servidor Backend Simple (`src/server.js`)

He aquí cómo Express expone los datos de la base de datos mediante endpoints JSON para que el frontend (`app.js`) los consuma vía API REST:

```javascript
/**
 * ==========================================================================
 * SERVIDOR PRINCIPAL BACKEND NODE.JS + EXPRESS (src/server.js)
 * ==========================================================================
 * Este script configura los endpoints de la API REST que sirven de puente
 * entre la UI pixel art de la página web y nuestra Base de Datos física.
 */

const express = require('express');
const cors = require('cors'); // Habilita peticiones cruzadas desde el navegador
const db = require('../database/db_connection'); // Importar conector SQL anterior

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares estándar
app.use(cors());
app.use(express.json()); // Permite analizar cuerpos en formato JSON
app.use(express.static('../public')); // Sirve el frontend estático automáticamente

// --- ENDPOINTS DE LA API ---

/**
 * 1. GET /api/items
 * Devuelve todos los juegos y programas de la BD, permitiendo filtros opcionales.
 * Consumido por el frontend en app.js para renderizar la cuadrícula interactiva.
 */
app.get('/api/items', async (req, res) => {
    try {
        const { categoria, buscar } = req.query;
        let querySql = `
            SELECT i.*, c.nombre AS categoria_nombre
            FROM items i
            INNER JOIN categorias c ON i.categoria_id = c.id
            WHERE 1=1
        `;
        const params = [];

        // Filtro por categoría opcional
        if (categoria && categoria !== 'ALL') {
            querySql += ' AND c.nombre = ?';
            params.push(categoria);
        }

        // Filtro por barra de búsqueda dinámica
        if (buscar) {
            querySql += ' AND (i.titulo LIKE ? OR i.descripcion_corta LIKE ?)';
            const searchParam = `%${buscar}%`;
            params.push(searchParam, searchParam);
        }

        querySql += ' ORDER BY i.creado_en DESC';

        const items = await db.query(querySql, params);
        res.json({ success: true, count: items.length, data: items });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error interno de base de datos.' });
    }
});

/**
 * 2. POST /api/items (ENDPOINT PRIVADO)
 * Endpoint consumido por el Panel de Administración (admin.js) para subir nuevo software.
 */
app.post('/api/items', async (req, res) => {
    try {
        const { titulo, categoria_id, tipo, version, tamano_archivo, valoracion, descripcion_corta, descripcion_detallada, url_imagen } = req.body;

        // Validación básica
        if (!titulo || !categoria_id || !version || !tamano_archivo) {
            return res.status(400).json({ success: false, message: 'Faltan campos obligatorios en el formulario.' });
        }

        // Generar slug básico
        const slug = titulo.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

        const sql = `
            INSERT INTO items
            (titulo, slug, categoria_id, tipo, version, tamano_archivo, valoracion_inicial, descripcion_corta, descripcion_detallada, url_imagen, url_descarga, creado_por)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '#', 1)
        `;
        const params = [titulo, slug, categoria_id, tipo, version, tamano_archivo, valoracion || 5, descripcion_corta, descripcion_detallada, url_imagen];

        await db.query(sql, params);
        res.status(201).json({ success: true, message: '¡Item publicado con éxito en la base de datos!' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'No se pudo guardar el item.' });
    }
});

// Arrancar el Servidor
app.listen(PORT, () => {
    console.log(`========================================================`);
    console.log(`[BACKEND] ¡Servidor Retro CH en línea!`);
    console.log(`[BACKEND] Escuchando peticiones en: http://localhost:${PORT}`);
    console.log(`========================================================`);
});
```

---

## 2. Integración Serverless (BaaS - Supabase / Firebase)

Si se desea evitar configurar un servidor backend Node.js propio, se puede optar por una solución moderna serverless (Backend-as-a-Service) donde el Frontend se conecta **directamente** a la base de datos mediante su API segura.

### 2.1 Conexión Directa con SUPABASE (PostgreSQL + API RESTful en Tiempo Real)

Supabase es ideal debido a que provee una base de datos Postgres real y un SDK de JavaScript muy amigable:

1. **Instalación o Vinculación del script del SDK de Supabase** en el encabezado de `public/index.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   ```

2. **Inicialización de la conexión en `public/app.js`**:
   ```javascript
   // Cargar credenciales desde las configuraciones del entorno (o constantes configuradas de forma segura)
   const SUPABASE_URL = "https://tu-proyecto-id.supabase.co";
   const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR1L...";

   // Inicializar cliente global
   const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
   ```

3. **Función de consulta dinámica de items**:
   ```javascript
   async function fetchItemsFromSupabase() {
       let { data: items, error } = await supabase
           .from('items')
           .select('*, categorias(nombre)')
           .eq('es_destacado', true);

       if (error) {
           console.error("Error consultando Supabase:", error);
           return;
       }
       console.log("Juegos recuperados de la nube:", items);
       // Renderizar las tarjetas con los datos recibidos...
   }
   ```

---

## 3. Seguridad, Credenciales y Variables de Entorno

**REGLA DE ORO DE SEGURIDAD RETRO:** Nunca escribas contraseñas, tokens de API o hashes secretos directamente en archivos de código fuente que se suben a repositorios públicos de GitHub.

### 3.1 El archivo `.env`
Este archivo contiene las credenciales locales de desarrollo de tu PC. **Debe ser agregado al archivo `.gitignore`** para evitar fugas de contraseñas.
Vea la plantilla de ejemplo proporcionada en `/config/.env.example`.

### 3.2 Despliegue en Producción
Cuando subas el proyecto a plataformas como Render, Railway, Vercel o Heroku, no debes subir el archivo `.env`. En su lugar, debes configurar estas mismas claves en el panel administrativo del servicio (Sección de *Environment Variables* o *Variables de Entorno*). El servidor leerá `process.env.DB_PASSWORD` sin necesidad de archivos físicos.
