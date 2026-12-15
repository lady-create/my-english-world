export default {
  id: 'A1-023',
  objective: 'Formar la negativa y las preguntas del Present Continuous: I\'m not working, Are you listening?, What are you doing?',
  learn: [
    'Negativa: am not / isn\'t / aren\'t + -ing.',
    'Preguntas de sí o no: Am / Is / Are + sujeto + -ing?',
    'Preguntas Wh-: What are you doing? Where is she going?',
    'Respuestas cortas: Yes, I am. / No, she isn\'t.'
  ],
  realLife: 'Preguntar "¿Qué estás haciendo?", "¿Me estás escuchando?" o "¿Adónde vas?" es parte de cualquier conversación por teléfono o mensaje.',
  prereq: ['A1-021 Present Continuous: Form', 'A1-006 Short Answers with Do'],
  sections: [
    { type: 'grammar', title: '1. Negativa', html: `
<p>Como el Present Continuous ya tiene TO BE, <b>no se usa do</b>. Solo se añade <i>not</i> después de be:</p>
<table class="t"><tr><th>Forma completa</th><th>Contracción</th><th>Ejemplo</th></tr>
<tr><td>I am not</td><td>I'm not</td><td>I'm not working today.</td></tr>
<tr><td>He / She / It is not</td><td>isn't (o he's not)</td><td>She isn't sleeping.</td></tr>
<tr><td>You / We / They are not</td><td>aren't (o you're not)</td><td>They aren't listening.</td></tr></table>
<p>✗ <i>I don't working.</i> ✗ <i>She doesn't sleeping.</i> Recuerda: <b>do</b> va con el Present Simple; <b>be</b> con el Continuous.</p>
<p><b>"amn't" no existe</b> en inglés estándar. Para I, la única contracción es <i>I'm not</i>.</p>` },
    { type: 'grammar', title: '2. Preguntas y respuestas cortas', html: `
<p><b>Sí o no:</b> se invierte el sujeto y be.</p>
<table class="t"><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr>
<tr><td>Are you listening?</td><td>Yes, I am.</td><td>No, I'm not.</td></tr>
<tr><td>Is she working today?</td><td>Yes, she is.</td><td>No, she isn't.</td></tr>
<tr><td>Are they coming?</td><td>Yes, they are.</td><td>No, they aren't.</td></tr></table>
<p><b>Wh-:</b> palabra interrogativa + be + sujeto + -ing:</p>
<ul><li><i><b>What</b> are you doing?</i> (¿Qué estás haciendo?)</li>
<li><i><b>Where</b> is he going?</i> (¿Adónde va?)</li>
<li><i><b>Why</b> are you laughing?</i> (¿Por qué te ríes?)</li>
<li><i><b>Who</b> are you talking to?</i> (¿Con quién estás hablando? — la preposición va al final)</li></ul>
<p>La respuesta corta afirmativa no se contrae: <i>Yes, I am.</i> (no "Yes, I'm").</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'What are you doing?', es: '¿Qué estás haciendo?', sounds: 'uát ar iu DÚ-ing', ipa: 'ˈwʌt ər jə ˈduɪŋ', ex: 'Hi! What are you doing?', exEs: '¡Hola! ¿Qué estás haciendo?', notes: 'Al hablar rápido: "Whatcha doing?".' },
      { en: 'listen', es: 'escuchar (prestar atención)', sounds: 'LÍsen', ipa: 'ˈlɪsən', ex: 'Are you listening to me?', exEs: '¿Me estás escuchando?', notes: 'listen TO + persona.' },
      { en: 'come', es: 'venir', sounds: 'kam', ipa: 'kʌm', ex: 'Is your sister coming to the party?', exEs: '¿Tu hermana viene a la fiesta?', notes: 'come → coming (sin e).' },
      { en: 'go', es: 'ir', sounds: 'góu', ipa: 'ɡoʊ', ex: 'Where are you going?', exEs: '¿Adónde vas?', notes: 'Pregunta muy frecuente.' },
      { en: 'laugh', es: 'reír(se)', sounds: 'laf', ipa: 'læf', ex: 'Why are you laughing?', exEs: '¿Por qué te ríes?', notes: 'gh = /f/. laugh AT = reírse de.' },
      { en: 'joke', es: 'bromear; broma', sounds: 'yóuk', ipa: 'dʒoʊk', ex: "I'm not joking!", exEs: '¡No estoy bromeando!', notes: 'Are you kidding? es similar (¿Es en serio?).' },
      { en: 'feel', es: 'sentirse', sounds: 'fíl', ipa: 'fil', ex: 'How are you feeling today?', exEs: '¿Cómo te sientes hoy?', notes: 'feel admite -ing para estados físicos o de ánimo.' },
      { en: 'call back', es: 'devolver la llamada', sounds: 'kól BÁK', ipa: 'kɔl ˈbæk', ex: "I'm driving. Can I call you back?", exEs: 'Estoy manejando. ¿Te devuelvo la llamada?', notes: 'call someone back.' },
      { en: 'meeting', es: 'reunión', sounds: 'MÍ-ting', ipa: 'ˈmitɪŋ', ex: "I'm in a meeting right now.", exEs: 'Estoy en una reunión ahora mismo.', notes: 'Sustantivo terminado en -ing.' },
      { en: 'anything', es: 'nada (en negativas); algo (en preguntas)', sounds: 'É-ni-zing', ipa: 'ˈɛniˌθɪŋ', ex: "I'm not doing anything.", exEs: 'No estoy haciendo nada.', notes: 'Una sola negación: not + anything.' }
    ] },
    { type: 'pron', title: '4. Preguntas que suben y bajan', html: `<p>Sí/no ↗, Wh- ↘. Y fíjate en la reducción de <i>are you</i>: "ar-yə".</p>`,
      items: [{ en: 'Are you listening?', ipa: 'ər jə ˈlɪsənɪŋ ↗' }, { en: 'What are you doing?', ipa: 'ˈwʌt ər jə ˈduɪŋ ↘' }, { en: "No, I'm not.", ipa: 'ˈnoʊ aɪm ˈnɑt' }, { en: 'Where is she going?', ipa: 'ˈwɛr ɪz ʃi ˈɡoʊɪŋ ↘' }] },
    { type: 'secrets', items: [
      { t: 'Do o be, nunca los dos', d: 'Si ves -ing en la frase, el auxiliar es be. Si no hay -ing (Present Simple), el auxiliar es do. Este "detector de -ing" evita el error "Do you working?".' },
      { t: 'Preguntas que terminan en preposición', d: 'Who are you talking to? / What are you looking at? Es normal en inglés terminar con la preposición. "To whom are you talking?" suena muy formal.' },
      { t: 'Whatcha doin\'?', d: 'Así suena a menudo en la calle y en canciones. Reconocerlo te ayuda a entender, aunque tú lo digas completo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llamada en mal momento', lines: [
      { who: 'Friend', en: 'Hey! What are you doing?', es: '¡Hola! ¿Qué estás haciendo?' },
      { who: 'You', en: "I'm in a meeting. I'm not joking!", es: 'Estoy en una reunión. ¡No estoy bromeando!' },
      { who: 'Friend', en: 'Oh, sorry! Are you coming to dinner tonight?', es: '¡Ay, perdón! ¿Vienes a cenar esta noche?' },
      { who: 'You', en: 'Yes, I am. Can I call you back?', es: 'Sí. ¿Te devuelvo la llamada?' },
      { who: 'Friend', en: 'Sure. Who are you talking to? I hear a lot of people!', es: 'Claro. ¿Con quién estás hablando? ¡Escucho mucha gente!' },
      { who: 'You', en: "My boss! Bye!", es: '¡Con mi jefe! ¡Chau!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ working today.', options: ["don't", "'m not", "amn't"], answer: 1, explain: "I'm not working." },
    { type: 'mc', q: 'She ___ sleeping.', options: ["doesn't", "isn't", "aren't"], answer: 1, explain: "She isn't." },
    { type: 'mc', q: '___ you listening?', options: ['Do', 'Are', 'Is'], answer: 1, explain: 'Con -ing → be.' },
    { type: 'mc', q: 'Is he coming? — No, ___.', options: ["he doesn't", "he isn't", "he's not coming not"], answer: 1, explain: "No, he isn't." },
    { type: 'order', words: ['are', 'doing', 'What', 'you'], answer: 'What are you doing', explain: 'Wh- + be + sujeto + -ing.' },
    { type: 'order', words: ['talking', 'Who', 'you', 'are', 'to'], answer: 'Who are you talking to', explain: 'Preposición al final.' },
    { type: 'fill', q: 'Are they coming? — Yes, they ___.', answers: ['are'], explain: 'Yes, they are.' },
    { type: 'fix', q: 'Corrige: "Do you working now?"', answers: ['Are you working now?', 'Are you working now'], explain: 'Con -ing: Are you…?' },
    { type: 'translate', dir: 'es-en', q: '¿Adónde vas?', answers: ['Where are you going?', 'Where are you going'], explain: 'Where are you going?' },
    { type: 'speak', say: "What are you doing? I'm not doing anything. Are you coming? Yes, I am.", es: '¿Qué estás haciendo? No estoy haciendo nada. ¿Vienes? Sí.' }
  ],
  test: [
    { type: 'mc', q: 'They ___ listening to the teacher.', options: ["don't", "aren't", "isn't"], answer: 1, explain: "They aren't." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Is she cooking?', 'Does she cooking?', 'She is cooking?'], answer: 0, explain: 'Is + she + -ing.' },
    { type: 'mc', q: 'Are you feeling better? — Yes, ___.', options: ["I'm", 'I am', 'I do'], answer: 1, explain: 'No se contrae.' },
    { type: 'mc', q: '"I\'m not doing anything" =', options: ['No estoy haciendo nada.', 'Estoy haciendo algo.', 'No hago nunca nada.'], answer: 0, explain: 'not + anything.' },
    { type: 'fill', q: 'Why ___ you laughing?', answers: ['are'], explain: 'Why are you…' },
    { type: 'fill', q: 'He ___ (not / work) today.', answers: ["isn't working", 'is not working', "'s not working"], explain: "isn't working." },
    { type: 'fix', q: 'Corrige: "She doesn\'t sleeping."', answers: ["She isn't sleeping", 'She is not sleeping', "She's not sleeping"], explain: "isn't sleeping." },
    { type: 'fix', q: 'Corrige: "What you are doing?"', answers: ['What are you doing?', 'What are you doing'], explain: 'Inversión: are you.' },
    { type: 'translate', dir: 'es-en', q: '¿Me estás escuchando?', answers: ['Are you listening to me?', 'Are you listening to me'], explain: 'listen to me.' },
    { type: 'translate', dir: 'es-en', q: 'No estoy bromeando.', answers: ["I'm not joking", 'I am not joking', "I'm not kidding", 'I am not kidding'], explain: "I'm not joking." }
  ],
  summary: {
    rules: ["Negativa: am not / isn't / aren't + -ing.", 'Pregunta: Am/Is/Are + sujeto + -ing?', 'Wh- + be + sujeto + -ing?', 'Respuestas: Yes, I am. / No, she isn\'t.'],
    avoid: ['"Do you working?"', '"I don\'t working."', '"What you are doing?"', '"amn\'t".'],
    remember: 'Con -ing, el auxiliar es be. Nunca do.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Present continuous: questions and negatives', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-continuous-i-am-working' },
    { name: 'British Council LearnEnglish — Present continuous', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-continuous' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
