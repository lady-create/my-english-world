export default {
  id: 'B2-042',
  objective: 'Usar might have, may have y could have + participio para especular sobre el pasado, y could have para hablar de posibilidades que no se cumplieron.',
  learn: [
    'Especular (quizás pasó): She might / may / could have missed the bus.',
    'Negativo: might not / may not have = quizás no pasó (✗ couldn\'t have aquí, eso es "imposible").',
    'Posibilidad no realizada: You could have been hurt! (pero no te lastimaste) / I could have gone to Oxford.',
    'Crítica suave: You could have told me! (debiste decírmelo).'
  ],
  realLife: 'Para hacer hipótesis sobre lo que pasó, hablar de sustos y oportunidades perdidas, y quejarte con suavidad.',
  prereq: ['B2-041 Must Have / Can\'t Have', 'B1-069 Might and Could for Possibility', 'B2-001 Third Conditional'],
  sections: [
    { type: 'grammar', title: '1. Escala de certeza sobre el pasado', html: `
<table class="t"><tr><th>Certeza</th><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>≈ 95 % sí</td><td>must have</td><td><i>He <b>must have</b> forgotten.</i></td></tr>
<tr><td>≈ 50 %</td><td>may / might / could have</td><td><i>He <b>might have</b> forgotten.</i></td></tr>
<tr><td>≈ 50 % no</td><td>may not / might not have</td><td><i>He <b>might not have</b> received the message.</i></td></tr>
<tr><td>≈ 95 % no</td><td>can't / couldn't have</td><td><i>He <b>can't have</b> forgotten; I reminded him twice.</i></td></tr></table>
<div class="card inner"><p><b>¡Ojo!</b> <i>might not have</i> = quizás no; <i>couldn't have</i> = imposible. No son iguales.</p></div>` },
    { type: 'grammar', title: '2. could have: lo que pudo pasar y no pasó', html: `
<table class="t"><tr><th>Uso</th><th>Ejemplo</th><th>Realidad</th></tr>
<tr><td>Peligro evitado</td><td><i>You <b>could have</b> fallen!</i></td><td>No te caíste.</td></tr>
<tr><td>Oportunidad perdida</td><td><i>I <b>could have</b> been a doctor.</i></td><td>No lo fui.</td></tr>
<tr><td>Crítica suave</td><td><i>You <b>could have</b> called me!</i></td><td>No me llamaste (y debías).</td></tr>
<tr><td>Con condicional</td><td><i>If I'd known, I <b>could have</b> helped.</i></td><td>No ayudé.</td></tr></table>
<div class="card inner"><p>La diferencia con la especulación la da el contexto: <i>She <b>could have</b> taken the bus</i> = quizá tomó el bus (especulación) o podía haberlo tomado pero no lo hizo (posibilidad no realizada).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'speculate', es: 'especular', sounds: 'SPÉ-kiu-leit', ipa: 'ˈspɛkjəˌleɪt', ex: "Let's not speculate.", exEs: 'No especulemos.', notes: '' },
      { en: 'miss (the bus)', es: 'perder (el bus)', sounds: 'MÍS', ipa: 'ˈmɪs', ex: 'She might have missed the bus.', exEs: 'Quizás perdió el bus.', notes: '' },
      { en: 'get lost', es: 'perderse', sounds: 'get LÓST', ipa: 'ˈɡɛt ˈlɔst', ex: 'They may have got lost.', exEs: 'Puede que se hayan perdido.', notes: '' },
      { en: 'receive', es: 'recibir', sounds: 'ri-SÍIV', ipa: 'rɪˈsiv', ex: "He might not have received my email.", exEs: 'Quizás no recibió mi correo.', notes: '' },
      { en: 'spam folder', es: 'carpeta de spam', sounds: 'SPÁM foul-der', ipa: 'ˈspæm ˌfoʊldər', ex: 'It may have gone to the spam folder.', exEs: 'Puede que haya ido a la carpeta de spam.', notes: '' },
      { en: 'hurt', es: 'lastimarse', sounds: 'JÉRT', ipa: 'ˈhərt', ex: 'You could have been hurt!', exEs: '¡Podrías haberte lastimado!', notes: '' },
      { en: 'warn', es: 'avisar, advertir', sounds: 'UÓRN', ipa: 'ˈwɔrn', ex: 'You could have warned me!', exEs: '¡Podrías haberme avisado!', notes: '' },
      { en: 'opportunity', es: 'oportunidad', sounds: 'o-por-TÚ-ni-ti', ipa: 'ˌɑpərˈtunəti', ex: 'I could have taken that opportunity.', exEs: 'Pude haber aprovechado esa oportunidad.', notes: '' },
      { en: 'battery', es: 'batería', sounds: 'BÁ-te-ri', ipa: 'ˈbætəri', ex: 'Her phone battery might have died.', exEs: 'Quizás se le acabó la batería.', notes: '' },
      { en: 'traffic jam', es: 'atasco, tráfico', sounds: 'TRÁ-fik yam', ipa: 'ˈtræfɪk ˌdʒæm', ex: 'They could have got stuck in a traffic jam.', exEs: 'Podrían haberse quedado en un atasco.', notes: '' },
      { en: 'close call', es: 'por poco', sounds: 'klous KÓOL', ipa: 'ˈkloʊs ˈkɔl', ex: 'That was a close call!', exEs: '¡Eso estuvo cerca!', notes: '' },
      { en: 'possibly', es: 'posiblemente', sounds: 'PÓ-si-bli', ipa: 'ˈpɑsəbli', ex: 'He possibly forgot.', exEs: 'Posiblemente se olvidó.', notes: '' }
    ] },
    { type: 'pron', title: '4. might\'ve, could\'ve', html: `<p>Recuerda las reducciones de B2-008: <i>might have</i> /ˈmaɪtəv/ ("mái-rov" en inglés americano), <i>could have</i> /ˈkʊdəv/, <i>might not have</i> /ˈmaɪt ˈnɑt əv/. En <i>You could have been <b>HURT</b>!</i>, la fuerza va en el participio final.</p>`,
      items: [{ en: 'She might have missed the bus.', ipa: 'ʃi ˈmaɪtəv ˈmɪst ðə ˈbʌs' }, { en: 'You could have been hurt!', ipa: 'ju ˈkʊdəv bɪn ˈhərt' }, { en: 'He might not have received it.', ipa: 'hi ˈmaɪt ˈnɑt əv rɪˈsivd ɪt' }, { en: 'speculate', ipa: 'ˈspɛkjəˌleɪt' }] },
    { type: 'secrets', items: [
      { t: '"You could have told me!"', d: 'Esta frase suena a reproche amable. Es más suave que "You should have told me", pero el mensaje es el mismo: me molestó que no me lo dijeras.' },
      { t: 'may have vs. might have', d: 'Son casi iguales. may have suena un poco más formal o probable. En conversación, might have es más común.' },
      { t: '"It could have been worse"', d: 'Frase clásica para consolar: "Podría haber sido peor". Úsala después de un pequeño accidente o problema.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: la amiga que no llega', lines: [
      { who: 'Leo', en: "It's 8:30. Where's Carla? The movie starts at nine.", es: 'Son las 8:30. ¿Dónde está Carla? La película empieza a las nueve.' },
      { who: 'Ana', en: "She might have missed the bus. Or she could have got stuck in traffic.", es: 'Quizás perdió el bus. O podría haberse quedado en el tráfico.' },
      { who: 'Leo', en: "I sent her a message. She might not have seen it.", es: 'Le mandé un mensaje. Quizás no lo vio.' },
      { who: 'Ana', en: "Her battery may have died. It happens to her a lot.", es: 'Puede que se le haya acabado la batería. Le pasa mucho.' },
      { who: 'Carla', en: "Sorry, sorry! A car nearly hit my bike!", es: '¡Perdón, perdón! ¡Un carro casi choca mi bici!' },
      { who: 'Leo', en: "What? You could have been hurt! You could have called us, though.", es: '¿Qué? ¡Podrías haberte lastimado! Aunque podrías habernos llamado.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I'm not sure where she is. She ___ missed the bus.", options: ['might have', 'must have', "can't have"], answer: 0, explain: 'Especulación (~50 %).' },
    { type: 'mc', q: 'He ___ received my email. Maybe it went to spam.', options: ['might not have', "couldn't have", 'must have'], answer: 0, explain: 'Quizás no.' },
    { type: 'mc', q: '"You could have been hurt!" significa…', options: ['Podrías haberte lastimado (pero no pasó).', 'Te lastimaste.', 'Te vas a lastimar.'], answer: 0, explain: 'Peligro evitado.' },
    { type: 'fill', q: 'You could have ___ me! (avisar: warn)', answers: ['warned', 'told'], explain: 'could have + participio.' },
    { type: 'fill', q: 'They may have got ___ . (perdido)', answers: ['lost'], explain: 'get lost.' },
    { type: 'fill', q: 'That was a close ___ ! (¡estuvo cerca!)', answers: ['call'], explain: 'close call.' },
    { type: 'match', pairs: [['speculate', 'especular'], ['traffic jam', 'atasco'], ['receive', 'recibir'], ['possibly', 'posiblemente']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Maybe he didn\'t see it. He couldn\'t have seen it." (quieres decir "quizás no")', answers: ["Maybe he didn't see it. He might not have seen it.", "Maybe he didn't see it. He may not have seen it."], explain: 'might not have = quizás no.' },
    { type: 'translate', dir: 'es-en', q: 'Podría haber sido peor.', answers: ["It could've been worse", 'It could have been worse'], explain: 'could have been.' },
    { type: 'speak', say: 'You could have been hurt!', es: 'Fuerza en HURT.' },
    { type: 'write', q: 'Un compañero no vino a la reunión ni respondió mensajes. Escribe 4 hipótesis con might/may/could have y might not have.', model: "He might have forgotten about the meeting. He could have been stuck in traffic. His phone may have run out of battery. He might not have received the invitation at all.", checklist: ['might/may/could have + participio', 'Una con might not / may not have', 'Ninguna con certeza absoluta'] }
  ],
  test: [
    { type: 'mc', q: '¿Qué indica MÁS certeza?', options: ['must have', 'might have', 'could have'], answer: 0, explain: 'must have ≈ 95 %.' },
    { type: 'mc', q: '"I could have been a doctor." Significa…', options: ['Pude haber sido médico (pero no lo fui).', 'Seguramente soy médico.', 'Seré médico.'], answer: 0, explain: 'Posibilidad no realizada.' },
    { type: 'mc', q: '"might not have" y "couldn\'t have"…', options: ['no significan lo mismo', 'significan lo mismo', 'son incorrectos'], answer: 0, explain: 'Quizás no vs. imposible.' },
    { type: 'mc', q: '"You could have called me!" expresa…', options: ['un reproche suave', 'una felicitación', 'una pregunta'], answer: 0, explain: 'Crítica suave.' },
    { type: 'listen', say: 'Her battery may have died.', options: ['Her battery may have died.', 'Her battery must have died.', 'Her battery may die.'], answer: 0, explain: 'may have died.' },
    { type: 'fill', q: 'It may have gone to the spam ___ .', answers: ['folder'], explain: 'spam folder.' },
    { type: 'fill', q: 'If I\'d known, I could ___ helped.', answers: ['have'], explain: 'could have.' },
    { type: 'fix', q: 'Corrige: "She might missed the train yesterday."', answers: ['She might have missed the train yesterday.'], explain: 'might have + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Quizás perdió el bus.', answers: ['She might have missed the bus', 'He might have missed the bus', 'She may have missed the bus', 'He may have missed the bus', 'She could have missed the bus', 'He could have missed the bus', 'Maybe she missed the bus', 'Maybe he missed the bus'], explain: 'might have missed.' },
    { type: 'order', words: ['have', 'He', 'might', 'forgotten'], answer: 'He might have forgotten', explain: 'might have + participio.' }
  ],
  summary: {
    rules: ['may/might/could have = quizás pasó.', 'might not / may not have = quizás no.', 'could have = posibilidad no realizada o reproche.'],
    avoid: ["couldn't have para 'quizás no'.", 'might + pasado (might missed).', 'Confundir especulación con certeza.'],
    remember: 'Escala: must have > might have > might not have > can\'t have.'
  },
  sources: [
    { name: 'Wikipedia — English modal auxiliary verbs (might have, could have)', url: 'https://en.wikipedia.org/wiki/English_modal_auxiliary_verbs' },
    { name: 'Wikipedia — Epistemic modality', url: 'https://en.wikipedia.org/wiki/Epistemic_modality' }
  ],
  verification: 'might have como posibilidad pasada ("She might have eaten the cake") y could have como posibilidad o capacidad pasada no realizada revisados con el artículo sobre los verbos modales ingleses. Los porcentajes de certeza son una guía didáctica aproximada. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
