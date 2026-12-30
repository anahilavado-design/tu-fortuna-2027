# Tu fortuna 2027

Sitio estático (HTML/CSS/JS, sin build) + dos funciones opcionales de métricas. De Ani, para ti.

## 1. Subir a GitHub
1. Entra a github.com → **New repository**. Nombre: `tu-fortuna-2027`. Público o privado (ambos funcionan con Vercel). No marques "Add a README".
2. En la página del repo nuevo: **uploading an existing file**.
3. Descomprime el zip y arrastra **el contenido de la carpeta `site`** (index.html, app.js, data.js, style.css, config.js, package.json, og.png, dashboard.html y las carpetas `api`, `assets`, `fonts`). Importante: `index.html` debe quedar en la raíz del repo, no dentro de otra carpeta.
4. **Commit changes**.

## 2. Desplegar en Vercel
1. vercel.com → **Sign up / Log in with GitHub**.
2. **Add New → Project** → elige `tu-fortuna-2027` → **Import**.
3. Framework Preset: **Other**. Build command y Output directory: vacíos. **Deploy**.
4. En 1 minuto tienes una URL tipo `tu-fortuna-2027.vercel.app`. En **Settings → Domains** puedes cambiarla por otra `algo.vercel.app` disponible.

## 3. Poner la URL final (imagen de vista previa en WhatsApp)
En `index.html` reemplaza `fortunetellerfromanarmy.vercel.app` (og:image) por tu URL final → commit → Vercel redespliega solo.
Prueba pegando el link en un chat de WhatsApp: debe salir la imagen. Si no sale al primer intento, WhatsApp guarda caché; prueba con `?v=2` al final.

## 4. Métricas (cuentan desde el 29 dic 2026 hasta el 31 ene 2027)
Cuenta: aperturas, galletas abiertas, toques a WhatsApp y textos copiados. Privado, sin cookies ni datos personales.
1. En tu proyecto de Vercel: **Storage → Create Database → Upstash (Redis)** → plan gratis → conéctalo al proyecto. Esto crea solas `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`. (Si te aparecen como `KV_REST_API_URL` y `KV_REST_API_TOKEN`, créalas también con los nombres de arriba en **Settings → Environment Variables**, con los mismos valores.)
2. En **Settings → Environment Variables** agrega `ADMIN_KEY` con una clave larga que inventes (solo tú la sabes).
3. En `config.js` cambia `metricsEndpoint: ""` por `metricsEndpoint: "/api/track"` → commit.
4. **Deployments → ⋯ → Redeploy** (las variables nuevas solo aplican en un despliegue nuevo).
5. Tu panel: `https://TU-URL/dashboard.html?key=TU_ADMIN_KEY`. Guárdalo en favoritos.
6. Prueba: abre tu sitio, toca una cara y recarga el panel: "Galletas abiertas" debe subir a 1. Esas pruebas tuyas cuentan; anótalas o réstalas.

Canales: añade `?src=joobee`, `?src=whatsapp`, `?src=linkedin` al link para ver de dónde llegan.

## Pendiente de ti
- Revisar el texto de "Sobre el proyecto" (`config.js`, `about`).
- Revisar el inglés (`data.js`, campos `en`, `wen`).
- No tocar `assets/` ni `fonts/` (autoalojadas).
