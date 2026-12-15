export default {
  id: 'A2-023',
  objective: 'Usar be going to + verbo para hablar de planes e intenciones decididos antes del momento de hablar, en afirmativa, negativa y preguntas.',
  learn: ['am/is/are + going to + verbo base.', 'Negativa: I\'m not going to…', 'Preguntas: Are you going to…? What are you going to do?', 'going to go → se puede decir "going to go" o solo "going to" + lugar.'],
  realLife: 'Para contar tus planes de fin de semana, de vacaciones o de año nuevo: "I\'m going to study English every day."',
  prereq: ['A2-022 Will: Decisions, Offers, Promises'],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<p><b>am / is / are + going to + verbo base</b></p>
<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I<b>'m going to</b> visit my aunt.</td><td>I<b>'m not going to</b> buy it.</td><td><b>Are</b> you <b>going to</b> come?</td></tr>
<tr><td>She<b>'s going to</b> start a course.</td><td>She <b>isn't going to</b> work.</td><td>What <b>is</b> he <b>going to</b> do?</td></tr>
<tr><td>We<b>'re going to</b> move.</td><td>They <b>aren't going to</b> sell it.</td><td>Where <b>are</b> they <b>going to</b> stay?</td></tr></table>
<p>Respuestas cortas: Yes, I am. / No, she isn't.</p>` },
    { type: 'grammar', title: '2. ¿Cuándo se usa?', html: `
<p>Para <b>planes e intenciones decididos antes</b> de hablar:</p>
<ul><li>I<b>'m going to</b> phone Mum after dinner. (Ya lo había decidido.)</li>
<li>Compara: Oh, I forgot to phone Mum! I<b>'ll</b> do it after dinner. (Lo decido ahora → will.)</li></ul>
<p>Con <b>go</b> se puede decir <i>I'm going to go to the beach</i> o, más corto, <i>I'm going to the beach</i> (presente continuo).</p>` },
    { type: 'vocab', title: '3. Planes e intenciones', items: [
      { en: 'be going to', es: 'ir a + infinitivo', sounds: 'bi GÓU-ing tu', ipa: 'bi ˈɡoʊɪŋ tə', ex: "I'm going to learn to drive.", exEs: 'Voy a aprender a manejar.', notes: 'En habla rápida: gonna (A2-029).' },
      { en: 'next year', es: 'el próximo año', sounds: 'nekst YIR', ipa: 'ˌnɛkst ˈjɪr', ex: "We're going to travel next year.", exEs: 'Vamos a viajar el próximo año.', notes: 'Sin the.' },
      { en: 'save money', es: 'ahorrar dinero', sounds: 'seiv MÁ-ni', ipa: 'ˌseɪv ˈmʌni', ex: "I'm going to save money.", exEs: 'Voy a ahorrar dinero.', notes: '' },
      { en: 'get a new job', es: 'conseguir un nuevo trabajo', sounds: 'get a nu YAB', ipa: 'ˌɡɛt ə ˌnu ˈdʒɑb', ex: "She's going to get a new job.", exEs: 'Va a conseguir un nuevo trabajo.', notes: '' },
      { en: 'New Year\'s resolution', es: 'propósito de año nuevo', sounds: 'nu yirz re-zo-LU-shen', ipa: 'ˌnu ˌjɪrz ˌrɛzəˈluʃən', ex: "My New Year's resolution is to exercise more.", exEs: 'Mi propósito de año nuevo es hacer más ejercicio.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"Voy a" = going to (casi siempre)', d: 'La estructura española ir a + infinitivo es casi idéntica a be going to + verbo. ¡No olvides el verbo to be!: "I going to…" ✗ → "I\'m going to…" ✓' },
      { t: 'Planes con fecha y otras personas', d: 'Si el plan ya está organizado con alguien y tiene hora o lugar (una cita, una reunión), lo más natural es el presente continuo (A2-025).' }
    ] },
    { type: 'dialogue', title: '4. Planes para el verano', lines: [
      { who: 'Sam', en: 'What are you going to do this summer?', es: '¿Qué vas a hacer este verano?' },
      { who: 'Jordan', en: "I'm going to take an English course and save money for a trip.", es: 'Voy a tomar un curso de inglés y ahorrar dinero para un viaje.' },
      { who: 'Sam', en: 'Are you going to travel alone?', es: '¿Vas a viajar sola?' },
      { who: 'Jordan', en: "No, I'm not. My sister is going to come with me.", es: 'No. Mi hermana va a venir conmigo.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'I ___ going to study tonight.', answers: ['am', "'m"], explain: 'I am going to.' },
    { type: 'fill', q: 'She ___ going to buy a car. (negativa)', answers: ["isn't", 'is not'], explain: "isn't going to." },
    { type: 'mc', q: '"Voy a cocinar" →', options: ['I going to cook.', "I'm going to cook.", 'I go to cook.'], answer: 1, explain: 'am + going to.' },
    { type: 'order', words: ['are', 'going', 'What', 'to', 'you', 'do'], answer: 'What are you going to do', explain: 'Wh- + are + S + going to + V.' },
    { type: 'mc', q: 'Plan decidido ayer: "I bought paint. I ___ paint my room."', options: ["'ll", "'m going to"], answer: 1, explain: 'Plan previo.' },
    { type: 'translate', dir: 'es-en', q: 'Vamos a mudarnos el próximo año.', answers: ["We're going to move next year", 'We are going to move next year'], explain: 'going to move.' }
  ],
  test: [
    { type: 'mc', q: 'They ___ going to visit us.', options: ['is', 'are', 'am'], answer: 1, explain: 'they are.' },
    { type: 'mc', q: '"Are you going to come?" — negativa corta:', options: ["No, I'm not.", "No, I won't going."], answer: 0, explain: "No, I'm not." },
    { type: 'mc', q: 'Decisión ahora: "There\'s no bread." — "___ buy some."', options: ["I'll", "I'm going to"], answer: 0, explain: 'Espontánea → will.' },
    { type: 'mc', q: 'Plan previo: "I have the tickets. We ___ see the concert."', options: ["'ll", "'re going to"], answer: 1, explain: 'Plan previo.' },
    { type: 'fill', q: 'He ___ going to start a new job next month.', answers: ['is', "'s"], explain: 'he is.' },
    { type: 'fill', q: 'Where are you going to ___? — In a hotel. (quedarse)', answers: ['stay'], explain: 'stay.' },
    { type: 'fix', q: 'Corrige: "I going to call her."', answers: ["I'm going to call her", 'I am going to call her'], explain: 'Falta am.' },
    { type: 'fix', q: 'Corrige: "She is going to studies medicine."', answers: ['She is going to study medicine', "She's going to study medicine"], explain: 'Forma base.' },
    { type: 'listen', say: "We're going to save money.", options: ["We're going to save money.", 'We were going to save money.'], answer: 0, explain: "We're." },
    { type: 'translate', dir: 'es-en', q: '¿Qué vas a hacer el sábado?', answers: ['What are you going to do on Saturday?', 'What are you going to do on Saturday', 'What are you going to do Saturday?'], explain: 'What are you going to do…?' }
  ],
  summary: { rules: ['am/is/are + going to + verbo base.', 'Planes e intenciones decididos antes.'], avoid: ['I going to…', 'going to + -s / -ing.'], remember: 'Decisión ahora → will; plan previo → going to.' },
  sources: [
    { name: "British Council LearnEnglish — Future forms: 'will', 'be going to' and present continuous", url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'going to para "plans decided before the moment of speaking" y el contraste del ejemplo de la llamada a mamá contrastados con British Council. IPA según la clave de Oxford; pendiente de contraste entrada por entrada.'
};
