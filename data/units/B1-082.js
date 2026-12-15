export default {
  id: 'B1-082',
  objective: 'Escuchar audios B1 (anuncios, mensajes, conversaciones) distinguiendo entre la idea general (gist) y los detalles concretos (números, horas, nombres, cambios de plan).',
  learn: [
    'Gist = idea general: ¿quién habla, dónde, por qué? No necesitas entender cada palabra.',
    'Detail = datos concretos: horas, precios, nombres, fechas. Lee la pregunta antes y escucha solo esa información.',
    'Palabras señal: actually, sorry, I mean, instead, but anuncian un cambio o corrección; la respuesta suele ir después.',
    'Las trampas: el audio menciona varias opciones, pero solo una es la final.'
  ],
  realLife: 'Entender anuncios en aeropuertos y estaciones, mensajes de voz, reuniones y conversaciones rápidas, y aprobar la parte auditiva de los exámenes.',
  prereq: ['A2-092 Listening A2', 'B1-029 How \'d Sounds', 'B1-081 Reading Longer Texts'],
  sections: [
    { type: 'text', title: '1. Gist o detalle', html: `
<table class="t"><tr><th></th><th>Gist (idea general)</th><th>Detail (detalle)</th></tr>
<tr><td>Pregunta típica</td><td><i>What is the speaker mainly talking about? Where are they?</i></td><td><i>What time…? How much…? What is the name…?</i></td></tr>
<tr><td>Cómo escuchar</td><td>Relajado, palabras clave, tono de voz</td><td>Concentrado en el momento justo, anota números</td></tr>
<tr><td>Pistas</td><td>Vocabulario del tema (gate, boarding → aeropuerto)</td><td>Palabras señal: <i>actually, instead, no wait</i></td></tr></table>
<div class="card inner"><p><b>Números que se confunden:</b> <i>thirteen</i> /θərˈtin/ (acento al final) vs <i>thirty</i> /ˈθərti/ (acento al inicio). Igual con 14/40, 15/50, 16/60…</p></div>` },
    { type: 'text', title: '2. Transcripciones de práctica', html: `
<div class="card inner"><p><b>Audio A — Anuncio en una estación</b></p>
<p><i>"Attention, please. The 10:15 train to Puerto Azul will now leave from platform 6, not platform 4. We apologize for the change. Passengers for Puerto Azul, please go to platform 6."</i></p></div>
<div class="card inner"><p><b>Audio B — Mensaje de voz</b></p>
<p><i>"Hi, it's Nadia. About dinner on Friday: the restaurant is full at eight, so I booked a table for seven thirty instead. It's the Italian place on Green Street. Oh, and Leo can't come, so it's just four of us. See you!"</i></p></div>
<div class="card inner"><p><b>Audio C — Conversación</b></p>
<p><i>A: "How much is the yoga class?" B: "It's fifteen dollars per class, or fifty dollars for a monthly pass." A: "I think I'll get the monthly pass, then."</i></p></div>
<p><small>Textos escritos para esta unidad; lugares y personas ficticios. Escúchalos primero con el botón de audio de los ejercicios y luego lee.</small></p>` },
    { type: 'vocab', title: '3. Vocabulario de los audios', items: [
      { en: 'attention, please', es: 'atención, por favor', sounds: 'a-TÉN-shon pliz', ipa: 'əˈtɛnʃən ˈpliz', ex: 'Attention, please. The train is delayed.', exEs: 'Atención, por favor. El tren está retrasado.', notes: 'Típico de anuncios.' },
      { en: 'platform', es: 'andén', sounds: 'PLÁT-form', ipa: 'ˈplætˌfɔrm', ex: 'The train leaves from platform 6.', exEs: 'El tren sale del andén 6.', notes: '' },
      { en: 'apologize for', es: 'disculparse por', sounds: 'a-PÓ-lo-yais for', ipa: 'əˈpɑləˌdʒaɪz fər', ex: 'We apologize for the delay.', exEs: 'Pedimos disculpas por el retraso.', notes: '' },
      { en: 'instead', es: 'en su lugar', sounds: 'ins-TÉD', ipa: 'ɪnˈstɛd', ex: 'I booked seven thirty instead.', exEs: 'En su lugar reservé a las siete y media.', notes: 'Señal de cambio.' },
      { en: 'book a table', es: 'reservar una mesa', sounds: 'buk a TÉI-bel', ipa: 'ˌbʊk ə ˈteɪbəl', ex: 'I booked a table for four.', exEs: 'Reservé una mesa para cuatro.', notes: '' },
      { en: 'monthly pass', es: 'abono mensual', sounds: 'MÁNZ-li pas', ipa: 'ˈmʌnθli ˌpæs', ex: 'A monthly pass is cheaper.', exEs: 'Un abono mensual es más barato.', notes: '' },
      { en: 'voicemail', es: 'mensaje de voz, buzón', sounds: 'VÓIS-meil', ipa: 'ˈvɔɪsˌmeɪl', ex: 'I left you a voicemail.', exEs: 'Te dejé un mensaje de voz.', notes: '' },
      { en: 'gist', es: 'idea general', sounds: 'YÍST', ipa: 'ˈdʒɪst', ex: 'I got the gist of it.', exEs: 'Capté la idea general.', notes: '' },
      { en: 'detail', es: 'detalle', sounds: 'DÍI-teil', ipa: 'ˈdiˌteɪl', ex: 'Listen for details.', exEs: 'Escucha los detalles.', notes: 'EE. UU.: DI-tail.' },
      { en: 'per', es: 'por (cada)', sounds: 'PER', ipa: 'ˈpər', ex: 'Fifteen dollars per class.', exEs: 'Quince dólares por clase.', notes: '' },
      { en: 'actually', es: 'en realidad', sounds: 'ÁK-chu-a-li', ipa: 'ˈæktʃuəli', ex: 'Actually, make it seven.', exEs: 'En realidad, que sea a las siete.', notes: 'Falso amigo: no es "actualmente".' },
      { en: 'announcement', es: 'anuncio, aviso', sounds: 'a-NÁUNS-ment', ipa: 'əˈnaʊnsmənt', ex: 'Listen to the announcement.', exEs: 'Escucha el anuncio.', notes: '' }
    ] },
    { type: 'pron', title: '4. Números: -teen vs -ty', html: `<p>En <b>-teen</b> el acento va al final y la t es clara: <i>fif<b>TEEN</b></i> /fɪfˈtin/. En <b>-ty</b> el acento va al inicio y en EE. UU. la t suena casi como r: <i><b>FIF</b>ty</i> /ˈfɪfti/ → "FÍF-di".</p>`,
      items: [{ en: 'fifteen', ipa: 'fɪfˈtin' }, { en: 'fifty', ipa: 'ˈfɪfti' }, { en: 'thirteen', ipa: 'θərˈtin' }, { en: 'thirty', ipa: 'ˈθərti' }] },
    { type: 'secrets', items: [
      { t: 'Lee antes de escuchar', d: 'Siempre lee las preguntas y opciones antes del audio. Así sabes qué buscar y tu cerebro filtra el resto.' },
      { t: 'La segunda opción', d: 'En exámenes, el audio suele decir una opción y luego corregirla ("not platform 4"). Desconfía de lo primero que oyes.' },
      { t: 'No te bloquees', d: 'Si pierdes una frase, no te quedes pensando en ella: sigue escuchando. La siguiente pregunta llega rápido.' }
    ] },
    { type: 'dialogue', title: '5. Comentar un audio', lines: [
      { who: 'Friend', en: "Did you understand the announcement?", es: '¿Entendiste el anuncio?' },
      { who: 'You', en: "I got the gist: our train is leaving from a different platform.", es: 'Capté la idea: nuestro tren sale de otro andén.' },
      { who: 'Friend', en: 'Which platform? Four?', es: '¿Qué andén? ¿El cuatro?' },
      { who: 'You', en: 'No, they said "not platform 4". It\'s platform 6 now.', es: 'No, dijeron "no el andén 4". Ahora es el andén 6.' },
      { who: 'Friend', en: "Good thing you were listening for details!", es: '¡Menos mal que estabas atenta a los detalles!' },
      { who: 'You', en: "Ha ha. Let's go, it leaves at 10:15.", es: 'Jaja. Vamos, sale a las 10:15.' }
    ] }
  ],
  practice: [
    { type: 'listen', loose: true, q: 'Audio A (gist): ¿qué tipo de audio es?', say: 'Attention, please. The 10:15 train to Puerto Azul will now leave from platform 6, not platform 4.', options: ['Un anuncio en una estación', 'Un mensaje de voz', 'Una clase'], answer: 0, explain: 'Attention, please / train / platform.' },
    { type: 'listen', loose: true, q: 'Audio A (detalle): ¿de qué andén sale el tren?', say: 'The 10:15 train to Puerto Azul will now leave from platform 6, not platform 4.', options: ['6', '4', '10'], answer: 0, explain: '"not platform 4".' },
    { type: 'listen', loose: true, q: 'Audio B: ¿a qué hora es la cena?', say: "The restaurant is full at eight, so I booked a table for seven thirty instead.", options: ['7:30', '8:00', '7:00'], answer: 0, explain: 'instead → 7:30.' },
    { type: 'listen', loose: true, q: 'Audio B: ¿cuántas personas irán?', say: "Oh, and Leo can't come, so it's just four of us.", options: ['Cuatro', 'Cinco', 'Tres'], answer: 0, explain: 'just four of us.' },
    { type: 'listen', loose: true, q: 'Audio C: ¿cuánto cuesta el abono mensual?', say: "It's fifteen dollars per class, or fifty dollars for a monthly pass.", options: ['50 dólares', '15 dólares', '15 por clase'], answer: 0, explain: 'fifty for a monthly pass.' },
    { type: 'fill', q: 'The train leaves from ___ 6. (andén)', answers: ['platform'], explain: 'platform.' },
    { type: 'fill', q: 'I booked seven thirty ___ . (en su lugar)', answers: ['instead'], explain: 'instead.' },
    { type: 'match', pairs: [['gist', 'idea general'], ['voicemail', 'mensaje de voz'], ['announcement', 'anuncio'], ['per', 'por cada']], explain: 'Vocabulario.' },
    { type: 'translate', dir: 'es-en', q: 'Pedimos disculpas por el retraso.', answers: ['We apologize for the delay', 'We apologise for the delay', 'We are sorry for the delay'], explain: 'apologize for.' },
    { type: 'speak', say: "I got the gist: our train is leaving from a different platform.", es: 'Resume un anuncio.' },
    { type: 'write', q: 'Escribe un mensaje de voz (4–5 oraciones) como el de Nadia: cambia un plan y da los nuevos detalles (hora, lugar, quién viene).', model: "Hi, it's Carla. About the movie on Saturday: the 6 p.m. show is sold out, so I bought tickets for 8:15 instead. It's at the cinema in the mall, not downtown. Sam is coming too, so we're three. See you there!", checklist: ['Expliqué el cambio con so / instead', 'Di hora y lugar', 'Dije quién viene'] }
  ],
  test: [
    { type: 'listen', loose: true, q: '¿De qué habla principalmente la persona?', say: "Hi, it's Nadia. About dinner on Friday: the restaurant is full at eight, so I booked a table for seven thirty instead.", options: ['Un cambio en la cena del viernes', 'Un viaje en tren', 'Una clase de yoga'], answer: 0, explain: 'Gist.' },
    { type: 'listen', loose: true, q: '¿Dónde está el restaurante?', say: "It's the Italian place on Green Street.", options: ['En Green Street', 'En Main Street', 'En la estación'], answer: 0, explain: 'Green Street.' },
    { type: 'listen', loose: true, q: '¿Qué decide comprar la persona A?', say: "How much is the yoga class? It's fifteen dollars per class, or fifty dollars for a monthly pass. I think I'll get the monthly pass, then.", options: ['El abono mensual', 'Una clase suelta', 'Nada'], answer: 0, explain: "I'll get the monthly pass." },
    { type: 'listen', loose: true, q: 'Escucha el número:', say: 'The tour costs thirteen dollars.', options: ['13', '30', '33'], answer: 0, explain: 'thirTEEN.' },
    { type: 'listen', loose: true, q: '¿A qué hora se ven finalmente?', say: "Let's meet at five. Actually, no, I have a meeting. Let's say six thirty.", options: ['6:30', '5:00', '5:30'], answer: 0, explain: 'Actually → cambio.' },
    { type: 'mc', q: '"actually" significa…', options: ['en realidad', 'actualmente'], answer: 0, explain: 'Falso amigo.' },
    { type: 'mc', q: 'Para preguntas de detalle debes…', options: ['leer la pregunta antes y escuchar ese dato', 'intentar entender cada palabra'], answer: 0, explain: 'Escucha selectiva.' },
    { type: 'fill', q: 'Fifteen dollars ___ class. (por)', answers: ['per', 'a'], explain: 'per.' },
    { type: 'fill', q: 'I got the ___ of it. (idea general)', answers: ['gist'], explain: 'gist.' },
    { type: 'translate', dir: 'es-en', q: 'Te dejé un mensaje de voz.', answers: ['I left you a voicemail', 'I left you a voice message', 'I left a voicemail for you'], explain: 'voicemail.' }
  ],
  summary: {
    rules: ['Gist: quién, dónde, por qué.', 'Detail: lee la pregunta y escucha ese dato.', 'actually / instead / not… anuncian la respuesta correcta.'],
    avoid: ['Elegir lo primero que oyes.', 'Bloquearte con una palabra.', 'Confundir -teen y -ty.'],
    remember: 'Lee antes, escucha después.'
  },
  sources: [
    { name: 'Wikipedia — Listening (types of listening)', url: 'https://en.wikipedia.org/wiki/Listening' },
    { name: 'Wikipedia — Stress (linguistics)', url: 'https://en.wikipedia.org/wiki/Stress_(linguistics)' }
  ],
  verification: 'Audios originales escritos para la unidad; lugares y personas ficticios. Contraste acentual -teen/-ty según la pronunciación NAmE de Oxford (fifteen /fɪfˈtin/, fifty /ˈfɪfti/). Transcripciones pendientes de contraste entrada por entrada.'
};
