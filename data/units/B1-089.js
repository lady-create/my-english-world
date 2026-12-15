export default {
  id: 'B1-089',
  objective: 'Contar una anécdota en voz alta de forma interesante: estructura (contexto, problema, clímax, final), tiempos narrativos, conectores, y reacciones del oyente.',
  learn: [
    'Estructura: gancho ("You won\'t believe what happened…") → contexto (pasado continuo) → problema → clímax → final y reflexión.',
    'Tiempos: pasado continuo para el fondo (It was raining), pasado simple para acciones (Suddenly, the lights went out), pasado perfecto para lo anterior (I had forgotten my keys).',
    'Conectores de historia: At first, Then, Suddenly, All of a sudden, Luckily, Unfortunately, In the end.',
    'Como oyente: reacciona (No way! Really? What happened next? Oh no!).'
  ],
  realLife: 'Contar anécdotas en reuniones, cenas o entrevistas, y hacer la parte de narración de un examen oral con fluidez y expresividad.',
  prereq: ['B1-008 Narrative Tenses Together', 'A2-014 Telling a Story', 'B1-064 Manage To'],
  sections: [
    { type: 'text', title: '1. El arco de una anécdota', html: `
<table class="t"><tr><th>Parte</th><th>Función</th><th>Ejemplo</th></tr>
<tr><td>Gancho</td><td>Captar atención</td><td><i>You won't believe what happened to me last week!</i></td></tr>
<tr><td>Contexto</td><td>Dónde, cuándo, quién</td><td><i>I was waiting for the bus. It was raining, and I was late.</i></td></tr>
<tr><td>Problema</td><td>Algo inesperado</td><td><i>Suddenly, I realized I had left my wallet at home.</i></td></tr>
<tr><td>Clímax</td><td>Momento de máxima tensión</td><td><i>The bus arrived, and I had no money!</i></td></tr>
<tr><td>Final</td><td>Cómo se resolvió</td><td><i>Luckily, the driver let me pay the next day.</i></td></tr>
<tr><td>Reflexión</td><td>Qué aprendiste / cómo te sentiste</td><td><i>Now I always check my bag before I leave!</i></td></tr></table>` },
    { type: 'text', title: '2. Anécdota modelo', html: `
<div class="card inner"><p><i>"You won't believe what happened on my first day at my new job. I was walking to the office, and I was feeling really nervous. When I got to the building, I realized I had forgotten my ID card, so the security guard didn't let me in. I called my new boss, but she wasn't answering. I was panicking! Then, all of a sudden, a woman behind me said, 'Don't worry, he's with me.' It was my boss! She had just arrived. In the end, we laughed about it, and now it's our favorite office story."</i></p></div>
<p><small>Anécdota escrita para esta unidad; personas ficticias.</small></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'anecdote', es: 'anécdota', sounds: 'Á-nek-dout', ipa: 'ˈænɪkˌdoʊt', ex: 'Tell us a funny anecdote.', exEs: 'Cuéntanos una anécdota graciosa.', notes: '' },
      { en: "You won't believe…", es: 'No te vas a creer…', sounds: 'yu uount bi-LÍIV', ipa: 'ju ˈwoʊnt bɪˈliv', ex: "You won't believe what happened!", exEs: '¡No te vas a creer lo que pasó!', notes: '' },
      { en: 'suddenly', es: 'de repente', sounds: 'SÁ-den-li', ipa: 'ˈsʌdənli', ex: 'Suddenly, the lights went out.', exEs: 'De repente, se fue la luz.', notes: '' },
      { en: 'all of a sudden', es: 'de pronto', sounds: 'ol ov a SÁ-den', ipa: 'ˈɔl əv ə ˈsʌdən', ex: 'All of a sudden, it started to rain.', exEs: 'De pronto empezó a llover.', notes: '' },
      { en: 'luckily', es: 'por suerte', sounds: 'LÁ-ki-li', ipa: 'ˈlʌkəli', ex: 'Luckily, nobody was hurt.', exEs: 'Por suerte, nadie salió herido.', notes: '' },
      { en: 'unfortunately', es: 'por desgracia', sounds: 'an-FÓR-chu-nat-li', ipa: 'ʌnˈfɔrtʃənətli', ex: 'Unfortunately, the shop was closed.', exEs: 'Por desgracia, la tienda estaba cerrada.', notes: '' },
      { en: 'in the end', es: 'al final', sounds: 'in di ÉND', ipa: 'ɪn ði ˈɛnd', ex: 'In the end, everything was fine.', exEs: 'Al final, todo salió bien.', notes: '' },
      { en: 'realize', es: 'darse cuenta', sounds: 'RÍI-a-lais', ipa: 'ˈriəˌlaɪz', ex: 'I realized I had lost my keys.', exEs: 'Me di cuenta de que había perdido mis llaves.', notes: 'Falso amigo: no es "realizar".' },
      { en: 'panic', es: 'entrar en pánico', sounds: 'PÁ-nik', ipa: 'ˈpænɪk', ex: 'I was panicking!', exEs: '¡Estaba en pánico!', notes: 'panicking con ck.' },
      { en: 'embarrassed', es: 'avergonzado', sounds: 'im-BÁ-rast', ipa: 'ɪmˈbærəst', ex: 'I felt so embarrassed.', exEs: 'Me sentí muy avergonzado.', notes: 'Falso amigo: no es "embarazada".' },
      { en: 'No way!', es: '¡No puede ser!', sounds: 'nou UÉI', ipa: 'ˈnoʊ ˈweɪ', ex: 'No way! What did you do?', exEs: '¡No puede ser! ¿Qué hiciste?', notes: 'Reacción del oyente.' },
      { en: 'What happened next?', es: '¿Qué pasó después?', sounds: 'uat JÁ-pend nekst', ipa: 'ˈwʌt ˈhæpənd ˈnɛkst', ex: 'And what happened next?', exEs: '¿Y qué pasó después?', notes: '' }
    ] },
    { type: 'pron', title: '4. Contar con emoción', html: `<p>Al contar una historia, <b>varía la velocidad y el tono</b>: más rápido en la acción, una pausa antes del clímax (<i>And then… | it was my boss!</i>), y énfasis en las palabras emocionales (<i>I was <b>SO</b> nervous</i>). Los finales -ed: <i>realized</i> /d/, <i>panicked</i> /t/, <i>waited</i> /ɪd/.</p>`,
      items: [{ en: "You won't believe what happened!", ipa: 'ju ˈwoʊnt bɪˈliv ˈwʌt ˈhæpənd' }, { en: 'All of a sudden, it started to rain.', ipa: 'ˈɔl əv ə ˈsʌdən ɪt ˈstɑrtəd tə ˈreɪn' }, { en: 'embarrassed', ipa: 'ɪmˈbærəst' }, { en: 'unfortunately', ipa: 'ʌnˈfɔrtʃənətli' }] },
    { type: 'secrets', items: [
      { t: 'Falsos amigos de historia', d: 'realize = darse cuenta (no "realizar"); embarrassed = avergonzado (no "embarazada": pregnant); actually = en realidad.' },
      { t: 'Estilo directo', d: 'Repetir lo que alguien dijo ("She said, \'Don\'t worry, he\'s with me\'") da vida a la historia, más que el estilo indirecto.' },
      { t: 'Ten 3 anécdotas listas', d: 'Prepara tres historias (una graciosa, una de un viaje, una de un problema resuelto). Sirven para conversaciones, entrevistas y exámenes.' }
    ] },
    { type: 'dialogue', title: '5. Contar y reaccionar', lines: [
      { who: 'You', en: "You won't believe what happened on my first day at work!", es: '¡No te vas a creer lo que pasó en mi primer día de trabajo!' },
      { who: 'Friend', en: 'What? Tell me!', es: '¿Qué? ¡Cuéntame!' },
      { who: 'You', en: "I had forgotten my ID card, so security didn't let me in.", es: 'Había olvidado mi tarjeta de identificación, así que seguridad no me dejó entrar.' },
      { who: 'Friend', en: 'Oh no! What happened next?', es: '¡Ay, no! ¿Qué pasó después?' },
      { who: 'You', en: "All of a sudden, a woman behind me said, 'He's with me.' It was my new boss!", es: 'De pronto, una mujer detrás de mí dijo: "Viene conmigo". ¡Era mi nueva jefa!' },
      { who: 'Friend', en: 'No way! That was lucky. I would have felt so embarrassed!', es: '¡No puede ser! Qué suerte. ¡Yo me habría muerto de vergüenza!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Para el contexto (fondo) de la historia:', options: ['It was raining and I was waiting for the bus.', 'It rained and I waited for the bus suddenly.'], answer: 0, explain: 'Pasado continuo.' },
    { type: 'mc', q: '"I realized I had left my wallet" — had left indica…', options: ['algo anterior al momento de darse cuenta', 'algo futuro'], answer: 0, explain: 'Pasado perfecto.' },
    { type: 'mc', q: 'Buena reacción del oyente:', options: ['No way! What happened next?', 'OK. Bye.'], answer: 0, explain: 'Interés.' },
    { type: 'fill', q: '___ , nobody was hurt. (por suerte)', answers: ['Luckily', 'Fortunately'], explain: 'Luckily.' },
    { type: 'fill', q: 'All of a ___ , it started to rain. (de pronto)', answers: ['sudden'], explain: 'all of a sudden.' },
    { type: 'fill', q: 'In the ___ , everything was fine. (al final)', answers: ['end'], explain: 'in the end.' },
    { type: 'match', pairs: [['realize', 'darse cuenta'], ['embarrassed', 'avergonzado'], ['unfortunately', 'por desgracia'], ['anecdote', 'anécdota']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "When I arrived, I realized I forgot my keys at home." (antes)', answers: ['When I arrived, I realized I had forgotten my keys at home.', 'When I arrived, I realized I had left my keys at home.', 'When I arrived, I realised I had forgotten my keys at home.'], explain: 'Pasado perfecto.' },
    { type: 'translate', dir: 'es-en', q: '¡No te vas a creer lo que pasó!', answers: ["You won't believe what happened", 'You will not believe what happened'], explain: 'Gancho.' },
    { type: 'speak', say: "You won't believe what happened! All of a sudden, the lights went out.", es: 'Cuenta con emoción.' },
    { type: 'write', q: 'Escribe una anécdota real o inventada (100–130 palabras) con gancho, contexto, problema, clímax, final y reflexión. Usa los tres tiempos narrativos.', model: "You won't believe what happened on my last vacation. My friends and I were driving to the beach, and we were singing in the car. Suddenly, the car stopped in the middle of the road. We had forgotten to check the gas! There were no gas stations nearby, and our phones had no signal. We were starting to panic when an old farmer appeared with his truck. He gave us some fuel and refused to take our money. In the end, we arrived at the beach two hours late, but we had a great story to tell. Now I always check the tank before a trip!", checklist: ['Gancho al inicio', 'Pasado continuo para el contexto', 'Pasado perfecto para algo anterior', 'Conectores (Suddenly, In the end…)', 'Reflexión final'] }
  ],
  test: [
    { type: 'mc', q: '"embarrassed" significa…', options: ['avergonzado', 'embarazada'], answer: 0, explain: 'Falso amigo.' },
    { type: 'mc', q: '"realize" significa…', options: ['darse cuenta', 'realizar'], answer: 0, explain: 'Falso amigo.' },
    { type: 'mc', q: 'Antes del clímax, al hablar, conviene…', options: ['hacer una pausa', 'hablar más rápido sin parar'], answer: 0, explain: 'Pausa dramática.' },
    { type: 'mc', q: 'Parte final de la anécdota:', options: ['Reflexión / cómo terminó', 'Gancho'], answer: 0, explain: 'Final.' },
    { type: 'listen', say: "I had forgotten my ID card, so security didn't let me in.", options: ["I had forgotten my ID card, so security didn't let me in.", "I had forgotten my keys, so I couldn't open the door.", "I had lost my phone, so I couldn't call my boss."], answer: 0, explain: 'ID card / security.' },
    { type: 'fill', q: '___ , the shop was closed. (por desgracia)', answers: ['Unfortunately'], explain: 'Unfortunately.' },
    { type: 'fill', q: 'And what happened ___ ? (después)', answers: ['next', 'then', 'after that'], explain: 'What happened next?' },
    { type: 'fix', q: 'Corrige: "I was so embarrassing when I fell."', answers: ['I was so embarrassed when I fell.', 'I was so embarrassed when I fell', 'I felt so embarrassed when I fell.'], explain: '-ed = cómo te sientes.' },
    { type: 'translate', dir: 'es-en', q: 'De repente, se fue la luz.', answers: ['Suddenly, the lights went out', 'Suddenly the lights went out', 'All of a sudden, the lights went out', 'Suddenly, the power went out'], explain: 'Suddenly.' },
    { type: 'order', words: ['believe', "won't", 'what', 'You', 'happened'], answer: "You won't believe what happened", explain: 'Gancho.' }
  ],
  summary: {
    rules: ['Gancho → contexto → problema → clímax → final → reflexión.', 'Pasado continuo (fondo), simple (acciones), perfecto (antes).', 'Conectores: Suddenly, Luckily, In the end.'],
    avoid: ['Contar todo en presente sin orden.', 'realize = realizar; embarrassed = embarazada.', 'Hablar con el mismo tono todo el tiempo.'],
    remember: '"You won\'t believe what happened…"'
  },
  sources: [
    { name: 'Wikipedia — Anecdote', url: 'https://en.wikipedia.org/wiki/Anecdote' },
    { name: 'Wikipedia — Dramatic structure', url: 'https://en.wikipedia.org/wiki/Dramatic_structure' },
    { name: 'Wikipedia — False friend', url: 'https://en.wikipedia.org/wiki/False_friend' }
  ],
  verification: 'Estructura narrativa (exposición, conflicto, clímax, desenlace) revisada con el artículo de estructura dramática; falsos amigos clásicos para hispanohablantes. Anécdotas escritas para la unidad con personas ficticias. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
