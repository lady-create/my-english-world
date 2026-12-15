export default {
  id: 'B1-081',
  objective: 'Leer textos de 250–400 palabras con estrategias B1: oraciones temáticas, función de cada párrafo, referencias, deducir vocabulario e inferir la actitud del autor.',
  learn: [
    'Oración temática: la primera oración de un párrafo suele resumir su idea principal. Léelas primero para tener un mapa del texto.',
    'Función del párrafo: ¿presenta, da un ejemplo, contrasta, concluye? Los conectores (however, for example, as a result) lo indican.',
    'Deducir palabras: usa la categoría gramatical, el contexto y las palabras que se parecen al español (pero cuidado con los falsos amigos).',
    'Inferir: a veces el autor no lo dice directamente; busca adjetivos y adverbios (unfortunately, surprisingly) que muestran su actitud.'
  ],
  realLife: 'Leer artículos, noticias, correos largos del trabajo o instrucciones sin traducir palabra por palabra, y responder preguntas de comprensión en exámenes B1.',
  prereq: ['A2-091 Reading A2', 'B1-057 Combining Sentences', 'B1-031 Passive: Present'],
  sections: [
    { type: 'text', title: '1. Estrategias B1', html: `
<table class="t"><tr><th>Paso</th><th>Qué haces</th><th>Tiempo</th></tr>
<tr><td>1. Vista previa</td><td>Título, subtítulos, imágenes, primera y última oración.</td><td>30 s</td></tr>
<tr><td>2. Mapa</td><td>Lee solo las oraciones temáticas de cada párrafo.</td><td>1 min</td></tr>
<tr><td>3. Preguntas</td><td>Lee las preguntas antes de la lectura detallada.</td><td>1 min</td></tr>
<tr><td>4. Lectura detallada</td><td>Busca la parte del texto de cada pregunta. Subraya la evidencia.</td><td>Resto</td></tr></table>
<div class="card inner"><p><b>Deducir una palabra:</b> "The town was <b>flooded</b>: water covered the streets for days." → ¿Qué es? Un participio (adjetivo). Pista: <i>water covered the streets</i> → <b>inundado</b>.</p></div>` },
    { type: 'text', title: '2. Texto A — Un artículo', html: `
<div class="card inner"><p><b>The Town That Turned Off Its Screens</b></p>
<p>Last spring, the small town of Valle Claro tried an unusual experiment. For one month, the town council asked residents to switch off their phones, tablets and TVs every evening from 7 to 10 p.m. Nobody was forced to take part, but about 70 percent of families agreed to try.</p>
<p>At first, many people found it difficult. "The first week was terrible," says Marta Ruiz, a mother of two. "My kids kept asking for their tablets, and I kept checking my phone without thinking." However, things changed in the second week. Families started cooking together, playing board games and going for walks.</p>
<p>The results surprised even the organizers. The local library reported that it lent twice as many books as usual, and a survey showed that most participants were sleeping better. Not everyone was happy, though. Some teenagers complained that they felt isolated from their friends in other towns.</p>
<p>Now the council is planning to repeat the experiment every year. "We are not against technology," explains the mayor, Andrés Gil. "We simply want people to remember that there is life away from the screen."</p></div>
<p><small>Texto escrito para esta unidad; el pueblo y las personas son ficticios.</small></p>` },
    { type: 'vocab', title: '3. Vocabulario del texto', items: [
      { en: 'experiment', es: 'experimento', sounds: 'iks-PÉ-ri-ment', ipa: 'ɪkˈspɛrəmənt', ex: 'The town tried an experiment.', exEs: 'El pueblo probó un experimento.', notes: '' },
      { en: 'town council', es: 'ayuntamiento, concejo', sounds: 'taun KÁUN-sel', ipa: 'ˌtaʊn ˈkaʊnsəl', ex: 'The town council made a new rule.', exEs: 'El concejo hizo una nueva norma.', notes: '' },
      { en: 'switch off', es: 'apagar', sounds: 'suich ÓF', ipa: 'ˌswɪtʃ ˈɔf', ex: 'Switch off your phone.', exEs: 'Apaga tu teléfono.', notes: '= turn off.' },
      { en: 'force', es: 'obligar', sounds: 'FÓRS', ipa: 'ˈfɔrs', ex: 'Nobody was forced to take part.', exEs: 'Nadie fue obligado a participar.', notes: '' },
      { en: 'board game', es: 'juego de mesa', sounds: 'BÓRD gueim', ipa: 'ˈbɔrd ˌgeɪm', ex: 'We played board games.', exEs: 'Jugamos juegos de mesa.', notes: '' },
      { en: 'lend (lent)', es: 'prestar', sounds: 'LÉND (LÉNT)', ipa: 'ˈlɛnd (ˈlɛnt)', ex: 'The library lent more books.', exEs: 'La biblioteca prestó más libros.', notes: 'borrow = pedir prestado.' },
      { en: 'survey', es: 'encuesta', sounds: 'SÉR-vei', ipa: 'ˈsərˌveɪ', ex: 'A survey showed good results.', exEs: 'Una encuesta mostró buenos resultados.', notes: '' },
      { en: 'participant', es: 'participante', sounds: 'par-TÍ-si-pant', ipa: 'pɑrˈtɪsəpənt', ex: 'Most participants slept better.', exEs: 'La mayoría de los participantes durmió mejor.', notes: '' },
      { en: 'complain', es: 'quejarse', sounds: 'kom-PLÉIN', ipa: 'kəmˈpleɪn', ex: 'Some teenagers complained.', exEs: 'Algunos adolescentes se quejaron.', notes: '' },
      { en: 'isolated', es: 'aislado', sounds: 'ÁI-so-lei-tid', ipa: 'ˈaɪsəˌleɪtəd', ex: 'They felt isolated.', exEs: 'Se sintieron aislados.', notes: '' },
      { en: 'mayor', es: 'alcalde/alcaldesa', sounds: 'MÉI-or', ipa: 'ˈmeɪər', ex: 'The mayor explained the plan.', exEs: 'El alcalde explicó el plan.', notes: 'Falso amigo: no es "mayor".' },
      { en: 'though', es: 'sin embargo (al final)', sounds: 'ZÓU', ipa: 'ˈðoʊ', ex: 'Not everyone was happy, though.', exEs: 'Sin embargo, no todos estaban contentos.', notes: 'Informal, al final de la frase.' }
    ] },
    { type: 'pron', title: '4. Palabras engañosas del texto', html: `<p><i>mayor</i> /ˈmeɪər/ (alcalde) suena "méi-or". <i>survey</i> como sustantivo lleva el acento al inicio: <b>SUR</b>-vey. <i>though</i> /ðoʊ/: la gh no suena. <i>isolated</i> empieza con /aɪ/: "ái-so-lei-tid".</p>`,
      items: [{ en: 'mayor', ipa: 'ˈmeɪər' }, { en: 'survey', ipa: 'ˈsərˌveɪ' }, { en: 'though', ipa: 'ˈðoʊ' }, { en: 'isolated', ipa: 'ˈaɪsəˌleɪtəd' }] },
    { type: 'secrets', items: [
      { t: 'No se dice ≠ falso', d: 'En preguntas de verdadero/falso/no se dice, si el texto no lo menciona es "no se dice", aunque te parezca lógico o probable.' },
      { t: 'Las comillas', d: 'Las citas entre comillas suelen mostrar opiniones y emociones de las personas: son un buen lugar para preguntas de inferencia.' },
      { t: 'However y though', d: 'Cuando veas however al inicio o though al final, prepárate: viene un contraste, y las preguntas de examen adoran los contrastes.' }
    ] },
    { type: 'dialogue', title: '5. Comentar el texto', lines: [
      { who: 'Classmate', en: 'Did you read the article about Valle Claro?', es: '¿Leíste el artículo sobre Valle Claro?' },
      { who: 'You', en: 'Yes. The main idea is that a month without screens in the evening had positive effects.', es: 'Sí. La idea principal es que un mes sin pantallas por las noches tuvo efectos positivos.' },
      { who: 'Classmate', en: 'But it was hard at the beginning, right?', es: 'Pero fue difícil al principio, ¿no?' },
      { who: 'You', en: 'Right. The first week was terrible, but things changed in the second week.', es: 'Cierto. La primera semana fue terrible, pero las cosas cambiaron en la segunda.' },
      { who: 'Classmate', en: 'Do you think the mayor is against technology?', es: '¿Crees que el alcalde está en contra de la tecnología?' },
      { who: 'You', en: "No, he says it directly: they just want people to remember there's life away from the screen.", es: 'No, lo dice directamente: solo quieren que la gente recuerde que hay vida lejos de la pantalla.' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: '¿Cuál es la idea principal del texto?', options: ['Un mes sin pantallas por la noche tuvo resultados mayormente positivos.', 'El pueblo prohibió la tecnología.', 'Los adolescentes odian Valle Claro.'], answer: 0, explain: 'Resumen de todo el texto.' },
    { type: 'mc', local: true, q: '¿Qué función tiene el párrafo 3?', options: ['Presentar los resultados (buenos y malos).', 'Presentar el experimento.', 'Dar la opinión del alcalde.'], answer: 0, explain: '"The results surprised…"' },
    { type: 'mc', local: true, q: '"Nobody was forced to take part" significa que…', options: ['participar era voluntario', 'era obligatorio'], answer: 0, explain: 'force = obligar.' },
    { type: 'mc', local: true, q: 'En el párrafo 2, "it" en "found it difficult" se refiere a…', options: ['apagar las pantallas', 'el pueblo'], answer: 0, explain: 'Referencia.' },
    { type: 'fill', q: 'The library ___ twice as many books. (prestó)', answers: ['lent'], explain: 'lend → lent.' },
    { type: 'fill', q: 'A ___ showed that people were sleeping better. (encuesta)', answers: ['survey'], explain: 'survey.' },
    { type: 'match', pairs: [['mayor', 'alcalde'], ['complain', 'quejarse'], ['isolated', 'aislado'], ['board game', 'juego de mesa']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The major of the town explained the plan."', answers: ['The mayor of the town explained the plan.', 'The mayor of the town explained the plan'], explain: 'mayor = alcalde.' },
    { type: 'translate', dir: 'es-en', q: 'Sin embargo, no todos estaban contentos.', answers: ['However, not everyone was happy', 'Not everyone was happy, though', 'However, not everybody was happy'], explain: 'however / though.' },
    { type: 'speak', say: 'The main idea is that a month without screens had positive effects.', es: 'Resume el texto.' },
    { type: 'write', q: 'Escribe un resumen del texto en 3 oraciones: qué pasó, los resultados y el plan para el futuro. No copies frases completas.', model: 'A small town asked families to turn off their screens every evening for a month. Although it was hard at first, families spent more time together, read more and slept better, but some teenagers felt lonely. The town wants to do it again every year.', checklist: ['Mencioné el experimento', 'Mencioné resultados positivos y negativos', 'Mencioné el futuro', 'Usé mis propias palabras'] }
  ],
  test: [
    { type: 'mc', local: true, q: '¿Cuántas familias participaron aproximadamente?', options: ['70 %', 'Todas', 'La mitad'], answer: 0, explain: '"about 70 percent".' },
    { type: 'mc', local: true, q: 'Verdadero, falso o no se dice: "Marta Ruiz tiene tres hijos."', options: ['Falso', 'Verdadero', 'No se dice'], answer: 0, explain: '"a mother of two".' },
    { type: 'mc', local: true, q: 'Verdadero, falso o no se dice: "Los adultos se quejaron más que los adolescentes."', options: ['No se dice', 'Verdadero', 'Falso'], answer: 0, explain: 'El texto solo menciona a los adolescentes.' },
    { type: 'mc', local: true, q: 'La actitud de los organizadores ante los resultados fue de…', options: ['sorpresa', 'decepción', 'enojo'], answer: 0, explain: '"surprised even the organizers".' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué cambió en la segunda semana?', say: 'However, things changed in the second week. Families started cooking together, playing board games and going for walks.', options: ['Las familias hacían más cosas juntas.', 'Los niños usaban más las tabletas.', 'El experimento terminó.'], answer: 0, explain: 'cooking together, board games, walks.' },
    { type: 'fill', q: 'Nobody was ___ to take part. (obligado)', answers: ['forced'], explain: 'forced.' },
    { type: 'fill', q: 'Some teenagers ___ that they felt isolated. (se quejaron)', answers: ['complained'], explain: 'complained.' },
    { type: 'fix', q: 'Corrige: "The library borrowed us a lot of books."', answers: ['The library lent us a lot of books.', 'The library lent us a lot of books'], explain: 'lend = prestar a alguien.' },
    { type: 'translate', dir: 'es-en', q: 'Apaga tu teléfono a las siete.', answers: ['Switch off your phone at seven', 'Turn off your phone at seven', 'Switch your phone off at seven', 'Turn your phone off at seven'], explain: 'switch off.' },
    { type: 'order', words: ['tried', 'The', 'an', 'town', 'experiment', 'unusual'], answer: 'The town tried an unusual experiment', explain: 'Oración temática.' }
  ],
  summary: {
    rules: ['Lee primero título y oraciones temáticas.', 'Identifica la función de cada párrafo con los conectores.', 'Deduce palabras por categoría y contexto; busca evidencia en el texto.'],
    avoid: ['Traducir palabra por palabra.', 'Responder con tu conocimiento y no con el texto.', 'Confundir "falso" con "no se dice".'],
    remember: 'Mapa primero, detalles después.'
  },
  sources: [
    { name: 'Wikipedia — Topic sentence', url: 'https://en.wikipedia.org/wiki/Topic_sentence' },
    { name: 'Wikipedia — Skimming (speed reading)', url: 'https://en.wikipedia.org/wiki/Skimming_(reading)' }
  ],
  verification: 'Texto original escrito para la unidad; pueblo y personas ficticios. Estrategias de lectura (oración temática, skimming) revisadas con los artículos citados. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
