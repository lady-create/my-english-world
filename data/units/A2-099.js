export default {
  id: 'A2-099',
  objective: 'Hacer un simulacro completo del nivel A2 (gramática, vocabulario, lectura, comprensión auditiva y escritura), conocer tu puntaje y saber qué repasar antes del examen final A2-100.',
  learn: [
    'Formato del simulacro: 30 preguntas calificadas + 1 tarea de escritura y 2 de expresión oral autoevaluadas.',
    'Gestión del tiempo: unos 45 minutos en total.',
    'Cómo usar los resultados: cada pregunta indica la unidad que debes repasar.',
    'Estrategias: lee las preguntas antes del texto, descarta opciones, cuida los tiempos verbales y revisa al final.'
  ],
  realLife: 'Simular un examen reduce los nervios y te muestra exactamente qué dominas y qué no. Es el último paso antes del examen integral A2-100 y una buena preparación para exámenes oficiales de nivel A2.',
  prereq: ['A2-091 Reading A2', 'A2-092 Listening A2', 'A2-093 Writing A2', 'A2-094 Speaking A2'],
  sections: [
    { type: 'text', title: '1. Cómo funciona el simulacro', html: `
<table class="t"><tr><th>Parte</th><th>Qué evalúa</th><th>Tiempo</th></tr>
<tr><td>Gramática y vocabulario (20)</td><td>Pasado, futuro, Present Perfect, modales, cuantificadores, patrones verbales, conectores y situaciones cotidianas</td><td>15 min</td></tr>
<tr><td>Lectura (5)</td><td>El texto de la sección 2</td><td>10 min</td></tr>
<tr><td>Comprensión auditiva (3) y dictado (2)</td><td>Mensajes y frases cortas</td><td>5 min</td></tr>
<tr><td>Escritura (en Práctica)</td><td>Un correo de 70–90 palabras</td><td>10 min</td></tr>
<tr><td>Expresión oral (en Práctica)</td><td>Hablar de una experiencia y de planes</td><td>5 min</td></tr></table>
<p><b>Para aprobar:</b> 80 % de las preguntas calificadas. Si fallas una, la explicación te dice qué unidad repasar.</p>
<p>Haz primero la <b>Práctica</b> (calentamiento, escritura y oral) y luego el <b>examen de la unidad</b>.</p>` },
    { type: 'text', title: '2. Texto para la lectura', html: `
<div class="card inner"><p><b>A New Life in the Mountains</b></p>
<p>Two years ago, Marco and his wife Elena decided to leave the city. They were tired of the traffic and the noise, so they moved to a small town in the mountains. At first, it wasn't easy. There were only a few shops, and the internet was really slow. Marco, who is a web designer, had to work from a café in the main square because it had the best Wi-Fi in town!</p>
<p>Now they are much happier. Marco works from home, and Elena has opened a small bakery. "I used to work in an office for ten hours a day," she says. "Now I start at five in the morning, but I love what I do." Their bread has become very popular, and people from other towns come to buy it on weekends.</p>
<p>They have never regretted their decision. However, they miss some things from the city, like the cinemas and their old friends. "Our friends visit us in the summer," says Marco. "When they leave, they always want to stay longer."</p></div>
<p><small>Texto escrito para el simulacro; los personajes son ficticios.</small></p>` },
    { type: 'vocab', title: '3. Vocabulario del texto', items: [
      { en: 'at first', es: 'al principio', sounds: 'at FÉRST', ipa: 'ət ˈfɜrst', ex: "At first, it wasn't easy.", exEs: 'Al principio, no fue fácil.', notes: '' },
      { en: 'web designer', es: 'diseñador web', sounds: 'UÉB di-SÁI-ner', ipa: 'ˈwɛb dɪˌzaɪnər', ex: 'Marco is a web designer.', exEs: 'Marco es diseñador web.', notes: 'g muda.' },
      { en: 'bakery', es: 'panadería', sounds: 'BÉI-ke-ri', ipa: 'ˈbeɪkəri', ex: 'Elena opened a bakery.', exEs: 'Elena abrió una panadería.', notes: '' },
      { en: 'popular', es: 'popular, solicitado', sounds: 'PÁ-piu-ler', ipa: 'ˈpɑpjələr', ex: 'Their bread is very popular.', exEs: 'Su pan es muy solicitado.', notes: '' },
      { en: 'regret', es: 'arrepentirse de', sounds: 'ri-GRÉT', ipa: 'rɪˈɡrɛt', ex: "They haven't regretted it.", exEs: 'No se han arrepentido.', notes: '' },
      { en: 'miss', es: 'extrañar', sounds: 'MÍS', ipa: 'ˈmɪs', ex: 'They miss the cinemas.', exEs: 'Extrañan los cines.', notes: '' },
      { en: 'stay longer', es: 'quedarse más tiempo', sounds: 'stei LÓN-guer', ipa: 'ˈsteɪ ˈlɔŋɡər', ex: 'They always want to stay longer.', exEs: 'Siempre quieren quedarse más.', notes: '' },
      { en: 'main square', es: 'plaza principal', sounds: 'méin SKUÉR', ipa: 'ˈmeɪn ˈskwɛr', ex: 'The café is in the main square.', exEs: 'El café está en la plaza principal.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Lee las preguntas primero', d: 'Antes de leer el texto, mira las 5 preguntas de lectura. Así sabes qué buscar.' },
      { t: 'El tiempo verbal es la pista', d: 'Muchas preguntas A2 se resuelven mirando las palabras de tiempo: ago, last, yesterday (pasado); never, ever, just, yet (Present Perfect); tomorrow, next (futuro).' },
      { t: 'Si fallas, no pasa nada', d: 'El simulacro es para descubrir qué repasar. Anota las unidades que te indique cada error y repásalas antes del A2-100.' },
      { t: 'Escritura: los 3 puntos', d: 'En la tarea de escritura, marca los 3 puntos que pide y verifica al final que los incluiste todos.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: antes del examen', lines: [
      { who: 'Friend', en: 'Are you nervous about the exam?', es: '¿Estás nerviosa por el examen?' },
      { who: 'You', en: "A bit. I've studied a lot, but I always make mistakes with the Present Perfect.", es: 'Un poco. He estudiado mucho, pero siempre me equivoco con el Present Perfect.' },
      { who: 'Friend', en: "Don't worry. Read the questions carefully and look for time words.", es: 'No te preocupes. Lee las preguntas con cuidado y busca las palabras de tiempo.' },
      { who: 'You', en: "Good idea. If I finish early, I'll check everything again.", es: 'Buena idea. Si termino temprano, revisaré todo otra vez.' },
      { who: 'Friend', en: "You're going to do great!", es: '¡Te va a ir genial!' }
    ] }
  ],
  practice: [
    { type: 'write', q: 'Escritura (10 min): escribe un correo de 70–90 palabras a una amiga extranjera. Incluye: 1) algo que hiciste el mes pasado, 2) algo que nunca has hecho y quieres hacer, 3) tus planes para el próximo fin de semana.', model: "Hi Kate,\n\nHow are you? Last month I went to Paracas with my cousins. We took a boat to the islands and saw a lot of sea lions. It was amazing!\n\nI've never tried surfing, but I'd love to learn. Maybe we can take a class together when you visit.\n\nNext weekend I'm going to stay home because I have an exam on Monday. I need to study a lot!\n\nWrite back soon.\n\nLove,\nSofía", checklist: ['Los 3 puntos de la tarea', 'Past Simple, Present Perfect y going to bien usados', 'Saludo, párrafos y cierre informales', 'Al menos 3 conectores (and, but, because, so, when)'] },
    { type: 'speak', say: "Tell me about a trip you took. — Last year I went to… I traveled by… The best part was… because…", es: 'Oral (1 minuto): cuenta un viaje en pasado, con detalles y una razón.' },
    { type: 'speak', say: "What are your plans for next year? — I'm going to… I'd like to… I might… because…", es: 'Oral (1 minuto): habla de tus planes con going to, would like to y might.' },
    { type: 'mc', q: 'Calentamiento: I ___ to Cusco last year.', options: ['have been', 'went', 'go'], answer: 1, explain: 'last year → Past Simple (A2-005).' },
    { type: 'mc', q: 'Calentamiento: Have you ___ sushi?', options: ['ever eaten', 'ever ate', 'never eat'], answer: 0, explain: 'ever + participio (A2-032).' },
    { type: 'mc', q: 'Calentamiento: You ___ smoke here. It\'s forbidden.', options: ["don't have to", "mustn't", 'should'], answer: 1, explain: "mustn't = prohibido (A2-041)." },
    { type: 'mc', q: 'Calentamiento: I enjoy ___ in the park.', options: ['walk', 'to walk', 'walking'], answer: 2, explain: 'enjoy + -ing (A2-062).' },
    { type: 'mc', q: 'Calentamiento: It was raining, ___ we stayed home.', options: ['because', 'so', 'although'], answer: 1, explain: 'Consecuencia (A2-073).' },
    { type: 'mc', q: 'Calentamiento: There are ___ people at the beach today. It\'s almost empty.', options: ['a lot of', 'few', 'much'], answer: 1, explain: 'few = pocos (A2-056).' },
    { type: 'mc', q: 'Calentamiento: I\'m ___ . This movie is so ___ .', options: ['bored / boring', 'boring / bored'], answer: 0, explain: '-ed / -ing (A2-078).' }
  ],
  test: [
    { type: 'mc', q: 'When I ___ home, my mom was cooking.', options: ['arrived', 'was arriving', 'arrive'], answer: 0, explain: 'Acción corta en pasado + continuo de fondo. Repasa A2-012.' },
    { type: 'mc', q: 'I ___ live in Arequipa, but now I live in Lima.', options: ['use to', 'used to', 'am used to'], answer: 1, explain: 'used to = solía. Repasa A2-015.' },
    { type: 'mc', q: 'Look at those clouds! It ___ rain.', options: ["'s going to", 'will', 'might to'], answer: 0, explain: 'Evidencia: going to. Repasa A2-024.' },
    { type: 'mc', q: "I'm meeting Ana ___ Friday at 6.", options: ['in', 'on', 'at'], answer: 1, explain: 'on + día. Repasa A2-025.' },
    { type: 'mc', q: 'She has ___ finished her homework. Now she\'s watching TV.', options: ['yet', 'already', 'ever'], answer: 1, explain: 'already. Repasa A2-034.' },
    { type: 'mc', q: '"Have you been to Mexico?" — "No, I ___ ."', options: ["didn't", "haven't", "don't"], answer: 1, explain: 'Respuesta corta del Present Perfect. Repasa A2-031.' },
    { type: 'mc', q: 'You look tired. You ___ go to bed early.', options: ['should', 'must to', 'have'], answer: 0, explain: 'Consejo: should. Repasa A2-043.' },
    { type: 'mc', q: 'I hurt ___ while I was cooking.', options: ['me', 'myself', 'mine'], answer: 1, explain: 'Reflexivo. Repasa A2-052.' },
    { type: 'mc', q: 'This coffee is ___ hot. I can\'t drink it.', options: ['too', 'enough', 'very much'], answer: 0, explain: 'too = demasiado. Repasa A2-054.' },
    { type: 'mc', q: 'My mom wants ___ her on Sundays.', options: ['that I call', 'me to call', 'me call'], answer: 1, explain: 'want + persona + to. Repasa A2-065.' },
    { type: 'mc', q: "I'm interested ___ learning Italian.", options: ['on', 'in', 'for'], answer: 1, explain: 'interested in + -ing. Repasa A2-066.' },
    { type: 'mc', q: '___ the hotel was old, it was very clean.', options: ['But', 'Although', 'So'], answer: 1, explain: 'although. Repasa A2-074.' },
    { type: 'mc', q: "When I ___ to Madrid, I'll send you a message.", options: ['will get', 'get', 'got'], answer: 1, explain: 'when + presente. Repasa A2-075.' },
    { type: 'mc', q: 'If you heat ice, it ___ .', options: ['melts', 'will melted', 'melted'], answer: 0, explain: 'Condicional cero. Repasa A2-076.' },
    { type: 'mc', q: 'We talked ___ two hours.', options: ['during', 'for', 'while'], answer: 1, explain: 'for + periodo. Repasa A2-077.' },
    { type: 'mc', q: 'En el hotel: "I have a reservation ___ the name Torres."', options: ['under', 'on', 'with'], answer: 0, explain: 'under the name. Repasa A2-081.' },
    { type: 'mc', q: 'En el aeropuerto: "Could I have an ___ seat?" (pasillo)', options: ['island', 'aisle', 'isle'], answer: 1, explain: 'aisle. Repasa A2-082.' },
    { type: 'mc', q: '"I\'d like to return this. Can I get a ___ ?" (reembolso)', options: ['receipt', 'refund', 'discount'], answer: 1, explain: 'refund. Repasa A2-083.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I am agree with you.', 'I agree with you.', 'I agreeing with you.'], answer: 1, explain: 'agree es verbo. Repasa A2-086.' },
    { type: 'mc', q: '"I need to ___ a decision."', options: ['do', 'make', 'have'], answer: 1, explain: 'make a decision. Repasa A2-098.' },
    { type: 'mc', local: true, q: 'Lectura: ¿Por qué se mudaron Marco y Elena?', options: ['Por el trabajo de Marco.', 'Estaban cansados del tráfico y el ruido.', 'Porque la ciudad era cara.'], answer: 1, explain: '"They were tired of the traffic and the noise".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Por qué Marco trabajaba en un café al principio?', options: ['Porque tenía el mejor wifi del pueblo.', 'Porque Elena trabajaba ahí.', 'Porque no tenía casa.'], answer: 0, explain: '"it had the best Wi-Fi in town".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué hacía Elena antes?', options: ['Era panadera.', 'Trabajaba diez horas al día en una oficina.', 'Era diseñadora web.'], answer: 1, explain: '"I used to work in an office for ten hours a day".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué extrañan de la ciudad?', options: ['El tráfico y el ruido.', 'Los cines y a sus viejos amigos.', 'Su antigua casa.'], answer: 1, explain: '"they miss… the cinemas and their old friends".' },
    { type: 'mc', local: true, q: 'Lectura: Verdadero, falso o no se dice: "Elena vende pan por internet."', options: ['Verdadero', 'Falso', 'No se dice'], answer: 2, explain: 'Solo dice que vienen de otros pueblos a comprarlo.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿a qué hora se verán?', say: "Let's meet at five. Actually, no, make it half past five.", options: ['5:00', '5:30', '5:15'], answer: 1, explain: 'Actually → cambio. Repasa A2-092.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué le pasó?', say: 'I twisted my ankle when I was running yesterday.', options: ['Se torció el tobillo.', 'Se cortó el dedo.', 'Le duele la cabeza.'], answer: 0, explain: 'twisted my ankle. Repasa A2-084.' },
    { type: 'listen', say: 'She stopped working last year.', options: ['She stopped working last year.', 'She stopped to work last year.', 'She stops working last year.'], answer: 0, explain: 'stop + -ing = dejar de. Repasa A2-069.' },
    { type: 'listen-type', say: "I've never been to Brazil.", answers: ["I've never been to Brazil", 'I have never been to Brazil'], explain: 'never + been. Repasa A2-032.' },
    { type: 'listen-type', say: 'Could you speak more slowly, please?', answers: ['Could you speak more slowly, please', 'Could you speak more slowly please'], explain: 'slowly. Repasa A2-071.' }
  ],
  summary: {
    rules: ['80 % para aprobar; cada error indica qué repasar.', 'Busca las palabras de tiempo para elegir el tiempo verbal.', 'Patrones: enjoy + -ing; want + persona + to; preposición + -ing.', 'Conectores: so, because, although, when + presente.'],
    avoid: ['Responder sin leer las opciones.', 'Olvidar puntos de la tarea de escritura.', 'Quedarte en una pregunta difícil: sigue y vuelve al final.'],
    remember: 'El simulacro te muestra el camino al A2-100.'
  },
  sources: [
    { name: 'Council of Europe — CEFR global scale (A2)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale' },
    { name: 'Cambridge English — A2 Key exam format', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/' }
  ],
  verification: 'Preguntas construidas a partir de los contenidos de las unidades A2-001 a A2-098, calibradas con la escala global A2 del MCER. Texto de lectura original con personajes ficticios.'
};
