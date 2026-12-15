export default {
  id: 'A0-013',
  objective: 'Preguntar y decir tu nombre de varias formas, y presentarte en una frase.',
  learn: ['What\'s your name? / My name is… / I\'m…', 'La diferencia entre name, first name y last name.', 'Cómo preguntar el nombre con cortesía.', 'Your y my (primer contacto con los posesivos).'],
  realLife: 'Presentarte es lo primero que harás en clases, en el trabajo, en viajes y en llamadas.',
  prereq: ['A0-012 Formal and Informal Greetings'],
  sections: [
    { type: 'grammar', title: '1. Preguntar el nombre', html: `
<ul><li><b>What's your name?</b> — ¿Cómo te llamas? (literalmente: "¿Cuál es tu nombre?")</li>
<li><b>What is your name?</b> — forma completa, más lenta o enfática.</li>
<li><b>May I have your name, please?</b> — ¿Me dice su nombre, por favor? (formal: recepción, teléfono)</li>
<li><b>And you?</b> / <b>What about you?</b> — ¿Y tú?</li></ul>
<p><b>Diferencia con el español:</b> no se pregunta "How do you call yourself?" (traducción palabra por palabra de "¿Cómo te llamas?"). Es un error muy típico.</p>` },
    { type: 'grammar', title: '2. Decir tu nombre', html: `
<table class="t"><tr><th>Frase</th><th>Registro</th></tr>
<tr><td>My name is Ana.</td><td>Neutro, claro. Muy útil al principio.</td></tr>
<tr><td>I'm Ana.</td><td>El más natural en conversación.</td></tr>
<tr><td>I am Ana.</td><td>Correcto, pero suena enfático sin contracción.</td></tr>
<tr><td>Ana. / It's Ana.</td><td>Respuesta corta, muy común.</td></tr></table>
<p><b>my</b> = mi; <b>your</b> = tu / su. No cambian según el género: <i>my name</i>, <i>my house</i>, <i>your name</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'name', es: 'nombre', sounds: 'néim', ipa: 'neɪm', ex: "What's your name?", exEs: '¿Cómo te llamas?', notes: 'La e final hace que la a suene /eɪ/ (A0-004).' },
      { en: 'my', es: 'mi, mis', sounds: 'mái', ipa: 'maɪ', ex: 'My name is Jordan.', exEs: 'Me llamo Jordan.', notes: 'No cambia en plural: my books.' },
      { en: 'your', es: 'tu, tus; su, sus (de usted)', sounds: 'iór', ipa: 'jɔr', ex: 'Is this your bag?', exEs: '¿Es esta tu bolsa?', notes: 'Suena igual que you\'re (you are) en muchos hablantes, pero se escriben distinto.' },
      { en: "I'm", es: 'soy, estoy (contracción de I am)', sounds: 'áim', ipa: 'aɪm', ex: "I'm Ana.", exEs: 'Soy Ana.', notes: 'Lo estudiarás a fondo en A0-026.' },
      { en: 'nickname', es: 'apodo', sounds: 'NÍK-neim', ipa: 'ˈnɪkˌneɪm', ex: 'My nickname is Jo.', exEs: 'Mi apodo es Jo.', notes: '' },
      { en: 'call', es: 'llamar', sounds: 'kol', ipa: 'kɔl', ex: 'Please call me Jo.', exEs: 'Por favor, llámame Jo.', notes: '"Call me…" sirve para decir cómo prefieres que te llamen.' },
      { en: 'please', es: 'por favor', sounds: 'pliiz (z sonora)', ipa: 'pliz', ex: 'Your name, please?', exEs: '¿Su nombre, por favor?', notes: 'Termina en /z/, no en /s/.' },
      { en: 'again', es: 'otra vez, de nuevo', sounds: 'e-GÉN', ipa: 'əˈɡɛn', ex: 'Sorry, your name again?', exEs: 'Perdón, ¿tu nombre otra vez?', notes: 'También se oye /əˈɡeɪn/, sobre todo en el Reino Unido.' }
    ] },
    { type: 'pron', title: '4. Ritmo de la pregunta', html: `<p>En <i>What's your name?</i> la palabra fuerte es <b>name</b>. <i>What's your</i> se dice rápido y unido: "uats-yor NÉIM". La voz baja al final (las preguntas con <i>what</i> suelen terminar bajando).</p>`,
      items: [{ en: "What's your name?", ipa: 'ˌwʌts jər ˈneɪm' }, { en: 'My name is Ana.', ipa: 'maɪ ˈneɪm ɪz ˈænə' }] },
    { type: 'secrets', items: [
      { t: 'Error típico: "How do you call yourself?"', d: 'Es una traducción literal de "¿Cómo te llamas?" y suena muy extraño. Usa What\'s your name?' },
      { t: 'your y you\'re', d: 'your = tu (posesivo). you\'re = you are (tú eres). Suenan casi igual; incluso los nativos los confunden al escribir.' },
      { t: 'Repite el nombre', d: 'Un truco social: al conocer a alguien, repite su nombre: "Nice to meet you, Sarah." Te ayuda a recordarlo y suena amable.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: primer día de clase', lines: [
      { who: 'Classmate', en: "Hi! I'm Tom. What's your name?", es: '¡Hola! Soy Tom. ¿Cómo te llamas?' },
      { who: 'You', en: "I'm Jordan.", es: 'Soy Jordan.' },
      { who: 'Classmate', en: 'Sorry, your name again?', es: 'Perdón, ¿tu nombre otra vez?' },
      { who: 'You', en: 'Jordan. J-O-R-D-A-N.', es: 'Jordan. J-O-R-D-A-N.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cómo preguntas "¿Cómo te llamas?"', options: ['How do you call yourself?', "What's your name?", 'How is your name?'], answer: 1, explain: "What's your name?" },
    { type: 'fill', q: '___ name is Ana. (Mi)', answers: ['My'], explain: 'my = mi.' },
    { type: 'fill', q: "What's ___ name? (tu)", answers: ['your'], explain: 'your = tu.' },
    { type: 'order', words: ['name', 'is', 'my', 'Ana'], answer: 'my name is Ana', explain: 'My name is Ana.' },
    { type: 'listen', say: "What's your name?", options: ["What's your name?", 'Where are you from?', 'How are you?'], answer: 0, explain: '¿Cómo te llamas?' },
    { type: 'translate', dir: 'es-en', q: 'Por favor, llámame Jo.', answers: ['Please call me Jo', 'Please call me Jo.', 'Call me Jo, please', 'Call me Jo please'], explain: 'call me… = llámame…' },
    { type: 'speak', say: "Hi! I'm Jordan. What's your name?", es: '¡Hola! Soy Jordan. ¿Cómo te llamas?' }
  ],
  test: [
    { type: 'mc', q: 'La forma más natural de decir tu nombre en una conversación es…', options: ["I'm Ana.", 'I call myself Ana.', 'Me name Ana.'], answer: 0, explain: "I'm Ana." },
    { type: 'mc', q: 'Forma formal en una recepción:', options: ["What's up, name?", 'May I have your name, please?', 'Name you?'], answer: 1, explain: 'May I have your name, please?' },
    { type: 'mc', q: '"your" significa…', options: ['tú eres', 'tu / su', 'yo'], answer: 1, explain: 'Posesivo.' },
    { type: 'mc', q: '"nickname" es…', options: ['apodo', 'apellido', 'nombre completo'], answer: 0, explain: 'nickname = apodo.' },
    { type: 'fix', q: 'Corrige: "How do you call yourself?"', answers: ["What's your name?", 'What is your name?', "What's your name"], explain: 'La pregunta natural es What\'s your name?' },
    { type: 'listen', say: 'please', options: ['please', 'police', 'place'], answer: 0, explain: 'please /pliz/.' },
    { type: 'listen', say: 'again', options: ['again', 'a game', 'agent'], answer: 0, explain: 'again = otra vez.' },
    { type: 'order', words: ['your', 'what\'s', 'name'], answer: "what's your name", explain: "What's your name?" },
    { type: 'translate', dir: 'en-es', q: 'My name is Jordan.', answers: ['Mi nombre es Jordan', 'Me llamo Jordan', 'Mi nombre es Jordan.', 'Me llamo Jordan.'], explain: 'Ambas traducciones son naturales.' },
    { type: 'translate', dir: 'es-en', q: '¿Cómo te llamas?', answers: ["What's your name?", 'What is your name?', "What's your name"], explain: 'No se traduce literalmente.' }
  ],
  summary: {
    rules: ["What's your name? → My name is… / I'm…", 'my = mi; your = tu/su.', 'Call me… = llámame…'],
    avoid: ['"How do you call yourself?"', 'Confundir your y you\'re al escribir.'],
    remember: "I'm + nombre es lo más natural en conversación."
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Frases de uso común; transcripciones según la convención americana estándar, pendientes de contraste individual.'
};
