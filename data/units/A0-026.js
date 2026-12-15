export default {
  id: 'A0-026',
  objective: 'Entender, pronunciar y escribir las contracciones de TO BE (I\'m, you\'re, he\'s, she\'s, it\'s, we\'re, they\'re) y saber cuándo usarlas.',
  learn: ['Cómo se forman las contracciones con apóstrofo.', 'Su pronunciación real.', 'Que en conversación y mensajes son lo normal.', 'Confusiones típicas: it\'s / its, you\'re / your, they\'re / their / there.'],
  realLife: 'En el inglés hablado casi nadie dice "I am happy": dice "I\'m happy". Si no reconoces las contracciones, te costará entender a nativos, series y canciones.',
  prereq: ['A0-025 TO BE: We, You, They are'],
  sections: [
    { type: 'grammar', title: '1. Forma', html: `
<p>Se quita una letra y se pone un <b>apóstrofo</b> (').</p>
<table class="t"><tr><th>Completa</th><th>Contraída</th><th>Suena</th></tr>
<tr><td>I am</td><td><b>I'm</b></td><td>/aɪm/</td></tr>
<tr><td>you are</td><td><b>you're</b></td><td>/jʊr/ o /jər/</td></tr>
<tr><td>he is</td><td><b>he's</b></td><td>/hiz/</td></tr>
<tr><td>she is</td><td><b>she's</b></td><td>/ʃiz/</td></tr>
<tr><td>it is</td><td><b>it's</b></td><td>/ɪts/</td></tr>
<tr><td>we are</td><td><b>we're</b></td><td>/wɪr/</td></tr>
<tr><td>they are</td><td><b>they're</b></td><td>/ðɛr/</td></tr></table>
<p>También con nombres: <i>Tom's here</i> (= Tom is here). Con nombres que terminan en s, z, sh, ch se prefiere la forma completa: <i>James is…</i></p>` },
    { type: 'grammar', title: '2. ¿Cuándo usarlas?', html: `
<ul><li><b>Contracción:</b> conversación, mensajes, correos informales, canciones.</li>
<li><b>Forma completa:</b> textos formales, documentos, y para dar <b>énfasis</b>: <i>"You're not tired." — "I <b>am</b> tired!"</i></li>
<li><b>Nunca al final de frase</b> en la afirmativa: <i>"Are you happy?" — "Yes, I <b>am</b>."</i> (no "Yes, I'm.")</li></ul>` },
    { type: 'grammar', title: '3. Parejas que suenan igual', html: `
<table class="t"><tr><th>Contracción</th><th>Suena igual o parecido</th></tr>
<tr><td><b>it's</b> = it is</td><td><b>its</b> = su (de una cosa/animal): <i>The dog wants its food.</i></td></tr>
<tr><td><b>you're</b> = you are</td><td><b>your</b> = tu / su: <i>your phone</i></td></tr>
<tr><td><b>they're</b> = they are</td><td><b>their</b> = su (de ellos) · <b>there</b> = allí</td></tr></table>
<p>Truco: si puedes decir la forma completa (it is, you are, they are), lleva apóstrofo.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: "I'm", es: 'soy / estoy', sounds: 'áim', ipa: 'aɪm', ex: "I'm from Lima.", exEs: 'Soy de Lima.', notes: 'Una sola sílaba.' },
      { en: "you're", es: 'eres / estás / son', sounds: 'iur / ier', ipa: 'jʊr', ex: "You're right.", exEs: 'Tienes razón.', notes: 'Forma débil: /jər/, igual que your. "Tener razón" = to be right.' },
      { en: "he's", es: 'él es / está', sounds: 'jiis', ipa: 'hiz', ex: "He's my cousin.", exEs: 'Es mi primo.', notes: 'Termina en /z/.' },
      { en: "she's", es: 'ella es / está', sounds: 'shiis', ipa: 'ʃiz', ex: "She's busy.", exEs: 'Está ocupada.', notes: '' },
      { en: "it's", es: 'es / está (cosa); hace (clima)', sounds: 'its', ipa: 'ɪts', ex: "It's sunny.", exEs: 'Hace sol.', notes: 'No confundir con its (su).' },
      { en: "we're", es: 'somos / estamos', sounds: 'uír', ipa: 'wɪr', ex: "We're late!", exEs: '¡Llegamos tarde!', notes: 'Británico: /wɪə/.' },
      { en: "they're", es: 'son / están', sounds: 'der (d suave)', ipa: 'ðɛr', ex: "They're at work.", exEs: 'Están en el trabajo.', notes: 'Suena igual que their y there.' },
      { en: 'right', es: 'correcto; (to be right) tener razón', sounds: 'ráit', ipa: 'raɪt', ex: "You're right!", exEs: '¡Tienes razón!', notes: 'Otro "tener" que en inglés es to be.' }
    ] },
    { type: 'pron', title: '5. Escucha las contracciones', html: `<p>Repite cada contracción como una sola sílaba. Fíjate en que <i>he's</i> y <i>she's</i> terminan en /z/, pero <i>it's</i> termina en /ts/ porque la t es sorda.</p>`,
      items: [{ en: "I'm", ipa: 'aɪm' }, { en: "you're", ipa: 'jʊr' }, { en: "he's", ipa: 'hiz' }, { en: "it's", ipa: 'ɪts' }, { en: "we're", ipa: 'wɪr' }, { en: "they're", ipa: 'ðɛr' }] },
    { type: 'secrets', items: [
      { t: 'its no lleva apóstrofo', d: "Incluso muchos nativos se equivocan entre it's e its. Regla: it's siempre se puede leer como it is (o it has, que verás más adelante)." },
      { t: "Ain't", d: "Oirás ain't en canciones y en el habla muy informal, pero no se considera inglés estándar. No lo uses en exámenes." }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: chat', lines: [
      { who: 'Mia', en: "Hey! Where are you? We're at the café.", es: '¡Hola! ¿Dónde estás? Estamos en la cafetería.' },
      { who: 'Jordan', en: "Sorry! I'm on the bus. It's late.", es: '¡Perdón! Estoy en el bus. Está retrasado.' },
      { who: 'Mia', en: "No problem. Leo and Sam are here. They're hungry!", es: 'No hay problema. Leo y Sam están aquí. ¡Tienen hambre!' },
      { who: 'Jordan', en: "You're so patient. Thank you!", es: 'Eres muy paciente. ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Contracción de "she is":', options: ["she's", "shes'", "she'is"], answer: 0, explain: "she's." },
    { type: 'mc', q: 'Contracción de "they are":', options: ['their', "they're", 'there'], answer: 1, explain: "they're." },
    { type: 'mc', q: '"Are you tired?" — "Yes, ___."', options: ["I'm", 'I am', 'I is'], answer: 1, explain: 'Al final no se contrae: Yes, I am.' },
    { type: 'match', pairs: [['I am', "I'm"], ['we are', "we're"], ['it is', "it's"], ['you are', "you're"]], explain: 'Contracciones.' },
    { type: 'listen', say: "They're at work", options: ["They're at work", 'There at work', "They're a work"], answer: 0, explain: "they're = they are." },
    { type: 'fill', q: "___ cold today. (Hace frío; usa contracción)", answers: ["It's", 'It’s'], explain: "It's = it is." },
    { type: 'speak', say: "I'm Jordan. I'm from Peru. It's nice to meet you.", es: 'Soy Jordan. Soy de Perú. Encantada de conocerte.' }
  ],
  test: [
    { type: 'mc', q: 'Contracción de "I am":', options: ["Im'", "I'm", "Iam'"], answer: 1, explain: "I'm." },
    { type: 'mc', q: 'Contracción de "we are":', options: ["we're", 'were', "we'r"], answer: 0, explain: "we're (con apóstrofo; were es otra palabra)." },
    { type: 'mc', q: 'The cat wants ___ food.', options: ["it's", 'its', 'it'], answer: 1, explain: 'its = su (posesivo), sin apóstrofo.' },
    { type: 'mc', q: '___ right! (Tienes razón)', options: ['Your', "You're", 'You'], answer: 1, explain: "You're = you are." },
    { type: 'mc', q: '"Is she busy?" — "Yes, ___."', options: ["she's", 'she is', 'she'], answer: 1, explain: 'Al final no se contrae.' },
    { type: 'listen', say: "He's my cousin", options: ["He's my cousin", 'His my cousin', "She's my cousin"], answer: 0, explain: "he's = he is." },
    { type: 'listen', say: "It's sunny", options: ["It's sunny", "It's funny", 'Its son'], answer: 0, explain: "It's sunny = hace sol." },
    { type: 'fill', q: "Ana and Tom? ___ at home. (están; usa contracción)", answers: ["They're", 'They’re'], explain: "They're." },
    { type: 'translate', dir: 'es-en', q: 'Estamos tarde. (usa contracción)', answers: ["We're late", "We're late.", 'We’re late', 'We’re late.'], explain: "We're late." },
    { type: 'fix', q: "Corrige: \"Its my phone.\"", answers: ["It's my phone", "It's my phone.", 'It’s my phone', 'It’s my phone.'], explain: "It's = it is." }
  ],
  summary: {
    rules: ["I'm, you're, he's, she's, it's, we're, they're.", 'Contracción en lo hablado e informal.', 'Nunca contraer al final: Yes, I am.', "it's = it is; its = su."],
    avoid: ["Confundir it's/its, you're/your, they're/their/there.", "Responder \"Yes, I'm\"."],
    remember: "Si puedes leerlo completo (it is, you are), lleva apóstrofo."
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: "Reglas de contracción estándar (incluida la restricción de no contraer al final de la frase). Transcripciones según la convención americana estándar; pendientes de contraste palabra por palabra."
};
