export default {
  id: 'A0-085',
  objective: 'Nombrar lugares de la ciudad y preguntar dónde están con Where\'s the…? / Is there a… near here?',
  learn: ['20 lugares de la ciudad.', 'Is there a bank near here?', 'Respuestas: It\'s on … Street / next to / across from / on the corner.', 'Diferencias: drugstore/pharmacy, movie theater/cinema.'],
  realLife: 'Buscar una farmacia, un cajero o la estación en una ciudad nueva es una de las situaciones más frecuentes del viajero.',
  prereq: ['A0-084 Weather'],
  sections: [
    { type: 'grammar', title: '1. Preguntar', html: `
<ul><li><b>Where's the</b> train station? (un lugar concreto)</li>
<li><b>Is there a</b> pharmacy <b>near here</b>? (¿Hay una farmacia cerca?) — Yes, there is. / No, there isn't.</li></ul>` },
    { type: 'grammar', title: '2. Responder', html: `
<ul><li>It's <b>on</b> Main Street. (en la calle…)</li>
<li>It's <b>next to</b> the bank. / <b>across from</b> the park (enfrente, al otro lado) / <b>on the corner</b> (en la esquina).</li>
<li>It's <b>near</b> / <b>far from</b> here.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'bank', es: 'banco', sounds: 'bænk', ipa: 'bæŋk', ex: 'Is there a bank near here?', exEs: '¿Hay un banco cerca?', notes: '' },
      { en: 'ATM', es: 'cajero automático', sounds: 'ei-ti-ÉM', ipa: 'ˌeɪtiˈɛm', ex: 'Where is the ATM?', exEs: '¿Dónde está el cajero?', notes: 'Reino Unido: cash machine.' },
      { en: 'pharmacy', es: 'farmacia', sounds: 'FÁR-ma-si', ipa: 'ˈfɑrməsi', ex: 'The pharmacy is on the corner.', exEs: 'La farmacia está en la esquina.', notes: 'EE. UU. también drugstore; Reino Unido: chemist\'s.' },
      { en: 'supermarket', es: 'supermercado', sounds: 'SÚ-per-mar-ket', ipa: 'ˈsupərˌmɑrkɪt', ex: 'a big supermarket', exEs: 'un supermercado grande', notes: '' },
      { en: 'hospital', es: 'hospital', sounds: 'JÁS-pi-dol', ipa: 'ˈhɑˌspɪtəl', ex: 'Where is the hospital?', exEs: '¿Dónde está el hospital?', notes: '' },
      { en: 'park', es: 'parque', sounds: 'park', ipa: 'pɑrk', ex: 'across from the park', exEs: 'frente al parque', notes: '' },
      { en: 'museum', es: 'museo', sounds: 'miu-ZÍ-om', ipa: 'mjuˈziəm', ex: 'an art museum', exEs: 'un museo de arte', notes: 'Acento en la 2.ª.' },
      { en: 'movie theater', es: 'cine', sounds: 'MÚU-vi ZÍ-a-der', ipa: 'ˈmuvi ˌθiətər', ex: 'The movie theater is new.', exEs: 'El cine es nuevo.', notes: 'Reino Unido: cinema.' },
      { en: 'post office', es: 'oficina de correos', sounds: 'POUST á-fis', ipa: 'ˈpoʊst ˌɔfəs', ex: 'the post office', exEs: 'correos', notes: '' },
      { en: 'train station', es: 'estación de tren', sounds: 'TRÉIN stei-shon', ipa: 'ˈtreɪn ˌsteɪʃən', ex: 'Where is the train station?', exEs: '¿Dónde está la estación de tren?', notes: '' },
      { en: 'airport', es: 'aeropuerto', sounds: 'ÉR-port', ipa: 'ˈɛrˌpɔrt', ex: 'The airport is far.', exEs: 'El aeropuerto está lejos.', notes: '' },
      { en: 'church', es: 'iglesia', sounds: 'cherch', ipa: 'tʃərtʃ', ex: 'an old church', exEs: 'una iglesia antigua', notes: '' },
      { en: 'library', es: 'biblioteca', sounds: 'LÁI-bre-ri', ipa: 'ˈlaɪˌbrɛri', ex: 'The library is quiet.', exEs: 'La biblioteca es tranquila.', notes: '¡Falso amigo! Librería = bookstore.' },
      { en: 'corner', es: 'esquina', sounds: 'KÓR-ner', ipa: 'ˈkɔrnər', ex: 'on the corner', exEs: 'en la esquina', notes: '' },
      { en: 'across from', es: 'enfrente de, al otro lado de', sounds: 'a-KRÓS from', ipa: 'əˈkrɔs frəm', ex: 'across from the bank', exEs: 'frente al banco', notes: 'Reino Unido: opposite.' }
    ] },
    { type: 'pron', title: '4. Acentos', html: `<p><b>mu</b>SE<b>um</b> → mu-<b>SE</b>-um; <b>PHAR</b>macy; <b>LI</b>brary. En compuestos, acento en el primero: <b>POST</b> office, <b>TRAIN</b> station.</p>`,
      items: [{ en: 'museum', ipa: 'mjuˈziəm' }, { en: 'library', ipa: 'ˈlaɪˌbrɛri' }, { en: 'pharmacy', ipa: 'ˈfɑrməsi' }, { en: 'post office', ipa: 'ˈpoʊst ˌɔfəs' }] },
    { type: 'secrets', items: [
      { t: 'library ≠ librería', d: 'library = biblioteca (préstamo de libros). bookstore (EE. UU.) / bookshop (Reino Unido) = librería.' },
      { t: 'Block', d: 'En EE. UU. se miden distancias en blocks (cuadras): "It\'s two blocks from here."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la calle', lines: [
      { who: 'Jordan', en: 'Excuse me, is there a pharmacy near here?', es: 'Disculpe, ¿hay una farmacia cerca?' },
      { who: 'Man', en: "Yes, there is. It's on Oak Street, on the corner.", es: 'Sí. Está en Oak Street, en la esquina.' },
      { who: 'Jordan', en: 'Is it far?', es: '¿Está lejos?' },
      { who: 'Man', en: "No, it's two blocks from here, across from the park.", es: 'No, está a dos cuadras, frente al parque.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"biblioteca" →', options: ['library', 'bookstore', 'librery'], answer: 0, explain: 'library.' },
    { type: 'mc', q: '"¿Hay un banco cerca?" →', options: ['Is there a bank near here?', 'There is a bank near?', 'Has a bank near here?'], answer: 0, explain: 'Is there…?' },
    { type: 'mc', q: '"en la esquina" →', options: ['in the corner', 'on the corner'], answer: 1, explain: 'on the corner (de la calle).' },
    { type: 'match', pairs: [['airport', 'aeropuerto'], ['church', 'iglesia'], ['museum', 'museo'], ['ATM', 'cajero']], explain: 'Lugares.' },
    { type: 'listen', say: "It's across from the park", options: ["It's across from the park", "It's a cross for the park", "It's next to the park"], answer: 0, explain: 'across from.' },
    { type: 'fill', q: "It's two ___ from here. (cuadras)", answers: ['blocks'], explain: 'blocks.' },
    { type: 'speak', say: 'Excuse me, where is the train station?', es: 'Disculpe, ¿dónde está la estación de tren?' }
  ],
  test: [
    { type: 'mc', q: '"cine" (EE. UU.) →', options: ['cinema', 'movie theater'], answer: 1, explain: 'movie theater.' },
    { type: 'mc', q: '"librería" →', options: ['library', 'bookstore'], answer: 1, explain: 'bookstore.' },
    { type: 'mc', q: '"farmacia" (EE. UU.) →', options: ['pharmacy / drugstore', "chemist's", 'farmacy'], answer: 0, explain: 'pharmacy / drugstore.' },
    { type: 'mc', q: '"Is there a museum near here?" — No:', options: ["No, there isn't.", "No, it isn't.", "No, there aren't."], answer: 0, explain: "No, there isn't." },
    { type: 'mc', q: 'Acento de "museum":', options: ['MU-se-um', 'mu-SE-um'], answer: 1, explain: 'mu-SE-um.' },
    { type: 'listen', say: 'the post office', options: ['the post office', 'the boss office', 'the pose office'], answer: 0, explain: 'post office.' },
    { type: 'listen', say: 'Where is the airport?', options: ['Where is the airport?', 'Where is the port?', 'Where is the park?'], answer: 0, explain: 'airport.' },
    { type: 'listen-type', say: 'supermarket', answers: ['supermarket'], explain: 'supermarket.' },
    { type: 'fill', q: 'The bank is ___ to the hotel. (al lado)', answers: ['next'], explain: 'next to.' },
    { type: 'translate', dir: 'es-en', q: '¿Dónde está el hospital?', answers: ['Where is the hospital?', "Where's the hospital?", 'Where is the hospital'], explain: 'Where is…?' }
  ],
  summary: { rules: ["Where's the…? / Is there a… near here?", "It's on … Street / next to / across from / on the corner."], avoid: ['library por librería.'], remember: 'Distancias en EE. UU.: blocks.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar con diferencias EE. UU./Reino Unido habituales. Transcripciones pendientes de contraste palabra por palabra.'
};
