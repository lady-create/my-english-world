export default {
  id: 'A1-042',
  objective: 'Formar la negativa y las preguntas de There is / There are, con sus respuestas cortas y la pregunta How many… are there?',
  learn: [
    "Negativa: there isn't (a/any) / there aren't (any).",
    'Preguntas: Is there…? / Are there…? y respuestas cortas.',
    'How many + plural + are there?',
    'There\'s no… como alternativa enfática.'
  ],
  realLife: 'Para preguntar en un hotel si hay wifi, en la calle si hay un cajero cerca, o en una tienda si quedan tallas.',
  prereq: ['A1-041 There Is / There Are'],
  sections: [
    { type: 'grammar', title: '1. Negativa', html: `
<table class="t"><tr><th></th><th>Forma</th><th>Ejemplo</th></tr>
<tr><td>Singular</td><td>There <b>isn't a/an</b> + sustantivo</td><td>There isn't a pool in the hotel.</td></tr>
<tr><td>Incontable</td><td>There <b>isn't any</b> + sustantivo</td><td>There isn't any milk.</td></tr>
<tr><td>Plural</td><td>There <b>aren't any</b> + plural</td><td>There aren't any taxis.</td></tr></table>
<p><b>Alternativa:</b> <i>There's <b>no</b> milk. There are <b>no</b> taxis.</i> — más enfática. ¡Una sola negación! ✗ <i>There isn't no milk.</i></p>` },
    { type: 'grammar', title: '2. Preguntas y respuestas', html: `
<table class="t"><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr>
<tr><td><b>Is there</b> a bank near here?</td><td>Yes, there is.</td><td>No, there isn't.</td></tr>
<tr><td><b>Is there any</b> coffee?</td><td>Yes, there is.</td><td>No, there isn't.</td></tr>
<tr><td><b>Are there any</b> good restaurants?</td><td>Yes, there are.</td><td>No, there aren't.</td></tr></table>
<p><b>Respuesta corta afirmativa sin contracción:</b> <i>Yes, there is.</i> (no "Yes, there's").</p>
<p><b>¿Cuántos hay?</b> <i><b>How many</b> + plural + <b>are there</b>?</i> → <i>How many bedrooms are there?</i> — <i>There are three.</i></p>
<p>Para incontables: <i>How much milk is there?</i> (lo verás en A1-054).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Is there…?', es: '¿Hay…? (singular)', sounds: 'iz DER', ipa: 'ɪz ðɛr', ex: 'Is there an ATM near here?', exEs: '¿Hay un cajero cerca?', notes: 'Pregunta muy útil al viajar.' },
      { en: 'Are there any…?', es: '¿Hay…? (plural)', sounds: 'ar der É-ni', ipa: 'ər ðɛr ˈɛni', ex: 'Are there any good restaurants?', exEs: '¿Hay buenos restaurantes?', notes: 'any en preguntas.' },
      { en: 'ATM', es: 'cajero automático', sounds: 'ei-ti-ÉM', ipa: 'ˌeɪ ti ˈɛm', ex: "There isn't an ATM in the hotel.", exEs: 'No hay cajero en el hotel.', notes: 'UK: cash machine. Se deletrea.' },
      { en: 'Wi-Fi', es: 'wifi', sounds: 'UÁI-fai', ipa: 'ˈwaɪˌfaɪ', ex: 'Is there Wi-Fi in the room?', exEs: '¿Hay wifi en la habitación?', notes: 'Incontable: Is there Wi-Fi? (sin a).' },
      { en: 'pool', es: 'piscina', sounds: 'púl', ipa: 'pul', ex: "There isn't a pool.", exEs: 'No hay piscina.', notes: 'swimming pool.' },
      { en: 'parking', es: 'estacionamiento', sounds: 'PÁR-king', ipa: 'ˈpɑrkɪŋ', ex: 'Is there any parking?', exEs: '¿Hay estacionamiento?', notes: 'parking lot = playa de estacionamiento (US).' },
      { en: 'How many…?', es: '¿Cuántos…?', sounds: 'jau MÉ-ni', ipa: 'haʊ ˈmɛni', ex: 'How many people are there?', exEs: '¿Cuántas personas hay?', notes: 'Con plurales.' },
      { en: 'left', es: 'quedar (sobrar)', sounds: 'left', ipa: 'lɛft', ex: "There aren't any tickets left.", exEs: 'No quedan entradas.', notes: 'there is/are… left = queda/n.' },
      { en: 'available', es: 'disponible', sounds: 'a-VÉI-la-bel', ipa: 'əˈveɪləbəl', ex: 'Are there any rooms available?', exEs: '¿Hay habitaciones disponibles?', notes: 'Acento en la segunda sílaba.' },
      { en: 'nearby', es: 'cerca, cercano', sounds: 'nir-BÁI', ipa: 'ˌnɪrˈbaɪ', ex: 'Is there a pharmacy nearby?', exEs: '¿Hay una farmacia cerca?', notes: '= near here.' }
    ] },
    { type: 'pron', title: '4. Entonación', html: `<p>Las preguntas <i>Is there…? / Are there…?</i> suben al final ↗. <i>How many…?</i> baja ↘.</p>`,
      items: [{ en: 'Is there an ATM near here?', ipa: 'ɪz ðɛr ən ˌeɪ ti ˈɛm nɪr ˈhɪr ↗' }, { en: 'Are there any rooms available?', ipa: 'ər ðɛr ˈɛni ˈrumz əˈveɪləbəl ↗' }, { en: 'How many people are there?', ipa: 'haʊ ˈmɛni ˈpipəl ər ˈðɛr ↘' }, { en: "No, there isn't.", ipa: 'ˈnoʊ ðɛr ˈɪzənt' }] },
    { type: 'secrets', items: [
      { t: 'Una sola negación', d: 'There isn\'t any = There\'s no. Elige una. "There isn\'t no…" es incorrecto en el inglés estándar.' },
      { t: 'Viajera preparada', d: 'Con tres preguntas resuelves medio viaje: Is there Wi-Fi? Is there an ATM nearby? Are there any rooms available?' },
      { t: 'Is there anything…?', d: 'Una pregunta muy amable en tiendas y trabajo: Is there anything I can do? (¿Puedo ayudar en algo?)' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la recepción del hotel', lines: [
      { who: 'You', en: 'Hi! Is there Wi-Fi in the rooms?', es: '¡Hola! ¿Hay wifi en las habitaciones?' },
      { who: 'Receptionist', en: "Yes, there is. The password is on the card.", es: 'Sí. La contraseña está en la tarjeta.' },
      { who: 'You', en: 'Great. Is there a pool?', es: 'Genial. ¿Hay piscina?' },
      { who: 'Receptionist', en: "No, there isn't, sorry. But there's a gym on the second floor.", es: 'No, lo siento. Pero hay un gimnasio en el segundo piso.' },
      { who: 'You', en: 'Are there any good restaurants nearby?', es: '¿Hay buenos restaurantes cerca?' },
      { who: 'Receptionist', en: 'Yes, there are a lot. How many people are there in your group?', es: 'Sí, hay muchos. ¿Cuántas personas hay en su grupo?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ a pharmacy near here?', options: ['Is there', 'Are there', 'There is'], answer: 0, explain: 'Pregunta singular.' },
    { type: 'mc', q: '___ any taxis?', options: ['Is there', 'Are there', 'Have'], answer: 1, explain: 'Plural.' },
    { type: 'mc', q: 'Is there a pool? — No, ___.', options: ["there isn't", "there aren't", "it isn't"], answer: 0, explain: "No, there isn't." },
    { type: 'mc', q: 'There ___ any milk.', options: ["isn't", "aren't"], answer: 0, explain: 'Incontable.' },
    { type: 'fill', q: 'How many bedrooms ___ there?', answers: ['are'], explain: 'How many… are there?' },
    { type: 'fill', q: 'Are there any rooms available? — Yes, there ___.', answers: ['are'], explain: 'Yes, there are.' },
    { type: 'order', words: ['any', 'there', 'Are', 'restaurants', 'good'], answer: 'Are there any good restaurants', explain: 'Are there any + plural.' },
    { type: 'fix', q: 'Corrige: "There isn\'t no coffee."', answers: ["There isn't any coffee", "There's no coffee", 'There is no coffee', 'There is not any coffee'], explain: 'Una sola negación.' },
    { type: 'translate', dir: 'es-en', q: '¿Hay wifi?', answers: ['Is there Wi-Fi?', 'Is there wifi?', 'Is there any Wi-Fi?', 'Is there any wifi?'], explain: 'Is there Wi-Fi?' },
    { type: 'speak', say: "Is there an ATM near here? Are there any good restaurants? No, there aren't.", es: '¿Hay un cajero cerca? ¿Hay buenos restaurantes? No, no hay.' }
  ],
  test: [
    { type: 'mc', q: 'There ___ any tickets left.', options: ["isn't", "aren't"], answer: 1, explain: 'Plural.' },
    { type: 'mc', q: 'Are there any parks? — Yes, ___.', options: ["there's", 'there are', 'there is'], answer: 1, explain: 'Yes, there are.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Is there any problem?', 'Are there a problem?', 'Is there problems?'], answer: 0, explain: 'Is there any…?' },
    { type: 'mc', q: '"There\'s no sugar" =', options: ['Hay azúcar.', 'No hay azúcar.', 'No es azúcar.'], answer: 1, explain: "There's no = no hay." },
    { type: 'mc', q: 'Is there Wi-Fi? — Yes, ___.', options: ["there's", 'there is', 'it is'], answer: 1, explain: 'Sin contracción.' },
    { type: 'fill', q: 'How ___ people are there? (cuántas)', answers: ['many'], explain: 'How many.' },
    { type: 'fill', q: "There ___ an ATM in the hotel. (no hay)", answers: ["isn't", 'is not'], explain: "There isn't an ATM." },
    { type: 'fix', q: 'Corrige: "Have parking in the building?"', answers: ['Is there parking in the building?', 'Is there any parking in the building?', 'Is there a parking lot in the building?'], explain: 'Is there…?' },
    { type: 'translate', dir: 'es-en', q: '¿Hay una farmacia cerca?', answers: ['Is there a pharmacy near here?', 'Is there a pharmacy nearby?', 'Is there a drugstore near here?', 'Is there a drugstore nearby?'], explain: 'Is there… near here / nearby?' },
    { type: 'translate', dir: 'es-en', q: 'No quedan entradas.', answers: ["There aren't any tickets left", 'There are no tickets left'], explain: 'tickets left.' }
  ],
  summary: {
    rules: ["There isn't a/any · There aren't any · There's no / There are no.", 'Is there…? / Are there any…?', "Yes, there is/are. No, there isn't/aren't.", 'How many + plural + are there?'],
    avoid: ['"There isn\'t no…".', '"Yes, there\'s."', '"Have parking?" para "¿hay estacionamiento?".'],
    remember: 'En preguntas, there va después de is/are.'
  },
  sources: [
    { name: 'Cambridge Dictionary — There is, there are (questions, negatives)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/there' },
    { name: 'British Council LearnEnglish — There is and there are', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/there-is-there-are' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
