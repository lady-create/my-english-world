export default {
  id: 'A1-094',
  objective: 'Hablar con fluidez básica sobre los temas del nivel A1 (presentarte, tu rutina, tu familia, tu ciudad, tus gustos y planes) y preparar respuestas de 30–60 segundos.',
  learn: [
    'La estructura de una respuesta oral: respuesta directa + 2 detalles + un ejemplo o una razón.',
    'Frases para ganar tiempo: Well… / Let me think… / That\'s a good question.',
    'Frases para reparar: Sorry, I mean… / How do you say…? / What I mean is…',
    'Autoevaluarte con una rúbrica: fluidez, gramática, vocabulario, pronunciación.'
  ],
  realLife: 'Para el examen oral, entrevistas, la primera clase de un curso o una conversación con alguien que acabas de conocer.',
  prereq: ['A1-085 Small Talk', 'A1-089 Sentence Stress and Rhythm', 'A1-069 Speaking: Asking for Help'],
  sections: [
    { type: 'text', title: '1. La fórmula 1 + 2 + 1', html: `
<p>Una buena respuesta oral A1 tiene <b>1</b> respuesta directa + <b>2</b> detalles + <b>1</b> razón o ejemplo.</p>
<div class="card inner"><p><b>Q:</b> What do you do in your free time?<br>
<b>A:</b> I usually go to the gym. <i>(1)</i> I go three times a week, after work. I also like reading. <i>(2)</i> I love it because it helps me relax. <i>(1)</i></p></div>
<p>Así evitas respuestas de una palabra y no te pierdes en frases demasiado largas.</p>` },
    { type: 'text', title: '2. Preguntas típicas del examen oral A1', html: `
<table class="t"><tr><th>Tema</th><th>Preguntas</th></tr>
<tr><td>Tú</td><td>Can you tell me about yourself? · Where are you from? · What do you do?</td></tr>
<tr><td>Rutina</td><td>What do you usually do on weekdays? · What time do you get up?</td></tr>
<tr><td>Familia</td><td>Tell me about your family. · Do you have any brothers or sisters?</td></tr>
<tr><td>Lugar</td><td>What's your city like? · What's your favorite place there?</td></tr>
<tr><td>Gustos</td><td>What kind of food / music do you like? · What do you like doing on weekends?</td></tr>
<tr><td>Habilidades</td><td>What can you do well? · Can you cook / swim / drive?</td></tr>
<tr><td>Ahora</td><td>What are you doing these days? · Why are you learning English?</td></tr></table>` },
    { type: 'text', title: '3. Ganar tiempo y reparar errores', html: `
<table class="t"><tr><th>Ganar tiempo</th><th>Reparar</th></tr>
<tr><td>Well… · Let me think… · Hmm, that's a good question. · Let me see…</td><td>Sorry, I mean… · What I mean is… · How do you say "…" in English? · Sorry, can you repeat the question?</td></tr></table>
<p>Corregirte a ti mismo <b>no es un error</b>: en un examen demuestra control. Lo que baja la nota es quedarse en silencio.</p>` },
    { type: 'vocab', title: '4. Frases útiles para hablar', items: [
      { en: 'Well…', es: 'Bueno…', sounds: 'UÉL', ipa: 'wɛl', ex: 'Well, I live in Lima, but I\'m from Piura.', exEs: 'Bueno, vivo en Lima, pero soy de Piura.', notes: 'Para empezar.' },
      { en: 'Let me think…', es: 'Déjame pensar…', sounds: 'let mi ZÍNK', ipa: 'ˈlɛt mi ˈθɪŋk', ex: 'My favorite food? Let me think… ceviche!', exEs: '¿Mi comida favorita? Déjame pensar… ¡ceviche!', notes: 'Gana tiempo.' },
      { en: "That's a good question.", es: 'Buena pregunta.', sounds: 'dats a gud KUÉS-chon', ipa: 'ˈðæts ə ˈɡʊd ˈkwɛstʃən', ex: "Hmm, that's a good question.", exEs: 'Mmm, buena pregunta.', notes: '' },
      { en: 'I mean…', es: 'Quiero decir…', sounds: 'ai MÍN', ipa: 'aɪ ˈmin', ex: 'I go on Tuesdays… sorry, I mean Thursdays.', exEs: 'Voy los martes… perdón, quiero decir los jueves.', notes: 'Autocorrección.' },
      { en: 'for example', es: 'por ejemplo', sounds: 'for ig-ZÆM-pol', ipa: 'fər ɪɡˈzæmpəl', ex: 'I like outdoor sports, for example, hiking.', exEs: 'Me gustan los deportes al aire libre, por ejemplo, el senderismo.', notes: '' },
      { en: 'I usually…', es: 'Normalmente…', sounds: 'ai YÚ-yua-li', ipa: 'aɪ ˈjuʒuəli', ex: 'I usually get up at six.', exEs: 'Normalmente me levanto a las seis.', notes: 's = /ʒ/.' },
      { en: 'I really like…', es: 'Me gusta mucho…', sounds: 'ai RÍ-li LÁIK', ipa: 'aɪ ˈrɪli ˈlaɪk', ex: 'I really like Italian food.', exEs: 'Me gusta mucho la comida italiana.', notes: '' },
      { en: "I'm not very good at…", es: 'No soy muy bueno en…', sounds: 'aim nat VÉ-ri GÚ-rat', ipa: 'aɪm ˈnɑt ˈvɛri ˈɡʊd ət', ex: "I'm not very good at math.", exEs: 'No soy muy bueno en matemáticas.', notes: '+ -ing / sustantivo.' },
      { en: 'these days', es: 'estos días, últimamente', sounds: 'DÍZ DÉIZ', ipa: 'ˈðiz ˈdeɪz', ex: "These days I'm working a lot.", exEs: 'Estos días estoy trabajando mucho.', notes: 'Con presente continuo.' },
      { en: 'because', es: 'porque', sounds: 'bi-KÓZ', ipa: 'bɪˈkɔz', ex: "I'm learning English because I want a better job.", exEs: 'Aprendo inglés porque quiero un mejor trabajo.', notes: 'Da razones.' },
      { en: 'Can you tell me about…?', es: '¿Me puedes hablar de…?', sounds: 'kn yu TÉL mi a-BÁUT', ipa: 'kən ju ˈtɛl mi əˈbaʊt', ex: 'Can you tell me about your family?', exEs: '¿Me puedes hablar de tu familia?', notes: 'Pregunta típica de examen.' },
      { en: 'yourself', es: 'ti mismo', sounds: 'yur-SÉLF', ipa: 'jərˈsɛlf', ex: 'Tell me about yourself.', exEs: 'Háblame de ti.', notes: '' }
    ] },
    { type: 'pron', title: '5. Respuestas modelo para escuchar y repetir', html: `<p>Escucha, repite y graba tu versión. Compara el ritmo (A1-089): golpes fuertes en las palabras importantes.</p>`,
      items: [{ en: "Well, I'm from Arequipa, but I live in Lima now.", ipa: 'ˈwɛl aɪm frəm ˌærəˈkipə bət aɪ ˈlɪv ɪn ˈlimə ˈnaʊ' }, { en: 'I usually get up at six and go to work by bus.', ipa: 'aɪ ˈjuʒuəli ɡɛt ˈʌp ət ˈsɪks ən ˈɡoʊ tə ˈwɜrk baɪ ˈbʌs' }, { en: "I'm learning English because I want to travel.", ipa: 'aɪm ˈlɜrnɪŋ ˈɪŋɡlɪʃ bɪˈkɔz aɪ ˈwɑnt tə ˈtrævəl' }, { en: "Let me think… That's a good question.", ipa: 'ˈlɛt mi ˈθɪŋk ˈðæts ə ˈɡʊd ˈkwɛstʃən' }] },
    { type: 'secrets', items: [
      { t: 'Grábate', d: 'Usa la grabadora de tu celular. Escucharte es incómodo al principio, pero es la forma más rápida de mejorar.' },
      { t: 'No memorices textos largos', d: 'Memoriza bloques (I usually… / In my free time… / because…) y combínalos. Un texto memorizado suena a robot y te bloquea si te interrumpen.' },
      { t: 'Habla solo', d: 'Describe en voz alta lo que haces mientras cocinas o caminas: "I\'m cutting the onions. Now I\'m…". Practica sin presión.' },
      { t: 'Fluidez > perfección', d: 'En A1 se valora que te comuniques. Un pequeño error que no impide entender importa menos que el silencio.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: examen oral', lines: [
      { who: 'Examiner', en: 'Good morning. Can you tell me about yourself?', es: 'Buenos días. ¿Me puede hablar de usted?' },
      { who: 'You', en: "Sure. My name is Sofía. I'm from Cusco, but I live in Lima now. I'm a nurse at a children's hospital.", es: 'Claro. Me llamo Sofía. Soy de Cusco, pero ahora vivo en Lima. Soy enfermera en un hospital de niños.' },
      { who: 'Examiner', en: 'What do you like doing in your free time?', es: '¿Qué le gusta hacer en su tiempo libre?' },
      { who: 'You', en: "Well… I really like dancing. I go to salsa classes twice a week. It's fun and it helps me relax.", es: 'Bueno… me gusta mucho bailar. Voy a clases de salsa dos veces por semana. Es divertido y me ayuda a relajarme.' },
      { who: 'Examiner', en: 'Why are you learning English?', es: '¿Por qué está aprendiendo inglés?' },
      { who: 'You', en: "Because I want to work in Canada. These days I'm studying every night. Sorry, I mean every evening!", es: 'Porque quiero trabajar en Canadá. Estos días estudio todas las noches. ¡Perdón, quiero decir todas las tardes!' },
      { who: 'Examiner', en: 'Very good. Thank you.', es: 'Muy bien. Gracias.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'La mejor respuesta a "Do you like your job?":', options: ['Yes.', "Yes, I do. My colleagues are friendly and I help people every day. That's why I love it.", 'Job yes.'], answer: 1, explain: 'Respuesta + detalles + razón.' },
    { type: 'mc', q: 'Para ganar tiempo dices…', options: ['Let me think…', 'Stop.', 'No.'], answer: 0, explain: 'Let me think.' },
    { type: 'mc', q: 'Te equivocaste de día. Dices…', options: ['Sorry, I mean Thursday.', 'Error!', 'Forget it.'], answer: 0, explain: 'I mean = autocorrección.' },
    { type: 'fill', q: 'Can you tell me about ___? (ti mismo)', answers: ['yourself'], explain: 'yourself.' },
    { type: 'fill', q: "I'm learning English ___ I want to travel.", answers: ['because'], explain: 'because.' },
    { type: 'match', pairs: [['Well…', 'Bueno…'], ['I mean…', 'Quiero decir…'], ['for example', 'por ejemplo'], ['these days', 'estos días']], explain: 'Frases para hablar.' },
    { type: 'speak', say: "Well, I'm from Arequipa, but I live in Lima now.", es: 'Bueno, soy de Arequipa, pero ahora vivo en Lima.' },
    { type: 'speak', say: 'I usually get up at six and go to work by bus.', es: 'Normalmente me levanto a las seis y voy al trabajo en bus.' },
    { type: 'speak', say: "I'm learning English because I want to travel.", es: 'Aprendo inglés porque quiero viajar.' },
    { type: 'write', q: 'Prepara (por escrito, luego dilo en voz alta y grábate) tu respuesta de 30–60 segundos a: "Can you tell me about yourself?"', model: "Sure! My name is Andrés and I'm 31. I'm from Chiclayo, but I live in Lima. I'm a sales manager. I usually work from nine to six. In my free time, I play soccer and I watch series. I'm learning English because I want to get a better job. These days I'm studying every morning.", checklist: ['Fórmula 1 + 2 + 1 (respuesta, detalles, razón)', 'Al menos un adverbio de frecuencia', 'because + razón', 'Te grabaste y escuchaste tu ritmo', 'Hablaste sin leer (al menos la segunda vez)'] }
  ],
  test: [
    { type: 'mc', q: 'Fórmula recomendada para una respuesta oral A1:', options: ['1 palabra', '1 respuesta + 2 detalles + 1 razón', 'Un texto memorizado de 5 minutos'], answer: 1, explain: '1 + 2 + 1.' },
    { type: 'mc', q: '¿Qué baja más la nota en un examen oral A1?', options: ['autocorregirte', 'quedarte en silencio', 'decir "Let me think"'], answer: 1, explain: 'El silencio.' },
    { type: 'mc', q: '"What do you do?" pide…', options: ['tu trabajo', 'tus planes de hoy', 'tu comida favorita'], answer: 0, explain: 'Ocupación.' },
    { type: 'mc', q: 'No entendiste la pregunta del examinador:', options: ['Sorry, can you repeat the question?', 'What?!', '(silencio)'], answer: 0, explain: 'Pide que repita.' },
    { type: 'listen', say: "Hmm, that's a good question.", options: ["Hmm, that's a good question.", "Hmm, that's a good restaurant.", "Hmm, that's a good suggestion."], answer: 0, explain: 'Ganar tiempo.' },
    { type: 'fill', q: "I'm not very good ___ singing.", answers: ['at'], explain: 'good at.' },
    { type: 'fill', q: 'I like outdoor sports, for ___, hiking.', answers: ['example'], explain: 'for example.' },
    { type: 'translate', dir: 'es-en', q: 'Normalmente me levanto a las seis.', answers: ['I usually get up at six', 'I usually get up at 6', 'I normally get up at six', 'Usually I get up at six'], explain: 'usually antes del verbo.' },
    { type: 'translate', dir: 'es-en', q: 'Háblame de tu familia.', answers: ['Tell me about your family', 'Can you tell me about your family?', 'Tell me about your family.'], explain: 'Tell me about…' },
    { type: 'translate', dir: 'en-es', q: "These days I'm working a lot.", answers: ['Estos días estoy trabajando mucho', 'Estos días trabajo mucho', 'Últimamente estoy trabajando mucho', 'Últimamente trabajo mucho'], explain: 'these days.' }
  ],
  summary: {
    rules: ['1 + 2 + 1: respuesta, dos detalles, razón o ejemplo.', 'Ganar tiempo: Well… / Let me think… / Good question.', 'Reparar: Sorry, I mean… / Can you repeat the question?', 'Graba, escucha y vuelve a intentar.'],
    avoid: ['Respuestas de una palabra.', 'Textos memorizados largos.', 'El silencio.'],
    remember: 'Comunicar es más importante que ser perfecto.'
  },
  sources: [
    { name: 'Cambridge English — A2 Key: Speaking (formato de examen)', url: 'https://www.cambridgeenglish.org/exams-and-tests/key/' },
    { name: 'Consejo de Europa — Marco Común Europeo de Referencia (descriptores A1: expresión oral)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' }
  ],
  verification: 'Tipos de preguntas basados en los descriptores A1 del MCER y formatos de examen oral habituales. La parte de expresión oral es autoevaluada: la app no califica la voz. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
