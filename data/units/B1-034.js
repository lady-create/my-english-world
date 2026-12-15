export default {
  id: 'B1-034',
  objective: 'Formar la pasiva con modales (can, must, should, may, might, have to + be + participio) para reglas, instrucciones y posibilidades.',
  learn: [
    'Forma: modal + be + participio: Tickets can be bought online.',
    'Reglas: must be / have to be: Phones must be turned off.',
    'Recomendaciones: should be: The form should be signed.',
    'Negativa: modal + not + be + participio: This medicine shouldn\'t be taken on an empty stomach.'
  ],
  realLife: 'Para entender y escribir reglas, avisos e instrucciones: "Bags must not be left unattended", "Payment can be made by card", "Books should be returned by Friday".',
  prereq: ['B1-031 Passive: Present', 'A2-041 Must and Mustn\'t', 'A2-043 Should for Advice'],
  sections: [
    { type: 'grammar', title: '1. Modal + be + participio', html: `
<table class="t"><tr><th>Modal</th><th>Ejemplo</th><th>Significado</th></tr>
<tr><td>can</td><td><i>Tickets <b>can be bought</b> online.</i></td><td>es posible</td></tr>
<tr><td>must / have to</td><td><i>Phones <b>must be turned off</b>.</i></td><td>es obligatorio</td></tr>
<tr><td>must not</td><td><i>Bags <b>must not be left</b> unattended.</i></td><td>está prohibido</td></tr>
<tr><td>should</td><td><i>The form <b>should be signed</b> in blue ink.</i></td><td>es recomendable</td></tr>
<tr><td>may / might</td><td><i>The event <b>may be canceled</b> if it rains.</i></td><td>es posible</td></tr>
<tr><td>will</td><td><i>You <b>will be contacted</b> by email.</i></td><td>pasará</td></tr></table>
<p><b>be</b> nunca cambia después del modal: ✗ <i>can is bought</i> / ✗ <i>must are turned</i>.</p>` },
    { type: 'grammar', title: '2. Preguntas y have to', html: `
<div class="card inner"><p><b>Preguntas</b>: modal + sujeto + be + participio</p>
<p><i><b>Can</b> it <b>be fixed</b>? <b>Should</b> the windows <b>be closed</b>?</i></p></div>
<div class="card inner"><p><b>have to</b> cambia según el sujeto y el tiempo:</p>
<p><i>The rent <b>has to be paid</b> by the 5th. The documents <b>had to be translated</b>.</i></p>
<p>Pregunta: <i><b>Does</b> it <b>have to be done</b> today?</i></p></div>
<p>Las reglas oficiales prefieren la pasiva porque no importa quién cumple la regla: aplica a todos.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'turn off', es: 'apagar', sounds: 'tern ÓF', ipa: 'ˌtərn ˈɔf', ex: 'Phones must be turned off.', exEs: 'Los teléfonos deben apagarse.', notes: '' },
      { en: 'unattended', es: 'sin vigilancia, desatendido', sounds: 'an-a-TÉN-did', ipa: 'ˌʌnəˈtɛndəd', ex: 'Bags must not be left unattended.', exEs: 'No deje su equipaje sin vigilancia.', notes: '' },
      { en: 'form', es: 'formulario', sounds: 'FÓRM', ipa: 'ˈfɔrm', ex: 'The form should be signed.', exEs: 'El formulario debe firmarse.', notes: '' },
      { en: 'fill in / fill out', es: 'llenar (formulario)', sounds: 'fil ÁUT', ipa: 'ˌfɪl ˈaʊt', ex: 'This form must be filled out in English.', exEs: 'Este formulario debe llenarse en inglés.', notes: 'EE. UU.: fill out.' },
      { en: 'return', es: 'devolver', sounds: 'ri-TÉRN', ipa: 'rɪˈtərn', ex: 'Books should be returned by Friday.', exEs: 'Los libros deben devolverse antes del viernes.', notes: '' },
      { en: 'payment', es: 'pago', sounds: 'PÉI-ment', ipa: 'ˈpeɪmənt', ex: 'Payment can be made by card.', exEs: 'Se puede pagar con tarjeta.', notes: '' },
      { en: 'on an empty stomach', es: 'en ayunas', sounds: 'on an EMP-ti STÁ-mak', ipa: 'ɑn ən ˈɛmpti ˈstʌmək', ex: "It shouldn't be taken on an empty stomach.", exEs: 'No debe tomarse en ayunas.', notes: '' },
      { en: 'contact', es: 'contactar', sounds: 'KÓN-tækt', ipa: 'ˈkɑnˌtækt', ex: 'You will be contacted by email.', exEs: 'Lo contactaremos por correo.', notes: '' },
      { en: 'store', es: 'guardar, almacenar', sounds: 'STÓR', ipa: 'ˈstɔr', ex: 'Keep refrigerated. Must be stored below 5°C.', exEs: 'Mantener refrigerado. Debe guardarse debajo de 5 °C.', notes: '' },
      { en: 'fix', es: 'arreglar', sounds: 'FÍKS', ipa: 'ˈfɪks', ex: 'Can it be fixed?', exEs: '¿Se puede arreglar?', notes: '' },
      { en: 'ink', es: 'tinta', sounds: 'ÍNK', ipa: 'ˈɪŋk', ex: 'Sign in blue ink.', exEs: 'Firme con tinta azul.', notes: '' },
      { en: 'replace', es: 'reemplazar', sounds: 'ri-PLÉIS', ipa: 'rɪˈpleɪs', ex: 'The battery has to be replaced.', exEs: 'Hay que reemplazar la batería.', notes: '' }
    ] },
    { type: 'pron', title: '4. "be" débil', html: `<p>En la pasiva con modales, <b>be</b> es débil y se une al modal: <i>can be</i> /kən bi/, <i>must be</i> /ˈməs bi/ (la t casi desaparece). El acento va en el participio.</p>`,
      items: [{ en: 'Tickets can be bought online.', ipa: 'ˈtɪkəts kən bi ˈbɔt ˈɑnˌlaɪn' }, { en: 'Phones must be turned off.', ipa: 'ˈfoʊnz məs bi ˈtərnd ˈɔf' }, { en: 'Can it be fixed?', ipa: 'kən ɪt bi ˈfɪkst' }, { en: 'unattended', ipa: 'ˌʌnəˈtɛndəd' }] },
    { type: 'secrets', items: [
      { t: 'Lenguaje de carteles', d: 'Aeropuertos, hospitales y bibliotecas usan modales pasivos: "Liquids must be placed in a clear bag". Reconocerlos te ahorra problemas.' },
      { t: 'Hay que…', d: '"Hay que pagar antes del 5" se puede traducir como "It has to be paid by the 5th". Muy útil cuando no hay un sujeto claro.' },
      { t: 'Prospectos', d: 'Los prospectos de medicinas dicen "should not be taken with alcohol". Lee con atención "should not" y "must not".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una biblioteca', lines: [
      { who: 'You', en: 'Hi, can these books be borrowed?', es: 'Hola, ¿se pueden pedir prestados estos libros?' },
      { who: 'Librarian', en: 'Yes, but they have to be returned within two weeks.', es: 'Sí, pero deben devolverse en dos semanas.' },
      { who: 'You', en: 'Can they be renewed online?', es: '¿Se pueden renovar en línea?' },
      { who: 'Librarian', en: 'Yes, they can. But reference books must not be taken out of the library.', es: 'Sí. Pero los libros de consulta no pueden sacarse de la biblioteca.' },
      { who: 'You', en: 'OK. Does this form have to be filled out?', es: 'Bien. ¿Hay que llenar este formulario?' },
      { who: 'Librarian', en: "Yes, it should be signed at the bottom. You'll be contacted when your card is ready.", es: 'Sí, debe firmarse abajo. La contactaremos cuando su carné esté listo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Tickets can ___ online.', options: ['be bought', 'buy', 'are bought'], answer: 0, explain: 'modal + be + participio.' },
    { type: 'mc', q: 'Phones must ___ off.', options: ['be turned', 'turned', 'turn'], answer: 0, explain: 'must be + participio.' },
    { type: 'mc', q: '___ it be fixed?', options: ['Can', 'Is', 'Does'], answer: 0, explain: 'Pregunta con modal.' },
    { type: 'fill', q: 'Bags must not be left ___ . (sin vigilancia)', answers: ['unattended'], explain: 'unattended.' },
    { type: 'fill', q: 'The rent has to be ___ by the 5th. (pay)', answers: ['paid'], explain: 'Participio irregular.' },
    { type: 'fill', q: 'You will be ___ by email. (contact)', answers: ['contacted'], explain: 'will be + participio.' },
    { type: 'match', pairs: [['form', 'formulario'], ['payment', 'pago'], ['ink', 'tinta'], ['replace', 'reemplazar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The form should signed in blue ink."', answers: ['The form should be signed in blue ink.', 'The form should be signed in blue ink'], explain: 'Falta be.' },
    { type: 'translate', dir: 'es-en', q: 'Se puede pagar con tarjeta.', answers: ['Payment can be made by card', 'You can pay by card', 'It can be paid by card'], explain: 'can be made.' },
    { type: 'speak', say: 'Phones must be turned off, and bags must not be left unattended.', es: 'Lee dos reglas de un aeropuerto.' }
  ],
  test: [
    { type: 'mc', q: 'This medicine ___ be taken on an empty stomach.', options: ["shouldn't", "doesn't", "isn't"], answer: 0, explain: 'should not be.' },
    { type: 'mc', q: 'The event ___ be canceled if it rains.', options: ['may', 'is', 'does'], answer: 0, explain: 'Posibilidad.' },
    { type: 'mc', q: '___ it have to be done today?', options: ['Does', 'Has', 'Must'], answer: 0, explain: 'have to → does.' },
    { type: 'mc', q: 'The documents ___ translated last year.', options: ['had to be', 'must be', 'have to'], answer: 0, explain: 'Pasado de have to.' },
    { type: 'listen', say: 'Books should be returned by Friday.', options: ['Books should be returned by Friday.', 'Books should be returned on Friday.', 'Books could be returned by Friday.'], answer: 0, explain: 'should / by.' },
    { type: 'fill', q: 'This form must be filled ___ in English.', answers: ['out', 'in'], explain: 'fill out / fill in.' },
    { type: 'fill', q: 'The battery has to be ___ . (reemplazar)', answers: ['replaced'], explain: 'Participio.' },
    { type: 'fix', q: 'Corrige: "Liquids must are placed in a clear bag."', answers: ['Liquids must be placed in a clear bag.', 'Liquids must be placed in a clear bag'], explain: 'must be.' },
    { type: 'translate', dir: 'es-en', q: '¿Se puede arreglar?', answers: ['Can it be fixed', 'Can it be repaired'], explain: 'Can + be + participio.' },
    { type: 'order', words: ['be', 'online', 'can', 'tickets', 'bought'], answer: 'tickets can be bought online', explain: 'modal + be + participio.' }
  ],
  summary: {
    rules: ['modal + be + participio.', 'have to be cambia según el tiempo (has / had to be).', 'Reglas, instrucciones, posibilidades.'],
    avoid: ['Omitir be.', '"must are / can is".'],
    remember: 'Se puede comprar = can be bought.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — English modal verbs', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' }
  ],
  verification: 'Pasiva con modales y con have to revisada con las descripciones de la voz pasiva y los modales del inglés. Avisos y reglas son ejemplos genéricos. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
