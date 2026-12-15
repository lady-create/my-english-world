export default {
  id: 'B1-049',
  objective: 'Saber cuándo NO hace falta retroceder los tiempos en estilo indirecto: verbo introductorio en presente, verdades generales y situaciones que siguen vigentes.',
  learn: [
    'Verbo introductorio en presente (says, tells, has said): no hay retroceso: She says she is tired.',
    'Verdades generales y hechos permanentes: The teacher said the Earth goes around the Sun.',
    'Situaciones que siguen siendo verdad: He said he lives in Lima. (y todavía vive ahí)',
    'Past Perfect, would, could, should, might nunca cambian.'
  ],
  realLife: 'Para transmitir mensajes en tiempo real ("Mom says dinner is ready") y contar información que sigue vigente sin sonar artificial.',
  prereq: ['B1-042 Tense Backshift', 'B1-047 Time and Place Changes'],
  sections: [
    { type: 'grammar', title: '1. Verbo introductorio en presente', html: `
<table class="t"><tr><th>Directo</th><th>Indirecto (presente)</th></tr>
<tr><td>Mom: "Dinner <b>is</b> ready."</td><td>Mom <b>says</b> dinner <b>is</b> ready.</td></tr>
<tr><td>Ana: "I'<b>ll</b> be late."</td><td>Ana <b>says</b> she'<b>ll</b> be late.</td></tr>
<tr><td>The boss: "The meeting <b>has been</b> canceled."</td><td>The boss <b>has told</b> us the meeting <b>has been</b> canceled.</td></tr></table>
<p>Muy común al transmitir mensajes en el momento, al leer un mensaje o un cartel: <i>The sign <b>says</b> the museum <b>opens</b> at 9.</i></p>` },
    { type: 'grammar', title: '2. Verdades que siguen vigentes', html: `
<div class="card inner"><p><b>Verdades generales</b> (opcionalmente sin retroceso):</p>
<p><i>Our teacher said that water <b>boils</b> at 100°C.</i> (también: <i>boiled</i>)</p></div>
<div class="card inner"><p><b>Situaciones que siguen siendo ciertas</b>:</p>
<p><i>Ayer, Luis: "I <b>live</b> in Lima."</i> → <i>Luis said he <b>lives</b> in Lima.</i> (sigue viviendo ahí) / <i>he <b>lived</b></i> (también correcto)</p>
<p><i>"I'<b>m</b> pregnant." (hace una semana)</i> → <i>She told me she'<b>s</b> pregnant!</i> (sigue siendo verdad)</p></div>
<p>Si la situación ya cambió, sí retrocede: <i>He said he <b>lived</b> in Lima</i> (pero ahora vive en Cusco).</p>
<p>En exámenes, el retroceso siempre es correcto con <i>said</i>; no retroceder es una opción cuando la información sigue vigente.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'says', es: 'dice', sounds: 'SÉZ', ipa: 'ˈsɛz', ex: 'Mom says dinner is ready.', exEs: 'Mamá dice que la cena está lista.', notes: 'Se pronuncia /sɛz/, no "seis".' },
      { en: 'sign', es: 'cartel, letrero', sounds: 'SÁIN', ipa: 'ˈsaɪn', ex: 'The sign says the museum opens at nine.', exEs: 'El cartel dice que el museo abre a las nueve.', notes: '' },
      { en: 'ready', es: 'listo', sounds: 'RÉ-di', ipa: 'ˈrɛdi', ex: 'Dinner is ready!', exEs: '¡La cena está lista!', notes: '' },
      { en: 'pregnant', es: 'embarazada', sounds: 'PRÉG-nant', ipa: 'ˈprɛɡnənt', ex: "She told me she's pregnant!", exEs: '¡Me contó que está embarazada!', notes: '' },
      { en: 'go around', es: 'girar alrededor de', sounds: 'gou a-RÁUND', ipa: 'ˌɡoʊ əˈraʊnd', ex: 'The Earth goes around the Sun.', exEs: 'La Tierra gira alrededor del Sol.', notes: '' },
      { en: 'still true', es: 'todavía cierto', sounds: 'stil TRÚU', ipa: 'ˈstɪl ˈtru', ex: "It's still true.", exEs: 'Sigue siendo cierto.', notes: '' },
      { en: 'text message', es: 'mensaje de texto', sounds: 'TÉKST mé-sich', ipa: 'ˈtɛkst ˌmɛsɪdʒ', ex: 'Her text message says she is on her way.', exEs: 'Su mensaje dice que está en camino.', notes: '' },
      { en: 'on my way', es: 'en camino', sounds: 'on mai UÉI', ipa: 'ɑn maɪ ˈweɪ', ex: "Tell her I'm on my way.", exEs: 'Dile que estoy en camino.', notes: '' },
      { en: 'forecast', es: 'pronóstico', sounds: 'FÓR-kæst', ipa: 'ˈfɔrˌkæst', ex: 'The forecast says it will rain.', exEs: 'El pronóstico dice que lloverá.', notes: '' },
      { en: 'label', es: 'etiqueta', sounds: 'LÉI-bol', ipa: 'ˈleɪbəl', ex: 'The label says it contains nuts.', exEs: 'La etiqueta dice que contiene nueces.', notes: '' },
      { en: 'contain', es: 'contener', sounds: 'kon-TÉIN', ipa: 'kənˈteɪn', ex: 'It contains milk.', exEs: 'Contiene leche.', notes: '' },
      { en: 'scientist', es: 'científico', sounds: 'SÁI-en-tist', ipa: 'ˈsaɪəntəst', ex: 'Scientists say that sleep is important.', exEs: 'Los científicos dicen que dormir es importante.', notes: '' }
    ] },
    { type: 'pron', title: '4. says /sɛz/', html: `<p>Igual que <i>said</i> /sɛd/, <b>says</b> tiene una pronunciación irregular: /sɛz/. No es "seis". Compara: <i>say</i> /seɪ/, <i>says</i> /sɛz/, <i>said</i> /sɛd/.</p>`,
      items: [{ en: 'Mom says dinner is ready.', ipa: 'ˈmɑm ˈsɛz ˈdɪnər ɪz ˈrɛdi' }, { en: 'The sign says it opens at nine.', ipa: 'ðə ˈsaɪn ˈsɛz ɪt ˈoʊpənz ət ˈnaɪn' }, { en: 'says', ipa: 'ˈsɛz' }, { en: 'pregnant', ipa: 'ˈprɛɡnənt' }] },
    { type: 'secrets', items: [
      { t: 'Mensajero en tiempo real', d: 'Cuando alguien te pide que transmitas algo al instante, usa says: "Juan says he\'s outside." Nada de retroceso.' },
      { t: 'Leer en voz alta', d: 'Etiquetas, carteles, mapas y pronósticos "dicen" cosas en inglés: "The map says…", "The label says…".' },
      { t: 'Ambas son válidas', d: 'Con said y algo que sigue vigente, tanto "he lives" como "he lived" son correctas. No te bloquees.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: mensajes en casa', lines: [
      { who: 'Brother', en: 'Who was that on the phone?', es: '¿Quién era en el teléfono?' },
      { who: 'You', en: "Grandma. She says she's coming for lunch on Sunday.", es: 'La abuela. Dice que viene a almorzar el domingo.' },
      { who: 'Brother', en: 'Great! And did Lucía reply to your message?', es: '¡Genial! ¿Y Lucía respondió tu mensaje?' },
      { who: 'You', en: "Yes, her message says she's on her way.", es: 'Sí, su mensaje dice que está en camino.' },
      { who: 'Brother', en: 'Should we take umbrellas?', es: '¿Llevamos paraguas?' },
      { who: 'You', en: "The forecast says it won't rain. And Lucía told me yesterday she has an extra one in her car.", es: 'El pronóstico dice que no lloverá. Y Lucía me dijo ayer que tiene uno extra en su carro.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Mom: "Dinner is ready." → Mom says dinner ___ ready.', options: ['is', 'was', 'had been'], answer: 0, explain: 'says → sin retroceso.' },
    { type: 'mc', q: 'Ana: "I\'ll be late." → Ana says she ___ late.', options: ["'ll be", "'d been", 'was'], answer: 0, explain: 'Presente → igual.' },
    { type: 'mc', q: 'The sign ___ the museum opens at nine.', options: ['says', 'tells', 'speaks'], answer: 0, explain: 'The sign says.' },
    { type: 'fill', q: 'Our teacher said that water ___ at 100°C. (verdad general, sin retroceso)', answers: ['boils'], explain: 'Verdad general.' },
    { type: 'fill', q: 'The label says it ___ nuts. (contener)', answers: ['contains'], explain: 'contains.' },
    { type: 'fill', q: 'Tell her I\'m on my ___ .', answers: ['way'], explain: 'on my way.' },
    { type: 'match', pairs: [['sign', 'cartel'], ['label', 'etiqueta'], ['forecast', 'pronóstico'], ['pregnant', 'embarazada']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige (en tiempo real): "Juan says he was outside."', answers: ["Juan says he's outside.", 'Juan says he is outside.', "Juan says he's outside"], explain: 'says → presente.' },
    { type: 'translate', dir: 'es-en', q: 'Mamá dice que la cena está lista.', answers: ['Mom says dinner is ready', 'Mom says that dinner is ready', 'Mum says dinner is ready'], explain: 'says + presente.' },
    { type: 'speak', say: "Grandma says she's coming for lunch on Sunday.", es: 'Transmite un mensaje en tiempo real.' }
  ],
  test: [
    { type: 'mc', q: '"He said he lives in Lima" es correcto si…', options: ['todavía vive en Lima', 'se mudó a Cusco'], answer: 0, explain: 'Situación vigente.' },
    { type: 'mc', q: 'The boss ___ told us the meeting has been canceled.', options: ['has', 'had'], answer: 0, explain: 'Present Perfect → sin retroceso.' },
    { type: 'mc', q: '¿Cómo se pronuncia "says"?', options: ['/sɛz/', '/seɪz/'], answer: 0, explain: '/sɛz/.' },
    { type: 'mc', q: '"I had already left." → She said she ___ already left.', options: ['had', 'has'], answer: 0, explain: 'Past Perfect no cambia.' },
    { type: 'listen', say: 'The forecast says it will rain.', options: ['The forecast says it will rain.', 'The forecast said it would rain.', 'The forecast says it will be warm.'], answer: 0, explain: 'says / will rain.' },
    { type: 'fill', q: 'Scientists ___ that sleep is important. (decir, presente)', answers: ['say'], explain: 'say.' },
    { type: 'fill', q: 'Her text message says she ___ on her way.', answers: ['is', "'s"], explain: 'Presente.' },
    { type: 'fix', q: 'Corrige: "My sister says she would call later." (lo dice ahora)', answers: ["My sister says she'll call later.", 'My sister says she will call later.', "My sister says she'll call later"], explain: 'says + will.' },
    { type: 'translate', dir: 'es-en', q: 'El cartel dice que el museo abre a las nueve.', answers: ['The sign says the museum opens at nine', 'The sign says that the museum opens at nine', 'The sign says the museum opens at 9'], explain: 'says + presente.' },
    { type: 'order', words: ['ready', 'says', 'is', 'mom', 'dinner'], answer: 'mom says dinner is ready', explain: 'says + presente.' }
  ],
  summary: {
    rules: ['says / has said → sin retroceso.', 'Verdades generales y situaciones vigentes: retroceso opcional.', 'had, would, could, should, might no cambian.'],
    avoid: ['Retroceder con says.', 'Pronunciar says como "seis".'],
    remember: 'Si sigue siendo verdad, puedes no retroceder.'
  },
  sources: [
    { name: 'Wikipedia — Sequence of tenses', url: 'https://en.wikipedia.org/wiki/Sequence_of_tenses' },
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' }
  ],
  verification: 'Casos sin retroceso (verbo introductorio en presente, verdades generales, situaciones vigentes) revisados con las descripciones de la concordancia de tiempos y del estilo indirecto. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
