export default {
  id: 'A1-072',
  objective: 'Comparar con adjetivos largos usando more / less + adjetivo + than, y saber cuándo usar -er y cuándo more.',
  learn: [
    'Adjetivos de 2 sílabas (que no terminan en -y) y de 3 o más: more + adjetivo (more expensive).',
    'less + adjetivo = menos… que: less expensive than.',
    'Adjetivos de 2 sílabas que admiten ambas formas: quieter / more quiet.',
    'Nunca mezclar: ✗ more cheaper.'
  ],
  realLife: 'Para comparar cosas importantes: precios (more expensive), trabajos (more interesting), lugares (more beautiful) y opciones (more comfortable).',
  prereq: ['A1-071 Comparatives with -er'],
  sections: [
    { type: 'grammar', title: '1. more + adjetivo + than', html: `
<table class="t"><tr><th>Adjetivo</th><th>Comparativo</th><th>Ejemplo</th></tr>
<tr><td>expensive</td><td>more expensive</td><td>Taxis are <b>more expensive than</b> buses.</td></tr>
<tr><td>interesting</td><td>more interesting</td><td>This book is <b>more interesting than</b> the movie.</td></tr>
<tr><td>beautiful</td><td>more beautiful</td><td>Cusco is <b>more beautiful than</b> I imagined.</td></tr>
<tr><td>comfortable</td><td>more comfortable</td><td>These shoes are <b>more comfortable</b>.</td></tr>
<tr><td>famous</td><td>more famous</td><td>She is <b>more famous than</b> her sister.</td></tr></table>
<p>Regla rápida: <b>1 sílaba → -er</b>. <b>2 sílabas en -y → -ier</b>. <b>Casi todo lo demás → more</b>.</p>` },
    { type: 'grammar', title: '2. less … than (menos … que)', html: `
<p><b>less</b> funciona con todos los adjetivos, cortos o largos:</p>
<ul>
<li>The bus is <b>less expensive than</b> the taxi. (= cheaper)</li>
<li>This movie is <b>less interesting than</b> the book.</li>
</ul>
<p>Con adjetivos cortos es más natural el contrario: <i>The bus is cheaper</i> suena mejor que <i>less expensive</i> en el día a día. <i>Less</i> suena un poco más formal o diplomático.</p>
<p><b>Casos dobles:</b> algunos adjetivos de 2 sílabas aceptan ambas formas: <i>quieter / more quiet</i>, <i>simpler / more simple</i>, <i>politer / more polite</i>. En caso de duda, <b>more</b> casi nunca suena mal con 2 sílabas (salvo los terminados en -y).</p>` },
    { type: 'vocab', title: '3. Adjetivos largos útiles', items: [
      { en: 'expensive', es: 'caro', sounds: 'ek-SPÉN-siv', ipa: 'ɪkˈspɛnsɪv', ex: 'Lima is more expensive than Arequipa.', exEs: 'Lima es más cara que Arequipa.', notes: 'Acento en PEN.' },
      { en: 'interesting', es: 'interesante', sounds: 'ÍN-tres-ting', ipa: 'ˈɪntrəstɪŋ', ex: 'History is more interesting than math for me.', exEs: 'Para mí la historia es más interesante que las matemáticas.', notes: '3 sílabas: IN-tres-ting.' },
      { en: 'beautiful', es: 'hermoso', sounds: 'BIÚ-ri-fol', ipa: 'ˈbjutəfəl', ex: 'The coast is more beautiful in summer.', exEs: 'La costa es más bonita en verano.', notes: 't americana suave.' },
      { en: 'comfortable', es: 'cómodo', sounds: 'KÓMF-ter-bol', ipa: 'ˈkʌmftərbəl', ex: 'This chair is more comfortable.', exEs: 'Esta silla es más cómoda.', notes: '¡3 sílabas, no 4! KÓMF-ta-bol.' },
      { en: 'difficult', es: 'difícil', sounds: 'DÍ-fi-kolt', ipa: 'ˈdɪfɪkəlt', ex: 'Writing is more difficult than reading.', exEs: 'Escribir es más difícil que leer.', notes: 'Acento en DI.' },
      { en: 'important', es: 'importante', sounds: 'im-PÓR-tent', ipa: 'ɪmˈpɔrtənt', ex: 'Health is more important than money.', exEs: 'La salud es más importante que el dinero.', notes: '' },
      { en: 'popular', es: 'popular', sounds: 'PÁ-piu-ler', ipa: 'ˈpɑpjələr', ex: 'Soccer is more popular than baseball here.', exEs: 'Aquí el fútbol es más popular que el béisbol.', notes: '' },
      { en: 'dangerous', es: 'peligroso', sounds: 'DÉIN-ye-ros', ipa: 'ˈdeɪndʒərəs', ex: 'Motorcycles are more dangerous than cars.', exEs: 'Las motos son más peligrosas que los carros.', notes: 'dan = /deɪn/.' },
      { en: 'modern', es: 'moderno', sounds: 'MÁ-dern', ipa: 'ˈmɑdərn', ex: 'The new airport is more modern.', exEs: 'El nuevo aeropuerto es más moderno.', notes: '2 sílabas → more.' },
      { en: 'crowded', es: 'lleno de gente', sounds: 'KRÁU-ded', ipa: 'ˈkraʊdəd', ex: 'The metro is more crowded at 8 a.m.', exEs: 'El metro está más lleno a las 8.', notes: 'crowd = multitud.' },
      { en: 'useful', es: 'útil', sounds: 'YÚS-fol', ipa: 'ˈjusfəl', ex: 'This app is more useful than the old one.', exEs: 'Esta app es más útil que la antigua.', notes: '-ful → more.' },
      { en: 'less', es: 'menos', sounds: 'LÉS', ipa: 'lɛs', ex: "It's less expensive online.", exEs: 'Es menos caro en internet.', notes: 'less + adjetivo.' }
    ] },
    { type: 'pron', title: '4. Sílabas que desaparecen', html: `<p>Algunos adjetivos largos se pronuncian con menos sílabas de las que se escriben: <i>comfortable</i> (3), <i>interesting</i> (3), <i>vegetable</i> (3). Escucha y repite.</p>`,
      items: [{ en: 'comfortable', ipa: 'ˈkʌmftərbəl' }, { en: 'interesting', ipa: 'ˈɪntrəstɪŋ' }, { en: 'more expensive than', ipa: 'ˈmɔr ɪkˈspɛnsɪv ðən' }, { en: 'less difficult', ipa: 'ˈlɛs ˈdɪfɪkəlt' }] },
    { type: 'secrets', items: [
      { t: '✗ more cheaper', d: 'Doble comparativo = error. O -er o more, nunca los dos.' },
      { t: 'Truco de oído', d: 'Si el adjetivo "suena largo" al decirlo (ex-PEN-sive, in-te-res-ting), usa more. Si es un golpe corto (cheap, big), usa -er.' },
      { t: 'fun → more fun', d: '"fun" (divertido) es una excepción: lo normal es more fun, no ✗ funner (aunque se oye entre jóvenes).' },
      { t: 'Ser diplomático', d: '"It\'s less convenient" (es menos conveniente) suena más suave que "It\'s worse". Muy útil en el trabajo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: elegir trabajo', lines: [
      { who: 'Mom', en: 'So, which job offer do you prefer?', es: 'Entonces, ¿qué oferta de trabajo prefieres?' },
      { who: 'You', en: "The bank job pays more, but the museum job is more interesting.", es: 'El trabajo del banco paga más, pero el del museo es más interesante.' },
      { who: 'Mom', en: 'Is the museum farther from home?', es: '¿El museo está más lejos de casa?' },
      { who: 'You', en: "No, it's closer. And the schedule is more flexible.", es: 'No, está más cerca. Y el horario es más flexible.' },
      { who: 'Mom', en: 'Then the museum is the better option, right?', es: 'Entonces el museo es la mejor opción, ¿no?' },
      { who: 'You', en: "I think so. Money is important, but happiness is more important.", es: 'Creo que sí. El dinero es importante, pero la felicidad es más importante.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Comparativo de "expensive":', options: ['expensiver', 'more expensive', 'more expensiver'], answer: 1, explain: '3 sílabas → more.' },
    { type: 'mc', q: 'Comparativo de "cheap":', options: ['cheaper', 'more cheap', 'more cheaper'], answer: 0, explain: '1 sílaba → -er.' },
    { type: 'mc', q: 'Comparativo de "happy":', options: ['more happy', 'happier', 'happyer'], answer: 1, explain: '2 sílabas en -y → ier.' },
    { type: 'fill', q: 'Health is ___ important than money.', answers: ['more'], explain: 'more important.' },
    { type: 'fill', q: 'This sofa is more ___ than the old one. (cómodo)', answers: ['comfortable'], explain: 'comfortable.' },
    { type: 'fill', q: 'The bus is ___ expensive than the taxi. (menos)', answers: ['less'], explain: 'less expensive.' },
    { type: 'match', pairs: [['dangerous', 'peligroso'], ['crowded', 'lleno de gente'], ['useful', 'útil'], ['difficult', 'difícil']], explain: 'Adjetivos largos.' },
    { type: 'fix', q: 'Corrige: "Lima is more bigger than Cusco."', answers: ['Lima is bigger than Cusco', 'Lima is bigger than Cusco.'], explain: 'big → bigger, sin more.' },
    { type: 'translate', dir: 'es-en', q: 'Escribir es más difícil que leer.', answers: ['Writing is more difficult than reading', 'Writing is harder than reading'], explain: 'more difficult than.' },
    { type: 'speak', say: 'Money is important, but health is more important.', es: 'El dinero es importante, pero la salud es más importante.' }
  ],
  test: [
    { type: 'mc', q: 'Comparativo de "modern":', options: ['modernner', 'more modern', 'moderner'], answer: 1, explain: '2 sílabas, no -y → more.' },
    { type: 'mc', q: 'Comparativo de "fun":', options: ['funner', 'more fun', 'funnier'], answer: 1, explain: 'Excepción: more fun.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['more cheaper', 'more cheap', 'cheaper'], answer: 2, explain: 'cheaper.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene "comfortable" al hablar?', options: ['2', '3', '4'], answer: 1, explain: 'KÓMF-ter-bol.' },
    { type: 'listen', say: 'more interesting than', options: ['more interesting than', 'more interested then', 'most interesting'], answer: 0, explain: 'more interesting than.' },
    { type: 'fill', q: 'Motorcycles are ___ dangerous than cars.', answers: ['more'], explain: 'more dangerous.' },
    { type: 'fill', q: 'The metro is more ___ at 8 a.m. (lleno de gente)', answers: ['crowded'], explain: 'crowded.' },
    { type: 'translate', dir: 'es-en', q: 'Lima es más cara que Arequipa.', answers: ['Lima is more expensive than Arequipa', 'Lima is more expensive than Arequipa.'], explain: 'more expensive than.' },
    { type: 'translate', dir: 'es-en', q: 'Este libro es más interesante que la película.', answers: ['This book is more interesting than the movie', 'This book is more interesting than the film'], explain: 'more interesting than.' },
    { type: 'translate', dir: 'en-es', q: "It's less expensive online.", answers: ['Es menos caro en internet', 'Es menos caro en línea', 'Es más barato en internet', 'Es menos caro online'], explain: 'less expensive = menos caro.' }
  ],
  summary: {
    rules: ['1 sílaba → -er; 2 sílabas en -y → -ier; resto → more.', 'more / less + adjetivo + than.', 'Nunca -er y more juntos.', 'fun → more fun.'],
    avoid: ['"more cheaper".', '"expensiver".', 'Pronunciar comfortable con 4 sílabas.'],
    remember: 'Corto: -er. Largo: more.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Comparison: adjectives (bigger, biggest, more interesting)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting' },
    { name: 'Oxford Learner\'s Dictionaries — comfortable', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/comfortable' }
  ],
  verification: 'Reglas de more/less contrastadas con Cambridge Grammar; pronunciación de comfortable (3 sílabas) según Oxford, clave americana. Resto de transcripciones pendientes de contraste entrada por entrada.'
};
