export default {
  id: 'A2-082',
  objective: 'Desenvolverte en un aeropuerto: check-in, equipaje, control de seguridad, puerta de embarque, anuncios de retrasos y cancelaciones, y migración.',
  learn: [
    'Check-in: Can I see your passport? / Window or aisle seat?',
    'Equipaje: carry-on (de mano) y checked bag (documentado).',
    'Anuncios: Flight LA2041 is delayed / boarding at gate 12 / now boarding.',
    'Migración: What\'s the purpose of your visit? — Tourism. / How long are you staying? — Ten days.'
  ],
  realLife: 'Para viajar sola o con tu familia sin estrés: entender pantallas y anuncios, responder en migración y resolver problemas (vuelo perdido, maleta perdida).',
  prereq: ['A2-081 At the Hotel', 'A2-025 Present Continuous for Arrangements', 'A2-077 Time Connectors'],
  sections: [
    { type: 'grammar', title: '1. Del check-in a la puerta', html: `
<table class="t"><tr><th>Lugar</th><th>Te dicen</th><th>Tú dices</th></tr>
<tr><td>Check-in counter</td><td>Can I see your passport, please? How many bags are you checking?</td><td>Just one. Could I have a <b>window seat</b>?</td></tr>
<tr><td>Security</td><td>Please put your laptop and liquids in the tray. Take off your belt.</td><td>Do I need to take off my shoes?</td></tr>
<tr><td>Gate</td><td>We are now <b>boarding</b> rows 20 to 35.</td><td>Is this the gate for the flight to Miami?</td></tr></table>
<p><b>Tarjeta de embarque:</b> <i>boarding pass</i>. <b>Asientos:</b> <i>window</i> (ventana), <i>aisle</i> /aɪl/ (pasillo, ¡la s no suena!), <i>middle</i> (medio).</p>
<p><b>Equipaje:</b> <i>carry-on bag</i> (de mano), <i>checked bag</i> (documentado), <i>baggage claim</i> (recogida de equipaje).</p>` },
    { type: 'grammar', title: '2. Anuncios y migración', html: `
<div class="card inner"><p><b>Anuncios frecuentes</b></p>
<ul><li>Flight LA2041 to Cusco is <b>delayed</b>. (retrasado)</li>
<li>Flight 305 has been <b>canceled</b>. (cancelado)</li>
<li>Passengers for flight 305, please go to <b>gate</b> 12.</li>
<li>This is the <b>final call</b> for flight 305. (última llamada)</li></ul></div>
<p><b>Migración</b> (<i>immigration / passport control</i>): respuestas cortas y claras.</p>
<table class="t"><tr><th>Pregunta</th><th>Respuesta</th></tr>
<tr><td>What's the purpose of your visit?</td><td>Tourism. / Business. / I'm visiting family.</td></tr>
<tr><td>How long are you staying?</td><td>Ten days. / Until the 20th.</td></tr>
<tr><td>Where are you staying?</td><td>At the Sea View Hotel. / With my cousin.</td></tr></table>
<p><b>Problemas:</b> <i>I missed my flight.</i> (Perdí mi vuelo.) — <i>My bag didn't arrive.</i> / <i>My suitcase is lost.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'boarding pass', es: 'tarjeta de embarque', sounds: 'BÓR-ding pæs', ipa: 'ˈbɔrdɪŋ ˌpæs', ex: 'Have your boarding pass ready.', exEs: 'Tenga lista su tarjeta de embarque.', notes: '' },
      { en: 'gate', es: 'puerta de embarque', sounds: 'GUÉIT', ipa: 'ˈɡeɪt', ex: 'Our flight leaves from gate 12.', exEs: 'Nuestro vuelo sale de la puerta 12.', notes: '' },
      { en: 'aisle seat', es: 'asiento de pasillo', sounds: 'ÁIL síit', ipa: 'ˈaɪl ˌsit', ex: 'Could I have an aisle seat?', exEs: '¿Me podría dar un asiento de pasillo?', notes: 'La s no suena.' },
      { en: 'window seat', es: 'asiento de ventana', sounds: 'UÍN-dou síit', ipa: 'ˈwɪndoʊ ˌsit', ex: 'I prefer a window seat.', exEs: 'Prefiero un asiento de ventana.', notes: '' },
      { en: 'carry-on (bag)', es: 'equipaje de mano', sounds: 'KÉ-ri-on', ipa: 'ˈkæriˌɑn', ex: 'Is this carry-on too big?', exEs: '¿Este equipaje de mano es demasiado grande?', notes: 'R. U.: hand luggage.' },
      { en: 'checked bag', es: 'maleta documentada', sounds: 'CHÉKT BÆG', ipa: 'ˈtʃɛkt ˈbæɡ', ex: "I'm checking one bag.", exEs: 'Voy a documentar una maleta.', notes: '' },
      { en: 'baggage claim', es: 'recogida de equipaje', sounds: 'BÆ-guich KLÉIM', ipa: 'ˈbæɡɪdʒ ˌkleɪm', ex: 'Where is baggage claim?', exEs: '¿Dónde está la recogida de equipaje?', notes: '' },
      { en: 'delayed', es: 'retrasado', sounds: 'di-LÉID', ipa: 'dɪˈleɪd', ex: 'Our flight is delayed two hours.', exEs: 'Nuestro vuelo tiene dos horas de retraso.', notes: '' },
      { en: 'boarding', es: 'embarque', sounds: 'BÓR-ding', ipa: 'ˈbɔrdɪŋ', ex: 'Boarding starts at 9:15.', exEs: 'El embarque empieza a las 9:15.', notes: '' },
      { en: 'security', es: 'control de seguridad', sounds: 'se-KIÚ-ri-ti', ipa: 'səˈkjʊrəti', ex: 'The line at security was long.', exEs: 'La fila en seguridad era larga.', notes: '' },
      { en: 'miss a flight', es: 'perder un vuelo', sounds: 'MÍS a FLÁIT', ipa: 'ˈmɪs ə ˈflaɪt', ex: 'I missed my flight because of the traffic.', exEs: 'Perdí mi vuelo por el tráfico.', notes: '' },
      { en: 'purpose of your visit', es: 'motivo de su visita', sounds: 'PÉR-pos ov yor VÍ-zit', ipa: 'ˈpɜrpəs əv jər ˈvɪzət', ex: "What's the purpose of your visit?", exEs: '¿Cuál es el motivo de su visita?', notes: 'Migración.' }
    ] },
    { type: 'pron', title: '4. Números y puertas', html: `<p>Los vuelos se leen por dígitos o pares: <i>LA2041</i> = "L-A two-oh-four-one" o "twenty forty-one". El <b>0</b> se dice "oh" /oʊ/ en números de vuelo y teléfono.</p>`,
      items: [{ en: 'Flight two-oh-four-one', ipa: 'ˈflaɪt ˈtu ˈoʊ ˈfɔr ˈwʌn' }, { en: 'aisle', ipa: 'ˈaɪl' }, { en: 'delayed', ipa: 'dɪˈleɪd' }, { en: 'This is the final call.', ipa: 'ðɪs ɪz ðə ˈfaɪnl ˈkɔl' }] },
    { type: 'secrets', items: [
      { t: 'Migración: menos es más', d: 'Responde exactamente lo que te preguntan, con frases cortas y verdaderas. Ten a mano la dirección de tu alojamiento y tu vuelo de regreso.' },
      { t: 'Aisle', d: 'Es una de las palabras con letra muda más útiles al viajar: suena igual que "I\'ll" /aɪl/.' },
      { t: 'Pantallas', d: 'En las pantallas verás: On time (a tiempo), Delayed (retrasado), Boarding (embarcando), Gate closed (puerta cerrada), Canceled (cancelado).' },
      { t: 'Maleta perdida', d: 'Ve al mostrador de "Lost baggage" o "Baggage services" y di: "My bag didn\'t arrive. Here\'s my baggage tag." Guarda siempre la etiqueta.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: check-in y migración', lines: [
      { who: 'Agent', en: 'Good morning. Where are you flying today?', es: 'Buenos días. ¿A dónde vuela hoy?' },
      { who: 'You', en: "To Miami. Here's my passport.", es: 'A Miami. Aquí está mi pasaporte.' },
      { who: 'Agent', en: 'Are you checking any bags?', es: '¿Va a documentar alguna maleta?' },
      { who: 'You', en: 'Just one. Could I have an aisle seat, please?', es: 'Solo una. ¿Me podría dar un asiento de pasillo, por favor?' },
      { who: 'Agent', en: "Sure. Here's your boarding pass. Boarding is at 9:15, gate 12.", es: 'Claro. Aquí está su tarjeta de embarque. El embarque es a las 9:15, puerta 12.' },
      { who: 'Officer', en: "(Later, at immigration) What's the purpose of your visit?", es: '(Después, en migración) ¿Cuál es el motivo de su visita?' },
      { who: 'You', en: "Tourism. I'm staying for ten days at a hotel in Miami Beach.", es: 'Turismo. Me quedo diez días en un hotel en Miami Beach.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Asiento junto al pasillo:', options: ['window seat', 'aisle seat', 'middle seat'], answer: 1, explain: 'aisle = pasillo.' },
    { type: 'mc', q: '"Your flight is delayed" significa…', options: ['Tu vuelo está cancelado.', 'Tu vuelo está retrasado.', 'Tu vuelo está embarcando.'], answer: 1, explain: 'delayed.' },
    { type: 'mc', q: '"What\'s the purpose of your visit?" — Respuesta adecuada:', options: ['Tourism.', 'Ten days.', 'Gate 12.'], answer: 0, explain: 'Motivo.' },
    { type: 'fill', q: 'Have your ___ pass ready. (embarque)', answers: ['boarding'], explain: 'boarding pass.' },
    { type: 'fill', q: 'Our flight leaves from ___ 12. (puerta)', answers: ['gate'], explain: 'gate.' },
    { type: 'fill', q: 'I ___ my flight because of the traffic. (perdí)', answers: ['missed'], explain: 'miss a flight.' },
    { type: 'match', pairs: [['baggage claim', 'recogida de equipaje'], ['carry-on', 'equipaje de mano'], ['security', 'control de seguridad'], ['final call', 'última llamada']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I lost my fly."', answers: ['I missed my flight.', 'I missed my flight'], explain: 'miss a flight; fly es verbo.' },
    { type: 'translate', dir: 'es-en', q: '¿Dónde está la recogida de equipaje?', answers: ['Where is baggage claim?', "Where's baggage claim?", 'Where is the baggage claim?', "Where's the baggage claim?"], explain: 'baggage claim.' },
    { type: 'speak', say: "Tourism. I'm staying for ten days at a hotel downtown.", es: 'Turismo. Me quedo diez días en un hotel en el centro. Practica tu respuesta de migración.' }
  ],
  test: [
    { type: 'mc', q: '"How long are you staying?" — Respuesta:', options: ['At a hotel.', 'Two weeks.', 'Business.'], answer: 1, explain: 'Duración.' },
    { type: 'mc', q: '"This is the final call for flight 305" significa…', options: ['El vuelo llegó.', 'Es la última llamada para embarcar.', 'El vuelo está retrasado.'], answer: 1, explain: 'final call.' },
    { type: 'mc', q: '"Aisle" se pronuncia como…', options: ['"I\'ll"', '"ice-el"', '"easel"'], answer: 0, explain: '/aɪl/.' },
    { type: 'mc', q: 'Tu maleta no llegó. Dices:', options: ["My bag didn't arrive.", "My bag didn't arrived.", 'My bag no arrive.'], answer: 0, explain: "didn't + verbo base." },
    { type: 'listen', say: 'We are now boarding rows twenty to thirty-five.', options: ['We are now boarding rows twenty to thirty-five.', 'We are now boarding rows twelve to thirty-five.', 'We are now boarding gate twenty-five.'], answer: 0, explain: 'Anuncio de embarque.' },
    { type: 'fill', q: 'Could I have a ___ seat? I like to look outside. (ventana)', answers: ['window'], explain: 'window seat.' },
    { type: 'fill', q: 'Our flight is ___ two hours. (retrasado)', answers: ['delayed'], explain: 'delayed.' },
    { type: 'fix', q: 'Corrige: "I am checking two luggages."', answers: ['I am checking two bags.', "I'm checking two bags.", 'I am checking two pieces of luggage.'], explain: 'luggage incontable.' },
    { type: 'translate', dir: 'es-en', q: 'Me quedo con mi prima.', answers: ["I'm staying with my cousin", 'I am staying with my cousin', "I'm staying with my cousin."], explain: 'Presente continuo.' },
    { type: 'order', words: ['your', 'the', "What's", 'visit', 'purpose', 'of'], answer: "What's the purpose of your visit", explain: 'Pregunta de migración.' }
  ],
  summary: {
    rules: ['Check-in: passport, bags, seat (window / aisle).', 'Anuncios: delayed, canceled, boarding, final call, gate.', 'Migración: purpose (tourism), how long (ten days), where (hotel).', 'Problemas: I missed my flight / My bag didn\'t arrive.'],
    avoid: ['Pronunciar la s de aisle.', '"luggages".', '"I lost my flight" (se dice missed).'],
    remember: 'Respuestas cortas y claras en migración.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — aisle', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/aisle' },
    { name: 'Oxford Learner\'s Dictionaries — boarding pass', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/boarding-pass' }
  ],
  verification: 'Vocabulario aeroportuario y pronunciación de aisle revisados con el diccionario Oxford. Números de vuelo y hoteles del texto son ficticios. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
