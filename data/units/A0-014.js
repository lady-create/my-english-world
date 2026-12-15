export default {
  id: 'A0-014',
  objective: 'Completar una presentación: decir "encantada de conocerte", preguntar cómo está alguien y responder de forma natural.',
  learn: ['Nice to meet you / Nice to meet you too.', 'How are you? y sus respuestas.', 'Presentar a otra persona: This is…', 'La diferencia entre meet y know.'],
  realLife: 'Cada vez que conozcas a alguien (compañeros, clientes, amigos de amigos) usarás estas frases.',
  prereq: ['A0-013 What\'s Your Name?'],
  sections: [
    { type: 'grammar', title: '1. Encantada de conocerte', html: `
<ul><li><b>Nice to meet you.</b> — Encantada de conocerte / Mucho gusto.</li>
<li><b>Nice to meet you too.</b> / <b>You too.</b> — Igualmente.</li>
<li><b>Pleased to meet you.</b> — algo más formal.</li>
<li><b>It's a pleasure.</b> — Es un placer (formal).</li></ul>
<p><b>Nota:</b> en inglés la frase no cambia con el género: "encantado" y "encantada" son igual, <i>Nice to meet you</i>.</p>
<p>Al despedirte de alguien que acabas de conocer: <b>Nice meeting you!</b> o <b>It was nice to meet you.</b></p>` },
    { type: 'grammar', title: '2. ¿Cómo estás?', html: `
<table class="t"><tr><th>Pregunta</th><th>Respuestas</th></tr>
<tr><td>How are you?</td><td>I'm fine, thanks. And you? · Good, thanks. · Very well, thank you. (formal) · Not bad. · I'm OK.</td></tr></table>
<p>Lo normal es responder brevemente y devolver la pregunta: <i>And you?</i> / <i>How about you?</i></p>
<p><b>Error típico:</b> responder "I'm good" se discute a veces como "incorrecto", pero es completamente normal en el inglés actual, sobre todo en EE. UU. "I'm well" también es correcto y algo más formal.</p>` },
    { type: 'grammar', title: '3. Presentar a alguien', html: `
<p>Para presentar a otra persona se usa <b>This is…</b> (no "He is…" ni "She is…" al presentar):</p>
<p><i>Ana, this is Tom. Tom, this is Ana.</i> — Ana, te presento a Tom. Tom, te presento a Ana.</p>
<p><b>meet</b> = conocer a alguien por primera vez. <b>know</b> = conocer a alguien que ya conoces. <i>I want to meet Tom</i> (quiero conocer a Tom) / <i>I know Tom</i> (ya conozco a Tom).</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'nice', es: 'agradable, lindo, amable', sounds: 'náis', ipa: 'naɪs', ex: 'Nice to meet you.', exEs: 'Encantada de conocerte.', notes: 'Muchos significados según el contexto: a nice day (un buen día), a nice person (una persona amable).' },
      { en: 'meet', es: 'conocer (por primera vez); encontrarse', sounds: 'miit', ipa: 'mit', ex: "Let's meet at five.", exEs: 'Encontrémonos a las cinco.', notes: 'meet ≠ know.' },
      { en: 'too', es: 'también; demasiado', sounds: 'tuu', ipa: 'tu', ex: 'Nice to meet you too.', exEs: 'Igualmente.', notes: 'Suena igual que to y two.' },
      { en: 'fine', es: 'bien', sounds: 'fáin', ipa: 'faɪn', ex: "I'm fine, thanks.", exEs: 'Estoy bien, gracias.', notes: 'También significa "multa" (a parking fine).' },
      { en: 'well', es: 'bien (adverbio); bueno… (muletilla)', sounds: 'uel', ipa: 'wɛl', ex: "I'm very well, thank you.", exEs: 'Estoy muy bien, gracias.', notes: '' },
      { en: 'friend', es: 'amigo, amiga', sounds: 'frend', ipa: 'frɛnd', ex: 'This is my friend Ana.', exEs: 'Ella es mi amiga Ana.', notes: 'La i es muda: /frɛnd/, no "friend" con i.' },
      { en: 'this', es: 'este, esta, esto', sounds: 'dis (d suave)', ipa: 'ðɪs', ex: 'This is Tom.', exEs: 'Él es Tom. / Te presento a Tom.', notes: 'Al presentar a alguien se traduce como "él es / ella es / te presento a".' },
      { en: 'pleasure', es: 'placer', sounds: 'PLÉ-yer (y suave sonora)', ipa: 'ˈplɛʒər', ex: "It's a pleasure.", exEs: 'Es un placer.', notes: 'Tiene el sonido /ʒ/ (A0-017).' }
    ] },
    { type: 'pron', title: '5. Une las palabras', html: `<p>En el habla natural, <i>Nice to meet you</i> suena casi como una sola palabra: "nais-te-MII-chu". La /t/ de meet y la /j/ de you a menudo se funden en /tʃ/. No necesitas imitarlo aún, pero te ayudará a reconocerlo.</p>`,
      items: [{ en: 'Nice to meet you.', ipa: 'ˈnaɪs tə ˈmit ju' }, { en: 'How are you?', ipa: 'ˌhaʊ ər ˈju' }, { en: 'This is my friend.', ipa: 'ðɪs ɪz maɪ ˈfrɛnd' }] },
    { type: 'secrets', items: [
      { t: 'too, to, two', d: 'Tres palabras que suenan igual: too (también), to (a, para), two (dos). Solo el contexto y la escritura las distinguen.' },
      { t: 'friend tiene una i muda', d: 'Se escribe f-r-i-e-n-d pero suena /frɛnd/. Un truco para escribirla: "a FRIEND to the END".' },
      { t: 'No contestes con tu vida', d: 'How are you? en un saludo rápido no es una invitación a contar problemas. Responde corto; si es un amigo y quieres hablar, él preguntará más.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en una reunión', lines: [
      { who: 'Ana', en: 'Tom, this is my friend Jordan.', es: 'Tom, te presento a mi amiga Jordan.' },
      { who: 'Tom', en: 'Hi, Jordan! Nice to meet you.', es: '¡Hola, Jordan! Encantado de conocerte.' },
      { who: 'You', en: 'Nice to meet you too. How are you?', es: 'Igualmente. ¿Cómo estás?' },
      { who: 'Tom', en: "I'm fine, thanks. And you?", es: 'Bien, gracias. ¿Y tú?' },
      { who: 'You', en: 'Very well, thank you.', es: 'Muy bien, gracias.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Alguien dice "Nice to meet you." Respondes…', options: ['Nice to meet you too.', 'Me too meet.', 'Yes, I am.'], answer: 0, explain: 'Nice to meet you too / You too.' },
    { type: 'mc', q: 'Para presentar a tu amiga Ana dices…', options: ['She is Ana, my friend.', 'This is my friend Ana.', 'Here Ana friend.'], answer: 1, explain: 'This is… al presentar.' },
    { type: 'mc', q: '"I know Tom" significa…', options: ['Conozco a Tom (ya lo conozco)', 'Conozco a Tom hoy por primera vez'], answer: 0, explain: 'know = conocer ya; meet = conocer por primera vez.' },
    { type: 'order', words: ['you', 'to', 'nice', 'meet'], answer: 'nice to meet you', explain: 'Nice to meet you.' },
    { type: 'listen', say: "I'm fine, thanks. And you?", options: ["I'm fine, thanks. And you?", "I'm five. And you?", "I'm from Lima."], answer: 0, explain: 'Bien, gracias. ¿Y tú?' },
    { type: 'translate', dir: 'es-en', q: 'Encantada de conocerte.', answers: ['Nice to meet you', 'Nice to meet you.', 'Pleased to meet you', 'Pleased to meet you.'], explain: 'No cambia con el género.' },
    { type: 'speak', say: 'Nice to meet you. How are you?', es: 'Encantada de conocerte. ¿Cómo estás?' }
  ],
  test: [
    { type: 'mc', q: '"Igualmente" al responder a "Nice to meet you" es…', options: ['You too.', 'Equally.', 'Same you.'], answer: 0, explain: 'You too / Nice to meet you too.' },
    { type: 'mc', q: 'Al despedirte de alguien que acabas de conocer:', options: ['Nice meeting you!', 'Nice to know you before!', 'Good meet!'], answer: 0, explain: 'Nice meeting you!' },
    { type: 'mc', q: 'Respuesta formal a "How are you?"', options: ['Very well, thank you.', "What's up?", 'Yeah.'], answer: 0, explain: 'Very well, thank you.' },
    { type: 'mc', q: '"fine" en "a parking fine" significa…', options: ['bien', 'multa', 'fino'], answer: 1, explain: 'Sustantivo: multa.' },
    { type: 'mc', q: '¿Qué letra es muda en "friend"?', options: ['r', 'i', 'd'], answer: 1, explain: '/frɛnd/.' },
    { type: 'listen', say: 'This is my friend.', options: ['This is my friend.', 'This is my phone.', 'This is my front.'], answer: 0, explain: 'Esta es mi amiga / Este es mi amigo.' },
    { type: 'fill', q: 'Nice to ___ you. (conocer por primera vez)', answers: ['meet'], explain: 'meet.' },
    { type: 'translate', dir: 'en-es', q: 'Tom, this is Ana.', answers: ['Tom, te presento a Ana', 'Tom, ella es Ana', 'Tom, esta es Ana', 'Tom, te presento a Ana.', 'Tom, ella es Ana.'], explain: 'This is… al presentar = te presento a / ella es.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy bien, gracias. ¿Y tú?', answers: ["I'm fine, thanks. And you?", "I'm fine, thank you. And you?", "I'm fine thanks and you", "I'm good, thanks. And you?", "I'm well, thanks. And you?", 'I am fine, thanks. And you?'], explain: 'Respuesta breve y se devuelve la pregunta.' },
    { type: 'order', words: ['are', 'how', 'you'], answer: 'how are you', explain: 'How are you?' }
  ],
  summary: {
    rules: ['Nice to meet you → Nice to meet you too / You too.', 'How are you? → I\'m fine/good/well, thanks. And you?', 'This is… para presentar.', 'meet = conocer por primera vez; know = conocer ya.'],
    avoid: ['"She is Ana" al presentar (mejor This is Ana).', 'Pronunciar la i de friend.'],
    remember: 'Responde breve y devuelve la pregunta: And you?'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Fórmulas de cortesía estándar; transcripciones según la convención americana estándar, pendientes de contraste individual.'
};
