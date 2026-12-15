export default {
  id: 'B1-048',
  objective: 'Contar una conversación completa en estilo indirecto combinando afirmaciones, preguntas, pedidos y verbos introductorios variados.',
  learn: [
    'Varía los verbos: said, told, asked, explained, replied, added, suggested, agreed.',
    'Conecta con and, but, so, then: She asked if I was free, so I said I was.',
    'Respuestas cortas: "Yes, I am." → I said I was. "No, I can\'t." → She said she couldn\'t.',
    'No hace falta reportar cada palabra: resume lo importante.'
  ],
  realLife: 'Para contar a una amiga una discusión, una cita o una llamada, o escribir el resumen de una reunión de trabajo.',
  prereq: ['B1-044 Reported Questions', 'B1-045 Reported Requests and Commands', 'B1-046 Reporting Verbs: Introduction', 'B1-047 Time and Place Changes'],
  sections: [
    { type: 'grammar', title: '1. De diálogo a relato', html: `
<div class="card inner"><p><b>Diálogo:</b></p>
<p>Carla: "Are you free on Saturday?"<br>Me: "Yes, I am. Why?"<br>Carla: "I'm having a party. Can you bring some music?"<br>Me: "Sure. What time does it start?"<br>Carla: "At eight. Don't tell Diego. It's a surprise!"</p></div>
<div class="card inner"><p><b>Relato:</b></p>
<p>Carla <b>asked</b> me <b>if</b> I was free on Saturday. I <b>said</b> I was and <b>asked</b> her why. She <b>explained that</b> she was having a party and <b>asked</b> me <b>to bring</b> some music. I <b>agreed</b> and <b>asked</b> what time it started. She <b>told</b> me it started at eight and <b>asked</b> me <b>not to tell</b> Diego, because it was a surprise.</p></div>` },
    { type: 'grammar', title: '2. Verbos para variar', html: `
<table class="t"><tr><th>Verbo</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td>reply / answer</td><td>responder</td><td><i>He <b>replied that</b> he didn't know.</i></td></tr>
<tr><td>add</td><td>añadir</td><td><i>She <b>added that</b> it was free.</i></td></tr>
<tr><td>explain</td><td>explicar</td><td><i>He <b>explained that</b> the bus was late.</i></td></tr>
<tr><td>agree / refuse</td><td>aceptar / negarse</td><td><i>I <b>agreed to</b> help.</i></td></tr>
<tr><td>wonder</td><td>preguntarse</td><td><i>I <b>wondered if</b> she was angry.</i></td></tr></table>
<p>Respuestas cortas: <i>"Yes, I am."</i> → <i>I said I <b>was</b>.</i> · <i>"No, I don't."</i> → <i>He said he <b>didn't</b>.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'reply', es: 'responder', sounds: 'ri-PLÁI', ipa: 'rɪˈplaɪ', ex: "He replied that he didn't know.", exEs: 'Respondió que no sabía.', notes: '' },
      { en: 'add', es: 'añadir, agregar', sounds: 'ÆD', ipa: 'ˈæd', ex: 'She added that it was free.', exEs: 'Añadió que era gratis.', notes: '' },
      { en: 'argue', es: 'discutir', sounds: 'ÁR-gyu', ipa: 'ˈɑrɡju', ex: 'We argued about money.', exEs: 'Discutimos por dinero.', notes: '' },
      { en: 'argument', es: 'discusión', sounds: 'ÁR-gyu-ment', ipa: 'ˈɑrɡjəmənt', ex: 'They had an argument.', exEs: 'Tuvieron una discusión.', notes: '' },
      { en: 'surprise party', es: 'fiesta sorpresa', sounds: 'ser-PRÁIZ PÁR-ti', ipa: 'sərˈpraɪz ˌpɑrt̬i', ex: 'It was a surprise party.', exEs: 'Era una fiesta sorpresa.', notes: '' },
      { en: 'free', es: 'libre, disponible', sounds: 'FRÍI', ipa: 'ˈfri', ex: 'She asked if I was free.', exEs: 'Preguntó si estaba libre.', notes: '' },
      { en: 'upset', es: 'molesto, disgustado', sounds: 'ap-SÉT', ipa: 'ʌpˈsɛt', ex: 'He said he was upset.', exEs: 'Dijo que estaba disgustado.', notes: '' },
      { en: 'go on', es: 'continuar', sounds: 'gou ÓN', ipa: 'ˌɡoʊ ˈɑn', ex: 'She went on to say that…', exEs: 'Continuó diciendo que…', notes: '' },
      { en: 'in the end', es: 'al final', sounds: 'in di ÉND', ipa: 'ɪn ði ˈɛnd', ex: 'In the end, we agreed to share the cost.', exEs: 'Al final acordamos compartir el costo.', notes: '' },
      { en: 'share the cost', es: 'compartir el costo', sounds: 'sher da KÓST', ipa: 'ˈʃɛr ðə ˈkɔst', ex: 'We agreed to share the cost.', exEs: 'Acordamos compartir el costo.', notes: '' },
      { en: 'summary', es: 'resumen', sounds: 'SÁ-ma-ri', ipa: 'ˈsʌməri', ex: 'Write a short summary of the meeting.', exEs: 'Escribe un breve resumen de la reunión.', notes: '' },
      { en: 'minutes (of a meeting)', es: 'acta (de una reunión)', sounds: 'MÍ-nits', ipa: 'ˈmɪnəts', ex: 'Who is taking the minutes?', exEs: '¿Quién toma el acta?', notes: '' }
    ] },
    { type: 'pron', title: '4. Ritmo del relato', html: `<p>Al contar una conversación, acentúa los verbos introductorios y la información nueva, y reduce <i>that, she, he, was</i>: <i>She <b>EX</b>plained that she was having a <b>PAR</b>ty.</i></p>`,
      items: [{ en: 'She asked if I was free on Saturday.', ipa: 'ʃi ˈæskt ɪf aɪ wəz ˈfri ɑn ˈsæt̬ərˌdeɪ' }, { en: "He replied that he didn't know.", ipa: 'hi rɪˈplaɪd ðət hi ˈdɪdnt ˈnoʊ' }, { en: 'argument', ipa: 'ˈɑrɡjəmənt' }, { en: 'summary', ipa: 'ˈsʌməri' }] },
    { type: 'secrets', items: [
      { t: 'No repitas said', d: 'Un relato con "said… said… said…" cansa. Alterna asked, explained, replied, added y agreed.' },
      { t: 'Resume', d: 'No necesitas transformar cada "Oh!" o "Well…". Reporta solo lo que importa para la historia.' },
      { t: 'Actas de reuniones', d: 'Las actas en inglés usan mucho estilo indirecto: "Ana suggested moving the deadline. Luis agreed."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: contar una discusión', lines: [
      { who: 'Friend', en: 'So what happened with your roommate?', es: '¿Y qué pasó con tu compañera de piso?' },
      { who: 'You', en: 'She asked me why I had used her shampoo.', es: 'Me preguntó por qué había usado su champú.' },
      { who: 'Friend', en: 'And what did you say?', es: '¿Y qué le dijiste?' },
      { who: 'You', en: "I explained that mine had run out and I apologized. But she said she was upset because it happened every week.", es: 'Le expliqué que el mío se había acabado y me disculpé. Pero dijo que estaba molesta porque pasaba cada semana.' },
      { who: 'Friend', en: 'Oh no. How did it end?', es: '¡Ay, no! ¿Cómo terminó?' },
      { who: 'You', en: 'In the end, she suggested buying one big bottle together, and I agreed to share the cost.', es: 'Al final, sugirió comprar una botella grande juntas, y acepté compartir el costo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Carla: "Are you free on Saturday?" → Carla asked me ___ free on Saturday.', options: ['if I was', 'was I', 'if was I'], answer: 0, explain: 'if + orden afirmativo.' },
    { type: 'mc', q: 'Me: "Yes, I am." → I said I ___ .', options: ['was', 'am yes', 'did'], answer: 0, explain: 'Respuesta corta.' },
    { type: 'mc', q: 'Carla: "Can you bring some music?" → She asked me ___ some music.', options: ['to bring', 'bring', 'if bring'], answer: 0, explain: 'ask + to.' },
    { type: 'fill', q: 'She ___ that it was free. (añadir)', answers: ['added'], explain: 'add.' },
    { type: 'fill', q: 'He ___ that he didn\'t know. (responder)', answers: ['replied', 'answered'], explain: 'reply.' },
    { type: 'fill', q: 'Carla: "Don\'t tell Diego." → She asked me ___ to tell Diego.', answers: ['not'], explain: 'not to.' },
    { type: 'match', pairs: [['argue', 'discutir'], ['upset', 'molesto'], ['summary', 'resumen'], ['share the cost', 'compartir el costo']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She asked me what time does it start."', answers: ['She asked me what time it started.', 'She asked me what time it started'], explain: 'Orden afirmativo + retroceso.' },
    { type: 'translate', dir: 'es-en', q: 'Me preguntó si estaba libre y le dije que sí.', answers: ['She asked me if I was free and I said I was', 'She asked if I was free and I said I was', 'He asked me if I was free and I said I was', 'She asked me if I was free and I said yes'], explain: 'Relato combinado.' },
    { type: 'speak', say: 'She asked me if I was free and explained that she was having a party.', es: 'Cuenta una invitación en estilo indirecto.' },
    { type: 'write', q: 'Cuenta en 60–90 palabras una conversación reciente en estilo indirecto. Usa al menos cuatro verbos distintos (asked, said, explained, suggested, agreed…).', model: 'Last week my cousin called me. She asked me if I was busy on Sunday. I said I wasn\'t and asked her why. She explained that her car had broken down and asked me to drive her to the airport. I agreed, but I told her that I had to be back by noon. She thanked me for helping her and promised to buy me lunch.', checklist: ['Cuatro o más verbos introductorios', 'Al menos una pregunta indirecta', 'Al menos un pedido con ask + to', 'Retroceso de tiempos'] }
  ],
  test: [
    { type: 'mc', q: 'Me: "No, I can\'t." → I said I ___ .', options: ["couldn't", "can't not", "didn't"], answer: 0, explain: "can't → couldn't." },
    { type: 'mc', q: '"Let\'s buy one big bottle." → She ___ buying one big bottle.', options: ['suggested', 'told', 'asked'], answer: 0, explain: 'suggest + -ing.' },
    { type: 'mc', q: '"OK, I\'ll help." → I ___ to help.', options: ['agreed', 'replied', 'said'], answer: 0, explain: 'agree + to.' },
    { type: 'mc', q: '"Why did you use my shampoo?" → She asked me why I ___ her shampoo.', options: ['had used', 'did use', 'use'], answer: 0, explain: 'Past Perfect.' },
    { type: 'listen', say: 'She explained that she was having a party.', options: ['She explained that she was having a party.', 'She explained that she had a part.', 'She complained that she was having a party.'], answer: 0, explain: 'explained / party.' },
    { type: 'fill', q: 'Who is taking the ___ ? (acta)', answers: ['minutes'], explain: 'minutes.' },
    { type: 'fill', q: 'In the ___ , we agreed to share the cost.', answers: ['end'], explain: 'in the end.' },
    { type: 'fix', q: 'Corrige: "He said me he was upset."', answers: ['He told me he was upset.', 'He told me that he was upset.', 'He said he was upset.', 'He said that he was upset.'], explain: 'told me / said.' },
    { type: 'translate', dir: 'es-en', q: 'Acordamos compartir el costo.', answers: ['We agreed to share the cost'], explain: 'agree to.' },
    { type: 'order', words: ['asked', 'she', 'bring', 'me', 'to', 'music'], answer: 'she asked me to bring music', explain: 'ask + persona + to.' }
  ],
  summary: {
    rules: ['Combina afirmaciones, preguntas y pedidos indirectos.', 'Varía los verbos: asked, explained, replied, added, agreed, suggested.', 'Respuestas cortas: I said I was / I wasn\'t.'],
    avoid: ['Repetir said en cada frase.', 'Orden de pregunta en preguntas indirectas.'],
    remember: 'Cuenta lo importante, con verbos variados.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Oxford Learner\'s Dictionaries — reply', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/reply_1' }
  ],
  verification: 'Unidad integradora del estilo indirecto (B1-041 a B1-047). Diálogos y personas ficticios. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
