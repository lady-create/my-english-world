export default {
  id: 'B2-001',
  objective: 'Usar el tercer condicional (If + past perfect, would have + participio) para hablar de situaciones pasadas que no ocurrieron y de sus consecuencias imaginarias.',
  learn: [
    'Forma: If + had + participio, would have + participio: If I had left earlier, I would have caught the train.',
    'Habla del pasado irreal: lo que pasó fue lo contrario (no salí temprano, perdí el tren).',
    'También con could have (posibilidad/capacidad) y might have (posibilidad incierta): If you had asked, I could have helped.',
    'Contracciones habladas: If I\'d known, I\'d have come. ¡Ojo! El primer \'d = had; el segundo \'d = would.'
  ],
  realLife: 'Para reflexionar sobre decisiones, explicar errores en el trabajo, contar anécdotas con "¿y si…?" y expresar alivio o arrepentimiento.',
  prereq: ['B1-024 Second Conditional', 'B1-006 Past Perfect', 'B1-025 First or Second?'],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<table class="t"><tr><th>Condición (if)</th><th>Resultado</th></tr>
<tr><td><i>If I <b>had studied</b> more,</i></td><td><i>I <b>would have passed</b>.</i></td></tr>
<tr><td><i>If she <b>hadn't missed</b> the bus,</i></td><td><i>she <b>wouldn't have been</b> late.</i></td></tr>
<tr><td><i>If we <b>had known</b>,</i></td><td><i>we <b>could have helped</b>.</i></td></tr>
<tr><td><i>If it <b>had rained</b>,</i></td><td><i>they <b>might have canceled</b> the match.</i></td></tr></table>
<div class="card inner"><p>La realidad es la contraria: <i>If I had studied more, I would have passed</i> → <b>No estudié lo suficiente y no aprobé.</b></p>
<p>Puedes invertir el orden (sin coma): <i>I would have passed if I had studied more.</i></p></div>` },
    { type: 'grammar', title: '2. Errores típicos y contracciones', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>If I would have known…</i></td><td><i>If I <b>had</b> known…</i> (nunca would en la parte del if)</td></tr>
<tr><td><i>…I would had come.</i></td><td><i>…I would <b>have</b> come.</i></td></tr>
<tr><td><i>If I knew, I would have come.</i> (pasado)</td><td><i>If I <b>had known</b>, I would have come.</i></td></tr></table>
<div class="card inner"><p><b>En el habla:</b> <i>If I'd known, I'd have come.</i> → "if aid NÓUN, aid-av KÁM". <i>would have</i> suena /ˈwʊdəv/ ("wúd-ov"), y <i>wouldn't have</i> /ˈwʊdənəv/ ("wúd-n-ov").</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'miss (a train)', es: 'perder (un tren)', sounds: 'MÍS', ipa: 'ˈmɪs', ex: 'I missed the last train.', exEs: 'Perdí el último tren.', notes: '' },
      { en: 'on time', es: 'a tiempo', sounds: 'on TÁIM', ipa: 'ɑn ˈtaɪm', ex: 'We would have arrived on time.', exEs: 'Habríamos llegado a tiempo.', notes: '' },
      { en: 'warn', es: 'advertir, avisar', sounds: 'UÓRN', ipa: 'ˈwɔrn', ex: 'If you had warned me, I would have prepared.', exEs: 'Si me hubieras avisado, me habría preparado.', notes: '' },
      { en: 'take the job', es: 'aceptar el trabajo', sounds: 'teik da YÓB', ipa: 'ˌteɪk ðə ˈdʒɑb', ex: 'If I had taken the job, I would have moved.', exEs: 'Si hubiera aceptado el trabajo, me habría mudado.', notes: '' },
      { en: 'turn out', es: 'resultar', sounds: 'tern ÁUT', ipa: 'ˌtərn ˈaʊt', ex: 'It turned out well.', exEs: 'Resultó bien.', notes: '' },
      { en: 'by chance', es: 'por casualidad', sounds: 'bai CHÁNS', ipa: 'baɪ ˈtʃæns', ex: 'We met by chance.', exEs: 'Nos conocimos por casualidad.', notes: '' },
      { en: 'avoid', es: 'evitar', sounds: 'a-VÓID', ipa: 'əˈvɔɪd', ex: 'We could have avoided the problem.', exEs: 'Podríamos haber evitado el problema.', notes: '' },
      { en: 'backup', es: 'copia de seguridad', sounds: 'BÁK-ap', ipa: 'ˈbækˌʌp', ex: 'If I had made a backup, I wouldn\'t have lost my files.', exEs: 'Si hubiera hecho una copia, no habría perdido mis archivos.', notes: '' },
      { en: 'forecast', es: 'pronóstico', sounds: 'FÓR-kast', ipa: 'ˈfɔrˌkæst', ex: 'If I had checked the forecast…', exEs: 'Si hubiera mirado el pronóstico…', notes: '' },
      { en: 'relieved', es: 'aliviado', sounds: 'ri-LÍIVD', ipa: 'rɪˈlivd', ex: "I'm relieved I didn't go.", exEs: 'Me alivia no haber ido.', notes: '' },
      { en: 'what if…?', es: '¿y si…?', sounds: 'uat ÍF', ipa: 'ˈwʌt ˈɪf', ex: 'What if we had stayed?', exEs: '¿Y si nos hubiéramos quedado?', notes: '' },
      { en: 'consequence', es: 'consecuencia', sounds: 'KÓN-si-kuens', ipa: 'ˈkɑnsəˌkwɛns', ex: 'Every decision has consequences.', exEs: 'Toda decisión tiene consecuencias.', notes: '' }
    ] },
    { type: 'pron', title: '4. would have = "wúd-ov"', html: `<p>En el habla natural, <i>have</i> se reduce a /əv/: <i>would have</i> /ˈwʊdəv/, <i>could have</i> /ˈkʊdəv/, <i>might have</i> /ˈmaɪtəv/. Por eso algunos nativos escriben mal "would of". ¡Tú escribe siempre <b>have</b>!</p>`,
      items: [{ en: 'If I had known, I would have come.', ipa: 'ɪf aɪ həd ˈnoʊn aɪ ˈwʊdəv ˈkʌm' }, { en: "If I'd known, I'd have come.", ipa: 'ɪf aɪd ˈnoʊn aɪd əv ˈkʌm' }, { en: 'We could have helped.', ipa: 'wi ˈkʊdəv ˈhɛlpt' }, { en: 'consequence', ipa: 'ˈkɑnsəˌkwɛns' }] },
    { type: 'secrets', items: [
      { t: '"Would of" no existe', d: 'Los nativos a veces escriben "would of" porque suena igual que "would\'ve". Es un error: la forma correcta es would have.' },
      { t: 'El \'d doble', d: 'En "If I\'d known, I\'d have come", el primer \'d es had y el segundo would. Pista: tras if casi siempre es had.' },
      { t: 'Para suavizar críticas', d: '"If you had told me earlier, I could have helped" es una forma educada de decir "deberías habérmelo dicho antes".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un viaje complicado', lines: [
      { who: 'Friend', en: 'How was your trip to the mountains?', es: '¿Qué tal tu viaje a la montaña?' },
      { who: 'You', en: "Terrible! It rained all weekend. If I had checked the forecast, I wouldn't have gone.", es: '¡Terrible! Llovió todo el fin de semana. Si hubiera mirado el pronóstico, no habría ido.' },
      { who: 'Friend', en: "Oh no. And did you get there on time?", es: 'Ay, no. ¿Y llegaste a tiempo?' },
      { who: 'You', en: "No, I missed the bus. If I'd left ten minutes earlier, I would have caught it.", es: 'No, perdí el bus. Si hubiera salido diez minutos antes, lo habría alcanzado.' },
      { who: 'Friend', en: "You should have called me. I could have taken you in my car.", es: 'Deberías haberme llamado. Te podría haber llevado en mi carro.' },
      { who: 'You', en: "If I'd known you were free, I would have asked!", es: '¡Si hubiera sabido que estabas libre, te lo habría pedido!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"If I had studied, I would have passed." ¿Qué pasó en realidad?', options: ['No estudié y no aprobé.', 'Estudié y aprobé.', 'Voy a estudiar.'], answer: 0, explain: 'Pasado irreal: lo contrario.' },
    { type: 'mc', q: 'If she ___ the bus, she wouldn\'t have been late.', options: ['had caught', 'would catch', 'caught'], answer: 0, explain: 'If + past perfect.' },
    { type: 'mc', q: 'En "If I\'d known, I\'d have come", el primer \'d es…', options: ['had', 'would', 'did'], answer: 0, explain: 'Tras if → had.' },
    { type: 'fill', q: 'If you had asked, I could ___ helped.', answers: ['have'], explain: 'could have + participio.' },
    { type: 'fill', q: 'If I had made a ___ , I wouldn\'t have lost my files. (copia de seguridad)', answers: ['backup'], explain: 'backup.' },
    { type: 'fill', q: 'If we ___ known, we would have come. (had/would)', answers: ['had'], explain: 'If + had.' },
    { type: 'match', pairs: [['warn', 'advertir'], ['avoid', 'evitar'], ['turn out', 'resultar'], ['by chance', 'por casualidad']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "If I would have known, I would have come."', answers: ['If I had known, I would have come.', "If I'd known, I would have come.", "If I had known, I'd have come."], explain: 'Nunca would tras if.' },
    { type: 'translate', dir: 'es-en', q: 'Si hubiera salido antes, habría alcanzado el tren.', answers: ['If I had left earlier, I would have caught the train', "If I'd left earlier, I would have caught the train", "If I had left earlier, I'd have caught the train", "If I'd left earlier, I'd have caught the train"], explain: 'Tercer condicional.' },
    { type: 'speak', say: "If I'd left ten minutes earlier, I would have caught the bus.", es: 'Pronuncia "wúd-ov".' },
    { type: 'write', q: 'Escribe 3 oraciones sobre decisiones de tu pasado con el tercer condicional (una con would have, una con could have y una con might have).', model: "If I hadn't studied English, I wouldn't have got my current job. If I had saved more money, I could have traveled to Europe last year. If I had stayed in my hometown, I might have opened my own business.", checklist: ['If + had + participio', 'would/could/might have + participio', 'Cada oración tiene sentido de pasado irreal'] }
  ],
  test: [
    { type: 'mc', q: 'I ___ you if I had seen you.', options: ['would have greeted', 'would greet', 'had greeted'], answer: 0, explain: 'Resultado: would have + participio.' },
    { type: 'mc', q: 'If it ___ , they might have canceled the match.', options: ['had rained', 'rained', 'would rain'], answer: 0, explain: 'If + past perfect.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['If we had left earlier, we would have arrived on time.', 'If we left earlier, we would have arrived on time.', 'If we would leave earlier, we arrived on time.'], answer: 0, explain: 'Tercer condicional completo.' },
    { type: 'mc', q: '"would have" en el habla suena…', options: ['/ˈwʊdəv/', '/wʊd hæv/ siempre fuerte'], answer: 0, explain: 'Forma reducida.' },
    { type: 'listen', say: "If I'd known you were free, I would have asked.", options: ["If I'd known you were free, I would have asked.", "If I knew you were free, I would ask.", "If I'd known you were busy, I wouldn't have asked."], answer: 0, explain: "I'd known / would have asked." },
    { type: 'fill', q: 'If she hadn\'t warned us, we wouldn\'t ___ avoided the problem.', answers: ['have'], explain: "wouldn't have." },
    { type: 'fill', q: 'Every decision has ___ . (consecuencias)', answers: ['consequences'], explain: 'consequences.' },
    { type: 'fix', q: 'Corrige: "If I had more time yesterday, I would have finished."', answers: ['If I had had more time yesterday, I would have finished.', "If I'd had more time yesterday, I would have finished.", "If I had had more time yesterday, I'd have finished."], explain: 'Pasado → had had.' },
    { type: 'translate', dir: 'es-en', q: 'Si me lo hubieras dicho, te podría haber ayudado.', answers: ['If you had told me, I could have helped you', "If you'd told me, I could have helped you", 'If you had told me, I could have helped'], explain: 'could have.' },
    { type: 'order', words: ['known', 'had', 'I', 'If', 'have', 'would', 'I', 'come'], answer: 'If I had known I would have come', explain: 'Tercer condicional.' }
  ],
  summary: {
    rules: ['If + had + participio, would/could/might have + participio.', 'Habla del pasado irreal (pasó lo contrario).', "If I'd = If I had; I'd have = I would have."],
    avoid: ['would después de if.', 'would had / would of.', 'Pasado simple en vez de past perfect.'],
    remember: 'Escribe "would have", aunque suene "wúd-ov".'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences (third conditional)', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Wikipedia — Weak and strong forms in English', url: 'https://en.wikipedia.org/wiki/Weak_and_strong_forms_in_English' }
  ],
  verification: 'Forma y significado del tercer condicional revisados con el artículo sobre oraciones condicionales; reducción de have a /əv/ según el artículo sobre formas débiles. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
