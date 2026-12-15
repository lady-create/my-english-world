export default {
  id: 'A1-081',
  objective: 'Construir cualquier pregunta en inglés con el orden correcto usando la fórmula QASI (Question word + Auxiliary + Subject + Infinitive/rest), con be, do/does, can y el presente continuo.',
  learn: [
    'La fórmula: (palabra interrogativa) + auxiliar + sujeto + verbo + resto.',
    'Con be: el verbo be es el auxiliar: Where are you from?',
    'Con otros verbos: do/does + sujeto + verbo base: Where do you live?',
    'Con can y el presente continuo: What can you do? / What are you doing?'
  ],
  realLife: 'El orden de las preguntas es el error más visible de los hispanohablantes ("Where you live?"). Dominarlo te hace sonar mucho más seguro desde la primera frase.',
  prereq: ['A1-005 Do and Does Questions', 'A1-023 Negative and Questions', "A1-061 Can and Can't: Ability"],
  sections: [
    { type: 'grammar', title: '1. La fórmula QASI', html: `
<table class="t"><tr><th>Q (palabra)</th><th>A (auxiliar)</th><th>S (sujeto)</th><th>I (verbo base) + resto</th></tr>
<tr><td>Where</td><td>do</td><td>you</td><td>live?</td></tr>
<tr><td>What time</td><td>does</td><td>the class</td><td>start?</td></tr>
<tr><td>What</td><td>can</td><td>you</td><td>cook?</td></tr>
<tr><td>Why</td><td>are</td><td>you</td><td>laughing?</td></tr>
<tr><td>—</td><td>Do</td><td>you</td><td>like jazz?</td></tr></table>
<p>Las preguntas de sí/no empiezan directamente por el auxiliar (Do you…? / Can she…? / Is it…?).</p>
<p><b>Con be</b> no hay verbo extra: Q + <b>be</b> + sujeto + resto: <i>Where <b>is</b> your office?</i> · <i>How old <b>are</b> you?</i></p>` },
    { type: 'grammar', title: '2. Palabras interrogativas', html: `
<table class="t"><tr><th>Palabra</th><th>Pregunta por…</th><th>Ejemplo</th></tr>
<tr><td>What</td><td>cosa, información</td><td>What do you do? (¿A qué te dedicas?)</td></tr>
<tr><td>Where</td><td>lugar</td><td>Where does she work?</td></tr>
<tr><td>When / What time</td><td>momento / hora</td><td>When is your birthday?</td></tr>
<tr><td>Who</td><td>persona</td><td>Who is that man?</td></tr>
<tr><td>Why</td><td>razón</td><td>Why are you sad?</td></tr>
<tr><td>How</td><td>modo, estado</td><td>How do you go to work?</td></tr>
<tr><td>Which</td><td>elección entre opciones</td><td>Which bus goes downtown?</td></tr>
<tr><td>Whose</td><td>dueño</td><td>Whose phone is this?</td></tr></table>` },
    { type: 'grammar', title: '3. Preposiciones al final', html: `
<p>En inglés, la preposición suele ir <b>al final</b> de la pregunta:</p>
<ul>
<li><i>Where are you <b>from</b>?</i> (¿De dónde eres?) — ✗ From where are you?</li>
<li><i>Who are you talking <b>to</b>?</i> (¿Con quién hablas?)</li>
<li><i>What are you looking <b>for</b>?</i> (¿Qué buscas?)</li>
<li><i>What is it <b>about</b>?</i> (¿De qué trata?)</li>
</ul>` },
    { type: 'vocab', title: '4. Preguntas esenciales', items: [
      { en: 'What do you do?', es: '¿A qué te dedicas?', sounds: 'wa-ra-yu DÚ', ipa: 'ˈwʌt də ju ˈdu', ex: "What do you do? — I'm a nurse.", exEs: '¿A qué te dedicas? — Soy enfermera.', notes: 'No es "¿qué haces ahora?".' },
      { en: 'Where are you from?', es: '¿De dónde eres?', sounds: 'wer ar yu FRÓM', ipa: 'ˈwɛr ər ju ˈfrʌm', ex: "Where are you from? — I'm from Peru.", exEs: '¿De dónde eres? — Soy del Perú.', notes: 'from al final, fuerte.' },
      { en: 'Where do you live?', es: '¿Dónde vives?', sounds: 'wer du yu LÍV', ipa: 'ˈwɛr də ju ˈlɪv', ex: 'Where do you live? — In Miraflores.', exEs: '¿Dónde vives? — En Miraflores.', notes: 'do obligatorio.' },
      { en: 'How do you spell…?', es: '¿Cómo se escribe…?', sounds: 'jau du yu SPÉL', ipa: 'ˈhaʊ də ju ˈspɛl', ex: 'How do you spell your name?', exEs: '¿Cómo se escribe tu nombre?', notes: '' },
      { en: 'What time does… start?', es: '¿A qué hora empieza…?', sounds: 'wat TÁIM dos', ipa: 'ˈwʌt ˈtaɪm dəz', ex: 'What time does the movie start?', exEs: '¿A qué hora empieza la película?', notes: 'does + verbo sin -s.' },
      { en: 'Which…?', es: '¿Cuál…? (entre opciones)', sounds: 'UÍCH', ipa: 'wɪtʃ', ex: 'Which one do you want?', exEs: '¿Cuál quieres?', notes: 'Opciones limitadas.' },
      { en: 'Why…?', es: '¿Por qué…?', sounds: 'UÁI', ipa: 'waɪ', ex: 'Why are you tired?', exEs: '¿Por qué estás cansado?', notes: 'Respuesta: Because…' },
      { en: 'Who…?', es: '¿Quién…?', sounds: 'JÚ', ipa: 'hu', ex: 'Who is your teacher?', exEs: '¿Quién es tu profesor?', notes: 'w muda.' },
      { en: 'What are you doing?', es: '¿Qué estás haciendo?', sounds: 'wa-rar-yu DÚ-ing', ipa: 'ˈwʌt ər ju ˈduɪŋ', ex: 'What are you doing this weekend?', exEs: '¿Qué vas a hacer este fin de semana?', notes: 'Presente continuo.' },
      { en: 'What can I do?', es: '¿Qué puedo hacer?', sounds: 'wat kn ai DÚ', ipa: 'ˈwʌt kən aɪ ˈdu', ex: 'What can I do to help?', exEs: '¿Qué puedo hacer para ayudar?', notes: 'can = auxiliar.' },
      { en: 'What is it about?', es: '¿De qué se trata?', sounds: 'wat iz it a-BÁUT', ipa: 'ˈwʌt ɪz ɪt əˈbaʊt', ex: 'A new movie? What is it about?', exEs: '¿Una película nueva? ¿De qué trata?', notes: 'about al final.' },
      { en: 'Who are you talking to?', es: '¿Con quién hablas?', sounds: 'ju ar yu TÓ-king tu', ipa: 'ˈhu ər ju ˈtɔkɪŋ tu', ex: 'Who are you talking to on the phone?', exEs: '¿Con quién hablas por teléfono?', notes: 'to al final, fuerte.' }
    ] },
    { type: 'pron', title: '5. Entonación de preguntas', html: `<p><b>Preguntas con palabra interrogativa</b> (wh-): el tono <b>baja</b> al final ↘. <b>Preguntas de sí/no</b>: el tono <b>sube</b> al final ↗.</p>`,
      items: [{ en: 'Where do you live?', ipa: 'ˈwɛr də ju ˈlɪv ↘' }, { en: 'Do you live here?', ipa: 'də ju ˈlɪv ˈhɪr ↗' }, { en: 'What do you do?', ipa: 'ˈwʌt də ju ˈdu ↘' }, { en: 'Can you swim?', ipa: 'kən ju ˈswɪm ↗' }] },
    { type: 'secrets', items: [
      { t: '✗ Where you live?', d: 'El error n.º 1: olvidar el auxiliar. En español no hay "do", por eso se nos escapa. Repite mentalmente QASI.' },
      { t: 'What do you do?', d: 'Pregunta por tu trabajo, no por lo que haces ahora (eso es What are you doing?). Responde: I\'m a… / I work in… / I\'m a student.' },
      { t: 'What vs. Which', d: 'What = opciones abiertas (What\'s your favorite food?). Which = entre opciones concretas (Which color, red or blue?).' },
      { t: 'Preguntas indirectas', d: 'Más adelante verás "Can you tell me where the bank is?" (sin inversión). Por ahora, domina las directas.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: conociendo a alguien', lines: [
      { who: 'Ben', en: "Hi, I'm Ben. Where are you from?", es: 'Hola, soy Ben. ¿De dónde eres?' },
      { who: 'You', en: "I'm from Peru. And you?", es: 'Soy del Perú. ¿Y tú?' },
      { who: 'Ben', en: "I'm from Canada. What do you do?", es: 'Soy de Canadá. ¿A qué te dedicas?' },
      { who: 'You', en: "I'm a graphic designer. Where do you work?", es: 'Soy diseñadora gráfica. ¿Dónde trabajas?' },
      { who: 'Ben', en: 'I work at a hotel. Why are you in Toronto?', es: 'Trabajo en un hotel. ¿Por qué estás en Toronto?' },
      { who: 'You', en: "I'm taking an English course. Which part of the city do you live in?", es: 'Estoy haciendo un curso de inglés. ¿En qué parte de la ciudad vives?' },
      { who: 'Ben', en: 'Downtown, near the lake.', es: 'En el centro, cerca del lago.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Where you live?', 'Where do you live?', 'Where live you?'], answer: 1, explain: 'Q + do + you + live.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Where does she works?', 'Where does she work?', 'Where she work?'], answer: 1, explain: 'does + verbo base.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['From where are you?', 'Where are you from?', 'Where you are from?'], answer: 1, explain: 'from al final.' },
    { type: 'fill', q: 'What time ___ the class start?', answers: ['does'], explain: 'the class = it → does.' },
    { type: 'fill', q: 'What ___ you doing? (presente continuo)', answers: ['are'], explain: 'are + -ing.' },
    { type: 'fill', q: '___ phone is this? (de quién)', answers: ['Whose'], explain: 'Whose.' },
    { type: 'order', words: ['you', 'do', 'What', 'do'], answer: 'What do you do', explain: 'What do you do?' },
    { type: 'order', words: ['is', 'about', 'What', 'it'], answer: 'What is it about', explain: 'about al final.' },
    { type: 'translate', dir: 'es-en', q: '¿Con quién hablas?', answers: ['Who are you talking to?', 'Who are you talking with?', 'Who do you talk to?'], explain: 'to al final.' },
    { type: 'speak', say: 'Where are you from? What do you do?', es: '¿De dónde eres? ¿A qué te dedicas? (tono que baja al final)' }
  ],
  test: [
    { type: 'mc', q: '"What do you do?" pregunta por…', options: ['tu trabajo', 'lo que haces ahora', 'tu comida favorita'], answer: 0, explain: 'Profesión.' },
    { type: 'mc', q: 'En "What can you cook?", el auxiliar es…', options: ['what', 'can', 'cook'], answer: 1, explain: 'can.' },
    { type: 'mc', q: 'Entre dos colores concretos:', options: ['What color, red or blue?', 'Which color, red or blue?', 'Who color?'], answer: 1, explain: 'Which = opciones concretas.' },
    { type: 'mc', q: 'En una pregunta wh-, el tono al final…', options: ['sube', 'baja', 'no cambia'], answer: 1, explain: 'Baja ↘.' },
    { type: 'listen', say: 'Where does she work?', options: ['Where does she work?', 'Where is she walking?', 'Where does she walk?'], answer: 0, explain: 'work /wɜrk/.' },
    { type: 'fix', q: 'Corrige: "Where you are going?"', answers: ['Where are you going?', 'Where are you going'], explain: 'are antes de you.' },
    { type: 'fix', q: 'Corrige: "What time the store opens?"', answers: ['What time does the store open?', 'What time does the store open'], explain: 'does + open.' },
    { type: 'fix', q: 'Corrige: "Why you are sad?"', answers: ['Why are you sad?', 'Why are you sad'], explain: 'are + you.' },
    { type: 'translate', dir: 'es-en', q: '¿Dónde vive tu hermana?', answers: ['Where does your sister live?', 'Where does your sister live'], explain: 'does + live.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué estás buscando?', answers: ['What are you looking for?', 'What are you looking for'], explain: 'for al final.' }
  ],
  summary: {
    rules: ['QASI: palabra + auxiliar + sujeto + verbo base.', 'be es su propio auxiliar: Where is…?', 'does + verbo sin -s.', 'Preposición al final: Where are you from?'],
    avoid: ['"Where you live?"', '"Where does she works?"', '"From where are you?"'],
    remember: 'Sin auxiliar no hay pregunta.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Questions', url: 'https://dictionary.cambridge.org/grammar/british-grammar/questions' },
    { name: 'Cambridge Dictionary — Questions: wh-questions', url: 'https://dictionary.cambridge.org/grammar/british-grammar/questions-wh-questions' }
  ],
  verification: 'Orden de palabras en preguntas y entonación contrastados con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
