export default {
  id: 'A1-052',
  objective: 'Usar much (incontables) y many (contables plurales), sobre todo en negativas y preguntas, junto con too much / too many.',
  learn: [
    'many + plural contable; much + incontable.',
    'Que en afirmativas se prefiere a lot of (A1-053).',
    'too much / too many = demasiado(s).',
    'not much / not many como respuestas cortas.'
  ],
  realLife: 'Para decir que no tienes mucho tiempo, que hay demasiada gente o demasiado tráfico, o preguntar cuántas personas vienen.',
  prereq: ['A1-051 Countable and Uncountable Nouns'],
  sections: [
    { type: 'grammar', title: '1. Much y many', html: `
<table class="t"><tr><th></th><th>many (contables plurales)</th><th>much (incontables)</th></tr>
<tr><td>Negativa</td><td>I don't have <b>many</b> friends here.</td><td>I don't have <b>much</b> time.</td></tr>
<tr><td>Pregunta</td><td>Are there <b>many</b> people?</td><td>Is there <b>much</b> traffic?</td></tr>
<tr><td>Afirmativa</td><td>(mejor: a lot of) <i>There are a lot of people.</i></td><td>(mejor: a lot of) <i>There's a lot of traffic.</i></td></tr></table>
<p><b>¿Por qué no "much" en afirmativa?</b> "I have much money" es gramaticalmente posible pero suena formal o extraño en la conversación. En afirmativas, los nativos dicen <i>a lot of</i>. Con <i>too</i>, <i>so</i> y <i>very</i> sí se usa en afirmativa: <i>I have too much work.</i></p>` },
    { type: 'grammar', title: '2. Too much, too many', html: `
<p><b>too</b> = demasiado (más de lo que está bien):</p>
<ul><li><i>There's <b>too much</b> sugar in this coffee.</i> (incontable)</li>
<li><i>There are <b>too many</b> people here.</i> (contable)</li>
<li><i>I eat <b>too much</b>.</i> (sin sustantivo, como adverbio)</li></ul>
<p><b>Respuestas cortas:</b> <i>Do you have any money? — <b>Not much.</b></i> · <i>Are there any good restaurants? — <b>Not many.</b></i></p>
<p><b>Thank you very much / Thanks so much:</b> aquí <i>much</i> modifica a <i>thank</i>, no a un sustantivo.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'many', es: 'muchos, muchas', sounds: 'MÉ-ni', ipa: 'ˈmɛni', ex: "I don't have many friends here.", exEs: 'No tengo muchos amigos aquí.', notes: '"MÉ-ni", no "MÁ-ni".' },
      { en: 'much', es: 'mucho, mucha', sounds: 'mach', ipa: 'mʌtʃ', ex: "I don't have much time.", exEs: 'No tengo mucho tiempo.', notes: 'Con incontables.' },
      { en: 'too much', es: 'demasiado', sounds: 'tu MÁCH', ipa: 'tu ˈmʌtʃ', ex: "There's too much salt.", exEs: 'Tiene demasiada sal.', notes: 'Incontables.' },
      { en: 'too many', es: 'demasiados', sounds: 'tu MÉ-ni', ipa: 'tu ˈmɛni', ex: 'There are too many cars.', exEs: 'Hay demasiados carros.', notes: 'Contables.' },
      { en: 'time', es: 'tiempo', sounds: 'táim', ipa: 'taɪm', ex: "We don't have much time.", exEs: 'No tenemos mucho tiempo.', notes: 'Incontable en este sentido.' },
      { en: 'salt', es: 'sal', sounds: 'solt', ipa: 'sɔlt', ex: "Don't put too much salt.", exEs: 'No le pongas demasiada sal.', notes: 'pepper = pimienta.' },
      { en: 'sugar', es: 'azúcar', sounds: 'SHÚ-guer', ipa: 'ˈʃʊɡər', ex: 'How much sugar do you want?', exEs: '¿Cuánta azúcar quieres?', notes: 'Empieza con /ʃ/: "shú-ger".' },
      { en: 'people', es: 'gente, personas', sounds: 'PÍ-pel', ipa: 'ˈpipəl', ex: 'There are too many people here.', exEs: 'Hay demasiada gente aquí.', notes: 'Plural: people are.' },
      { en: 'Not much.', es: 'No mucho.', sounds: 'not MÁCH', ipa: 'nɑt ˈmʌtʃ', ex: "Do you have any money? — Not much.", exEs: '¿Tienes dinero? —No mucho.', notes: 'También: ¿Qué hay de nuevo? — Not much.' },
      { en: 'work', es: 'trabajo (incontable)', sounds: 'uérk', ipa: 'wɜrk', ex: 'I have too much work this week.', exEs: 'Tengo demasiado trabajo esta semana.', notes: 'Un trabajo/empleo = a job.' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p><i>many</i> /ˈmɛni/ con "e"; <i>much</i> /mʌtʃ/ con una vocal corta y relajada; <i>sugar</i> empieza con /ʃ/.</p>`,
      items: [{ en: "I don't have much time.", ipa: 'aɪ ˈdoʊnt hæv ˈmʌtʃ ˈtaɪm' }, { en: 'There are too many people.', ipa: 'ðɛr ər ˈtu ˈmɛni ˈpipəl' }, { en: 'How much sugar?', ipa: 'haʊ ˈmʌtʃ ˈʃʊɡər' }, { en: 'Thank you very much.', ipa: 'ˈθæŋk ju ˈvɛri ˈmʌtʃ' }] },
    { type: 'secrets', items: [
      { t: 'People es plural', d: '"Hay mucha gente" → There are a lot of people (are, no is). people ya es plural, sin -s.' },
      { t: 'Too ≠ very', d: 'very much = mucho (neutro o positivo). too much = demasiado (problema). "I love you too much" suena a que es un problema; di I love you so much.' },
      { t: 'Job vs. work', d: 'work es incontable (trabajo en general): I have a lot of work. job es contable (empleo): I have two jobs.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la oficina', lines: [
      { who: 'Coworker', en: 'Do you want to have lunch together?', es: '¿Quieres almorzar juntas?' },
      { who: 'You', en: "Sorry, I don't have much time today. I have too much work!", es: 'Perdón, hoy no tengo mucho tiempo. ¡Tengo demasiado trabajo!' },
      { who: 'Coworker', en: 'Are there many emails?', es: '¿Hay muchos correos?' },
      { who: 'You', en: 'Too many! And not much help.', es: '¡Demasiados! Y no mucha ayuda.' },
      { who: 'Coworker', en: "I can bring you a sandwich. How much sugar in your coffee?", es: 'Te puedo traer un sándwich. ¿Cuánta azúcar en tu café?' },
      { who: 'You', en: 'Just one. Thank you very much!', es: 'Solo una. ¡Muchas gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I don't have ___ time.", options: ['many', 'much'], answer: 1, explain: 'time incontable → much.' },
    { type: 'mc', q: 'Are there ___ people at the party?', options: ['many', 'much'], answer: 0, explain: 'people contable → many.' },
    { type: 'mc', q: "There's too ___ salt in the soup.", options: ['many', 'much'], answer: 1, explain: 'salt incontable.' },
    { type: 'mc', q: 'There are too ___ cars.', options: ['many', 'much'], answer: 0, explain: 'cars contable.' },
    { type: 'fill', q: "We don't have ___ friends here.", answers: ['many'], explain: 'friends → many.' },
    { type: 'fill', q: 'I have too ___ work this week.', answers: ['much'], explain: 'work incontable.' },
    { type: 'match', pairs: [['many', 'muchos (contables)'], ['much', 'mucho (incontable)'], ['too many', 'demasiados (contables)'], ['too much', 'demasiado (incontable)']], explain: 'many/too many con contables; much/too much con incontables.' },
    { type: 'fix', q: 'Corrige: "There are too much people here."', answers: ['There are too many people here', 'There are too many people here.'], explain: 'people → many.' },
    { type: 'translate', dir: 'es-en', q: 'No tengo mucho tiempo.', answers: ["I don't have much time", 'I do not have much time', "I haven't got much time"], explain: 'much time.' },
    { type: 'speak', say: "I don't have much time. There are too many emails!", es: 'No tengo mucho tiempo. ¡Hay demasiados correos!' }
  ],
  test: [
    { type: 'mc', q: 'Is there ___ traffic today?', options: ['many', 'much'], answer: 1, explain: 'traffic incontable.' },
    { type: 'mc', q: 'How ___ people are there?', options: ['much', 'many'], answer: 1, explain: 'people → many.' },
    { type: 'mc', q: '¿Cuál suena más natural en conversación?', options: ['I have much money.', 'I have a lot of money.'], answer: 1, explain: 'Afirmativa → a lot of.' },
    { type: 'mc', q: '"too much" significa…', options: ['muy', 'demasiado', 'también mucho'], answer: 1, explain: 'too = demasiado.' },
    { type: 'mc', q: 'Do you have any money? — ___', options: ['Not much.', 'Not many.', 'No much.'], answer: 0, explain: 'money incontable.' },
    { type: 'fill', q: "There aren't ___ restaurants here.", answers: ['many'], explain: 'restaurants → many.' },
    { type: 'fill', q: 'Thank you very ___!', answers: ['much'], explain: 'Thank you very much.' },
    { type: 'fix', q: 'Corrige: "I don\'t have many money."', answers: ["I don't have much money", 'I do not have much money'], explain: 'money → much.' },
    { type: 'fix', q: 'Corrige: "There is a lot of people."', answers: ['There are a lot of people', 'There are a lot of people.'], explain: 'people → are.' },
    { type: 'translate', dir: 'es-en', q: 'Hay demasiados carros.', answers: ['There are too many cars'], explain: 'too many cars.' }
  ],
  summary: {
    rules: ['many + contables plurales; much + incontables.', 'En negativas y preguntas: much / many.', 'En afirmativas: a lot of (mejor que much).', 'too much / too many = demasiado/s.'],
    avoid: ['"many money", "much people".', '"There is a lot of people".', '"I love you too much" (si no es un problema).'],
    remember: '¿Se cuenta? many. ¿No se cuenta? much.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Much, many, a lot of', url: 'https://dictionary.cambridge.org/grammar/british-grammar/much-many-a-lot-of-lots-of-quantifiers' },
    { name: 'British Council LearnEnglish — Quantifiers', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/quantifiers-few-little-lot-lots-much-many' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
