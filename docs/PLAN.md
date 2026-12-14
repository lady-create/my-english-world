# My English World: plan maestro

Versión 1 · 14 de diciembre de 2026

## 1. Arquitectura académica

- **Marco:** MCER/CEFR (Consejo de Europa). Niveles A1–C2 más un nivel **A0** de preparación (alfabeto, sonidos, primeras oraciones), que el MCER no define como nivel pero que necesitas al empezar desde cero.
- **Variedad principal:** inglés americano general. Las diferencias con el británico se señalan en cada unidad.
- **Notación fonética:** inventario de la clave americana del Oxford Learner's Dictionaries, escrito con símbolos IPA estándar (/j/, /θ/). Se explica que otros diccionarios (Cambridge) usan marcas de longitud (/iː/).
- **Estructura:** 7 niveles × 10 módulos × 10 unidades = **700 unidades**. En cada módulo, 9 lecciones + 1 evaluación de módulo. El módulo 10 de cada nivel es de integración (lectura, escucha, escritura, expresión oral, traducción, errores frecuentes, clínica de pronunciación, vocabulario, simulacro) y termina con el **examen integral del nivel**.
- **Espiral:** los temas grandes aparecen varias veces con más profundidad (por ejemplo, Present Perfect: introducción en A2, contraste en B1, matices de aspecto en C1).
- **Dominio real:** unidad ≥ 80 %, módulo ≥ 85 %, nivel ≥ 90 %. Writing y speaking del examen de nivel se autoevalúan con rúbrica, porque una app sin IA no puede calificarlos con objetividad. Para certificar un nivel ante terceros hace falta un examen oficial externo.

## 2 y 3. Índice general y distribución de unidades

El índice completo de las 700 unidades está en `data/curriculum.js` y se ve dentro de la app en **Niveles** y **Lecciones**. Resumen por módulos:

| Nivel | Módulos (9 lecciones + evaluación cada uno) |
|---|---|
| **A0** Preparación | Sonidos y letras · Primeros contactos · Pronombres y TO BE · Sustantivos y artículos · Números y tiempo · Describir el mundo · Familia y hogar · Preguntas y respuestas · Vida diaria esencial · Integración A0 |
| **A1** Principiante | Present Simple · Hábitos y frecuencia · Present Continuous · Have y posesión · Lugares y direcciones · Comida y cantidades · Habilidad y peticiones (can/could) · Comparar · Preguntas y conversación · Integración A1 |
| **A2** Básico | Past Simple · Contar historias · El futuro · Present Perfect (inicio) · Modales · Pronombres y cuantificadores · Patrones verbales · Adverbios y conectores · Situaciones cotidianas · Integración A2 |
| **B1** Intermedio | Tiempos perfectos · Formas de futuro · Condicionales · Voz pasiva · Estilo indirecto · Oraciones de relativo · Más modales · Phrasal verbs y colocaciones · Destrezas en uso · Integración B1 |
| **B2** Intermedio alto | Condicionales avanzados · Pasiva avanzada y causativas · Estilo indirecto avanzado · Relativas y subordinadas sustantivas · Perspectiva modal · Inversión y énfasis · Discurso · Vocabulario en profundidad · Inglés académico y profesional · Integración B2 |
| **C1** Avanzado | Gramática compleja · Matices de significado · Registro · Modismos y colocaciones · Escritura académica · Comunicación profesional · Argumentación · Significado implícito · Fluidez y comprensión · Integración C1 |
| **C2** Dominio | Precisión léxica · Lenguaje figurado · Registros especializados · Retórica · Argumentación sofisticada · Acentos y variedades · Expresión oral espontánea · Escritura avanzada · Pragmática y cultura · Integración C2 |

**Estructura de cada unidad:** presentación (objetivo, qué aprenderás, para qué sirve, conocimientos previos) → explicación → vocabulario (English / Español / Cómo suena / IPA / audio / ejemplo / traducción / notas) → pronunciación → gramática → English Secrets ✨ → ejemplos reales (diálogos) → práctica (con respuestas solo después de intentar) → examen final → resumen (reglas, vocabulario, errores, qué recordar, indicador de dominio) → fuentes y estado de verificación → notas personales.

## 4. Propuesta visual

Rosa pastel, lavanda, lila, crema, blanco cálido y celeste; tipografía serif elegante para títulos y sans legible para el texto; tarjetas redondeadas con sombras suaves; animaciones discretas (respetan la opción del sistema "reducir movimiento"); modo oscuro; tamaño de letra ajustable; navegación lateral en laptop y barra inferior en iPhone.

