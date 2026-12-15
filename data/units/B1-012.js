export default {
  id: 'B1-012',
  objective: 'Reconocer y usar el Future Perfect (will have + participio) para decir que algo estará terminado antes de un momento del futuro.',
  learn: [
    'Forma: will have + participio: By Friday, I\'ll have finished the project.',
    'Idea clave: mirar desde el futuro hacia atrás: en ese momento, la acción ya estará hecha.',
    'Casi siempre con "by" (para, antes de): by 6 p.m., by next year, by the time you arrive.',
    'Negativa: won\'t have + participio: I won\'t have finished by then.'
  ],
  realLife: 'Para prometer plazos en el trabajo ("I\'ll have sent it by noon"), calcular metas ("By December I\'ll have saved 2,000 soles") y avisar de retrasos ("I won\'t have finished by Monday").',
  prereq: ['B1-011 Future Continuous', 'B1-006 Past Perfect', 'A2-031 Have + Past Participle'],
  sections: [
    { type: 'grammar', title: '1. Forma', html: `
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I/you/she/we/they <b>will have finished</b><br>(<i>I'll have finished</i>)</td><td>She <b>won't have arrived</b> by then.</td><td><b>Will</b> you <b>have finished</b> by six?<br>— Yes, I will. / No, I won't.</td></tr></table>
<p>Es el mismo participio que usas en el Present Perfect y el Past Perfect (<i>done, gone, written, saved</i>).</p>` },
    { type: 'grammar', title: '2. Mirar atrás desde el futuro', html: `
<div class="card inner"><p>Ahora → <b>[la acción termina]</b> → momento futuro (<i>by Friday</i>)</p>
<p><i><b>By Friday</b>, I'<b>ll have finished</b> the report.</i> (El viernes ya habré terminado el informe.)</p>
<p><i>Don't come at 7. We <b>won't have cleaned</b> the house <b>by then</b>.</i></p>
<p><i><b>By the time</b> you get home, I'<b>ll have cooked</b> dinner.</i></p></div>
<p><b>by</b> = no más tarde de, para. Compara: <i>I'll finish <b>by</b> Friday</i> (antes del viernes) / <i>I'll work <b>until</b> Friday</i> (hasta el viernes, sin parar).</p>
<p>⚠️ Después de <i>by the time</i>, <i>when</i> o <i>before</i> se usa <b>presente</b>, no <i>will</i>: <i>By the time you <b>get</b> home</i> (✗ <i>will get</i>).</p>
<p>Equivale a <b>habré / habrás + participio</b>: <i>habré terminado, habremos llegado</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'by (Friday)', es: 'para (el viernes), antes del', sounds: 'bai', ipa: 'baɪ', ex: "I'll have finished by Friday.", exEs: 'Habré terminado para el viernes.', notes: '' },
      { en: 'by then', es: 'para entonces', sounds: 'bai DÉN', ipa: 'baɪ ˈðɛn', ex: "We won't have left by then.", exEs: 'Para entonces no nos habremos ido.', notes: '' },
      { en: 'until', es: 'hasta', sounds: 'an-TÍL', ipa: 'ənˈtɪl', ex: "I'll be here until six.", exEs: 'Estaré aquí hasta las seis.', notes: 'Duración, no plazo.' },
      { en: 'deadline', es: 'fecha límite', sounds: 'DÉD-lain', ipa: 'ˈdɛdˌlaɪn', ex: "I'll have finished before the deadline.", exEs: 'Habré terminado antes de la fecha límite.', notes: '' },
      { en: 'save', es: 'ahorrar', sounds: 'SÉIV', ipa: 'ˈseɪv', ex: "By December, I'll have saved 2,000 soles.", exEs: 'Para diciembre habré ahorrado 2000 soles.', notes: '' },
      { en: 'pay off', es: 'terminar de pagar', sounds: 'pei ÓF', ipa: 'ˌpeɪ ˈɔf', ex: "By 2030, we'll have paid off the loan.", exEs: 'Para 2030 habremos terminado de pagar el préstamo.', notes: '' },
      { en: 'loan', es: 'préstamo', sounds: 'LÓUN', ipa: 'ˈloʊn', ex: 'We have a car loan.', exEs: 'Tenemos un préstamo para el carro.', notes: '' },
      { en: 'graduate', es: 'graduarse', sounds: 'GRÆ-yu-eit', ipa: 'ˈɡrædʒuˌeɪt', ex: "By next July, she'll have graduated.", exEs: 'Para julio del próximo año, se habrá graduado.', notes: '' },
      { en: 'complete', es: 'completar', sounds: 'kom-PLÍIT', ipa: 'kəmˈplit', ex: "You'll have completed ten units by the end of the month.", exEs: 'Habrás completado diez unidades a fin de mes.', notes: '' },
      { en: 'by the end of', es: 'a fines de, al final de', sounds: 'bai di END ov', ipa: 'baɪ ði ˈɛnd əv', ex: 'By the end of the year, I\'ll have read twelve books.', exEs: 'A fin de año habré leído doce libros.', notes: '' },
      { en: 'goal', es: 'meta', sounds: 'GÓUL', ipa: 'ˈɡoʊl', ex: 'My goal is to finish B1 by June.', exEs: 'Mi meta es terminar B1 para junio.', notes: '' },
      { en: 'on time', es: 'a tiempo', sounds: 'on TÁIM', ipa: 'ɑn ˈtaɪm', ex: "Don't worry, it will be ready on time.", exEs: 'Tranquila, estará listo a tiempo.', notes: '' }
    ] },
    { type: 'pron', title: '4. "will have" reducido', html: `<p>En el habla rápida <b>will have</b> se reduce mucho: <i>I'll have</i> /aɪl əv/, casi "ailəv". Por eso a veces se oye como "I'll of". En la escritura siempre es <b>have</b>.</p>`,
      items: [{ en: "I'll have finished by Friday.", ipa: 'aɪl əv ˈfɪnɪʃt baɪ ˈfraɪˌdeɪ' }, { en: "We won't have left by then.", ipa: 'wi ˈwoʊnt əv ˈlɛft baɪ ˈðɛn' }, { en: 'graduate', ipa: 'ˈɡrædʒuˌeɪt' }, { en: 'loan', ipa: 'ˈloʊn' }] },
    { type: 'secrets', items: [
      { t: 'Busca "by"', d: 'Si ves "by + momento futuro" y la acción termina antes de ese momento, piensa en will have + participio.' },
      { t: 'Promesas profesionales', d: '"I\'ll have sent you the file by noon" suena organizado y seguro: das un plazo claro.' },
      { t: 'Metas que motivan', d: 'Escribe tus metas así: "By June, I\'ll have finished B1." Practicas la gramática y te comprometes.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: plazos de un proyecto', lines: [
      { who: 'Manager', en: 'When will the presentation be ready?', es: '¿Cuándo estará lista la presentación?' },
      { who: 'You', en: "I'll have finished the slides by Thursday.", es: 'Habré terminado las diapositivas para el jueves.' },
      { who: 'Manager', en: 'And the budget?', es: '¿Y el presupuesto?' },
      { who: 'You', en: "I'm afraid I won't have finished it by then. Is Monday OK?", es: 'Me temo que para entonces no lo habré terminado. ¿Está bien el lunes?' },
      { who: 'Manager', en: 'Monday is fine. The client arrives on Tuesday.', es: 'El lunes está bien. El cliente llega el martes.' },
      { who: 'You', en: "Great. By the time the client arrives, we'll have prepared everything.", es: 'Perfecto. Para cuando llegue el cliente, habremos preparado todo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'By Friday, I ___ the report.', options: ["'ll have finished", "'ll be finish", 'finished'], answer: 0, explain: 'will have + participio.' },
    { type: 'mc', q: 'I\'ll finish ___ Friday. (no más tarde de)', options: ['by', 'until'], answer: 0, explain: 'by = plazo.' },
    { type: 'mc', q: 'By the time you ___ home, I\'ll have cooked dinner.', options: ['get', 'will get'], answer: 0, explain: 'Presente después de by the time.' },
    { type: 'fill', q: 'By next July, she will have ___ . (graduate)', answers: ['graduated'], explain: 'Participio.' },
    { type: 'fill', q: "We ___ have left by then. (negativa)", answers: ["won't", 'will not'], explain: "won't have." },
    { type: 'fill', q: 'By 2030, we\'ll have paid ___ the loan.', answers: ['off'], explain: 'pay off.' },
    { type: 'match', pairs: [['loan', 'préstamo'], ['goal', 'meta'], ['on time', 'a tiempo'], ['by then', 'para entonces']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "By December I will saved 2,000 soles."', answers: ['By December I will have saved 2,000 soles.', "By December I'll have saved 2,000 soles.", 'By December, I will have saved 2,000 soles.', 'By December I will have saved 2000 soles.'], explain: 'will have + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Habré terminado para el viernes.', answers: ["I'll have finished by Friday", 'I will have finished by Friday'], explain: 'by = para.' },
    { type: 'speak', say: "By the end of the year, I'll have finished level B1.", es: 'Di una meta con Future Perfect.' }
  ],
  test: [
    { type: 'mc', q: '"I\'ll have finished by six" significa:', options: ['A las seis ya estará terminado.', 'Empezaré a las seis.', 'Trabajaré hasta las seis.'], answer: 0, explain: 'Terminado antes de ese momento.' },
    { type: 'mc', q: '___ you have finished by Monday?', options: ['Will', 'Have', 'Do'], answer: 0, explain: 'Will + sujeto + have + participio.' },
    { type: 'mc', q: "I'll stay at the office ___ eight.", options: ['until', 'by'], answer: 0, explain: 'Duración → until.' },
    { type: 'mc', q: 'By the end of the month, you ___ ten units.', options: ['will have completed', 'have completed', 'will completing'], answer: 0, explain: 'Future Perfect.' },
    { type: 'listen', say: "I'll have finished by Friday.", options: ["I'll have finished by Friday.", "I'd finished by Friday.", "I'll finish it on Friday."], answer: 0, explain: "I'll have." },
    { type: 'fill', q: "Don't worry, it'll be ready on ___ .", answers: ['time'], explain: 'on time.' },
    { type: 'fill', q: 'By the ___ of the year, I\'ll have read twelve books.', answers: ['end'], explain: 'by the end of.' },
    { type: 'fix', q: 'Corrige: "By the time you will arrive, we\'ll have eaten."', answers: ["By the time you arrive, we'll have eaten.", 'By the time you arrive, we will have eaten.', "By the time you arrive we'll have eaten.", "By the time you arrive, we'll have eaten"], explain: 'Presente después de by the time.' },
    { type: 'translate', dir: 'es-en', q: 'Para entonces no nos habremos ido.', answers: ["We won't have left by then", 'We will not have left by then', "By then we won't have left", "We won't have gone by then"], explain: "won't have + participio." },
    { type: 'order', words: ['have', 'by', "I'll", 'finished', 'Friday'], answer: "I'll have finished by Friday", explain: 'will have + participio + by.' }
  ],
  summary: {
    rules: ['will have + participio.', 'Algo terminado antes de un momento futuro.', 'Con by, by then, by the time, by the end of.'],
    avoid: ['"will + participio" sin have.', 'will después de by the time.', 'Confundir by y until.'],
    remember: 'Habré hecho = I\'ll have done.'
  },
  sources: [
    { name: 'Wikipedia — Future perfect', url: 'https://en.wikipedia.org/wiki/Future_perfect' },
    { name: 'Oxford Learner\'s Dictionaries — by', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/by_1' }
  ],
  verification: 'Forma y uso del Future Perfect y el sentido de "by" como plazo revisados con la descripción del futuro perfecto y la entrada del diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
