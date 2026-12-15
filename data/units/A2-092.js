export default {
  id: 'A2-092',
  objective: 'Comprender mensajes y conversaciones A2 (mensajes de voz, anuncios, planes, historias en pasado) captando la idea general y los detalles clave, aunque el habla sea rápida y conectada.',
  learn: [
    'Escucha dos veces: la primera para la idea general (gist), la segunda para los detalles.',
    'El habla rápida une palabras: going to → "gonna", want to → "wanna", did you → "didja".',
    'Pistas de tiempo: la terminación -ed y palabras como yesterday, last week, tomorrow, next.',
    'Palabras clave llevan acento: números, nombres, negativas (can\'t, didn\'t, won\'t).'
  ],
  realLife: 'Para entender mensajes de voz, anuncios de aeropuertos y estaciones, indicaciones, conversaciones de trabajo y audios de amigos que hablan rápido.',
  prereq: ['A1-092 Listening A1', 'A2-029 \'ll, Gonna, Wanna: Spoken English', 'A2-003 How -ed Sounds: /t/, /d/, /ɪd/'],
  sections: [
    { type: 'text', title: '1. Estrategias de escucha A2', html: `
<table class="t"><tr><th>Antes</th><th>Durante</th><th>Después</th></tr>
<tr><td>Lee la pregunta. ¿Buscas una hora, un lugar, una razón, una opinión?</td><td>No te detengas en palabras que no entiendes. Sigue escuchando: la respuesta suele venir después.</td><td>Revisa: ¿tu respuesta tiene sentido con todo lo que oíste?</td></tr></table>
<p><b>Cuidado con las trampas:</b> en los audios de examen se mencionan varias opciones, pero la persona cambia de idea: <i>"Let's meet at six… <b>actually</b>, no, make it seven."</i> → La respuesta es 7. Escucha palabras como <b>actually, sorry, I mean, no wait</b>.</p>` },
    { type: 'grammar', title: '2. El inglés conectado', html: `
<table class="t"><tr><th>Escrito</th><th>Suena como</th></tr>
<tr><td>going to</td><td>"gonna" /ˈɡɑnə/</td></tr>
<tr><td>want to</td><td>"wanna" /ˈwɑnə/</td></tr>
<tr><td>did you</td><td>"didja" /ˈdɪdʒə/</td></tr>
<tr><td>what are you</td><td>"whaddaya" /ˈwʌdəjə/</td></tr>
<tr><td>I'll / we'll</td><td>/aɪl/, /wil/ (casi sin "will")</td></tr>
<tr><td>last night</td><td>"las-night" (la t de last casi desaparece)</td></tr></table>
<p><b>Negativas:</b> <i>can't</i> /kænt/ suena fuerte y largo; <i>can</i> /kən/ suena débil y corto. <i>didn't, won't, wasn't</i> siempre llevan acento.</p>
<p>No escribas "gonna" o "wanna" en textos formales: es solo cómo suena.</p>` },
    { type: 'text', title: '3. Lo que vas a escuchar', html: `<p>En la práctica y el examen escucharás: mensajes de voz con cambios de planes, anuncios con retrasos y puertas, una persona contando qué hizo el fin de semana, instrucciones y opiniones breves. Para cada uno, piensa: <b>¿quién habla? ¿dónde? ¿qué quiere?</b></p>` },
    { type: 'vocab', title: '4. Vocabulario de mensajes y anuncios', items: [
      { en: 'actually', es: 'en realidad', sounds: 'ÆK-chua-li', ipa: 'ˈæktʃuəli', ex: 'Actually, let\'s meet at seven.', exEs: 'En realidad, mejor nos vemos a las siete.', notes: '¡Falso amigo! No es "actualmente".' },
      { en: 'instead', es: 'en cambio, en su lugar', sounds: 'in-STÉD', ipa: 'ɪnˈstɛd', ex: "Let's go on Sunday instead.", exEs: 'Mejor vamos el domingo.', notes: '' },
      { en: 'make it (seven)', es: 'mejor (a las siete)', sounds: 'MÉIK it', ipa: 'ˈmeɪk ɪt', ex: 'Make it seven, not six.', exEs: 'Mejor a las siete, no a las seis.', notes: 'Al cambiar una hora.' },
      { en: 'get back to (someone)', es: 'responderle a alguien', sounds: 'guet BÆK tu', ipa: 'ˈɡɛt ˈbæk tə', ex: "I'll get back to you tomorrow.", exEs: 'Te respondo mañana.', notes: '' },
      { en: 'platform', es: 'andén', sounds: 'PLÆT-form', ipa: 'ˈplætˌfɔrm', ex: 'The train leaves from platform 4.', exEs: 'El tren sale del andén 4.', notes: '' },
      { en: 'passengers', es: 'pasajeros', sounds: 'PÆ-sen-yers', ipa: 'ˈpæsəndʒərz', ex: 'Passengers for Cusco, please go to gate 8.', exEs: 'Pasajeros a Cusco, diríjanse a la puerta 8.', notes: '' },
      { en: 'due to', es: 'debido a', sounds: 'DÚ tu', ipa: 'ˈdu tə', ex: 'The flight is delayed due to bad weather.', exEs: 'El vuelo se retrasa debido al mal tiempo.', notes: 'Formal = because of.' },
      { en: 'apologize', es: 'disculparse', sounds: 'a-PÁ-lo-yais', ipa: 'əˈpɑləˌdʒaɪz', ex: 'We apologize for the delay.', exEs: 'Pedimos disculpas por el retraso.', notes: '' },
      { en: 'as soon as possible', es: 'lo antes posible', sounds: 'æz SÚUN æz PÁ-si-bol', ipa: 'əz ˈsun əz ˈpɑsəbl', ex: 'Call me back as soon as possible.', exEs: 'Llámame lo antes posible.', notes: 'ASAP.' },
      { en: 'gist', es: 'idea general', sounds: 'YÍST', ipa: 'ˈdʒɪst', ex: 'Listen first for the gist.', exEs: 'Escucha primero la idea general.', notes: '' },
      { en: 'No wait', es: 'No, espera (me corrijo)', sounds: 'nou UÉIT', ipa: 'ˈnoʊ ˈweɪt', ex: 'It\'s on Tuesday… no wait, Wednesday.', exEs: 'Es el martes… no, espera, el miércoles.', notes: 'Señal de corrección.' },
      { en: 'I mean', es: 'quiero decir', sounds: 'ai MÍIN', ipa: 'aɪ ˈmin', ex: 'At five, I mean, at six.', exEs: 'A las cinco, quiero decir, a las seis.', notes: '' }
    ] },
    { type: 'pron', title: '5. Escucha y repite el habla rápida', html: `<p>Repite primero despacio y luego rápido, uniendo las palabras como en la tabla.</p>`,
      items: [{ en: "I'm going to call you.", ipa: 'aɪm ˈɡɑnə ˈkɔl ju' }, { en: 'Do you want to come?', ipa: 'də jə ˈwɑnə ˈkʌm' }, { en: 'Did you see it?', ipa: 'ˈdɪdʒə ˈsi ɪt' }, { en: 'What are you doing?', ipa: 'ˈwʌdəjə ˈduɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'Actually = me corrijo', d: 'Cuando oigas "actually", presta atención: casi siempre viene un cambio o una corrección. En los exámenes es una pista de oro.' },
      { t: 'Escucha activa', d: 'Usa audios cortos (anuncios, mensajes de voz, podcasts para aprendices) y escucha cada uno 3 veces: idea general, detalles y, por último, leyendo la transcripción.' },
      { t: 'Subtítulos en inglés', d: 'Ver series con subtítulos en inglés (no en español) conecta el sonido con la escritura. Empieza con capítulos que ya viste en español.' },
      { t: 'No entendí: ¡pregunta!', d: 'En la vida real puedes pedir ayuda: "Sorry, could you say that again?" / "Did you say Tuesday or Thursday?"' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: un mensaje de voz', lines: [
      { who: 'Voicemail', en: "Hi, it's Paula. About dinner on Friday… I'm gonna be late because I have a meeting.", es: 'Hola, soy Paula. Sobre la cena del viernes… voy a llegar tarde porque tengo una reunión.' },
      { who: 'Voicemail', en: "Can we meet at eight instead of seven? Actually, no, make it eight thirty.", es: '¿Podemos vernos a las ocho en vez de a las siete? En realidad, no, mejor a las ocho y media.' },
      { who: 'Voicemail', en: "Same place, the Italian restaurant on Main Street. Call me back when you get this. Bye!", es: 'El mismo lugar, el restaurante italiano de Main Street. Llámame cuando escuches esto. ¡Chao!' },
      { who: 'You', en: '(Thinking) OK: Friday, eight thirty, the Italian restaurant.', es: '(Pensando) Bien: viernes, ocho y media, el restaurante italiano.' }
    ] }
  ],
  practice: [
    { type: 'listen', loose: true, q: 'Escucha: ¿a qué hora se verán finalmente?', say: "Let's meet at six. Actually, no, make it seven.", options: ['6:00', '7:00', '6:07'], answer: 1, explain: 'Actually → cambio: seven.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿por qué se retrasa el vuelo?', say: 'We apologize. Flight three twenty is delayed due to bad weather.', options: ['Por mal tiempo.', 'Por un problema técnico.', 'Por falta de pasajeros.'], answer: 0, explain: 'due to bad weather.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿cuándo pasó?', say: 'I watched a great movie last night.', options: ['Anoche', 'Esta noche', 'Mañana en la noche'], answer: 0, explain: 'watched + last night.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿puede ayudar la persona?', say: "Sorry, I can't help you tomorrow.", options: ['Sí puede.', 'No puede.'], answer: 1, explain: "can't fuerte." },
    { type: 'listen', say: "I'm going to call you later.", options: ["I'm going to call you later.", "I'm going to call your sister.", 'I called you later.'], answer: 0, explain: 'gonna = going to.' },
    { type: 'listen-type', say: 'Did you see the game?', answers: ['Did you see the game', 'Did you see the game?'], explain: '"didja" = did you.' },
    { type: 'listen-type', say: 'The train leaves from platform four.', answers: ['The train leaves from platform four', 'The train leaves from platform 4'], explain: 'platform four.' },
    { type: 'mc', q: 'Si oyes "actually" en un mensaje, probablemente viene…', options: ['una corrección o un cambio', 'un saludo', 'una despedida'], answer: 0, explain: 'actually = en realidad.' },
    { type: 'match', pairs: [['due to', 'debido a'], ['instead', 'en cambio'], ['platform', 'andén'], ['apologize', 'disculparse']], explain: 'Vocabulario.' },
    { type: 'speak', say: 'Sorry, did you say Tuesday or Thursday?', es: 'Perdón, ¿dijiste martes o jueves? Practica pedir aclaraciones.' }
  ],
  test: [
    { type: 'listen', loose: true, q: 'Escucha: ¿qué día es la reunión?', say: "The meeting is on Tuesday. No wait, it's on Wednesday.", options: ['Martes', 'Miércoles', 'Jueves'], answer: 1, explain: 'No wait → Wednesday.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿a qué andén debe ir?', say: 'Passengers for Arequipa, please go to platform nine.', options: ['Andén 9', 'Andén 5', 'Andén 19'], answer: 0, explain: 'platform nine.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué hizo el fin de semana?', say: 'On Saturday I visited my grandma, and on Sunday I stayed home and cleaned.', options: ['Visitó a su abuela y limpió la casa.', 'Fue a la playa y cocinó.', 'Trabajó todo el fin de semana.'], answer: 0, explain: 'visited / stayed / cleaned.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué va a hacer la persona?', say: "I'm gonna take the bus because my car is at the mechanic.", options: ['Tomar el bus.', 'Manejar su carro.', 'Caminar.'], answer: 0, explain: 'gonna take the bus.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué opina del restaurante?', say: 'The food was delicious, but the service was really slow.', options: ['Todo fue perfecto.', 'Buena comida, servicio lento.', 'Mala comida, buen servicio.'], answer: 1, explain: 'but = contraste.' },
    { type: 'listen', say: 'Do you want to come with us?', options: ['Do you want to come with us?', 'Do you want to come with me?', 'Did you want to come with us?'], answer: 0, explain: '"wanna" = want to.' },
    { type: 'listen-type', say: 'Call me back as soon as possible.', answers: ['Call me back as soon as possible', 'Call me back as soon as possible.'], explain: 'as soon as possible.' },
    { type: 'mc', q: '"Gonna" se escribe correctamente como…', options: ['going to', 'gone to', 'go to'], answer: 0, explain: 'gonna = going to.' },
    { type: 'mc', q: '"Actually" significa…', options: ['actualmente', 'en realidad', 'activamente'], answer: 1, explain: 'Falso amigo.' },
    { type: 'fill', q: "Let's go on Sunday ___ . (en cambio)", answers: ['instead'], explain: 'instead.' }
  ],
  summary: {
    rules: ['Primera escucha: idea general; segunda: detalles.', 'Habla conectada: gonna, wanna, didja, whaddaya.', 'Pistas de tiempo: -ed, last, yesterday, tomorrow, next.', 'Atención a actually / no wait / I mean: hay un cambio.'],
    avoid: ['Detenerte en cada palabra desconocida.', 'Elegir la primera opción que oyes.', 'Escribir gonna/wanna en textos formales.'],
    remember: '¿Quién habla, dónde y qué quiere?'
  },
  sources: [
    { name: 'Council of Europe — CEFR descriptors (listening)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors' },
    { name: 'Oxford Learner\'s Dictionaries — actually', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/actually' }
  ],
  verification: 'Audios generados con la voz del navegador a partir de guiones originales; calibrados al nivel A2 del MCER. Formas reducidas (gonna, wanna) descritas como rasgos del habla informal; transcripciones aproximadas en IPA.'
};