## 5. Tecnologías

HTML, CSS y JavaScript estándar, sin frameworks ni paso de compilación, para que cualquier persona pueda mantenerla en el futuro sin herramientas especiales. PWA (manifest + service worker). Web Speech API para audio y reconocimiento opcional. MediaRecorder para grabarte. localStorage para el progreso.

## 6. Funciones implementadas (y probadas)

Las 18 secciones pedidas; panel con bienvenida, nivel, progreso, lección en curso, calendario con planificación, racha, metas semanales, próximas evaluaciones, repasos pendientes y recomendaciones; desbloqueo por dominio; ejercicios de 10 tipos (elegir, completar, ordenar, traducir en ambas direcciones, corregir, relacionar, escuchar y elegir, escuchar y escribir, pronunciación, escritura libre); registro de errores convertido en tarjetas de repaso; repetición espaciada; XP, insignias y medallas; ruleta, desafío de vocabulario de 60 s, examen sorpresa, pares mínimos; diccionario personal con favoritos; notas y marcadores por lección; buscador global; temporizador de estudio; estadísticas (tiempo, aciertos, dominio por unidad, panel de errores); exportar/importar JSON y CSV; descarga/impresión de lecciones en PDF.

## 7. Limitaciones técnicas

- La **voz** depende del dispositivo: no es una grabación nativa y su calidad varía.
- **No hay evaluación objetiva de la pronunciación.** El reconocimiento de voz (Chrome/Edge/Safari) solo muestra qué entendió el navegador; grabarte te permite comparar tú misma.
- **Sin sincronización automática** entre dispositivos (se pasa el progreso con exportar/importar).
- **Sin notificaciones** con la app cerrada (requerirían un servidor de push).
- **Sin tutor de IA** (tendría costo por uso). Las conversaciones son diálogos preparados.
- **El contenido se escribe por bloques.** Ahora hay 3 unidades completas; las demás aparecen como "En preparación" y no muestran relleno.

## 8. Alojamiento gratuito

| Opción | Ventajas | Límites / riesgos |
|---|---|---|
| **Cloudflare Pages** (recomendado) | Enlace `*.pages.dev`; repositorio puede ser privado; 500 publicaciones/mes; 20 000 archivos; red global rápida | Requiere crear cuenta gratuita en Cloudflare |
| GitHub Pages | Sin cuenta adicional | Gratis solo con repositorio **público**; límite blando de 100 GB/mes y sitio de 1 GB |
| Netlify / Vercel | Muy sencillos | Planes gratuitos con cuotas mensuales de uso; Vercel restringe el plan gratuito a uso no comercial |

Fuentes: documentación de límites de Cloudflare Pages y de GitHub Pages, consultadas el 14-12-2026.

## 9. Cómo funciona sin Claude Pro

Claude solo se usa para escribir el código y el contenido. El resultado es un conjunto de archivos que vive en tu repositorio de GitHub y en tu alojamiento. La app no hace ninguna llamada a Claude ni a ninguna API de pago.

## 10. Cómo se guardan y protegen tus avances

En el almacenamiento local del navegador de cada dispositivo, con petición de almacenamiento persistente, recordatorio de copia cada 14 días, exportación JSON/CSV e importación. Ver README §5.

## 11. Qué funciona sin conexión

Tras la primera visita: todo excepto el reconocimiento de voz de Chrome y los enlaces externos. La voz funciona sin conexión si el sistema tiene voces instaladas (lo habitual en iPhone y Windows).

## 12. Costos posibles y cómo evitarlos

Costo de uso previsto: **0**. Lo único que podría costar (dominio propio, IA, sincronización en la nube, notificaciones push) queda fuera por decisión tuya. Si un plan gratuito cambia, se migra copiando la carpeta a otro proveedor (README §7).

## Fases

1. Diseño académico ✓ (índice maestro en código) · 2. Diseño visual ✓ · 3. Arquitectura ✓ (falta publicar) · 4. Construcción funcional ✓ · 5. Contenido: A0-001 a A0-003 ✓, sigue A0-004 · 6. Pruebas automáticas ✓ (seguirán con cada bloque) · 7. Publicación y prueba de independencia: pendiente de la cuenta de alojamiento · 8. Ampliación continua.
