# My English World 🌸

Academia personal de inglés, de **A0 (desde cero)** a **C2 (dominio)**. Es una aplicación web estática e instalable (PWA): no necesita servidor, base de datos, Claude ni servicios de pago para funcionar.

- **Plan académico y técnico completo:** [docs/PLAN.md](docs/PLAN.md)
- **Registro de lo construido:** [docs/PROGRESO.md](docs/PROGRESO.md)

---

## 1. Qué hay dentro

```
index.html              página principal
manifest.webmanifest    datos para instalarla como app
sw.js                   service worker: la guarda en el dispositivo para usarla sin conexión
css/styles.css          diseño (paleta pastel, modo oscuro, móvil)
js/app.js               navegación y las 18 secciones
js/store.js             guardado del progreso, copias de seguridad JSON/CSV
js/exercises.js         motor de ejercicios y corrección automática
js/srs.js               repetición espaciada (algoritmo SM-2 simplificado)
js/speech.js            audio (voz del navegador), grabación y reconocimiento de voz
data/curriculum.js      índice maestro: 7 niveles × 100 unidades
data/phonetics.js       biblioteca fonética IPA y pares mínimos
data/units/*.js         el contenido completo de cada unidad
icons/                  iconos de la app
```

No hay paso de compilación: los archivos que ves son exactamente los que se publican.

## 2. Abrirla en tu computadora (sin publicar)

Los módulos de JavaScript no funcionan abriendo `index.html` con doble clic; necesitas un servidor local mínimo. Con Python instalado:

```bash
cd my-english-world
python -m http.server 8000
```

Abre `http://localhost:8000`.

## 3. Publicarla gratis

Cualquier alojamiento de sitios estáticos sirve. Recomendado: **Cloudflare Pages** (plan gratuito: 500 publicaciones al mes, hasta 20 000 archivos, 25 MiB por archivo; ancho de banda sin límite publicado para sitios estáticos. Límites consultados en diciembre de 2026 en https://developers.cloudflare.com/pages/platform/limits/).

### Opción A: Cloudflare Pages conectado a GitHub (se actualiza sola)
1. Crea una cuenta gratuita en https://dash.cloudflare.com (no pide tarjeta para Pages).
2. *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → elige el repositorio `my-english-world`.
3. Configuración de compilación: *Framework preset* **None**, *Build command* **vacío**, *Build output directory* **/** (raíz).
4. *Save and Deploy*. Obtendrás un enlace como `https://my-english-world.pages.dev`.
5. Cada cambio que se suba a la rama `main` se publica automáticamente.

### Opción B: Cloudflare Pages sin GitHub (subida manual)
*Workers & Pages* → *Create* → *Pages* → *Upload assets* → arrastra la carpeta del proyecto.

### Opción C: GitHub Pages
Solo es gratis si el repositorio es **público**. *Settings → Pages → Deploy from a branch → main / (root)*. Enlace: `https://USUARIO.github.io/my-english-world/`.

### Opción D: Netlify
https://app.netlify.com/drop → arrastra la carpeta.

## 4. Instalarla como app

**iPhone (Safari):** abre el enlace en Safari → botón *Compartir* (cuadrado con flecha) → *Añadir a pantalla de inicio* → *Añadir*. Ábrela siempre desde ese icono. Motivo: Safari puede borrar los datos de un sitio web si no lo visitas durante 7 días de uso del navegador; Apple explicó que las apps añadidas a la pantalla de inicio llevan su propio conteo de días, así que no deberían perder datos por no abrir Safari. Aun así hay reportes de borrados en algunos casos, por eso las copias de seguridad de la sección 5 son importantes.

**Android (Chrome):** abre el enlace → menú ⋮ → *Instalar aplicación* (o *Añadir a pantalla de inicio*).

**Windows (Edge o Chrome):** abre el enlace → icono de instalar en la barra de direcciones (o menú → *Aplicaciones* → *Instalar este sitio como aplicación*).

## 5. Tu progreso y las copias de seguridad

- El progreso se guarda en el **almacenamiento local del navegador** (`localStorage`) del dispositivo donde estudias. Límite aproximado: unos 5 MB, suficiente para años de progreso.
- **No se sincroniza solo** entre el iPhone y la laptop. Cada dispositivo tiene su propio progreso.
- **Copia de seguridad:** *Configuración → Exportar copia completa (JSON)*. Guarda el archivo en iCloud Drive, Google Drive o tu correo.
- **Restaurar o pasar a otro dispositivo:** *Configuración → Importar copia* y elige el archivo. Reemplaza el progreso de ese dispositivo.
- **Vocabulario en hoja de cálculo:** *Exportar vocabulario (CSV)* (se abre con Excel o Google Sheets).
- Haz una copia al menos cada dos semanas (la app te lo recuerda).

Si en el futuro quieres sincronización automática, hace falta un servicio de base de datos en la nube con cuenta de usuario. No se ha implementado porque podría generar costos o depender de un proveedor.

## 6. Actualizarla

1. Edita o añade archivos (por ejemplo una unidad nueva en `data/units/`).
2. Si añades una unidad: impórtala en `data/units/index.js` y añade su ruta a la lista `ASSETS` de `sw.js`.
3. Cambia `VERSION` en `sw.js` (por ejemplo `mew-v1.0.1`) para que los dispositivos descarguen la versión nueva.
4. Sube los cambios a GitHub (Cloudflare publica solo) o vuelve a subir la carpeta.

Las unidades son archivos de texto con una estructura fija; puedes copiar `A0-001.js` como plantilla.

## 7. Migrar a otro alojamiento

Como es un sitio estático, migrar es copiar la carpeta: descarga el repositorio (*Code → Download ZIP* en GitHub) y súbelo a cualquier otro proveedor de la sección 3. Tu progreso no se pierde al migrar porque vive en tu dispositivo y en tus copias JSON; ojo: el navegador asocia los datos a la dirección web, así que **al cambiar de enlace exporta tu copia en el enlace viejo e impórtala en el nuevo**.

## 8. Costos

| Función | Costo | Requiere internet |
|---|---|---|
| Lecciones, ejercicios, exámenes, repasos, diccionario, estadísticas | 0 | Solo la primera vez |
| Audio con la voz del navegador | 0 | No, si el sistema tiene voces instaladas |
| Grabarte y escucharte | 0 | No |
| Reconocimiento de voz (opcional) | 0 | Sí en Chrome (envía el audio a Google) |
| Alojamiento en Cloudflare Pages / GitHub Pages / Netlify | Plan gratuito con límites | Sí |
| Dominio propio (.com, etc.) | De pago: **no se usa** | — |
| Tutor de conversación con IA | De pago por uso: **no se usa** | — |
| Notificaciones con la app cerrada | Requiere servidor: **no se usa** | — |

Ningún plan gratuito está garantizado para siempre; si un proveedor cambia sus condiciones, migra según la sección 7.

## 9. Licencia del contenido

El código y las lecciones son de tu propiedad. Las transcripciones contrastadas citan su fuente en cada unidad.
