export default {
  id: 'B1-042',
  objective: 'Aplicar el retroceso de tiempos (backshift) en el estilo indirecto: presente → pasado, pasado → pasado perfecto, will → would, can → could, etc.',
  learn: [
    'Present Simple → Past Simple; Present Continuous → Past Continuous: "I work here" → She said she worked there.',
    'Past Simple / Present Perfect → Past Perfect: "I saw it" / "I\'ve seen it" → He said he had seen it.',
    'will → would; can → could; may → might; must → had to (obligación).',
    'Past Perfect, would, could, should, might no cambian.'
  ],
  realLife: 'Para informar con precisión lo que alguien dijo en una reunión, una llamada o un correo, sin confundir los tiempos.',
  prereq: ['B1-041 Reported Statements', 'B1-007 Past Perfect vs. Past Simple'],
  sections: [
    { type: 'grammar', title: '1. Tabla de retroceso', html: `
<table class="t"><tr><th>Directo</th><th>Indirecto</th></tr>
<tr><td>"I <b>work</b> from home."</td><td>She said she <b>worked</b> from home.</td></tr>
<tr><td>"I'<b>m looking</b> for a job."</td><td>He said he <b>was looking</b> for a job.</td></tr>
<tr><td>"We <b>saw</b> the parade."</td><td>They said they <b>had seen</b> the parade.</td></tr>
<tr><td>"I'<b>ve finished</b>."</td><td>She said she <b>had finished</b>.</td></tr>
<tr><td>"I <b>was sleeping</b>."</td><td>He said he <b>had been sleeping</b>.</td></tr>
<tr><td>"I'<b>ll call</b> you."</td><td>She said she <b>would call</b> me.</td></tr>
<tr><td>"I <b>can</b> help."</td><td>He said he <b>could</b> help.</td></tr>
<tr><td>"It <b>may</b> rain."</td><td>They said it <b>might</b> rain.</td></tr>
<tr><td>"You <b>must</b> sign here."</td><td>She said I <b>had to</b> sign there.</td></tr></table>` },
    { type: 'grammar', title: '2. Lo que no cambia', html: `
<div class="card inner"><p><b>had + participio, would, could, should, might, ought to</b> se quedan igual:</p>
<p><i>"I had already eaten."</i> → <i>He said he <b>had</b> already <b>eaten</b>.</i></p>
<p><i>"You should rest."</i> → <i>The doctor said I <b>should</b> rest.</i></p>
<p><i>"I would love to come."</i> → <i>She said she <b>would</b> love to come.</i></p></div>
<p>En la conversación, el Past Simple a veces se queda igual si el orden es claro: <i>He said he <b>saw</b> / <b>had seen</b> the parade.</i> Las dos se oyen; en exámenes, usa <i>had seen</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'work from home', es: 'trabajar desde casa', sounds: 'uerk from JÓUM', ipa: 'ˈwərk frəm ˈhoʊm', ex: 'She said she worked from home.', exEs: 'Dijo que trabajaba desde casa.', notes: '' },
      { en: 'parade', es: 'desfile', sounds: 'pa-RÉID', ipa: 'pəˈreɪd', ex: 'They said they had seen the parade.', exEs: 'Dijeron que habían visto el desfile.', notes: '' },
      { en: 'look for', es: 'buscar', sounds: 'LÚK for', ipa: 'ˈlʊk fər', ex: 'He said he was looking for a job.', exEs: 'Dijo que estaba buscando trabajo.', notes: '' },
      { en: 'meeting', es: 'reunión', sounds: 'MÍI-ting', ipa: 'ˈmit̬ɪŋ', ex: 'She said the meeting had been canceled.', exEs: 'Dijo que la reunión había sido cancelada.', notes: '' },
      { en: 'sign', es: 'firmar', sounds: 'SÁIN', ipa: 'ˈsaɪn', ex: 'She said I had to sign there.', exEs: 'Dijo que tenía que firmar ahí.', notes: '' },
      { en: 'rest', es: 'descansar', sounds: 'RÉST', ipa: 'ˈrɛst', ex: 'The doctor said I should rest.', exEs: 'El médico dijo que debía descansar.', notes: '' },
      { en: 'promise', es: 'prometer', sounds: 'PRÓ-mis', ipa: 'ˈprɑməs', ex: 'He promised he would help.', exEs: 'Prometió que ayudaría.', notes: '' },
      { en: 'explain', es: 'explicar', sounds: 'ik-SPLÉIN', ipa: 'ɪkˈspleɪn', ex: 'She explained that the shop was closed.', exEs: 'Explicó que la tienda estaba cerrada.', notes: '' },
      { en: 'already', es: 'ya', sounds: 'ol-RÉ-di', ipa: 'ɔlˈrɛdi', ex: 'He said he had already eaten.', exEs: 'Dijo que ya había comido.', notes: '' },
      { en: 'forecast', es: 'pronóstico', sounds: 'FÓR-kæst', ipa: 'ˈfɔrˌkæst', ex: 'The forecast said it might rain.', exEs: 'El pronóstico dijo que podría llover.', notes: '' },
      { en: 'complain', es: 'quejarse', sounds: 'kom-PLÉIN', ipa: 'kəmˈpleɪn', ex: 'She complained that the room was cold.', exEs: 'Se quejó de que la habitación estaba fría.', notes: '' },
      { en: 'admit', es: 'admitir', sounds: 'ad-MÍT', ipa: 'ədˈmɪt', ex: 'He admitted he had made a mistake.', exEs: 'Admitió que había cometido un error.', notes: '' }
    ] },
    { type: 'pron', title: '4. "had" débil en estilo indirecto', html: `<p>En <i>He said he had seen it</i>, <b>had</b> se reduce a /əd/ o se contrae: <i>he'd seen</i> /hid ˈsin/. <b>would</b> también: <i>she'd call</i> /ʃid ˈkɔl/.</p>`,
      items: [{ en: "He said he'd seen it.", ipa: 'hi ˈsɛd hid ˈsin ɪt' }, { en: "She said she'd call me.", ipa: 'ʃi ˈsɛd ʃid ˈkɔl mi' }, { en: 'They said it might rain.', ipa: 'ðeɪ ˈsɛd ɪt ˈmaɪt ˈreɪn' }, { en: 'parade', ipa: 'pəˈreɪd' }] },
    { type: 'secrets', items: [
      { t: 'Un paso atrás', d: 'Imagina que cada tiempo da "un paso atrás": presente → pasado → pasado perfecto. El pasado perfecto ya no puede retroceder más.' },
      { t: "He'd = had o would", d: 'En "He said he\'d help", \'d = would (help es verbo base). En "He said he\'d helped", \'d = had (helped es participio).' },
      { t: 'Must se queda o cambia', d: '"You must sign" → "She said I had to sign" (obligación). Pero también se oye "she said I must sign". Las dos son correctas.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: resumen de una llamada', lines: [
      { who: 'Manager', en: 'Did you talk to the supplier?', es: '¿Hablaste con el proveedor?' },
      { who: 'You', en: 'Yes. He said the order had been sent on Monday.', es: 'Sí. Dijo que el pedido había sido enviado el lunes.' },
      { who: 'Manager', en: 'When will it arrive?', es: '¿Cuándo llegará?' },
      { who: 'You', en: 'He said it would arrive on Thursday, but it might be late because of the strike.', es: 'Dijo que llegaría el jueves, pero que podría retrasarse por la huelga.' },
      { who: 'Manager', en: 'Did he say anything about the price?', es: '¿Dijo algo sobre el precio?' },
      { who: 'You', en: "He said he couldn't change it, but he would give us free delivery.", es: 'Dijo que no podía cambiarlo, pero que nos daría el envío gratis.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I work from home." → She said she ___ from home.', options: ['worked', 'had work', 'works to'], answer: 0, explain: 'Presente → pasado.' },
    { type: 'mc', q: '"I\'ve finished." → She said she ___ .', options: ['had finished', 'has finished', 'finish'], answer: 0, explain: 'Present Perfect → Past Perfect.' },
    { type: 'mc', q: '"I\'ll call you." → She said she ___ me.', options: ['would call', 'will call', 'called'], answer: 0, explain: 'will → would.' },
    { type: 'fill', q: '"I can help." → He said he ___ help.', answers: ['could'], explain: 'can → could.' },
    { type: 'fill', q: '"It may rain." → They said it ___ rain.', answers: ['might'], explain: 'may → might.' },
    { type: 'fill', q: '"You should rest." → The doctor said I ___ rest.', answers: ['should'], explain: 'should no cambia.' },
    { type: 'match', pairs: [['parade', 'desfile'], ['admit', 'admitir'], ['complain', 'quejarse'], ['forecast', 'pronóstico']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "He said he is looking for a job." (ayer)', answers: ['He said he was looking for a job.', 'He said he was looking for a job'], explain: 'is → was.' },
    { type: 'translate', dir: 'es-en', q: 'Dijo que ya había comido.', answers: ['He said he had already eaten', 'She said she had already eaten', "He said he'd already eaten", "She said she'd already eaten"], explain: 'had already eaten.' },
    { type: 'speak', say: 'He said the order had been sent and it would arrive on Thursday.', es: 'Resume una llamada de trabajo.' }
  ],
  test: [
    { type: 'mc', q: '"We saw the parade." → They said they ___ the parade.', options: ['had seen', 'have seen', 'see'], answer: 0, explain: 'Pasado → Past Perfect.' },
    { type: 'mc', q: '"I was sleeping." → He said he ___ .', options: ['had been sleeping', 'is sleeping', 'slept been'], answer: 0, explain: 'Past Continuous → Past Perfect Continuous.' },
    { type: 'mc', q: '"I had already eaten." → He said he ___ already eaten.', options: ['had', 'has had', 'would'], answer: 0, explain: 'Past Perfect no cambia.' },
    { type: 'mc', q: '"You must sign here." → She said I ___ sign there.', options: ['had to', 'have to', 'musted'], answer: 0, explain: 'must → had to.' },
    { type: 'listen', say: "She said she'd call me.", options: ["She said she'd call me.", 'She said she called me.', "She says she'll call me."], answer: 0, explain: "she'd call." },
    { type: 'fill', q: 'He ___ he had made a mistake. (admitir)', answers: ['admitted'], explain: 'admitted (doble t).' },
    { type: 'fill', q: '"I\'m looking for a job." → He said he ___ looking for a job.', answers: ['was'], explain: 'am → was.' },
    { type: 'fix', q: 'Corrige: "She said she will help us."', answers: ['She said she would help us.', "She said she'd help us.", 'She said she would help us'], explain: 'will → would.' },
    { type: 'translate', dir: 'es-en', q: 'Dijo que la reunión había sido cancelada.', answers: ['She said the meeting had been canceled', 'He said the meeting had been canceled', 'She said that the meeting had been canceled', 'She said the meeting had been cancelled'], explain: 'Past Perfect pasivo.' },
    { type: 'order', words: ['said', 'he', 'would', 'he', 'help'], answer: 'he said he would help', explain: 'will → would.' }
  ],
  summary: {
    rules: ['Presente → pasado; pasado / Present Perfect → Past Perfect.', 'will → would; can → could; may → might; must → had to.', 'had, would, could, should, might no cambian.'],
    avoid: ['Mantener will / can después de said.', 'Retroceder had o should.'],
    remember: 'Cada tiempo da un paso atrás.'
  },
  sources: [
    { name: 'Wikipedia — Sequence of tenses (English)', url: 'https://en.wikipedia.org/wiki/Sequence_of_tenses' },
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' }
  ],
  verification: 'Tabla de retroceso de tiempos y modales revisada con las descripciones de la concordancia de tiempos y del estilo indirecto. El uso opcional del retroceso (pasado simple y must) se indica como variación aceptada. Transcripciones pendientes de contraste entrada por entrada.'
};
