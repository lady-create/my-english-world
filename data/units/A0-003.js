const L = (en, ipa, sounds, ex, exEs, notes = '', verified) => ({ en, ipa, sounds, ex, exEs, notes, es: `letra ${en}`, verified, letter: true });

export default {
  id: 'A0-003',
  objective: 'Decir y reconocer las letras N–Z, completar el alfabeto y deletrear palabras completas.',
  learn: ['Los nombres de las letras N a Z.', 'Las diferencias Z americana / británica.', 'Cómo deletrear letras dobles.', 'El alfabeto completo por grupos de sonido.'],
  realLife: 'Con el alfabeto completo puedes deletrear tu nombre, tu correo y entender códigos de reserva.',
  prereq: ['A0-002 The Alphabet (A–M)'],
  sections: [
    { type: 'vocab', title: '1. Las letras N–Z', items: [
      L('N', 'ɛn', 'en', 'N is for name.', 'La N es de name (nombre).'),
      L('O', 'oʊ', 'óu', 'O is for orange.', 'La O es de orange (naranja).', 'Diptongo: empieza en "o" y se desliza hacia "u". No es una "o" española pura.'),
      L('P', 'pi', 'pi', 'P is for pen.', 'La P es de pen (bolígrafo).'),
      L('Q', 'kju', 'kiú', 'Q is for queen.', 'La Q es de queen (reina).', 'Rima con U y W (todas terminan en /u/).'),
      L('R', 'ɑr', 'ar (con r inglesa, sin vibrar)', 'R is for red.', 'La R es de red (rojo).', 'La r final no vibra: la lengua se recoge hacia atrás.'),
      L('S', 'ɛs', 'es', 'S is for sun.', 'La S es de sun (sol).'),
      L('T', 'ti', 'ti', 'T is for table.', 'La T es de table (mesa).'),
      L('U', 'ju', 'iú', 'U is for umbrella.', 'La U es de umbrella (paraguas).', 'Se llama "iú", igual que you (tú).'),
      L('V', 'vi', 'vi (labio inferior con dientes superiores)', 'V is for violin.', 'La V es de violin (violín).', 'No es "be": B /bi/ y V /vi/ son distintas. Muerde suavemente el labio inferior.'),
      L('W', 'ˈdʌbəlju', 'DÁbel-iu', 'W is for water.', 'La W es de water (agua).', 'Literalmente "doble u". Oxford (entrada general) transcribe /ˈdʌbljuː/; en habla rápida también se oye reducida.', 'Oxford Learner\'s Dictionaries'),
      L('X', 'ɛks', 'eks', 'X is for x-ray.', 'La X es de x-ray (radiografía).'),
      L('Y', 'waɪ', 'uái', 'Y is for yellow.', 'La Y es de yellow (amarillo).', 'Se pronuncia igual que why (por qué).'),
      L('Z', 'zi', 'zi (z sonora, como zumbido)', 'Z is for zoo.', 'La Z es de zoo.', 'EE. UU.: /zi/ ("zee"). Reino Unido y la mayoría de países de la Commonwealth: /zɛd/ ("zed").', 'Oxford Learner\'s Dictionaries (NAmE /zi/)')
    ] },
    { type: 'pron', title: '2. El alfabeto completo por grupos', html: `
<table class="t"><tr><th>Sonido</th><th>Letras</th></tr>
<tr><td>/eɪ/ "éi"</td><td>A, H, J, K</td></tr>
<tr><td>/i/ "i"</td><td>B, C, D, E, G, P, T, V, Z (EE. UU.)</td></tr>
<tr><td>/ɛ/ "e"</td><td>F, L, M, N, S, X, Z (R. Unido: zed)</td></tr>
<tr><td>/aɪ/ "ái"</td><td>I, Y</td></tr>
<tr><td>/oʊ/ "óu"</td><td>O</td></tr>
<tr><td>/u/ "u"</td><td>Q, U, W</td></tr>
<tr><td>/ɑr/ "ar"</td><td>R</td></tr></table>`,
      items: [{ en: 'B, C, D, E, G, P, T, V, Z', ipa: 'i' }, { en: 'Q, U, W', ipa: 'u' }, { en: 'I, Y', ipa: 'aɪ' }] },
    { type: 'grammar', title: '3. Cómo deletrear en inglés', html: `
<p><b>Letras dobles.</b> Cuando una letra se repite seguida, lo más habitual es decir <i>double</i>: <i>B-E-double L</i> para <i>Bell</i>. También es correcto repetirla: <i>B-E-L-L</i>.</p>
<p><b>Correos electrónicos.</b> @ = <i>at</i>; . = <i>dot</i>; - = <i>dash</i> o <i>hyphen</i>; _ = <i>underscore</i>.</p>
<p><b>Mayúsculas.</b> Si es necesario: <i>capital A</i> (A mayúscula), <i>lowercase a</i> (a minúscula).</p>
<p><b>Preguntas útiles:</b> <i>How do you spell that?</i> (¿Cómo se escribe eso?) · <i>Can you spell it, please?</i> (¿Puede deletrearlo, por favor?)</p>` },
    { type: 'secrets', items: [
      { t: 'Zee o zed', d: 'Si ves películas británicas oirás "zed". En esta academia usamos "zee" porque la variedad principal es la americana, pero entenderás las dos.' },
      { t: 'Y y why suenan igual', d: 'La letra Y y la palabra why ("por qué") se pronuncian igual: /waɪ/. Lo mismo pasa con U y you, I y eye (ojo), R y are en muchas pronunciaciones americanas.' },
      { t: 'B y V: dos letras, dos sonidos', d: 'En español B y V suenan igual. En inglés no: berry (baya) y very (muy) son palabras distintas. Para la V, apoya los dientes superiores en el labio inferior y haz vibrar la voz.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: dar tu correo por teléfono', lines: [
      { who: 'Agent', en: 'What is your email address?', es: '¿Cuál es su correo electrónico?' },
      { who: 'You', en: 'It is ana dot ruiz at mail dot com.', es: 'Es ana punto ruiz arroba mail punto com.' },
      { who: 'Agent', en: 'How do you spell Ruiz?', es: '¿Cómo se escribe Ruiz?' },
      { who: 'You', en: 'R-U-I-Z.', es: 'R-U-I-Z.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'V', options: ['B', 'V', 'P'], answer: 1, explain: 'V = /vi/, con dientes en el labio.' },
    { type: 'listen', say: 'Y', options: ['I', 'Y', 'E'], answer: 1, explain: 'Y = /waɪ/.' },
    { type: 'listen', say: 'U', options: ['U', 'O', 'Q'], answer: 0, explain: 'U = /ju/.' },
    { type: 'mc', q: '¿Cómo se dice "@" en un correo?', options: ['arroba', 'at', 'dot'], answer: 1, explain: '@ = at; . = dot.' },
    { type: 'mc', q: 'Para deletrear "Bell" lo más habitual es decir...', options: ['B-E-L-L o B-E-double L', 'B-E-LL', 'B-I-L-L'], answer: 0, explain: 'Double L es muy común; repetir la letra también es correcto.' },
    { type: 'match', pairs: [['Q', 'kiú'], ['R', 'ar'], ['W', 'dábel-iu'], ['Y', 'uái'], ['Z', 'zi']], explain: 'Recuerda: Z en EE. UU. es "zee".' },
    { type: 'listen-type', say: 'W', answers: ['W'], explain: 'W = double u.' },
    { type: 'translate', dir: 'es-en', q: '¿Cómo se escribe eso?', answers: ['How do you spell that?', 'How do you spell that', 'How do you spell it?', 'How do you spell it'], explain: 'Se usa el verbo spell (deletrear): How do you spell that? No "How is it written", que suena poco natural en esta situación.' },
    { type: 'speak', say: 'R, S, T, U, V', es: 'Letras R, S, T, U, V' }
  ],
  test: [
    { type: 'listen', say: 'R', options: ['R', 'A', 'O'], answer: 0, explain: 'R = /ɑr/.' },
    { type: 'listen', say: 'Q', options: ['K', 'Q', 'U'], answer: 1, explain: 'Q = /kju/.' },
    { type: 'listen', say: 'X', options: ['S', 'X', 'Z'], answer: 1, explain: 'X = /ɛks/.' },
    { type: 'mc', q: 'En inglés americano, la Z se llama...', options: ['zed', 'zee', 'zeta'], answer: 1, explain: 'zee /zi/ en EE. UU.; zed en Reino Unido.' },
    { type: 'mc', q: '¿Qué letra suena igual que la palabra "why"?', options: ['W', 'Y', 'I'], answer: 1, explain: 'Y /waɪ/ = why.' },
    { type: 'mc', q: '"." en un correo se dice...', options: ['point', 'dot', 'period'], answer: 1, explain: 'En direcciones de correo y web se dice dot.' },
    { type: 'listen-type', say: 'O', answers: ['O'], explain: 'O = /oʊ/.' },
    { type: 'listen-type', say: 'N, O', answers: ['NO', 'N O', 'N,O', 'N, O', 'N-O'], explain: 'N /ɛn/, O /oʊ/.' },
    { type: 'mc', q: '¿Cuál es la diferencia entre B y V en inglés?', options: ['Ninguna, suenan igual', 'V se hace con los dientes sobre el labio inferior', 'B se hace con la lengua'], answer: 1, explain: 'V es labiodental; B une los dos labios.' },
    { type: 'translate', dir: 'en-es', q: 'Can you spell it, please?', answers: ['¿Puede deletrearlo, por favor?', '¿Puedes deletrearlo, por favor?', 'Puede deletrearlo, por favor', 'Puedes deletrearlo, por favor', '¿Puede deletrearlo por favor?', '¿Puedes deletrearlo por favor?'], explain: 'spell = deletrear. "you" puede ser tú o usted según el contexto.' }
  ],
  summary: {
    rules: ['Q, U, W terminan en /u/; I y Y son /aɪ/.', 'Z = zee (EE. UU.) / zed (R. Unido).', 'Letras dobles: "double L" o "L-L".', '@ = at, . = dot.'],
    avoid: ['Pronunciar V como B.', 'Hacer vibrar la R.'],
    remember: 'How do you spell that? es la pregunta que más vas a usar.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — "Z" (NAmE /zi/)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/z' },
    { name: 'Oxford Learner\'s Dictionaries — "W"', url: 'https://www.oxfordlearnersdictionaries.com/definition/english/w' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Z y W contrastadas con Oxford. El resto sigue la convención americana estándar; pendientes de contraste entrada por entrada.'
};
