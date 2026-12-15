export default {
  id: 'A0-053',
  objective: 'Colocar el adjetivo antes del sustantivo (a red car), al revés que en español, y combinar artículo + adjetivo + sustantivo.',
  learn: ['Orden: artículo + adjetivo + sustantivo.', 'a/an se adapta al adjetivo: an old car.', 'Dos adjetivos: opinión antes que hecho (a nice big house).', 'No poner "and" entre dos adjetivos antes del sustantivo.'],
  realLife: '"A car red" se entiende, pero suena inmediatamente a error. Colocar bien el adjetivo es uno de los saltos más visibles de calidad.',
  prereq: ['A0-052 Basic Adjectives'],
  sections: [
    { type: 'grammar', title: '1. Adjetivo + sustantivo', html: `
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>un auto <b>rojo</b></td><td>a <b>red</b> car</td></tr>
<tr><td>una casa <b>grande</b></td><td>a <b>big</b> house</td></tr>
<tr><td>los zapatos <b>nuevos</b></td><td>the <b>new</b> shoes</td></tr>
<tr><td>un libro <b>interesante</b></td><td>an <b>interesting</b> book</td></tr></table>
<p><b>Truco:</b> en inglés, primero dices <i>cómo es</i> y luego <i>qué es</i>.</p>` },
    { type: 'grammar', title: '2. a / an se adapta al adjetivo', html: `
<p>a/an depende de la palabra que va <b>justo después</b>: <i>an apple</i> pero <i>a <b>big</b> apple</i>; <i>a car</i> pero <i>an <b>old</b> car</i>.</p>` },
    { type: 'grammar', title: '3. Dos adjetivos', html: `
<ul><li><b>Opinión</b> antes que <b>hecho</b> (tamaño, edad, color): <i>a <b>beautiful</b> <b>old</b> house</i>, <i>a <b>nice</b> <b>red</b> dress</i>.</li>
<li>Tamaño antes que color: <i>a <b>big</b> <b>black</b> dog</i>.</li>
<li>Sin "and" entre ellos antes del sustantivo: no "a big and black dog" (lo normal es "a big black dog"). Después de to be sí: <i>The dog is big and black.</i></li></ul>
<p>El orden completo de adjetivos lo verás en A2.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'nice', es: 'lindo, agradable', sounds: 'náis', ipa: 'naɪs', ex: 'a nice dress', exEs: 'un vestido lindo', notes: '' },
      { en: 'dress', es: 'vestido', sounds: 'dres', ipa: 'drɛs', ex: 'a long red dress', exEs: 'un vestido rojo largo', notes: '' },
      { en: 'house', es: 'casa', sounds: 'jáus', ipa: 'haʊs', ex: 'a beautiful old house', exEs: 'una casa antigua hermosa', notes: '' },
      { en: 'idea', es: 'idea', sounds: 'ai-DÍ-a', ipa: 'aɪˈdiə', ex: 'a great idea', exEs: 'una gran idea', notes: 'Acento en la 2.ª sílaba.' },
      { en: 'great', es: 'genial; gran', sounds: 'gréit', ipa: 'ɡreɪt', ex: 'a great day', exEs: 'un día genial', notes: 'Se escribe ea pero suena /eɪ/.' },
      { en: 'friendly', es: 'amable, simpático/a', sounds: 'FRÉND-li', ipa: 'ˈfrɛndli', ex: 'a friendly dog', exEs: 'un perro amigable', notes: '' },
      { en: 'little', es: 'pequeño/a (afectivo)', sounds: 'LÍ-dol', ipa: 'ˈlɪtəl', ex: 'a little girl', exEs: 'una niña pequeña', notes: 't suave americana.' },
      { en: 'restaurant', es: 'restaurante', sounds: 'RÉS-to-rant', ipa: 'ˈrɛstəˌrɑnt', ex: 'a good Italian restaurant', exEs: 'un buen restaurante italiano', notes: 'Acento en la 1.ª sílaba.' }
    ] },
    { type: 'pron', title: '5. Ritmo', html: `<p>En "a big black dog", cada adjetivo y el sustantivo llevan acento; el artículo es débil: a <b>BIG BLACK DOG</b>.</p>`,
      items: [{ en: 'a red car', ipa: 'ə ˈrɛd ˈkɑr' }, { en: 'an old house', ipa: 'ən ˈoʊld ˈhaʊs' }, { en: 'a big black dog', ipa: 'ə ˈbɪɡ ˈblæk ˈdɔɡ' }] },
    { type: 'secrets', items: [
      { t: 'Nacionalidad como adjetivo', d: 'También va antes: an Italian restaurant, a Peruvian dish. Y con mayúscula.' },
      { t: 'Sustantivo como adjetivo', d: 'Un sustantivo puede describir a otro: a coffee cup (una taza de café), a phone number. El primero funciona como adjetivo y no va en plural.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: buscando restaurante', lines: [
      { who: 'Leo', en: 'Is there a good restaurant near here?', es: '¿Hay un buen restaurante cerca de aquí?' },
      { who: 'Local', en: 'Yes, a nice little Italian restaurant on Main Street.', es: 'Sí, un restaurantito italiano lindo en Main Street.' },
      { who: 'Leo', en: 'Is it expensive?', es: '¿Es caro?' },
      { who: 'Local', en: "No, it's cheap and the food is great.", es: 'No, es barato y la comida es genial.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"una casa blanca" →', options: ['a house white', 'a white house', 'a whites house'], answer: 1, explain: 'Adjetivo antes.' },
    { type: 'mc', q: '___ old book', options: ['a', 'an'], answer: 1, explain: 'old empieza con vocal.' },
    { type: 'mc', q: '___ big apple', options: ['a', 'an'], answer: 0, explain: 'big empieza con consonante.' },
    { type: 'order', words: ['a', 'car', 'red', 'is', 'It'], answer: 'It is a red car', explain: 'artículo + adjetivo + sustantivo.' },
    { type: 'listen', say: 'a big black dog', options: ['a big black dog', 'a black big dog', 'a big dog black'], answer: 0, explain: 'Tamaño antes que color.' },
    { type: 'fix', q: 'Corrige: "a dress nice"', answers: ['a nice dress'], explain: 'a nice dress.' },
    { type: 'speak', say: 'It is a beautiful old house.', es: 'Es una casa antigua hermosa.' }
  ],
  test: [
    { type: 'mc', q: '"un día genial" →', options: ['a day great', 'a great day', 'a greats day'], answer: 1, explain: 'a great day.' },
    { type: 'mc', q: '¿Cuál suena natural?', options: ['a big and black dog', 'a big black dog', 'a dog big black'], answer: 1, explain: 'Sin and antes del sustantivo.' },
    { type: 'mc', q: '¿Cuál suena natural?', options: ['a red nice dress', 'a nice red dress'], answer: 1, explain: 'Opinión antes que color.' },
    { type: 'mc', q: '___ interesting idea', options: ['a', 'an'], answer: 1, explain: 'an interesting.' },
    { type: 'mc', q: '"un restaurante italiano" →', options: ['an italian restaurant', 'an Italian restaurant', 'a restaurant Italian'], answer: 1, explain: 'Nacionalidad antes y con mayúscula.' },
    { type: 'listen', say: 'a friendly dog', options: ['a friendly dog', 'a friend dog', 'a fried dog'], answer: 0, explain: 'friendly.' },
    { type: 'order', words: ['new', 'my', 'are', 'These', 'shoes'], answer: 'These are my new shoes', explain: 'my + new + shoes.' },
    { type: 'order', words: ['an', 'is', 'This', 'book', 'interesting'], answer: 'This is an interesting book', explain: 'an + interesting + book.' },
    { type: 'translate', dir: 'es-en', q: 'una niña pequeña', answers: ['a little girl', 'a small girl'], explain: 'a little girl.' },
    { type: 'translate', dir: 'es-en', q: 'un auto viejo', answers: ['an old car'], explain: 'an old car.' }
  ],
  summary: { rules: ['artículo + adjetivo + sustantivo.', 'a/an según el adjetivo.', 'Opinión antes que tamaño/color; sin and.'], avoid: ['"a car red".', '"a old car".'], remember: 'Primero cómo es, luego qué es.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Posición del adjetivo y orden opinión-hecho estándar (versión simplificada para A0). Transcripciones pendientes de contraste palabra por palabra.'
};
