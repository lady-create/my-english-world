export default {
  id: 'B2-019',
  objective: 'Decidir cuándo la pasiva ayuda y cuándo estorba, y reescribir textos con demasiadas pasivas para que sean claros y directos.',
  learn: [
    'Usa la activa por defecto cuando el agente es conocido e importante: The manager approved the plan.',
    'La pasiva es útil si el agente es desconocido, obvio o irrelevante: My car was stolen.',
    'Evita pasivas que esconden responsabilidad ("Mistakes were made") cuando la claridad importa.',
    'Evita cadenas largas: It was decided that the report should be sent… → We decided to send the report…'
  ],
  realLife: 'Para escribir correos, informes y textos claros, y para detectar cuando alguien usa la pasiva para evitar culpas.',
  prereq: ['B2-018 The Passive in Academic Writing', 'B1-037 When to Use the Passive', 'B2-011 It Is Said That...'],
  sections: [
    { type: 'grammar', title: '1. ¿Activa o pasiva?', html: `
<table class="t"><tr><th>Situación</th><th>Mejor opción</th><th>Ejemplo</th></tr>
<tr><td>Agente conocido e importante</td><td>Activa</td><td><i>Our team <b>designed</b> the new app.</i></td></tr>
<tr><td>Agente desconocido</td><td>Pasiva</td><td><i>The museum <b>was robbed</b> last night.</i></td></tr>
<tr><td>Agente obvio</td><td>Pasiva</td><td><i>The suspect <b>was arrested</b>.</i> (la policía)</td></tr>
<tr><td>Mantener el tema de un párrafo</td><td>Pasiva</td><td><i>The bridge is 200 years old. It <b>was built</b> by…</i></td></tr>
<tr><td>Asumir responsabilidad</td><td>Activa</td><td><i><b>I made</b> a mistake.</i> (no <i>A mistake was made</i>)</td></tr></table>` },
    { type: 'grammar', title: '2. Cómo reescribir', html: `
<div class="card inner"><p><b>Antes (demasiada pasiva):</b><br><i>It was decided by the committee that the event would be postponed. Participants will be informed by email, and refunds will be given.</i></p>
<p><b>Después (más claro):</b><br><i>The committee decided to postpone the event. We will email all participants and give them a refund.</i></p></div>
<p><b>Pasos:</b> 1) Busca <i>be + participio</i>. 2) Pregunta "¿quién lo hace?". 3) Si la respuesta importa, conviértelo en sujeto. 4) Elimina frases vacías como <i>It was decided that</i>.</p>
<p><b>"Mistakes were made"</b> es un ejemplo famoso de pasiva que evita decir quién se equivocó. Úsala con cuidado: puede sonar a excusa.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'clear', es: 'claro', sounds: 'KLÍR', ipa: 'ˈklɪr', ex: 'Make your writing clear.', exEs: 'Haz que tu escritura sea clara.', notes: '' },
      { en: 'wordy', es: 'con demasiadas palabras', sounds: 'UÉR-di', ipa: 'ˈwərdi', ex: 'This sentence is too wordy.', exEs: 'Esta oración tiene demasiadas palabras.', notes: '' },
      { en: 'take responsibility', es: 'asumir la responsabilidad', sounds: 'teik ris-pon-si-BÍ-li-ti', ipa: 'ˈteɪk rɪˌspɑnsəˈbɪləti', ex: 'A good leader takes responsibility.', exEs: 'Un buen líder asume la responsabilidad.', notes: '' },
      { en: 'avoid blame', es: 'evitar la culpa', sounds: 'a-VÓID BLÉIM', ipa: 'əˈvɔɪd ˈbleɪm', ex: 'He used the passive to avoid blame.', exEs: 'Usó la pasiva para evitar la culpa.', notes: '' },
      { en: 'postpone', es: 'posponer, aplazar', sounds: 'poust-PÓUN', ipa: 'poʊstˈpoʊn', ex: 'They postponed the meeting.', exEs: 'Aplazaron la reunión.', notes: '' },
      { en: 'committee', es: 'comité', sounds: 'ko-MÍ-ti', ipa: 'kəˈmɪti', ex: 'The committee approved it.', exEs: 'El comité lo aprobó.', notes: 'Fuerza en MI.' },
      { en: 'agent', es: 'agente (quien hace la acción)', sounds: 'ÉI-yent', ipa: 'ˈeɪdʒənt', ex: 'In "built by Ana", Ana is the agent.', exEs: 'En "construido por Ana", Ana es el agente.', notes: '' },
      { en: 'rewrite', es: 'reescribir', sounds: 'rii-RÁIT', ipa: 'riˈraɪt', ex: 'Rewrite the sentence in the active voice.', exEs: 'Reescribe la oración en voz activa.', notes: '' },
      { en: 'straightforward', es: 'directo, sencillo', sounds: 'streit-FÓR-uord', ipa: 'ˌstreɪtˈfɔrwərd', ex: 'Keep your emails straightforward.', exEs: 'Mantén tus correos directos.', notes: '' },
      { en: 'vague', es: 'vago, impreciso', sounds: 'VÉIG', ipa: 'ˈveɪɡ', ex: 'The answer was vague.', exEs: 'La respuesta fue vaga.', notes: '' },
      { en: 'readable', es: 'fácil de leer', sounds: 'RÍI-da-bel', ipa: 'ˈridəbəl', ex: 'Short sentences are more readable.', exEs: 'Las oraciones cortas son más fáciles de leer.', notes: '' },
      { en: 'style guide', es: 'guía de estilo', sounds: 'STÁIL gaid', ipa: 'ˈstaɪl ˌɡaɪd', ex: 'Check the style guide.', exEs: 'Revisa la guía de estilo.', notes: '' }
    ] },
    { type: 'pron', title: '4. Contraste de acento', html: `<p>En la activa, la fuerza cae en el sujeto y el verbo: <i><b>I</b> made a <b>MIS</b>take.</i> En la pasiva, cae en el participio: <i>Mistakes were <b>MADE</b>.</i> Practica <i>committee</i> /kəˈmɪti/ y <i>postpone</i> /poʊstˈpoʊn/.</p>`,
      items: [{ en: 'I made a mistake.', ipa: 'aɪ ˈmeɪd ə mɪˈsteɪk' }, { en: 'Mistakes were made.', ipa: 'mɪˈsteɪks wər ˈmeɪd' }, { en: 'committee', ipa: 'kəˈmɪti' }, { en: 'straightforward', ipa: 'ˌstreɪtˈfɔrwərd' }] },
    { type: 'secrets', items: [
      { t: 'La pasiva no es "incorrecta"', d: 'Algunas guías dicen "evita la pasiva", pero los buenos escritores la usan cuando tiene sentido. El problema es el exceso, no la estructura.' },
      { t: 'Detectar excusas', d: 'En comunicados de empresas o políticos, frases como "errors were made" o "the decision was taken" a veces esconden quién fue responsable. Pregúntate: ¿por quién?' },
      { t: 'Truco "by zombies"', d: 'Un truco popular entre profesores de escritura: si puedes añadir "by zombies" después del verbo y la oración tiene sentido, es pasiva. "The report was written (by zombies)."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: revisando un correo', lines: [
      { who: 'Editor', en: "Your email is fine, but it's a bit wordy. Look: 'It was decided that the meeting would be moved.'", es: 'Tu correo está bien, pero tiene demasiadas palabras. Mira: "Se decidió que la reunión sería cambiada".' },
      { who: 'Nico', en: "What's wrong with it?", es: '¿Qué tiene de malo?' },
      { who: 'Editor', en: "Who decided? If it was you, say 'We moved the meeting to Thursday.'", es: '¿Quién decidió? Si fuiste tú, di: "Pasamos la reunión al jueves".' },
      { who: 'Nico', en: "And 'Mistakes were made in the invoice'?", es: '¿Y "Se cometieron errores en la factura"?' },
      { who: 'Editor', en: "That sounds like you're avoiding blame. Try 'I made a mistake in the invoice. Here's the corrected version.'", es: 'Eso suena a que evitas la culpa. Prueba con: "Cometí un error en la factura. Aquí está la versión corregida".' },
      { who: 'Nico', en: "Much more straightforward. Thanks!", es: 'Mucho más directo. ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Qué oración es mejor en un correo donde tú cometiste el error?', options: ['I made a mistake in the report.', 'A mistake was made in the report.', 'The report was mistaken by someone.'], answer: 0, explain: 'Activa = asumes la responsabilidad.' },
    { type: 'mc', q: '¿En qué caso la pasiva es la mejor opción?', options: ['My phone was stolen. (no sé quién fue)', 'The cake was eaten by me.', 'The decision was made by our boss, María.'], answer: 0, explain: 'Agente desconocido.' },
    { type: 'mc', q: 'Reescribe más claro: "It was decided by the board that prices would be raised."', options: ['The board decided to raise prices.', 'Prices were decided to be raised.', 'It was the board deciding prices raising.'], answer: 0, explain: 'Agente como sujeto.' },
    { type: 'fill', q: 'They ___ the meeting until Friday. (aplazaron)', answers: ['postponed'], explain: 'postpone.' },
    { type: 'fill', q: 'This sentence is too ___ . (con demasiadas palabras)', answers: ['wordy'], explain: 'wordy.' },
    { type: 'fill', q: 'A good leader takes ___ . (responsabilidad)', answers: ['responsibility'], explain: 'take responsibility.' },
    { type: 'match', pairs: [['vague', 'impreciso'], ['readable', 'fácil de leer'], ['straightforward', 'directo'], ['committee', 'comité']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Reescribe en activa: "The new app was designed by our team."', answers: ['Our team designed the new app.'], explain: 'Agente → sujeto.' },
    { type: 'translate', dir: 'es-en', q: 'Cometí un error en la factura.', answers: ['I made a mistake in the invoice', 'I made a mistake on the invoice', 'I made an error in the invoice'], explain: 'Activa.' },
    { type: 'speak', say: 'I made a mistake. Here is the corrected version.', es: 'Tono claro y responsable.' },
    { type: 'write', q: 'Reescribe este aviso para que sea claro y directo (máximo 3 oraciones): "It has been decided by the management that the office will be closed on Friday. Employees are requested to take their laptops home. Questions can be sent to HR."', model: "Management has decided to close the office on Friday. Please take your laptop home. If you have any questions, contact HR.", checklist: ['Agentes como sujetos', 'Sin frases vacías como "It has been decided"', 'Oraciones cortas y claras'] }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es una pasiva útil (agente obvio)?', options: ['The suspect was arrested last night.', 'The letter was written by me yesterday.', 'The song was sung by my sister at my party.'], answer: 0, explain: 'La policía es obvia.' },
    { type: 'mc', q: '"Mistakes were made" suele criticarse porque…', options: ['no dice quién se equivocó', 'es gramaticalmente incorrecta', 'es demasiado informal'], answer: 0, explain: 'Esconde la responsabilidad.' },
    { type: 'mc', q: '"The bridge is 200 years old. It was built by Italian engineers." La pasiva aquí sirve para…', options: ['mantener el tema (el puente)', 'esconder al culpable', 'sonar informal'], answer: 0, explain: 'Continuidad del tema.' },
    { type: 'mc', q: 'Según la unidad, la pasiva es…', options: ['útil en su lugar, pero problemática en exceso', 'siempre incorrecta', 'obligatoria en correos'], answer: 0, explain: 'El problema es el exceso.' },
    { type: 'listen', say: 'The committee decided to postpone the event.', options: ['The committee decided to postpone the event.', 'It was decided to postpone the event.', 'The committee decided to cancel the event.'], answer: 0, explain: 'Activa, postpone.' },
    { type: 'fill', q: 'In "written by Ana", Ana is the ___ . (agente)', answers: ['agent'], explain: 'agent.' },
    { type: 'fill', q: 'The answer was too ___ ; I didn\'t understand it. (vaga)', answers: ['vague'], explain: 'vague.' },
    { type: 'fix', q: 'Reescribe en activa: "The invoice was sent by our accountant."', answers: ['Our accountant sent the invoice.'], explain: 'Agente → sujeto.' },
    { type: 'translate', dir: 'es-en', q: 'El comité aprobó el plan.', answers: ['The committee approved the plan'], explain: 'Activa.' },
    { type: 'order', words: ['decided', 'We', 'move', 'to', 'the', 'meeting'], answer: 'We decided to move the meeting', explain: 'Activa clara.' }
  ],
  summary: {
    rules: ['Activa por defecto si el agente importa.', 'Pasiva si el agente es desconocido, obvio o irrelevante.', 'Pasiva para mantener el tema del párrafo.'],
    avoid: ['Cadenas como "It was decided that…".', 'Pasivas que esconden responsabilidad.', 'Pensar que la pasiva es siempre mala.'],
    remember: 'Pregunta siempre: ¿por quién?'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (style advice)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Mistakes were made', url: 'https://en.wikipedia.org/wiki/Mistakes_were_made' }
  ],
  verification: 'Consejos de estilo sobre la pasiva (Strunk, Orwell y las críticas a esos consejos) revisados con el artículo sobre la voz pasiva inglesa; el uso evasivo de "Mistakes were made", con el artículo correspondiente. El truco "by zombies" se presenta como recurso didáctico popular. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
