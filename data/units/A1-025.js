export default {
  id: 'A1-025',
  objective: 'Reconocer los verbos de estado (stative verbs), que normalmente no se usan en -ing: like, want, need, know, understand, believe, have (poseer).',
  learn: [
    'Qué es un verbo de estado y por qué no va en Continuous.',
    'Los grupos principales: gustos, deseos, mente, posesión y sentidos.',
    'Que algunos verbos tienen doble significado: have (tener vs. comer), think (opinar vs. pensar).',
    'Por qué el famoso "I\'m lovin\' it" es una excepción publicitaria.'
  ],
  realLife: '"I\'m wanting a coffee" o "I\'m knowing the answer" suenan raros a un nativo. Evitar estos errores hace que tu inglés suene mucho más correcto.',
  prereq: ['A1-024 Present Simple vs. Present Continuous'],
  sections: [
    { type: 'text', title: '1. Acciones y estados', html: `
<p>Los verbos de <b>acción</b> describen algo que pasa y puede empezar y terminar: <i>run, eat, write</i>. Los verbos de <b>estado</b> describen una situación, una opinión o un sentimiento: <i>know, like, want</i>. Los verbos de estado <b>normalmente no se usan en -ing</b>, aunque hablemos de "ahora":</p>
<p>✓ <i>I <b>want</b> a coffee now.</i> ✗ <i>I'm wanting a coffee now.</i><br>
✓ <i>Do you <b>understand</b> me?</i> ✗ <i>Are you understanding me?</i></p>
<table class="t"><tr><th>Grupo</th><th>Verbos</th></tr>
<tr><td>Gustos y sentimientos</td><td>like, love, hate, prefer</td></tr>
<tr><td>Deseos y necesidades</td><td>want, need</td></tr>
<tr><td>Mente</td><td>know, understand, believe, remember, forget, mean, think (= opinar)</td></tr>
<tr><td>Posesión</td><td>have (= poseer), own, belong</td></tr>
<tr><td>Sentidos y apariencia</td><td>see, hear, smell, taste, seem, look (= parecer)</td></tr></table>` },
    { type: 'grammar', title: '2. Verbos con doble personalidad', html: `
<p>Algunos verbos son de estado con un significado y de acción con otro:</p>
<table class="t"><tr><th>Verbo</th><th>Estado (sin -ing)</th><th>Acción (con -ing posible)</th></tr>
<tr><td>have</td><td><i>I <b>have</b> a car.</i> (poseer)</td><td><i>I'm <b>having</b> lunch.</i> (comer) · <i>We're having fun.</i></td></tr>
<tr><td>think</td><td><i>I <b>think</b> it's a good idea.</i> (opinar)</td><td><i>I'm <b>thinking</b> about my vacation.</i> (pensar en algo)</td></tr>
<tr><td>see</td><td><i>I <b>see</b> the ocean.</i> (ver, percibir)</td><td><i>I'm <b>seeing</b> the doctor at 5.</i> (reunirse con)</td></tr>
<tr><td>taste</td><td><i>This soup <b>tastes</b> great.</i> (tener sabor)</td><td><i>The chef is <b>tasting</b> the soup.</i> (probar)</td></tr></table>
<p><b>¿Y "I'm lovin' it"?</b> Es un eslogan publicitario que rompe la regla a propósito para sonar emocional y moderno. En el habla informal actual se oyen algunos usos así (<i>I'm loving this weather!</i>), con un matiz de entusiasmo del momento. Pero en un examen o un texto formal, usa la forma simple.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'want', es: 'querer, desear', sounds: 'uánt', ipa: 'wɑnt', ex: 'I want a coffee, please.', exEs: 'Quiero un café, por favor.', notes: 'Estado. Para pedir con cortesía: I\'d like (A1-058).' },
      { en: 'need', es: 'necesitar', sounds: 'níd', ipa: 'nid', ex: 'We need help right now.', exEs: 'Necesitamos ayuda ahora mismo.', notes: 'Aunque sea "ahora", va en Simple.' },
      { en: 'understand', es: 'entender', sounds: 'ander-STÁND', ipa: 'ˌʌndərˈstænd', ex: 'Do you understand the question?', exEs: '¿Entiendes la pregunta?', notes: 'Nunca "Are you understanding?" en uso normal.' },
      { en: 'believe', es: 'creer', sounds: 'bi-LÍV', ipa: 'bɪˈliv', ex: "I don't believe you!", exEs: '¡No te creo!', notes: 'Acento en la segunda sílaba.' },
      { en: 'remember', es: 'recordar, acordarse', sounds: 'ri-MÉM-ber', ipa: 'rɪˈmɛmbər', ex: "I don't remember his name.", exEs: 'No recuerdo su nombre.', notes: 'Sin pronombre: "me acuerdo" = I remember.' },
      { en: 'mean', es: 'significar; querer decir', sounds: 'mín', ipa: 'min', ex: 'What does this word mean?', exEs: '¿Qué significa esta palabra?', notes: 'Pregunta esencial para aprender.' },
      { en: 'think', es: 'creer, opinar; pensar', sounds: 'zink', ipa: 'θɪŋk', ex: "I think it's a good idea.", exEs: 'Creo que es una buena idea.', notes: 'Opinión → Simple. "Pensando en" → Continuous.' },
      { en: 'own', es: 'ser dueño de, poseer', sounds: 'óun', ipa: 'oʊn', ex: 'They own a restaurant.', exEs: 'Son dueños de un restaurante.', notes: 'owner = dueño.' },
      { en: 'seem', es: 'parecer', sounds: 'sím', ipa: 'sim', ex: 'You seem tired.', exEs: 'Pareces cansada.', notes: 'seem + adjetivo.' },
      { en: 'taste', es: 'saber (sabor); probar', sounds: 'téist', ipa: 'teɪst', ex: 'This cake tastes delicious.', exEs: 'Esta torta sabe deliciosa.', notes: 'Con adjetivo: tastes good (no "tastes well").' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p>Repite estas frases muy frecuentes. Ojo con <i>think</i> /θɪŋk/ (lengua entre los dientes), no "tink" ni "sink".</p>`,
      items: [{ en: "I think it's a good idea.", ipa: 'aɪ ˈθɪŋk ɪts ə ˈɡʊd aɪˈdiə' }, { en: 'Do you understand?', ipa: 'də jə ˌʌndərˈstænd' }, { en: 'What does this word mean?', ipa: 'ˈwʌt dəz ðɪs ˈwɜrd ˈmin' }, { en: "I don't remember.", ipa: 'aɪ ˈdoʊnt rɪˈmɛmbər' }] },
    { type: 'secrets', items: [
      { t: 'La prueba del "proceso"', d: 'Pregúntate: ¿esto es un proceso con principio y fin, o una situación de la mente o el corazón? Si es mente o corazón (saber, querer, creer, gustar), usa la forma simple.' },
      { t: 'Want, aunque sea ahora', d: 'Los hispanohablantes dicen a menudo "I\'m wanting…" porque piensan en "ahora mismo quiero". En inglés, want ya incluye el "ahora": I want water.' },
      { t: 'El caso del eslogan', d: 'Los eslóganes, canciones y redes rompen reglas a propósito. Disfrútalos, pero no los tomes como modelo para un examen.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una cafetería', lines: [
      { who: 'Barista', en: 'Hi! What do you want today?', es: '¡Hola! ¿Qué quieres hoy?' },
      { who: 'You', en: "Hmm, I'm thinking… What does 'flat white' mean?", es: 'Mmm, estoy pensando… ¿Qué significa "flat white"?' },
      { who: 'Barista', en: "It's coffee with a little milk. I think you'd like it.", es: 'Es café con un poco de leche. Creo que te gustaría.' },
      { who: 'You', en: 'OK, I believe you! One flat white, please.', es: '¡Bueno, te creo! Un flat white, por favor.' },
      { who: 'Barista', en: 'Here you go. Do you need a bag?', es: 'Aquí tienes. ¿Necesitas una bolsa?' },
      { who: 'You', en: "No, thanks. Mmm, it tastes great!", es: 'No, gracias. ¡Mmm, está muy rico!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ a coffee now.', options: ['want', "'m wanting"], answer: 0, explain: 'want es de estado.' },
    { type: 'mc', q: '___ you understand?', options: ['Are', 'Do'], answer: 1, explain: 'understand → Simple.' },
    { type: 'mc', q: "I ___ lunch right now. Can I call you later?", options: ['have', "'m having"], answer: 1, explain: 'have = comer → acción.' },
    { type: 'mc', q: 'They ___ a big house.', options: ['have', 'are having'], answer: 0, explain: 'have = poseer → estado.' },
    { type: 'mc', q: 'I ___ it\'s a good idea.', options: ['think', "'m thinking"], answer: 0, explain: 'Opinión → think.' },
    { type: 'fill', q: 'What does this word ___? (significar)', answers: ['mean'], explain: 'mean.' },
    { type: 'fill', q: 'This soup ___ (taste) delicious.', answers: ['tastes'], explain: 'tastes.' },
    { type: 'match', pairs: [['know', 'saber, conocer'], ['believe', 'creer'], ['own', 'ser dueño'], ['seem', 'parecer']], explain: 'Verbos de estado.' },
    { type: 'fix', q: 'Corrige: "I\'m knowing the answer."', answers: ['I know the answer'], explain: 'know → Simple.' },
    { type: 'speak', say: "I think it's a good idea. I don't remember his name. What does this word mean?", es: 'Creo que es una buena idea. No recuerdo su nombre. ¿Qué significa esta palabra?' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['We are needing help.', 'We need help.', 'We needing help.'], answer: 1, explain: 'need → Simple.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'm thinking about my vacation.", 'I think about my vacation now.', "I'm think about my vacation."], answer: 0, explain: 'think about = pensar en (proceso).' },
    { type: 'mc', q: 'She ___ the doctor at 5 today.', options: ['sees', "'s seeing"], answer: 1, explain: 'see = reunirse → acción.' },
    { type: 'mc', q: '¿Qué verbo NO es normalmente de estado?', options: ['believe', 'run', 'prefer'], answer: 1, explain: 'run es de acción.' },
    { type: 'mc', q: 'You ___ tired. Are you OK?', options: ['seem', 'are seeming'], answer: 0, explain: 'seem → Simple.' },
    { type: 'fill', q: 'I ___ (not / remember) his name.', answers: ["don't remember", 'do not remember'], explain: "don't remember." },
    { type: 'fill', q: 'Do you ___ (believe) me?', answers: ['believe'], explain: 'believe.' },
    { type: 'fix', q: 'Corrige: "Are you understanding me?"', answers: ['Do you understand me?', 'Do you understand me'], explain: 'Do you understand?' },
    { type: 'fix', q: 'Corrige: "This bag is belonging to Ana."', answers: ['This bag belongs to Ana', 'This bag belongs to Ana.'], explain: 'belong → Simple.' },
    { type: 'translate', dir: 'es-en', q: 'Quiero un café, por favor.', answers: ['I want a coffee, please', 'I want a coffee please', "I'd like a coffee, please", 'I would like a coffee, please'], explain: 'want (o la forma cortés I\'d like).' }
  ],
  summary: {
    rules: ['Verbos de estado (like, want, need, know, understand, believe, own…) → normalmente sin -ing.', 'have = poseer (sin -ing) / have = comer, pasarla (con -ing).', 'think = opinar (sin -ing) / think about = pensar en (con -ing).', 'Eslóganes como "I\'m lovin\' it" rompen la regla a propósito.'],
    avoid: ['"I\'m wanting…".', '"Are you understanding?"', '"I\'m knowing…".'],
    remember: 'Mente, corazón y posesión: forma simple.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Verbs: dynamic and stative', url: 'https://dictionary.cambridge.org/grammar/british-grammar/verbs-types' },
    { name: 'British Council LearnEnglish — Stative verbs', url: 'https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/stative-verbs' }
  ],
  verification: 'Clasificación contrastada con Cambridge Grammar y British Council. El uso informal de love en -ing se describe como tendencia actual, no como norma. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
