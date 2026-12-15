export default {
  id: 'A1-076',
  objective: 'Formar superlativos con adjetivos largos (the most / the least + adjetivo) y usar la estructura completa para dar opiniones y récords.',
  learn: [
    'the most + adjetivo largo: the most expensive, the most beautiful.',
    'the least + adjetivo: the least expensive (el menos caro).',
    'Tabla completa: cheap → cheaper → the cheapest / expensive → more expensive → the most expensive.',
    'Frases para opinar: … is the most … I know / I\'ve ever seen (reconocimiento).'
  ],
  realLife: 'Para dar recomendaciones ("the most popular dish"), escribir reseñas y hablar de experiencias memorables.',
  prereq: ['A1-072 Comparatives with More', 'A1-075 Superlatives with -est'],
  sections: [
    { type: 'grammar', title: '1. the most / the least', html: `
<table class="t"><tr><th>Adjetivo</th><th>Comparativo</th><th>Superlativo</th></tr>
<tr><td>expensive</td><td>more expensive</td><td><b>the most expensive</b></td></tr>
<tr><td>beautiful</td><td>more beautiful</td><td><b>the most beautiful</b></td></tr>
<tr><td>interesting</td><td>more interesting</td><td><b>the most interesting</b></td></tr>
<tr><td>popular</td><td>more popular</td><td><b>the most popular</b></td></tr></table>
<p><b>the least</b> = el/la menos: <i>This is <b>the least expensive</b> hotel in the area.</i></p>
<p>✗ <i>the most cheapest</i> (doble superlativo) · ✗ <i>the expensivest</i>.</p>` },
    { type: 'grammar', title: '2. La gran tabla (resumen del módulo)', html: `
<table class="t"><tr><th>Tipo</th><th>Base</th><th>Comparativo</th><th>Superlativo</th></tr>
<tr><td>1 sílaba</td><td>fast</td><td>faster than</td><td>the fastest</td></tr>
<tr><td>2 sílabas en -y</td><td>funny</td><td>funnier than</td><td>the funniest</td></tr>
<tr><td>2+ sílabas</td><td>famous</td><td>more famous than</td><td>the most famous</td></tr>
<tr><td>Irregular</td><td>good</td><td>better than</td><td>the best</td></tr>
<tr><td>Irregular</td><td>bad</td><td>worse than</td><td>the worst</td></tr></table>
<p><b>most</b> sin <i>the</i> + adjetivo puede significar "muy": <i>It was most kind of you</i> (formal). Y <b>most</b> + sustantivo = la mayoría: <i>Most people</i> like music. ¡No los confundas con el superlativo!</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'the most expensive', es: 'el/la más caro', sounds: 'de MÓUST ek-SPÉN-siv', ipa: 'ðə ˈmoʊst ɪkˈspɛnsɪv', ex: "It's the most expensive car in the store.", exEs: 'Es el carro más caro de la tienda.', notes: '' },
      { en: 'the least', es: 'el/la menos', sounds: 'de LÍST', ipa: 'ðə ˈlist', ex: "That's the least expensive option.", exEs: 'Esa es la opción menos cara.', notes: 'Contrario de the most.' },
      { en: 'the most beautiful', es: 'el/la más hermoso', sounds: 'de MÓUST BIÚ-ri-fol', ipa: 'ðə ˈmoʊst ˈbjutəfəl', ex: 'Machu Picchu is the most beautiful place I know.', exEs: 'Machu Picchu es el lugar más hermoso que conozco.', notes: '' },
      { en: 'the most popular', es: 'el/la más popular', sounds: 'de MÓUST PÁ-piu-ler', ipa: 'ðə ˈmoʊst ˈpɑpjələr', ex: "What's the most popular dish here?", exEs: '¿Cuál es el plato más popular aquí?', notes: 'Pregunta típica en restaurantes.' },
      { en: 'the most important', es: 'lo más importante', sounds: 'de MÓUST im-PÓR-tent', ipa: 'ðə ˈmoʊst ɪmˈpɔrtənt', ex: 'Family is the most important thing.', exEs: 'La familia es lo más importante.', notes: 'the most important thing = lo más importante.' },
      { en: 'the most famous', es: 'el/la más famoso', sounds: 'de MÓUST FÉI-mos', ipa: 'ðə ˈmoʊst ˈfeɪməs', ex: "He's the most famous chef in the country.", exEs: 'Es el chef más famoso del país.', notes: '' },
      { en: 'the most delicious', es: 'el/la más delicioso', sounds: 'de MÓUST di-LÍ-shos', ipa: 'ðə ˈmoʊst dɪˈlɪʃəs', ex: 'This is the most delicious cake!', exEs: '¡Esta es la torta más deliciosa!', notes: '' },
      { en: 'the most comfortable', es: 'el/la más cómodo', sounds: 'de MÓUST KÓMF-ter-bol', ipa: 'ðə ˈmoʊst ˈkʌmftərbəl', ex: 'These are the most comfortable shoes I have.', exEs: 'Estos son los zapatos más cómodos que tengo.', notes: '3 sílabas.' },
      { en: 'the most boring', es: 'el/la más aburrido', sounds: 'de MÓUST BÓ-ring', ipa: 'ðə ˈmoʊst ˈbɔrɪŋ', ex: 'That is the most boring movie of the year.', exEs: 'Esa es la película más aburrida del año.', notes: '-ing → most.' },
      { en: 'dish', es: 'plato (de comida)', sounds: 'DÍSH', ipa: 'dɪʃ', ex: 'Lomo saltado is a popular dish.', exEs: 'El lomo saltado es un plato popular.', notes: 'plate = plato (objeto).' },
      { en: 'most people', es: 'la mayoría de la gente', sounds: 'MÓUST PÍ-pol', ipa: 'ˈmoʊst ˈpipəl', ex: 'Most people here speak Spanish.', exEs: 'La mayoría de la gente aquí habla español.', notes: 'Sin the.' },
      { en: 'I know', es: 'que conozco', sounds: 'ai NÓU', ipa: 'aɪ ˈnoʊ', ex: "She's the kindest person I know.", exEs: 'Es la persona más amable que conozco.', notes: 'Tras un superlativo.' }
    ] },
    { type: 'pron', title: '4. most con t', html: `<p><b>most</b> lleva /oʊ/ (diptongo "ou") y la <b>t</b> final suele unirse a la siguiente palabra: "the mous-tex-PEN-siv".</p>`,
      items: [{ en: 'the most expensive', ipa: 'ðə ˈmoʊst ɪkˈspɛnsɪv' }, { en: 'the most popular dish', ipa: 'ðə ˈmoʊst ˈpɑpjələr ˈdɪʃ' }, { en: 'the least', ipa: 'ðə ˈlist' }, { en: 'most people', ipa: 'ˈmoʊst ˈpipəl' }] },
    { type: 'secrets', items: [
      { t: 'the most vs. most', d: 'the most beautiful = la más hermosa. most people = la mayoría de la gente. ✗ "The most of people" es un error típico.' },
      { t: 'Recomendaciones de restaurante', d: '"What\'s the most popular dish?" o "What do you recommend?" (A1-057) son tus mejores aliadas para pedir bien.' },
      { t: 'the most … I know / I have', d: 'Después de un superlativo, añadir "I know", "I have" o "in my life" hace la frase natural: the best coffee I know.' },
      { t: 'Reseñas', d: 'En reseñas en inglés verás: "The most amazing experience!", "the least helpful staff". Ahora puedes leerlas.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reseña de un tour', lines: [
      { who: 'Friend', en: 'How was the trip to Cusco?', es: '¿Qué tal el viaje a Cusco?' },
      { who: 'You', en: "Amazing! Machu Picchu is the most beautiful place I know.", es: '¡Increíble! Machu Picchu es el lugar más hermoso que conozco.' },
      { who: 'Friend', en: 'And the tours? Which one is the best?', es: '¿Y los tours? ¿Cuál es el mejor?' },
      { who: 'You', en: "The Sacred Valley tour is the most interesting, but it's also the most expensive.", es: 'El tour del Valle Sagrado es el más interesante, pero también el más caro.' },
      { who: 'Friend', en: 'Is there a cheaper option?', es: '¿Hay una opción más barata?' },
      { who: 'You', en: "Yes, the city tour is the least expensive. And most people love it.", es: 'Sí, el city tour es el menos caro. Y a la mayoría de la gente le encanta.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Superlativo de "expensive":', options: ['the expensivest', 'the most expensive', 'the more expensive'], answer: 1, explain: 'the most + largo.' },
    { type: 'mc', q: 'Superlativo de "cheap":', options: ['the most cheap', 'the cheapest', 'the most cheapest'], answer: 1, explain: '1 sílaba → -est.' },
    { type: 'mc', q: '"La mayoría de la gente":', options: ['The most people', 'Most people', 'The most of people'], answer: 1, explain: 'Most people (sin the).' },
    { type: 'fill', q: "What's the ___ popular dish here?", answers: ['most'], explain: 'the most popular.' },
    { type: 'fill', q: "That's the ___ expensive option. (menos)", answers: ['least'], explain: 'the least.' },
    { type: 'fill', q: 'Family is the most important ___. (cosa)', answers: ['thing'], explain: 'the most important thing.' },
    { type: 'match', pairs: [['funny', 'the funniest'], ['famous', 'the most famous'], ['good', 'the best'], ['boring', 'the most boring']], explain: 'Superlativos.' },
    { type: 'fix', q: 'Corrige: "It\'s the most cheapest hotel."', answers: ["It's the cheapest hotel", 'It is the cheapest hotel', "It's the cheapest hotel."], explain: 'Sin most.' },
    { type: 'translate', dir: 'es-en', q: 'Es la persona más amable que conozco.', answers: ["She's the kindest person I know", "He's the kindest person I know", 'She is the kindest person I know', 'He is the kindest person I know', "She's the nicest person I know", "He's the nicest person I know"], explain: 'the kindest person I know.' },
    { type: 'write', q: 'Escribe 3 oraciones sobre tu ciudad con superlativos (the best, the most…, the …-est).', model: 'The best restaurant in my city is near the park. The most beautiful place is the old square. The hottest month is February.', checklist: ['Usaste the best o the worst', 'Usaste the most + adjetivo largo', 'Usaste un superlativo con -est', 'Usaste in para el lugar'] }
  ],
  test: [
    { type: 'mc', q: 'Superlativo de "funny":', options: ['the most funny', 'the funniest', 'the funnyest'], answer: 1, explain: '2 sílabas en -y → iest.' },
    { type: 'mc', q: 'Superlativo de "interesting":', options: ['the interestingest', 'the most interesting', 'the more interesting'], answer: 1, explain: 'the most.' },
    { type: 'mc', q: '"the least helpful" significa…', options: ['el más útil', 'el menos útil', 'un poco útil'], answer: 1, explain: 'the least = el menos.' },
    { type: 'mc', q: '"plato" (comida preparada):', options: ['plate', 'dish', 'dash'], answer: 1, explain: 'dish.' },
    { type: 'listen', say: "What's the most popular dish?", options: ["What's the most popular dish?", "What's the more popular dish?", "What's the most popular fish?"], answer: 0, explain: 'the most popular dish.' },
    { type: 'fill', q: 'These are the most ___ shoes I have. (cómodos)', answers: ['comfortable'], explain: 'comfortable.' },
    { type: 'fill', q: '___ people here speak Spanish. (la mayoría)', answers: ['Most', 'most'], explain: 'Most people.' },
    { type: 'translate', dir: 'es-en', q: 'Es el chef más famoso del país.', answers: ["He's the most famous chef in the country", 'He is the most famous chef in the country', "She's the most famous chef in the country", 'She is the most famous chef in the country'], explain: 'the most famous … in the country.' },
    { type: 'translate', dir: 'es-en', q: 'Es la película más aburrida del año.', answers: ["It's the most boring movie of the year", 'It is the most boring movie of the year', "It's the most boring film of the year", 'That is the most boring movie of the year'], explain: 'of the year.' },
    { type: 'translate', dir: 'en-es', q: 'Machu Picchu is the most beautiful place I know.', answers: ['Machu Picchu es el lugar más hermoso que conozco', 'Machu Picchu es el lugar más bonito que conozco', 'Machu Picchu es el lugar más bello que conozco', 'Machu Picchu es el sitio más hermoso que conozco'], explain: 'the most beautiful … I know.' }
  ],
  summary: {
    rules: ['the most / the least + adjetivo largo.', '1 sílaba: -est; 2 en -y: -iest; resto: the most.', 'best / worst: irregulares.', 'most + sustantivo = la mayoría.'],
    avoid: ['"the most cheapest".', '"the expensivest".', '"the most of people".'],
    remember: 'Largo: the most. Corto: the …-est.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Comparison: adjectives (bigger, biggest, more interesting)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting' },
    { name: 'Cambridge Dictionary — Most, the most, mostly', url: 'https://dictionary.cambridge.org/grammar/british-grammar/most-the-most-mostly' }
  ],
  verification: 'Superlativos con most/least y uso de most + sustantivo contrastados con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
