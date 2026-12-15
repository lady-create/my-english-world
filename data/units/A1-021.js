export default {
  id: 'A1-021',
  objective: 'Formar el Present Continuous en afirmativa (I am working, she is reading) y usarlo para acciones que ocurren ahora o en este periodo.',
  learn: [
    'La forma: am / is / are + verbo en -ing.',
    'Sus dos usos principales: ahora mismo y "estos días" (situaciones temporales).',
    'Las contracciones: I\'m, you\'re, she\'s, we\'re, they\'re.',
    'Expresiones de tiempo típicas: now, right now, at the moment, today, this week.'
  ],
  realLife: 'Para contar qué estás haciendo en un mensaje, una llamada o una videollamada, y para hablar de proyectos actuales: "Estoy estudiando inglés", "Estoy trabajando en casa esta semana".',
  prereq: ['A0 TO BE', 'A1-016 Like, Love, Hate + -ing'],
  sections: [
    { type: 'grammar', title: '1. La forma: TO BE + -ing', html: `
<p>Es muy parecido al español "estar + -ando/-iendo": <i>estoy trabajando</i> = <i>I am working</i>.</p>
<table class="t"><tr><th>Sujeto</th><th>TO BE</th><th>Verbo + -ing</th><th>Contracción</th></tr>
<tr><td>I</td><td>am</td><td>working</td><td>I'm working</td></tr>
<tr><td>You / We / They</td><td>are</td><td>working</td><td>you're / we're / they're working</td></tr>
<tr><td>He / She / It</td><td>is</td><td>working</td><td>he's / she's / it's working</td></tr></table>
<p><b>Dos partes obligatorias.</b> Sin TO BE la frase está incompleta: ✗ <i>I working.</i> Y sin -ing también: ✗ <i>I am work.</i></p>
<p>Al hablar se usan casi siempre las contracciones: <i>I'm cooking</i>, <i>She's sleeping</i>.</p>` },
    { type: 'text', title: '2. ¿Cuándo se usa?', html: `
<ol><li><b>Ahora mismo</b>, en el momento de hablar: <i>I'm cooking dinner right now.</i> (Estoy cocinando la cena ahora mismo.) <i>Look! It's raining.</i> (¡Mira! Está lloviendo.)</li>
<li><b>Situaciones temporales</b>, "estos días", aunque no sea en este segundo exacto: <i>I'm reading a great book this month.</i> (Este mes estoy leyendo un libro genial.) <i>She's working from home this week.</i></li></ol>
<p><b>Expresiones típicas:</b> <i>now, right now, at the moment, today, this week, this month, these days, Look!, Listen!</i></p>
<p><b>Diferencia con el español:</b> en español a veces usamos el presente simple para algo de ahora ("¿Qué haces?" = ¿qué estás haciendo?). En inglés, para lo que pasa ahora, se usa casi siempre el Present Continuous: <i>What are you doing?</i> Lo profundizarás en A1-024.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'right now', es: 'ahora mismo', sounds: 'ráit NÁU', ipa: 'ˈraɪt ˈnaʊ', ex: "I'm cooking right now.", exEs: 'Estoy cocinando ahora mismo.', notes: 'Más enfático que now.' },
      { en: 'at the moment', es: 'en este momento', sounds: 'at de MÓUment', ipa: 'ət ðə ˈmoʊmənt', ex: "She's busy at the moment.", exEs: 'Ella está ocupada en este momento.', notes: 'Algo más formal que right now.' },
      { en: 'these days', es: 'estos días, últimamente', sounds: 'díz DÉIZ', ipa: 'ˈðiz ˈdeɪz', ex: "I'm studying a lot these days.", exEs: 'Estoy estudiando mucho estos días.', notes: 'Para situaciones temporales.' },
      { en: 'rain', es: 'llover; lluvia', sounds: 'réin', ipa: 'reɪn', ex: "Look! It's raining.", exEs: '¡Mira! Está lloviendo.', notes: 'Siempre con it como sujeto: it\'s raining.' },
      { en: 'sleep', es: 'dormir', sounds: 'slíp', ipa: 'slip', ex: 'Shh! The baby is sleeping.', exEs: '¡Shh! El bebé está durmiendo.', notes: 'Vocal larga /i/.' },
      { en: 'wait', es: 'esperar', sounds: 'uéit', ipa: 'weɪt', ex: "I'm waiting for the bus.", exEs: 'Estoy esperando el bus.', notes: 'wait FOR + algo/alguien.' },
      { en: 'look for', es: 'buscar', sounds: 'luk for', ipa: 'ˈlʊk fər', ex: "I'm looking for my keys.", exEs: 'Estoy buscando mis llaves.', notes: 'look for = buscar; find = encontrar.' },
      { en: 'talk', es: 'hablar, conversar', sounds: 'tók', ipa: 'tɔk', ex: "They're talking on the phone.", exEs: 'Están hablando por teléfono.', notes: 'La l es muda. talk TO someone.' },
      { en: 'have a good time', es: 'pasarla bien', sounds: 'jav a gud TÁIM', ipa: 'hæv ə ɡʊd ˈtaɪm', ex: "We're having a great time!", exEs: '¡La estamos pasando genial!', notes: 'have en el sentido de "experimentar" sí admite -ing.' },
      { en: 'learn', es: 'aprender', sounds: 'lérn', ipa: 'lɜrn', ex: "I'm learning English this year.", exEs: 'Este año estoy aprendiendo inglés.', notes: '/ɜr/ como en work.' }
    ] },
    { type: 'pron', title: '4. Contracciones naturales', html: `<p>Las contracciones se pronuncian como una sola sílaba con el sujeto. Repite: <i>I'm</i> /aɪm/, <i>she's</i> /ʃiz/, <i>they're</i> /ðɛr/ (suena igual que <i>there</i>).</p>`,
      items: [{ en: "I'm working.", ipa: 'aɪm ˈwɜrkɪŋ' }, { en: "She's sleeping.", ipa: 'ʃiz ˈslipɪŋ' }, { en: "They're talking.", ipa: 'ðɛr ˈtɔkɪŋ' }, { en: "It's raining.", ipa: 'ɪts ˈreɪnɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'Dos piezas, siempre', d: 'Piensa en el Present Continuous como un tren de dos vagones: be + -ing. Si falta uno, el tren no avanza.' },
      { t: 'They\'re, their, there', d: 'Suenan igual: they\'re (ellos están), their (su, de ellos), there (allí). Al escribir, revisa cuál necesitas.' },
      { t: 'Mensajes reales', d: 'En chats verás "omw" (on my way, voy en camino) o "I\'m driving, call u later". El Present Continuous está en todas partes en los mensajes.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: mensajes de voz', lines: [
      { who: 'Mom', en: 'Hi, honey! Are you at home?', es: '¡Hola, cariño! ¿Estás en casa?' },
      { who: 'You', en: "No, I'm waiting for the bus. It's raining a lot!", es: 'No, estoy esperando el bus. ¡Está lloviendo mucho!' },
      { who: 'Mom', en: "Oh no! Your dad and I are watching a movie. Your sister's sleeping.", es: '¡Ay, no! Tu papá y yo estamos viendo una película. Tu hermana está durmiendo.' },
      { who: 'You', en: "OK. I'm also looking for a new apartment these days.", es: 'Bien. Además estos días estoy buscando un departamento nuevo.' },
      { who: 'Mom', en: 'Good luck! Call me later.', es: '¡Suerte! Llámame después.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ dinner right now.', options: ['cooking', 'am cooking', 'am cook'], answer: 1, explain: 'am + cooking.' },
    { type: 'mc', q: 'She ___ a book.', options: ['is reading', 'are reading', 'reading'], answer: 0, explain: 'she is reading.' },
    { type: 'mc', q: 'They ___ on the phone.', options: ['is talking', 'are talking', 'talking'], answer: 1, explain: 'they are.' },
    { type: 'fill', q: 'Look! It ___ (rain).', answers: ["'s raining", 'is raining', "it's raining"], explain: 'It is raining.' },
    { type: 'fill', q: 'We ___ (wait) for the bus.', answers: ['are waiting', "'re waiting"], explain: 'are waiting.' },
    { type: 'order', words: ['for', "I'm", 'keys', 'looking', 'my'], answer: "I'm looking for my keys", explain: 'be + -ing + for.' },
    { type: 'match', pairs: [["I'm", 'I am'], ["she's", 'she is'], ["they're", 'they are'], ["we're", 'we are']], explain: 'Contracciones.' },
    { type: 'fix', q: 'Corrige: "I working at the moment."', answers: ["I'm working at the moment", 'I am working at the moment'], explain: 'Falta am.' },
    { type: 'translate', dir: 'es-en', q: 'El bebé está durmiendo.', answers: ['The baby is sleeping', "The baby's sleeping"], explain: 'is sleeping.' },
    { type: 'speak', say: "I'm studying English right now. It's raining. My family is watching TV.", es: 'Estoy estudiando inglés ahora mismo. Está lloviendo. Mi familia está viendo televisión.' }
  ],
  test: [
    { type: 'mc', q: 'El Present Continuous se forma con…', options: ['do + verbo', 'TO BE + verbo -ing', 'verbo + -s'], answer: 1, explain: 'am/is/are + -ing.' },
    { type: 'mc', q: 'My brother ___ English this year.', options: ['is learning', 'are learning', 'learning'], answer: 0, explain: 'he is learning.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['We are have a good time.', "We're having a good time.", 'We having a good time.'], answer: 1, explain: "We're having." },
    { type: 'mc', q: '"I\'m reading a great book this month" expresa…', options: ['algo que pasa en este segundo', 'una situación temporal de estos días', 'un hábito de toda la vida'], answer: 1, explain: 'Situación temporal.' },
    { type: 'mc', q: '"they\'re" suena igual que…', options: ['three', 'there', 'tree'], answer: 1, explain: "they're = there = their /ðɛr/." },
    { type: 'fill', q: 'The kids ___ (play) in the park.', answers: ['are playing', "'re playing"], explain: 'are playing.' },
    { type: 'fill', q: 'I ___ (talk) to my boss at the moment.', answers: ["'m talking", 'am talking', "i'm talking"], explain: 'am talking.' },
    { type: 'fix', q: 'Corrige: "She is cook dinner."', answers: ['She is cooking dinner', "She's cooking dinner"], explain: 'cooking.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy esperando el bus.', answers: ["I'm waiting for the bus", 'I am waiting for the bus'], explain: 'wait for.' },
    { type: 'translate', dir: 'es-en', q: '¡Mira! Está lloviendo.', answers: ["Look! It's raining", 'Look! It is raining', "Look, it's raining", 'Look, it is raining'], explain: "It's raining." }
  ],
  summary: {
    rules: ['am / is / are + verbo -ing.', 'Usos: ahora mismo y situaciones temporales.', 'Contracciones: I\'m, you\'re, he\'s, we\'re, they\'re.', 'now, right now, at the moment, these days, this week.'],
    avoid: ['"I working" (falta be).', '"I am work" (falta -ing).', 'Confundir they\'re / their / there.'],
    remember: 'Present Continuous = be + -ing, siempre las dos piezas.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Present continuous', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-continuous-i-am-working' },
    { name: 'British Council LearnEnglish — Present continuous', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-continuous' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
