export default {
  id: 'B1-009',
  objective: 'Dominar still, yet y already: su posición en la frase, el tiempo verbal que los acompaña y la diferencia de sentido entre ellos.',
  learn: [
    'Already = antes de lo esperado (ya), en afirmativas: I\'ve already paid.',
    'Yet = hasta ahora, al final de negativas y preguntas: Have you finished yet? I haven\'t finished yet.',
    'Still = algo continúa (todavía), antes del verbo principal: I still live with my parents. En negativa va antes del auxiliar: I still haven\'t called her.',
    '"Not yet" y "still not" se parecen, pero "still… not" suena a impaciencia o sorpresa.'
  ],
  realLife: 'Para dar actualizaciones en el trabajo ("I\'ve already sent it", "I haven\'t heard back yet"), y expresar impaciencia con educación ("It still hasn\'t arrived").',
  prereq: ['A2-034 Just, Already, Yet', 'B1-001 Present Perfect vs. Past Simple', 'B1-006 Past Perfect'],
  sections: [
    { type: 'grammar', title: '1. Significado y posición', html: `
<table class="t"><tr><th>Palabra</th><th>Significado</th><th>Posición</th><th>Ejemplo</th></tr>
<tr><td><b>already</b></td><td>ya (antes de lo esperado)</td><td>entre auxiliar y verbo, o al final</td><td><i>I've <b>already</b> eaten. / I've eaten <b>already</b>.</i></td></tr>
<tr><td><b>yet</b></td><td>todavía no / ya (pregunta)</td><td>al final de negativas y preguntas</td><td><i>She hasn't replied <b>yet</b>. Has she replied <b>yet</b>?</i></td></tr>
<tr><td><b>still</b></td><td>todavía (sigue igual)</td><td>antes del verbo principal; después de <i>be</i></td><td><i>I <b>still</b> work there. She's <b>still</b> at home.</i></td></tr>
<tr><td><b>still… not</b></td><td>todavía no (con impaciencia)</td><td>antes del auxiliar negativo</td><td><i>He <b>still</b> hasn't called.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Matices y otros tiempos', html: `
<div class="card inner"><p><b>Not yet vs. still not</b></p>
<p><i>The package hasn't arrived <b>yet</b>.</i> (neutral: todavía no; es normal)</p>
<p><i>The package <b>still</b> hasn't arrived.</i> (esperaba que ya hubiera llegado; me molesta)</p></div>
<div class="card inner"><p><b>Con otros tiempos</b></p>
<p><i>Are you <b>still</b> working? It's midnight!</i> (Present Continuous)</p>
<p><i>When I arrived, they had <b>already</b> left.</i> (Past Perfect)</p>
<p><i>I <b>still</b> don't understand.</i> (Present Simple)</p></div>
<p><b>Already</b> en pregunta muestra sorpresa: <i>Have you finished <b>already</b>? That was fast!</i></p>
<p>En inglés americano informal se oye <i>Did you eat yet?</i>, pero lo estándar en exámenes es <i>Have you eaten yet?</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'already', es: 'ya', sounds: 'ol-RÉ-di', ipa: 'ɔlˈrɛdi', ex: "I've already paid the bill.", exEs: 'Ya pagué la cuenta.', notes: '' },
      { en: 'yet', es: 'todavía (no), ya (en preguntas)', sounds: 'YÉT', ipa: 'ˈjɛt', ex: "Have you booked the hotel yet?", exEs: '¿Ya reservaste el hotel?', notes: '' },
      { en: 'still', es: 'todavía, aún', sounds: 'STÍL', ipa: 'ˈstɪl', ex: 'Do you still live in Cusco?', exEs: '¿Todavía vives en Cusco?', notes: '' },
      { en: 'hear back', es: 'recibir respuesta', sounds: 'hir BÆK', ipa: 'ˌhɪr ˈbæk', ex: "I haven't heard back from them yet.", exEs: 'Todavía no me han respondido.', notes: '' },
      { en: 'package', es: 'paquete', sounds: 'PÆ-kich', ipa: 'ˈpækɪdʒ', ex: "The package still hasn't arrived.", exEs: 'El paquete todavía no ha llegado.', notes: '' },
      { en: 'reply', es: 'responder', sounds: 'ri-PLÁI', ipa: 'rɪˈplaɪ', ex: "She hasn't replied yet.", exEs: 'Todavía no ha respondido.', notes: '' },
      { en: 'book', es: 'reservar', sounds: 'BÚK', ipa: 'ˈbʊk', ex: "We've already booked the flights.", exEs: 'Ya reservamos los vuelos.', notes: '' },
      { en: 'pay the bill', es: 'pagar la cuenta', sounds: 'PÉI da BÍL', ipa: 'ˈpeɪ ðə ˈbɪl', ex: "Don't worry, I've already paid the bill.", exEs: 'Tranquila, ya pagué la cuenta.', notes: '' },
      { en: 'make up your mind', es: 'decidirse', sounds: 'meik ap yor MÁIND', ipa: 'ˌmeɪk ˈʌp jər ˈmaɪnd', ex: "I still haven't made up my mind.", exEs: 'Todavía no me he decidido.', notes: '' },
      { en: 'deadline', es: 'fecha límite', sounds: 'DÉD-lain', ipa: 'ˈdɛdˌlaɪn', ex: "The deadline is tomorrow and I still haven't started.", exEs: 'La fecha límite es mañana y todavía no empecé.', notes: '' },
      { en: 'update', es: 'novedad, actualización', sounds: 'ÁP-deit', ipa: 'ˈʌpˌdeɪt', ex: 'Any update on the project?', exEs: '¿Alguna novedad del proyecto?', notes: 'Sustantivo: acento en UP.' },
      { en: 'on its way', es: 'en camino', sounds: 'on its UÉI', ipa: 'ɑn ɪts ˈweɪ', ex: "It's on its way.", exEs: 'Está en camino.', notes: '' }
    ] },
    { type: 'pron', title: '4. Acento y entonación', html: `<p><b>Already</b> lleva el acento en la segunda sílaba: al-<b>READ</b>-y. <b>Yet</b> empieza con /j/, como la "y" de "yo" suave, no como "ll" fuerte. En <i>He <b>still</b> hasn't called</i>, el acento fuerte en <b>still</b> transmite impaciencia.</p>`,
      items: [{ en: "I've already paid.", ipa: 'aɪv ɔlˈrɛdi ˈpeɪd' }, { en: "She hasn't replied yet.", ipa: 'ʃi ˈhæznt rɪˈplaɪd ˈjɛt' }, { en: "He still hasn't called.", ipa: 'hi ˈstɪl ˈhæznt ˈkɔld' }, { en: 'deadline', ipa: 'ˈdɛdˌlaɪn' }] },
    { type: 'secrets', items: [
      { t: '"Ya" tiene dos traducciones', d: '"¿Ya terminaste?" = Have you finished yet? (pregunta neutra). "¡Ya terminé!" = I\'ve already finished. Si es pregunta neutra, yet; si es afirmación, already.' },
      { t: 'Ya no = not… anymore', d: '"Ya no vivo ahí" NO es "I already don\'t live there". Es: "I don\'t live there anymore". Es otro concepto: lo verás en unidades futuras.' },
      { t: 'Recordatorio amable', d: '"Just checking: have you had a chance to look at it yet?" es una forma muy educada de pedir una respuesta en el trabajo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: preparando un viaje', lines: [
      { who: 'Friend', en: 'Have you booked the hotel yet?', es: '¿Ya reservaste el hotel?' },
      { who: 'You', en: "Yes, I've already booked it. But I still haven't bought the bus tickets.", es: 'Sí, ya lo reservé. Pero todavía no compré los pasajes de bus.' },
      { who: 'Friend', en: "And did the guide reply?", es: '¿Y el guía respondió?' },
      { who: 'You', en: "Not yet. I haven't heard back from him yet.", es: 'Todavía no. Aún no me ha respondido.' },
      { who: 'Friend', en: "Are you still planning to leave on Friday?", es: '¿Todavía piensas salir el viernes?' },
      { who: 'You', en: "I think so, but I still haven't made up my mind.", es: 'Creo que sí, pero todavía no me he decidido.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Ya reservaste el hotel?" (pregunta neutra):', options: ['Have you booked the hotel yet?', 'Have you yet booked the hotel?', 'Did you already the hotel book?'], answer: 0, explain: 'yet al final de la pregunta.' },
    { type: 'mc', q: "I ___ live with my parents.", options: ['still', 'yet', 'already'], answer: 0, explain: 'Algo que continúa.' },
    { type: 'mc', q: 'Posición correcta:', options: ["He hasn't still called.", "He still hasn't called."], answer: 1, explain: 'still antes del auxiliar negativo.' },
    { type: 'fill', q: "She hasn't replied ___ .", answers: ['yet'], explain: 'yet al final.' },
    { type: 'fill', q: "Don't worry, I've ___ paid the bill.", answers: ['already'], explain: 'already entre auxiliar y verbo.' },
    { type: 'fill', q: "I haven't heard ___ from them yet.", answers: ['back'], explain: 'hear back.' },
    { type: 'match', pairs: [['deadline', 'fecha límite'], ['package', 'paquete'], ['on its way', 'en camino'], ['make up your mind', 'decidirse']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I already don\'t live there." (Ya no vivo ahí)', answers: ["I don't live there anymore.", 'I do not live there anymore.', "I don't live there any more.", "I don't live there anymore"], explain: 'ya no = not… anymore.' },
    { type: 'translate', dir: 'es-en', q: 'El paquete todavía no ha llegado.', answers: ["The package still hasn't arrived", 'The package still has not arrived', "The package hasn't arrived yet", 'The package has not arrived yet'], explain: 'still… not / not… yet.' },
    { type: 'speak', say: "I've already booked the hotel, but I still haven't bought the tickets.", es: 'Da una actualización con already y still.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál suena impaciente?', options: ["The package hasn't arrived yet.", "The package still hasn't arrived."], answer: 1, explain: 'still… not.' },
    { type: 'mc', q: 'Have you finished ___ ? That was fast!', options: ['already', 'still'], answer: 0, explain: 'Sorpresa por rapidez.' },
    { type: 'mc', q: 'Are you ___ working? It\'s midnight!', options: ['yet', 'still', 'already'], answer: 1, explain: 'Continúa.' },
    { type: 'mc', q: 'When I arrived, they had ___ left.', options: ['already', 'yet', 'still'], answer: 0, explain: 'already con Past Perfect.' },
    { type: 'listen', say: "He still hasn't called.", options: ["He still hasn't called.", "He hasn't called yet.", "He's already called."], answer: 0, explain: 'still hasn\'t.' },
    { type: 'fill', q: "I ___ don't understand. Can you explain again?", answers: ['still'], explain: 'still + Present Simple.' },
    { type: 'fill', q: 'Any ___ on the project? (novedad)', answers: ['update'], explain: 'update.' },
    { type: 'fix', q: 'Corrige: "Have you yet eaten?"', answers: ['Have you eaten yet?', 'Have you eaten yet'], explain: 'yet al final.' },
    { type: 'translate', dir: 'es-en', q: 'Todavía no me he decidido.', answers: ["I still haven't made up my mind", "I haven't made up my mind yet", 'I still have not made up my mind', "I still haven't decided", "I haven't decided yet"], explain: 'still / yet.' },
    { type: 'order', words: ["haven't", 'I', 'started', 'still'], answer: "I still haven't started", explain: 'still antes del auxiliar.' }
  ],
  summary: {
    rules: ['already: afirmativa, ya (antes de lo esperado).', 'yet: final de negativas y preguntas.', 'still: algo continúa; still + negativo = impaciencia.'],
    avoid: ['"I haven\'t still…".', '"I already don\'t…" para "ya no".', '"Have you yet…?".'],
    remember: '¿Ya? (pregunta) = yet. ¡Ya! = already. Todavía = still.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — yet', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/yet_1' },
    { name: 'Oxford Learner\'s Dictionaries — still', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/still_1' },
    { name: 'Oxford Learner\'s Dictionaries — already', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/already' }
  ],
  verification: 'Significados y posiciones de already, yet y still revisados con las entradas del diccionario Oxford para estudiantes. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
