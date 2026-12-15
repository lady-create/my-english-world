export default {
  id: 'A0-099',
  objective: 'Comprobar el dominio global de A0 con un simulacro que combina todas las destrezas (vocabulario, gramática, escucha, lectura de frases, escritura y traducción) antes del examen final del nivel.',
  learn: ['Formato del examen final A0.', 'Estrategias para responder: eliminar opciones, revisar, gestionar el tiempo.', 'Detectar tus puntos débiles antes del examen.'],
  realLife: 'Practicar en condiciones de examen reduce los nervios y muestra qué módulos debes repasar.',
  prereq: ['A0-098 Vocabulary Consolidation A0'],
  sections: [
    { type: 'text', title: '1. Cómo funciona el examen final A0', html: `
<ul><li>El examen final (A0-100) mezcla preguntas de <b>todos los módulos</b> de A0.</li>
<li>Para aprobarlo necesitas <b>90 %</b>. Los exámenes de módulo piden 85 % y las lecciones 80 %.</li>
<li>Las respuestas se muestran solo después de que respondas.</li>
<li>Puedes repetirlo; cada intento puede traer preguntas diferentes.</li></ul>` },
    { type: 'text', title: '2. Estrategias', html: `
<ol><li><b>Lee toda la pregunta</b> antes de mirar las opciones.</li>
<li><b>Elimina</b> las opciones claramente incorrectas.</li>
<li>En las de escribir, <b>revisa</b>: sujeto, artículo, mayúsculas, orden del adjetivo.</li>
<li>En las de escuchar, escucha primero a velocidad normal; usa la lenta 🐢 solo si hace falta.</li>
<li>Si fallas, <b>lee la explicación</b>: los errores se guardan en tu sección Repaso.</li></ol>` },
    { type: 'text', title: '3. Mapa de repaso por módulo', html: `
<table><tr><th>Si fallas en…</th><th>Repasa</th></tr>
<tr><td>Sonidos, alfabeto, deletreo</td><td>Módulos 1–2 (A0-001–A0-019)</td></tr>
<tr><td>Pronombres, to be, saludos</td><td>Módulo 3 (A0-021–A0-029)</td></tr>
<tr><td>Artículos, plurales, this/that</td><td>Módulo 4 (A0-031–A0-039)</td></tr>
<tr><td>Números, fechas, hora</td><td>Módulo 5 (A0-041–A0-049)</td></tr>
<tr><td>Adjetivos, colores, sentimientos</td><td>Módulo 6 (A0-051–A0-059)</td></tr>
<tr><td>Familia, posesivos, casa</td><td>Módulo 7 (A0-061–A0-069)</td></tr>
<tr><td>Preguntas, orden de palabras</td><td>Módulo 8 (A0-071–A0-079)</td></tr>
<tr><td>Vida diaria, comida, ciudad, like</td><td>Módulo 9 (A0-081–A0-089)</td></tr></table>` },
    { type: 'secrets', items: [
      { t: 'El simulacro también enseña', d: 'Hacer pruebas de recuperación (intentar recordar) ayuda a aprender, no solo a medir. Por eso repetir el simulacro tiene sentido.' },
      { t: 'Antes del examen', d: 'Haz 10 minutos de la sección Repaso para revisar tus errores guardados.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Calentamiento: "¿Cómo se deletrea?" en inglés…', options: ['How do you spell it?', 'How do you say it?', 'What is it?'], answer: 0, explain: 'spell = deletrear.' },
    { type: 'mc', q: 'Calentamiento: "They ___ my friends."', options: ['is', 'are', 'am'], answer: 1, explain: 'they are.' },
    { type: 'fill', q: 'Calentamiento: ___ umbrella (un/una)', answers: ['an'], explain: 'an + sonido vocálico.' },
    { type: 'fill', q: 'Calentamiento: 15 = ___', answers: ['fifteen'], explain: 'fifteen.' },
    { type: 'order', words: ['is', 'name', 'What', 'your'], answer: 'What is your name', explain: 'What + is + your + name?' },
    { type: 'translate', dir: 'es-en', q: 'Mi hermano tiene un coche rojo.', answers: ['My brother has a red car'], explain: 'has + adjetivo antes.' }
  ],
  test: [
    { type: 'mc', q: '"How do you spell your name?" pregunta…', options: ['cómo deletreas tu nombre', 'cómo pronuncias tu nombre', 'cuál es tu apellido'], answer: 0, explain: 'spell = deletrear.' },
    { type: 'mc', q: 'She ___ a teacher.', options: ['am', 'is', 'are'], answer: 1, explain: 'she is.' },
    { type: 'mc', q: 'Negativa correcta:', options: ["We aren't tired.", "We isn't tired.", 'We not tired.'], answer: 0, explain: "we aren't." },
    { type: 'mc', q: '___ hour', options: ['a', 'an'], answer: 1, explain: 'h muda → an.' },
    { type: 'mc', q: 'Plural de "child":', options: ['childs', 'children', 'childrens'], answer: 1, explain: 'Irregular.' },
    { type: 'mc', q: '"These are my keys." — singular:', options: ['This is my key.', 'That are my key.', 'These is my key.'], answer: 0, explain: 'this is.' },
    { type: 'mc', q: '7:30 →', options: ["It's seven thirty.", "It's thirty seven.", "It's half to seven."], answer: 0, explain: 'seven thirty.' },
    { type: 'mc', q: 'Fecha en estilo americano: "03/04"', options: ['3 de abril', '4 de marzo'], answer: 1, explain: 'EE. UU.: mes/día.' },
    { type: 'mc', q: '"a beautiful big house" — ¿dónde va el adjetivo?', options: ['antes del sustantivo', 'después del sustantivo'], answer: 0, explain: 'Adjetivo antes.' },
    { type: 'mc', q: '"Whose bag is this?" — respuesta:', options: ["It's Maria's.", "It's Maria.", 'Is Maria bag.'], answer: 0, explain: "posesivo 's." },
    { type: 'mc', q: '"How many brothers do you have?" pregunta por…', options: ['cantidad', 'edad', 'lugar'], answer: 0, explain: 'How many = cuántos.' },
    { type: 'mc', q: '"I like tea, ___ I don\'t like coffee."', options: ['and', 'but', 'or'], answer: 1, explain: 'contraste → but.' },
    { type: 'fill', q: 'My sister ___ two cats. (tener)', answers: ['has'], explain: 'she → has.' },
    { type: 'fill', q: 'I ___ 20 years old.', answers: ['am', "'m"], explain: 'Edad con to be.' },
    { type: 'fill', q: 'Where ___ you from?', answers: ['are'], explain: 'Where are you from?' },
    { type: 'fix', q: 'Corrige: "He is from spain and he speaks spanish."', answers: ['He is from Spain and he speaks Spanish', "He's from Spain and he speaks Spanish"], explain: 'Mayúsculas en países e idiomas.' },
    { type: 'order', words: ['are', 'Where', 'keys', 'my'], answer: 'Where are my keys', explain: 'Wh- + are + sujeto.' },
    { type: 'listen', say: 'thirteen', options: ['thirteen', 'thirty'], answer: 0, explain: 'Acento al final: thir-TEEN.' },
    { type: 'listen-type', say: 'Monday', answers: ['Monday'], explain: 'Monday.' },
    { type: 'translate', dir: 'es-en', q: '¿Dónde está el baño?', answers: ['Where is the bathroom?', "Where's the bathroom?", 'Where is the restroom?', "Where's the restroom?"], explain: 'Where is…? (restroom: en lugares públicos de EE. UU.)' }
  ],
  summary: { rules: ['El examen final A0 pide 90 %.', 'Lee, elimina, revisa.', 'Usa el mapa de repaso para tus errores.'], avoid: ['Ir al examen final sin revisar tus errores guardados.'], remember: 'Si apruebas el simulacro con holgura, estás listo para A0-100.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Preguntas basadas en contenidos ya presentados en A0-001–A0-098. Umbrales de aprobación tomados del código de la app (js/app.js). La afirmación sobre el efecto de la práctica de recuperación es un resultado conocido de la investigación educativa, pero no se cita aquí una fuente concreta.'
};
