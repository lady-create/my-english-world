export default {
  id: 'A1-082',
  objective: 'Distinguir y formar preguntas de sujeto (Who lives here?) y de objeto (Who do you live with?) con who y what.',
  learn: [
    'Pregunta de objeto: lleva do/does (Who do you love? → I love Ana).',
    'Pregunta de sujeto: NO lleva do/does, y el verbo va con -s en presente (Who loves Ana? → Tom loves Ana).',
    'Funciona igual con what: What happens? / What do you want?',
    'Cómo saber cuál usar: ¿la respuesta es el sujeto o el objeto?'
  ],
  realLife: 'Para preguntar quién hizo o hace algo ("Who wants coffee?", "What happens next?") sin añadir un do que suena raro.',
  prereq: ['A1-081 Question Word Order'],
  sections: [
    { type: 'grammar', title: '1. Sujeto vs. objeto', html: `
<p>Oración: <b>Tom</b> (sujeto) <b>calls</b> (verbo) <b>Ana</b> (objeto).</p>
<table class="t"><tr><th>Preguntamos por…</th><th>Pregunta</th><th>Respuesta</th></tr>
<tr><td>el <b>objeto</b> (a quién llama)</td><td>Who <b>does</b> Tom <b>call</b>?</td><td>He calls <b>Ana</b>.</td></tr>
<tr><td>el <b>sujeto</b> (quién llama)</td><td>Who <b>calls</b> Ana?</td><td><b>Tom</b> does.</td></tr></table>
<p>En la pregunta de <b>sujeto</b>, <i>who</i> ocupa el lugar del sujeto. Por eso el orden es el mismo que en una afirmación y <b>no se usa do/does</b>. El verbo va en tercera persona: <i>Who <b>lives</b> here?</i> (no ✗ Who live here?).</p>` },
    { type: 'grammar', title: '2. Con what y con otros tiempos', html: `
<table class="t"><tr><th>Sujeto (sin do)</th><th>Objeto (con do)</th></tr>
<tr><td>What <b>happens</b> at the end?</td><td>What <b>do</b> you <b>want</b>?</td></tr>
<tr><td>Who <b>wants</b> coffee?</td><td>Who <b>do</b> you <b>work</b> with?</td></tr>
<tr><td>Who <b>is</b> calling? (be)</td><td>Who <b>are</b> you calling?</td></tr>
<tr><td>Who <b>can</b> help me?</td><td>Who <b>can</b> I ask?</td></tr></table>
<p>Con <b>be</b> y <b>can</b> la diferencia se ve en el orden: <i>Who is calling?</i> (sujeto) vs. <i>Who are you calling?</i> (objeto).</p>
<p><b>Truco:</b> responde mentalmente. Si la respuesta "rellena" el sujeto (Tom calls…), no uses do.</p>` },
    { type: 'vocab', title: '3. Preguntas de sujeto frecuentes', items: [
      { en: 'Who wants…?', es: '¿Quién quiere…?', sounds: 'ju UÁNTS', ipa: 'ˈhu ˈwɑnts', ex: 'Who wants pizza?', exEs: '¿Quién quiere pizza?', notes: 'wants con -s.' },
      { en: 'Who lives…?', es: '¿Quién vive…?', sounds: 'ju LÍVZ', ipa: 'ˈhu ˈlɪvz', ex: 'Who lives in that house?', exEs: '¿Quién vive en esa casa?', notes: '' },
      { en: 'Who knows…?', es: '¿Quién sabe…?', sounds: 'ju NÓUZ', ipa: 'ˈhu ˈnoʊz', ex: 'Who knows the answer?', exEs: '¿Quién sabe la respuesta?', notes: 'Clásico en clase.' },
      { en: 'What happens…?', es: '¿Qué pasa…?', sounds: 'wat JÆ-penz', ipa: 'ˈwʌt ˈhæpənz', ex: 'What happens if I press this?', exEs: '¿Qué pasa si aprieto esto?', notes: 'happen = pasar, ocurrir.' },
      { en: "What's happening?", es: '¿Qué está pasando?', sounds: 'wats JÆ-pe-ning', ipa: 'ˈwʌts ˈhæpənɪŋ', ex: "What's happening outside?", exEs: '¿Qué pasa afuera?', notes: 'Presente continuo.' },
      { en: 'Who is calling?', es: '¿Quién llama?', sounds: 'ju iz KÓ-ling', ipa: 'ˈhu ɪz ˈkɔlɪŋ', ex: 'Who is calling, please?', exEs: '¿De parte de quién?', notes: 'Al teléfono.' },
      { en: 'Who can…?', es: '¿Quién puede…?', sounds: 'ju kn', ipa: 'ˈhu kən', ex: 'Who can help me with this?', exEs: '¿Quién me puede ayudar con esto?', notes: '' },
      { en: 'What makes you…?', es: '¿Qué te hace…?', sounds: 'wat MÉIKS yu', ipa: 'ˈwʌt ˈmeɪks ju', ex: 'What makes you happy?', exEs: '¿Qué te hace feliz?', notes: 'Pregunta de sujeto con what.' },
      { en: 'Who do you…?', es: '¿A quién / Con quién (tú)…?', sounds: 'ju du yu', ipa: 'ˈhu də ju', ex: 'Who do you live with?', exEs: '¿Con quién vives?', notes: 'Objeto: con do.' },
      { en: 'What do you…?', es: '¿Qué (tú)…?', sounds: 'wa-ra-yu', ipa: 'ˈwʌt də ju', ex: 'What do you need?', exEs: '¿Qué necesitas?', notes: 'Objeto: con do.' },
      { en: 'happen', es: 'pasar, suceder', sounds: 'JÆ-pen', ipa: 'ˈhæpən', ex: 'It happens every day.', exEs: 'Pasa todos los días.', notes: 'No lleva objeto.' },
      { en: 'Who else…?', es: '¿Quién más…?', sounds: 'ju ÉLS', ipa: 'ˈhu ˈɛls', ex: 'Who else is coming?', exEs: '¿Quién más viene?', notes: 'else = más, otro.' }
    ] },
    { type: 'pron', title: '4. Who: w muda', html: `<p>En <i>who</i>, <i>whose</i> y <i>whom</i> la <b>w</b> no se pronuncia: /hu/. En cambio, en <i>what, where, which, why</i> se pronuncia /w/.</p>`,
      items: [{ en: 'who', ipa: 'hu' }, { en: 'Who wants coffee?', ipa: 'ˈhu ˈwɑnts ˈkɔfi' }, { en: 'Who do you live with?', ipa: 'ˈhu də ju ˈlɪv wɪð' }, { en: 'What happens next?', ipa: 'ˈwʌt ˈhæpənz ˈnɛkst' }] },
    { type: 'secrets', items: [
      { t: '✗ What does happen?', d: 'Error típico: "What does happen?" suena enfático o raro. Lo normal: "What happens?". happen casi siempre va en preguntas de sujeto.' },
      { t: 'Who is it?', d: 'Cuando tocan la puerta: "Who is it?" (¿Quién es?). Respuesta: "It\'s me!" o "It\'s the delivery guy."' },
      { t: 'Whom', d: 'En inglés formal o escrito verás "Whom do you…?" para el objeto. En la conversación normal todos dicen who.' },
      { t: 'Respuestas cortas', d: 'A una pregunta de sujeto se responde con el sujeto + auxiliar: "Who wants coffee?" — "I do!" / "Who can drive?" — "Maria can."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: organizando la oficina', lines: [
      { who: 'Manager', en: 'OK, team. Who wants coffee?', es: 'Bien, equipo. ¿Quién quiere café?' },
      { who: 'All', en: 'I do! Me too!', es: '¡Yo! ¡Yo también!' },
      { who: 'Manager', en: 'Who can go to the café?', es: '¿Quién puede ir a la cafetería?' },
      { who: 'You', en: 'I can. What do you want?', es: 'Yo puedo. ¿Qué quieren?' },
      { who: 'Manager', en: 'A latte for me. And who knows the Wi-Fi password? Our visitor needs it.', es: 'Un latte para mí. ¿Y quién sabe la contraseña del wifi? Nuestra visita la necesita.' },
      { who: 'Leo', en: 'I know it. Who do I send it to?', es: 'Yo la sé. ¿A quién se la envío?' },
      { who: 'Manager', en: "To Ms. Park. Thanks, everyone!", es: 'A la señora Park. ¡Gracias a todos!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Tom loves Ana." Pregunta por Tom:', options: ['Who does love Ana?', 'Who loves Ana?', 'Who love Ana?'], answer: 1, explain: 'Sujeto → sin do, verbo con -s.' },
    { type: 'mc', q: '"Tom loves Ana." Pregunta por Ana:', options: ['Who does Tom love?', 'Who loves Tom?', 'Who Tom loves?'], answer: 0, explain: 'Objeto → does + love.' },
    { type: 'mc', q: '¿Cuál es natural?', options: ['What does happen next?', 'What happens next?', 'What happen next?'], answer: 1, explain: 'happens (sujeto).' },
    { type: 'fill', q: 'Who ___ the answer? (know, presente)', answers: ['knows'], explain: 'Sujeto → knows.' },
    { type: 'fill', q: 'Who ___ you live with?', answers: ['do'], explain: 'Objeto → do.' },
    { type: 'fill', q: 'What ___ you happy? (make, presente)', answers: ['makes'], explain: 'Sujeto → makes.' },
    { type: 'match', pairs: [['Who wants pizza?', '¿Quién quiere pizza?'], ['Who do you call?', '¿A quién llamas?'], ['What happens?', '¿Qué pasa?'], ['Who else is coming?', '¿Quién más viene?']], explain: 'Sujeto y objeto.' },
    { type: 'order', words: ['in', 'Who', 'house', 'lives', 'that'], answer: 'Who lives in that house', explain: 'Sujeto: Who + verbo.' },
    { type: 'translate', dir: 'es-en', q: '¿Quién quiere café?', answers: ['Who wants coffee?', 'Who wants coffee', 'Who wants some coffee?'], explain: 'Who wants…?' },
    { type: 'speak', say: 'Who wants coffee? — I do!', es: '¿Quién quiere café? — ¡Yo!' }
  ],
  test: [
    { type: 'mc', q: '"Who is calling?" pregunta…', options: ['a quién llamas', 'quién llama', 'cuándo llama'], answer: 1, explain: 'Sujeto.' },
    { type: 'mc', q: '"Who are you calling?" pregunta…', options: ['a quién llamas', 'quién te llama', 'por qué llamas'], answer: 0, explain: 'Objeto.' },
    { type: 'mc', q: '"Who can drive?" — Respuesta corta:', options: ['Maria can.', 'Maria does.', 'Yes, she can.'], answer: 0, explain: 'Sujeto + can.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Who live here?', 'Who lives here?', 'Who does live here?'], answer: 1, explain: 'Who + lives.' },
    { type: 'listen', say: 'Who do you live with?', options: ['Who do you live with?', 'Who lives with you?', 'Who do you leave with?'], answer: 0, explain: 'Objeto: con do.' },
    { type: 'fill', q: 'Who ___ Spanish here? (speak, presente)', answers: ['speaks'], explain: 'speaks.' },
    { type: 'fill', q: 'What ___ you need? (objeto)', answers: ['do'], explain: 'do.' },
    { type: 'fix', q: 'Corrige: "Who does want ice cream?"', answers: ['Who wants ice cream?', 'Who wants ice cream'], explain: 'Sujeto → wants.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué te hace feliz?', answers: ['What makes you happy?', 'What makes you happy'], explain: 'What makes…?' },
    { type: 'translate', dir: 'es-en', q: '¿Con quién trabajas?', answers: ['Who do you work with?', 'Who do you work with', 'Whom do you work with?'], explain: 'Objeto + with al final.' }
  ],
  summary: {
    rules: ['Objeto: Who/What + do/does + sujeto + verbo?', 'Sujeto: Who/What + verbo (-s)?', 'Con be/can, mira el orden: Who is calling? / Who are you calling?', 'happen casi siempre en pregunta de sujeto.'],
    avoid: ['"Who does want…?"', '"Who live here?"', '"What does happen?"'],
    remember: 'Si preguntas por quién HACE la acción, no uses do.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Questions: interrogative pronouns (what, who)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/questions-interrogative-pronouns-what-who' },
    { name: 'Cambridge Dictionary — Who, whom', url: 'https://dictionary.cambridge.org/grammar/british-grammar/who-whom' }
  ],
  verification: 'Preguntas de sujeto y de objeto contrastadas con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
