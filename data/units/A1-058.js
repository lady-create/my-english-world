export default {
  id: 'A1-058',
  objective: 'Pedir cosas y ofrecerlas con cortesía usando I\'d like, Would you like…? y sus respuestas, distinguiéndolas de I like y Do you like…?',
  learn: [
    "I'd like = I would like: quiero (forma educada), para pedir algo ahora.",
    "I'd like + sustantivo / I'd like + to + verbo.",
    'Ofrecer: Would you like…? y responder: Yes, please. / No, thank you.',
    "La gran diferencia: I like (me gusta, en general) vs. I'd like (quisiera, ahora)."
  ],
  realLife: "Para sonar amable en tiendas, cafeterías, hoteles y por teléfono: \"I want\" suena brusco; \"I'd like\" suena educado.",
  prereq: ['A1-016 Like, Love, Hate + -ing', 'A1-057 At a Restaurant'],
  sections: [
    { type: 'grammar', title: "1. I'd like = quisiera", html: `
<p><b>I'd like</b> es la contracción de <b>I would like</b>. Expresa un deseo concreto, ahora, de forma cortés. Equivale a "quisiera" o "me gustaría".</p>
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>I'd like + <b>sustantivo</b></td><td>I'd like a coffee, please.</td></tr>
<tr><td>I'd like + <b>to + verbo</b></td><td>I'd like to pay by card.</td></tr></table>
<p>Funciona con todas las personas y <b>no cambia</b>: <i>she'd like</i>, <i>we'd like</i>, <i>they'd like</i> (nunca ✗ she'd likes).</p>
<p>Comparación de cortesía: <i>I want a coffee.</i> (directo, puede sonar exigente) → <i>I'd like a coffee, please.</i> (amable) → <i>Could I have a coffee, please?</i> (muy amable).</p>` },
    { type: 'grammar', title: '2. Ofrecer: Would you like…?', html: `
<table class="t"><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr>
<tr><td>Would you like some tea?</td><td>Yes, please.</td><td>No, thank you. / No, thanks.</td></tr>
<tr><td>Would you like to come?</td><td>Yes, I'd love to!</td><td>I'm sorry, I can't.</td></tr></table>
<p>Nota: en ofrecimientos usamos <b>some</b> aunque sea pregunta (<i>Would you like some coffee?</i>), porque esperamos un sí (amplía A1-043).</p>
<p>Respuesta corta: <i>Yes, I would.</i> existe, pero para ofrecimientos lo natural es <b>Yes, please</b>.</p>` },
    { type: 'grammar', title: "3. I like vs. I'd like", html: `
<table class="t"><tr><th></th><th>Significa</th><th>Ejemplo</th></tr>
<tr><td><b>I like</b> coffee.</td><td>Me gusta el café (siempre, en general).</td><td>Do you like coffee? — Yes, I do.</td></tr>
<tr><td><b>I'd like</b> a coffee.</td><td>Quisiera un café (ahora).</td><td>Would you like a coffee? — Yes, please.</td></tr></table>
<p>Si alguien pregunta <i>Would you like a coffee?</i> y respondes <i>Yes, I do</i>, suena raro: la respuesta es <i>Yes, please</i>.</p>
<p><b>Al oído:</b> la 'd es casi invisible. Fíjate en el contexto: <i>Would you…?</i> o <i>please</i> casi siempre indican "I'd like".</p>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: "I'd like", es: 'quisiera, me gustaría', sounds: 'AID láik', ipa: 'aɪd ˈlaɪk', ex: "I'd like a table by the window.", exEs: 'Quisiera una mesa junto a la ventana.', notes: "= I would like." },
      { en: 'Would you like…?', es: '¿Quisieras…? ¿Te gustaría…?', sounds: 'WU-yu LÁIK', ipa: 'wʊd ju ˈlaɪk', ex: 'Would you like some water?', exEs: '¿Quieres agua?', notes: 'would you se une: "wúyu" o "wúdʒu".' },
      { en: 'Yes, please.', es: 'Sí, por favor.', sounds: 'yes PLÍS', ipa: 'ˈjɛs ˈpliz', ex: 'Would you like more? — Yes, please.', exEs: '¿Quieres más? — Sí, por favor.', notes: 'Respuesta estándar a un ofrecimiento.' },
      { en: 'No, thank you.', es: 'No, gracias.', sounds: 'nou ZÉNK-yu', ipa: 'ˈnoʊ ˈθæŋk ju', ex: 'Would you like dessert? — No, thank you.', exEs: '¿Quiere postre? — No, gracias.', notes: 'th con la lengua entre los dientes.' },
      { en: "I'd love to", es: 'me encantaría', sounds: 'aid LÓV tu', ipa: 'aɪd ˈlʌv tu', ex: "Would you like to come? — I'd love to!", exEs: '¿Te gustaría venir? — ¡Me encantaría!', notes: 'Para aceptar invitaciones.' },
      { en: 'order', es: 'pedir (en restaurante), pedido', sounds: 'ÓR-der', ipa: 'ˈɔrdər', ex: "I'd like to order, please.", exEs: 'Quisiera pedir, por favor.', notes: 'Verbo y sustantivo.' },
      { en: 'book', es: 'reservar', sounds: 'BUK', ipa: 'bʊk', ex: "I'd like to book a room.", exEs: 'Quisiera reservar una habitación.', notes: 'También reserve.' },
      { en: 'pay by card', es: 'pagar con tarjeta', sounds: 'péi bai KÁRD', ipa: 'ˈpeɪ baɪ ˈkɑrd', ex: "I'd like to pay by card.", exEs: 'Quisiera pagar con tarjeta.', notes: 'pay in cash = pagar en efectivo.' },
      { en: 'try on', es: 'probarse (ropa)', sounds: 'trai ÓN', ipa: 'ˈtraɪ ˈɑn', ex: "I'd like to try on these jeans.", exEs: 'Quisiera probarme estos jeans.', notes: 'try = probar (comida): try the soup.' },
      { en: 'some more', es: 'un poco más', sounds: 'som MÓR', ipa: 'səm ˈmɔr', ex: 'Would you like some more cake?', exEs: '¿Quieres un poco más de torta?', notes: 'some en ofrecimientos.' },
      { en: 'Here you are.', es: 'Aquí tiene.', sounds: 'JÍR yu ar', ipa: 'ˈhɪr ju ˈɑr', ex: 'Here you are. Enjoy!', exEs: 'Aquí tiene. ¡Que lo disfrute!', notes: 'Al entregar algo. También Here you go.' },
      { en: 'Anything else?', es: '¿Algo más?', sounds: 'É-ni-zing ÉLS', ipa: 'ˈɛniˌθɪŋ ˈɛls', ex: "Anything else? — No, that's all.", exEs: '¿Algo más? — No, eso es todo.', notes: 'Pregunta típica del vendedor.' }
    ] },
    { type: 'pron', title: "5. ¿Oyes la 'd?", html: `<p>La 'd de <i>I'd</i> casi no se oye: se pega a la palabra siguiente. Escucha la diferencia y fíjate en la pequeña pausa.</p>`,
      items: [{ en: 'I like tea.', ipa: 'aɪ ˈlaɪk ˈti' }, { en: "I'd like tea.", ipa: 'aɪd ˈlaɪk ˈti' }, { en: 'Would you like some?', ipa: 'wʊdʒu ˈlaɪk ˈsʌm' }, { en: "I'd love to!", ipa: 'aɪd ˈlʌv tu' }] },
    { type: 'secrets', items: [
      { t: '"Yes, please" y "No, thank you"', d: 'En inglés casi nunca se dice solo "Yes" o "No" ante un ofrecimiento: suena seco. Añade please o thank you siempre.' },
      { t: 'I want en restaurantes', d: 'Un adulto que dice "I want a burger" puede sonar a niño o a exigente. Usa I\'d like o I\'ll have.' },
      { t: 'Can I get…?', d: 'En cafeterías de EE. UU. es muy común "Can I get a latte?". Es informal pero educado. Tú puedes usar cualquiera.' },
      { t: 'Would you like… = invitación', d: '"Would you like to have dinner with me?" es una invitación clara (incluso romántica). Lo verás más en A1-086.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en la tienda de ropa', lines: [
      { who: 'Assistant', en: 'Hi there! Can I help you?', es: '¡Hola! ¿La puedo ayudar?' },
      { who: 'You', en: "Yes, I'd like to try on this dress, please.", es: 'Sí, quisiera probarme este vestido, por favor.' },
      { who: 'Assistant', en: "Sure. The fitting rooms are over there. Would you like a bigger size too?", es: 'Claro. Los probadores están por allá. ¿Quiere también una talla más grande?' },
      { who: 'You', en: 'Yes, please.', es: 'Sí, por favor.' },
      { who: 'Assistant', en: 'Here you are. … How is it?', es: 'Aquí tiene. … ¿Qué tal?' },
      { who: 'You', en: "I like it! I'd like to buy it. Can I pay by card?", es: '¡Me gusta! Quisiera comprarlo. ¿Puedo pagar con tarjeta?' },
      { who: 'Assistant', en: 'Of course. Anything else?', es: 'Por supuesto. ¿Algo más?' },
      { who: 'You', en: "No, thank you. That's all.", es: 'No, gracias. Eso es todo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I\'d like" es la contracción de…', options: ['I did like', 'I would like', 'I had like'], answer: 1, explain: "I'd like = I would like." },
    { type: 'mc', q: 'Would you like some juice?', options: ['Yes, I like.', 'Yes, please.', 'Yes, I do.'], answer: 1, explain: 'Yes, please.' },
    { type: 'mc', q: '"Me gusta el chocolate" (en general):', options: ['I like chocolate.', "I'd like chocolate.", 'I would like chocolate.'], answer: 0, explain: 'Gusto general → I like.' },
    { type: 'listen', say: "I'd like tea.", options: ["I'd like tea.", 'I like tea.', 'I liked tea.'], answer: 0, explain: "Fíjate en la pausa de I'd." },
    { type: 'fill', q: "I'd like ___ pay by card.", answers: ['to'], explain: "I'd like + to + verbo." },
    { type: 'fill', q: 'Would you like ___ more coffee? (un poco)', answers: ['some'], explain: 'some en ofrecimientos.' },
    { type: 'fix', q: 'Corrige: "She\'d likes a sandwich."', answers: ["She'd like a sandwich", "She'd like a sandwich.", 'She would like a sandwich', 'She would like a sandwich.'], explain: 'like no cambia después de would.' },
    { type: 'match', pairs: [["I'd love to!", '¡Me encantaría!'], ['Here you are.', 'Aquí tiene.'], ['Anything else?', '¿Algo más?'], ['No, thank you.', 'No, gracias.']], explain: 'Frases de cortesía.' },
    { type: 'order', words: ['like', 'to', "I'd", 'order'], answer: "I'd like to order", explain: "I'd like to + verbo." },
    { type: 'speak', say: "I'd like a cup of tea, please.", es: 'Quisiera una taza de té, por favor.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es la forma más cortés?', options: ['I want water.', "I'd like some water, please.", 'Water.'], answer: 1, explain: "I'd like…, please." },
    { type: 'mc', q: '"Would you like to come to my party?" — Aceptas con entusiasmo:', options: ["I'd love to!", 'Yes, I like.', 'Yes, I do.'], answer: 0, explain: "I'd love to!" },
    { type: 'mc', q: '"Do you like pizza?" pregunta por…', options: ['un gusto general', 'un ofrecimiento ahora', 'un pedido'], answer: 0, explain: 'Do you like = ¿te gusta?' },
    { type: 'mc', q: 'They ___ a table for four.', options: ["'d likes", "'d like", 'would to like'], answer: 1, explain: "They'd like." },
    { type: 'listen', say: 'Would you like some more?', options: ['Would you like some more?', 'Do you like some more?', 'Would you lick some more?'], answer: 0, explain: 'Would you like…? = ofrecimiento.' },
    { type: 'fill', q: "I'd like to ___ on these shoes. (probarme)", answers: ['try'], explain: 'try on.' },
    { type: 'fill', q: '___ you like a drink?', answers: ['Would'], explain: 'Would you like…?' },
    { type: 'translate', dir: 'es-en', q: 'Quisiera reservar una mesa.', answers: ["I'd like to book a table", 'I would like to book a table', "I'd like to reserve a table", 'I would like to reserve a table'], explain: "I'd like to + verbo." },
    { type: 'translate', dir: 'es-en', q: '¿Quieres un poco de agua?', answers: ['Would you like some water?', 'Would you like some water'], explain: 'Ofrecimiento: Would you like some…?' },
    { type: 'translate', dir: 'en-es', q: "I'd like a coffee, please.", answers: ['Quisiera un café, por favor', 'Quisiera un café por favor', 'Me gustaría un café, por favor', 'Me gustaría un café por favor', 'Quiero un café, por favor', 'Quiero un café por favor'], explain: "I'd like = quisiera." }
  ],
  summary: {
    rules: ["I'd like (= I would like) + sustantivo / + to + verbo.", 'Would you like…? → Yes, please. / No, thank you.', "I like = me gusta (general); I'd like = quisiera (ahora).", "No se añade -s: she'd like."],
    avoid: ['Pedir con "I want" en servicios.', '"Yes, I like" como respuesta.', "\"She'd likes\"."],
    remember: "I'd like…, please: la llave de la cortesía."
  },
  sources: [
    { name: 'Cambridge Dictionary — Would (requests, offers and invitations)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/would' },
    { name: 'Oxford Learner\'s Dictionaries — would', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/would' }
  ],
  verification: "Usos de would like para peticiones y ofrecimientos contrastados con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada."
};
