export default {
  id: 'B1-008',
  objective: 'Combinar Past Simple, Past Continuous y Past Perfect para contar una historia clara y con contexto.',
  learn: [
    'Past Continuous = el fondo o escena (was/were + -ing): It was raining and people were hurrying home.',
    'Past Simple = los hechos principales, en orden: Suddenly, a dog ran into the street.',
    'Past Perfect = lo que había pasado antes (salto atrás): I had never seen it before.',
    'Conectores: while, when, suddenly, as soon as, by the time, in the end.'
  ],
  realLife: 'Para contar anécdotas, explicar un incidente en el trabajo o escribir un relato breve en un examen B1 con un orden que el lector siga sin esfuerzo.',
  prereq: ['A2-011 Past Continuous', 'A2-014 Telling a Story', 'B1-007 Past Perfect vs. Past Simple'],
  sections: [
    { type: 'grammar', title: '1. Tres tiempos, tres funciones', html: `
<table class="t"><tr><th>Tiempo</th><th>Función en la historia</th><th>Ejemplo</th></tr>
<tr><td>Past Continuous</td><td>Escena, fondo, acción en progreso</td><td><i>The sun <b>was shining</b> and the birds <b>were singing</b>.</i></td></tr>
<tr><td>Past Simple</td><td>Acciones principales, una tras otra</td><td><i>I <b>opened</b> the door and <b>saw</b> a box.</i></td></tr>
<tr><td>Past Perfect</td><td>Algo anterior que explica la escena</td><td><i>Someone <b>had left</b> it there during the night.</i></td></tr></table>
<p>Acción larga interrumpida: <i>I <b>was cooking</b> when the phone <b>rang</b>.</i></p>` },
    { type: 'grammar', title: '2. Una historia completa', html: `
<div class="card inner"><p><i>It <b>was</b> a cold Saturday morning. I <b>was walking</b> to the market and it <b>was</b> starting to rain. Suddenly, I <b>noticed</b> a wallet on the ground. Someone <b>had dropped</b> it. I <b>picked</b> it up and <b>looked</b> inside. There <b>was</b> an ID card, so I <b>took</b> it to the police station. Two days later, the owner <b>called</b> me. She <b>had been</b> very worried because she <b>had lost</b> all her cards. In the end, she <b>sent</b> me flowers.</i></p></div>
<p>Observa: el relato avanza con Past Simple; el Past Continuous pinta la escena; el Past Perfect explica lo que pasó antes.</p>
<p>Estructura útil: <b>escena</b> (It was…, I was…ing) → <b>problema</b> (Suddenly…) → <b>acciones</b> → <b>final</b> (In the end…).</p>` },
    { type: 'text', title: '3. Lectura: The Wrong Train', html: `
<p>Last summer, Valeria, a nurse from Arequipa, was traveling around Italy. One evening she was waiting at the station in Florence. She had bought a ticket to Rome and was reading a book while she waited. When a train arrived, she got on without looking at the sign. She found a seat and fell asleep. When she woke up, the sky was dark and the train was stopping at a small town by the sea. She realized that she had taken the wrong train! A kind woman explained that the next train to Rome left in the morning. In the end, Valeria spent the night in a little hotel, ate the best pizza of her trip and still says it was her favorite mistake.</p>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'suddenly', es: 'de repente', sounds: 'SÁ-den-li', ipa: 'ˈsʌdnli', ex: 'Suddenly, the lights went out.', exEs: 'De repente, se fue la luz.', notes: '' },
      { en: 'in the end', es: 'al final', sounds: 'in di ÉND', ipa: 'ɪn ði ˈɛnd', ex: 'In the end, we laughed about it.', exEs: 'Al final, nos reímos de eso.', notes: '' },
      { en: 'as soon as', es: 'en cuanto', sounds: 'as SÚUN as', ipa: 'əz ˈsun əz', ex: 'As soon as I saw her, I smiled.', exEs: 'En cuanto la vi, sonreí.', notes: '' },
      { en: 'drop', es: 'dejar caer', sounds: 'DRÓP', ipa: 'ˈdrɑp', ex: 'Someone had dropped a wallet.', exEs: 'Alguien había dejado caer una billetera.', notes: '' },
      { en: 'wallet', es: 'billetera', sounds: 'UÓ-lit', ipa: 'ˈwɑlət', ex: 'I found a wallet on the ground.', exEs: 'Encontré una billetera en el suelo.', notes: '' },
      { en: 'pick up', es: 'recoger (del suelo)', sounds: 'pik ÁP', ipa: 'ˌpɪk ˈʌp', ex: 'I picked it up.', exEs: 'La recogí.', notes: '' },
      { en: 'fall asleep', es: 'quedarse dormido', sounds: 'fol a-SLÍIP', ipa: 'ˈfɔl əˈslip', ex: 'She fell asleep on the train.', exEs: 'Se quedó dormida en el tren.', notes: 'fall, fell, fallen.' },
      { en: 'get on (a train)', es: 'subir (al tren)', sounds: 'get ÓN', ipa: 'ˌɡɛt ˈɑn', ex: 'She got on the wrong train.', exEs: 'Subió al tren equivocado.', notes: '' },
      { en: 'owner', es: 'dueño', sounds: 'ÓU-ner', ipa: 'ˈoʊnər', ex: 'The owner called me.', exEs: 'La dueña me llamó.', notes: '' },
      { en: 'worried', es: 'preocupado', sounds: 'UÉ-rid', ipa: 'ˈwərid', ex: 'She had been very worried.', exEs: 'Había estado muy preocupada.', notes: '' },
      { en: 'meanwhile', es: 'mientras tanto', sounds: 'MÍIN-uail', ipa: 'ˈminˌwaɪl', ex: 'Meanwhile, the rain was getting heavier.', exEs: 'Mientras tanto, la lluvia se hacía más fuerte.', notes: '' },
      { en: 'mistake', es: 'error', sounds: 'mis-TÉIK', ipa: 'məˈsteɪk', ex: 'It was my favorite mistake.', exEs: 'Fue mi error favorito.', notes: '' }
    ] },
    { type: 'pron', title: '5. Ritmo al contar', html: `<p>Al contar historias, pausa brevemente después de los conectores (<i>Suddenly, | In the end, |</i>) y acentúa los verbos de acción. <b>was/were</b> se reducen: /wəz/, /wər/.</p>`,
      items: [{ en: 'I was cooking when the phone rang.', ipa: 'aɪ wəz ˈkʊkɪŋ wɛn ðə ˈfoʊn ˈræŋ' }, { en: 'Suddenly, the lights went out.', ipa: 'ˈsʌdnli ðə ˈlaɪts wɛnt ˈaʊt' }, { en: 'suddenly', ipa: 'ˈsʌdnli' }, { en: 'meanwhile', ipa: 'ˈminˌwaɪl' }] },
    { type: 'secrets', items: [
      { t: 'Empieza con la escena', d: 'Abrir con Past Continuous ("It was raining and I was walking home…") pone al oyente dentro de la historia antes de la acción.' },
      { t: 'No abuses del Past Perfect', d: 'Una o dos frases con had + participio bastan para explicar el pasado anterior; el resto del relato va en Past Simple.' },
      { t: 'Final con comentario', d: 'Terminar con una reflexión ("…and I still laugh about it") hace que la anécdota suene natural.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: contar una anécdota', lines: [
      { who: 'Friend', en: 'So, how was your trip?', es: 'Entonces, ¿qué tal tu viaje?' },
      { who: 'You', en: 'Funny story. I was waiting for the train in Florence and I was reading a book.', es: 'Historia graciosa. Estaba esperando el tren en Florencia y estaba leyendo un libro.' },
      { who: 'Friend', en: 'And?', es: '¿Y?' },
      { who: 'You', en: "A train arrived and I got on. I hadn't checked the sign!", es: 'Llegó un tren y subí. ¡No había revisado el letrero!' },
      { who: 'Friend', en: "Oh no! Where did you end up?", es: '¡Ay, no! ¿Dónde terminaste?' },
      { who: 'You', en: 'In a little town by the sea. In the end, it was the best night of the trip.', es: 'En un pueblito junto al mar. Al final, fue la mejor noche del viaje.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ dinner when the phone rang.', options: ['was cooking', 'had cooked', 'cooked'], answer: 0, explain: 'Acción larga interrumpida.' },
    { type: 'mc', q: 'Suddenly, a dog ___ into the street.', options: ['was running', 'ran', 'had run'], answer: 1, explain: 'Hecho principal → Past Simple.' },
    { type: 'mc', q: 'She was worried because she ___ her cards.', options: ['had lost', 'was losing', 'loses'], answer: 0, explain: 'Causa anterior.' },
    { type: 'fill', q: 'In the ___ , we laughed about it.', answers: ['end'], explain: 'in the end.' },
    { type: 'fill', q: 'She fell ___ on the train.', answers: ['asleep'], explain: 'fall asleep.' },
    { type: 'fill', q: 'It ___ (rain) and people were hurrying home.', answers: ['was raining'], explain: 'Escena → Past Continuous.' },
    { type: 'match', pairs: [['suddenly', 'de repente'], ['meanwhile', 'mientras tanto'], ['wallet', 'billetera'], ['owner', 'dueño']], explain: 'Vocabulario.' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué estaba haciendo Valeria mientras esperaba?', options: ['Estaba leyendo un libro.', 'Estaba comiendo pizza.', 'Estaba durmiendo.'], answer: 0, explain: '"was reading a book while she waited".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Por qué terminó en un pueblo junto al mar?', options: ['Porque había tomado el tren equivocado.', 'Porque perdió su boleto.', 'Porque quería ver el mar.'], answer: 0, explain: '"she had taken the wrong train".' },
    { type: 'translate', dir: 'es-en', q: 'Estaba cocinando cuando sonó el teléfono.', answers: ['I was cooking when the phone rang'], explain: 'Past Continuous + Past Simple.' },
    { type: 'speak', say: 'I was walking home when suddenly I found a wallet. Someone had dropped it.', es: 'Cuenta una mini historia con los tres tiempos.' },
    { type: 'write', q: 'Escribe una anécdota de 60–80 palabras con escena, problema y final.', model: "It was a hot afternoon and I was waiting for the bus. Suddenly, I realized that I had left my phone at a café. I ran back, but the café had closed. I was very worried. In the end, the owner called my sister, and I got my phone the next morning.", checklist: ['Past Continuous para la escena', 'Past Simple para las acciones', 'Al menos un Past Perfect', 'Conectores: suddenly, in the end'] }
  ],
  test: [
    { type: 'mc', q: '¿Qué tiempo describe el fondo de una historia?', options: ['Past Continuous', 'Past Perfect', 'Present Perfect'], answer: 0, explain: 'Escena.' },
    { type: 'mc', q: 'When I woke up, the sky ___ dark.', options: ['was', 'had been being', 'has been'], answer: 0, explain: 'Estado en ese momento.' },
    { type: 'mc', q: 'She realized that she ___ the wrong train.', options: ['had taken', 'has taken', 'was taking'], answer: 0, explain: 'Algo anterior.' },
    { type: 'mc', q: 'As soon as I ___ her, I smiled.', options: ['saw', 'had been seeing', 'was seeing'], answer: 0, explain: 'Hecho puntual.' },
    { type: 'listen', say: 'I was cooking when the phone rang.', options: ['I was cooking when the phone rang.', 'I was cooking and the phone rang twice.', 'I cooked when the phone rang.'], answer: 0, explain: 'was cooking.' },
    { type: 'fill', q: 'I picked it ___ and looked inside.', answers: ['up'], explain: 'pick up.' },
    { type: 'fill', q: 'She ___ (get) on the wrong train.', answers: ['got'], explain: 'get → got.' },
    { type: 'fix', q: 'Corrige: "While I walked to the market, it started to rain."', answers: ['While I was walking to the market, it started to rain.', 'While I was walking to the market it started to rain.', 'While I was walking to the market, it started to rain'], explain: 'while + acción larga → Past Continuous.' },
    { type: 'translate', dir: 'es-en', q: 'Alguien había dejado caer una billetera.', answers: ['Someone had dropped a wallet', 'Somebody had dropped a wallet'], explain: 'had dropped.' },
    { type: 'order', words: ['asleep', 'she', 'on', 'fell', 'the', 'train'], answer: 'she fell asleep on the train', explain: 'fall asleep.' }
  ],
  summary: {
    rules: ['Past Continuous = escena / acción en progreso.', 'Past Simple = acciones principales.', 'Past Perfect = lo que había pasado antes.'],
    avoid: ['while + Past Simple para acciones largas.', 'Todo el relato en Past Perfect.'],
    remember: 'Escena → problema → acciones → final.'
  },
  sources: [
    { name: 'Wikipedia — Uses of English verb forms (narrative use of past tenses)', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Oxford Learner\'s Dictionaries — meanwhile', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/meanwhile' }
  ],
  verification: 'Funciones narrativas de los tiempos pasados revisadas con la descripción de usos verbales del inglés. La lectura es un relato ficticio escrito para la unidad. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
