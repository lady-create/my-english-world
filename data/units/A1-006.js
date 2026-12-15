export default {
  id: 'A1-006',
  objective: "Responder preguntas de sí o no con respuestas cortas naturales: Yes, I do. / No, she doesn't.",
  learn: [
    "La estructura: Yes + sujeto + do/does · No + sujeto + don't/doesn't.",
    'Por qué "Yes" o "No" a secas puede sonar seco o cortante.',
    "Que en la respuesta corta afirmativa nunca se contrae (Yes, I do, no \"Yes, I'do\").",
    'Cómo ampliar la respuesta para sonar natural y amable.'
  ],
  realLife: 'Las respuestas cortas hacen que suenes natural en entrevistas, formularios orales, la consulta del médico o una conversación con colegas.',
  prereq: ['A1-005 Do and Does Questions'],
  sections: [
    { type: 'text', title: '1. ¿Qué es una respuesta corta?', html: `
<p>En español respondemos "Sí" o "No", o repetimos el verbo: "¿Trabajas aquí? —Sí, trabajo aquí." En inglés lo más natural es repetir <b>solo el auxiliar</b> de la pregunta:</p>
<table class="t"><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr>
<tr><td>Do you work here?</td><td>Yes, I <b>do</b>.</td><td>No, I <b>don't</b>.</td></tr>
<tr><td>Does she speak English?</td><td>Yes, she <b>does</b>.</td><td>No, she <b>doesn't</b>.</td></tr>
<tr><td>Do they live near here?</td><td>Yes, they <b>do</b>.</td><td>No, they <b>don't</b>.</td></tr>
<tr><td>Does it rain a lot?</td><td>Yes, it <b>does</b>.</td><td>No, it <b>doesn't</b>.</td></tr></table>
<p>El verbo principal (<i>work, speak, live</i>) <b>no se repite</b> en la respuesta corta: "Yes, I work" no es una respuesta corta correcta.</p>` },
    { type: 'grammar', title: '2. Tres reglas de oro', html: `
<ol><li><b>Responde con el mismo auxiliar de la pregunta.</b> Si la pregunta usa <i>does</i>, la respuesta usa <i>does/doesn't</i>. Si usa TO BE, la respuesta usa TO BE: <i>Are you tired? — Yes, I am.</i></li>
<li><b>Cambia el pronombre si hace falta.</b> <i>Do <u>you</u> like it? — Yes, <u>I</u> do.</i> <i>Does <u>your mom</u> cook? — Yes, <u>she</u> does.</i> En la respuesta se usa pronombre, no el nombre.</li>
<li><b>La afirmativa nunca se contrae; la negativa casi siempre sí.</b> <i>Yes, I do.</i> / <i>Yes, I am.</i> (no "Yes, I'm"). <i>No, I don't.</i></li></ol>
<p><b>¿Y "Yes" a secas?</b> No es incorrecto, pero muchas veces suena cortante. Lo más amable es la respuesta corta + un dato extra:</p>
<p><i>Do you like Lima? — <b>Yes, I do.</b> I love the food.</i><br><i>Do you have a car? — <b>No, I don't.</b> I take the bus.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Yes, I do.', es: 'Sí. (respuesta corta)', sounds: 'iés, ai DÚ', ipa: 'ˈjɛs aɪ ˈdu', ex: 'Do you like tea? — Yes, I do.', exEs: '¿Te gusta el té? —Sí.', notes: 'El acento cae en do.' },
      { en: "No, I don't.", es: 'No. (respuesta corta)', sounds: 'nóu, ai DÓUNT', ipa: 'ˈnoʊ aɪ ˈdoʊnt', ex: "Do you smoke? — No, I don't.", exEs: '¿Fumas? —No.', notes: "El acento cae en don't." },
      { en: 'Yes, she does.', es: 'Sí. (sobre ella)', sounds: 'iés, shi DÁZ', ipa: 'ˈjɛs ʃi ˈdʌz', ex: 'Does she cook? — Yes, she does.', exEs: '¿Ella cocina? —Sí.', notes: 'does /dʌz/.' },
      { en: "No, he doesn't.", es: 'No. (sobre él)', sounds: 'nóu, ji DÁsent', ipa: 'ˈnoʊ hi ˈdʌzənt', ex: "Does he drive? — No, he doesn't.", exEs: '¿Él maneja? —No.', notes: 'Pronombre, no nombre.' },
      { en: 'cook', es: 'cocinar', sounds: 'kuk (u corta)', ipa: 'kʊk', ex: 'Do you cook every day?', exEs: '¿Cocinas todos los días?', notes: '/ʊ/ corta, como en book. Ojo: cooker es "cocina (el aparato)"; "cocinero" es cook.' },
      { en: 'take the bus', es: 'tomar el bus, ir en bus', sounds: 'téik de BÁS', ipa: 'teɪk ðə ˈbʌs', ex: 'I take the bus to work.', exEs: 'Voy en bus al trabajo.', notes: 'Se usa take con transportes: take a taxi, take the subway.' },
      { en: 'pet', es: 'mascota', sounds: 'pet', ipa: 'pɛt', ex: 'Do you have any pets?', exEs: '¿Tienes mascotas?', notes: 'Pregunta típica de conversación.' },
      { en: 'Of course.', es: 'Claro, por supuesto.', sounds: 'ov KÓRS', ipa: 'əv ˈkɔrs', ex: 'Do you need help? — Of course!', exEs: '¿Necesitas ayuda? —¡Claro!', notes: 'Cuidado: en algunos contextos "Of course" puede sonar a "obviamente, qué pregunta". Sure es más neutro.' },
      { en: 'Sure.', es: 'Claro, seguro.', sounds: 'shur', ipa: 'ʃʊr', ex: 'Do you want some water? — Sure, thanks.', exEs: '¿Quieres agua? —Claro, gracias.', notes: 'Muy frecuente en inglés americano.' },
      { en: 'Not really.', es: 'No mucho, la verdad.', sounds: 'not RÍli', ipa: 'nɑt ˈrɪli', ex: 'Do you like soccer? — Not really.', exEs: '¿Te gusta el fútbol? —No mucho.', notes: 'Una forma suave y educada de decir que no.' }
    ] },
    { type: 'pron', title: '4. El acento en las respuestas cortas', html: `<p>En la respuesta corta, el auxiliar final lleva el acento fuerte. Escucha y repite con energía.</p>`,
      items: [{ en: 'Yes, I do.', ipa: 'ˈjɛs aɪ ˈdu' }, { en: "No, I don't.", ipa: 'ˈnoʊ aɪ ˈdoʊnt' }, { en: 'Yes, she does.', ipa: 'ˈjɛs ʃi ˈdʌz' }, { en: "No, they don't.", ipa: 'ˈnoʊ ðeɪ ˈdoʊnt' }] },
    { type: 'secrets', items: [
      { t: 'Un "eco" del auxiliar', d: 'Imagina que la respuesta corta es un eco: la pregunta dice Does…? y tú respondes …does. Are you…? → …I am. Funciona con todos los tiempos que aprenderás.' },
      { t: 'Suavizar un "no"', d: 'Para no sonar cortante, añade un dato: No, I don\'t, but my sister does. O usa Not really. Es una de las claves de la cortesía en inglés.' },
      { t: 'Ni "Yes, I like"', d: '"Do you like it? — Yes, I like" es un error clásico: like necesita objeto. Di Yes, I do o Yes, I like it.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: alquilando un cuarto', lines: [
      { who: 'Landlady', en: 'Do you smoke?', es: '¿Fumas?' },
      { who: 'You', en: "No, I don't.", es: 'No.' },
      { who: 'Landlady', en: 'Do you have any pets?', es: '¿Tienes mascotas?' },
      { who: 'You', en: 'Yes, I do. I have a small cat. Is that a problem?', es: 'Sí, tengo una gata pequeña. ¿Es un problema?' },
      { who: 'Landlady', en: "No, it isn't. Does your cat go outside?", es: 'No. ¿Tu gata sale a la calle?' },
      { who: 'You', en: "No, she doesn't. She's an indoor cat.", es: 'No, es una gata de interior.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Do you like pizza? — Yes, ___.', options: ['I like', 'I do', 'I am'], answer: 1, explain: 'Respuesta corta con do.' },
    { type: 'mc', q: 'Does your father cook? — No, ___.', options: ["he doesn't", "he don't", "she doesn't"], answer: 0, explain: "your father = he → he doesn't." },
    { type: 'mc', q: 'Are you hungry? — Yes, ___.', options: ['I do', 'I am', "I'm"], answer: 1, explain: 'TO BE → Yes, I am (sin contraer).' },
    { type: 'mc', q: 'Do they live here? — No, ___.', options: ["they doesn't", "they don't", "they aren't"], answer: 1, explain: "they → don't." },
    { type: 'fill', q: 'Does it rain a lot in Lima? — No, it ___.', answers: ["doesn't", 'does not'], explain: "it doesn't." },
    { type: 'fill', q: 'Do you and Ana work together? — Yes, we ___.', answers: ['do'], explain: 'you and Ana → we → do.' },
    { type: 'match', pairs: [['Do you cook?', 'Yes, I do.'], ['Does she drive?', "No, she doesn't."], ['Is he tired?', 'Yes, he is.'], ['Do they smoke?', "No, they don't."]], explain: 'Cada respuesta usa el auxiliar de la pregunta.' },
    { type: 'fix', q: 'Corrige: "Do you speak English? — Yes, I\'m."', answers: ['Yes, I do', 'Yes, I do.'], explain: 'La pregunta usa do: Yes, I do.' },
    { type: 'speak', say: "Do you have any pets? Yes, I do. Do you smoke? No, I don't.", es: '¿Tienes mascotas? Sí. ¿Fumas? No.' }
  ],
  test: [
    { type: 'mc', q: 'Does Maria speak English? — Yes, ___.', options: ['Maria does', 'she does', 'she speaks'], answer: 1, explain: 'Pronombre + does.' },
    { type: 'mc', q: 'Do your parents live in Lima? — No, ___.', options: ["they don't", "they doesn't", "they aren't"], answer: 0, explain: "they don't." },
    { type: 'mc', q: 'Do you like coffee? — ¿Cuál es la respuesta incorrecta?', options: ['Yes, I do.', 'Yes, I like.', 'Yes, I like it.'], answer: 1, explain: 'like necesita objeto: Yes, I like it, o la respuesta corta Yes, I do.' },
    { type: 'mc', q: 'Is your sister a doctor? — No, ___.', options: ["she doesn't", "she isn't", "she don't"], answer: 1, explain: "Pregunta con is → she isn't." },
    { type: 'mc', q: 'La forma más amable de responder "no" a "Do you like soccer?" es…', options: ['No.', 'Not really. I prefer tennis.', 'No, I not.'], answer: 1, explain: 'Suavizar y dar un dato extra.' },
    { type: 'fill', q: 'Do you have a car? — No, I ___. I take the bus.', answers: ["don't", 'do not'], explain: "No, I don't." },
    { type: 'fill', q: 'Does your cat go outside? — Yes, it ___.', answers: ['does'], explain: 'Yes, it does.' },
    { type: 'fill', q: 'Are you from Peru? — Yes, I ___.', answers: ['am'], explain: 'TO BE: Yes, I am.' },
    { type: 'fix', q: 'Corrige: "Does he drive? — No, he don\'t."', answers: ["No, he doesn't", "No, he doesn't.", 'No, he does not'], explain: "he → doesn't." },
    { type: 'translate', dir: 'es-en', q: '¿Cocinas? —Sí.', answers: ['Do you cook? Yes, I do', 'Do you cook? Yes, I do.', 'Do you cook? - Yes, I do.'], explain: 'Do you cook? — Yes, I do.' }
  ],
  summary: {
    rules: ["Yes, + pronombre + do/does. No, + pronombre + don't/doesn't.", 'Usa el auxiliar de la pregunta (TO BE → am/is/are).', 'La afirmativa corta no se contrae.', 'Añade un dato extra para sonar natural.'],
    avoid: ['"Yes, I like."', '"Yes, I\'m."', 'Repetir el nombre en lugar del pronombre.'],
    remember: 'La respuesta corta es el eco del auxiliar.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Short answers', url: 'https://dictionary.cambridge.org/grammar/british-grammar/short-answers' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
