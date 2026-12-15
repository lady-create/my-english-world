export default {
  id: 'B1-064',
  objective: 'Usar manage to para expresar que algo se logró a pesar de una dificultad, y compararlo con could y was able to.',
  learn: [
    'manage to + verbo = lograr hacer algo difícil: I managed to finish on time.',
    "Negativa: didn't manage to = no logré (a pesar de intentarlo): We didn't manage to get tickets.",
    'Indica esfuerzo o dificultad más que was able to. Se usa en todos los tiempos: I\'ll manage to…, I\'ve managed to…',
    'Expresiones útiles: I\'ll manage (me las arreglaré), How did you manage? (¿cómo lo lograste?).'
  ],
  realLife: 'Contar cómo resolviste un problema (un vuelo perdido, un examen, una entrega urgente) y tranquilizar a alguien: "Don\'t worry, I\'ll manage."',
  prereq: ['B1-063 Be Able To', 'A2-045 Could: Past Ability', 'A2-063 Verbs + To'],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<table class="t"><tr><th>Tiempo</th><th>Ejemplo</th></tr>
<tr><td>Pasado</td><td><i>It was raining, but we <b>managed to</b> get home.</i></td></tr>
<tr><td>Negativa</td><td><i>I <b>didn't manage to</b> see the doctor.</i></td></tr>
<tr><td>Pregunta</td><td><i><b>Did</b> you <b>manage to</b> call the bank?</i></td></tr>
<tr><td>Present perfect</td><td><i>She'<b>s managed to</b> save $500.</i></td></tr>
<tr><td>Futuro</td><td><i>I'm sure you'<b>ll manage to</b> find a job.</i></td></tr></table>
<div class="card inner"><p><b>manage</b> es un verbo normal: <i>managed</i> en pasado, <i>did/didn't</i> en preguntas y negativas. Siempre seguido de <b>to + verbo</b>: ✗ <i>I managed finishing.</i></p></div>` },
    { type: 'grammar', title: '2. could, was able to, managed to', html: `
<table class="t"><tr><th></th><th>could</th><th>was able to</th><th>managed to</th></tr>
<tr><td>Habilidad general pasada</td><td>✓</td><td>✓</td><td>✗</td></tr>
<tr><td>Logro concreto (afirmativa)</td><td>✗</td><td>✓</td><td>✓ (con esfuerzo)</td></tr>
<tr><td>No lo logré</td><td>✓ couldn't</td><td>✓ wasn't able to</td><td>✓ didn't manage to</td></tr></table>
<div class="card inner"><p><i>The traffic was terrible, but I <b>managed to</b> catch my flight.</i> → destaca la dificultad.</p>
<p><i>I <b>was able to</b> check in online.</i> → neutral.</p></div>
<div class="card inner"><p><b>Ojo:</b> <i>manage</i> también significa "dirigir": <i>She manages a hotel.</i> El contexto (y el <b>to + verbo</b>) te dice cuál es.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'manage to', es: 'lograr, conseguir', sounds: 'MÁ-nich tu', ipa: 'ˈmænɪdʒ tu', ex: 'I managed to finish on time.', exEs: 'Logré terminar a tiempo.', notes: '' },
      { en: 'manage (a business)', es: 'dirigir, administrar', sounds: 'MÁ-nich', ipa: 'ˈmænɪdʒ', ex: 'She manages a small hotel.', exEs: 'Dirige un pequeño hotel.', notes: '' },
      { en: 'despite', es: 'a pesar de', sounds: 'dis-PÁIT', ipa: 'dɪˈspaɪt', ex: 'Despite the rain, we managed to play.', exEs: 'A pesar de la lluvia, logramos jugar.', notes: 'Sin of.' },
      { en: 'traffic jam', es: 'atasco, tráfico', sounds: 'TRÁ-fik yam', ipa: 'ˈtræfɪk ˌdʒæm', ex: 'We were stuck in a traffic jam.', exEs: 'Estábamos atrapados en un atasco.', notes: '' },
      { en: 'catch a flight', es: 'alcanzar un vuelo', sounds: 'kach a FLÁIT', ipa: 'ˌkætʃ ə ˈflaɪt', ex: 'I managed to catch my flight.', exEs: 'Logré alcanzar mi vuelo.', notes: '' },
      { en: 'sold out', es: 'agotado', sounds: 'sould ÁUT', ipa: 'ˌsoʊld ˈaʊt', ex: 'The tickets were sold out.', exEs: 'Las entradas estaban agotadas.', notes: '' },
      { en: 'save (money)', es: 'ahorrar', sounds: 'SÉIV', ipa: 'ˈseɪv', ex: "She's managed to save $500.", exEs: 'Ha logrado ahorrar 500 dólares.', notes: '' },
      { en: 'on time', es: 'a tiempo, puntual', sounds: 'on TÁIM', ipa: 'ɑn ˈtaɪm', ex: 'We arrived on time.', exEs: 'Llegamos a tiempo.', notes: '' },
      { en: 'somehow', es: 'de alguna manera', sounds: 'SÁM-jau', ipa: 'ˈsʌmˌhaʊ', ex: 'Somehow, I managed to stay calm.', exEs: 'De alguna manera logré mantener la calma.', notes: '' },
      { en: 'stuck', es: 'atascado, atrapado', sounds: 'STÁK', ipa: 'ˈstʌk', ex: 'The door was stuck.', exEs: 'La puerta estaba atascada.', notes: '' },
      { en: 'eventually', es: 'finalmente, al final', sounds: 'i-VÉN-chu-a-li', ipa: 'ɪˈvɛntʃuəli', ex: 'Eventually, we managed to open it.', exEs: 'Al final logramos abrirla.', notes: 'Falso amigo: no es "eventualmente".' },
      { en: 'effort', es: 'esfuerzo', sounds: 'É-fort', ipa: 'ˈɛfərt', ex: 'It took a lot of effort.', exEs: 'Costó mucho esfuerzo.', notes: '' }
    ] },
    { type: 'pron', title: '4. manage y managed', html: `<p><i>manage</i> se dice /ˈmænɪdʒ/ ("MÁ-nich"), con la a abierta /æ/ y acento en la primera. En <i>managed to</i> la d final casi no se oye: /ˈmænɪdʒd tə/.</p>`,
      items: [{ en: 'manage', ipa: 'ˈmænɪdʒ' }, { en: 'I managed to catch my flight.', ipa: 'aɪ ˈmænɪdʒd tə ˈkætʃ maɪ ˈflaɪt' }, { en: 'eventually', ipa: 'ɪˈvɛntʃuəli' }, { en: 'despite', ipa: 'dɪˈspaɪt' }] },
    { type: 'secrets', items: [
      { t: '"I\'ll manage"', d: 'Si alguien te ofrece ayuda y no la necesitas: "Thanks, but I\'ll manage." Significa "me las arreglaré", educado y natural.' },
      { t: 'Falso amigo', d: 'eventually = al final, finalmente. "Eventualmente" (posiblemente, a veces) se dice possibly u occasionally.' },
      { t: 'Para contar historias', d: 'Combina problema + managed to: "The battery died, but I managed to find a charger." Hace tus anécdotas más vivas.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un viaje complicado', lines: [
      { who: 'Friend', en: 'How was your trip to the conference?', es: '¿Qué tal tu viaje a la conferencia?' },
      { who: 'You', en: 'Crazy! There was a huge traffic jam, but I managed to catch my flight.', es: '¡Una locura! Había un atasco enorme, pero logré alcanzar mi vuelo.' },
      { who: 'Friend', en: 'Wow. How did you manage?', es: 'Vaya. ¿Cómo lo lograste?' },
      { who: 'You', en: 'I got out of the taxi and took the train. Somehow, I arrived on time.', es: 'Me bajé del taxi y tomé el tren. De alguna manera llegué a tiempo.' },
      { who: 'Friend', en: 'And did you manage to see the city?', es: '¿Y lograste ver la ciudad?' },
      { who: 'You', en: "Not really. I didn't manage to visit the museum. It was sold out.", es: 'No mucho. No logré visitar el museo. Estaba agotado.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I managed to finish" significa…', options: ['Logré terminar (con dificultad).', 'Dirigí el final.'], answer: 0, explain: 'manage to = lograr.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['We managed to get tickets.', 'We managed getting tickets.', 'We managed get tickets.'], answer: 0, explain: 'manage to + verbo.' },
    { type: 'mc', q: '"She manages a hotel" significa…', options: ['Dirige un hotel.', 'Logró un hotel.'], answer: 0, explain: 'manage = dirigir.' },
    { type: 'fill', q: 'Did you ___ to call the bank? (lograr)', answers: ['manage'], explain: 'Did you manage to…?' },
    { type: 'fill', q: "I ___ manage to see the doctor. (no, pasado)", answers: ["didn't", 'did not'], explain: "didn't manage to." },
    { type: 'fill', q: 'The tickets were sold ___ . (agotadas)', answers: ['out'], explain: 'sold out.' },
    { type: 'match', pairs: [['despite', 'a pesar de'], ['somehow', 'de alguna manera'], ['eventually', 'al final'], ['effort', 'esfuerzo']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Despite of the rain, we managed to play."', answers: ['Despite the rain, we managed to play.', 'Despite the rain we managed to play.', 'In spite of the rain, we managed to play.'], explain: 'despite sin of.' },
    { type: 'translate', dir: 'es-en', q: 'Ha logrado ahorrar mucho dinero.', answers: ["She's managed to save a lot of money", 'She has managed to save a lot of money', "He's managed to save a lot of money", 'He has managed to save a lot of money'], explain: 'Present perfect.' },
    { type: 'speak', say: 'There was a huge traffic jam, but I managed to catch my flight.', es: 'Cuenta tu logro.' },
    { type: 'write', q: 'Cuenta en 3–4 oraciones un día difícil: el problema, lo que lograste hacer y algo que no lograste.', model: "Last Monday my alarm didn't ring. I woke up at 8:30, but I managed to get to work on time because I took a taxi. Eventually I finished my report, but I didn't manage to have lunch.", checklist: ['Expliqué el problema', 'Usé managed to', "Usé didn't manage to", 'Usé eventually o somehow'] }
  ],
  test: [
    { type: 'mc', q: 'Logro concreto con esfuerzo:', options: ['It was hard, but I managed to pass.', 'It was hard, but I could pass.'], answer: 0, explain: 'managed to.' },
    { type: 'mc', q: '"I was able to check in online" suena…', options: ['neutral, sin esfuerzo especial', 'como un gran esfuerzo'], answer: 0, explain: 'managed to destaca el esfuerzo; was able to es neutral.' },
    { type: 'mc', q: '"eventually" significa…', options: ['al final', 'tal vez'], answer: 0, explain: 'Falso amigo.' },
    { type: 'mc', q: 'Rechazar ayuda con amabilidad:', options: ["Thanks, but I'll manage.", "No, I don't manage."], answer: 0, explain: "I'll manage." },
    { type: 'listen', say: "I didn't manage to visit the museum.", options: ["I didn't manage to visit the museum.", 'I managed to visit the museum.', "I didn't manage to visit the market."], answer: 0, explain: "didn't / museum." },
    { type: 'fill', q: 'We were stuck in a traffic ___ . (atasco)', answers: ['jam'], explain: 'traffic jam.' },
    { type: 'fill', q: 'We arrived ___ time. (a tiempo)', answers: ['on'], explain: 'on time.' },
    { type: 'fix', q: 'Corrige: "Did you managed to fix it?"', answers: ['Did you manage to fix it?', 'Did you manage to fix it'], explain: 'did + manage.' },
    { type: 'translate', dir: 'es-en', q: 'Al final logramos abrir la puerta.', answers: ['Eventually, we managed to open the door', 'Eventually we managed to open the door', 'In the end, we managed to open the door', 'In the end we managed to open the door'], explain: 'eventually + managed to.' },
    { type: 'order', words: ['to', 'calm', 'managed', 'stay', 'I', 'Somehow,'], answer: 'Somehow, I managed to stay calm', explain: 'managed to.' }
  ],
  summary: {
    rules: ['manage to + verbo = lograr con esfuerzo.', "Verbo normal: managed, didn't manage to, Did you manage to…?", 'Logro concreto: was able to / managed to, no could.'],
    avoid: ['managed + -ing.', 'despite of.', 'Traducir eventually como "eventualmente".'],
    remember: "\"Thanks, but I'll manage.\""
  },
  sources: [
    { name: 'Wikipedia — English modal verbs (could vs. was able to)', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' },
    { name: 'Wikipedia — False friend', url: 'https://en.wikipedia.org/wiki/False_friend' }
  ],
  verification: 'Uso de manage to frente a could/was able to revisado con el artículo sobre verbos modales y gramáticas de referencia; eventually como falso amigo es un caso clásico citado en materiales para hispanohablantes. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
