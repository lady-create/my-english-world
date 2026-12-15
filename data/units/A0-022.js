export default {
  id: 'A0-022',
  objective: 'Usar it para cosas, animales e ideas, y they para cualquier plural, incluido el "it" impersonal del tiempo y la hora.',
  learn: ['it para una cosa o un animal.', 'they para varias personas, cosas o animales.', 'El it "vacío" de It is cold / It is 5 o\'clock.', 'Cuándo una mascota puede ser he o she.'],
  realLife: 'Para hablar de tu teléfono, del clima o de la hora necesitas it. Es una de las palabras más frecuentes del inglés y no tiene traducción directa en español.',
  prereq: ['A0-021 Subject Pronouns'],
  sections: [
    { type: 'grammar', title: '1. it: cosas, animales, ideas', html: `
<p>En español todo es masculino o femenino (la mesa, el libro). En inglés las cosas <b>no tienen género</b>: siempre son <b>it</b>.</p>
<ul><li>The table? <b>It</b> is big. (La mesa es grande.)</li>
<li>My phone? <b>It</b> is new. (Mi teléfono es nuevo.)</li>
<li>A cat? <b>It</b> is small. (Un gato es pequeño.)</li></ul>
<p><b>Mascotas:</b> cuando el animal es tuyo o sabes su sexo, lo normal es usar <b>he</b> o <b>she</b>: <i>This is my dog, Max. He is three.</i></p>` },
    { type: 'grammar', title: '2. they: todo plural', html: `
<p><b>they</b> sirve para cualquier plural: personas, cosas o animales, masculino o femenino.</p>
<ul><li>Ana and Tom? <b>They</b> are friends.</li>
<li>My shoes? <b>They</b> are black.</li>
<li>The dogs? <b>They</b> are hungry.</li></ul>` },
    { type: 'grammar', title: '3. El it "vacío" (impersonal)', html: `
<p>Como el inglés necesita sujeto (A0-021), cuando en español no hay ninguno se usa <b>it</b>:</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>Hace frío.</td><td><b>It</b> is cold.</td></tr>
<tr><td>Llueve. / Está lloviendo.</td><td><b>It</b> is raining.</td></tr>
<tr><td>Son las cinco.</td><td><b>It</b> is five o'clock.</td></tr>
<tr><td>Es lunes.</td><td><b>It</b> is Monday.</td></tr>
<tr><td>Es tarde.</td><td><b>It</b> is late.</td></tr></table>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'it', es: '(sujeto de cosas, animales; impersonal)', sounds: 'it', ipa: 'ɪt', ex: 'It is cold today.', exEs: 'Hoy hace frío.', notes: 'Vocal corta /ɪ/.' },
      { en: 'they', es: 'ellos, ellas (personas o cosas)', sounds: 'déi (d suave)', ipa: 'ðeɪ', ex: 'They are my keys.', exEs: 'Son mis llaves.', notes: '/ð/ con la lengua entre los dientes.' },
      { en: 'phone', es: 'teléfono', sounds: 'fóun', ipa: 'foʊn', ex: 'It is my phone.', exEs: 'Es mi teléfono.', notes: 'Diptongo /oʊ/: "ou".' },
      { en: 'dog', es: 'perro', sounds: 'dag (a abierta) / dog', ipa: 'dɔɡ', ex: 'The dog is friendly.', exEs: 'El perro es amigable.', notes: 'En EE. UU. muchos hablantes lo pronuncian /dɑɡ/; los diccionarios recogen /dɔɡ/ como forma principal americana. Británico: /dɒɡ/.' },
      { en: 'cat', es: 'gato', sounds: 'kæt (entre a y e)', ipa: 'kæt', ex: 'It is a black cat.', exEs: 'Es un gato negro.', notes: 'Vocal /æ/ (A0-006).' },
      { en: 'cold', es: 'frío', sounds: 'kóuld', ipa: 'koʊld', ex: 'It is cold.', exEs: 'Hace frío.', notes: '' },
      { en: 'hot', es: 'caliente; hace calor', sounds: 'jat', ipa: 'hɑt', ex: 'It is hot in Lima.', exEs: 'Hace calor en Lima.', notes: 'Británico: /hɒt/.' },
      { en: 'late', es: 'tarde', sounds: 'léit', ipa: 'leɪt', ex: 'It is late.', exEs: 'Es tarde.', notes: '' }
    ] },
    { type: 'pron', title: '5. It is: une los sonidos', html: `<p>En el habla natural, <i>it is</i> casi siempre se dice contraído: <b>it's</b> /ɪts/. Lo verás en A0-026. Por ahora escucha cómo suena unido.</p>`,
      items: [{ en: 'it is', ipa: 'ɪt ɪz' }, { en: "it's", ipa: 'ɪts' }, { en: 'they are', ipa: 'ðeɪ ɑr' }] },
    { type: 'secrets', items: [
      { t: 'Barcos y países como "she"', d: 'En textos antiguos o poéticos a veces se usa she para barcos o países. En el inglés moderno y formal se prefiere it.' },
      { t: 'it no se traduce', d: 'En "It is cold" el it no significa nada: solo ocupa el lugar del sujeto. Por eso al traducir al español desaparece: "Hace frío".' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en casa', lines: [
      { who: 'Ana', en: 'Is that your cat?', es: '¿Ese es tu gato?' },
      { who: 'Leo', en: 'Yes. She is Luna. She is two.', es: 'Sí. Es Luna. Tiene dos años.' },
      { who: 'Ana', en: 'And the shoes? They are new!', es: '¿Y los zapatos? ¡Son nuevos!' },
      { who: 'Leo', en: 'Yes. It is cold today, so…', es: 'Sí. Hoy hace frío, así que…' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The book is on the table. ___ is red.', options: ['He', 'It', 'They'], answer: 1, explain: 'Una cosa → it.' },
    { type: 'mc', q: 'My keys? ___ are in my bag.', options: ['It', 'They', 'We'], answer: 1, explain: 'Plural → they.' },
    { type: 'mc', q: '"Hace calor" en inglés es…', options: ['Is hot.', 'It is hot.', 'Makes hot.'], answer: 1, explain: 'it impersonal: It is hot.' },
    { type: 'match', pairs: [['It is cold.', 'Hace frío.'], ["It is two o'clock.", 'Son las dos.'], ['It is late.', 'Es tarde.'], ['They are new.', 'Son nuevos.']], explain: 'it y they.' },
    { type: 'listen', say: 'It is cold', options: ['It is cold', 'It is gold', 'Is it cold'], answer: 0, explain: 'It is cold.' },
    { type: 'fix', q: 'Corrige: "Is raining."', answers: ['It is raining', 'It is raining.', "It's raining", "It's raining."], explain: 'Falta el sujeto it.' },
    { type: 'speak', say: 'It is Monday. It is cold.', es: 'Es lunes. Hace frío.' }
  ],
  test: [
    { type: 'mc', q: 'The window is open. ___ is big.', options: ['She', 'It', 'They'], answer: 1, explain: 'window es una cosa → it.' },
    { type: 'mc', q: 'Ana and Tom are here. ___ are happy.', options: ['We', 'They', 'It'], answer: 1, explain: 'Dos personas → they.' },
    { type: 'mc', q: 'The cats are hungry. ___ are…', options: ['They', 'It', 'He'], answer: 0, explain: 'Plural → they.' },
    { type: 'mc', q: 'Tu perro se llama Max (macho). Lo más natural es…', options: ['It is three.', 'He is three.', 'She is three.'], answer: 1, explain: 'Una mascota conocida suele ser he/she.' },
    { type: 'mc', q: '"Es lunes" en inglés es…', options: ['Is Monday.', 'It is Monday.', 'He is Monday.'], answer: 1, explain: 'It is Monday.' },
    { type: 'listen', say: 'They are new', options: ['They are new', 'There are new', 'The year is new'], answer: 0, explain: 'They are new.' },
    { type: 'listen', say: 'It is late', options: ['It is late', 'It is light', 'It is lake'], answer: 0, explain: 'It is late.' },
    { type: 'fill', q: '___ is five o\'clock. (son las cinco)', answers: ['It'], explain: 'It is five o\'clock.' },
    { type: 'translate', dir: 'es-en', q: 'Hace frío hoy.', answers: ['It is cold today', 'It is cold today.', "It's cold today", "It's cold today.", 'Today it is cold', 'Today it is cold.', "Today it's cold."], explain: 'It is cold today.' },
    { type: 'translate', dir: 'en-es', q: 'They are my shoes.', answers: ['Son mis zapatos', 'Son mis zapatos.', 'Ellos son mis zapatos', 'Esos son mis zapatos', 'Esos son mis zapatos.'], explain: 'they con cosas no se traduce como "ellos" normalmente.' }
  ],
  summary: {
    rules: ['Una cosa o animal → it.', 'Cualquier plural → they.', 'Clima, hora, día → It is…', 'Mascota conocida → he / she.'],
    avoid: ['Usar he/she para objetos ("The table, she is…").', 'Omitir it: "Is cold".'],
    remember: 'Donde el español no tiene sujeto, el inglés pone it.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Reglas gramaticales estándar. La nota sobre dog (/dɔɡ/ y /dɑɡ/) refleja la variación conocida en EE. UU.; transcripciones pendientes de contraste palabra por palabra.'
};
