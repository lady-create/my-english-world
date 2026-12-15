export default {
  id: 'A2-081',
  objective: 'Resolver situaciones en un hotel: reservar, hacer el check-in y el check-out, pedir servicios y quejarte con cortesía de un problema en la habitación.',
  learn: [
    'Reservar: I\'d like to book a double room for two nights.',
    'Check-in: I have a reservation under the name…',
    'Pedir y preguntar: Could I have…? / What time is breakfast? / Is breakfast included?',
    'Quejarse con cortesía: I\'m afraid the air conditioning doesn\'t work.'
  ],
  realLife: 'Para viajar con confianza: llamar o escribir a un hotel, llegar a recepción, resolver problemas (wifi, toallas, ruido) y salir sin sorpresas en la cuenta.',
  prereq: ['A1-058 I\'d Like...', 'A1-064 Could You...?', 'A2-022 Will: Decisions, Offers, Promises'],
  sections: [
    { type: 'grammar', title: '1. Reservar y hacer el check-in', html: `
<table class="t"><tr><th>Situación</th><th>Frase</th></tr>
<tr><td>Reservar</td><td>I'd like to <b>book</b> a <b>double room</b> for two nights, from May 3rd to May 5th.</td></tr>
<tr><td>Preguntar precio</td><td>How much is it <b>per night</b>? Is <b>breakfast included</b>?</td></tr>
<tr><td>Llegar</td><td>Hi, I <b>have a reservation</b> <b>under the name</b> Pérez.</td></tr>
<tr><td>Recepción te pide</td><td>Can I see your <b>passport / ID</b>, please? Could you <b>fill in</b> this form?</td></tr>
<tr><td>Preguntar</td><td>What time is <b>check-out</b>? What's the <b>Wi-Fi password</b>?</td></tr></table>
<p><b>Tipos de habitación:</b> <i>single room</i> (una persona), <i>double room</i> (cama doble), <i>twin room</i> (dos camas individuales), <i>suite</i>.</p>
<p>⚠️ <b>Book</b> como verbo = reservar: <i>I booked a room online.</i> <b>Reservation</b> = reserva (sustantivo).</p>` },
    { type: 'grammar', title: '2. Pedir servicios y quejarse', html: `
<p><b>Pedir algo:</b> <i>Could I have</i> an extra towel, please? / <i>Could you</i> call a taxi for me? / <i>Is there</i> a gym?</p>
<div class="card inner"><p><b>Quejarse con cortesía:</b> empieza con <b>I'm afraid…</b> (Me temo que…) o <b>Excuse me, there's a problem with…</b></p>
<ul><li>I'm afraid the air conditioning <b>doesn't work</b>.</li>
<li>There's no hot water in my room.</li>
<li>The room next door is very noisy. <b>Could I change rooms</b>?</li></ul>
<p>Respuestas del hotel: <i>I'm sorry about that. <b>I'll send</b> someone right away.</i> (will para ofrecimientos, A2-022)</p></div>
<p><b>Check-out:</b> <i>I'd like to <b>check out</b>. Can I have the <b>bill</b>, please? Can I <b>leave my luggage</b> here until 3?</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'book a room', es: 'reservar una habitación', sounds: 'buk a RÚUM', ipa: 'ˈbʊk ə ˈrum', ex: "I'd like to book a room for two nights.", exEs: 'Quisiera reservar una habitación por dos noches.', notes: 'book = reservar.' },
      { en: 'reservation', es: 'reserva', sounds: 're-ser-VÉI-shon', ipa: 'ˌrɛzərˈveɪʃn', ex: 'I have a reservation under the name Rojas.', exEs: 'Tengo una reserva a nombre de Rojas.', notes: '' },
      { en: 'double room', es: 'habitación doble (cama doble)', sounds: 'DÁ-bol RÚUM', ipa: 'ˈdʌbl ˈrum', ex: 'A double room, please.', exEs: 'Una habitación doble, por favor.', notes: 'twin = dos camas.' },
      { en: 'per night', es: 'por noche', sounds: 'per NÁIT', ipa: 'pər ˈnaɪt', ex: "It's eighty dollars per night.", exEs: 'Son ochenta dólares por noche.', notes: '' },
      { en: 'breakfast included', es: 'desayuno incluido', sounds: 'BRÉK-fast in-KLÚ-did', ipa: 'ˈbrɛkfəst ɪnˈkludəd', ex: 'Is breakfast included?', exEs: '¿El desayuno está incluido?', notes: '' },
      { en: 'check in / check out', es: 'registrarse / salir del hotel', sounds: 'chek ÍN / chek ÁUT', ipa: 'ˌtʃɛk ˈɪn / ˌtʃɛk ˈaʊt', ex: 'Check-out is at noon.', exEs: 'La salida es al mediodía.', notes: 'Sustantivo con guion.' },
      { en: 'front desk', es: 'recepción', sounds: 'FRANT DÉSK', ipa: 'ˈfrʌnt ˈdɛsk', ex: 'Please call the front desk.', exEs: 'Por favor llame a recepción.', notes: 'R. U.: reception.' },
      { en: 'towel', es: 'toalla', sounds: 'TÁU-ol', ipa: 'ˈtaʊəl', ex: 'Could I have an extra towel?', exEs: '¿Me podría dar una toalla extra?', notes: '' },
      { en: 'air conditioning', es: 'aire acondicionado', sounds: 'ÉR kon-DÍ-sho-ning', ipa: 'ˈɛr kənˈdɪʃənɪŋ', ex: "The air conditioning doesn't work.", exEs: 'El aire acondicionado no funciona.', notes: 'Abrev.: AC.' },
      { en: "I'm afraid…", es: 'me temo que…', sounds: 'aim a-FRÉID', ipa: 'aɪm əˈfreɪd', ex: "I'm afraid there's no hot water.", exEs: 'Me temo que no hay agua caliente.', notes: 'Suaviza quejas.' },
      { en: 'luggage', es: 'equipaje', sounds: 'LÁ-guich', ipa: 'ˈlʌɡɪdʒ', ex: 'Can I leave my luggage here?', exEs: '¿Puedo dejar mi equipaje aquí?', notes: 'Incontable.' },
      { en: 'bill', es: 'cuenta, factura', sounds: 'BÍL', ipa: 'ˈbɪl', ex: 'Can I have the bill, please?', exEs: '¿Me da la cuenta, por favor?', notes: '' }
    ] },
    { type: 'pron', title: '4. Frases de recepción', html: `<p>Practica estas frases con ritmo natural. En <i>reservation</i> el acento va en <b>VA</b>; en <i>luggage</i> la segunda sílaba es débil: "LÁ-guich".</p>`,
      items: [{ en: 'I have a reservation.', ipa: 'aɪ ˈhæv ə ˌrɛzərˈveɪʃn' }, { en: 'Is breakfast included?', ipa: 'ɪz ˈbrɛkfəst ɪnˈkludəd' }, { en: 'luggage', ipa: 'ˈlʌɡɪdʒ' }, { en: "I'm afraid the air conditioning doesn't work.", ipa: 'aɪm əˈfreɪd ði ˈɛr kənˈdɪʃənɪŋ ˈdʌznt ˈwɜrk' }] },
    { type: 'secrets', items: [
      { t: 'Under the name', d: '"A nombre de" se dice "under the name…". Ten tu apellido deletreado listo: P-É-R-E-Z.' },
      { t: 'Luggage es incontable', d: 'No digas "two luggages". Di "two bags" o "two pieces of luggage".' },
      { t: 'Quejas que funcionan', d: '"I\'m afraid…" + el problema + "Could you…?" con la solución. Ser cortés y concreta suele dar mejores resultados.' },
      { t: 'Late check-out', d: 'Si necesitas salir más tarde, pregunta: "Is late check-out possible?" A veces es gratis si hay habitaciones disponibles.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en recepción', lines: [
      { who: 'Receptionist', en: 'Good evening. Welcome to the Sea View Hotel.', es: 'Buenas noches. Bienvenida al Hotel Sea View.' },
      { who: 'You', en: 'Hi. I have a reservation under the name Torres, for three nights.', es: 'Hola. Tengo una reserva a nombre de Torres, por tres noches.' },
      { who: 'Receptionist', en: "Yes, a double room. Can I see your passport, please?", es: 'Sí, una habitación doble. ¿Me permite su pasaporte, por favor?' },
      { who: 'You', en: 'Here you are. Is breakfast included?', es: 'Aquí tiene. ¿El desayuno está incluido?' },
      { who: 'Receptionist', en: "Yes, from 7 to 10 in the restaurant. Here's your key card. Room 304.", es: 'Sí, de 7 a 10 en el restaurante. Aquí está su tarjeta. Habitación 304.' },
      { who: 'You', en: "Thanks. What's the Wi-Fi password?", es: 'Gracias. ¿Cuál es la contraseña del wifi?' },
      { who: 'Receptionist', en: "It's on the card. If you need anything, call the front desk.", es: 'Está en la tarjeta. Si necesita algo, llame a recepción.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Quisiera reservar una habitación":', options: ["I'd like to book a room.", "I'd like to reserve me a room.", 'I want booking a room.'], answer: 0, explain: 'book = reservar.' },
    { type: 'mc', q: 'Una habitación con dos camas individuales es…', options: ['a double room', 'a twin room', 'a single room'], answer: 1, explain: 'twin room.' },
    { type: 'mc', q: 'Forma cortés de quejarse:', options: ['Your AC is broken!', "I'm afraid the air conditioning doesn't work.", 'AC no.'], answer: 1, explain: "I'm afraid…" },
    { type: 'fill', q: 'I have a reservation ___ the name Rojas.', answers: ['under'], explain: 'under the name.' },
    { type: 'fill', q: 'Is breakfast ___ ? (incluido)', answers: ['included'], explain: 'included.' },
    { type: 'fill', q: "It's eighty dollars ___ night.", answers: ['per', 'a'], explain: 'per night.' },
    { type: 'match', pairs: [['front desk', 'recepción'], ['towel', 'toalla'], ['luggage', 'equipaje'], ['bill', 'cuenta']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Can I leave my luggages here?"', answers: ['Can I leave my luggage here?', 'Can I leave my luggage here', 'Can I leave my bags here?'], explain: 'luggage es incontable.' },
    { type: 'translate', dir: 'es-en', q: '¿Me podría dar una toalla extra?', answers: ['Could I have an extra towel?', 'Could I have an extra towel, please?', 'Could you give me an extra towel?', 'Can I have an extra towel?'], explain: 'Could I have…?' },
    { type: 'speak', say: "Excuse me, there's no hot water in my room. Could you send someone, please?", es: 'Disculpe, no hay agua caliente en mi habitación. ¿Podría enviar a alguien, por favor?' }
  ],
  test: [
    { type: 'mc', q: 'En recepción, para salir del hotel dices:', options: ["I'd like to check in.", "I'd like to check out."], answer: 1, explain: 'check out = salir.' },
    { type: 'mc', q: '"Front desk" es…', options: ['la recepción', 'el escritorio de la habitación', 'la puerta principal'], answer: 0, explain: 'front desk.' },
    { type: 'mc', q: 'Respuesta típica del hotel a una queja:', options: ["I'm sorry about that. I'll send someone right away.", 'Yes, I do.', 'You are welcome to complain.'], answer: 0, explain: "will para ofrecer." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I have two luggages.', 'I have two bags.'], answer: 1, explain: 'luggage incontable.' },
    { type: 'listen', say: 'What time is check-out?', options: ['What time is check-out?', 'What time is checking?', 'What time is breakfast?'], answer: 0, explain: 'check-out.' },
    { type: 'fill', q: 'The room next door is noisy. Could I ___ rooms? (cambiar)', answers: ['change'], explain: 'change rooms.' },
    { type: 'fill', q: "I'm ___ there's no hot water. (me temo)", answers: ['afraid'], explain: "I'm afraid." },
    { type: 'fix', q: 'Corrige: "I have a reservation in the name of Torres for three night."', answers: ['I have a reservation under the name Torres for three nights.', 'I have a reservation in the name of Torres for three nights.', 'I have a reservation under the name of Torres for three nights.'], explain: 'three nights (plural).' },
    { type: 'translate', dir: 'es-en', q: '¿Cuál es la contraseña del wifi?', answers: ["What's the Wi-Fi password?", 'What is the Wi-Fi password?', "What's the wifi password?", 'What is the wifi password'], explain: 'Wi-Fi password.' },
    { type: 'order', words: ['to', 'a', "I'd", 'book', 'room', 'like', 'double'], answer: "I'd like to book a double room", explain: "I'd like to book…" }
  ],
  summary: {
    rules: ["Reservar: I'd like to book a… room for… nights.", 'Llegar: I have a reservation under the name…', 'Pedir: Could I have…? / Could you…?', "Quejarse: I'm afraid… + Could you…?"],
    avoid: ['"luggages".', 'Confundir check in y check out.', 'Quejarse sin fórmulas de cortesía.'],
    remember: 'Book, check in, ask politely, check out.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — book (verb)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/book_2' },
    { name: 'Oxford Learner\'s Dictionaries — luggage', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/luggage' }
  ],
  verification: 'Vocabulario de hotel (book, front desk, luggage incontable, check-in/check-out) revisado con el diccionario Oxford. Hotel del diálogo ficticio. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
