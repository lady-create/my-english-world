export default {
  id: 'A0-066',
  objective: 'Preguntar y responder de dónde es alguien y dónde vive: Where are you from? — I\'m from Lima, Peru.',
  learn: ['Where are you from? / Where is she from?', 'I\'m from + lugar / I\'m + nacionalidad.', 'Ciudad + país: Lima, Peru.', 'Where do you live? — I live in…', 'Responder con más detalle: It\'s in the north / near the coast.'],
  realLife: 'Es la segunda pregunta de casi cualquier conversación con alguien nuevo. Con ella puedes contar algo de tu ciudad.',
  prereq: ['A0-065 Countries and Nationalities'],
  sections: [
    { type: 'grammar', title: '1. Origen', html: `
<table class="t"><tr><th>Pregunta</th><th>Respuesta</th></tr>
<tr><td>Where <b>are</b> you <b>from</b>?</td><td>I'm from Peru. / I'm Peruvian.</td></tr>
<tr><td>Where <b>is</b> he <b>from</b>?</td><td>He's from Mexico City.</td></tr>
<tr><td><b>Are</b> you <b>from</b> Lima?</td><td>Yes, I am. / No, I'm not. I'm from Arequipa.</td></tr></table>
<p>La preposición <b>from</b> va <b>al final</b> de la pregunta, algo raro para el español ("¿De dónde eres?").</p>` },
    { type: 'grammar', title: '2. Dónde vives', html: `
<ul><li><b>Where do you live?</b> — <i>I live <b>in</b> Lima.</i> (in + ciudad/país)</li>
<li>Ciudad + país con coma: <i>Cusco, Peru</i>.</li>
<li>Más detalle: <i>It's <b>in the north</b> of Peru. It's <b>near</b> the coast. It's <b>a big city</b>.</i></li></ul>
<p>(El presente simple "I live" lo estudias a fondo en A1; aquí úsalo como frase fija.)</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'from', es: 'de (origen)', sounds: 'fram', ipa: 'frʌm', ex: 'Where are you from?', exEs: '¿De dónde eres?', notes: 'Al final de la pregunta: forma fuerte /frʌm/.' },
      { en: 'live', es: 'vivir', sounds: 'liv (i corta)', ipa: 'lɪv', ex: 'I live in Lima.', exEs: 'Vivo en Lima.', notes: 'Vocal corta /ɪ/; no confundir con leave /liv/ (irse).' },
      { en: 'city', es: 'ciudad', sounds: 'SÍ-di', ipa: 'ˈsɪti', ex: 'a big city', exEs: 'una ciudad grande', notes: '' },
      { en: 'town', es: 'pueblo, ciudad pequeña', sounds: 'táun', ipa: 'taʊn', ex: 'a small town', exEs: 'un pueblo', notes: '' },
      { en: 'country', es: 'país; campo', sounds: 'KÁN-tri', ipa: 'ˈkʌntri', ex: 'Peru is a beautiful country.', exEs: 'Perú es un país hermoso.', notes: 'in the country = en el campo.' },
      { en: 'north / south', es: 'norte / sur', sounds: 'norz / sáuz', ipa: 'nɔrθ / saʊθ', ex: 'in the north of Peru', exEs: 'en el norte de Perú', notes: 'Terminan en /θ/.' },
      { en: 'east / west', es: 'este / oeste', sounds: 'iist / uest', ipa: 'ist / wɛst', ex: 'in the west', exEs: 'en el oeste', notes: '' },
      { en: 'coast', es: 'costa', sounds: 'kóust', ipa: 'koʊst', ex: 'near the coast', exEs: 'cerca de la costa', notes: '' },
      { en: 'capital', es: 'capital', sounds: 'KÆ-pi-dol', ipa: 'ˈkæpətəl', ex: 'Lima is the capital.', exEs: 'Lima es la capital.', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación de Where…?', html: `<p>Las preguntas con <b>Where</b> suelen <b>bajar</b> al final ↘: <i>Where are you FROM?↘</i>. Las de sí/no suben ↗: <i>Are you from Lima?↗</i></p>`,
      items: [{ en: 'Where are you from?', ipa: 'ˌwɛr ər ju ˈfrʌm' }, { en: 'Are you from Lima?', ipa: 'ɑr ju frəm ˈlimə' }, { en: 'I live in Lima.', ipa: 'aɪ ˈlɪv ɪn ˈlimə' }] },
    { type: 'secrets', items: [
      { t: 'Originally', d: 'Si vives en un sitio pero naciste en otro: "I\'m originally from Piura, but I live in Lima."' },
      { t: 'live / leave', d: 'live /lɪv/ (vivir) y leave /liv/ (irse) solo cambian en la vocal. "I live here" ≠ "I leave here".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un hostal', lines: [
      { who: 'Emma', en: "Hi! I'm Emma. Where are you from?", es: '¡Hola! Soy Emma. ¿De dónde eres?' },
      { who: 'Jordan', en: "I'm from Peru. I'm originally from Piura, but I live in Lima. And you?", es: 'Soy de Perú. Soy de Piura, pero vivo en Lima. ¿Y tú?' },
      { who: 'Emma', en: "I'm from Canada, from a small town near Toronto.", es: 'Soy de Canadá, de un pueblo cerca de Toronto.' },
      { who: 'Jordan', en: 'Cool! Is it cold there?', es: '¡Genial! ¿Hace frío allí?' },
      { who: 'Emma', en: 'Yes, very cold in winter!', es: '¡Sí, mucho frío en invierno!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿De dónde eres?" →', options: ['From where are you?', 'Where are you from?', 'Where you are from?'], answer: 1, explain: 'from al final.' },
    { type: 'mc', q: '"Vivo en Lima" →', options: ['I live in Lima.', 'I live on Lima.', 'I am live in Lima.'], answer: 0, explain: 'live in.' },
    { type: 'mc', q: 'Where ___ she from?', options: ['are', 'is', 'do'], answer: 1, explain: 'is.' },
    { type: 'match', pairs: [['north', 'norte'], ['south', 'sur'], ['coast', 'costa'], ['town', 'pueblo']], explain: 'Lugares.' },
    { type: 'listen', say: 'I live in Lima', options: ['I live in Lima', 'I leave in Lima', 'I love Lima'], answer: 0, explain: 'live /lɪv/.' },
    { type: 'order', words: ['from', 'are', 'Where', 'you'], answer: 'Where are you from', explain: 'Where + are + you + from?' },
    { type: 'speak', say: "I'm from Peru. I live in Lima. It's on the coast.", es: 'Soy de Perú. Vivo en Lima. Está en la costa.' }
  ],
  test: [
    { type: 'mc', q: 'Respuesta a "Where are you from?":', options: ["I'm from Chile.", 'I live Chile.', 'Yes, I am.'], answer: 0, explain: "I'm from…" },
    { type: 'mc', q: '"Are you from Cusco?" — No:', options: ["No, I'm not. I'm from Lima.", "No, I don't. I'm from Lima."], answer: 0, explain: "No, I'm not." },
    { type: 'mc', q: '"en el norte de Perú" →', options: ['in the north of Peru', 'on the north of Peru', 'in north Peru of'], answer: 0, explain: 'in the north of.' },
    { type: 'mc', q: '"in the country" puede significar…', options: ['en el país', 'en el campo', 'Ambos, según el contexto'], answer: 2, explain: 'Ambos.' },
    { type: 'mc', q: 'En "Where are you from?", la voz al final suele…', options: ['subir', 'bajar'], answer: 1, explain: 'Wh- → baja.' },
    { type: 'listen', say: 'Where is he from?', options: ['Where is he from?', 'Where is she from?', 'Where does he live?'], answer: 0, explain: 'Where is he from?' },
    { type: 'listen', say: "It's near the coast", options: ["It's near the coast", "It's near the cost", "It's near the ghost"], answer: 0, explain: 'coast /koʊst/.' },
    { type: 'fill', q: 'Where ___ you live?', answers: ['do'], explain: 'Where do you live?' },
    { type: 'translate', dir: 'es-en', q: 'Soy de Arequipa, Perú.', answers: ["I'm from Arequipa, Peru", "I'm from Arequipa, Peru.", 'I am from Arequipa, Peru', 'I am from Arequipa, Peru.', "I'm from Arequipa Peru"], explain: "I'm from + lugar." },
    { type: 'translate', dir: 'en-es', q: 'Where do you live?', answers: ['¿Dónde vives?', 'Dónde vives', 'Donde vives', '¿Dónde vive?', '¿Dónde viven?', 'Dónde vive'], explain: '¿Dónde vives?' }
  ],
  summary: { rules: ['Where are you from? — I\'m from…', 'Where do you live? — I live in…', 'from al final de la pregunta.'], avoid: ['"From where are you?".', 'Confundir live y leave.'], remember: 'Wh- preguntas: voz que baja.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras estándar; la entonación descendente en preguntas Wh- es la tendencia general. Transcripciones pendientes de contraste palabra por palabra.'
};
