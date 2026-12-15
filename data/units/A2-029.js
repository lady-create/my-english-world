export default {
  id: 'A2-029',
  objective: "Reconocer las formas reducidas del inglés hablado relacionadas con el futuro y los planes: 'll, gonna (going to), wanna (want to), gotta (have got to), y saber cuándo no escribirlas.",
  learn: ["'ll: I'll, you'll, it'll, we'll.", 'gonna = going to (solo antes de un verbo).', 'wanna = want to; gotta = (have) got to.', 'Registro: entenderlas siempre, escribirlas solo en mensajes muy informales.'],
  realLife: 'En series, canciones, videos y conversaciones reales oirás gonna y wanna constantemente. Si no los reconoces, te perderás mucho.',
  prereq: ['A2-028 Making Plans with Friends'],
  sections: [
    { type: 'text', title: '1. Por qué existen', html: `<p>En el habla rápida, las palabras sin acento se reducen y se unen. <i>going to</i> se convierte en <b>gonna</b>, <i>want to</i> en <b>wanna</b>. No es "mal inglés": es pronunciación natural en conversación informal. Pero en textos formales (trabajo, exámenes) se escribe la forma completa.</p>` },
    { type: 'grammar', title: '2. Las formas', html: `
<table><tr><th>Forma completa</th><th>Hablado</th><th>Ejemplo</th></tr>
<tr><td>I will / it will</td><td>I'll / it'll</td><td>It'll be fine.</td></tr>
<tr><td>going to + verbo</td><td><b>gonna</b></td><td>I'm gonna call her.</td></tr>
<tr><td>want to</td><td><b>wanna</b></td><td>Do you wanna come?</td></tr>
<tr><td>(have) got to = have to</td><td><b>gotta</b></td><td>I gotta go!</td></tr></table>
<p><b>Atención:</b> gonna solo sustituye a <i>going to</i> <b>+ verbo</b>. Con un lugar no se reduce: <i>I'm going to the park</i> (✗ I'm gonna the park).</p>
<p>wanna con un sustantivo tampoco: <i>I want a coffee</i> (✗ I wanna a coffee).</p>` },
    { type: 'pron', title: '3. Escucha la forma completa y la reducida', html: '<p>La voz sintética puede no reducir igual que un hablante nativo; úsala como guía y escucha audio real.</p>', items: [{ en: "I'm going to call you.", ipa: 'aɪm ˈɡoʊɪŋ tə ˈkɔl ju' }, { en: 'I will', ipa: 'aɪ wɪl' }, { en: "I'll", ipa: 'aɪl' }, { en: 'It will be fine.', ipa: 'ɪt wɪl bi ˈfaɪn' }, { en: "It'll be fine.", ipa: 'ˈɪt̬əl bi ˈfaɪn' }] },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'gonna', es: '= going to (informal)', sounds: 'GÁ-na', ipa: 'ˈɡɑnə', ex: "I'm gonna be late.", exEs: 'Voy a llegar tarde.', notes: 'Solo hablado/informal.' },
      { en: 'wanna', es: '= want to (informal)', sounds: 'UÁ-na', ipa: 'ˈwɑnə', ex: 'Do you wanna dance?', exEs: '¿Quieres bailar?', notes: 'Solo hablado/informal.' },
      { en: 'gotta', es: '= have to / have got to (informal)', sounds: 'GÁ-ta', ipa: 'ˈɡɑt̬ə', ex: 'I gotta go!', exEs: '¡Me tengo que ir!', notes: 't suave americana.' },
      { en: "it'll", es: '= it will', sounds: 'Í-dl', ipa: 'ˈɪt̬əl', ex: "It'll be OK.", exEs: 'Todo estará bien.', notes: 'Dos sílabas.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Escríbelo solo donde suene natural', d: 'En un chat con amigos, "gonna" está bien. En un correo al trabajo o en un examen, escribe "going to" y "want to".' },
      { t: 'Escucha activa', d: 'Pon un video con subtítulos en inglés: verás "going to" escrito pero oirás "gonna". Es un gran ejercicio de entrenamiento auditivo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"gonna" significa…', options: ['going to', 'got to', 'want to'], answer: 0, explain: 'gonna = going to.' },
    { type: 'mc', q: '"wanna" significa…', options: ['want to', 'went to', 'won\'t'], answer: 0, explain: 'wanna = want to.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'm gonna the beach.", "I'm going to the beach."], answer: 1, explain: 'gonna solo + verbo.' },
    { type: 'mc', q: 'En un correo formal escribes…', options: ['We are going to send the report.', "We're gonna send the report."], answer: 0, explain: 'Registro formal.' },
    { type: 'fill', q: 'Forma completa: "I gotta go." → I have ___ go.', answers: ['to', 'got to'], explain: 'have to / have got to.' },
    { type: 'listen', say: "It'll be fine.", options: ["It'll be fine.", 'It is fine.', 'It was fine.'], answer: 0, explain: "It'll." }
  ],
  test: [
    { type: 'mc', q: '"Do you wanna come?" = ', options: ['Do you want to come?', 'Do you want a come?'], answer: 0, explain: 'want to.' },
    { type: 'mc', q: '"I\'m gonna call her" = ', options: ["I'm going to call her.", 'I called her.'], answer: 0, explain: 'going to.' },
    { type: 'mc', q: '"I gotta go" significa…', options: ['Me tengo que ir.', 'Me fui.'], answer: 0, explain: 'have (got) to.' },
    { type: 'mc', q: '¿Cuál es incorrecta?', options: ['I wanna a sandwich.', 'I want a sandwich.'], answer: 0, explain: 'wanna no va con sustantivo.' },
    { type: 'mc', q: 'Para un examen escrito:', options: ['want to', 'wanna'], answer: 0, explain: 'Forma completa.' },
    { type: 'fill', q: '"It\'ll" = it ___.', answers: ['will'], explain: 'it will.' },
    { type: 'fill', q: 'Forma completa: "We\'re gonna win!" → We\'re ___ to win!', answers: ['going'], explain: 'going to.' },
    { type: 'fix', q: 'Escríbelo formal: "I wanna ask a question."', answers: ['I want to ask a question', 'I would like to ask a question', "I'd like to ask a question"], explain: 'want to.' },
    { type: 'listen', say: "I'll call you.", options: ["I'll call you.", 'I call you.'], answer: 0, explain: "I'll." },
    { type: 'translate', dir: 'en-es', q: "I'm gonna be late.", answers: ['Voy a llegar tarde', 'Llegaré tarde'], explain: 'gonna = going to.' }
  ],
  summary: { rules: ["'ll = will; gonna = going to + verbo; wanna = want to; gotta = have (got) to."], avoid: ['gonna + lugar.', 'wanna + sustantivo.', 'Formas reducidas en textos formales.'], remember: 'Entiéndelas siempre; escríbelas solo en chats informales.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Equivalencias de gonna/wanna/gotta de uso general; las transcripciones de estas formas informales (/ˈɡɑnə/, /ˈwɑnə/, /ˈɡɑt̬ə/) son aproximaciones del habla americana y no se contrastaron con una entrada concreta en esta sesión. La voz sintética del navegador puede no reproducir las reducciones.'
};
