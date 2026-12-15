export default {
  id: 'B1-032',
  objective: 'Formar y usar la pasiva en pasado simple (was/were + participio) y pasado continuo (was/were being + participio) para hablar de hechos, historia e incidentes.',
  learn: [
    'Pasado simple pasivo: was / were + participio: The city was founded in 1535.',
    'Pasado continuo pasivo: was / were being + participio: The house was being painted when we arrived.',
    'Muy común para historia, inventos y obras: The book was written in 1967.',
    'Para incidentes cuando no se sabe quién lo hizo: My bike was stolen last night.'
  ],
  realLife: 'Para contar qué te pasó ("My wallet was stolen"), hablar de historia y cultura ("Machu Picchu was built in the 15th century") y entender noticias.',
  prereq: ['B1-031 Passive: Present', 'A2-005 Irregular Verbs I', 'A2-006 Irregular Verbs II'],
  sections: [
    { type: 'grammar', title: '1. Formas', html: `
<table class="t"><tr><th></th><th>Pasado simple</th><th>Pasado continuo</th></tr>
<tr><td>Afirmativa</td><td><i>The bridge <b>was built</b> in 1990.<br>The windows <b>were broken</b>.</i></td><td><i>The road <b>was being repaired</b>.</i></td></tr>
<tr><td>Negativa</td><td><i>Nobody <b>was hurt</b>. / It <b>wasn't damaged</b>.</i></td><td><i>The room <b>wasn't being used</b>.</i></td></tr>
<tr><td>Pregunta</td><td><i>When <b>was</b> it <b>built</b>? <b>Were</b> you <b>invited</b>?</i></td><td><i><b>Was</b> the car <b>being driven</b> fast?</i></td></tr></table>
<p><b>was</b> con sujeto singular; <b>were</b> con plural.</p>` },
    { type: 'grammar', title: '2. Usos', html: `
<div class="card inner"><p><b>Historia y cultura</b>: <i>Machu Picchu <b>was built</b> in the 15th century. Lima <b>was founded</b> in 1535.</i></p>
<p><b>Inventos y obras</b>: <i>The telephone <b>was invented</b> in the 19th century.</i></p>
<p><b>Incidentes</b>: <i>My phone <b>was stolen</b> on the bus. Two people <b>were injured</b> in the accident.</i></p>
<p><b>Nacimiento</b>: <i>I <b>was born</b> in Arequipa.</i> (siempre pasiva)</p></div>
<p>⚠️ ✗ <i>I born in 1995</i> / ✗ <i>I am born in 1995</i> → ✓ <i>I <b>was born</b> in 1995.</i></p>
<p>Pasado continuo pasivo para el fondo: <i>When I got there, dinner <b>was being served</b>.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'build (built)', es: 'construir', sounds: 'BÍLD', ipa: 'ˈbɪld', ex: 'Machu Picchu was built in the 15th century.', exEs: 'Machu Picchu fue construido en el siglo XV.', notes: '' },
      { en: 'found', es: 'fundar', sounds: 'FÁUND', ipa: 'ˈfaʊnd', ex: 'Lima was founded in 1535.', exEs: 'Lima fue fundada en 1535.', notes: 'found, founded, founded (≠ find).' },
      { en: 'invent', es: 'inventar', sounds: 'in-VÉNT', ipa: 'ɪnˈvɛnt', ex: 'When was the telephone invented?', exEs: '¿Cuándo se inventó el teléfono?', notes: '' },
      { en: 'steal (stole, stolen)', es: 'robar', sounds: 'STÍIL', ipa: 'ˈstil', ex: 'My phone was stolen.', exEs: 'Me robaron el teléfono.', notes: '' },
      { en: 'injure', es: 'herir, lesionar', sounds: 'ÍN-yer', ipa: 'ˈɪndʒər', ex: 'Two people were injured.', exEs: 'Dos personas resultaron heridas.', notes: '' },
      { en: 'damage', es: 'dañar', sounds: 'DÆ-mich', ipa: 'ˈdæmɪdʒ', ex: 'The car was badly damaged.', exEs: 'El carro quedó muy dañado.', notes: '' },
      { en: 'be born', es: 'nacer', sounds: 'bi BÓRN', ipa: 'bi ˈbɔrn', ex: 'I was born in Arequipa.', exEs: 'Nací en Arequipa.', notes: '' },
      { en: 'century', es: 'siglo', sounds: 'SÉN-cho-ri', ipa: 'ˈsɛntʃəri', ex: 'in the 15th century', exEs: 'en el siglo XV', notes: '' },
      { en: 'discover', es: 'descubrir', sounds: 'dis-KÁ-ver', ipa: 'dɪˈskʌvər', ex: 'The ruins were discovered by a farmer.', exEs: 'Las ruinas fueron descubiertas por un agricultor.', notes: '' },
      { en: 'cancel', es: 'cancelar', sounds: 'KÆN-sol', ipa: 'ˈkænsəl', ex: 'The flight was canceled.', exEs: 'Se canceló el vuelo.', notes: 'EE. UU.: canceled; R. U.: cancelled.' },
      { en: 'hurt (hurt)', es: 'lastimar', sounds: 'JÉRT', ipa: 'ˈhərt', ex: 'Luckily, nobody was hurt.', exEs: 'Por suerte nadie salió lastimado.', notes: '' },
      { en: 'invite', es: 'invitar', sounds: 'in-VÁIT', ipa: 'ɪnˈvaɪt', ex: 'Were you invited to the wedding?', exEs: '¿Te invitaron a la boda?', notes: '' }
    ] },
    { type: 'pron', title: '4. was / were débiles', html: `<p>En frases afirmativas, <b>was</b> /wəz/ y <b>were</b> /wər/ son débiles. En respuestas cortas y negativas son fuertes: <i>Yes, it <b>was</b></i> /ˈwʌz/, <i>wasn't</i> /ˈwʌznt/.</p>`,
      items: [{ en: 'Lima was founded in 1535.', ipa: 'ˈlimə wəz ˈfaʊndəd ɪn ˈfɪftin ˈθərti ˈfaɪv' }, { en: 'I was born in Arequipa.', ipa: 'aɪ wəz ˈbɔrn ɪn ˌærəˈkipə' }, { en: 'Nobody was hurt.', ipa: 'ˈnoʊˌbɑdi wəz ˈhərt' }, { en: 'century', ipa: 'ˈsɛntʃəri' }] },
    { type: 'secrets', items: [
      { t: 'Me robaron', d: 'En español decimos "me robaron el celular"; en inglés lo natural es "My phone was stolen". Así no tienes que decir quién.' },
      { t: 'Found y find', d: 'Found (fundar) es regular: founded. No lo confundas con found, pasado de find (encontrar).' },
      { t: 'Born siempre pasiva', d: 'Nadie "nace" activamente en inglés: siempre "was/were born".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reportar un robo', lines: [
      { who: 'Officer', en: 'How can I help you?', es: '¿En qué la puedo ayudar?' },
      { who: 'You', en: 'My bag was stolen on the bus this morning.', es: 'Me robaron la cartera en el bus esta mañana.' },
      { who: 'Officer', en: 'I\'m sorry. Were you hurt?', es: 'Lo siento. ¿Salió lastimada?' },
      { who: 'You', en: "No, I wasn't. I didn't even notice until I got off.", es: 'No. Ni siquiera me di cuenta hasta que bajé.' },
      { who: 'Officer', en: 'What was in the bag?', es: '¿Qué había en la cartera?' },
      { who: 'You', en: 'My wallet and my ID. My cards were already canceled.', es: 'Mi billetera y mi DNI. Las tarjetas ya fueron canceladas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Lima ___ in 1535.', options: ['was founded', 'founded', 'was found'], answer: 0, explain: 'found → founded.' },
    { type: 'mc', q: 'I ___ in Arequipa.', options: ['was born', 'born', 'am born'], answer: 0, explain: 'was born.' },
    { type: 'mc', q: 'Two people ___ in the accident.', options: ['were injured', 'was injured', 'injured'], answer: 0, explain: 'Plural → were.' },
    { type: 'fill', q: 'My phone was ___ on the bus. (steal)', answers: ['stolen'], explain: 'stolen.' },
    { type: 'fill', q: 'When I arrived, dinner was ___ served.', answers: ['being'], explain: 'Pasado continuo pasivo.' },
    { type: 'fill', q: 'Luckily, nobody was ___ . (hurt)', answers: ['hurt'], explain: 'hurt-hurt-hurt.' },
    { type: 'match', pairs: [['century', 'siglo'], ['discover', 'descubrir'], ['damage', 'dañar'], ['found', 'fundar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The flight canceled because of the storm."', answers: ['The flight was canceled because of the storm.', 'The flight was cancelled because of the storm.', 'The flight was canceled because of the storm'], explain: 'was + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Me robaron el teléfono.', answers: ['My phone was stolen', 'My cell phone was stolen', 'My mobile was stolen'], explain: 'Pasiva pasado.' },
    { type: 'speak', say: 'I was born in Lima, and my school was built in the 1980s.', es: 'Habla de dónde naciste con pasiva.' }
  ],
  test: [
    { type: 'mc', q: 'When ___ the telephone invented?', options: ['was', 'did', 'were'], answer: 0, explain: 'was + participio.' },
    { type: 'mc', q: 'The windows ___ broken.', options: ['were', 'was'], answer: 0, explain: 'Plural.' },
    { type: 'mc', q: 'The house ___ when we arrived.', options: ['was being painted', 'was painting', 'painted'], answer: 0, explain: 'En progreso.' },
    { type: 'mc', q: '___ you invited to the wedding?', options: ['Were', 'Did', 'Was'], answer: 0, explain: 'you → were.' },
    { type: 'listen', say: 'Machu Picchu was built in the fifteenth century.', options: ['Machu Picchu was built in the fifteenth century.', 'Machu Picchu was built in the fifth century.', 'Machu Picchu is built in the fifteenth century.'], answer: 0, explain: 'fifteenth / was.' },
    { type: 'fill', q: 'The ruins were ___ by a farmer. (discover)', answers: ['discovered'], explain: 'Participio.' },
    { type: 'fill', q: 'The car was badly ___ . (damage)', answers: ['damaged'], explain: 'Participio.' },
    { type: 'fix', q: 'Corrige: "I born in 1998."', answers: ['I was born in 1998.', 'I was born in 1998'], explain: 'was born.' },
    { type: 'translate', dir: 'es-en', q: 'Lima fue fundada en 1535.', answers: ['Lima was founded in 1535'], explain: 'was founded.' },
    { type: 'order', words: ['stolen', 'bike', 'was', 'my'], answer: 'my bike was stolen', explain: 'Pasiva pasado.' }
  ],
  summary: {
    rules: ['was/were + participio.', 'was/were being + participio (en progreso).', 'Historia, inventos, incidentes, nacimiento.'],
    avoid: ['"I born".', 'Confundir found (fundar) y find.'],
    remember: 'Me robaron el celular = My phone was stolen.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Machu Picchu (construction in the 15th century)', url: 'https://en.wikipedia.org/wiki/Machu_Picchu' },
    { name: 'Wikipedia — Lima (founded 1535)', url: 'https://en.wikipedia.org/wiki/Lima' }
  ],
  verification: 'Pasiva en pasado revisada con la descripción de la voz pasiva. Datos: fundación de Lima en 1535 y construcción de Machu Picchu en el siglo XV según Wikipedia. Robo del diálogo ficticio. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
