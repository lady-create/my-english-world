export default {
  id: 'A2-093',
  objective: 'Escribir los textos típicos del nivel A2 (un correo informal, un correo semiformal para pedir información y un relato breve en pasado) con estructura, conectores y registro adecuados.',
  learn: [
    'Correo informal: Hi / Hey + nombre → noticias → pregunta o invitación → Love / See you soon / Take care.',
    'Correo semiformal: Dear Mr./Ms. … / Dear Sir or Madam → motivo → preguntas → Best regards.',
    'Relato: cuándo y dónde → qué pasó (First, Then, When, Suddenly) → cómo terminó (In the end) → cómo te sentiste.',
    'Revisión final: tiempos verbales, conectores variados, puntuación y longitud pedida (60–100 palabras).'
  ],
  realLife: 'Para escribir a amigos y colegas extranjeros, pedir información a una escuela, hotel o empresa, publicar en redes y aprobar la parte escrita de exámenes A2 (como A2 Key).',
  prereq: ['A2-079 Writing Linked Paragraphs', 'A2-019 Writing: A Short Story', 'A1-093 Writing A1'],
  sections: [
    { type: 'text', title: '1. Modelo 1: correo informal', html: `
<div class="card inner"><p>Hi Sam,</p>
<p>Thanks for your message! Sorry I didn't answer before, but I was really busy with my new job.</p>
<p>Guess what? I'm going to visit London in July! I've never been there, so I'm very excited. Are you free on the weekend of the 12th? I'd love to see you. Maybe we could go to a museum or have lunch together.</p>
<p>Let me know!</p>
<p>Love,<br>Valeria</p></div>
<p><small>Partes: saludo · agradecimiento/disculpa · noticia · pregunta/propuesta · cierre. 75 palabras.</small></p>` },
    { type: 'text', title: '2. Modelo 2: correo semiformal (pedir información)', html: `
<div class="card inner"><p>Dear Sir or Madam,</p>
<p>I am writing to ask for information about your evening English courses. I saw your advertisement on your website.</p>
<p>I would like to know how much the course costs and how many students there are in each class. Could you also tell me if there is a placement test?</p>
<p>I work until 6 p.m., so I can only study after 7.</p>
<p>I look forward to hearing from you.</p>
<p>Best regards,<br>Valeria Ríos</p></div>
<p><b>Registro:</b> sin contracciones (<i>I am, I would</i>), preguntas indirectas corteses (<i>I would like to know…, Could you tell me…?</i>), sin emojis.</p>` },
    { type: 'text', title: '3. Modelo 3: relato breve', html: `
<div class="card inner"><p><b>A Day I Will Never Forget</b></p>
<p>Last summer, I went to the beach with my best friend. It was a hot, sunny day, and the sea was calm. First, we swam for an hour. Then, we had lunch at a small restaurant.</p>
<p>While we were walking back, I suddenly realized that I didn't have my phone. I was very worried because all my photos were on it! We went back to the restaurant, and the waiter was holding it. In the end, I got my phone back and we celebrated with ice cream.</p></div>
<p><small>Pasado simple para los hechos, pasado continuo para el fondo (A2-011), conectores de tiempo. 90 palabras.</small></p>` },
    { type: 'grammar', title: '4. Caja de herramientas', html: `
<table class="t"><tr><th></th><th>Informal</th><th>Semiformal</th></tr>
<tr><td>Saludo</td><td>Hi Sam, / Hey Sam,</td><td>Dear Ms. Smith, / Dear Sir or Madam,</td></tr>
<tr><td>Motivo</td><td>Just a quick message to…</td><td>I am writing to ask about / to…</td></tr>
<tr><td>Pedir</td><td>Can you…?</td><td>Could you…? / I would like to know…</td></tr>
<tr><td>Cierre</td><td>Let me know! / See you soon!</td><td>I look forward to hearing from you.</td></tr>
<tr><td>Firma</td><td>Love, / Take care, / Best,</td><td>Best regards, / Kind regards,</td></tr></table>
<p><b>Lista de revisión:</b> ✔ respondí todo lo que pide la tarea ✔ párrafos ✔ al menos 4 conectores distintos ✔ tiempos verbales coherentes ✔ mayúsculas (I, nombres, días, meses) ✔ longitud correcta.</p>` },
    { type: 'vocab', title: '5. Vocabulario de la unidad', items: [
      { en: 'Guess what?', es: '¿Sabes qué?', sounds: 'GUÉS uát', ipa: 'ˈɡɛs ˈwʌt', ex: "Guess what? I got the job!", exEs: '¿Sabes qué? ¡Conseguí el trabajo!', notes: 'Informal.' },
      { en: 'Let me know.', es: 'Avísame.', sounds: 'let mi NÓU', ipa: 'ˈlɛt mi ˈnoʊ', ex: 'Let me know if you can come.', exEs: 'Avísame si puedes venir.', notes: '' },
      { en: 'I am writing to…', es: 'Le escribo para…', sounds: 'ai æm RÁI-ting tu', ipa: 'aɪ æm ˈraɪtɪŋ tə', ex: 'I am writing to ask for information.', exEs: 'Le escribo para pedir información.', notes: 'Semiformal.' },
      { en: 'Dear Sir or Madam', es: 'Estimado/a señor/a', sounds: 'DÍR SÉR or MÆ-dam', ipa: 'ˈdɪr ˈsɜr ər ˈmædəm', ex: 'Dear Sir or Madam, …', exEs: 'Estimado/a señor/a: …', notes: 'Si no sabes el nombre.' },
      { en: 'I look forward to hearing from you.', es: 'Quedo a la espera de su respuesta.', sounds: 'ai luk FÓR-uerd tu JÍ-ring from yu', ipa: 'aɪ ˈlʊk ˈfɔrwərd tə ˈhɪrɪŋ frəm ju', ex: 'I look forward to hearing from you.', exEs: 'Quedo a la espera de su respuesta.', notes: 'to + -ing.' },
      { en: 'Best regards', es: 'Saludos cordiales', sounds: 'BÉST ri-GÁRDZ', ipa: 'ˈbɛst rɪˈɡɑrdz', ex: 'Best regards, Valeria', exEs: 'Saludos cordiales, Valeria', notes: '' },
      { en: 'advertisement', es: 'anuncio', sounds: 'æd-ver-TÁIZ-ment', ipa: 'ˌædvərˈtaɪzmənt', ex: 'I saw your advertisement online.', exEs: 'Vi su anuncio en internet.', notes: 'Abrev.: ad.' },
      { en: 'placement test', es: 'examen de nivel', sounds: 'PLÉIS-ment test', ipa: 'ˈpleɪsmənt ˌtɛst', ex: 'Is there a placement test?', exEs: '¿Hay examen de nivel?', notes: '' },
      { en: 'suddenly', es: 'de repente', sounds: 'SÁ-den-li', ipa: 'ˈsʌdnli', ex: 'Suddenly, the lights went out.', exEs: 'De repente, se fue la luz.', notes: '' },
      { en: 'realize', es: 'darse cuenta', sounds: 'RÍI-a-lais', ipa: 'ˈriəˌlaɪz', ex: "I realized that I didn't have my keys.", exEs: 'Me di cuenta de que no tenía mis llaves.', notes: '¡No es "realizar"!' },
      { en: 'celebrate', es: 'celebrar', sounds: 'SÉ-le-breit', ipa: 'ˈsɛləˌbreɪt', ex: 'We celebrated with ice cream.', exEs: 'Celebramos con helado.', notes: '' },
      { en: 'Take care', es: 'Cuídate', sounds: 'téik KÉR', ipa: 'ˈteɪk ˈkɛr', ex: 'See you soon. Take care!', exEs: 'Nos vemos pronto. ¡Cuídate!', notes: 'Cierre informal.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Responde todo', d: 'En los exámenes, la tarea suele tener 3 puntos (por ejemplo: di dónde, cuándo y por qué). Si olvidas uno, pierdes puntos aunque tu inglés sea perfecto. Márcalos al planificar.' },
      { t: 'Realize ≠ realizar', d: '"Realize" = darse cuenta. "Realizar un proyecto" = to carry out / to do a project.' },
      { t: 'Contracciones y registro', d: 'En correos informales usa contracciones (I\'m, didn\'t). En semiformales, escribe completo (I am, did not): suena más respetuoso.' },
      { t: '5 minutos de revisión', d: 'Guarda siempre unos minutos para releer. La mayoría de errores (una -s, un pasado, una mayúscula) se corrigen en esa revisión.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: pidiendo ayuda con un correo', lines: [
      { who: 'You', en: "Can you check my email? It's for a language school.", es: '¿Puedes revisar mi correo? Es para una escuela de idiomas.' },
      { who: 'Tutor', en: 'Sure. Hmm, you started with "Hey guys!". That\'s too informal.', es: 'Claro. Mmm, empezaste con "Hey guys!". Es demasiado informal.' },
      { who: 'You', en: 'Oh. What should I write?', es: 'Ah. ¿Qué debería escribir?' },
      { who: 'Tutor', en: '"Dear Sir or Madam". And don\'t use contractions. Write "I would like", not "I\'d like".', es: '"Dear Sir or Madam". Y no uses contracciones. Escribe "I would like", no "I\'d like".' },
      { who: 'You', en: 'And at the end?', es: '¿Y al final?' },
      { who: 'Tutor', en: '"I look forward to hearing from you. Best regards," and your full name.', es: '"I look forward to hearing from you. Best regards," y tu nombre completo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Saludo para un correo a una escuela (no sabes el nombre):', options: ['Hey guys!', 'Dear Sir or Madam,', 'Hi friend,'], answer: 1, explain: 'Semiformal.' },
    { type: 'mc', q: 'Cierre informal para una amiga:', options: ['Best regards,', 'Love,', 'Yours faithfully,'], answer: 1, explain: 'Love, / Take care,' },
    { type: 'mc', q: '"I realized that I didn\'t have my phone" significa…', options: ['Realicé mi teléfono.', 'Me di cuenta de que no tenía mi celular.', 'Compré un celular.'], answer: 1, explain: 'realize = darse cuenta.' },
    { type: 'fill', q: 'I am writing ___ ask for information.', answers: ['to'], explain: 'Infinitivo de finalidad.' },
    { type: 'fill', q: 'I look forward to ___ from you. (hear)', answers: ['hearing'], explain: 'look forward to + -ing.' },
    { type: 'fill', q: '___ , the lights went out. (de repente)', answers: ['Suddenly', 'suddenly'], explain: 'Suddenly.' },
    { type: 'match', pairs: [['Let me know.', 'Avísame.'], ['Guess what?', '¿Sabes qué?'], ['placement test', 'examen de nivel'], ['Take care', 'Cuídate']], explain: 'Expresiones.' },
    { type: 'fix', q: 'Corrige (registro semiformal): "I\'d like to know how much the course cost."', answers: ['I would like to know how much the course costs.', 'I would like to know how much the course costs'], explain: 'Sin contracción; costs (presente).' },
    { type: 'write', q: 'Correo informal (60–80 palabras): cuéntale a un amigo extranjero una buena noticia y propónle verse. Incluye: la noticia, cuándo pasó y una propuesta con fecha.', model: "Hi Tom,\n\nHow are you? Guess what? I passed my driving test last Friday! I was really nervous, but everything went well. Now I can drive to the beach on weekends.\n\nAre you free next Saturday? We could drive to Punta Hermosa and have ceviche. I'll pick you up at ten.\n\nLet me know!\n\nTake care,\nAna", checklist: ['Saludo y cierre informales', 'Los 3 puntos de la tarea', 'Pasado simple para la noticia', 'Una propuesta con could / Are you free…?'] },
    { type: 'write', q: 'Relato breve (80–100 palabras): "A day that went wrong". Usa pasado simple y continuo y al menos 4 conectores.', model: "Last Monday was a terrible day. First, my alarm didn't ring, so I woke up late. While I was running to the bus stop, it started to rain. When I arrived at the office, I realized that I didn't have my laptop. I went back home to get it. Then, I had an important meeting, but I was very tired. In the end, my boss was understanding, and in the evening I relaxed with a good movie.", checklist: ['Pasado simple y pasado continuo', 'Conectores: First, While, When, Then, In the end', 'Introducción, desarrollo y final', '80–100 palabras'] }
  ],
  test: [
    { type: 'mc', q: '¿Qué frase NO es adecuada en un correo semiformal?', options: ['I am writing to ask about…', 'Could you tell me…?', "Hey! What's up? 😀"], answer: 2, explain: 'Demasiado informal.' },
    { type: 'mc', q: 'Firma semiformal:', options: ['Best regards,', 'Hugs,', 'See ya!'], answer: 0, explain: 'Best regards.' },
    { type: 'mc', q: 'En un relato, el "fondo" (lo que estaba pasando) va en…', options: ['pasado continuo', 'presente simple', 'futuro'], answer: 0, explain: 'While I was walking…' },
    { type: 'mc', q: '¿Cuál es la versión más cortés?', options: ['Tell me the price.', 'I would like to know the price.', 'Price?'], answer: 1, explain: 'Pregunta indirecta.' },
    { type: 'fill', q: 'Dear Sir ___ Madam,', answers: ['or'], explain: 'Dear Sir or Madam.' },
    { type: 'fill', q: 'Let me ___ ! (avísame)', answers: ['know'], explain: 'Let me know.' },
    { type: 'fill', q: 'I was very worried ___ all my photos were on the phone. (porque)', answers: ['because'], explain: 'because.' },
    { type: 'fix', q: 'Corrige: "i went to lima on monday with my friend."', answers: ['I went to Lima on Monday with my friend.', 'I went to Lima on Monday with my friend'], explain: 'Mayúsculas: I, Lima, Monday.' },
    { type: 'fix', q: 'Corrige: "I look forward to hear from you."', answers: ['I look forward to hearing from you.', 'I look forward to hearing from you'], explain: 'to + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Le escribo para pedir información sobre sus cursos.', answers: ['I am writing to ask for information about your courses', "I'm writing to ask for information about your courses", 'I am writing to ask about your courses', 'I am writing to request information about your courses'], explain: 'I am writing to…' }
  ],
  summary: {
    rules: ['Informal: Hi + noticias + propuesta + Love / Take care.', 'Semiformal: Dear… + I am writing to… + Could you…? + I look forward to hearing from you + Best regards.', 'Relato: cuándo/dónde → hechos en orden → final → sentimiento.', 'Revisa: tarea completa, tiempos, conectores, mayúsculas, longitud.'],
    avoid: ['Mezclar registros ("Hey" + "Best regards").', '"I look forward to hear".', '"realize" por "realizar".'],
    remember: 'Planifica 2 minutos, escribe, revisa 5.'
  },
  sources: [
    { name: 'Cambridge English — A2 Key exam format', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/' },
    { name: 'Oxford Learner\'s Dictionaries — realize', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/realize' }
  ],
  verification: 'Tipos de texto alineados con las tareas de escritura de nivel A2 (correo corto y relato breve); el formato del examen A2 Key está en la fuente citada (allí los textos pedidos son más cortos; aquí se practica con algo más de extensión). Modelos originales; nombres ficticios.'
};
