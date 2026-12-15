export default {
  id: 'A2-031',
  objective: 'Formar el Present Perfect (have/has + participio) en afirmativa, negativa y preguntas, y entender su idea central: conecta el pasado con el presente.',
  learn: ['have / has + participio pasado.', "Contracciones: I've, she's, haven't, hasn't.", 'Participios regulares (= pasado en -ed) e irregulares.', 'Idea central: un hecho pasado con relevancia ahora.'],
  realLife: '"I\'ve lost my keys" (ahora no puedo entrar), "Have you finished?" (¿ya está?): es uno de los tiempos más usados en conversación.',
  prereq: ['A2-030 The Future review'],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<p><b>have / has + participio pasado</b></p>
<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I <b>have</b> (I've) <b>finished</b>.</td><td>I <b>haven't finished</b>.</td><td><b>Have</b> you <b>finished</b>?</td></tr>
<tr><td>She <b>has</b> (she's) <b>lost</b> her phone.</td><td>She <b>hasn't lost</b> it.</td><td><b>Has</b> she <b>lost</b> it?</td></tr></table>
<p>he / she / it → <b>has</b>; I / you / we / they → <b>have</b>. Respuestas cortas: Yes, I have. / No, she hasn't.</p>` },
    { type: 'grammar', title: '2. El participio pasado', html: `
<ul><li><b>Regulares:</b> igual que el pasado: work → worked → <b>worked</b>.</li>
<li><b>Irregulares:</b> a veces igual que el pasado (buy → bought → <b>bought</b>), a veces distinto (see → saw → <b>seen</b>; go → went → <b>gone</b>; eat → ate → <b>eaten</b>).</li></ul>
<p>Por eso los diccionarios dan tres formas: <b>see – saw – seen</b>. Aprende siempre las tres.</p>` },
    { type: 'grammar', title: '3. ¿Qué expresa?', html: `
<p>El Present Perfect habla de algo pasado <b>mirando el presente</b>:</p>
<ul><li><b>Resultado ahora:</b> I can't open the door. I<b>'ve lost</b> my key.</li>
<li><b>Experiencias hasta hoy:</b> I<b>'ve visited</b> Mexico twice. (A2-032)</li>
<li><b>Situación que empezó antes y sigue:</b> We<b>'ve lived</b> here since 2015. (lo verás con for/since en B1)</li></ul>
<p>No se usa con tiempos pasados terminados como <i>yesterday</i> o <i>last week</i> (A2-035).</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: "I've", es: 'he (I have)', sounds: 'aiv', ipa: 'aɪv', ex: "I've finished my homework.", exEs: 'He terminado mi tarea.', notes: '' },
      { en: "she's (has)", es: 'ella ha', sounds: 'shiiz', ipa: 'ʃiz', ex: "She's lost her keys.", exEs: 'Ha perdido sus llaves.', notes: "She's = she is o she has: mira lo que sigue." },
      { en: "haven't", es: 'no he / no hemos…', sounds: 'JÆ-vent', ipa: 'ˈhævənt', ex: "I haven't eaten.", exEs: 'No he comido.', notes: '' },
      { en: 'lose → lost → lost', es: 'perder', sounds: 'lost', ipa: 'lɔst', ex: "I've lost my phone.", exEs: 'He perdido mi teléfono.', notes: '' },
      { en: 'finish → finished', es: 'terminar', sounds: 'FÍ-nisht', ipa: 'ˈfɪnɪʃt', ex: 'Have you finished?', exEs: '¿Has terminado?', notes: '' },
      { en: 'break → broke → broken', es: 'romper', sounds: 'BRÓU-ken', ipa: 'ˈbroʊkən', ex: "I've broken my glasses.", exEs: 'He roto mis lentes.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Parecido al pretérito perfecto español', d: '"He comido" = I have eaten. Pero ojo: en gran parte de Latinoamérica se usa más "comí" que "he comido". El inglés no sigue esas preferencias regionales: tiene sus propias reglas (A2-035).' },
      { t: "'s puede ser is o has", d: "She's tired (is + adjetivo). She's gone (has + participio). Si lo que sigue es un participio, 's = has." }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'I ___ finished my work. (have/has)', answers: ['have'], explain: 'I have.' },
    { type: 'fill', q: 'He ___ lost his wallet. (have/has)', answers: ['has'], explain: 'he has.' },
    { type: 'fill', q: 'We ___ eaten yet. (negativa)', answers: ["haven't", 'have not'], explain: "haven't." },
    { type: 'mc', q: 'Participio de "see":', options: ['saw', 'seen', 'seed'], answer: 1, explain: 'see–saw–seen.' },
    { type: 'mc', q: '"She\'s broken her phone" → \'s =', options: ['is', 'has'], answer: 1, explain: '+ participio.' },
    { type: 'translate', dir: 'es-en', q: 'He perdido mis llaves.', answers: ["I've lost my keys", 'I have lost my keys'], explain: 'have + lost.' }
  ],
  test: [
    { type: 'mc', q: 'They ___ bought a new car.', options: ['has', 'have'], answer: 1, explain: 'they have.' },
    { type: 'mc', q: '"Has she finished?" — negativa corta:', options: ["No, she hasn't.", "No, she didn't."], answer: 0, explain: "hasn't." },
    { type: 'mc', q: 'Participio de "eat":', options: ['ate', 'eaten', 'eated'], answer: 1, explain: 'eat–ate–eaten.' },
    { type: 'mc', q: 'Participio de "work":', options: ['worked', 'work', 'worken'], answer: 0, explain: 'Regular.' },
    { type: 'mc', q: '"I can\'t find my phone. I ___ it."', options: ["'ve lost", 'lose'], answer: 0, explain: 'Resultado presente.' },
    { type: 'fill', q: '___ you finished your homework?', answers: ['Have'], explain: 'Have you…?' },
    { type: 'fill', q: 'My brother ___ broken his arm.', answers: ['has', "'s"], explain: 'has.' },
    { type: 'fix', q: 'Corrige: "She have lost her keys."', answers: ['She has lost her keys', "She's lost her keys"], explain: 'she has.' },
    { type: 'fix', q: 'Corrige: "I have saw that movie."', answers: ['I have seen that movie', "I've seen that movie"], explain: 'seen.' },
    { type: 'translate', dir: 'es-en', q: '¿Has terminado?', answers: ['Have you finished?', 'Have you finished', 'Are you finished?'], explain: 'Have you finished?' }
  ],
  summary: { rules: ['have/has + participio.', 'Conecta un hecho pasado con el presente.', 'Aprende las 3 formas: see–saw–seen.'], avoid: ['she have…', 'have + pasado (have saw).'], remember: "'s + participio = has." },
  sources: [
    { name: 'British Council LearnEnglish — Present perfect', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect' },
    { name: 'British Council LearnEnglish — Irregular verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/irregular-verbs' }
  ],
  verification: 'Forma, usos (resultado presente, experiencia, situación que continúa) y la restricción con tiempos terminados contrastados con British Council; participios con su lista de irregulares. La observación sobre el uso del pretérito perfecto en Latinoamérica es general, no contrastada con una fuente.'
};
