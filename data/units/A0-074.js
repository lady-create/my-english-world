export default {
  id: 'A0-074',
  objective: 'Usar Which (cuál, entre opciones) y Whose (de quién), y distinguir Which de What.',
  learn: ['Which = cuál entre opciones limitadas.', 'Which one? / Which + sustantivo.', 'What vs Which.', 'Whose + sustantivo? / Whose is this?', 'Repaso de todas las palabras Wh-.'],
  realLife: 'En una tienda ("Which one, the red or the blue?") o buscando al dueño de algo ("Whose phone is this?").',
  prereq: ['A0-073 How, How Much, How Many'],
  sections: [
    { type: 'grammar', title: '1. Which', html: `
<ul><li><b>Which</b> color, red or blue? — Blue, please.</li>
<li><b>Which one</b>? — The big one. (¿Cuál? — El grande.)</li>
<li><b>Which</b> is your car? — The white one.</li></ul>
<p><b>What</b> = respuesta abierta (What's your favorite color?). <b>Which</b> = hay opciones a la vista (Which color, red or blue?).</p>` },
    { type: 'grammar', title: '2. Whose', html: `
<ul><li><b>Whose</b> bag is this? — It's Ana's.</li>
<li><b>Whose</b> are these? — They're mine. (pronombres posesivos: mine, yours… en A1)</li></ul>` },
    { type: 'grammar', title: '3. Resumen de palabras Wh-', html: `
<table class="t"><tr><th>Palabra</th><th>Pregunta por</th></tr>
<tr><td>What</td><td>cosas, información</td></tr><tr><td>Who</td><td>personas</td></tr>
<tr><td>Where</td><td>lugar</td></tr><tr><td>When</td><td>tiempo</td></tr>
<tr><td>Which</td><td>opción entre varias</td></tr><tr><td>Whose</td><td>dueño</td></tr>
<tr><td>Why</td><td>razón (respuesta: because…)</td></tr><tr><td>How</td><td>modo, estado</td></tr></table>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'which', es: 'cuál (entre opciones)', sounds: 'uich', ipa: 'wɪtʃ', ex: 'Which one?', exEs: '¿Cuál?', notes: 'Suena igual que witch (bruja).' },
      { en: 'one', es: 'uno (sustituye al sustantivo)', sounds: 'uan', ipa: 'wʌn', ex: 'The red one, please.', exEs: 'El rojo, por favor.', notes: '' },
      { en: 'whose', es: 'de quién', sounds: 'juuz', ipa: 'huz', ex: 'Whose is this?', exEs: '¿De quién es esto?', notes: '' },
      { en: 'why', es: 'por qué', sounds: 'uái', ipa: 'waɪ', ex: 'Why are you sad?', exEs: '¿Por qué estás triste?', notes: '' },
      { en: 'because', es: 'porque', sounds: 'bi-KÓZ', ipa: 'bɪˈkɔz', ex: "Because I'm tired.", exEs: 'Porque estoy cansada.', notes: 'Variante /bɪˈkʌz/; informal: \'cause.' },
      { en: 'or', es: 'o', sounds: 'or', ipa: 'ɔr', ex: 'Tea or coffee?', exEs: '¿Té o café?', notes: '' }
    ] },
    { type: 'pron', title: '5. Elección con or', html: `<p>En preguntas de elección, la voz <b>sube</b> en la primera opción y <b>baja</b> en la última: <i>Tea↗ or coffee↘?</i></p>`,
      items: [{ en: 'Tea or coffee?', ipa: 'ˈti ɔr ˈkɔfi' }, { en: 'Which one?', ipa: 'ˌwɪtʃ ˈwʌn' }, { en: 'Whose is this?', ipa: 'ˌhuz ɪz ˈðɪs' }] },
    { type: 'secrets', items: [
      { t: 'one / ones', d: 'Para no repetir el sustantivo: "I like the blue shoes, not the black ones."' },
      { t: 'Why / Because', d: 'Pregunta con Why, responde con Because. No digas "Why" en la respuesta.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: comprando', lines: [
      { who: 'Clerk', en: 'Which one do you like, the black one or the pink one?', es: '¿Cuál te gusta, el negro o el rosado?' },
      { who: 'Jordan', en: 'The pink one, please.', es: 'El rosado, por favor.' },
      { who: 'Clerk', en: 'Good choice! And whose is this bag?', es: '¡Buena elección! ¿Y de quién es este bolso?' },
      { who: 'Jordan', en: "Oh, it's my friend's. Thanks!", es: 'Ah, es de mi amiga. ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ color, red or green?', options: ['What', 'Which'], answer: 1, explain: 'Opciones → Which.' },
    { type: 'mc', q: '___ is your name?', options: ['What', 'Which'], answer: 0, explain: 'Abierta → What.' },
    { type: 'mc', q: '___ phone is this? — Leo\'s.', options: ['Who', 'Whose', 'Which'], answer: 1, explain: 'Dueño → Whose.' },
    { type: 'match', pairs: [['Why', 'por qué'], ['Because', 'porque'], ['Which', 'cuál'], ['Whose', 'de quién']], explain: 'Palabras Wh-.' },
    { type: 'listen', say: 'Which one?', options: ['Which one?', 'Witch one?', 'Wish one?'], answer: 0, explain: 'Which one?' },
    { type: 'fill', q: 'The blue shoes or the black ___?', answers: ['ones'], explain: 'ones (plural).' },
    { type: 'speak', say: 'Tea or coffee? Coffee, please.', es: '¿Té o café? Café, por favor.' }
  ],
  test: [
    { type: 'mc', q: '___ are you late? — Because the bus is slow.', options: ['Why', 'When', 'Which'], answer: 0, explain: 'Why.' },
    { type: 'mc', q: '___ is your teacher? — Ms. Lee.', options: ['What', 'Who', 'Whose'], answer: 1, explain: 'Who.' },
    { type: 'mc', q: '"El grande, por favor" →', options: ['The big, please.', 'The big one, please.', 'The one big, please.'], answer: 1, explain: 'the big one.' },
    { type: 'mc', q: '___ is the party? — On Friday.', options: ['Where', 'When', 'Which'], answer: 1, explain: 'When.' },
    { type: 'mc', q: '___ is the bathroom? — Over there.', options: ['Where', 'Whose', 'Why'], answer: 0, explain: 'Where.' },
    { type: 'listen', say: 'Whose is this?', options: ['Whose is this?', "Who's this?", 'Which is this?'], answer: 0, explain: 'Whose.' },
    { type: 'listen', say: 'Why are you sad?', options: ['Why are you sad?', 'Where are you, sad?', 'Why are you mad?'], answer: 0, explain: 'Why.' },
    { type: 'fill', q: "Why are you tired? — ___ I'm busy.", answers: ['Because'], explain: 'Because.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuál, el rojo o el azul?', answers: ['Which one, the red one or the blue one?', 'Which one, the red or the blue?', 'Which, the red one or the blue one?', 'Which one, the red one or the blue one'], explain: 'Which one…?' },
    { type: 'translate', dir: 'es-en', q: '¿De quién es este teléfono?', answers: ['Whose phone is this?', 'Whose is this phone?', 'Whose phone is this'], explain: 'Whose.' }
  ],
  summary: { rules: ['Which = opciones; What = abierta.', 'Whose = dueño.', 'Why → Because.', 'one/ones para no repetir.'], avoid: ['"Which is your name?".', 'Responder "Why…" en vez de "Because…".'], remember: 'Tea↗ or coffee↘?' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
