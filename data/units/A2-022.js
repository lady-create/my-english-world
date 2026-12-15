export default {
  id: 'A2-022',
  objective: "Usar will ('ll) para decisiones tomadas en el momento, ofrecimientos, promesas y peticiones (Will you…?), y Shall I / Shall we…? para ofrecer y sugerir.",
  learn: ["Decisión espontánea: I'll have the chicken.", "Ofrecimiento: I'll help you. / Shall I open the window?", "Promesa: I'll call you, I promise.", 'Petición: Will you help me?'],
  realLife: 'En un restaurante ("I\'ll have the soup"), al ayudar ("I\'ll carry that") o al despedirte ("I\'ll text you later").',
  prereq: ['A2-021 Will: Predictions'],
  sections: [
    { type: 'grammar', title: '1. Cuatro usos de will en conversación', html: `
<table><tr><th>Uso</th><th>Ejemplo</th></tr>
<tr><td><b>Decisión en el momento</b></td><td>There's no milk. — Oh, I<b>'ll buy</b> some when I go to the store.</td></tr>
<tr><td><b>Ofrecimiento</b></td><td>That bag looks heavy. I<b>'ll carry</b> it.</td></tr>
<tr><td><b>Promesa</b></td><td>I<b>'ll be</b> there at six, I promise. / I <b>won't tell</b> anyone.</td></tr>
<tr><td><b>Petición</b></td><td><b>Will</b> you close the door, please?</td></tr></table>
<p>La decisión se toma <b>mientras hablas</b>; si ya estaba decidida antes, se usa going to (A2-023).</p>` },
    { type: 'grammar', title: '2. Shall I…? / Shall we…?', html: `
<p><b>Shall I</b> + verbo? = ¿Quieres que…? (ofrecer): <i>Shall I turn on the light?</i></p>
<p><b>Shall we</b> + verbo? = ¿Qué tal si…? (sugerir): <i>Shall we go for a walk?</i></p>
<p class="muted">Shall es más común en inglés británico; en EE. UU. es frecuente decir <i>Should I…? / Do you want me to…?</i> y <i>Let's… / Do you want to…?</i></p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: "I'll have…", es: 'Voy a pedir… / Para mí…', sounds: 'ail JÆV', ipa: 'aɪl ˈhæv', ex: "I'll have the fish, please.", exEs: 'Para mí el pescado, por favor.', notes: 'Al pedir comida.' },
      { en: 'I promise', es: 'lo prometo', sounds: 'ai PRÁ-mis', ipa: 'aɪ ˈprɑməs', ex: "I'll call you, I promise.", exEs: 'Te llamaré, lo prometo.', notes: '' },
      { en: 'Shall I…?', es: '¿Quieres que…?', sounds: 'shæl AI', ipa: 'ʃəl ˈaɪ', ex: 'Shall I open the window?', exEs: '¿Abro la ventana?', notes: 'Más británico.' },
      { en: 'Do you want me to…?', es: '¿Quieres que (yo)…?', sounds: 'du-yu UANT mi tu', ipa: 'də jə ˈwɑnt mi tə', ex: 'Do you want me to help?', exEs: '¿Quieres que te ayude?', notes: 'Muy americano.' },
      { en: 'text', es: 'mandar un mensaje (de texto)', sounds: 'tekst', ipa: 'tɛkst', ex: "I'll text you later.", exEs: 'Te escribo luego.', notes: '' },
      { en: 'carry', es: 'llevar, cargar', sounds: 'KÉ-ri', ipa: 'ˈkɛri', ex: "I'll carry your bag.", exEs: 'Te llevo la bolsa.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'El presente español para ofrecer', d: 'En español decimos "¿Te ayudo?" o "Yo lo hago". En inglés no se usa presente: "I help you?" ✗ → "I\'ll help you." / "Shall I help you?" ✓' },
      { t: "won't para negarse", d: '"The door won\'t open" o "My computer won\'t start" = no quiere abrirse / no arranca. won\'t expresa también negativa a hacer algo.' }
    ] },
    { type: 'dialogue', title: '4. En un café', lines: [
      { who: 'Waiter', en: 'Are you ready to order?', es: '¿Listos para pedir?' },
      { who: 'Jordan', en: "Yes. I'll have a cappuccino and a slice of cake, please.", es: 'Sí. Para mí un capuchino y una tajada de torta, por favor.' },
      { who: 'Mia', en: "I'll have the same.", es: 'Yo lo mismo.' },
      { who: 'Jordan', en: "Don't worry, I'll pay today.", es: 'Tranquila, hoy pago yo.' },
      { who: 'Mia', en: "Thanks! I'll pay next time, I promise.", es: '¡Gracias! La próxima pago yo, lo prometo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"The phone is ringing." — "___ answer it."', options: ["I'll", "I'm going to", 'I answer'], answer: 0, explain: 'Decisión en el momento.' },
    { type: 'mc', q: 'En un restaurante:', options: ["I'll have the soup.", 'I have the soup.'], answer: 0, explain: "I'll have…" },
    { type: 'mc', q: '¿Abro la ventana? →', options: ['Shall I open the window?', 'I open the window?'], answer: 0, explain: 'Shall I…?' },
    { type: 'fill', q: "I ___ tell anyone. I promise! (negativa)", answers: ["won't", 'will not'], explain: "won't." },
    { type: 'fill', q: '___ you help me with this box, please?', answers: ['Will', 'Can', 'Could'], explain: 'Petición.' },
    { type: 'translate', dir: 'es-en', q: 'Te llamo luego.', answers: ["I'll call you later", 'I will call you later'], explain: "I'll call…" }
  ],
  test: [
    { type: 'mc', q: '"It\'s cold in here." — "___ close the window."', options: ["I'll", 'I close', 'I closing'], answer: 0, explain: 'Ofrecimiento.' },
    { type: 'mc', q: '"¿Quieres que te ayude?" (EE. UU.)', options: ['Do you want me to help you?', 'Do you want that I help you?'], answer: 0, explain: 'want me to.' },
    { type: 'mc', q: '¿Qué uso es "I\'ll be there, I promise"?', options: ['promesa', 'predicción', 'plan'], answer: 0, explain: 'promise.' },
    { type: 'mc', q: '"Shall we go?" sirve para…', options: ['sugerir', 'prohibir', 'preguntar la hora'], answer: 0, explain: 'Sugerencia.' },
    { type: 'mc', q: '"My car won\'t start" significa…', options: ['Mi carro no arranca.', 'Mi carro no arrancará nunca.'], answer: 0, explain: "won't = no quiere/no funciona." },
    { type: 'fill', q: "I'm thirsty. — I ___ get you some water.", answers: ["'ll", 'will'], explain: 'Ofrecimiento.' },
    { type: 'fill', q: "___ I turn on the light? (ofrecer)", answers: ['Shall', 'Should'], explain: 'Shall I…?' },
    { type: 'fix', q: 'Corrige: "I help you with your bag?"', answers: ['Shall I help you with your bag?', 'Can I help you with your bag?', 'Should I help you with your bag?', 'Do you want me to help you with your bag?'], explain: 'No presente simple para ofrecer.' },
    { type: 'order', words: ['the', "I'll", 'chicken', 'have'], answer: "I'll have the chicken", explain: "I'll have…" },
    { type: 'translate', dir: 'es-en', q: 'No se lo diré a nadie.', answers: ["I won't tell anyone", 'I will not tell anyone', "I won't tell anybody"], explain: "won't tell." }
  ],
  summary: { rules: ['will: decisión en el momento, ofrecimiento, promesa, petición.', 'Shall I/we…? para ofrecer o sugerir (más británico).'], avoid: ['"I help you?" para ofrecer.'], remember: "I'll have… para pedir comida." },
  sources: [
    { name: "British Council LearnEnglish — Future forms: 'will', 'be going to' and present continuous", url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'will para "spontaneous plans decided at the moment of speaking" contrastado con British Council (incluido el ejemplo de la leche, adaptado). Los usos de ofrecimiento, promesa y petición, y la observación sobre shall en EE. UU., son usos estándar no contrastados con una fuente concreta en esta sesión.'
};
