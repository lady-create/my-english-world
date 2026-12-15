export default {
  id: 'A0-073',
  objective: 'Usar How (cómo), How much (cuánto, incontable/precio) y How many (cuántos, contable) en preguntas básicas.',
  learn: ['How are you? / How is…?', 'How much + incontable / precio.', 'How many + plural contable.', 'How old / How far / How long (primer contacto).'],
  realLife: 'Para comprar, cocinar, preguntar distancias o interesarte por alguien: "How much is it?", "How many people?", "How are you?".',
  prereq: ['A0-072 Where and When'],
  sections: [
    { type: 'grammar', title: '1. How', html: `
<ul><li><b>How are you?</b> — I'm fine, thanks.</li>
<li><b>How is</b> the food? — It's delicious. (¿Qué tal…?)</li>
<li><b>How</b> + adjetivo: <b>How old</b> are you? <b>How far</b> is it? (¿qué tan lejos?) <b>How tall</b> are you?</li></ul>` },
    { type: 'grammar', title: '2. How much / How many', html: `
<table class="t"><tr><th>How much (cuánto/a)</th><th>How many (cuántos/as)</th></tr>
<tr><td>+ incontable: How much <b>water</b>? How much <b>time</b>? How much <b>money</b>?</td><td>+ plural: How many <b>people</b>? How many <b>bedrooms</b>? How many <b>brothers</b>?</td></tr>
<tr><td>Precio: <b>How much is</b> it? / <b>How much are</b> they?</td><td>Con "there": How many students are there?</td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'how', es: 'cómo', sounds: 'jáu', ipa: 'haʊ', ex: 'How are you?', exEs: '¿Cómo estás?', notes: '' },
      { en: 'how much', es: 'cuánto/a', sounds: 'jau MACH', ipa: 'ˌhaʊ ˈmʌtʃ', ex: 'How much water?', exEs: '¿Cuánta agua?', notes: 'Incontable o precio.' },
      { en: 'how many', es: 'cuántos/as', sounds: 'jau MÉ-ni', ipa: 'ˌhaʊ ˈmɛni', ex: 'How many people?', exEs: '¿Cuántas personas?', notes: 'Plural contable.' },
      { en: 'fine', es: 'bien', sounds: 'fáin', ipa: 'faɪn', ex: "I'm fine, thanks.", exEs: 'Estoy bien, gracias.', notes: '' },
      { en: 'far', es: 'lejos', sounds: 'far', ipa: 'fɑr', ex: 'How far is it?', exEs: '¿Qué tan lejos está?', notes: '' },
      { en: 'time', es: 'tiempo; hora', sounds: 'táim', ipa: 'taɪm', ex: 'How much time do we have?', exEs: '¿Cuánto tiempo tenemos?', notes: 'Incontable en este sentido.' },
      { en: 'money', es: 'dinero', sounds: 'MÁ-ni', ipa: 'ˈmʌni', ex: 'How much money is it?', exEs: '¿Cuánto dinero es?', notes: '' },
      { en: 'people', es: 'personas', sounds: 'PÍ-pol', ipa: 'ˈpipəl', ex: 'How many people are there?', exEs: '¿Cuántas personas hay?', notes: 'Plural.' }
    ] },
    { type: 'pron', title: '4. Ritmo', html: `<p>Acentúa <b>much</b> o <b>many</b> y el sustantivo: <i>how MUCH WAter? how MAny PEOple?</i></p>`,
      items: [{ en: 'How much is it?', ipa: 'ˌhaʊ ˈmʌtʃ ɪz ɪt' }, { en: 'How many people?', ipa: 'ˌhaʊ ˈmɛni ˈpipəl' }, { en: 'How far is it?', ipa: 'ˌhaʊ ˈfɑr ɪz ɪt' }] },
    { type: 'secrets', items: [
      { t: 'How do you do?', d: 'Es un saludo muy formal y antiguo (= mucho gusto) y se responde con la misma frase. Hoy es raro; no lo confundas con How are you?' },
      { t: 'How come?', d: 'Informal: "How come?" = ¿Cómo así? / ¿Por qué?' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en el restaurante', lines: [
      { who: 'Server', en: 'Hi! How many people?', es: '¡Hola! ¿Cuántas personas?' },
      { who: 'Jordan', en: 'Three, please.', es: 'Tres, por favor.' },
      { who: 'Jordan', en: 'How much is the menu of the day?', es: '¿Cuánto cuesta el menú del día?' },
      { who: 'Server', en: "It's fifteen dollars. How is everything?", es: 'Cuesta quince dólares. ¿Qué tal todo?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'How ___ brothers do you have?', options: ['much', 'many'], answer: 1, explain: 'brothers (plural) → many.' },
    { type: 'mc', q: 'How ___ water is there?', options: ['much', 'many'], answer: 0, explain: 'water (incontable) → much.' },
    { type: 'mc', q: '"¿Qué tal la comida?" →', options: ['How is the food?', 'What is the food?', 'How much food?'], answer: 0, explain: 'How is…?' },
    { type: 'match', pairs: [['How much', 'cuánto'], ['How many', 'cuántos'], ['How far', 'qué tan lejos'], ['How old', 'qué edad']], explain: 'How + palabra.' },
    { type: 'listen', say: 'How many people?', options: ['How many people?', 'How much people?', 'How many pupils?'], answer: 0, explain: 'many people.' },
    { type: 'fill', q: 'How ___ is it? — It\'s $10. (precio)', answers: ['much'], explain: 'How much.' },
    { type: 'speak', say: 'How much is it? How many bedrooms are there?', es: '¿Cuánto cuesta? ¿Cuántos dormitorios hay?' }
  ],
  test: [
    { type: 'mc', q: 'How ___ time do we have?', options: ['much', 'many'], answer: 0, explain: 'time incontable.' },
    { type: 'mc', q: 'How ___ students are there?', options: ['much', 'many'], answer: 1, explain: 'students plural.' },
    { type: 'mc', q: 'How ___ are these shoes? — $50.', options: ['much', 'many'], answer: 0, explain: 'Precio → much.' },
    { type: 'mc', q: '"How are you?" —', options: ["I'm fine, thanks.", "I'm 25.", "I'm from Peru."], answer: 0, explain: 'Estado.' },
    { type: 'mc', q: '"How do you do?" es…', options: ['un saludo muy formal', '¿qué haces?', '¿cómo lo haces?'], answer: 0, explain: 'Saludo formal.' },
    { type: 'listen', say: 'How far is it?', options: ['How far is it?', 'How fair is it?', 'How fast is it?'], answer: 0, explain: 'far.' },
    { type: 'listen', say: 'How much money?', options: ['How much money?', 'How many money?', 'How much Monday?'], answer: 0, explain: 'money incontable.' },
    { type: 'fill', q: 'How ___ people are in your family?', answers: ['many'], explain: 'many.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuánto cuesta?', answers: ['How much is it?', 'How much does it cost?', 'How much is it', 'How much is this?'], explain: 'How much is it?' },
    { type: 'translate', dir: 'es-en', q: '¿Cuántas personas hay?', answers: ['How many people are there?', 'How many people are there'], explain: 'How many people are there?' }
  ],
  summary: { rules: ['How = cómo / qué tal.', 'How much + incontable o precio.', 'How many + plural.'], avoid: ['"How much people".', '"How many money".'], remember: '¿Se puede contar? many. ¿No? much.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
