export default {
  id: 'B2-015',
  objective: 'Usar get + objeto + participio como alternativa informal a have something done, y para hablar de terminar tareas uno mismo.',
  learn: [
    'Servicio (informal): get + objeto + participio: I got my phone fixed. = I had my phone fixed.',
    'get sugiere a veces esfuerzo o urgencia: I must get this report finished by Friday.',
    'Puede referirse a tareas que haces tú: I finally got the kitchen cleaned. (por fin terminé de limpiar)',
    'Expresiones: get things done, get it sorted, get the job done.'
  ],
  realLife: 'Para conversaciones de trabajo y de casa: organizar trámites, reparaciones, tareas pendientes y plazos.',
  prereq: ['B2-014 Have Something Done', 'B2-013 The Get Passive', 'B1-031 Passive: Present'],
  sections: [
    { type: 'grammar', title: '1. have vs. get', html: `
<table class="t"><tr><th>have + objeto + participio</th><th>get + objeto + participio</th></tr>
<tr><td><i>I <b>had</b> my car <b>washed</b>.</i></td><td><i>I <b>got</b> my car <b>washed</b>.</i></td></tr>
<tr><td>Neutral, algo más formal</td><td>Más informal, muy común al hablar</td></tr>
<tr><td>Solo servicio (o desgracia)</td><td>Servicio <b>o</b> tarea que haces tú con esfuerzo</td></tr></table>
<div class="card inner"><p><i>I need to <b>get</b> my passport <b>renewed</b>.</i> (hacer el trámite)<br><i>Let's <b>get</b> this <b>done</b> and go home.</i> (terminemos esto)<br><i>Did you <b>get</b> the tickets <b>printed</b>?</i></p></div>` },
    { type: 'grammar', title: '2. Expresiones de productividad', html: `
<table class="t"><tr><th>Expresión</th><th>Significado</th></tr>
<tr><td><i>get things done</i></td><td>ser productivo, sacar las cosas adelante</td></tr>
<tr><td><i>get the job done</i></td><td>cumplir con el trabajo</td></tr>
<tr><td><i>get it sorted (out)</i></td><td>resolverlo (más británico)</td></tr>
<tr><td><i>get something finished by + fecha</i></td><td>terminar algo para cierta fecha</td></tr></table>
<div class="card inner"><p><b>Ojo con el orden:</b> <i>get <u>the report</u> finished</i> (objeto + participio). ✗ <i>get finished the report</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'renew', es: 'renovar', sounds: 'ri-NÚU', ipa: 'rɪˈnu', ex: 'I need to get my passport renewed.', exEs: 'Tengo que renovar mi pasaporte.', notes: '' },
      { en: 'get things done', es: 'ser productivo', sounds: 'get ZÍNGZ dan', ipa: 'ˈɡɛt ˈθɪŋz ˈdʌn', ex: 'She really knows how to get things done.', exEs: 'Ella sí sabe sacar las cosas adelante.', notes: '' },
      { en: 'sort out', es: 'resolver, ordenar', sounds: 'sort ÁUT', ipa: 'ˌsɔrt ˈaʊt', ex: "Don't worry, I'll get it sorted out.", exEs: 'No te preocupes, lo resolveré.', notes: '' },
      { en: 'print', es: 'imprimir', sounds: 'PRÍNT', ipa: 'ˈprɪnt', ex: 'Did you get the tickets printed?', exEs: '¿Imprimiste las entradas?', notes: '' },
      { en: 'translate', es: 'traducir', sounds: 'trans-LÉIT', ipa: 'trænsˈleɪt', ex: 'I got my diploma translated.', exEs: 'Hice traducir mi diploma.', notes: '' },
      { en: 'sign', es: 'firmar', sounds: 'SÁIN', ipa: 'ˈsaɪn', ex: 'Get the contract signed today.', exEs: 'Consigue que firmen el contrato hoy.', notes: 'La g es muda.' },
      { en: 'approve', es: 'aprobar', sounds: 'a-PRÚUV', ipa: 'əˈpruv', ex: 'We finally got the budget approved.', exEs: 'Por fin conseguimos que aprobaran el presupuesto.', notes: '' },
      { en: 'to-do list', es: 'lista de pendientes', sounds: 'tu-DÚU list', ipa: 'tə ˈdu ˌlɪst', ex: 'My to-do list is endless.', exEs: 'Mi lista de pendientes no termina.', notes: '' },
      { en: 'errand', es: 'diligencia, mandado', sounds: 'É-rand', ipa: 'ˈɛrənd', ex: 'I have some errands to run.', exEs: 'Tengo unas diligencias que hacer.', notes: 'run errands = hacer diligencias.' },
      { en: 'notarize', es: 'legalizar ante notario', sounds: 'NÓU-ta-raiz', ipa: 'ˈnoʊtəˌraɪz', ex: 'I had to get the documents notarized.', exEs: 'Tuve que legalizar los documentos ante notario.', notes: 'Inglés americano.' },
      { en: 'urgent', es: 'urgente', sounds: 'ÉR-yent', ipa: 'ˈərdʒənt', ex: "It's urgent; we must get it done today.", exEs: 'Es urgente; hay que hacerlo hoy.', notes: '' },
      { en: 'finally', es: 'por fin', sounds: 'FÁI-na-li', ipa: 'ˈfaɪnəli', ex: 'I finally got the house cleaned.', exEs: 'Por fin terminé de limpiar la casa.', notes: '' }
    ] },
    { type: 'pron', title: '4. get it done', html: `<p>En el habla, <i>get it</i> se une: "gé-rit" /ˈɡɛɾɪt/ con t suave en inglés americano. <i>Let's get it done</i> → "lets GÉ-rit DAN". En <i>sign</i> /ˈsaɪn/ y <i>signed</i> /ˈsaɪnd/ la g no suena.</p>`,
      items: [{ en: "Let's get it done.", ipa: 'ˈlɛts ˈɡɛt ɪt ˈdʌn' }, { en: 'I got my phone fixed.', ipa: 'aɪ ɡɑt maɪ ˈfoʊn ˈfɪkst' }, { en: 'signed', ipa: 'ˈsaɪnd' }, { en: 'errand', ipa: 'ˈɛrənd' }] },
    { type: 'secrets', items: [
      { t: 'get = "conseguir que"', d: '"We got the contract signed" transmite que hubo que esforzarse o insistir para que lo firmaran. Por eso get es tan común en el trabajo.' },
      { t: 'get vs. get someone to', d: 'Con persona se usa otra estructura: "I got the mechanic to check the brakes" (lo verás en B2-016).' },
      { t: 'Frase de jefe', d: '"I don\'t care how, just get it done" es una frase típica (y algo dura) para exigir resultados.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: trámites antes de viajar', lines: [
      { who: 'Marco', en: "Are you ready for your master's program in Canada?", es: '¿Estás listo para tu maestría en Canadá?' },
      { who: 'Julia', en: "Almost. I got my passport renewed last week.", es: 'Casi. Renové el pasaporte la semana pasada.' },
      { who: 'Marco', en: "And your documents?", es: '¿Y tus documentos?' },
      { who: 'Julia', en: "I still need to get my diploma translated and notarized.", es: 'Todavía tengo que hacer traducir y legalizar mi diploma.' },
      { who: 'Marco', en: "Do it soon. Those things take time.", es: 'Hazlo pronto. Esas cosas toman tiempo.' },
      { who: 'Julia', en: "I know. I'm going to get everything sorted out before Friday. I've got a long to-do list!", es: 'Lo sé. Voy a dejar todo resuelto antes del viernes. ¡Tengo una larga lista de pendientes!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I need to get my passport ___ .', options: ['renewed', 'renew', 'to renew'], answer: 0, explain: 'get + objeto + participio.' },
    { type: 'mc', q: '¿Cuál es más informal?', options: ['I got my car washed.', 'I had my car washed.'], answer: 0, explain: 'get es más coloquial.' },
    { type: 'mc', q: '"We finally got the budget approved." Implica que…', options: ['costó esfuerzo conseguir la aprobación', 'ellos mismos aprobaron sin esfuerzo', 'el presupuesto fue rechazado'], answer: 0, explain: 'get = conseguir que.' },
    { type: 'fill', q: 'Did you get the tickets ___ ? (print)', answers: ['printed'], explain: 'printed.' },
    { type: 'fill', q: 'She really knows how to get things ___ .', answers: ['done'], explain: 'get things done.' },
    { type: 'fill', q: 'I have some ___ to run this afternoon. (diligencias)', answers: ['errands'], explain: 'run errands.' },
    { type: 'match', pairs: [['renew', 'renovar'], ['sign', 'firmar'], ['sort out', 'resolver'], ['to-do list', 'lista de pendientes']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I must get finished the report by Friday."', answers: ['I must get the report finished by Friday.'], explain: 'Objeto + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Hice traducir mi diploma.', answers: ['I got my diploma translated', 'I had my diploma translated'], explain: 'get/have + objeto + participio.' },
    { type: 'speak', say: "Don't worry, I'll get it sorted out.", es: '"gé-rit".' },
    { type: 'write', q: 'Escribe tu lista de pendientes de esta semana en 3–4 oraciones usando get + objeto + participio (servicios o tareas).', model: "This week I need to get my laptop repaired. I also have to get my ID card renewed. On Thursday, I want to get the living room painted. And I must get my tax forms finished by Friday.", checklist: ['get + objeto + participio', 'Al menos un servicio y una tarea propia', 'Orden correcto'] }
  ],
  test: [
    { type: 'mc', q: "Let's get this ___ and go home.", options: ['done', 'do', 'doing'], answer: 0, explain: 'get this done.' },
    { type: 'mc', q: 'I got the mechanic ___ the brakes.', options: ['to check', 'checked', 'check'], answer: 0, explain: 'Con persona: get someone to + verbo (B2-016).' },
    { type: 'mc', q: '"I finally got the kitchen cleaned." Puede significar…', options: ['Por fin terminé de limpiar la cocina.', 'La cocina está sucia.', 'Voy a limpiar la cocina.'], answer: 0, explain: 'Tarea propia con esfuerzo.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['We got the contract signed.', 'We got signed the contract.', 'We got the contract sign.'], answer: 0, explain: 'Objeto + participio.' },
    { type: 'listen', say: "Let's get it done.", options: ["Let's get it done.", "Let's get it now.", "Let's get to work."], answer: 0, explain: 'get it done.' },
    { type: 'fill', q: 'I had to get the documents ___ . (legalizar: notarize)', answers: ['notarized', 'notarised'], explain: 'notarized.' },
    { type: 'fill', q: "It's ___ ; we must get it done today. (urgente)", answers: ['urgent'], explain: 'urgent.' },
    { type: 'fix', q: 'Corrige: "Did you got your phone fixed?"', answers: ['Did you get your phone fixed?'], explain: 'Did + get.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo que renovar mi pasaporte (hacer el trámite).', answers: ['I need to get my passport renewed', 'I have to get my passport renewed', 'I need to have my passport renewed', 'I have to have my passport renewed', 'I must get my passport renewed'], explain: 'get + passport + renewed.' },
    { type: 'order', words: ['report', 'the', 'get', 'finished', 'I', 'must'], answer: 'I must get the report finished', explain: 'get + objeto + participio.' }
  ],
  summary: {
    rules: ['get + objeto + participio = have something done (informal).', 'Puede sugerir esfuerzo o urgencia.', 'También para tareas propias: get the house cleaned.'],
    avoid: ['get + participio + objeto (get finished the report).', 'Did you got…', 'Usar get en textos muy formales.'],
    remember: 'Get it done!'
  },
  sources: [
    { name: 'Wikipedia — Causative', url: 'https://en.wikipedia.org/wiki/Causative' },
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' }
  ],
  verification: 'Construcción causativa con have revisada con el artículo sobre la voz pasiva inglesa y el concepto general en el artículo sobre causativos; la variante con get y sus matices (informalidad, esfuerzo) siguen el uso estándar de gramáticas de aprendizaje (no verificado con enlace en esta unidad). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
