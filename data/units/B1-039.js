export default {
  id: 'B1-039',
  objective: 'Elegir entre activa y pasiva al escribir correos, informes y textos breves para lograr claridad, cohesión y el tono adecuado.',
  learn: [
    'Empieza la frase con información conocida y termina con la nueva: The museum opened in 1990. It was designed by a local architect.',
    'Activa para textos personales y claros: We visited three museums.',
    'Pasiva para informes, avisos y textos formales: The survey was completed by 120 students.',
    'Revisa tus textos: si hay muchas pasivas seguidas o agentes obvios, cambia algunas a activa.'
  ],
  realLife: 'Para escribir mejor en inglés: un correo formal a una empresa, un informe para el trabajo o una reseña, con frases que fluyan y un tono adecuado.',
  prereq: ['B1-037 When to Use the Passive', 'B1-038 Describing Processes', 'A2-079 Writing Linked Paragraphs'],
  sections: [
    { type: 'grammar', title: '1. Conocido → nuevo', html: `
<div class="card inner"><p>En inglés, la frase suele empezar con lo que el lector ya conoce y terminar con lo nuevo. La pasiva ayuda a mantener ese orden:</p>
<p><i>Last year our town got a new library. <b>The library</b> was designed by <b>a young architect from Huancayo</b>.</i></p>
<p>(<i>The library</i> es conocido; <i>a young architect</i> es nuevo.)</p>
<p>Menos fluido: <i>Last year our town got a new library. A young architect from Huancayo designed it.</i> (correcto, pero el foco salta)</p></div>
<p>Esto se llama <b>cohesión</b>: cada frase se conecta con la anterior.</p>` },
    { type: 'grammar', title: '2. Tipo de texto y tono', html: `
<table class="t"><tr><th>Texto</th><th>Preferencia</th><th>Ejemplo</th></tr>
<tr><td>Correo informal, blog personal</td><td>Activa</td><td><i>We stayed in a lovely hotel. They gave us a free breakfast.</i></td></tr>
<tr><td>Informe, encuesta</td><td>Pasiva</td><td><i>120 students <b>were interviewed</b>. The results <b>are shown</b> below.</i></td></tr>
<tr><td>Correo formal de reclamo</td><td>Mezcla</td><td><i>I ordered a blender on May 3. It <b>was delivered</b> damaged.</i></td></tr>
<tr><td>Aviso, normas</td><td>Pasiva</td><td><i>Visitors <b>are asked</b> to keep their tickets.</i></td></tr></table>
<p>Frases típicas de informe: <i>The aim of this report is to… / It was found that… / It is recommended that…</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'survey', es: 'encuesta', sounds: 'SÉR-vei', ipa: 'ˈsərˌveɪ', ex: 'The survey was completed by 120 students.', exEs: 'La encuesta fue completada por 120 estudiantes.', notes: '' },
      { en: 'interview', es: 'entrevistar', sounds: 'ÍN-ter-viu', ipa: 'ˈɪntərˌvju', ex: 'Fifty people were interviewed.', exEs: 'Se entrevistó a cincuenta personas.', notes: '' },
      { en: 'aim', es: 'objetivo', sounds: 'ÉIM', ipa: 'ˈeɪm', ex: 'The aim of this report is to…', exEs: 'El objetivo de este informe es…', notes: '' },
      { en: 'it was found that', es: 'se encontró que', sounds: 'it uoz FÁUND dæt', ipa: 'ɪt wəz ˈfaʊnd ðæt', ex: 'It was found that most students walk to school.', exEs: 'Se encontró que la mayoría de estudiantes camina al colegio.', notes: '' },
      { en: 'recommend', es: 'recomendar', sounds: 're-ko-MÉND', ipa: 'ˌrɛkəˈmɛnd', ex: 'It is recommended that the hours be extended.', exEs: 'Se recomienda ampliar el horario.', notes: '' },
      { en: 'results', es: 'resultados', sounds: 'ri-SÁLTS', ipa: 'rɪˈzʌlts', ex: 'The results are shown below.', exEs: 'Los resultados se muestran abajo.', notes: '' },
      { en: 'below', es: 'abajo, a continuación', sounds: 'bi-LÓU', ipa: 'bɪˈloʊ', ex: 'See the table below.', exEs: 'Vea la tabla a continuación.', notes: '' },
      { en: 'complaint', es: 'reclamo, queja', sounds: 'kom-PLÉINT', ipa: 'kəmˈpleɪnt', ex: 'I am writing to make a complaint.', exEs: 'Le escribo para presentar un reclamo.', notes: '' },
      { en: 'refund', es: 'reembolso', sounds: 'RÍ-fand', ipa: 'ˈriˌfʌnd', ex: 'I would like a refund.', exEs: 'Quisiera un reembolso.', notes: '' },
      { en: 'cohesion', es: 'cohesión', sounds: 'kou-JÍ-zhon', ipa: 'koʊˈhiʒən', ex: 'Good cohesion makes a text easy to read.', exEs: 'Una buena cohesión hace que un texto sea fácil de leer.', notes: '' },
      { en: 'ask (visitors are asked)', es: 'se ruega, se pide', sounds: 'ÆSKT', ipa: 'ˈæskt', ex: 'Visitors are asked to keep their tickets.', exEs: 'Se ruega a los visitantes conservar sus boletos.', notes: '' },
      { en: 'proofread', es: 'revisar (un texto)', sounds: 'PRÚUF-riid', ipa: 'ˈprufˌrid', ex: 'Always proofread your emails.', exEs: 'Siempre revisa tus correos.', notes: '' }
    ] },
    { type: 'pron', title: '4. Palabras con acento cambiante', html: `<p>Algunas palabras cambian el acento según sean sustantivo o verbo: <i>a <b>RE</b>fund</i> / <i>to re<b>FUND</b></i>; <i>a <b>SUR</b>vey</i> / <i>to sur<b>VEY</b></i>.</p>`,
      items: [{ en: 'I would like a refund.', ipa: 'aɪ wʊd ˈlaɪk ə ˈriˌfʌnd' }, { en: 'The survey was completed by 120 students.', ipa: 'ðə ˈsərˌveɪ wəz kəmˈplit̬əd baɪ wʌn ˈhʌndrəd ˈtwɛnti ˈstudnts' }, { en: 'complaint', ipa: 'kəmˈpleɪnt' }, { en: 'cohesion', ipa: 'koʊˈhiʒən' }] },
    { type: 'secrets', items: [
      { t: 'Regla del 80/20', d: 'En la mayoría de textos, que unas 8 de cada 10 frases sean activas suele leerse bien. Usa la pasiva cuando tenga un motivo.' },
      { t: 'Lee en voz alta', d: 'Si una frase pasiva suena torpe al leerla en voz alta ("A decision was made by us to…"), cámbiala a activa ("We decided to…").' },
      { t: 'Reclamos eficaces', d: 'Activa para lo que hiciste tú (I ordered, I paid) y pasiva para el problema (it was delivered damaged). Suena claro y firme.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: revisar un correo con una colega', lines: [
      { who: 'Coworker', en: 'Can you check my email? "A decision was made by us to change the date."', es: '¿Puedes revisar mi correo? "Una decisión fue tomada por nosotros de cambiar la fecha."' },
      { who: 'You', en: 'It sounds a bit heavy. Why not "We decided to change the date"?', es: 'Suena un poco pesado. ¿Por qué no "Decidimos cambiar la fecha"?' },
      { who: 'Coworker', en: 'Good idea. And this part: "The new date will be announced next week."', es: 'Buena idea. Y esta parte: "La nueva fecha será anunciada la próxima semana."' },
      { who: 'You', en: "That's fine. The passive works there because the date is the focus.", es: 'Esa está bien. La pasiva funciona porque el foco es la fecha.' },
      { who: 'Coworker', en: 'And should I say "Participants are asked to confirm"?', es: '¿Y debería decir "Se pide a los participantes que confirmen"?' },
      { who: 'You', en: "Yes, that's perfect for a formal message.", es: 'Sí, es perfecto para un mensaje formal.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Blog personal: ¿cuál suena mejor?', options: ['We visited three museums.', 'Three museums were visited by us.'], answer: 0, explain: 'Activa.' },
    { type: 'mc', q: 'Informe: ¿cuál suena mejor?', options: ['120 students were interviewed.', 'We asked 120 students some stuff.'], answer: 0, explain: 'Pasiva formal.' },
    { type: 'mc', q: 'Our town got a new library. ___ ', options: ['It was designed by a young architect.', 'A young architect designed a library there.'], answer: 0, explain: 'Conocido → nuevo.' },
    { type: 'fill', q: 'The results are shown ___ . (abajo)', answers: ['below'], explain: 'below.' },
    { type: 'fill', q: 'I am writing to make a ___ . (reclamo)', answers: ['complaint'], explain: 'complaint.' },
    { type: 'fill', q: 'It was ___ that most students walk to school. (se encontró)', answers: ['found'], explain: 'It was found that.' },
    { type: 'match', pairs: [['survey', 'encuesta'], ['aim', 'objetivo'], ['refund', 'reembolso'], ['proofread', 'revisar un texto']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Mejora: "A decision was made by us to change the date."', answers: ['We decided to change the date.', 'We decided to change the date'], explain: 'Activa más clara.' },
    { type: 'translate', dir: 'es-en', q: 'Se ruega a los visitantes conservar sus boletos.', answers: ['Visitors are asked to keep their tickets'], explain: 'Pasiva formal.' },
    { type: 'speak', say: 'I ordered a blender last week, but it was delivered damaged.', es: 'Explica un reclamo combinando activa y pasiva.' },
    { type: 'write', q: 'Escribe un correo formal de reclamo (60–90 palabras) por un producto que llegó dañado. Usa activa para tus acciones y pasiva para el problema.', model: 'Dear Sir or Madam,\nI am writing to make a complaint about an order I placed on your website on May 3. I paid for a blender, but when it was delivered, the box was open and the glass jar was broken. I have attached two photos. I would like the blender to be replaced or a full refund to be given.\nI look forward to hearing from you.\nYours faithfully,\nCarla Ruiz', checklist: ['Saludo y cierre formales', 'Activa para tus acciones', 'Pasiva para el problema', 'Petición clara'] }
  ],
  test: [
    { type: 'mc', q: 'Frase típica de informe:', options: ['It is recommended that…', 'I really think that…'], answer: 0, explain: 'Formal.' },
    { type: 'mc', q: 'Reclamo: "I paid on May 3, but the item ___ ."', options: ['was never delivered', 'never delivered itself'], answer: 0, explain: 'Pasiva para el problema.' },
    { type: 'mc', q: '¿Qué significa "cohesión"?', options: ['Que las frases se conecten entre sí.', 'Que el texto sea largo.'], answer: 0, explain: 'cohesion.' },
    { type: 'mc', q: 'The aim of this report ___ to describe the results.', options: ['is', 'is being'], answer: 0, explain: 'The aim is to…' },
    { type: 'listen', say: 'I would like a refund.', options: ['I would like a refund.', 'I would like to refund.', 'I would like a review.'], answer: 0, explain: 'a refund.' },
    { type: 'fill', q: 'Fifty people were ___ . (entrevistar)', answers: ['interviewed'], explain: 'interviewed.' },
    { type: 'fill', q: 'Always ___ your emails before sending them. (revisar)', answers: ['proofread'], explain: 'proofread.' },
    { type: 'fix', q: 'Mejora (blog informal): "A great time was had by everyone."', answers: ['Everyone had a great time.', 'We all had a great time.', 'Everyone had a great time'], explain: 'Activa natural.' },
    { type: 'translate', dir: 'es-en', q: 'Los resultados se muestran abajo.', answers: ['The results are shown below'], explain: 'Pasiva.' },
    { type: 'order', words: ['were', 'students', 'fifty', 'interviewed'], answer: 'fifty students were interviewed', explain: 'Pasiva en informes.' }
  ],
  summary: {
    rules: ['Conocido → nuevo: la pasiva ayuda a mantener el foco.', 'Activa en textos personales; pasiva en informes y avisos.', 'Revisa: elimina pasivas torpes y agentes obvios.'],
    avoid: ['"Was made by us" y similares.', 'Muchas pasivas seguidas sin motivo.'],
    remember: 'Elige la voz que haga la frase más clara.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (stylistic advice)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Information structure (given and new)', url: 'https://en.wikipedia.org/wiki/Information_structure' }
  ],
  verification: 'Criterios de estilo (dado → nuevo, activa/pasiva según el tipo de texto) revisados con las descripciones de la voz pasiva y de la estructura informativa. La proporción 80/20 es una orientación didáctica, no una regla. Personas y pedidos ficticios. Transcripciones pendientes de contraste entrada por entrada.'
};
