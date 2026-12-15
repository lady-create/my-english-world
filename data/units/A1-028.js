export default {
  id: 'A1-028',
  objective: 'Pronunciar correctamente el sonido /ŋ/ (sing, thing, working) y distinguirlo de /n/ y de /ŋɡ/.',
  learn: [
    'Cómo se produce /ŋ/: la parte de atrás de la lengua toca el paladar blando.',
    'Que en -ing NO se pronuncia una g fuerte al final.',
    'Pares mínimos: sin/sing, thin/thing, ran/rang.',
    'Cuándo sí suena /ŋɡ/ (finger, English) y cuándo /ŋk/ (think, bank).'
  ],
  realLife: 'El sonido /ŋ/ está en todas las formas -ing que acabas de aprender. Pronunciarlo bien hace que "I\'m working" suene natural y no "I\'m worKIN-GUE".',
  prereq: ['A1-022 -ing Spelling Rules', 'A0-005 Meet the IPA'],
  sections: [
    { type: 'text', title: '1. ¿Qué es /ŋ/?', html: `
<p>El español ya tiene este sonido, aunque no lo notes: es la <b>n</b> de "ba<b>n</b>co" o "te<b>n</b>go". Dilo despacio: la n se forma <b>atrás</b>, porque se prepara para la k o la g. Eso es /ŋ/.</p>
<p>Compara: en "<b>n</b>ada" la punta de la lengua toca detrás de los dientes (/n/). En "ba<b>n</b>co" toca la parte de atrás de la lengua con el paladar (/ŋ/).</p>
<p>La diferencia con el español: en inglés /ŋ/ puede ir <b>sola al final de la palabra</b>, sin k ni g detrás: <i>sing</i> /sɪŋ/, <i>long</i> /lɔŋ/, <i>working</i> /ˈwɜrkɪŋ/.</p>
<p><b>Ejercicio:</b> di "tengo" y quédate en la n, sin decir "-go". Ese sonido nasal que vibra en la nariz es /ŋ/. Ahora di <i>sing</i> igual: "si" + ese sonido.</p>` },
    { type: 'grammar', title: '2. Tres combinaciones de ng', html: `
<table class="t"><tr><th>Sonido</th><th>Cuándo</th><th>Ejemplos</th></tr>
<tr><td><b>/ŋ/</b></td><td>-ng al final de palabra y en la terminación -ing; y en palabras derivadas (singer)</td><td>sing, long, thing, morning, singer</td></tr>
<tr><td><b>/ŋɡ/</b></td><td>-ng en medio de palabras "de una pieza" y en comparativos</td><td>finger, English, hungry, longer, younger</td></tr>
<tr><td><b>/ŋk/</b></td><td>-nk y a veces nc, nq</td><td>think, bank, drink, uncle</td></tr></table>
<p>Por eso <i>singer</i> /ˈsɪŋər/ (cantante) no tiene g, pero <i>finger</i> /ˈfɪŋɡər/ (dedo) sí. Es un detalle fino: lo más importante es <b>no añadir una g fuerte al final de las palabras</b>.</p>
<p><b>Pares mínimos</b> (palabras que solo se diferencian en un sonido): <i>sin</i> /sɪn/ – <i>sing</i> /sɪŋ/ · <i>thin</i> /θɪn/ – <i>thing</i> /θɪŋ/ · <i>ran</i> /ræn/ – <i>rang</i> /ræŋ/ · <i>win</i> /wɪn/ – <i>wing</i> /wɪŋ/.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'sing', es: 'cantar', sounds: 'sing (sin g final)', ipa: 'sɪŋ', ex: 'She sings in a choir.', exEs: 'Ella canta en un coro.', notes: 'No "sin-gue".' },
      { en: 'thing', es: 'cosa', sounds: 'zing', ipa: 'θɪŋ', ex: 'What is that thing?', exEs: '¿Qué es esa cosa?', notes: '/θ/ al inicio y /ŋ/ al final.' },
      { en: 'long', es: 'largo', sounds: 'long (nasal)', ipa: 'lɔŋ', ex: "It's a long day.", exEs: 'Es un día largo.', notes: 'longer sí lleva /ŋɡ/: /ˈlɔŋɡər/.' },
      { en: 'morning', es: 'mañana', sounds: 'MÓR-ning', ipa: 'ˈmɔrnɪŋ', ex: 'Good morning!', exEs: '¡Buenos días!', notes: 'Tiene /n/ y luego /ŋ/.' },
      { en: 'young', es: 'joven', sounds: 'iang', ipa: 'jʌŋ', ex: 'My parents are young.', exEs: 'Mis padres son jóvenes.', notes: 'younger /ˈjʌŋɡər/.' },
      { en: 'wrong', es: 'equivocado, incorrecto', sounds: 'rong', ipa: 'rɔŋ', ex: "That's wrong.", exEs: 'Eso está mal.', notes: 'w muda.' },
      { en: 'finger', es: 'dedo (de la mano)', sounds: 'FÍN-guer', ipa: 'ˈfɪŋɡər', ex: 'I have a ring on my finger.', exEs: 'Tengo un anillo en el dedo.', notes: 'Aquí sí: /ŋɡ/.' },
      { en: 'English', es: 'inglés', sounds: 'ÍN-glish', ipa: 'ˈɪŋɡlɪʃ', ex: 'I speak English.', exEs: 'Hablo inglés.', notes: '/ŋɡ/. La primera vocal es /ɪ/, no "e".' },
      { en: 'think', es: 'pensar, creer', sounds: 'zink', ipa: 'θɪŋk', ex: 'I think so.', exEs: 'Creo que sí.', notes: '/ŋk/.' },
      { en: 'ring', es: 'anillo; sonar (teléfono)', sounds: 'ring', ipa: 'rɪŋ', ex: 'Your phone is ringing.', exEs: 'Tu teléfono está sonando.', notes: 'ringing: dos /ŋ/.' }
    ] },
    { type: 'pron', title: '4. Pares mínimos', html: `<p>Escucha cada pareja varias veces. En la primera palabra la lengua toca adelante (/n/); en la segunda, atrás (/ŋ/).</p>`,
      items: [{ en: 'sin, sing', ipa: 'sɪn · sɪŋ' }, { en: 'thin, thing', ipa: 'θɪn · θɪŋ' }, { en: 'win, wing', ipa: 'wɪn · wɪŋ' }, { en: 'singer, finger', ipa: 'ˈsɪŋər · ˈfɪŋɡər' }] },
    { type: 'secrets', items: [
      { t: 'El truco del "tengo"', d: 'Cada vez que dudes, di "tengo" y quédate en la n. Ese es tu /ŋ/. Ya lo sabes pronunciar: solo tienes que usarlo al final de la palabra.' },
      { t: '"Goin\'" y "nothin\'"', d: 'En habla informal y canciones, -ing a veces suena /ɪn/: goin\', nothin\'. Es coloquial. Tú usa /ɪŋ/, que siempre es correcto.' },
      { t: 'English empieza con "i"', d: 'Muchos dicen "énglish". La primera vocal es /ɪ/, como en "it": ÍN-glish.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la clase de canto', lines: [
      { who: 'Teacher', en: 'Good morning! Are you singing today?', es: '¡Buenos días! ¿Vas a cantar hoy?' },
      { who: 'You', en: "Yes! I'm practicing a long song in English.", es: '¡Sí! Estoy practicando una canción larga en inglés.' },
      { who: 'Teacher', en: "Great. Remember: don't add a G at the end of 'singing'.", es: 'Genial. Recuerda: no añadas una G al final de "singing".' },
      { who: 'You', en: 'I think I understand. Sing-ing, not sing-gue!', es: 'Creo que entiendo. ¡Sing-ing, no sing-gue!' },
      { who: 'Teacher', en: "That's the thing! Perfect.", es: '¡Eso es! Perfecto.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'sing', options: ['sin', 'sing', 'sink'], answer: 1, explain: 'sing /sɪŋ/.' },
    { type: 'listen', say: 'thin', options: ['thin', 'thing', 'think'], answer: 0, explain: 'thin /θɪn/.' },
    { type: 'listen', say: 'wing', options: ['win', 'wing', 'wink'], answer: 1, explain: 'wing /wɪŋ/.' },
    { type: 'mc', q: '¿Qué palabra tiene /ŋɡ/ (con g)?', options: ['singer', 'finger', 'thing'], answer: 1, explain: 'finger /ˈfɪŋɡər/.' },
    { type: 'mc', q: '¿Qué palabra tiene /ŋk/?', options: ['thing', 'think', 'thin'], answer: 1, explain: 'think /θɪŋk/.' },
    { type: 'mc', q: 'La terminación -ing suena…', options: ['/ɪŋ/', '/ɪŋɡ/', '/ɪn/ + /ɡe/'], answer: 0, explain: '/ɪŋ/, sin g fuerte.' },
    { type: 'match', pairs: [['sing', '/sɪŋ/'], ['sin', '/sɪn/'], ['sink', '/sɪŋk/']], explain: 'Tres finales distintos.' },
    { type: 'mc', q: 'En español, /ŋ/ aparece en…', options: ['"nada"', '"banco"', '"mano"'], answer: 1, explain: 'La n de banco se forma atrás.' },
    { type: 'speak', say: 'sing, singing, thing, morning, long, wrong', es: 'Palabras con /ŋ/' }
  ],
  test: [
    { type: 'listen', say: 'thing', options: ['thin', 'thing', 'think'], answer: 1, explain: 'thing /θɪŋ/.' },
    { type: 'listen', say: 'ran', options: ['ran', 'rang', 'rank'], answer: 0, explain: 'ran /ræn/.' },
    { type: 'listen', say: 'rang', options: ['ran', 'rang', 'rank'], answer: 1, explain: 'rang /ræŋ/.' },
    { type: 'listen', say: 'sink', options: ['sin', 'sing', 'sink'], answer: 2, explain: 'sink /sɪŋk/.' },
    { type: 'mc', q: '¿Cómo se pronuncia "singer"?', options: ['/ˈsɪŋər/', '/ˈsɪŋɡər/', '/ˈsɪndʒər/'], answer: 0, explain: 'Derivado de sing → sin g.' },
    { type: 'mc', q: '¿Cómo empieza "English"?', options: ['/ɛ/ como "e"', '/ɪ/ como en "it"', '/i/ larga'], answer: 1, explain: '/ˈɪŋɡlɪʃ/.' },
    { type: 'mc', q: '¿Dónde se toca la lengua para /ŋ/?', options: ['Detrás de los dientes', 'Atrás, con el paladar blando', 'Entre los dientes'], answer: 1, explain: 'Parte de atrás de la lengua.' },
    { type: 'mc', q: '¿Qué palabra NO termina en /ŋ/?', options: ['long', 'young', 'thin'], answer: 2, explain: 'thin termina en /n/.' },
    { type: 'mc', q: '"longer" se pronuncia…', options: ['/ˈlɔŋər/', '/ˈlɔŋɡər/', '/ˈlɔnər/'], answer: 1, explain: 'Comparativo → /ŋɡ/.' },
    { type: 'mc', q: '¿Qué pareja es un par mínimo /n/–/ŋ/?', options: ['win – wing', 'sing – song', 'thin – think'], answer: 0, explain: 'Solo cambia /n/ por /ŋ/.' }
  ],
  summary: {
    rules: ['/ŋ/ = la n de "banco", al final de la palabra y sin g.', '-ing = /ɪŋ/.', '/ŋɡ/ en finger, English, longer, younger.', '/ŋk/ en think, bank, drink.'],
    avoid: ['Decir "sing-gue", "work-in-gue".', 'Convertir /ŋ/ en /n/ (thing → "thin").', 'Decir "énglish".'],
    remember: 'Di "tengo", quédate en la n: ese es tu /ŋ/.'
  },
  sources: [
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' },
    { name: "Oxford Learner's Dictionaries — singer, finger", url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/finger_1' }
  ],
  verification: 'Descripción articulatoria estándar; distribución /ŋ/ vs. /ŋɡ/ según la pronunciación americana general. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
