export default {
  id: 'A1-085',
  objective: 'Mantener una charla informal breve (small talk): iniciar, hacer preguntas de seguimiento, reaccionar con interés y cerrar con naturalidad.',
  learn: [
    'Temas seguros: el clima, el fin de semana, el trabajo o los estudios, la comida, el lugar donde están.',
    'Preguntas para iniciar y para seguir: How\'s it going? / What about you? / Really? Why?',
    'Reacciones que muestran interés: Oh, nice! / That sounds fun! / Me too! / Really?',
    'Cerrar sin ser brusco: Well, it was nice talking to you. / See you around!'
  ],
  realLife: 'Para conversar en el ascensor, la oficina, una fiesta o con tu vecino, y crear relaciones aunque tu inglés sea básico.',
  prereq: ['A1-081 Question Word Order', 'A1-083 What Kind Of...?'],
  sections: [
    { type: 'text', title: '1. Qué es el small talk', html: `
<p>El <b>small talk</b> es una conversación corta y ligera sobre temas sin importancia. En culturas anglosajonas es muy importante: sirve para ser amable y romper el hielo.</p>
<table class="t"><tr><th>Temas seguros ✓</th><th>Temas a evitar ✗ (con desconocidos)</th></tr>
<tr><td>clima, fin de semana, planes, comida, series, deporte, el evento donde están</td><td>salario, edad, peso, religión, política, "¿por qué no tienes hijos?"</td></tr></table>` },
    { type: 'text', title: '2. La fórmula: pregunta → respuesta + detalle → pregunta de vuelta', html: `
<p>Una buena charla es como un partido de ping-pong: respondes <b>con un detalle extra</b> y <b>devuelves la pregunta</b>.</p>
<table class="t"><tr><th>✗ Charla que muere</th><th>✓ Charla que sigue</th></tr>
<tr><td>A: Do you like it here?<br>B: Yes.</td><td>A: Do you like it here?<br>B: Yes, I love it! The people are really friendly. <b>How about you?</b> Where are you from?</td></tr></table>
<p><b>Iniciar:</b> <i>Nice weather today, isn't it?</i> · <i>How's it going?</i> · <i>How's your week going?</i> · <i>Do you know many people here?</i></p>
<p><b>Seguir:</b> <i>Oh really? Why?</i> · <i>What's that like?</i> · <i>What about you?</i> · <i>That sounds interesting! Tell me more.</i></p>
<p><b>Cerrar:</b> <i>Well, I have to go. It was nice talking to you!</i> · <i>See you around!</i> · <i>Enjoy the rest of your day!</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "How's it going?", es: '¿Cómo va todo? / ¿Qué tal?', sounds: 'jauz it GÓU-ing', ipa: 'ˈhaʊz ɪt ˈɡoʊɪŋ', ex: "How's it going? — Pretty good, thanks!", exEs: '¿Qué tal? — ¡Bastante bien, gracias!', notes: 'Informal.' },
      { en: 'Pretty good.', es: 'Bastante bien.', sounds: 'PRÍ-ri GÚD', ipa: 'ˈprɪti ˈɡʊd', ex: 'Pretty good. And you?', exEs: 'Bastante bien. ¿Y tú?', notes: 'pretty = bastante.' },
      { en: "…, isn't it?", es: '…, ¿verdad?', sounds: 'IZ-ent it', ipa: 'ˈɪzənt ɪt', ex: "It's hot today, isn't it?", exEs: 'Hace calor hoy, ¿verdad?', notes: 'Tag question para iniciar.' },
      { en: 'What about you?', es: '¿Y tú?', sounds: 'wa-ra-BAUT yu', ipa: 'ˈwʌt əˌbaʊt ju', ex: 'I work in a bank. What about you?', exEs: 'Trabajo en un banco. ¿Y tú?', notes: 'También How about you?' },
      { en: 'That sounds fun!', es: '¡Suena divertido!', sounds: 'dat SÁUNDZ FÓN', ipa: 'ˈðæt ˈsaʊndz ˈfʌn', ex: "I'm going to a concert. — That sounds fun!", exEs: 'Voy a un concierto. — ¡Suena divertido!', notes: 'sounds + adjetivo.' },
      { en: 'Really?', es: '¿En serio?', sounds: 'RÍ-li', ipa: 'ˈrɪli', ex: "Really? That's amazing!", exEs: '¿En serio? ¡Qué increíble!', notes: 'Muestra interés.' },
      { en: 'Me too!', es: '¡Yo también!', sounds: 'mi TÚ', ipa: 'ˈmi ˈtu', ex: 'I love Italian food. — Me too!', exEs: 'Me encanta la comida italiana. — ¡A mí también!', notes: 'Negativo: Me neither.' },
      { en: 'the weekend', es: 'el fin de semana', sounds: 'de UÍK-end', ipa: 'ðə ˈwikˌɛnd', ex: 'Any plans for the weekend?', exEs: '¿Algún plan para el fin de semana?', notes: 'Pregunta típica del viernes.' },
      { en: 'Any plans…?', es: '¿Algún plan…?', sounds: 'É-ni PLÆNZ', ipa: 'ˈɛni ˈplænz', ex: 'Any plans for tonight?', exEs: '¿Algún plan para esta noche?', notes: 'Forma corta de Do you have any plans?' },
      { en: 'It was nice talking to you.', es: 'Fue un gusto conversar contigo.', sounds: 'it woz NÁIS TÓ-king tu yu', ipa: 'ɪt wəz ˈnaɪs ˈtɔkɪŋ tə ju', ex: 'Well, it was nice talking to you!', exEs: 'Bueno, ¡fue un gusto conversar contigo!', notes: 'Cierre amable (frase hecha).' },
      { en: 'See you around!', es: '¡Nos vemos!', sounds: 'SÍ yu a-RÁUND', ipa: 'ˈsi ju əˈraʊnd', ex: 'Bye! See you around!', exEs: '¡Chao! ¡Nos vemos por ahí!', notes: 'Sin fecha concreta.' },
      { en: 'Enjoy your day!', es: '¡Que disfrutes tu día!', sounds: 'en-YÓI yur DÉI', ipa: 'ɪnˈdʒɔɪ jər ˈdeɪ', ex: 'Thanks! Enjoy your day!', exEs: '¡Gracias! ¡Que disfrutes el día!', notes: 'Muy común en EE. UU.' }
    ] },
    { type: 'pron', title: '4. Sonar interesado', html: `<p>La entonación lo es todo en el small talk. <i>Really?</i> con tono que sube y con energía = interés. Con tono plano = aburrimiento. Exagera un poco: en inglés la voz "sube y baja" más que en español.</p>`,
      items: [{ en: 'Really?', ipa: 'ˈrɪli ↗' }, { en: 'Oh, nice!', ipa: 'ˈoʊ ˈnaɪs' }, { en: 'That sounds fun!', ipa: 'ˈðæt ˈsaʊndz ˈfʌn' }, { en: "How's it going?", ipa: 'ˈhaʊz ɪt ˈɡoʊɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'How are you? no es una pregunta real', d: 'Entre desconocidos, "How are you?" es un saludo. Responde corto y positivo: "Good, thanks! You?". No cuentes tus problemas.' },
      { t: 'El clima, el gran clásico', d: 'Los británicos son famosos por hablar del clima: "Lovely day, isn\'t it?" / "Terrible weather!". Es el tema más seguro del mundo.' },
      { t: 'Silencio incómodo', d: 'Si no sabes qué decir, pregunta por la otra persona: "So, what do you do?" o "How do you know [anfitrión]?" A la gente le encanta hablar de sí misma.' },
      { t: 'Cumplidos', d: 'Un cumplido sencillo abre conversación: "I love your bag! Where is it from?" Elogia cosas, no el cuerpo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la máquina de café de la oficina', lines: [
      { who: 'Jake', en: "Hey! How's it going?", es: '¡Hola! ¿Qué tal?' },
      { who: 'You', en: "Pretty good, thanks! It's so hot today, isn't it?", es: '¡Bastante bien, gracias! Hace mucho calor hoy, ¿verdad?' },
      { who: 'Jake', en: 'I know! Summer is here. Any plans for the weekend?', es: '¡Sí! Llegó el verano. ¿Algún plan para el fin de semana?' },
      { who: 'You', en: "Yes, I'm going to the beach with some friends. What about you?", es: 'Sí, voy a la playa con unos amigos. ¿Y tú?' },
      { who: 'Jake', en: "I'm visiting my parents. They live in the mountains.", es: 'Voy a visitar a mis padres. Viven en la sierra.' },
      { who: 'You', en: "Oh, nice! That sounds relaxing. Is it cooler there?", es: '¡Qué bien! Suena relajante. ¿Hace más fresco allá?' },
      { who: 'Jake', en: 'Much cooler! Well, I have a meeting. Nice talking to you!', es: '¡Mucho más fresco! Bueno, tengo una reunión. ¡Un gusto conversar!' },
      { who: 'You', en: 'You too! Enjoy your weekend!', es: '¡Igualmente! ¡Disfruta tu fin de semana!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Tema seguro para hablar con un desconocido:', options: ['su salario', 'el clima', 'su peso'], answer: 1, explain: 'El clima es el tema más seguro.' },
    { type: 'mc', q: '"How\'s it going?" — Respuesta natural:', options: ['Pretty good, thanks! You?', "I'm going to the office.", 'It goes.'], answer: 0, explain: 'Corto, positivo y devuelves la pregunta.' },
    { type: 'mc', q: 'Para mantener viva la charla, después de responder…', options: ['te quedas callado', 'devuelves la pregunta', 'cambias de idioma'], answer: 1, explain: 'Ping-pong: What about you?' },
    { type: 'fill', q: "It's cold today, ___ it?", answers: ["isn't", 'isnt'], explain: "…, isn't it?" },
    { type: 'fill', q: 'Any ___ for the weekend? (planes)', answers: ['plans'], explain: 'Any plans…?' },
    { type: 'fill', q: 'That ___ fun! (suena)', answers: ['sounds'], explain: 'That sounds + adjetivo.' },
    { type: 'match', pairs: [['Me too!', '¡Yo también!'], ['Really?', '¿En serio?'], ['See you around!', '¡Nos vemos!'], ['Pretty good.', 'Bastante bien.']], explain: 'Reacciones.' },
    { type: 'order', words: ['was', 'It', 'talking', 'nice', 'you', 'to'], answer: 'It was nice talking to you', explain: 'Cierre amable.' },
    { type: 'translate', dir: 'es-en', q: 'Trabajo en un hospital. ¿Y tú?', answers: ['I work in a hospital. What about you?', 'I work in a hospital. How about you?', 'I work in a hospital. And you?', 'I work at a hospital. What about you?'], explain: 'What about you?' },
    { type: 'speak', say: "Pretty good, thanks! Any plans for the weekend?", es: '¡Bastante bien, gracias! ¿Algún plan para el fin de semana?' }
  ],
  test: [
    { type: 'mc', q: 'Entre desconocidos, "How are you?" es…', options: ['una pregunta médica', 'un saludo', 'una invitación'], answer: 1, explain: 'Saludo: responde corto.' },
    { type: 'mc', q: 'Tu amigo dice "I love sushi". A ti también te gusta:', options: ['Me too!', 'Me neither!', 'Me also!'], answer: 0, explain: 'Me too.' },
    { type: 'mc', q: 'Cierre amable:', options: ['Bye. Go.', "Well, I have to go. It was nice talking to you!", 'Finish.'], answer: 1, explain: 'Explica y agradece.' },
    { type: 'mc', q: 'Para romper un silencio incómodo:', options: ['How much money do you make?', 'So, what do you do?', 'Why are you single?'], answer: 1, explain: 'Pregunta segura.' },
    { type: 'listen', say: "How's it going?", options: ["How's it going?", 'Where is it going?', 'How is he going?'], answer: 0, explain: 'Saludo informal.' },
    { type: 'fill', q: 'Enjoy your ___! (día)', answers: ['day'], explain: 'Enjoy your day!' },
    { type: 'fill', q: 'I live in Lima. What ___ you?', answers: ['about'], explain: 'What about you?' },
    { type: 'translate', dir: 'es-en', q: '¿Algún plan para esta noche?', answers: ['Any plans for tonight?', 'Do you have any plans for tonight?', 'Any plans for tonight'], explain: 'Any plans for…?' },
    { type: 'translate', dir: 'es-en', q: 'Hace calor hoy, ¿verdad?', answers: ["It's hot today, isn't it?", "It is hot today, isn't it?", "It's hot today, isn't it"], explain: "…, isn't it?" },
    { type: 'translate', dir: 'en-es', q: 'That sounds interesting! Tell me more.', answers: ['¡Suena interesante! Cuéntame más', '¡Eso suena interesante! Cuéntame más', '¡Qué interesante! Cuéntame más', 'Suena interesante. Cuéntame más'], explain: 'sounds + adjetivo.' }
  ],
  summary: {
    rules: ['Temas seguros: clima, fin de semana, trabajo, comida, el lugar.', 'Responde + detalle + What about you?', 'Reacciona: Really? / That sounds…! / Me too!', 'Cierra: It was nice talking to you. / See you around!'],
    avoid: ['Respuestas de una palabra.', 'Temas personales con desconocidos.', 'Contar problemas ante How are you?'],
    remember: 'Small talk = ping-pong: responde y devuelve.'
  },
  sources: [
    { name: 'Cambridge Dictionary — small talk', url: 'https://dictionary.cambridge.org/dictionary/english/small-talk' },
    { name: 'Cambridge Dictionary — Question tags', url: 'https://dictionary.cambridge.org/grammar/british-grammar/question-tags' }
  ],
  verification: "Definición de small talk y question tags contrastadas con Cambridge. Las normas culturales son generalizaciones habituales en materiales de inglés; varían según la persona y el país. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada."
};
