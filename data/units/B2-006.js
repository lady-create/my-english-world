export default {
  id: 'B2-006',
  objective: 'Usar la inversión condicional (Had I known…, Were I…, Should you…) para sonar más formal, sin if.',
  learn: [
    'Tercer condicional sin if: Had + sujeto + participio: Had I known, I would have called. (= If I had known)',
    'Segundo condicional formal: Were + sujeto (+ to + verbo): Were I in your position, I would accept. (= If I were)',
    'Primer condicional formal: Should + sujeto + verbo: Should you need help, call us. (= If you need help)',
    'Negativo: Had I not…, Were it not for…, Should you not… (nunca contraído: ✗ Hadn\'t I known).'
  ],
  realLife: 'Para escribir correos formales, entender contratos y avisos ("Should you have any questions…") y dar un tono elegante en presentaciones.',
  prereq: ['B2-001 Third Conditional', 'B1-024 Second Conditional', 'B1-022 First Conditional'],
  sections: [
    { type: 'grammar', title: '1. Tres inversiones', html: `
<table class="t"><tr><th>Normal</th><th>Con inversión (formal)</th></tr>
<tr><td><i>If I had known,</i> I would have called.</td><td><i><b>Had I known</b>,</i> I would have called.</td></tr>
<tr><td><i>If I were you,</i> I would accept.</td><td><i><b>Were I</b> you,</i> I would accept.</td></tr>
<tr><td><i>If he were to resign,</i> we'd need a new manager.</td><td><i><b>Were he to</b> resign,</i> we'd need a new manager.</td></tr>
<tr><td><i>If you need help,</i> call us.</td><td><i><b>Should you need</b> help,</i> call us.</td></tr></table>
<div class="card inner"><p>Se quita <b>if</b> y el auxiliar (<i>had, were, should</i>) pasa delante del sujeto, como en una pregunta. El significado no cambia; solo el tono, que se vuelve más formal o literario.</p></div>` },
    { type: 'grammar', title: '2. Negativos y errores', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>Hadn't I known…</i></td><td><i><b>Had I not</b> known…</i></td></tr>
<tr><td><i>If had I known…</i></td><td><i>Had I known…</i> (sin if)</td></tr>
<tr><td><i>Did I know, I would…</i></td><td><i>Were I to know…</i> / <i>If I knew…</i> (no se invierte con did)</td></tr></table>
<div class="card inner"><p>Expresión fija muy útil: <i><b>Were it not for</b> your help, I would have failed.</i> / <i><b>Had it not been for</b> the rain, we would have won.</i> (= de no ser por…)</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'should you need', es: 'si necesitara(s)', sounds: 'shud yu NÍID', ipa: 'ʃəd ju ˈnid', ex: 'Should you need anything, let me know.', exEs: 'Si necesita algo, avíseme.', notes: '' },
      { en: 'had I known', es: 'de haberlo sabido', sounds: 'jad ai NÓUN', ipa: 'həd aɪ ˈnoʊn', ex: 'Had I known, I would have come.', exEs: 'De haberlo sabido, habría venido.', notes: '' },
      { en: 'were it not for', es: 'si no fuera por', sounds: 'uer it NÓT for', ipa: 'wər ɪt ˈnɑt fɔr', ex: 'Were it not for you, I would be lost.', exEs: 'Si no fuera por ti, estaría perdido.', notes: '' },
      { en: 'resign', es: 'renunciar (a un cargo)', sounds: 'ri-SÁIN', ipa: 'rɪˈzaɪn', ex: 'Were she to resign, who would replace her?', exEs: 'Si ella renunciara, ¿quién la reemplazaría?', notes: 'La g es muda.' },
      { en: 'hesitate', es: 'dudar, vacilar', sounds: 'JÉ-si-teit', ipa: 'ˈhɛzəˌteɪt', ex: "Please don't hesitate to contact us.", exEs: 'No dude en contactarnos.', notes: '' },
      { en: 'query', es: 'consulta', sounds: 'KUÍ-ri', ipa: 'ˈkwɪri', ex: 'Should you have any queries, email us.', exEs: 'Si tiene alguna consulta, escríbanos.', notes: '' },
      { en: 'position', es: 'posición, situación; puesto', sounds: 'po-SÍ-shon', ipa: 'pəˈzɪʃən', ex: 'Were I in your position…', exEs: 'Si yo estuviera en tu situación…', notes: '' },
      { en: 'circumstances', es: 'circunstancias', sounds: 'SÉR-kom-stan-sis', ipa: 'ˈsərkəmˌstænsəz', ex: 'Under different circumstances, I would agree.', exEs: 'En otras circunstancias, estaría de acuerdo.', notes: '' },
      { en: 'arise', es: 'surgir', sounds: 'a-RÁIZ', ipa: 'əˈraɪz', ex: 'Should any problems arise, call me.', exEs: 'Si surge algún problema, llámame.', notes: '' },
      { en: 'accept', es: 'aceptar', sounds: 'ak-SÉPT', ipa: 'əkˈsɛpt', ex: 'Were I you, I would accept the offer.', exEs: 'Yo que tú, aceptaría la oferta.', notes: '' },
      { en: 'assistance', es: 'ayuda, asistencia', sounds: 'a-SÍS-tans', ipa: 'əˈsɪstəns', ex: 'Should you require assistance…', exEs: 'Si requiere asistencia…', notes: 'Formal.' },
      { en: 'require', es: 'requerir', sounds: 'ri-KUÁIR', ipa: 'rɪˈkwaɪər', ex: 'Should you require further information…', exEs: 'Si requiere más información…', notes: '' }
    ] },
    { type: 'pron', title: '4. Ritmo de la inversión', html: `<p>En la inversión, el auxiliar suele ir débil y la fuerza cae en el verbo principal: <i>Had I <b>KNOWN</b></i> /həd aɪ ˈnoʊn/, <i>Should you <b>NEED</b></i> /ʃəd ju ˈnid/. Haz una pequeña pausa (la coma) antes del resultado. Cuidado con <i>resign</i> /rɪˈzaɪn/ (la g no suena).</p>`,
      items: [{ en: 'Had I known, I would have called.', ipa: 'həd aɪ ˈnoʊn aɪ ˈwʊdəv ˈkɔld' }, { en: 'Should you need help, call us.', ipa: 'ʃəd ju ˈnid ˈhɛlp ˈkɔl ʌs' }, { en: 'resign', ipa: 'rɪˈzaɪn' }, { en: 'circumstances', ipa: 'ˈsərkəmˌstænsəz' }] },
    { type: 'secrets', items: [
      { t: 'La firma de los correos formales', d: '"Should you have any questions, please do not hesitate to contact me" es una de las frases de cierre más comunes en correos de trabajo.' },
      { t: 'No exageres', d: 'En una charla con amigos, "Had I known…" puede sonar teatral. Úsalo en escritos, discursos o con humor.' },
      { t: 'Should no es "debería" aquí', d: 'En "Should you need help", should solo marca la condición (= if). No tiene sentido de obligación.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: atención al cliente', lines: [
      { who: 'Agent', en: "Good morning. Your new internet plan starts on Monday.", es: 'Buenos días. Su nuevo plan de internet empieza el lunes.' },
      { who: 'Client', en: "Great. Had I known it was so cheap, I would have changed months ago.", es: 'Genial. De haber sabido que era tan barato, me habría cambiado hace meses.' },
      { who: 'Agent', en: "Should you experience any problems, please call this number.", es: 'Si experimenta algún problema, llame a este número.' },
      { who: 'Client', en: "And were I to cancel, would I pay a fee?", es: 'Y si cancelara, ¿pagaría una penalidad?' },
      { who: 'Agent', en: "Only in the first three months. Should you have any other queries, don't hesitate to ask.", es: 'Solo en los primeros tres meses. Si tiene otra consulta, no dude en preguntar.' },
      { who: 'Client', en: "Thank you. Were it not for your help, I'd still be confused!", es: 'Gracias. ¡Si no fuera por su ayuda, todavía estaría confundido!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ I known, I would have helped you.', options: ['Had', 'If', 'Did'], answer: 0, explain: 'Inversión del tercer condicional.' },
    { type: 'mc', q: '___ you need assistance, press the red button.', options: ['Should', 'Would', 'Had'], answer: 0, explain: 'Should = if (primer condicional).' },
    { type: 'mc', q: '"Were I you, I would accept." = …', options: ['If I were you, I would accept.', 'If I had been you, I would have accepted.', 'When I am you, I accept.'], answer: 0, explain: 'Were I = If I were.' },
    { type: 'fill', q: '___ it not for your help, I would have failed.', answers: ['Were'], explain: 'Were it not for…' },
    { type: 'fill', q: 'Had I ___ known, I wouldn\'t have said it. (negativo)', answers: ['not'], explain: 'Had I not…' },
    { type: 'fill', q: "Please don't ___ to contact us. (dudar)", answers: ['hesitate'], explain: 'hesitate.' },
    { type: 'match', pairs: [['query', 'consulta'], ['arise', 'surgir'], ['resign', 'renunciar'], ['require', 'requerir']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Hadn\'t I missed the bus, I would have arrived on time."', answers: ['Had I not missed the bus, I would have arrived on time.', "If I hadn't missed the bus, I would have arrived on time."], explain: 'Negativo: Had I not…' },
    { type: 'translate', dir: 'es-en', q: 'De haberlo sabido, habría venido. (sin if)', answers: ['Had I known, I would have come', "Had I known, I'd have come"], explain: 'Had I known.' },
    { type: 'speak', say: 'Should you have any questions, please do not hesitate to contact me.', es: 'Cierre formal de correo.' },
    { type: 'write', q: 'Reescribe este final de correo con dos inversiones: "If you need more information, write to me. If I had received your message earlier, I would have answered sooner."', model: "Should you need more information, please write to me. Had I received your message earlier, I would have answered sooner.", checklist: ['Should + sujeto + verbo', 'Had + sujeto + participio', 'Sin if'] }
  ],
  test: [
    { type: 'mc', q: '___ any problems arise, contact the manager.', options: ['Should', 'Had', 'Were'], answer: 0, explain: 'Should + verbo base.' },
    { type: 'mc', q: 'Were she ___ resign, the company would struggle.', options: ['to', 'for', 'had'], answer: 0, explain: 'Were + sujeto + to + verbo.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Had it not been for the rain, we would have won.', "Hadn't it been for the rain, we would have won.", 'If had it not been for the rain, we would have won.'], answer: 0, explain: 'Had it not been for…' },
    { type: 'mc', q: 'En "Should you need help, call us", should significa…', options: ['si (condición)', 'deberías (obligación)'], answer: 0, explain: 'Marca condición.' },
    { type: 'listen', say: 'Had I known, I would have called you.', options: ['Had I known, I would have called you.', 'If I know, I will call you.', 'Had I known, I would have told you.'], answer: 0, explain: 'Had I known … called.' },
    { type: 'fill', q: 'Should you ___ further information, please call. (requerir)', answers: ['require', 'need'], explain: 'require / need.' },
    { type: 'fill', q: '___ I in your position, I would talk to her.', answers: ['Were'], explain: 'Were I…' },
    { type: 'fix', q: 'Corrige: "If had we left earlier, we would have caught the plane."', answers: ['Had we left earlier, we would have caught the plane.', 'If we had left earlier, we would have caught the plane.'], explain: 'Inversión sin if.' },
    { type: 'translate', dir: 'es-en', q: 'Si tiene alguna consulta, no dude en contactarnos. (formal, con should)', answers: ["Should you have any queries, don't hesitate to contact us", 'Should you have any queries, do not hesitate to contact us', "Should you have any questions, don't hesitate to contact us", 'Should you have any questions, do not hesitate to contact us', 'Should you have any queries, please do not hesitate to contact us', 'Should you have any questions, please do not hesitate to contact us'], explain: 'Should you have…' },
    { type: 'order', words: ['you', 'Should', 'help', 'need', 'call', 'us'], answer: 'Should you need help call us', explain: 'Should + sujeto + verbo.' }
  ],
  summary: {
    rules: ['Had I + participio = If I had…', 'Were I (to) = If I were…', 'Should you + verbo = If you…'],
    avoid: ['Contraer el negativo (Hadn\'t I).', 'Dejar if con la inversión.', 'Invertir con did.'],
    remember: 'Inversión = mismo significado, tono más formal.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences (inversion)', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Wikipedia — Inversion (linguistics)', url: 'https://en.wikipedia.org/wiki/Inversion_(linguistics)' }
  ],
  verification: 'Inversión condicional con had, were y should revisada con el artículo sobre oraciones condicionales (ejemplos Had he written, Were she here, Should you feel hungry); el artículo de inversión cubre Had I known y Were we to. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
