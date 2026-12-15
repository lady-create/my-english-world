export default {
  id: 'B1-006',
  objective: 'Formar y usar el Past Perfect (had + participio) para hablar de algo que ocurrió antes de otro momento del pasado.',
  learn: [
    'Forma: had + participio para todas las personas: I had eaten, she had left.',
    'Uso: "el pasado del pasado": When I arrived, the film had started. (La película empezó antes de que yo llegara.)',
    'Contracción: I\'d, she\'d, they\'d. Negativa: hadn\'t. Pregunta: Had you…?',
    'Expresiones típicas: already, just, never, before, by the time, by + hora.'
  ],
  realLife: 'Para contar historias y explicar causas en el pasado: "I was hungry because I hadn\'t eaten all day", "When I got to the station, the train had already left".',
  prereq: ['A2-031 Have + Past Participle', 'A2-005 Irregular Verbs I', 'B1-001 Present Perfect vs. Past Simple'],
  sections: [
    { type: 'grammar', title: '1. Forma', html: `
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I/you/he/she/we/they <b>had finished</b><br>(<i>I'd finished</i>)</td><td>She <b>hadn't seen</b> the email.</td><td><b>Had</b> you <b>been</b> there before?<br>— Yes, I had. / No, I hadn't.</td></tr></table>
<p>Es igual para todas las personas: no hay <i>has</i>. El participio es el mismo del Present Perfect (<i>gone, seen, eaten, written</i>).</p>
<p>⚠️ <i>I'd</i> puede ser <i>I had</i> o <i>I would</i>. Si después viene un participio, es <b>had</b>: <i>I'd <b>forgotten</b></i>. Si viene un infinitivo, es <b>would</b>: <i>I'd <b>like</b></i>.</p>` },
    { type: 'grammar', title: '2. El pasado del pasado', html: `
<div class="card inner"><p>Imagina una línea de tiempo: <b>acción 1 (had + participio)</b> → <b>acción 2 (pasado simple)</b> → ahora.</p>
<p><i>When we got to the cinema, the film <b>had</b> already <b>started</b>.</i><br>1.º empezó la película · 2.º llegamos.</p>
<p><i>I <b>had</b> never <b>seen</b> snow before I went to Canada.</i></p>
<p><i>She was nervous because she <b>hadn't driven</b> for years.</i></p></div>
<p>Expresiones frecuentes: <b>already, just, never… before, by the time, by 10 p.m.</b></p>
<p><i><b>By the time</b> I woke up, everyone <b>had left</b>.</i> (Para cuando me desperté, todos se habían ido.)</p>
<p>En español equivale casi siempre a <b>había + participio</b>: <i>había comido, se había ido</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'by the time', es: 'para cuando', sounds: 'bai da TÁIM', ipa: 'baɪ ðə ˈtaɪm', ex: 'By the time I arrived, the shop had closed.', exEs: 'Para cuando llegué, la tienda había cerrado.', notes: '' },
      { en: 'already', es: 'ya', sounds: 'ol-RÉ-di', ipa: 'ɔlˈrɛdi', ex: 'The train had already left.', exEs: 'El tren ya se había ido.', notes: '' },
      { en: 'never… before', es: 'nunca… antes', sounds: 'NÉ-ver bi-FÓR', ipa: 'ˈnɛvər bɪˈfɔr', ex: "I had never flown before.", exEs: 'Nunca había volado antes.', notes: '' },
      { en: 'realize', es: 'darse cuenta', sounds: 'RÍ-a-laiz', ipa: 'ˈriəˌlaɪz', ex: 'I realized I had left my keys at home.', exEs: 'Me di cuenta de que había dejado las llaves en casa.', notes: '' },
      { en: 'forget (forgot, forgotten)', es: 'olvidar', sounds: 'for-GUÉT', ipa: 'fərˈɡɛt', ex: "She'd forgotten my birthday.", exEs: 'Ella había olvidado mi cumpleaños.', notes: '' },
      { en: 'lock', es: 'cerrar con llave', sounds: 'LÓK', ipa: 'ˈlɑk', ex: "Had you locked the door?", exEs: '¿Habías cerrado la puerta con llave?', notes: '' },
      { en: 'miss (a train)', es: 'perder (un tren)', sounds: 'MÍS', ipa: 'ˈmɪs', ex: "I missed the train because I hadn't set my alarm.", exEs: 'Perdí el tren porque no había puesto la alarma.', notes: '' },
      { en: 'set an alarm', es: 'poner una alarma', sounds: 'set an a-LÁRM', ipa: 'ˈsɛt ən əˈlɑrm', ex: 'I always set an alarm.', exEs: 'Siempre pongo una alarma.', notes: '' },
      { en: 'sold out', es: 'agotado (entradas, productos)', sounds: 'sould ÁUT', ipa: 'ˌsoʊld ˈaʊt', ex: 'The tickets had sold out.', exEs: 'Las entradas se habían agotado.', notes: '' },
      { en: 'turn up', es: 'aparecer, llegar', sounds: 'tern ÁP', ipa: 'ˌtərn ˈʌp', ex: 'When he turned up, we had finished dinner.', exEs: 'Cuando apareció, ya habíamos terminado de cenar.', notes: '' },
      { en: 'nervous', es: 'nervioso', sounds: 'NÉR-vos', ipa: 'ˈnərvəs', ex: "I was nervous because I hadn't practiced.", exEs: 'Estaba nerviosa porque no había practicado.', notes: '' },
      { en: 'abroad', es: 'en el extranjero', sounds: 'a-BRÓD', ipa: 'əˈbrɔd', ex: "Had you been abroad before?", exEs: '¿Habías estado en el extranjero antes?', notes: '' }
    ] },
    { type: 'pron', title: '4. "had" débil y "\'d"', html: `<p>En afirmativas <b>had</b> casi siempre se oye débil /əd/ o como <b>'d</b>: <i>I'd left</i> = "aid left". En negativas y respuestas cortas es fuerte: <i>No, I <b>hadn't</b></i> /ˈhædnt/.</p>`,
      items: [{ en: 'The film had already started.', ipa: 'ðə ˈfɪlm həd ɔlˈrɛdi ˈstɑrtəd' }, { en: "I'd forgotten.", ipa: 'aɪd fərˈɡɑtn' }, { en: "No, I hadn't.", ipa: 'ˈnoʊ aɪ ˈhædnt' }, { en: 'abroad', ipa: 'əˈbrɔd' }] },
    { type: 'secrets', items: [
      { t: 'No siempre es obligatorio', d: 'Si el orden ya está claro con "before" o "after", el pasado simple también vale: "I ate before I left" está bien. El Past Perfect aclara el orden cuando no es obvio.' },
      { t: 'Había + participio', d: 'Casi siempre que en español dices "había hecho", en inglés es "had done". Es una de las equivalencias más directas.' },
      { t: "Truco del 'd", d: "Mira la palabra siguiente: 'd + participio (gone, seen) = had; 'd + verbo base (go, like) = would." },
      { t: 'Para excusas', d: '"Sorry, I hadn\'t seen your message" suena natural al explicar por qué no respondiste a tiempo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un mal día', lines: [
      { who: 'Friend', en: 'Why were you late for the concert?', es: '¿Por qué llegaste tarde al concierto?' },
      { who: 'You', en: "I missed the train. I hadn't set my alarm.", es: 'Perdí el tren. No había puesto la alarma.' },
      { who: 'Friend', en: 'Oh no! Had the concert started when you arrived?', es: '¡Ay, no! ¿Había empezado el concierto cuando llegaste?' },
      { who: 'You', en: 'Yes, by the time I got there, they had played three songs.', es: 'Sí, para cuando llegué, ya habían tocado tres canciones.' },
      { who: 'Friend', en: 'At least you had bought your ticket.', es: 'Por lo menos ya habías comprado tu entrada.' },
      { who: 'You', en: 'Yes, thank goodness. By that evening, it had sold out!', es: 'Sí, menos mal. ¡Para esa noche ya se había agotado!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'When we arrived, the film ___ .', options: ['has started', 'had started', 'starts'], answer: 1, explain: 'Antes de otro momento pasado.' },
    { type: 'mc', q: '"I\'d forgotten" = ', options: ['I would forgotten', 'I had forgotten'], answer: 1, explain: "'d + participio = had." },
    { type: 'mc', q: '"Nunca había volado antes":', options: ['I had never flown before.', 'I have never flew before.', 'I never had fly before.'], answer: 0, explain: 'had + never + participio.' },
    { type: 'fill', q: 'She was nervous because she ___ (not drive) for years.', answers: ["hadn't driven", 'had not driven'], explain: 'Negativa.' },
    { type: 'fill', q: 'By the ___ I woke up, everyone had left.', answers: ['time'], explain: 'by the time.' },
    { type: 'fill', q: 'I realized I had ___ (leave) my keys at home.', answers: ['left'], explain: 'leave → left.' },
    { type: 'match', pairs: [['abroad', 'en el extranjero'], ['sold out', 'agotado'], ['turn up', 'aparecer'], ['realize', 'darse cuenta']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "When I got home, my sister has eaten all the cake."', answers: ['When I got home, my sister had eaten all the cake.', 'When I got home my sister had eaten all the cake.', 'When I got home, my sister had eaten all the cake'], explain: 'Pasado del pasado → had eaten.' },
    { type: 'translate', dir: 'es-en', q: 'El tren ya se había ido.', answers: ['The train had already left', 'The train had already gone'], explain: 'had already + participio.' },
    { type: 'speak', say: "When I got to the station, the train had already left.", es: 'Cuenta algo que ya había pasado cuando llegaste.' }
  ],
  test: [
    { type: 'mc', q: '¿Qué pasó primero? "When I called, she had gone to bed."', options: ['Ella se acostó', 'Yo llamé'], answer: 0, explain: 'had gone = antes.' },
    { type: 'mc', q: '___ you been abroad before that trip?', options: ['Have', 'Had', 'Did'], answer: 1, explain: 'Past Perfect pregunta.' },
    { type: 'mc', q: "\"I'd like a coffee\": 'd = ", options: ['had', 'would'], answer: 1, explain: "'d + verbo base = would." },
    { type: 'mc', q: 'By 10 p.m. they ___ dinner.', options: ['had finished', 'have finished', 'finish'], answer: 0, explain: 'by + hora pasada.' },
    { type: 'listen', say: "I hadn't set my alarm.", options: ["I hadn't set my alarm.", "I haven't set my alarm.", "I didn't set my alarm."], answer: 0, explain: "hadn't." },
    { type: 'fill', q: 'The tickets had ___ out. (sell)', answers: ['sold'], explain: 'sell → sold.' },
    { type: 'fill', q: 'When he turned up, we ___ (already / finish) dinner.', answers: ['had already finished', "'d already finished"], explain: 'had + already + participio.' },
    { type: 'fix', q: 'Corrige: "I was hungry because I didn\'t ate all day."', answers: ["I was hungry because I hadn't eaten all day.", 'I was hungry because I had not eaten all day.', "I was hungry because I hadn't eaten all day"], explain: 'Causa anterior → Past Perfect.' },
    { type: 'translate', dir: 'es-en', q: 'Ella había olvidado mi cumpleaños.', answers: ['She had forgotten my birthday', "She'd forgotten my birthday"], explain: 'forget → forgotten.' },
    { type: 'order', words: ['had', 'the', 'shop', 'closed', 'already'], answer: 'the shop had already closed', explain: 'had + already + participio.' }
  ],
  summary: {
    rules: ['had + participio (igual para todas las personas).', 'Algo anterior a otro momento del pasado.', 'Expresiones: already, just, never… before, by the time.'],
    avoid: ['"has" en lugar de "had" al contar el pasado.', 'Confundir \'d = had con \'d = would.'],
    remember: 'Había hecho = had done.'
  },
  sources: [
    { name: 'Wikipedia — Pluperfect (English past perfect)', url: 'https://en.wikipedia.org/wiki/Pluperfect' },
    { name: 'Oxford Learner\'s Dictionaries — abroad', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/abroad' }
  ],
  verification: 'Forma y uso del Past Perfect (anterioridad respecto a otro punto pasado; uso opcional cuando el orden es claro) revisados con la descripción del pluscuamperfecto inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
