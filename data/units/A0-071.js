export default {
  id: 'A0-071',
  objective: 'Hacer preguntas con What (qué, cuál) y Who (quién) usando TO BE: What\'s this? Who is she?',
  learn: ['Estructura: Wh- + to be + sujeto.', 'What para cosas e información: What\'s your name?', 'Who para personas: Who\'s that?', 'What vs "cuál": What\'s your phone number?', 'Contracciones What\'s / Who\'s.'],
  realLife: 'Con What y Who ya puedes pedir casi cualquier dato básico: nombres, objetos, profesiones, direcciones de correo.',
  prereq: ['A0-069 Introducing Your Family'],
  sections: [
    { type: 'grammar', title: '1. Estructura con to be', html: `
<table class="t"><tr><th>Palabra Wh-</th><th>to be</th><th>sujeto</th><th>Ejemplo</th></tr>
<tr><td>What</td><td>is</td><td>this?</td><td>What's this? — It's a pen.</td></tr>
<tr><td>What</td><td>is</td><td>your name?</td><td>What's your name? — Ana.</td></tr>
<tr><td>Who</td><td>is</td><td>she?</td><td>Who's she? — She's my boss.</td></tr>
<tr><td>Who</td><td>are</td><td>they?</td><td>Who are they? — My cousins.</td></tr></table>
<p>La pregunta Wh- mantiene la inversión de A0-028: <b>to be antes del sujeto</b>.</p>` },
    { type: 'grammar', title: '2. What = qué y muchas veces "cuál"', html: `
<p>Para pedir un dato abierto, el inglés usa <b>What</b> donde el español dice "cuál":</p>
<ul><li>¿Cuál es tu nombre? → <b>What</b>'s your name?</li>
<li>¿Cuál es tu número? → <b>What</b>'s your number?</li>
<li>¿Cuál es la capital de Perú? → <b>What</b>'s the capital of Peru?</li></ul>
<p>"Which" (cuál, entre opciones concretas) lo verás en A0-074.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'what', es: 'qué; cuál', sounds: 'uat', ipa: 'wʌt', ex: "What's this?", exEs: '¿Qué es esto?', notes: 'Variante /wɑt/. Británico /wɒt/.' },
      { en: 'who', es: 'quién, quiénes', sounds: 'juu', ipa: 'hu', ex: "Who's that?", exEs: '¿Quién es ese/esa?', notes: 'La w no suena.' },
      { en: "what's", es: 'qué es / cuál es', sounds: 'uats', ipa: 'wʌts', ex: "What's your email?", exEs: '¿Cuál es tu correo?', notes: '= what is.' },
      { en: "who's", es: 'quién es', sounds: 'juuz', ipa: 'huz', ex: "Who's your teacher?", exEs: '¿Quién es tu profesor?', notes: 'Suena igual que whose.' },
      { en: 'boss', es: 'jefe/a', sounds: 'bos', ipa: 'bɔs', ex: "She's my boss.", exEs: 'Es mi jefa.', notes: '' },
      { en: 'address', es: 'dirección', sounds: 'Æ-dres / a-DRÉS', ipa: 'ˈædrɛs', ex: "What's your address?", exEs: '¿Cuál es tu dirección?', notes: 'En EE. UU. el sustantivo suele acentuarse al principio; también se oye /əˈdrɛs/.' },
      { en: 'favorite', es: 'favorito/a', sounds: 'FÉI-vrit', ipa: 'ˈfeɪvərɪt', ex: "What's your favorite color?", exEs: '¿Cuál es tu color favorito?', notes: 'Reino Unido: favourite.' }
    ] },
    { type: 'pron', title: '4. What y Who', html: `<p><b>what</b> empieza con /w/; <b>who</b> con /h/ (la w no suena). Las preguntas Wh- bajan al final ↘.</p>`,
      items: [{ en: "What's your name?", ipa: 'ˌwʌts jər ˈneɪm' }, { en: "Who's that?", ipa: 'ˌhuz ˈðæt' }, { en: 'Who are they?', ipa: 'ˌhu ɑr ˈðeɪ' }] },
    { type: 'secrets', items: [
      { t: 'What?', d: 'Solo "What?" para pedir que repitan puede sonar brusco. Mejor: Sorry? / Excuse me? / Pardon?' },
      { t: 'What about…?', d: '"What about you?" = ¿Y tú? Muy útil para devolver una pregunta.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: primer día de trabajo', lines: [
      { who: 'Jordan', en: "Who's that woman?", es: '¿Quién es esa mujer?' },
      { who: 'Leo', en: "She's Ms. Park. She's our boss.", es: 'Es la Sra. Park. Es nuestra jefa.' },
      { who: 'Jordan', en: "And what's that room?", es: '¿Y qué es esa sala?' },
      { who: 'Leo', en: "It's the meeting room.", es: 'Es la sala de reuniones.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Cuál es tu nombre?" →', options: ["Which's your name?", "What's your name?", "Who's your name?"], answer: 1, explain: 'What.' },
    { type: 'mc', q: '___ is he? — He\'s my cousin.', options: ['What', 'Who'], answer: 1, explain: 'Persona → Who.' },
    { type: 'mc', q: '___ are those? — They\'re keys.', options: ['What', 'Who'], answer: 0, explain: 'Cosas → What.' },
    { type: 'match', pairs: [["What's this?", '¿Qué es esto?'], ["Who's that?", '¿Quién es?'], ['What about you?', '¿Y tú?'], ["What's your address?", '¿Cuál es tu dirección?']], explain: 'Preguntas.' },
    { type: 'listen', say: "Who's your teacher?", options: ["Who's your teacher?", "What's your teacher?", 'How is your teacher?'], answer: 0, explain: 'Who.' },
    { type: 'order', words: ['your', 'is', 'What', 'color', 'favorite'], answer: 'What is your favorite color', explain: 'What + is + your favorite color?' },
    { type: 'speak', say: "What's your name? Who's your teacher?", es: '¿Cómo te llamas? ¿Quién es tu profesor?' }
  ],
  test: [
    { type: 'mc', q: '"¿Quiénes son ellos?" →', options: ['Who are they?', 'Who is they?', 'What are they?'], answer: 0, explain: 'Who are they?' },
    { type: 'mc', q: '"¿Cuál es la capital de Chile?" →', options: ["What's the capital of Chile?", "Which is capital Chile?", "Who's the capital of Chile?"], answer: 0, explain: 'What.' },
    { type: 'mc', q: '¿Qué letra no suena en "who"?', options: ['w', 'h', 'o'], answer: 0, explain: 'w muda.' },
    { type: 'mc', q: 'Para pedir que repitan, lo más cortés:', options: ['What?', 'Sorry?'], answer: 1, explain: 'Sorry? / Pardon?' },
    { type: 'mc', q: '"What\'s" = ', options: ['what is', 'what does', 'whats (plural)'], answer: 0, explain: 'what is.' },
    { type: 'listen', say: "What's this?", options: ["What's this?", "Who's this?", "What's that?"], answer: 0, explain: "What's this?" },
    { type: 'listen', say: 'What about you?', options: ['What about you?', 'Where about you?', 'What a boot you?'], answer: 0, explain: 'What about you?' },
    { type: 'fill', q: "___'s your favorite singer? (persona)", answers: ['Who'], explain: 'Who.' },
    { type: 'translate', dir: 'es-en', q: '¿Quién es ella?', answers: ['Who is she?', "Who's she?", 'Who is she'], explain: 'Who is she?' },
    { type: 'translate', dir: 'es-en', q: '¿Cuál es tu dirección?', answers: ["What's your address?", 'What is your address?', "What's your address"], explain: 'What.' }
  ],
  summary: { rules: ['Wh- + is/are + sujeto?', 'What: cosas e información (también "cuál").', 'Who: personas.'], avoid: ['"Which is your name?".', '"Who is your name?".'], remember: '¿Cuál es tu…? = What\'s your…?' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras estándar. La variación de acento en address (sustantivo) en EE. UU. está documentada en diccionarios. Transcripciones pendientes de contraste palabra por palabra.'
};
