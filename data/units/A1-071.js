export default {
  id: 'A1-071',
  objective: 'Comparar dos cosas o personas con adjetivos cortos usando -er + than, aplicando bien las reglas de ortografía.',
  learn: [
    'Adjetivos de una sílaba: + -er (tall → taller, cheap → cheaper).',
    'Ortografía: -e → -r (nice → nicer); consonante-vocal-consonante → doble (big → bigger); -y → -ier (happy → happier).',
    'than = que: My brother is taller than me.',
    'La pronunciación débil: -er /ər/ y than /ðən/.'
  ],
  realLife: 'Para comparar precios, lugares, personas o productos: "This one is cheaper", "Lima is bigger than Cusco".',
  prereq: ['A1-036 Describing Physical Features', 'A1-066 Well, Fast, Hard'],
  sections: [
    { type: 'grammar', title: '1. adjetivo + -er + than', html: `
<p>En español decimos "<b>más</b> alto <b>que</b>". En inglés, con adjetivos cortos, el "más" se pega al final: <b>taller than</b>.</p>
<table class="t"><tr><th>Adjetivo</th><th>Comparativo</th><th>Ejemplo</th></tr>
<tr><td>tall</td><td>taller</td><td>Tom is <b>taller than</b> Ana.</td></tr>
<tr><td>cheap</td><td>cheaper</td><td>The bus is <b>cheaper than</b> the train.</td></tr>
<tr><td>old</td><td>older</td><td>My sister is <b>older than</b> me.</td></tr>
<tr><td>fast</td><td>faster</td><td>Planes are <b>faster than</b> cars.</td></tr></table>
<p>✗ <i>more tall</i> · ✗ <i>more taller</i>. Con adjetivos cortos se usa solo -er.</p>
<p><b>than + pronombre:</b> en el habla normal se dice <i>taller than <b>me</b></i> / <i>than <b>him</b></i>. Más formal: <i>taller than I am</i>.</p>` },
    { type: 'grammar', title: '2. Reglas de ortografía', html: `
<table class="t"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>La mayoría: + er</td><td>small → smaller, long → longer, cold → colder</td></tr>
<tr><td>Termina en -e: + r</td><td>nice → nicer, large → larger, safe → safer</td></tr>
<tr><td>1 vocal + 1 consonante final: doble la consonante</td><td>big → bigger, hot → hotter, thin → thinner, sad → sadder</td></tr>
<tr><td>2 sílabas terminadas en -y: y → ier</td><td>happy → happier, easy → easier, busy → busier, funny → funnier</td></tr></table>
<p>No se dobla con <b>w</b> ni con dos vocales: <i>new → newer</i>, <i>cheap → cheaper</i>.</p>` },
    { type: 'vocab', title: '3. Adjetivos para comparar', items: [
      { en: 'taller', es: 'más alto', sounds: 'TÓ-ler', ipa: 'ˈtɔlər', ex: "He's taller than his dad.", exEs: 'Es más alto que su papá.', notes: 'Personas, edificios.' },
      { en: 'shorter', es: 'más bajo, más corto', sounds: 'SHÓR-rer', ipa: 'ˈʃɔrtər', ex: 'This way is shorter.', exEs: 'Este camino es más corto.', notes: 'short = bajo / corto.' },
      { en: 'bigger', es: 'más grande', sounds: 'BÍ-guer', ipa: 'ˈbɪɡər', ex: 'Your room is bigger than mine.', exEs: 'Tu cuarto es más grande que el mío.', notes: 'Doble g.' },
      { en: 'smaller', es: 'más pequeño', sounds: 'SMÓ-ler', ipa: 'ˈsmɔlər', ex: 'I want a smaller car.', exEs: 'Quiero un carro más pequeño.', notes: 'Empieza con /s/.' },
      { en: 'cheaper', es: 'más barato', sounds: 'CHÍ-per', ipa: 'ˈtʃipər', ex: 'The market is cheaper than the mall.', exEs: 'El mercado es más barato que el centro comercial.', notes: 'cheap ≠ chip.' },
      { en: 'older', es: 'mayor, más viejo', sounds: 'ÓUL-der', ipa: 'ˈoʊldər', ex: "I'm older than my brother.", exEs: 'Soy mayor que mi hermano.', notes: 'Edad.' },
      { en: 'younger', es: 'menor, más joven', sounds: 'YÁN-guer', ipa: 'ˈjʌŋɡər', ex: 'She is younger than me.', exEs: 'Ella es menor que yo.', notes: 'Se oye la g: /ŋɡ/.' },
      { en: 'hotter', es: 'más caluroso', sounds: 'JÁ-rer', ipa: 'ˈhɑtər', ex: 'Piura is hotter than Lima.', exEs: 'Piura es más caluroso que Lima.', notes: 'Doble t.' },
      { en: 'colder', es: 'más frío', sounds: 'KÓUL-der', ipa: 'ˈkoʊldər', ex: "It's colder today.", exEs: 'Hoy hace más frío.', notes: '' },
      { en: 'easier', es: 'más fácil', sounds: 'Í-zi-er', ipa: 'ˈiziər', ex: 'English is easier than I thought.', exEs: 'El inglés es más fácil de lo que pensaba.', notes: 'y → ier.' },
      { en: 'happier', es: 'más feliz', sounds: 'JÆ-pi-er', ipa: 'ˈhæpiər', ex: "I'm happier now.", exEs: 'Ahora soy más feliz.', notes: 'y → ier.' },
      { en: 'than', es: 'que (en comparaciones)', sounds: 'den', ipa: 'ðən', ex: 'Cats are quieter than dogs.', exEs: 'Los gatos son más tranquilos que los perros.', notes: 'Débil /ðən/; fuerte /ðæn/. ≠ then.' }
    ] },
    { type: 'pron', title: '4. -er y than son débiles', html: `<p>La terminación <b>-er</b> es una schwa con r: /ər/. Y <b>than</b> casi siempre es débil: /ðən/. El acento está en el adjetivo y en lo que comparas.</p>`,
      items: [{ en: 'taller than me', ipa: 'ˈtɔlər ðən ˈmi' }, { en: 'cheaper than the train', ipa: 'ˈtʃipər ðən ðə ˈtreɪn' }, { en: 'bigger', ipa: 'ˈbɪɡər' }, { en: "She's younger than me.", ipa: 'ʃiz ˈjʌŋɡər ðən ˈmi' }] },
    { type: 'secrets', items: [
      { t: 'than ≠ then', d: 'than = que (comparar). then = luego, entonces. Se confunden mucho al escribir, incluso los nativos.' },
      { t: '"más que yo" = than me', d: 'En la conversación, después de than va me / him / her / us / them. "Taller than I" suena anticuado; "taller than I am" es correcto y formal.' },
      { t: 'Mine / yours', d: 'Para no repetir: "Your phone is newer than mine" (que el mío). Repasa los pronombres posesivos de A1-034.' },
      { t: 'a lot / much', d: 'Para intensificar: much bigger, a lot cheaper (mucho más grande / mucho más barato). ✗ very bigger.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: elegir un departamento', lines: [
      { who: 'Leo', en: 'So, which apartment do you like?', es: 'Entonces, ¿qué departamento te gusta?' },
      { who: 'You', en: "The one on Pine Street is bigger, but it's older.", es: 'El de la calle Pine es más grande, pero es más antiguo.' },
      { who: 'Leo', en: 'And the price?', es: '¿Y el precio?' },
      { who: 'You', en: "The one on Oak Street is cheaper. And it's closer to my work.", es: 'El de la calle Oak es más barato. Y está más cerca de mi trabajo.' },
      { who: 'Leo', en: 'Is it quieter?', es: '¿Es más tranquilo?' },
      { who: 'You', en: "Yes, much quieter. I think it's the better option.", es: 'Sí, mucho más tranquilo. Creo que es la mejor opción.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Comparativo de "big":', options: ['biger', 'bigger', 'more big'], answer: 1, explain: 'Doble consonante.' },
    { type: 'mc', q: 'Comparativo de "nice":', options: ['nicer', 'niceer', 'more nice'], answer: 0, explain: '-e → -r.' },
    { type: 'mc', q: 'Comparativo de "easy":', options: ['easyer', 'easier', 'more easy'], answer: 1, explain: 'y → ier.' },
    { type: 'fill', q: 'My brother is ___ than me. (tall)', answers: ['taller'], explain: 'taller.' },
    { type: 'fill', q: 'July is ___ than May in Lima. (cold)', answers: ['colder'], explain: 'colder.' },
    { type: 'fill', q: 'Trains are faster ___ buses.', answers: ['than'], explain: 'than = que.' },
    { type: 'match', pairs: [['hot', 'hotter'], ['happy', 'happier'], ['safe', 'safer'], ['new', 'newer']], explain: 'Reglas de ortografía.' },
    { type: 'fix', q: 'Corrige: "She is more tall than her mom."', answers: ['She is taller than her mom', "She's taller than her mom", 'She is taller than her mom.', "She's taller than her mom."], explain: 'Adjetivo corto → -er.' },
    { type: 'translate', dir: 'es-en', q: 'Ella es menor que yo.', answers: ["She's younger than me", 'She is younger than me', 'She is younger than I am', "She's younger than I am"], explain: 'younger than me.' },
    { type: 'speak', say: 'The market is much cheaper than the mall.', es: 'El mercado es mucho más barato que el centro comercial.' }
  ],
  test: [
    { type: 'mc', q: 'Comparativo de "thin":', options: ['thiner', 'thinner', 'more thin'], answer: 1, explain: 'Doble n.' },
    { type: 'mc', q: 'Comparativo de "busy":', options: ['busier', 'busyer', 'more busy'], answer: 0, explain: 'y → ier.' },
    { type: 'mc', q: '"Mucho más grande":', options: ['very bigger', 'much bigger', 'more bigger'], answer: 1, explain: 'much / a lot + comparativo.' },
    { type: 'mc', q: '¿Cuál significa "que" en comparaciones?', options: ['then', 'than', 'that'], answer: 1, explain: 'than.' },
    { type: 'listen', say: "She's younger than me.", options: ["She's younger than me.", "She's young and then me.", "She's younger then me."], answer: 0, explain: 'younger than /ðən/.' },
    { type: 'fill', q: 'Your phone is newer than ___. (el mío)', answers: ['mine'], explain: 'mine.' },
    { type: 'fill', q: 'Today is ___ than yesterday. (hot)', answers: ['hotter'], explain: 'hotter.' },
    { type: 'fill', q: 'This exercise is ___ than the first one. (easy)', answers: ['easier'], explain: 'easier.' },
    { type: 'translate', dir: 'es-en', q: 'El bus es más barato que el taxi.', answers: ['The bus is cheaper than the taxi', 'The bus is cheaper than a taxi'], explain: 'cheaper than.' },
    { type: 'translate', dir: 'en-es', q: "I'm older than my sister.", answers: ['Soy mayor que mi hermana', 'Yo soy mayor que mi hermana', 'Soy más viejo que mi hermana', 'Soy más vieja que mi hermana'], explain: 'older = mayor.' }
  ],
  summary: {
    rules: ['Adjetivo corto + -er + than.', '-e → -r; CVC → doble consonante; -y → -ier.', 'than + me/him/her en el habla normal.', 'much / a lot + comparativo.'],
    avoid: ['"more tall" / "more taller".', 'Confundir than y then.', '"very bigger".'],
    remember: 'Corto: -er. Tall → taller than.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Comparison: adjectives (bigger, biggest, more interesting)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting' },
    { name: 'Oxford Learner\'s Dictionaries — than', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/than' }
  ],
  verification: 'Reglas de formación del comparativo contrastadas con Cambridge Grammar; formas fuerte/débil de than según Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
