export default {
  id: 'A1-075',
  objective: 'Decir que algo es "el más …" de un grupo con superlativos cortos: the + adjetivo + -est, con sus reglas de ortografía y los irregulares best / worst / farthest.',
  learn: [
    'the + adjetivo corto + -est: the tallest, the cheapest.',
    'Mismas reglas de ortografía que el comparativo: nicest, biggest, happiest.',
    'Irregulares: good → the best, bad → the worst, far → the farthest.',
    'Completar con in + lugar/grupo (the tallest in the class) u of + periodo/grupo (the best day of my life).'
  ],
  realLife: 'Para hablar de récords y favoritos: el mejor restaurante, el día más caluroso, la montaña más alta, tu mejor amiga.',
  prereq: ['A1-071 Comparatives with -er', 'A1-073 Irregular Comparatives'],
  sections: [
    { type: 'grammar', title: '1. the + -est', html: `
<table class="t"><tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr>
<tr><td>tall</td><td>taller</td><td><b>the tallest</b></td></tr>
<tr><td>cheap</td><td>cheaper</td><td><b>the cheapest</b></td></tr>
<tr><td>nice</td><td>nicer</td><td><b>the nicest</b></td></tr>
<tr><td>big</td><td>bigger</td><td><b>the biggest</b></td></tr>
<tr><td>happy</td><td>happier</td><td><b>the happiest</b></td></tr></table>
<p>El superlativo casi siempre lleva <b>the</b>: <i>Everest is <b>the highest</b> mountain in the world.</i> También puede ir con posesivo: <i>my best friend</i>, <i>his oldest son</i>.</p>` },
    { type: 'grammar', title: '2. Irregulares y "in / of"', html: `
<table class="t"><tr><th>Base</th><th>Comparativo</th><th>Superlativo</th></tr>
<tr><td>good / well</td><td>better</td><td><b>the best</b></td></tr>
<tr><td>bad / badly</td><td>worse</td><td><b>the worst</b></td></tr>
<tr><td>far</td><td>farther / further</td><td><b>the farthest / furthest</b></td></tr></table>
<p><b>in</b> + lugares o grupos con nombre: <i>the best restaurant <b>in</b> Lima</i>, <i>the tallest <b>in</b> my family</i>.</p>
<p><b>of</b> + periodos o grupos contados: <i>the best day <b>of</b> my life</i>, <i>the youngest <b>of</b> the three</i>.</p>
<p>✗ <i>the best restaurant <b>of</b> Lima</i> — error muy común por el "de" español.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'the best', es: 'el/la mejor', sounds: 'de BÉST', ipa: 'ðə ˈbɛst', ex: "She's my best friend.", exEs: 'Ella es mi mejor amiga.', notes: 'De good.' },
      { en: 'the worst', es: 'el/la peor', sounds: 'de WÉRST', ipa: 'ðə ˈwɜrst', ex: 'Monday is the worst day of the week.', exEs: 'El lunes es el peor día de la semana.', notes: 'De bad.' },
      { en: 'the biggest', es: 'el/la más grande', sounds: 'de BÍ-guest', ipa: 'ðə ˈbɪɡəst', ex: 'The Amazon is the biggest rainforest in the world.', exEs: 'La Amazonía es la selva tropical más grande del mundo.', notes: 'Doble g.' },
      { en: 'the highest', es: 'el/la más alto (montaña)', sounds: 'de JÁI-est', ipa: 'ðə ˈhaɪəst', ex: 'Huascarán is the highest mountain in Peru.', exEs: 'El Huascarán es la montaña más alta del Perú.', notes: 'high para montañas; tall para personas.' },
      { en: 'the oldest', es: 'el/la mayor, más antiguo', sounds: 'di ÓUL-dest', ipa: 'ði ˈoʊldəst', ex: "I'm the oldest of three sisters.", exEs: 'Soy la mayor de tres hermanas.', notes: 'the → /ði/ ante vocal.' },
      { en: 'the youngest', es: 'el/la menor', sounds: 'de YÁN-guest', ipa: 'ðə ˈjʌŋɡəst', ex: 'He is the youngest in the class.', exEs: 'Él es el menor de la clase.', notes: '' },
      { en: 'the longest', es: 'el/la más largo', sounds: 'de LÓN-guest', ipa: 'ðə ˈlɔŋɡəst', ex: 'The Nile is one of the longest rivers in the world.', exEs: 'El Nilo es uno de los ríos más largos del mundo.', notes: 'one of the + plural.' },
      { en: 'the hottest', es: 'el/la más caluroso', sounds: 'de JÁ-rest', ipa: 'ðə ˈhɑtəst', ex: 'February is the hottest month in Lima.', exEs: 'Febrero es el mes más caluroso en Lima.', notes: 'Doble t.' },
      { en: 'the cheapest', es: 'el/la más barato', sounds: 'de CHÍ-pest', ipa: 'ðə ˈtʃipəst', ex: "What's the cheapest option?", exEs: '¿Cuál es la opción más barata?', notes: 'Muy útil comprando.' },
      { en: 'the easiest', es: 'el/la más fácil', sounds: 'di Í-zi-est', ipa: 'ði ˈiziəst', ex: "What's the easiest way to get there?", exEs: '¿Cuál es la forma más fácil de llegar?', notes: 'y → iest.' },
      { en: 'in the world', es: 'del mundo', sounds: 'in de WÉRLD', ipa: 'ɪn ðə ˈwɜrld', ex: "You're the best mom in the world!", exEs: '¡Eres la mejor mamá del mundo!', notes: 'in, no of.' },
      { en: 'one of the…', es: 'uno de los…', sounds: 'WÓN ov de', ipa: 'ˈwʌn əv ðə', ex: "It's one of the best movies of the year.", exEs: 'Es una de las mejores películas del año.', notes: '+ sustantivo en plural.' }
    ] },
    { type: 'pron', title: '4. -est y the', html: `<p>La terminación <b>-est</b> se pronuncia /əst/ (débil). Y <b>the</b> suena /ði/ delante de vocal: <i>the oldest</i>, <i>the easiest</i>.</p>`,
      items: [{ en: 'the tallest', ipa: 'ðə ˈtɔləst' }, { en: 'the oldest', ipa: 'ði ˈoʊldəst' }, { en: 'the best in the world', ipa: 'ðə ˈbɛst ɪn ðə ˈwɜrld' }, { en: 'the worst', ipa: 'ðə ˈwɜrst' }] },
    { type: 'secrets', items: [
      { t: 'in the world, no "of the world"', d: '"El mejor del mundo" = the best in the world. Con lugares, siempre in.' },
      { t: 'one of the + plural', d: '"Uno de los mejores" = one of the best restaurants (restaurants en plural). ✗ one of the best restaurant.' },
      { t: 'Best wishes / All the best', d: 'Despedidas de correo: Best, / Best wishes, / All the best, = Saludos / Mis mejores deseos.' },
      { t: 'high vs. tall', d: 'Montañas y lugares: high (the highest mountain). Personas, árboles y edificios: tall (the tallest building).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: recomendaciones en Lima', lines: [
      { who: 'Tourist', en: "What's the best place for ceviche in Lima?", es: '¿Cuál es el mejor lugar para comer ceviche en Lima?' },
      { who: 'You', en: "There are many, but my favorite is a small place in Surquillo. It's one of the oldest in the city.", es: 'Hay muchos, pero mi favorito es un lugar pequeño en Surquillo. Es uno de los más antiguos de la ciudad.' },
      { who: 'Tourist', en: 'Is it expensive?', es: '¿Es caro?' },
      { who: 'You', en: "No, it's one of the cheapest! And the portions are the biggest I know.", es: '¡No, es de los más baratos! Y las porciones son las más grandes que conozco.' },
      { who: 'Tourist', en: "What's the easiest way to get there?", es: '¿Cuál es la forma más fácil de llegar?' },
      { who: 'You', en: 'Take a taxi. It\'s the fastest option.', es: 'Toma un taxi. Es la opción más rápida.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Superlativo de "big":', options: ['the bigest', 'the biggest', 'the most big'], answer: 1, explain: 'Doble g.' },
    { type: 'mc', q: 'Superlativo de "good":', options: ['the goodest', 'the best', 'the better'], answer: 1, explain: 'good → the best.' },
    { type: 'mc', q: 'The best restaurant ___ Lima.', options: ['of', 'in', 'from'], answer: 1, explain: 'Lugares → in.' },
    { type: 'fill', q: 'Monday is the ___ day of the week. (bad)', answers: ['worst'], explain: 'bad → worst.' },
    { type: 'fill', q: "I'm the ___ of three sisters. (old)", answers: ['oldest'], explain: 'oldest.' },
    { type: 'fill', q: "What's the ___ way to get there? (easy)", answers: ['easiest'], explain: 'y → iest.' },
    { type: 'match', pairs: [['hot', 'the hottest'], ['happy', 'the happiest'], ['nice', 'the nicest'], ['far', 'the farthest']], explain: 'Superlativos.' },
    { type: 'fix', q: 'Corrige: "It\'s one of the best restaurant in town."', answers: ["It's one of the best restaurants in town", 'It is one of the best restaurants in town', "It's one of the best restaurants in town."], explain: 'one of the + plural.' },
    { type: 'translate', dir: 'es-en', q: '¡Eres la mejor mamá del mundo!', answers: ["You're the best mom in the world!", 'You are the best mom in the world!', "You're the best mom in the world", "You're the best mum in the world"], explain: 'the best … in the world.' },
    { type: 'speak', say: 'Huascarán is the highest mountain in Peru.', es: 'El Huascarán es la montaña más alta del Perú.' }
  ],
  test: [
    { type: 'mc', q: 'Superlativo de "thin":', options: ['the thinest', 'the thinnest', 'the most thin'], answer: 1, explain: 'Doble n.' },
    { type: 'mc', q: '"the youngest of the three":', options: ['el menor de los tres', 'el más joven del mundo', 'los tres jóvenes'], answer: 0, explain: 'of + grupo contado.' },
    { type: 'mc', q: 'Para una montaña usamos…', options: ['the tallest', 'the highest', 'the longest'], answer: 1, explain: 'high para montañas.' },
    { type: 'mc', q: 'Superlativo de "far":', options: ['the farest', 'the farthest', 'the most far'], answer: 1, explain: 'far → farthest.' },
    { type: 'listen', say: "She's my best friend.", options: ["She's my best friend.", "She's my better friend.", "She's my bless friend."], answer: 0, explain: 'best friend.' },
    { type: 'fill', q: 'February is the ___ month in Lima. (hot)', answers: ['hottest'], explain: 'hottest.' },
    { type: 'fill', q: "It's the best day ___ my life.", answers: ['of'], explain: 'of + periodo.' },
    { type: 'fill', q: "What's the ___ option? (cheap)", answers: ['cheapest'], explain: 'cheapest.' },
    { type: 'translate', dir: 'es-en', q: 'Él es el menor de la clase.', answers: ['He is the youngest in the class', "He's the youngest in the class", 'He is the youngest in class', "He's the youngest in class"], explain: 'the youngest in the class.' },
    { type: 'translate', dir: 'en-es', q: 'The Amazon is the biggest rainforest in the world.', answers: ['La Amazonía es la selva tropical más grande del mundo', 'El Amazonas es la selva tropical más grande del mundo', 'La Amazonía es la selva más grande del mundo', 'El Amazonas es la selva más grande del mundo', 'La Amazonia es la selva tropical más grande del mundo'], explain: 'the biggest … in the world.' }
  ],
  summary: {
    rules: ['the + adjetivo corto + -est.', 'Ortografía igual que -er: nicest, biggest, happiest.', 'good → best; bad → worst; far → farthest.', 'in + lugar / grupo; of + periodo / número.'],
    avoid: ['"the best of Lima".', '"one of the best restaurant".', 'Olvidar the.'],
    remember: 'El más… = the …-est. El mejor = the best.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Comparison: adjectives (bigger, biggest, more interesting)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting' },
    { name: 'Oxford Learner\'s Dictionaries — best', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/best_1' }
  ],
  verification: 'Formación de superlativos e irregulares contrastados con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
