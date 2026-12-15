export default {
  id: 'A0-009',
  objective: 'Deletrear con seguridad nombres, apellidos, correos electrónicos y direcciones, y entender un deletreo dictado.',
  learn: ['Cómo deletrear tu nombre y apellido.', 'Cómo decir un correo y una página web.', 'Cómo pedir que deletreen o repitan.', 'El alfabeto fonético de radio (Alpha, Bravo…) para evitar confusiones.'],
  realLife: 'En hoteles, aeropuertos, llamadas de servicio al cliente y formularios te pedirán deletrear constantemente. Hacerlo bien evita errores en reservas y documentos.',
  prereq: ['A0-003 The Alphabet (N–Z)', 'A0-008 The Schwa'],
  sections: [
    { type: 'text', title: '1. Repaso rápido: las letras que más se confunden', html: `
<table class="t"><tr><th>Letra</th><th>Nombre</th><th>Se confunde con</th></tr>
<tr><td>A</td><td>/eɪ/ "éi"</td><td>E, I (en español)</td></tr>
<tr><td>E</td><td>/i/ "i"</td><td>I</td></tr>
<tr><td>I</td><td>/aɪ/ "ái"</td><td>E, Y</td></tr>
<tr><td>G</td><td>/dʒi/</td><td>J /dʒeɪ/</td></tr>
<tr><td>B / V</td><td>/bi/ – /vi/</td><td>entre sí</td></tr>
<tr><td>M / N</td><td>/ɛm/ – /ɛn/</td><td>entre sí por teléfono</td></tr></table>` },
    { type: 'grammar', title: '2. Frases para deletrear', html: `
<ul><li><b>How do you spell that?</b> — ¿Cómo se escribe eso?</li>
<li><b>Can you spell your last name, please?</b> — ¿Puede deletrear su apellido, por favor?</li>
<li><b>Could you repeat that, please?</b> — ¿Podría repetirlo, por favor?</li>
<li><b>Is that B as in "boy"?</b> — ¿Es B de "boy"?</li>
<li><b>It's spelled…</b> — Se escribe…</li>
<li><b>first name</b> = nombre de pila · <b>last name</b> (EE. UU.) / <b>surname</b> (R. Unido) = apellido</li></ul>
<p><b>Mayúsculas y minúsculas:</b> capital letter / uppercase (mayúscula), lowercase (minúscula). <b>Símbolos:</b> @ <i>at</i>, . <i>dot</i>, - <i>dash</i> o <i>hyphen</i>, _ <i>underscore</i>, / <i>slash</i>.</p>
<p><b>Tildes y la ñ:</b> los teclados ingleses no las usan en formularios. Lo habitual es decir <i>"N with a tilde"</i> para ñ, o escribir el nombre sin tilde si el sistema no la acepta.</p>` },
    { type: 'text', title: '3. El alfabeto de radio (NATO)', html: `
<p>Por teléfono, letras como B, D, E, P, T, V se confunden fácilmente. Por eso existe el <b>alfabeto fonético internacional de radiotelefonía</b> (usado por la OTAN y la aviación): cada letra tiene una palabra clave.</p>
<p>A Alfa · B Bravo · C Charlie · D Delta · E Echo · F Foxtrot · G Golf · H Hotel · I India · J Juliett · K Kilo · L Lima · M Mike · N November · O Oscar · P Papa · Q Quebec · R Romeo · S Sierra · T Tango · U Uniform · V Victor · W Whiskey · X X-ray · Y Yankee · Z Zulu.</p>
<p>(La OTAN escribe oficialmente "Alfa" y "Juliett".) En la vida diaria mucha gente usa palabras simples: <i>"B as in boy, V as in Victor"</i>.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'spell', es: 'deletrear; escribir (una palabra)', sounds: 'spel', ipa: 'spɛl', ex: 'How do you spell your name?', exEs: '¿Cómo se escribe tu nombre?', notes: 'También significa "hechizo" (a magic spell). El contexto decide.' },
      { en: 'first name', es: 'nombre (de pila)', sounds: 'férst néim', ipa: 'ˈfərst ˌneɪm', ex: 'My first name is Ana.', exEs: 'Mi nombre es Ana.', notes: '' },
      { en: 'last name', es: 'apellido', sounds: 'lást néim (a abierta)', ipa: 'ˈlæst ˌneɪm', ex: 'My last name is Ruiz.', exEs: 'Mi apellido es Ruiz.', notes: 'En el Reino Unido es frecuente surname. Si tienes dos apellidos, explícalo: "I have two last names".' },
      { en: 'email address', es: 'dirección de correo electrónico', sounds: 'ÍMEIL ÁDres', ipa: 'ˈimeɪl ˈædrɛs', ex: 'What is your email address?', exEs: '¿Cuál es tu correo electrónico?', notes: 'address también se pronuncia /əˈdrɛs/ en EE. UU.' },
      { en: 'repeat', es: 'repetir', sounds: 'ri-PÍIT', ipa: 'rɪˈpit', ex: 'Could you repeat that, please?', exEs: '¿Podría repetir eso, por favor?', notes: '' },
      { en: 'capital letter', es: 'mayúscula', sounds: 'KÁ-pi-tel LÉ-rer', ipa: 'ˈkæpɪtəl ˈlɛtər', ex: 'Write your name in capital letters.', exEs: 'Escribe tu nombre en mayúsculas.', notes: 'capital también significa "capital" (ciudad).' },
      { en: 'at', es: 'arroba (en correos); en', sounds: 'at (a abierta)', ipa: 'æt', ex: 'ana at mail dot com', exEs: 'ana arroba mail punto com', notes: 'En otras frases es una preposición: at home (en casa).' },
      { en: 'dot', es: 'punto (en correos y webs)', sounds: 'dat', ipa: 'dɑt', ex: 'www dot example dot com', exEs: 'www punto example punto com', notes: 'Al final de una oración, el punto se llama period (EE. UU.) o full stop (R. Unido).' }
    ] },
    { type: 'pron', title: '5. Practica deletreos completos', html: `<p>Escucha cada deletreo en lento. Luego deletrea tu propio nombre en voz alta y grábate.</p>`,
      items: [{ en: 'R-U-I-Z', ipa: 'ɑr ju aɪ zi' }, { en: 'B-E-L-L', ipa: 'bi i ɛl ɛl' }, { en: 'G-A-R-C-I-A', ipa: 'dʒi eɪ ɑr si aɪ eɪ' }] },
    { type: 'secrets', items: [
      { t: 'Ensaya tu propio nombre', d: 'Es lo que más vas a deletrear en tu vida. Practícalo hasta que salga sin pensar, incluyendo tu correo electrónico.' },
      { t: 'period, full stop y dot', d: 'Tres palabras para el punto: dot en webs y correos, period (EE. UU.) o full stop (R. Unido) al final de una oración.' },
      { t: 'Error típico: "my surname is…" en EE. UU.', d: 'surname se entiende, pero en EE. UU. lo habitual en formularios es last name. En el Reino Unido, surname es muy común.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: reservar por teléfono', lines: [
      { who: 'Agent', en: 'Can I have your last name, please?', es: '¿Me da su apellido, por favor?' },
      { who: 'You', en: 'Yes. Garcia. G-A-R-C-I-A.', es: 'Sí. García. G-A-R-C-I-A.' },
      { who: 'Agent', en: 'Is that G as in "golf"?', es: '¿Es G de "golf"?' },
      { who: 'You', en: 'Yes, that is right.', es: 'Sí, correcto.' },
      { who: 'Agent', en: 'And your email address?', es: '¿Y su correo electrónico?' },
      { who: 'You', en: 'ana dot garcia at mail dot com.', es: 'ana punto garcia arroba mail punto com.' }
    ] }
  ],
  practice: [
    { type: 'listen-type', say: 'B, E, D', answers: ['BED', 'B E D', 'B, E, D', 'B-E-D'], explain: 'B /bi/, E /i/, D /di/.' },
    { type: 'listen-type', say: 'J, A, M', answers: ['JAM', 'J A M', 'J, A, M', 'J-A-M'], explain: 'J /dʒeɪ/, A /eɪ/, M /ɛm/.' },
    { type: 'mc', q: '"last name" significa…', options: ['último nombre', 'apellido', 'nombre de pila'], answer: 1, explain: 'last name = apellido.' },
    { type: 'mc', q: '¿Cómo se dice el punto en "mail.com"?', options: ['point', 'dot', 'period'], answer: 1, explain: 'dot.' },
    { type: 'match', pairs: [['B', 'Bravo'], ['M', 'Mike'], ['P', 'Papa'], ['V', 'Victor']], explain: 'Alfabeto de radio.' },
    { type: 'translate', dir: 'es-en', q: '¿Podría repetirlo, por favor?', answers: ['Could you repeat that, please?', 'Could you repeat that please?', 'Could you repeat it, please?', 'Can you repeat that, please?', 'Could you repeat that, please'], explain: 'Could you… es más cortés que can you…' },
    { type: 'write', q: 'Escribe cómo dirías en voz alta tu correo electrónico, en inglés.', model: 'ana dot ruiz at mail dot com', checklist: ['¿Usaste at para @?', '¿Usaste dot para el punto?', '¿Practicaste en voz alta?'] },
    { type: 'speak', say: 'My last name is Garcia. G-A-R-C-I-A.', es: 'Mi apellido es García. G-A-R-C-I-A.' }
  ],
  test: [
    { type: 'listen-type', say: 'V, E, G', answers: ['VEG', 'V E G', 'V, E, G', 'V-E-G'], explain: 'V /vi/, E /i/, G /dʒi/.' },
    { type: 'listen-type', say: 'K, I, T, E', answers: ['KITE', 'K I T E', 'K, I, T, E', 'K-I-T-E'], explain: 'K, I /aɪ/, T, E /i/.' },
    { type: 'listen', say: 'Y', options: ['I', 'Y', 'E'], answer: 1, explain: 'Y /waɪ/.' },
    { type: 'mc', q: '¿Qué pregunta usas para pedir que alguien deletree?', options: ['How do you spell that?', 'How do you write?', 'What is spell?'], answer: 0, explain: 'How do you spell that?' },
    { type: 'mc', q: 'En el Reino Unido, "apellido" suele ser…', options: ['surname', 'lastname', 'family name only'], answer: 0, explain: 'surname es muy común en R. Unido; last name en EE. UU.' },
    { type: 'mc', q: '"_" en un correo se dice…', options: ['dash', 'underscore', 'slash'], answer: 1, explain: '_ = underscore.' },
    { type: 'mc', q: 'En el alfabeto de radio, D es…', options: ['Delta', 'Dog', 'David'], answer: 0, explain: 'D = Delta.' },
    { type: 'mc', q: '"spell" en "a magic spell" significa…', options: ['deletrear', 'hechizo'], answer: 1, explain: 'Sustantivo: hechizo.' },
    { type: 'translate', dir: 'en-es', q: 'Write your name in capital letters.', answers: ['Escribe tu nombre en mayúsculas', 'Escribe tu nombre en mayúsculas.', 'Escriba su nombre en mayúsculas', 'Escriba su nombre en mayúsculas.'], explain: 'capital letters = mayúsculas.' },
    { type: 'translate', dir: 'es-en', q: 'Mi apellido es Ruiz.', answers: ['My last name is Ruiz', 'My last name is Ruiz.', 'My surname is Ruiz', 'My surname is Ruiz.'], explain: 'last name (EE. UU.) o surname (R. Unido).' }
  ],
  summary: {
    rules: ['first name = nombre; last name / surname = apellido.', '@ at, . dot, - dash, _ underscore.', 'How do you spell that? / Could you repeat that, please?'],
    avoid: ['Confundir A/E/I y G/J al deletrear.', 'Decir "point" en un correo.'],
    remember: 'Usa "B as in boy" o el alfabeto de radio cuando haya ruido o sea por teléfono.'
  },
  sources: [
    { name: 'NATO — Phonetic alphabet (Alfa, Bravo, Charlie…)', url: 'https://www.nato.int/cps/en/natohq/declassified_136216.htm' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Alfabeto de radio según la forma oficial de la OTAN (Alfa, Juliett). Transcripciones: convención americana estándar.'
};
