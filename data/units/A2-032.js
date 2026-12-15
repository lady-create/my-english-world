export default {
  id: 'A2-032',
  objective: 'Hablar de experiencias de vida con el Present Perfect, ever y never: Have you ever…? / I\'ve never…, y añadir veces (once, twice, three times).',
  learn: ['Have you ever + participio? = ¿Alguna vez has…?', "I've never + participio = Nunca he…", 'once, twice, three times, many times.', 'No se dice cuándo; si se dice, Past Simple.'],
  realLife: 'Clásico de conversaciones para conocerse: "Have you ever been to Machu Picchu?", "I\'ve never tried sushi."',
  prereq: ['A2-031 Have + Past Participle'],
  sections: [
    { type: 'grammar', title: '1. ever y never', html: `
<ul><li><b>Have you ever</b> tried ceviche? (ever = alguna vez, en preguntas)</li>
<li>Yes, I <b>have</b>. / No, I <b>haven't</b>. / No, <b>never</b>.</li>
<li>I<b>'ve never</b> flown in a helicopter. (never = nunca; ya es negativo)</li></ul>
<p>✗ <i>I haven't never…</i> — en inglés estándar se usa <b>una sola</b> negación.</p>
<p>ever y never van <b>entre have y el participio</b>.</p>` },
    { type: 'grammar', title: '2. Cuántas veces', html: `
<p><b>once</b> (una vez), <b>twice</b> (dos veces), <b>three times</b>, <b>many times</b>, <b>a few times</b>:</p>
<p>I've been to Cusco <b>twice</b>. She's seen that movie <b>three times</b>.</p>
<p>Si das <b>detalles</b> de cuándo pasó, cambia a Past Simple: <i>I've been to Cusco twice. I <b>went</b> there <b>last year</b> with my family.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'ever', es: 'alguna vez', sounds: 'É-ver', ipa: 'ˈɛvər', ex: 'Have you ever been to Brazil?', exEs: '¿Alguna vez has estado en Brasil?', notes: 'En preguntas.' },
      { en: 'never', es: 'nunca', sounds: 'NÉ-ver', ipa: 'ˈnɛvər', ex: "I've never seen snow.", exEs: 'Nunca he visto nieve.', notes: 'Sin otra negación.' },
      { en: 'once', es: 'una vez', sounds: 'uans', ipa: 'wʌns', ex: "I've been there once.", exEs: 'He estado allí una vez.', notes: '¡Empieza con /w/!' },
      { en: 'twice', es: 'dos veces', sounds: 'tuais', ipa: 'twaɪs', ex: "She's called twice.", exEs: 'Ha llamado dos veces.', notes: '' },
      { en: 'try → tried', es: 'probar', sounds: 'traid', ipa: 'traɪd', ex: 'Have you ever tried guinea pig?', exEs: '¿Alguna vez has probado cuy?', notes: '' },
      { en: 'fly → flew → flown', es: 'volar', sounds: 'floun', ipa: 'floʊn', ex: "I've never flown.", exEs: 'Nunca he volado.', notes: '' }
    ] },
    { type: 'pron', title: '4. once y twice', html: '<p>Cuidado: <b>once</b> se pronuncia /wʌns/, como "uans", no como el número español "once".</p>', items: [{ en: 'once', ipa: 'wʌns' }, { en: 'twice', ipa: 'twaɪs' }, { en: 'Have you ever…?', ipa: 'həv jə ˈɛvər' }] },
    { type: 'secrets', items: [
      { t: 'Haz la pregunta y luego pasa al pasado', d: 'Patrón natural: "Have you ever been to Arequipa?" — "Yes, I have." — "When did you go?" — "I went in 2022." Present Perfect para abrir; Past Simple para los detalles.' },
      { t: 'never ≠ not ever', d: '"I haven\'t ever" existe pero es menos frecuente; "I\'ve never" es la forma habitual.' }
    ] },
    { type: 'dialogue', title: '5. ¿Alguna vez…?', lines: [
      { who: 'Sam', en: 'Have you ever tried ceviche?', es: '¿Alguna vez has probado el ceviche?' },
      { who: 'Jordan', en: "Of course! I'm Peruvian! Have you ever been to Peru?", es: '¡Claro! ¡Soy peruana! ¿Alguna vez has estado en Perú?' },
      { who: 'Sam', en: "No, never. But I've been to Chile twice.", es: 'No, nunca. Pero he estado en Chile dos veces.' },
      { who: 'Jordan', en: 'When did you go?', es: '¿Cuándo fuiste?' },
      { who: 'Sam', en: 'I went in 2019 and in 2023.', es: 'Fui en 2019 y en 2023.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'Have you ___ been to Mexico? (alguna vez)', answers: ['ever'], explain: 'ever.' },
    { type: 'fill', q: "I've ___ seen snow. (nunca)", answers: ['never'], explain: 'never.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I haven't never eaten sushi.", "I've never eaten sushi."], answer: 1, explain: 'Una sola negación.' },
    { type: 'mc', q: '"dos veces" (forma más común) →', options: ['second time', 'twice'], answer: 1, explain: 'twice.' },
    { type: 'listen', say: 'once', options: ['once', 'ones', 'one'], answer: 0, explain: '/wʌns/.' },
    { type: 'order', words: ['ever', 'you', 'Have', 'flown'], answer: 'Have you ever flown', explain: 'Have + S + ever + participio.' },
    { type: 'speak', say: "Have you ever been to Cusco? — Yes, I have. I went there last year.", es: '¿Has estado en Cusco? — Sí. Fui el año pasado.' }
  ],
  test: [
    { type: 'mc', q: 'Have you ever ___ a horse?', options: ['rode', 'ridden', 'ride'], answer: 1, explain: 'ride–rode–ridden.' },
    { type: 'mc', q: '"Have you ever been to Spain?" — No:', options: ["No, I haven't.", "No, I didn't."], answer: 0, explain: "haven't." },
    { type: 'mc', q: 'Con detalle de tiempo: "I ___ to Lima in 2020."', options: ["'ve been", 'went'], answer: 1, explain: 'Fecha → Past Simple.' },
    { type: 'mc', q: 'Posición de never:', options: ["I've never tried it.", 'I never have tried it.'], answer: 0, explain: 'have + never + participio.' },
    { type: 'fill', q: "She's read that book ___. (dos veces)", answers: ['twice', 'two times'], explain: 'twice.' },
    { type: 'fill', q: "I've been there ___. (una vez)", answers: ['once', 'one time'], explain: 'once.' },
    { type: 'fill', q: 'Have you ever ___ (try) Peruvian food?', answers: ['tried'], explain: 'tried.' },
    { type: 'fix', q: 'Corrige: "Did you ever been to Cusco?"', answers: ['Have you ever been to Cusco?', 'Have you ever been to Cusco'], explain: 'Have you ever…?' },
    { type: 'fix', q: 'Corrige: "I have never flew."', answers: ['I have never flown', "I've never flown"], explain: 'flown.' },
    { type: 'translate', dir: 'es-en', q: 'Nunca he visto el mar.', answers: ["I've never seen the sea", 'I have never seen the sea', "I've never seen the ocean", 'I have never seen the ocean'], explain: 'never + seen.' }
  ],
  summary: { rules: ['Have you ever + participio?', "I've never + participio.", 'once, twice, three times.', 'Detalles de cuándo → Past Simple.'], avoid: ["haven't never", 'Did you ever been…?'], remember: 'once suena /wʌns/.' },
  sources: [
    { name: 'British Council LearnEnglish — Present perfect', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Uso para experiencias con ever/never contrastado con British Council ("Have you ever tried sushi?", "I\'ve never flown in a helicopter"). Las notas sobre "haven\'t ever" y el patrón Present Perfect → Past Simple son generales, no contrastadas con una fuente concreta en esta sesión.'
};
