export default {
  id: 'A0-039',
  objective: 'Decir dónde están las cosas con in, on, under, next to, behind e in front of, y preguntar "Where is…?".',
  learn: ['in (dentro), on (sobre, en contacto), under (debajo).', 'next to, behind, in front of, between.', 'Where is…? / Where are…?', 'Por qué "en" del español se divide en in y on.'],
  realLife: '"¿Dónde están mis llaves?" es una de las preguntas más frecuentes de la vida diaria. Con estas preposiciones puedes buscarlas y explicarlo en inglés.',
  prereq: ['A0-038 Everyday Objects'],
  sections: [
    { type: 'grammar', title: '1. in, on, under', html: `
<table class="t"><tr><th>Inglés</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>in</b></td><td>dentro de</td><td>The keys are <b>in</b> the bag.</td></tr>
<tr><td><b>on</b></td><td>sobre, encima (tocando la superficie)</td><td>The book is <b>on</b> the table.</td></tr>
<tr><td><b>under</b></td><td>debajo de</td><td>The cat is <b>under</b> the bed.</td></tr></table>
<p><b>El problema del "en":</b> en español decimos "en la mesa" y "en la caja". En inglés hay que elegir: <b>on</b> the table (encima), <b>in</b> the box (dentro). También se dice <b>on</b> the wall (en la pared) y <b>on</b> the floor (en el piso).</p>` },
    { type: 'grammar', title: '2. Más posiciones', html: `
<table class="t"><tr><th>Inglés</th><th>Español</th><th>Ejemplo</th></tr>
<tr><td><b>next to</b></td><td>al lado de</td><td>The lamp is next to the bed.</td></tr>
<tr><td><b>behind</b></td><td>detrás de</td><td>The bag is behind the door.</td></tr>
<tr><td><b>in front of</b></td><td>delante de, frente a</td><td>The car is in front of the house.</td></tr>
<tr><td><b>between</b></td><td>entre (dos cosas)</td><td>The cat is between the chairs.</td></tr></table>
<p>¡Falso amigo! <b>in front of</b> = delante de. "Enfrente" (al otro lado de la calle) suele ser <b>across from</b> (EE. UU.) / <b>opposite</b> (Reino Unido).</p>` },
    { type: 'grammar', title: '3. Preguntar dónde', html: `
<ul><li><b>Where is</b> my phone? / <b>Where's</b> my phone? — It's on the bed.</li>
<li><b>Where are</b> my keys? — They're in your bag.</li></ul>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'in', es: 'en, dentro de', sounds: 'in', ipa: 'ɪn', ex: 'The keys are in the bag.', exEs: 'Las llaves están en el bolso.', notes: '' },
      { en: 'on', es: 'en, sobre, encima de', sounds: 'an / on', ipa: 'ɑn', ex: 'The phone is on the table.', exEs: 'El teléfono está en la mesa.', notes: 'Muchos americanos dicen /ɔn/. Británico: /ɒn/.' },
      { en: 'under', es: 'debajo de', sounds: 'ÁN-der', ipa: 'ˈʌndər', ex: 'The shoes are under the bed.', exEs: 'Los zapatos están debajo de la cama.', notes: '' },
      { en: 'next to', es: 'al lado de', sounds: 'NEX-tu', ipa: 'ˈnɛks tu', ex: 'Sit next to me.', exEs: 'Siéntate a mi lado.', notes: 'En habla rápida la t de next casi desaparece.' },
      { en: 'behind', es: 'detrás de', sounds: 'bi-JÁIND', ipa: 'bɪˈhaɪnd', ex: 'The bag is behind the door.', exEs: 'El bolso está detrás de la puerta.', notes: '' },
      { en: 'in front of', es: 'delante de', sounds: 'in FRANT ov', ipa: 'ɪn ˈfrʌnt əv', ex: 'I am in front of the bank.', exEs: 'Estoy frente al banco.', notes: 'front tiene /ʌ/: "frant".' },
      { en: 'between', es: 'entre', sounds: 'bi-TUÍN', ipa: 'bɪˈtwin', ex: 'The bank is between the café and the hotel.', exEs: 'El banco está entre la cafetería y el hotel.', notes: '' },
      { en: 'floor', es: 'piso, suelo', sounds: 'flor', ipa: 'flɔr', ex: 'The bag is on the floor.', exEs: 'El bolso está en el piso.', notes: '' },
      { en: 'wall', es: 'pared', sounds: 'uól', ipa: 'wɔl', ex: 'The photo is on the wall.', exEs: 'La foto está en la pared.', notes: 'Variante americana /wɑl/.' }
    ] },
    { type: 'pron', title: '5. Une las palabras', html: `<p>Las preposiciones cortas se unen a la palabra siguiente: <i>on_the table</i>, <i>in_a box</i>, <i>under_it</i>. Practica decir cada frase de un solo golpe.</p>`,
      items: [{ en: 'on the table', ipa: 'ɑn ðə ˈteɪbəl' }, { en: 'in the bag', ipa: 'ɪn ðə ˈbæɡ' }, { en: 'under the bed', ipa: 'ˌʌndər ðə ˈbɛd' }, { en: 'next to the door', ipa: 'ˈnɛks tə ðə ˈdɔr' }] },
    { type: 'secrets', items: [
      { t: 'on the bus, in the car', d: 'Con transporte público grande se usa on (on the bus, on the train, on a plane); con un auto o taxi, in (in the car, in a taxi). Lo verás en A0-086.' },
      { t: 'in the picture', d: 'Las personas "en una foto" están in the picture/photo, no "on". Pero la foto está on the wall.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: buscando las llaves', lines: [
      { who: 'Jordan', en: 'Where are my keys?', es: '¿Dónde están mis llaves?' },
      { who: 'Leo', en: 'Are they in your bag?', es: '¿Están en tu bolso?' },
      { who: 'Jordan', en: 'No, they aren\'t. And they aren\'t on the table.', es: 'No. Y no están en la mesa.' },
      { who: 'Leo', en: 'Look! They\'re under the chair, next to the cat.', es: '¡Mira! Están debajo de la silla, al lado del gato.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'El libro está encima de la mesa: "The book is ___ the table."', options: ['in', 'on', 'under'], answer: 1, explain: 'Superficie → on.' },
    { type: 'mc', q: 'Las llaves están dentro del bolso: "The keys are ___ the bag."', options: ['in', 'on', 'behind'], answer: 0, explain: 'Dentro → in.' },
    { type: 'mc', q: '"La foto está en la pared" →', options: ['in the wall', 'on the wall', 'at the wall'], answer: 1, explain: 'on the wall.' },
    { type: 'match', pairs: [['under', 'debajo de'], ['behind', 'detrás de'], ['next to', 'al lado de'], ['between', 'entre']], explain: 'Preposiciones de lugar.' },
    { type: 'listen', say: 'The cat is under the bed', options: ['The cat is under the bed', 'The cat is on the bed', 'The cat is in the bed'], answer: 0, explain: 'under.' },
    { type: 'fill', q: '___ are my glasses? (¿Dónde están?)', answers: ['Where'], explain: 'Where are…?' },
    { type: 'speak', say: 'My phone is on the table. My keys are in my bag.', es: 'Mi teléfono está en la mesa. Mis llaves están en mi bolso.' }
  ],
  test: [
    { type: 'mc', q: 'The shoes are ___ the bed. (debajo)', options: ['on', 'under', 'in'], answer: 1, explain: 'under.' },
    { type: 'mc', q: 'The car is ___ the house. (delante)', options: ['behind', 'in front of', 'between'], answer: 1, explain: 'in front of.' },
    { type: 'mc', q: 'The bag is ___ the floor.', options: ['on', 'in', 'under'], answer: 0, explain: 'on the floor.' },
    { type: 'mc', q: 'Where ___ my keys?', options: ['is', 'are'], answer: 1, explain: 'keys (plural) → are.' },
    { type: 'mc', q: '"in front of" significa…', options: ['enfrente (al otro lado)', 'delante de', 'dentro de'], answer: 1, explain: 'delante de.' },
    { type: 'listen', say: 'It is behind the door', options: ['It is behind the door', 'It is beside the door', 'It is behind the floor'], answer: 0, explain: 'behind.' },
    { type: 'listen', say: 'between the chairs', options: ['between the chairs', 'between the chair', 'behind the chairs'], answer: 0, explain: 'between.' },
    { type: 'order', words: ['is', 'The', 'on', 'phone', 'table', 'the'], answer: 'The phone is on the table', explain: 'Sujeto + is + preposición + lugar.' },
    { type: 'translate', dir: 'es-en', q: 'El gato está al lado de la lámpara.', answers: ['The cat is next to the lamp', 'The cat is next to the lamp.', "The cat's next to the lamp."], explain: 'next to.' },
    { type: 'translate', dir: 'en-es', q: 'The keys are in the bag.', answers: ['Las llaves están en el bolso', 'Las llaves están en el bolso.', 'Las llaves están en la bolsa', 'Las llaves están en la bolsa.', 'Las llaves están dentro del bolso', 'Las llaves están en la mochila', 'Las llaves están en la cartera'], explain: 'in = en / dentro de.' }
  ],
  summary: {
    rules: ['in = dentro; on = encima / en superficie; under = debajo.', 'next to, behind, in front of, between.', 'Where is…? / Where are…?'],
    avoid: ['"in the table" para algo encima.', 'Confundir in front of con "enfrente".'],
    remember: '"En" puede ser in (dentro) u on (encima): mira la posición.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Usos básicos de preposiciones de lugar estándar. Transcripciones según la convención americana estándar; pendientes de contraste palabra por palabra.'
};
