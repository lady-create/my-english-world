export default {
  id: 'A2-094',
  objective: 'Hablar con más fluidez en situaciones A2: responder preguntas personales con detalles, contar una experiencia, describir una imagen y decidir algo con otra persona, usando rellenos y preguntas de seguimiento.',
  learn: [
    'Respuestas extendidas: respuesta + detalle + razón (I live in Lima. It\'s big and noisy, but I love the food).',
    'Ganar tiempo: Well… / Let me think… / That\'s a good question.',
    'Mantener la conversación: And you? / What about you? / Really? Why?',
    'Decidir juntos: What about…? / Let\'s… / I prefer… because… / OK, let\'s choose…'
  ],
  realLife: 'Para conversaciones reales con extranjeros, entrevistas sencillas, clases en inglés y la parte oral de exámenes A2, donde te evalúan por comunicarte, no por ser perfecta.',
  prereq: ['A1-094 Speaking A1', 'A2-086 Asking for and Giving Opinions', 'A2-014 Telling a Story'],
  sections: [
    { type: 'text', title: '1. La fórmula de la respuesta extendida', html: `
<p>Una respuesta de una palabra corta la conversación. Usa la fórmula <b>R + D + R</b>: <b>Respuesta + Detalle + Razón</b>.</p>
<table class="t"><tr><th>Pregunta</th><th>Respuesta corta ❌</th><th>Respuesta A2 ✓</th></tr>
<tr><td>Do you like your job?</td><td>Yes.</td><td>Yes, I do. I work in a bank, and my colleagues are great. But it's a bit stressful sometimes.</td></tr>
<tr><td>What did you do last weekend?</td><td>Nothing.</td><td>Not much! I stayed home on Saturday because it was raining, and on Sunday I visited my parents.</td></tr>
<tr><td>What are your plans for the summer?</td><td>Travel.</td><td>I'm going to travel to Cusco with my sister. We want to see Machu Picchu.</td></tr></table>` },
    { type: 'grammar', title: '2. Herramientas para la conversación', html: `
<table class="t"><tr><th>Función</th><th>Frases</th></tr>
<tr><td>Ganar tiempo</td><td>Well… / Let me think… / Hmm, that's a good question. / I'm not sure, but…</td></tr>
<tr><td>Seguir la charla</td><td>And you? / What about you? / Really? Why? / That sounds great!</td></tr>
<tr><td>Pedir ayuda</td><td>Sorry, could you repeat the question? / What does "…" mean? / How do you say "…" in English?</td></tr>
<tr><td>Corregirte</td><td>Sorry, I mean… / Sorry, I wanted to say…</td></tr>
<tr><td>Describir una imagen</td><td>In this picture, there's / there are… / On the left / right… / A woman is…ing / It looks like…</td></tr>
<tr><td>Decidir juntos</td><td>What about…? / How about…? / Let's… / I prefer… because… / OK, so we agree on…</td></tr></table>
<div class="card inner"><p>💡 Si no sabes una palabra, <b>descríbela</b>: <i>"It's a thing you use to open bottles"</i> (corkscrew). ¡Eso también es hablar inglés!</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Let me think…', es: 'Déjame pensar…', sounds: 'let mi ZÍNK', ipa: 'ˈlɛt mi ˈθɪŋk', ex: 'Let me think… I think I prefer the beach.', exEs: 'Déjame pensar… Creo que prefiero la playa.', notes: '' },
      { en: "That's a good question.", es: 'Buena pregunta.', sounds: 'dæts a gud KUÉS-chon', ipa: 'ˈðæts ə ˈɡʊd ˈkwɛstʃən', ex: "Hmm, that's a good question.", exEs: 'Mmm, buena pregunta.', notes: 'Gana tiempo.' },
      { en: 'What about you?', es: '¿Y tú?', sounds: 'uát a-BÁUT yu', ipa: 'ˈwʌt əˈbaʊt ju', ex: 'I love salsa. What about you?', exEs: 'Me encanta la salsa. ¿Y a ti?', notes: '' },
      { en: 'That sounds great!', es: '¡Suena genial!', sounds: 'dæt SÁUNDZ GRÉIT', ipa: 'ˈðæt ˈsaʊndz ˈɡreɪt', ex: "You're going to Japan? That sounds great!", exEs: '¿Vas a Japón? ¡Suena genial!', notes: '' },
      { en: 'How do you say … in English?', es: '¿Cómo se dice … en inglés?', sounds: 'jau du yu SÉI … in ÍN-glish', ipa: 'ˈhaʊ də ju ˈseɪ … ɪn ˈɪŋɡlɪʃ', ex: 'How do you say "sacacorchos" in English?', exEs: '¿Cómo se dice "sacacorchos" en inglés?', notes: '' },
      { en: 'It looks like…', es: 'Parece…', sounds: 'it LÚKS laik', ipa: 'ɪt ˈlʊks ˌlaɪk', ex: 'It looks like a park.', exEs: 'Parece un parque.', notes: '+ sustantivo.' },
      { en: 'in the background', es: 'al fondo', sounds: 'in de BÆK-graund', ipa: 'ɪn ðə ˈbækˌɡraʊnd', ex: 'In the background, there are mountains.', exEs: 'Al fondo hay montañas.', notes: '' },
      { en: 'on the left / right', es: 'a la izquierda / derecha', sounds: 'on de LÉFT / RÁIT', ipa: 'ɑn ðə ˈlɛft / ˈraɪt', ex: "On the left, a man is reading.", exEs: 'A la izquierda, un hombre está leyendo.', notes: '' },
      { en: 'How about…?', es: '¿Qué tal…?', sounds: 'JÁU a-báut', ipa: 'ˈhaʊ əˌbaʊt', ex: 'How about the museum?', exEs: '¿Qué tal el museo?', notes: '+ sustantivo / -ing.' },
      { en: 'we agree on', es: 'estamos de acuerdo en', sounds: 'ui a-GRÍI on', ipa: 'wi əˈɡri ɑn', ex: 'OK, so we agree on the cinema.', exEs: 'Bien, entonces quedamos en el cine.', notes: '' },
      { en: 'I mean…', es: 'quiero decir…', sounds: 'ai MÍIN', ipa: 'aɪ ˈmin', ex: 'I went on Monday, I mean, Tuesday.', exEs: 'Fui el lunes, quiero decir, el martes.', notes: 'Autocorrección.' },
      { en: 'Not much!', es: '¡No mucho!', sounds: 'nat MÁCH', ipa: 'ˈnɑt ˈmʌtʃ', ex: 'What did you do? — Not much! I rested.', exEs: '¿Qué hiciste? — ¡No mucho! Descansé.', notes: '' }
    ] },
    { type: 'pron', title: '4. Fluidez: frases en bloque', html: `<p>Aprende estas frases como bloques que salen "de un tirón", sin pensar palabra por palabra. Repite cada una tres veces, cada vez más rápido.</p>`,
      items: [{ en: "That's a good question.", ipa: 'ˈðæts ə ˈɡʊd ˈkwɛstʃən' }, { en: 'What about you?', ipa: 'ˈwʌt əˈbaʊt ju' }, { en: 'Sorry, could you repeat the question?', ipa: 'ˈsɑri kʊd ju rɪˈpit ðə ˈkwɛstʃən' }, { en: 'In this picture, there are two people.', ipa: 'ɪn ˈðɪs ˈpɪktʃər ðɛr ər ˈtu ˈpipl' }] },
    { type: 'secrets', items: [
      { t: 'Comunicar > perfección', d: 'En los exámenes orales A2 se valora que te hagas entender, que respondas con detalles y que interactúes. Un pequeño error no importa tanto como quedarte en silencio.' },
      { t: 'Ensayo en voz alta', d: 'Grábate con el celular respondiendo 5 preguntas personales. Escúchate: ¿usaste R + D + R? ¿Hubo silencios largos? Repite al día siguiente.' },
      { t: 'Preguntas de vuelta', d: 'En una conversación real, devolver la pregunta ("And you?") hace que la otra persona hable y te da tiempo para pensar.' },
      { t: 'Describe lo que no sabes', d: 'Si te falta una palabra, usa "It\'s a thing / a place / a person that…". Es una habilidad que usan incluso los hablantes avanzados.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: decidir un regalo', lines: [
      { who: 'Partner', en: "It's Ana's birthday. What should we buy her?", es: 'Es el cumpleaños de Ana. ¿Qué le compramos?' },
      { who: 'You', en: "Hmm, let me think… How about a book? She loves reading.", es: 'Mmm, déjame pensar… ¿Qué tal un libro? Le encanta leer.' },
      { who: 'Partner', en: "Maybe, but she has a lot of books. What about concert tickets?", es: 'Quizás, pero tiene muchos libros. ¿Y entradas para un concierto?' },
      { who: 'You', en: "That sounds great, but they're a bit expensive. I prefer something cheaper.", es: 'Suena genial, pero son un poco caras. Prefiero algo más barato.' },
      { who: 'Partner', en: "OK. Let's take her to dinner, then. She'd love that.", es: 'Bueno. Entonces llevémosla a cenar. Le encantaría.' },
      { who: 'You', en: 'Perfect! So we agree on dinner.', es: '¡Perfecto! Entonces quedamos en la cena.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'La mejor respuesta a "Do you like your city?":', options: ['Yes.', "Yes, I do. It's very lively, and the food is amazing.", 'Yes, I like.'], answer: 1, explain: 'R + D + R.' },
    { type: 'mc', q: 'Para ganar tiempo dices:', options: ["Let me think…", "Next question.", "I don't know."], answer: 0, explain: 'Let me think…' },
    { type: 'mc', q: 'No sabes la palabra "sacacorchos". Lo mejor es…', options: ['quedarte callada', 'describirla: "a thing you use to open bottles"', 'decirla en español'], answer: 1, explain: 'Describe.' },
    { type: 'fill', q: 'I love salsa. What ___ you?', answers: ['about'], explain: 'What about you?' },
    { type: 'fill', q: 'In the ___ , there are mountains. (al fondo)', answers: ['background'], explain: 'in the background.' },
    { type: 'fill', q: 'How do you ___ "paraguas" in English?', answers: ['say'], explain: 'How do you say…?' },
    { type: 'match', pairs: [['That sounds great!', '¡Suena genial!'], ['It looks like…', 'Parece…'], ['I mean…', 'quiero decir…'], ['Not much!', '¡No mucho!']], explain: 'Expresiones.' },
    { type: 'speak', say: "I live in Lima. It's big and a bit noisy, but I love the food. What about you?", es: 'Practica R + D + R y devuelve la pregunta.' },
    { type: 'speak', say: "In this picture, there are two women. On the left, a woman is reading. In the background, there's a park.", es: 'Describe una imagen con there is/are y presente continuo.' },
    { type: 'speak', say: "Last weekend I visited my parents. We had lunch together and then we watched a movie. It was really relaxing.", es: 'Cuenta tu fin de semana en pasado, con 3 o 4 oraciones.' }
  ],
  test: [
    { type: 'mc', q: '"What did you do last weekend?" — Mejor respuesta:', options: ['Nothing.', "Not much! I stayed home because it was raining.", 'I stay home.'], answer: 1, explain: 'Detalle + razón, en pasado.' },
    { type: 'mc', q: 'Para proponer algo al decidir juntos:', options: ['How about the museum?', 'I am the museum.', 'Museum, no.'], answer: 0, explain: 'How about…?' },
    { type: 'mc', q: 'No entendiste la pregunta del examinador:', options: ['Sorry, could you repeat the question?', 'What?', 'Again.'], answer: 0, explain: 'Pide repetir con cortesía.' },
    { type: 'mc', q: 'Para describir una foto: "Una mujer está leyendo":', options: ['A woman reads.', 'A woman is reading.', 'A woman reading is.'], answer: 1, explain: 'Presente continuo.' },
    { type: 'listen', say: "Hmm, that's a good question.", options: ["Hmm, that's a good question.", "Hmm, that's a good suggestion.", "Hmm, that's a good restaurant."], answer: 0, explain: 'Gana tiempo.' },
    { type: 'fill', q: 'OK, so we ___ on dinner. (estamos de acuerdo)', answers: ['agree'], explain: 'agree on.' },
    { type: 'fill', q: 'It ___ like a park. (parece)', answers: ['looks'], explain: 'look like.' },
    { type: 'fix', q: 'Corrige: "Yes, I like."', answers: ['Yes, I like it.', 'Yes, I do.', 'Yes, I like it'], explain: 'like necesita objeto o usa do.' },
    { type: 'translate', dir: 'es-en', q: '¿Cómo se dice "paraguas" en inglés?', answers: ['How do you say "paraguas" in English?', 'How do you say paraguas in English?', 'How do you say paraguas in English'], explain: 'How do you say…?' },
    { type: 'order', words: ['On', 'a', 'left,', 'man', 'the', 'is', 'reading'], answer: 'On the left, a man is reading', explain: 'Describir una imagen.' }
  ],
  summary: {
    rules: ['R + D + R: respuesta + detalle + razón.', 'Gana tiempo: Well… / Let me think… / That\'s a good question.', 'Mantén la charla: And you? / What about you? / Really? Why?', 'Decide: How about…? / Let\'s… / I prefer… because… / We agree on…'],
    avoid: ['Respuestas de una palabra.', 'Silencios largos: usa rellenos.', '"Yes, I like" sin objeto.'],
    remember: 'Comunicar es más importante que ser perfecta.'
  },
  sources: [
    { name: 'Cambridge English — A2 Key exam format', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/' },
    { name: 'Council of Europe — CEFR descriptors (spoken interaction)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors' }
  ],
  verification: 'Tareas orales alineadas con descriptores A2 del MCER; la parte oral del A2 Key incluye preguntas personales y una conversación en pareja a partir de imágenes (ver fuente). La descripción de imágenes se practica como habilidad general. Diálogos originales.'
};
