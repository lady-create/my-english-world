export default {
  id: 'B2-029',
  objective: 'Integrar todo el estilo indirecto de B2: backshift opcional, verbos de reporte con sus patrones, preguntas complejas, reportes impersonales, actitud y resumen.',
  learn: [
    'Backshift: obligatorio si la información ya no es verdad; opcional si sigue siendo cierta: She said she lives / lived in Cusco.',
    'Cambian también pronombres, lugares y tiempos: here → there, today → that day, tomorrow → the next day.',
    'Elige el verbo más preciso: refuse, admit, suggest, claim, point out, beg, hint…',
    'Combina técnicas: resume la idea, cita la frase clave y reporta el resto.'
  ],
  realLife: 'Para contar cualquier conversación, entrevista o noticia con precisión y naturalidad, como en un examen B2.',
  prereq: ['B2-021 Reporting Verb Patterns', 'B2-024 Reporting Complex Questions', 'B2-025 Summarizing What Someone Said'],
  sections: [
    { type: 'grammar', title: '1. Repaso: cambios en el estilo indirecto', html: `
<table class="t"><tr><th>Directo</th><th>Indirecto</th></tr>
<tr><td>present simple / continuous</td><td>past simple / continuous (o se mantiene si sigue siendo verdad)</td></tr>
<tr><td>past simple / present perfect</td><td>past perfect (el past simple a menudo se mantiene)</td></tr>
<tr><td>will / can / may</td><td>would / could / might</td></tr>
<tr><td>must</td><td>had to / must</td></tr>
<tr><td>here, now, today, yesterday, tomorrow, this</td><td>there, then, that day, the day before, the next day, that</td></tr></table>
<div class="card inner"><p><b>Sin backshift</b> cuando la información sigue siendo cierta o el verbo de reporte está en presente: <i>She <b>says</b> she <b>is</b> tired.</i> · <i>He told me the museum <b>opens</b> at nine.</i> (sigue abriendo a las nueve)</p></div>` },
    { type: 'grammar', title: '2. Elegir la técnica', html: `
<table class="t"><tr><th>Quieres…</th><th>Técnica</th><th>Ejemplo</th></tr>
<tr><td>transmitir la idea</td><td>resumen</td><td><i>Basically, she said the project was delayed.</i></td></tr>
<tr><td>mostrar la función</td><td>verbo de reporte</td><td><i>He <b>apologized for</b> the delay.</i></td></tr>
<tr><td>conservar palabras clave</td><td>cita</td><td><i>She called it "a total disaster".</i></td></tr>
<tr><td>no nombrar la fuente</td><td>impersonal</td><td><i>The CEO <b>is said to be</b> leaving.</i></td></tr>
<tr><td>mostrar el tono</td><td>actitud / adverbio</td><td><i>He <b>grumbled</b> that nobody helped him.</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de repaso', items: [
      { en: 'refuse', es: 'negarse a', sounds: 'ri-FIÚUZ', ipa: 'rɪˈfjuz', ex: 'He refused to comment.', exEs: 'Se negó a comentar.', notes: '' },
      { en: 'point out', es: 'señalar', sounds: 'point ÁUT', ipa: 'ˌpɔɪnt ˈaʊt', ex: 'She pointed out a mistake.', exEs: 'Señaló un error.', notes: '' },
      { en: 'claim', es: 'afirmar', sounds: 'KLÉIM', ipa: 'ˈkleɪm', ex: 'He claims he was at home.', exEs: 'Afirma que estaba en casa.', notes: '' },
      { en: 'deny', es: 'negar', sounds: 'di-NÁI', ipa: 'dɪˈnaɪ', ex: 'She denied breaking it.', exEs: 'Negó haberlo roto.', notes: '' },
      { en: 'whether', es: 'si (entre opciones)', sounds: 'UÉ-der', ipa: 'ˈwɛðər', ex: 'He asked whether I agreed.', exEs: 'Preguntó si estaba de acuerdo.', notes: '' },
      { en: 'reportedly', es: 'según se informa', sounds: 'ri-PÓR-ted-li', ipa: 'rɪˈpɔrtədli', ex: 'She is reportedly leaving.', exEs: 'Según se informa, se va.', notes: '' },
      { en: 'basically', es: 'básicamente', sounds: 'BÉI-sik-li', ipa: 'ˈbeɪsɪkli', ex: 'Basically, he said no.', exEs: 'Básicamente, dijo que no.', notes: '' },
      { en: 'hint', es: 'insinuar', sounds: 'JÍNT', ipa: 'ˈhɪnt', ex: 'She hinted at a surprise.', exEs: 'Insinuó una sorpresa.', notes: '' },
      { en: 'the next day', es: 'al día siguiente', sounds: 'da NÉKST dei', ipa: 'ðə ˈnɛkst ˈdeɪ', ex: 'He said he would call the next day.', exEs: 'Dijo que llamaría al día siguiente.', notes: '' },
      { en: 'the day before', es: 'el día anterior', sounds: 'da DÉI bi-for', ipa: 'ðə ˈdeɪ bɪˌfɔr', ex: 'She said she had arrived the day before.', exEs: 'Dijo que había llegado el día anterior.', notes: '' },
      { en: 'no comment', es: 'sin comentarios', sounds: 'nou KÓ-ment', ipa: 'ˌnoʊ ˈkɑmɛnt', ex: '"No comment," the actor said.', exEs: '—Sin comentarios —dijo el actor.', notes: '' },
      { en: 'interview', es: 'entrevista; entrevistar', sounds: 'ÍN-ter-viu', ipa: 'ˈɪntərˌvju', ex: 'In the interview, she said…', exEs: 'En la entrevista, dijo…', notes: '' }
    ] },
    { type: 'pron', title: '4. Contar una historia reportada', html: `<p>Al narrar lo que alguien dijo, <i>that</i> se reduce o desaparece: <i>She said (that) she'd come</i> /ʃi ˈsɛd ʃid ˈkʌm/. Las formas <i>she'd, he'd, they'd</i> pueden ser <i>would</i> o <i>had</i>: escucha lo que sigue (verbo base → would; participio → had).</p>`,
      items: [{ en: "She said she'd come.", ipa: 'ʃi ˈsɛd ʃid ˈkʌm' }, { en: "He said he'd finished.", ipa: 'hi ˈsɛd hid ˈfɪnɪʃt' }, { en: 'He refused to comment.', ipa: 'hi rɪˈfjuzd tə ˈkɑmɛnt' }, { en: 'reportedly', ipa: 'rɪˈpɔrtədli' }] },
    { type: 'secrets', items: [
      { t: 'No hagas backshift mecánico', d: 'Si tu amiga te dijo ayer "I love sushi", puedes decir "She said she loves sushi": sigue siendo verdad. El backshift es una herramienta, no una ley.' },
      { t: 'Mezcla técnicas', d: 'Los buenos narradores combinan: resumen ("Basically…"), verbo preciso ("she admitted…") y una cita corta ("she called it \'a nightmare\'"). Así el relato es claro y vivo.' },
      { t: "'d = had o would", d: '"He said he\'d gone" (had) vs. "He said he\'d go" (would). El verbo que sigue lo decide.' }
    ] },
    { type: 'text', title: '5. Lectura: la entrevista (ficticia)', html: `<p>Last week, the local radio station interviewed Clara Ríos, a young chef who has just opened a restaurant in Trujillo (the people and restaurant are fictional).</p>
<p>The presenter began by asking her why she had become a chef. Clara explained that she had learned to cook with her grandmother and that she still uses some of her recipes. When the presenter asked whether opening a restaurant had been difficult, she admitted that the first months had been "a nightmare", but she pointed out that her team had never given up.</p>
<p>The presenter then asked what her plans were. Clara hinted that she might open a second restaurant, but refused to give details. She is reportedly in talks with investors from Lima. Finally, she urged listeners to support small local businesses.</p>` },
    { type: 'dialogue', title: '6. Ejemplo real: ¿escuchaste la entrevista?', lines: [
      { who: 'Sofía', en: 'Did you hear the interview with Clara Ríos?', es: '¿Escuchaste la entrevista con Clara Ríos?' },
      { who: 'Tito', en: "No. What did she say?", es: 'No. ¿Qué dijo?' },
      { who: 'Sofía', en: "Basically, she said she learned to cook with her grandma and still uses her recipes.", es: 'Básicamente, dijo que aprendió a cocinar con su abuela y que todavía usa sus recetas.' },
      { who: 'Tito', en: "Nice. Was it hard to open the restaurant?", es: 'Qué bien. ¿Le costó abrir el restaurante?' },
      { who: 'Sofía', en: "She admitted the first months had been 'a nightmare'. And she hinted that she might open a second one.", es: 'Admitió que los primeros meses habían sido "una pesadilla". Y dejó entrever que podría abrir otro.' },
      { who: 'Tito', en: "Where?", es: '¿Dónde?' },
      { who: 'Sofía', en: "She refused to say! But apparently she's talking to investors in Lima.", es: '¡Se negó a decirlo! Pero por lo visto está hablando con inversionistas en Lima.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I\'ll call you tomorrow." (dicho la semana pasada) → He said he would call me ___ .', options: ['the next day', 'tomorrow', 'yesterday'], answer: 0, explain: 'tomorrow → the next day.' },
    { type: 'mc', q: '"The museum opens at nine." (sigue siendo así) → She told me the museum ___ at nine.', options: ['opens', 'had opened', 'will have opened'], answer: 0, explain: 'Sigue siendo verdad: opens (también sería correcto opened).' },
    { type: 'mc', q: '"Have you ever been to Japan?" → He asked ___ .', options: ['whether I had ever been to Japan', 'had I ever been to Japan', 'if have I ever been to Japan'], answer: 0, explain: 'whether/if + orden afirmativo + backshift.' },
    { type: 'fill', q: 'She ___ breaking the window. (negó)', answers: ['denied'], explain: 'deny + -ing.' },
    { type: 'fill', q: 'He refused ___ comment.', answers: ['to'], explain: 'refuse + to.' },
    { type: 'fill', q: 'The CEO is ___ to be leaving. (se dice)', answers: ['said', 'rumored', 'reported', 'believed', 'thought'], explain: 'is said to be.' },
    { type: 'match', pairs: [['here', 'there'], ['today', 'that day'], ['yesterday', 'the day before'], ['now', 'then']], explain: 'Cambios de referencia.' },
    { type: 'mc', local: true, q: 'Según la lectura, ¿con quién aprendió a cocinar Clara?', options: ['Con su abuela.', 'En una escuela de Lima.', 'Con un chef famoso.'], answer: 0, explain: '"she had learned to cook with her grandmother".' },
    { type: 'mc', local: true, q: '¿Qué hizo Clara cuando le preguntaron por sus planes?', options: ['Insinuó que podría abrir otro restaurante, pero no dio detalles.', 'Anunció la dirección del segundo restaurante.', 'Dijo que cerraría el restaurante.'], answer: 0, explain: '"hinted… but refused to give details".' },
    { type: 'translate', dir: 'es-en', q: 'Me preguntó si estaba de acuerdo.', answers: ['He asked me whether I agreed', 'She asked me whether I agreed', 'He asked me if I agreed', 'She asked me if I agreed', 'He asked whether I agreed', 'She asked if I agreed'], explain: 'whether/if + orden afirmativo.' },
    { type: 'speak', say: 'She admitted that the first months had been a nightmare.', es: '"ad-MÍ-ted".' },
    { type: 'write', q: 'Reporta esta conversación en 4–5 oraciones usando verbos variados (no solo said): Jefe: "Can you work on Saturday?" Tú: "Sorry, I can\'t. I have a family event." Jefe: "OK, but you must finish the report by Friday." Tú: "Don\'t worry, I\'ll send it on Thursday."', model: "My boss asked me if I could work on Saturday. I apologized and explained that I had a family event. He agreed but insisted that I had to finish the report by Friday. I promised to send it on Thursday.", checklist: ['Pregunta reportada con if/whether', 'Al menos 3 verbos de reporte distintos', 'Backshift correcto (can → could, will → would, must → had to)'] }
  ],
  test: [
    { type: 'mc', q: '"I didn\'t take your pen!" → She ___ taking my pen.', options: ['denied', 'refused', 'admitted'], answer: 0, explain: 'deny + -ing.' },
    { type: 'mc', q: '"You should try the new café." → He ___ trying the new café.', options: ['suggested', 'told', 'asked'], answer: 0, explain: 'suggest + -ing.' },
    { type: 'mc', q: '"Where are you going?" → She asked me ___ .', options: ['where I was going', 'where was I going', 'where am I going'], answer: 0, explain: 'Orden afirmativo + backshift.' },
    { type: 'mc', q: '"He said he\'d gone home." \'d significa…', options: ['had', 'would', 'did'], answer: 0, explain: 'Participio → had.' },
    { type: 'listen', say: 'He refused to give any details.', options: ['He refused to give any details.', 'He agreed to give any details.', 'He refused to give any dates.'], answer: 0, explain: 'refused … details.' },
    { type: 'fill', q: 'She ___ out that the deadline was Friday. (señaló)', answers: ['pointed'], explain: 'point out.' },
    { type: 'fill', q: 'He said he had arrived the day ___ . (anterior)', answers: ['before'], explain: 'the day before.' },
    { type: 'fix', q: 'Corrige: "She asked me what time is it."', answers: ['She asked me what time it was.'], explain: 'Orden afirmativo + backshift.' },
    { type: 'translate', dir: 'es-en', q: 'Se negó a comentar.', answers: ['He refused to comment', 'She refused to comment'], explain: 'refuse + to.' },
    { type: 'order', words: ['asked', 'He', 'whether', 'I', 'agreed'], answer: 'He asked whether I agreed', explain: 'Pregunta reportada.' }
  ],
  summary: {
    rules: ['Backshift si ya no es verdad; opcional si sigue siéndolo.', 'Verbo de reporte preciso + su patrón.', 'Preguntas: if/whether o wh- + orden afirmativo.'],
    avoid: ['Backshift mecánico.', 'Repetir "said" todo el tiempo.', 'Orden de pregunta en el reporte.'],
    remember: 'Resume, cita lo clave y reporta el resto.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Wikipedia — Sequence of tenses', url: 'https://en.wikipedia.org/wiki/Sequence_of_tenses' }
  ],
  verification: 'Backshift y su carácter opcional cuando la información sigue siendo verdad revisados con los artículos sobre estilo indirecto y Sequence of tenses. Chef, restaurante y entrevista ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
