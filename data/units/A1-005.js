export default {
  id: 'A1-005',
  objective: 'Hacer preguntas de sí o no y preguntas con palabra interrogativa en Present Simple usando do y does.',
  learn: [
    'La estructura de las preguntas: Do / Does + sujeto + verbo base?',
    'Cómo añadir palabras interrogativas: Where do you live? What does she do?',
    'Que con does el verbo pierde la -s, igual que en la negativa.',
    'La entonación de cada tipo de pregunta.'
  ],
  realLife: 'Con estas preguntas puedes mantener una conversación: averiguar dónde vive alguien, a qué se dedica, qué le gusta y qué hace los fines de semana.',
  prereq: ["A1-004 Don't and Doesn't"],
  sections: [
    { type: 'text', title: '1. Preguntas de sí o no', html: `
<p>En español una pregunta puede tener las mismas palabras que la afirmación: "¿Vives aquí?". En inglés hay que <b>cambiar la estructura</b>: se pone el auxiliar <b>do / does</b> delante del sujeto.</p>
<table class="t"><tr><th>Auxiliar</th><th>Sujeto</th><th>Verbo base</th><th>Resto</th></tr>
<tr><td><b>Do</b></td><td>you</td><td>live</td><td>here?</td></tr>
<tr><td><b>Do</b></td><td>they</td><td>speak</td><td>Spanish?</td></tr>
<tr><td><b>Does</b></td><td>she</td><td>work</td><td>on Saturdays?</td></tr>
<tr><td><b>Does</b></td><td>it</td><td>rain</td><td>a lot?</td></tr></table>
<p>"You live here?" con entonación de pregunta se oye en conversación informal, pero la forma correcta y segura es <i>Do you live here?</i></p>` },
    { type: 'grammar', title: '2. Preguntas con palabra interrogativa (Wh- questions)', html: `
<p>La palabra interrogativa va <b>delante de todo</b>, y después la misma estructura:</p>
<p style="text-align:center"><b>Wh- + do/does + sujeto + verbo base?</b></p>
<table class="t"><tr><th>Pregunta</th><th>Traducción</th></tr>
<tr><td><b>Where</b> do you live?</td><td>¿Dónde vives?</td></tr>
<tr><td><b>What</b> do you do?</td><td>¿A qué te dedicas? (literalmente: ¿qué haces?)</td></tr>
<tr><td><b>What time</b> does the class start?</td><td>¿A qué hora empieza la clase?</td></tr>
<tr><td><b>When</b> do they visit you?</td><td>¿Cuándo te visitan?</td></tr>
<tr><td><b>Why</b> does he study English?</td><td>¿Por qué estudia inglés?</td></tr>
<tr><td><b>How</b> do you go to work?</td><td>¿Cómo vas al trabajo?</td></tr></table>
<p><b>Recuerda:</b> con <i>does</i>, el verbo va sin -s: <i>Where does she <b>live</b>?</i> (no "Where does she lives?").</p>
<p><b>Excepción: TO BE.</b> Con am/is/are no se usa do: <i>Where <b>are</b> you from?</i>, <i>Is she tired?</i> ("Do you are…" es incorrecto).</p>
<p><b>Una pregunta muy importante:</b> <i>What do you do?</i> tiene dos veces "do": el primero es el auxiliar y el segundo es el verbo "hacer". Significa "¿A qué te dedicas?".</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'where', es: 'dónde', sounds: 'uér', ipa: 'wɛr', ex: 'Where do you live?', exEs: '¿Dónde vives?', notes: 'La h no suena. Suena igual que wear (llevar puesto).' },
      { en: 'what', es: 'qué; cuál', sounds: 'uát', ipa: 'wʌt', ex: 'What do you do?', exEs: '¿A qué te dedicas?', notes: 'En inglés americano también se oye /wɑt/.' },
      { en: 'when', es: 'cuándo', sounds: 'uén', ipa: 'wɛn', ex: 'When do you study?', exEs: '¿Cuándo estudias?', notes: 'Distínguelo de where (dónde).' },
      { en: 'why', es: 'por qué', sounds: 'uái', ipa: 'waɪ', ex: 'Why do you study English?', exEs: '¿Por qué estudias inglés?', notes: 'La respuesta empieza con because (porque).' },
      { en: 'how', es: 'cómo', sounds: 'jáu', ipa: 'haʊ', ex: 'How do you go to work?', exEs: '¿Cómo vas al trabajo?', notes: 'La h sí suena (aspirada suave).' },
      { en: 'what time', es: 'a qué hora', sounds: 'uát táim', ipa: 'wʌt ˈtaɪm', ex: 'What time does the store open?', exEs: '¿A qué hora abre la tienda?', notes: 'Sin preposición delante: "At what time" es posible, pero mucho menos natural.' },
      { en: 'start', es: 'empezar', sounds: 'stárt', ipa: 'stɑrt', ex: 'What time does the movie start?', exEs: '¿A qué hora empieza la película?', notes: 'Sinónimo: begin.' },
      { en: 'open', es: 'abrir', sounds: 'ÓUpen', ipa: 'ˈoʊpən', ex: 'Does the bank open on Sundays?', exEs: '¿El banco abre los domingos?', notes: 'También es adjetivo: The store is open (está abierta).' },
      { en: 'because', es: 'porque', sounds: 'bi-KÓZ', ipa: 'bɪˈkɔz', ex: 'I study English because I love music.', exEs: 'Estudio inglés porque me encanta la música.', notes: 'Al hablar rápido se reduce a "cuz" /kəz/.' },
      { en: 'weekend', es: 'fin de semana', sounds: 'UÍKend', ipa: 'ˈwikɛnd', ex: 'What do you do on the weekend?', exEs: '¿Qué haces el fin de semana?', notes: 'EE. UU.: on the weekend. Reino Unido: at the weekend.' }
    ] },
    { type: 'pron', title: '4. Entonación: sube o baja', html: `<p>Las preguntas de <b>sí o no</b> suelen <b>subir</b> al final (↗). Las preguntas con <b>Wh-</b> suelen <b>bajar</b> (↘), como una afirmación. Además, <i>do you</i> se reduce mucho: suena casi "d'ya".</p>`,
      items: [{ en: 'Do you live here?', ipa: 'də jə ˈlɪv ˈhɪr ↗' }, { en: 'Does she work on Saturdays?', ipa: 'dəz ʃi ˈwɜrk ɑn ˈsætərˌdeɪz ↗' }, { en: 'Where do you live?', ipa: 'ˈwɛr də jə ˈlɪv ↘' }, { en: 'What do you do?', ipa: 'ˈwʌt də jə ˈdu ↘' }] },
    { type: 'secrets', items: [
      { t: 'La fórmula ASI', d: 'Auxiliar + Sujeto + Infinitivo (verbo base). Para Wh-: Q-ASI (Question word + ASI). Where + do + you + live?' },
      { t: '"What do you do?" no es "¿Qué haces?"', d: 'Es la pregunta típica para saber la profesión. Si quieres saber qué estás haciendo ahora, se dice What are you doing? (módulo 3).' },
      { t: 'Escucha la reducción', d: 'Los nativos dicen "Wheredya live?" y "Whaddya do?". No tienes que hablar así, pero entrenar el oído con estas formas reducidas te ayudará a entender a la gente real.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: primer día en un curso', lines: [
      { who: 'Emma', en: 'Hi! Where do you live?', es: '¡Hola! ¿Dónde vives?' },
      { who: 'You', en: 'I live near here, in San Isidro. And you?', es: 'Vivo cerca de aquí, en San Isidro. ¿Y tú?' },
      { who: 'Emma', en: 'In Barranco. What do you do?', es: 'En Barranco. ¿A qué te dedicas?' },
      { who: 'You', en: "I'm an accountant. Why do you study English?", es: 'Soy contadora. ¿Por qué estudias inglés?' },
      { who: 'Emma', en: 'Because my company has clients in the US. Does the class start at seven?', es: 'Porque mi empresa tiene clientes en EE. UU. ¿La clase empieza a las siete?' },
      { who: 'You', en: 'Yes, at seven sharp.', es: 'Sí, a las siete en punto.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ you speak French?', options: ['Do', 'Does', 'Are'], answer: 0, explain: 'you → Do.' },
    { type: 'mc', q: '___ your brother work here?', options: ['Do', 'Does', 'Is'], answer: 1, explain: 'your brother = he → Does.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Where does she lives?', 'Where does she live?', 'Where she lives?'], answer: 1, explain: 'does + verbo sin -s.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Where are you from?', 'Where do you are from?', 'Where you are from?'], answer: 0, explain: 'Con TO BE no se usa do.' },
    { type: 'order', words: ['do', 'live', 'Where', 'you'], answer: 'Where do you live', explain: 'Wh- + do + sujeto + verbo.' },
    { type: 'order', words: ['time', 'start', 'What', 'the', 'class', 'does'], answer: 'What time does the class start', explain: 'What time + does + sujeto + verbo.' },
    { type: 'fill', q: '___ does the store open? — At nine.', answers: ['What time', 'When'], explain: 'Respuesta con hora → What time.' },
    { type: 'match', pairs: [['where', 'dónde'], ['when', 'cuándo'], ['why', 'por qué'], ['how', 'cómo']], explain: 'Palabras interrogativas básicas.' },
    { type: 'translate', dir: 'es-en', q: '¿A qué te dedicas?', answers: ['What do you do?', 'What do you do for a living?'], explain: 'What do you do?' },
    { type: 'speak', say: 'Where do you live? What do you do? Do you like music?', es: '¿Dónde vives? ¿A qué te dedicas? ¿Te gusta la música?' }
  ],
  test: [
    { type: 'mc', q: '___ they have children?', options: ['Does', 'Do', 'Are'], answer: 1, explain: 'they → Do.' },
    { type: 'mc', q: '___ it rain a lot in Cusco?', options: ['Do', 'Does', 'Is'], answer: 1, explain: 'it → Does.' },
    { type: 'mc', q: 'What ___ your mother do?', options: ['do', 'does', 'is'], answer: 1, explain: 'your mother = she → does.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Do you like coffee?', 'You like coffee?', 'Like you coffee?'], answer: 0, explain: 'Do + sujeto + verbo.' },
    { type: 'mc', q: '"Why do you study English?" — Respuesta natural:', options: ['Because I need it for work.', 'Yes, I do.', 'At seven.'], answer: 0, explain: 'why → because.' },
    { type: 'fix', q: 'Corrige: "Where does he works?"', answers: ['Where does he work?', 'Where does he work'], explain: 'does + work (sin -s).' },
    { type: 'fix', q: 'Corrige: "What time the movie starts?"', answers: ['What time does the movie start?', 'What time does the movie start'], explain: 'Falta does y el verbo va sin -s.' },
    { type: 'order', words: ['you', 'go', 'How', 'work', 'do', 'to'], answer: 'How do you go to work', explain: 'How + do + you + go + to work.' },
    { type: 'translate', dir: 'es-en', q: '¿Dónde vive ella?', answers: ['Where does she live?', 'Where does she live'], explain: 'does + live.' },
    { type: 'translate', dir: 'es-en', q: '¿Abre el banco los domingos?', answers: ['Does the bank open on Sundays?', 'Is the bank open on Sundays?'], explain: 'Does the bank open on Sundays? (o con el adjetivo open: Is the bank open…?).' },
    { type: 'mc', q: 'La entonación de "Where do you live?" normalmente…', options: ['sube al final', 'baja al final', 'no cambia'], answer: 1, explain: 'Las preguntas Wh- suelen bajar al final.' }
  ],
  summary: {
    rules: ['Sí/no: Do/Does + sujeto + verbo base?', 'Wh-: palabra interrogativa + do/does + sujeto + verbo base?', 'Con does el verbo va sin -s.', 'TO BE no usa do: Where are you from?'],
    avoid: ['"Where she lives?"', '"Does she lives…?"', '"Do you are…?"'],
    remember: 'Q-ASI: Question word + Auxiliar + Sujeto + Infinitivo.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Present simple: questions', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-simple-i-work' },
    { name: 'British Council LearnEnglish — Questions and negatives', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/questions-and-negatives' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. La entonación descrita es la tendencia general, no una regla fija. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
