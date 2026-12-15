export default {
  id: 'A1-004',
  objective: 'Formar oraciones negativas en Present Simple con don\'t y doesn\'t: I don\'t smoke, she doesn\'t eat meat.',
  learn: [
    'La estructura: sujeto + don\'t / doesn\'t + verbo en forma base.',
    'Que con doesn\'t el verbo pierde la -s (she doesn\'t work, no "she doesn\'t works").',
    'Las formas completas (do not, does not) y cuándo se usan.',
    'La diferencia entre la negativa de TO BE (isn\'t) y la de los demás verbos (doesn\'t).'
  ],
  realLife: 'Para decir lo que no haces, lo que no te gusta y lo que no tienes: "No como carne", "No tengo carro", "No me gusta el frío".',
  prereq: ['A1-002 Third Person -s: Spelling', 'A0 TO BE: negativa'],
  sections: [
    { type: 'text', title: '1. El verbo auxiliar DO', html: `
<p>En español basta con poner "no" delante del verbo: "No trabajo". En inglés, los verbos normales <b>no pueden negarse solos</b>. Necesitan un ayudante, el auxiliar <b>do</b>, que aquí no significa "hacer": solo sirve para llevar la negación.</p>
<table class="t"><tr><th>Sujeto</th><th>Auxiliar + not</th><th>Verbo (forma base)</th><th>Traducción</th></tr>
<tr><td>I / You / We / They</td><td><b>don't</b> (do not)</td><td>work</td><td>No trabajo / trabajas / trabajamos / trabajan</td></tr>
<tr><td>He / She / It</td><td><b>doesn't</b> (does not)</td><td>work</td><td>No trabaja</td></tr></table>
<p>"I no work" o "I not work" son incorrectos. Siempre: <i>I <b>don't</b> work.</i></p>` },
    { type: 'grammar', title: '2. La -s se muda al auxiliar', html: `
<p>En la afirmativa, la tercera persona lleva -s en el verbo: <i>She works.</i> En la negativa, esa -s <b>pasa a does</b> y el verbo vuelve a su forma base:</p>
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th></tr>
<tr><td>She work<b>s</b> on Sundays.</td><td>She doe<b>s</b>n't work on Sundays.</td></tr>
<tr><td>He ha<b>s</b> a car.</td><td>He doe<b>s</b>n't have a car.</td></tr>
<tr><td>It rain<b>s</b> a lot here.</td><td>It doe<b>s</b>n't rain a lot here.</td></tr></table>
<p>Una sola marca de tercera persona por verbo: <i>She doesn't <b>works</b></i> ✗ → <i>She doesn't <b>work</b></i> ✓.</p>
<p><b>¿Contracción o forma completa?</b> Al hablar y en mensajes se usan casi siempre <i>don't / doesn't</i>. <i>Do not / does not</i> aparecen en textos formales, instrucciones (<i>Do not touch</i>) o para dar énfasis.</p>
<p><b>¡No mezcles con TO BE!</b> Con <i>am/is/are</i> la negación va directamente detrás: <i>She <b>isn't</b> tired.</i> Con los demás verbos se usa do: <i>She <b>doesn't</b> sleep well.</i> "She doesn't tired" y "She isn't work" son incorrectos.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "don't", es: 'no (con I, you, we, they)', sounds: 'dóunt', ipa: 'doʊnt', ex: "I don't eat meat.", exEs: 'No como carne.', notes: 'La t final a menudo casi no se oye: "I dóun know".' },
      { en: "doesn't", es: 'no (con he, she, it)', sounds: 'DÁsent', ipa: 'ˈdʌzənt', ex: "He doesn't drive.", exEs: 'Él no maneja.', notes: 'Primera sílaba como "does" /dʌz/, no "dóus".' },
      { en: 'smoke', es: 'fumar', sounds: 'smóuk', ipa: 'smoʊk', ex: "My parents don't smoke.", exEs: 'Mis padres no fuman.', notes: 'Sin "e" delante: /sm/.' },
      { en: 'meat', es: 'carne', sounds: 'mít', ipa: 'mit', ex: "She doesn't eat meat. She's vegetarian.", exEs: 'No come carne. Es vegetariana.', notes: 'Suena igual que meet (conocer a alguien).' },
      { en: 'drive', es: 'manejar, conducir', sounds: 'dráiv', ipa: 'draɪv', ex: "I don't drive to work.", exEs: 'No voy en carro al trabajo.', notes: 'drive to work = ir al trabajo manejando.' },
      { en: 'understand', es: 'entender', sounds: 'ander-STÁND', ipa: 'ˌʌndərˈstænd', ex: "Sorry, I don't understand.", exEs: 'Perdón, no entiendo.', notes: 'Una de las frases más útiles del idioma.' },
      { en: 'need', es: 'necesitar', sounds: 'níd', ipa: 'nid', ex: "We don't need a taxi.", exEs: 'No necesitamos un taxi.', notes: 'Vocal larga /i/.' },
      { en: 'want', es: 'querer (desear)', sounds: 'uánt', ipa: 'wɑnt', ex: "He doesn't want coffee.", exEs: 'Él no quiere café.', notes: 'want = querer algo. Para "querer a alguien" se usa love.' },
      { en: 'know', es: 'saber; conocer', sounds: 'nóu', ipa: 'noʊ', ex: "I don't know.", exEs: 'No sé.', notes: 'La k es muda. "I don\'t know" se reduce mucho al hablar rápido: "I dunno".' },
      { en: 'cold weather', es: 'el clima frío, el frío', sounds: 'kóuld UÉ-der', ipa: 'koʊld ˈwɛðər', ex: "I don't like cold weather.", exEs: 'No me gusta el frío.', notes: 'weather /ð/ como la d suave de "cada".' }
    ] },
    { type: 'pron', title: '4. Pronunciación: el acento va en la negación', html: `<p>En la negativa, <i>don't</i> y <i>doesn't</i> suelen llevar acento, porque son la información importante. Escucha y repite.</p>`,
      items: [{ en: "I don't know.", ipa: 'aɪ ˈdoʊnt ˈnoʊ' }, { en: "She doesn't drive.", ipa: 'ʃi ˈdʌzənt ˈdraɪv' }, { en: "We don't eat meat.", ipa: 'wi ˈdoʊnt it ˈmit' }, { en: "Sorry, I don't understand.", ipa: 'ˈsɑri aɪ ˈdoʊnt ˌʌndərˈstænd' }] },
    { type: 'secrets', items: [
      { t: 'La frase salvavidas', d: '"Sorry, I don\'t understand. Can you repeat that, please?" Apréndela de memoria: te salva en cualquier conversación.' },
      { t: 'Do: el ayudante invisible', d: 'En la afirmativa do está escondido. Por eso aparece en la negativa y en las preguntas, y nunca junto a am/is/are.' },
      { t: 'Doble negación, no', d: 'En español decimos "No sé nada". En inglés estándar hay una sola negación: I don\'t know anything (no "I don\'t know nothing"). La doble negación existe en algunas variedades coloquiales, pero se considera incorrecta en el inglés estándar.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una cena', lines: [
      { who: 'Host', en: 'Do you want some chicken?', es: '¿Quieres un poco de pollo?' },
      { who: 'You', en: "No, thank you. I don't eat meat.", es: 'No, gracias. No como carne.' },
      { who: 'Host', en: 'Oh! And your husband?', es: '¡Ah! ¿Y tu esposo?' },
      { who: 'You', en: "He eats meat, but he doesn't like spicy food.", es: 'Él sí come carne, pero no le gusta la comida picante.' },
      { who: 'Host', en: "No problem. The chicken isn't spicy.", es: 'No hay problema. El pollo no es picante.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ eat meat.', options: ["doesn't", "don't", 'no'], answer: 1, explain: "I + don't." },
    { type: 'mc', q: 'She ___ drive.', options: ["don't", "doesn't", "isn't"], answer: 1, explain: "she + doesn't + verbo." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["He doesn't works here.", "He doesn't work here.", "He don't work here."], answer: 1, explain: "Con doesn't, el verbo va sin -s." },
    { type: 'fill', q: 'We ___ (not / need) a taxi.', answers: ["don't need", 'do not need'], explain: "we don't need." },
    { type: 'fill', q: 'My brother ___ (not / have) a car.', answers: ["doesn't have", 'does not have'], explain: "doesn't have (no has)." },
    { type: 'fix', q: 'Corrige: "I no understand."', answers: ["I don't understand", 'I do not understand'], explain: "I don't understand." },
    { type: 'mc', q: 'She ___ tired. (TO BE)', options: ["doesn't", "isn't", "don't"], answer: 1, explain: "tired va con TO BE: she isn't tired." },
    { type: 'order', words: ["don't", 'I', 'cold', 'like', 'weather'], answer: "I don't like cold weather", explain: "Sujeto + don't + verbo + objeto." },
    { type: 'translate', dir: 'es-en', q: 'No sé.', answers: ["I don't know", 'I do not know'], explain: "I don't know." },
    { type: 'speak', say: "Sorry, I don't understand. She doesn't eat meat.", es: 'Perdón, no entiendo. Ella no come carne.' }
  ],
  test: [
    { type: 'mc', q: 'They ___ live here.', options: ["doesn't", "don't", "aren't"], answer: 1, explain: "they don't live." },
    { type: 'mc', q: 'It ___ rain much in Lima.', options: ["don't", "doesn't", "isn't"], answer: 1, explain: "it doesn't rain." },
    { type: 'mc', q: 'My parents ___ smoke.', options: ["don't", "doesn't", 'no'], answer: 0, explain: "my parents = they → don't." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["She doesn't has a car.", "She doesn't have a car.", "She hasn't a car."], answer: 1, explain: "doesn't + have. (She hasn't got a car es británico; lo verás en A1-032.)" },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'm not hungry.", "I don't hungry.", "I not hungry."], answer: 0, explain: 'hungry va con TO BE: I\'m not hungry.' },
    { type: 'fill', q: 'He ___ (not / want) coffee.', answers: ["doesn't want", 'does not want'], explain: "doesn't want." },
    { type: 'fill', q: 'You ___ (not / understand) me.', answers: ["don't understand", 'do not understand'], explain: "you don't understand." },
    { type: 'fix', q: 'Corrige: "My sister don\'t work."', answers: ["My sister doesn't work", 'My sister does not work'], explain: "my sister = she → doesn't." },
    { type: 'translate', dir: 'es-en', q: 'Mis padres no fuman.', answers: ["My parents don't smoke", 'My parents do not smoke'], explain: "don't smoke." },
    { type: 'translate', dir: 'es-en', q: 'Él no maneja.', answers: ["He doesn't drive", 'He does not drive'], explain: "doesn't drive." },
    { type: 'translate', dir: 'en-es', q: "She doesn't like cold weather.", answers: ['No le gusta el frío', 'A ella no le gusta el frío', 'No le gusta el clima frío', 'A ella no le gusta el clima frío'], explain: "doesn't like = no le gusta." }
  ],
  summary: {
    rules: ["I/you/we/they + don't + verbo base.", "he/she/it + doesn't + verbo base (sin -s).", "TO BE se niega solo: isn't, aren't, I'm not.", "do not / does not: formal o enfático."],
    avoid: ['"I no work" / "I not work".', '"She doesn\'t works".', '"She doesn\'t tired" (es isn\'t).'],
    remember: "La -s de la tercera persona se muda a doesn't."
  },
  sources: [
    { name: 'Cambridge Dictionary — Present simple: negatives', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-simple-i-work' },
    { name: 'British Council LearnEnglish — Present simple', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-simple' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
