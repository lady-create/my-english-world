export default {
  id: 'A1-013',
  objective: 'Preguntar y responder con qué frecuencia alguien hace algo: How often do you…? — Every day. / Once a week. / Never.',
  learn: [
    'La estructura How often + do/does + sujeto + verbo?',
    'Respuestas con adverbios (usually, never) y con expresiones (every day, on weekends).',
    'Las expresiones con every: every day, every morning, every Friday, every summer.',
    'Cómo dar respuestas cortas naturales.'
  ],
  realLife: 'Es una pregunta típica en el médico, en encuestas, en entrevistas y para conocer a alguien: "¿Con qué frecuencia haces ejercicio?"',
  prereq: ['A1-005 Do and Does Questions', 'A1-012 Where Frequency Adverbs Go'],
  sections: [
    { type: 'grammar', title: '1. La pregunta', html: `
<p style="text-align:center"><b>How often + do/does + sujeto + verbo base?</b></p>
<table class="t"><tr><th>Pregunta</th><th>Traducción</th></tr>
<tr><td>How often do you exercise?</td><td>¿Con qué frecuencia haces ejercicio?</td></tr>
<tr><td>How often does she visit her parents?</td><td>¿Cada cuánto visita ella a sus padres?</td></tr>
<tr><td>How often do they go to the movies?</td><td>¿Cada cuánto van al cine?</td></tr>
<tr><td>How often are you late? (TO BE)</td><td>¿Con qué frecuencia llegas tarde?</td></tr></table>
<p>Es la misma fórmula Q-ASI de A1-005, solo que la "palabra interrogativa" son dos: <i>How often</i>.</p>` },
    { type: 'grammar', title: '2. Las respuestas', html: `
<p>Hay dos formas de responder:</p>
<ol><li><b>Con un adverbio de frecuencia</b> (en una frase completa): <i>I <b>usually</b> exercise in the morning.</i> · <i>I <b>never</b> go to the movies.</i></li>
<li><b>Con una expresión de tiempo</b>, que va normalmente <b>al final</b>:
<ul><li><i><b>every</b> day / every morning / every Monday / every week / every year</i></li>
<li><i><b>on</b> weekends / on Mondays</i> (= cada fin de semana / los lunes)</li>
<li><i>once a week, twice a month</i>… (los verás en A1-014)</li></ul></li></ol>
<p><i>I visit my parents <b>every Sunday</b>.</i> (no "I every Sunday visit…")</p>
<p><b>Respuestas cortas</b> también son naturales en la conversación: <i>How often do you cook? — <b>Every day.</b></i> / <i>— <b>Not very often.</b></i> / <i>— <b>Never!</b></i></p>
<p><b>Ojo con "every":</b> va con sustantivo en <b>singular</b>: <i>every day</i>, <i>every week</i> (no "every days").</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'How often…?', es: '¿Con qué frecuencia…?, ¿Cada cuánto…?', sounds: 'jau ÓFen', ipa: 'haʊ ˈɔfən', ex: 'How often do you exercise?', exEs: '¿Con qué frecuencia haces ejercicio?', notes: 'El acento suele ir en often.' },
      { en: 'exercise', es: 'hacer ejercicio; ejercicio', sounds: 'ÉKser-saiz', ipa: 'ˈɛksərˌsaɪz', ex: 'I exercise three times a week.', exEs: 'Hago ejercicio tres veces por semana.', notes: 'Verbo y sustantivo. No es "make exercise": se dice exercise o do exercise.' },
      { en: 'every morning', es: 'todas las mañanas', sounds: 'ÉVri MÓRning', ipa: 'ˈɛvri ˈmɔrnɪŋ', ex: 'She runs every morning.', exEs: 'Ella corre todas las mañanas.', notes: 'Sin preposición.' },
      { en: 'every week', es: 'todas las semanas', sounds: 'ÉVri UÍK', ipa: 'ˈɛvri ˈwik', ex: 'We clean the house every week.', exEs: 'Limpiamos la casa todas las semanas.', notes: 'Singular después de every.' },
      { en: 'on weekends', es: 'los fines de semana', sounds: 'on UÍKendz', ipa: 'ɑn ˈwikɛndz', ex: 'I sleep late on weekends.', exEs: 'Duermo hasta tarde los fines de semana.', notes: 'Británico: at weekends.' },
      { en: 'visit', es: 'visitar', sounds: 'VÍsit', ipa: 'ˈvɪzɪt', ex: 'She visits her parents every Sunday.', exEs: 'Ella visita a sus padres todos los domingos.', notes: 'La s suena /z/. Sin "a" personal: visit her parents.' },
      { en: 'go to the movies', es: 'ir al cine', sounds: 'góu tu de MÚviz', ipa: 'ɡoʊ tə ðə ˈmuviz', ex: 'How often do you go to the movies?', exEs: '¿Cada cuánto vas al cine?', notes: 'Británico: go to the cinema.' },
      { en: 'clean', es: 'limpiar', sounds: 'klín', ipa: 'klin', ex: 'How often do you clean your room?', exEs: '¿Cada cuánto limpias tu cuarto?', notes: 'También adjetivo: limpio.' },
      { en: 'not very often', es: 'no muy a menudo', sounds: 'not VÉri ÓFen', ipa: 'nɑt ˈvɛri ˈɔfən', ex: 'How often do you eat out? — Not very often.', exEs: '¿Cada cuánto comes fuera? —No muy a menudo.', notes: 'Respuesta suave y muy natural.' },
      { en: 'all the time', es: 'todo el tiempo, constantemente', sounds: 'ól de TÁIM', ipa: 'ˈɔl ðə ˈtaɪm', ex: 'My son plays video games all the time.', exEs: 'Mi hijo juega videojuegos todo el tiempo.', notes: 'Informal; a veces con tono de queja.' }
    ] },
    { type: 'pron', title: '4. Entonación de How often…?', html: `<p>Como es una pregunta Wh-, la entonación suele bajar al final. Repite las preguntas y las respuestas.</p>`,
      items: [{ en: 'How often do you exercise?', ipa: 'haʊ ˈɔfən də jə ˈɛksərˌsaɪz ↘' }, { en: 'Every morning.', ipa: 'ˈɛvri ˈmɔrnɪŋ' }, { en: 'How often does she visit her parents?', ipa: 'haʊ ˈɔfən dəz ʃi ˈvɪzɪt hər ˈpɛrənts ↘' }, { en: 'Not very often.', ipa: 'nɑt ˈvɛri ˈɔfən' }] },
    { type: 'secrets', items: [
      { t: 'Every vs. all', d: 'every day = todos los días (cada día, rutina). all day = todo el día (el día entero). I work every day ≠ I work all day.' },
      { t: 'Encuestas y formularios', d: 'En formularios en inglés verás opciones como Daily, Weekly, Monthly, Rarely, Never. Daily = every day; weekly = every week; monthly = every month.' },
      { t: 'Respuesta + detalle', d: 'Igual que con las respuestas cortas: Every day + un detalle (Every day. I love it!) suena mucho más natural que solo la expresión.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en el gimnasio', lines: [
      { who: 'Trainer', en: 'How often do you exercise?', es: '¿Con qué frecuencia haces ejercicio?' },
      { who: 'You', en: 'Not very often. Maybe on weekends.', es: 'No muy a menudo. Quizá los fines de semana.' },
      { who: 'Trainer', en: 'OK. And how often do you walk?', es: 'Bien. ¿Y cada cuánto caminas?' },
      { who: 'You', en: 'Every day. I walk to work every morning.', es: 'Todos los días. Camino al trabajo todas las mañanas.' },
      { who: 'Trainer', en: "Great! Let's start with three classes a week.", es: '¡Genial! Empecemos con tres clases por semana.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ do you go to the movies?', options: ['How often', 'How much', 'How many'], answer: 0, explain: 'Frecuencia → How often.' },
    { type: 'mc', q: 'How often ___ she visit her parents?', options: ['do', 'does', 'is'], answer: 1, explain: 'she → does.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I run every days.', 'I run every day.', 'I run all days.'], answer: 1, explain: 'every + singular.' },
    { type: 'order', words: ['do', 'How', 'cook', 'often', 'you'], answer: 'How often do you cook', explain: 'How often + do + you + verbo.' },
    { type: 'fill', q: 'I sleep late ___ weekends. (US)', answers: ['on'], explain: 'on weekends.' },
    { type: 'fill', q: 'We clean the house ___ week.', answers: ['every'], explain: 'every week.' },
    { type: 'mc', q: '"I work all day" significa…', options: ['Trabajo todos los días.', 'Trabajo todo el día.', 'Trabajo a veces.'], answer: 1, explain: 'all day = el día entero.' },
    { type: 'match', pairs: [['daily', 'every day'], ['weekly', 'every week'], ['monthly', 'every month']], explain: 'Formas de formulario.' },
    { type: 'translate', dir: 'es-en', q: '¿Con qué frecuencia haces ejercicio?', answers: ['How often do you exercise?', 'How often do you do exercise?', 'How often do you work out?'], explain: 'How often do you exercise?' },
    { type: 'speak', say: 'How often do you exercise? Every morning. How often do you go to the movies? Not very often.', es: '¿Con qué frecuencia haces ejercicio? Todas las mañanas. ¿Cada cuánto vas al cine? No muy a menudo.' }
  ],
  test: [
    { type: 'mc', q: 'How often ___ your kids play video games?', options: ['do', 'does', 'are'], answer: 0, explain: 'your kids = they → do.' },
    { type: 'mc', q: '"How often do you cook?" — Respuesta posible:', options: ['Yes, I do.', 'Every day.', 'In the kitchen.'], answer: 1, explain: 'Pregunta de frecuencia.' },
    { type: 'mc', q: '¿Dónde va "every Sunday" normalmente?', options: ['Al final de la frase.', 'Entre el sujeto y el verbo.', 'Después del verbo, antes del objeto.'], answer: 0, explain: 'I visit my parents every Sunday.' },
    { type: 'mc', q: '"weekly" =', options: ['every day', 'every week', 'every weekend'], answer: 1, explain: 'weekly = semanal.' },
    { type: 'fix', q: 'Corrige: "How often you go to the gym?"', answers: ['How often do you go to the gym?', 'How often do you go to the gym'], explain: 'Falta do.' },
    { type: 'fix', q: 'Corrige: "How often does he exercises?"', answers: ['How often does he exercise?', 'How often does he exercise'], explain: 'does + verbo sin -s.' },
    { type: 'fill', q: 'She runs ___ morning.', answers: ['every'], explain: 'every morning.' },
    { type: 'order', words: ['parents', 'visit', 'every', 'I', 'Sunday', 'my'], answer: 'I visit my parents every Sunday', explain: 'Expresión de tiempo al final.' },
    { type: 'translate', dir: 'es-en', q: '¿Cada cuánto vas al cine?', answers: ['How often do you go to the movies?', 'How often do you go to the cinema?'], explain: 'go to the movies (US).' },
    { type: 'translate', dir: 'en-es', q: 'I sleep late on weekends.', answers: ['Duermo hasta tarde los fines de semana', 'Los fines de semana duermo hasta tarde', 'Me levanto tarde los fines de semana'], explain: 'on weekends = los fines de semana.' }
  ],
  summary: {
    rules: ['How often + do/does + sujeto + verbo?', 'Respuesta con adverbio (I usually…) o expresión al final (…every day).', 'every + singular: every day, every week.', 'on weekends (US) / at weekends (UK).'],
    avoid: ['"every days".', '"How often you…?" sin do.', 'Confundir every day (todos los días) con all day (todo el día).'],
    remember: 'How often…? — Every…, usually, sometimes, never.'
  },
  sources: [
    { name: 'Cambridge Dictionary — How often', url: 'https://dictionary.cambridge.org/dictionary/english/how-often' },
    { name: 'British Council LearnEnglish — Adverbs of frequency', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/adverbs-frequency' }
  ],
  verification: 'Uso contrastado con Cambridge y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
