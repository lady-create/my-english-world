export default {
  id: 'A2-065',
  objective: 'Decir lo que quieres o pides que otra persona haga: I want you to come, She asked me to wait, My boss told us to finish early.',
  learn: [
    'Estructura: want / would like / ask / tell + persona + to + verbo.',
    'La persona va en forma de objeto: me, you, him, her, us, them.',
    'Error típico: ✗ I want that you come → ✓ I want you to come.',
    'Negativa: tell someone not to…: She told me not to worry.'
  ],
  realLife: 'Para pedir cosas, dar instrucciones y contar lo que otros te pidieron: "My mom wants me to call her", "The doctor told me to rest".',
  prereq: ['A2-063 Verbs + To', 'A2-051 Object Pronouns'],
  sections: [
    { type: 'grammar', title: '1. Want + persona + to', html: `
<p>En español decimos "Quiero <b>que</b> vengas" (que + subjuntivo). En inglés <b>no hay "that"</b> ni subjuntivo:</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>Quiero que vengas.</td><td>I want <b>you to come</b>.</td></tr>
<tr><td>Mi mamá quiere que la llame.</td><td>My mom wants <b>me to call</b> her.</td></tr>
<tr><td>¿Quieres que te ayude?</td><td>Do you want <b>me to help</b> you?</td></tr>
<tr><td>Me gustaría que conozcas a mi hermana.</td><td>I'd like <b>you to meet</b> my sister.</td></tr></table>
<p>La persona va en <b>forma de objeto</b>: <i>me, you, him, her, it, us, them</i> — nunca <i>I, he, she…</i></p>
<p>❌ <i>I want that you come.</i> ❌ <i>She wants I help her.</i> ✓ <i>She wants <b>me to help</b> her.</i></p>` },
    { type: 'grammar', title: '2. Ask, tell, help, need, expect', html: `
<p>El mismo patrón sirve para pedir, ordenar o esperar algo de alguien:</p>
<ul>
<li><b>ask</b> (pedir): <i>She <b>asked me to wait</b>.</i> (Me pidió que esperara.)</li>
<li><b>tell</b> (decir, ordenar): <i>The doctor <b>told me to rest</b>.</i> (El médico me dijo que descansara.)</li>
<li><b>need</b>: <i>I <b>need you to sign</b> here.</i> (Necesito que firme aquí.)</li>
<li><b>expect</b> (esperar, contar con): <i>They <b>expect us to arrive</b> at nine.</i></li>
<li><b>help</b>: <i>Can you <b>help me (to) carry</b> this?</i> (con help, el <i>to</i> es opcional).</li>
</ul>
<div class="card inner"><p><b>Negativa:</b> <i>not</i> va antes de <i>to</i>: <i>She told me <b>not to worry</b>.</i> (Me dijo que no me preocupara.) — <i>I asked them <b>not to make</b> noise.</i></p></div>
<p>⚠️ <b>Say</b> no sigue este patrón: ❌ <i>He said me to wait.</i> ✓ <i>He <b>told me to</b> wait.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'I want you to…', es: 'quiero que (tú)…', sounds: 'ai uánt yu tu', ipa: 'aɪ ˈwɑnt ju tə', ex: 'I want you to come to my party.', exEs: 'Quiero que vengas a mi fiesta.', notes: '' },
      { en: "I'd like you to meet…", es: 'me gustaría presentarte a…', sounds: 'aid láik yu tu MÍIT', ipa: 'aɪd ˈlaɪk ju tə ˈmit', ex: "I'd like you to meet my sister, Carla.", exEs: 'Me gustaría presentarte a mi hermana, Carla.', notes: 'Presentaciones formales.' },
      { en: 'ask someone to', es: 'pedirle a alguien que', sounds: 'ÆSK SAM-uan tu', ipa: 'ˈæsk ˈsʌmwən tə', ex: 'She asked me to wait.', exEs: 'Me pidió que esperara.', notes: '' },
      { en: 'tell someone to', es: 'decirle a alguien que (haga algo)', sounds: 'TÉL SAM-uan tu', ipa: 'ˈtɛl ˈsʌmwən tə', ex: 'The doctor told me to rest.', exEs: 'El médico me dijo que descansara.', notes: 'Pasado: told.' },
      { en: 'expect', es: 'esperar, contar con', sounds: 'ek-SPÉKT', ipa: 'ɪkˈspɛkt', ex: 'They expect us to be on time.', exEs: 'Esperan que seamos puntuales.', notes: '' },
      { en: 'sign', es: 'firmar', sounds: 'SÁIN', ipa: 'ˈsaɪn', ex: 'I need you to sign here.', exEs: 'Necesito que firme aquí.', notes: 'La g no suena.' },
      { en: 'worry', es: 'preocuparse', sounds: 'UÉ-ri', ipa: 'ˈwɜri', ex: 'She told me not to worry.', exEs: 'Me dijo que no me preocupara.', notes: '' },
      { en: 'make noise', es: 'hacer ruido', sounds: 'méik NÓIZ', ipa: 'ˈmeɪk ˈnɔɪz', ex: 'Please ask them not to make noise.', exEs: 'Por favor pídeles que no hagan ruido.', notes: '' },
      { en: 'remind', es: 'recordarle (a alguien)', sounds: 'ri-MÁIND', ipa: 'rɪˈmaɪnd', ex: 'Remind me to buy eggs.', exEs: 'Recuérdame comprar huevos.', notes: 'remind + persona + to.' },
      { en: 'allow', es: 'permitir', sounds: 'a-LÁU', ipa: 'əˈlaʊ', ex: 'My parents allowed me to travel alone.', exEs: 'Mis padres me permitieron viajar sola.', notes: '' },
      { en: 'carry', es: 'cargar, llevar', sounds: 'KÉ-ri', ipa: 'ˈkæri', ex: 'Can you help me carry this box?', exEs: '¿Me ayudas a cargar esta caja?', notes: '' },
      { en: 'Do you want me to…?', es: '¿Quieres que (yo)…?', sounds: 'du yu uánt mi tu', ipa: 'du ju ˈwɑnt mi tə', ex: 'Do you want me to drive?', exEs: '¿Quieres que maneje?', notes: 'Para ofrecer ayuda.' }
    ] },
    { type: 'pron', title: '4. "want you to" en el habla', html: `<p>En conversación, <i>want you to</i> se une mucho: /ˈwɑnt ju tə/ → casi "uánchu-ta". Escucha y repite, pero escribe siempre la forma completa.</p>`,
      items: [{ en: 'I want you to come.', ipa: 'aɪ ˈwɑnt ju tə ˈkʌm' }, { en: 'She asked me to wait.', ipa: 'ʃi ˈæskt mi tə ˈweɪt' }, { en: 'He told me not to worry.', ipa: 'hi ˈtoʊld mi ˈnɑt tə ˈwɜri' }, { en: 'Do you want me to help?', ipa: 'də ju ˈwɑnt mi tə ˈhɛlp' }] },
    { type: 'secrets', items: [
      { t: 'Adiós al subjuntivo', d: 'El inglés resuelve "quiero que vengas", "me pidió que esperara" y "me dijo que descansara" con el mismo molde: verbo + persona + to + verbo. ¡Un solo patrón para tres tiempos del subjuntivo español!' },
      { t: 'Ofrecer ayuda', d: '"Do you want me to…?" y "Would you like me to…?" son las formas más naturales de ofrecerte a hacer algo: "Would you like me to call a taxi?"' },
      { t: 'Tell vs. say', d: 'Tell lleva a la persona (tell me, tell her); say no. Para órdenes o pedidos, usa tell + persona + to.' },
      { t: 'Contar lo que te pidieron', d: 'Este patrón es perfecto para el estilo indirecto sencillo: "Rest!" → The doctor told me to rest.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la oficina', lines: [
      { who: 'Boss', en: 'Mia, I need you to send this report today.', es: 'Mia, necesito que envíes este informe hoy.' },
      { who: 'You', en: 'Sure. Do you want me to send it to the client too?', es: 'Claro. ¿Quiere que se lo envíe también al cliente?' },
      { who: 'Boss', en: "Yes, please. And remind me to call him tomorrow.", es: 'Sí, por favor. Y recuérdame llamarlo mañana.' },
      { who: 'You', en: "No problem. Oh, Sara asked me to tell you she's sick today.", es: 'No hay problema. Ah, Sara me pidió que le dijera que hoy está enferma.' },
      { who: 'Boss', en: "OK. Tell her not to worry. I want her to rest.", es: 'Bien. Dile que no se preocupe. Quiero que descanse.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Quiero que vengas":', options: ['I want that you come.', 'I want you to come.', 'I want you come.'], answer: 1, explain: 'want + persona + to.' },
    { type: 'mc', q: 'She wants ___ to help her.', options: ['I', 'me', 'my'], answer: 1, explain: 'Pronombre objeto.' },
    { type: 'mc', q: '"Me dijo que no me preocupara":', options: ['He told me to not worry.', 'He said me not to worry.', 'He told me not to worry.'], answer: 2, explain: 'tell + persona + not to.' },
    { type: 'fill', q: 'The doctor told me ___ . (rest)', answers: ['to rest'], explain: 'tell + persona + to.' },
    { type: 'fill', q: "I'd like you ___ my sister. (meet)", answers: ['to meet'], explain: "I'd like + persona + to." },
    { type: 'fill', q: 'Do you want ___ to drive? (yo)', answers: ['me'], explain: 'Objeto: me.' },
    { type: 'match', pairs: [['remind', 'recordarle a alguien'], ['allow', 'permitir'], ['expect', 'contar con, esperar'], ['sign', 'firmar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "My mom wants that I call her."', answers: ['My mom wants me to call her.', 'My mom wants me to call her'], explain: 'want + me + to.' },
    { type: 'translate', dir: 'es-en', q: 'Ella me pidió que esperara.', answers: ['She asked me to wait', 'She asked me to wait.'], explain: 'ask + persona + to.' },
    { type: 'write', q: 'Escribe 3 cosas que otras personas quieren o te pidieron que hagas.', model: 'My boss wants me to finish the report. My mom asked me to call her every Sunday. My friend told me not to worry about the exam.', checklist: ['verbo + persona (objeto) + to + verbo', 'Sin "that" después de want', 'Una negativa con not to'] }
  ],
  test: [
    { type: 'mc', q: 'I need ___ here.', options: ['you sign', 'that you sign', 'you to sign'], answer: 2, explain: 'need + persona + to.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['He said me to wait.', 'He told me to wait.', 'He told to me wait.'], answer: 1, explain: 'tell + persona + to.' },
    { type: 'mc', q: '"Would you like me to call a taxi?" significa…', options: ['¿Quieres que llame un taxi?', '¿Quieres llamar un taxi?', '¿Te gustan los taxis?'], answer: 0, explain: 'Ofrecimiento.' },
    { type: 'mc', q: 'They expect ___ on time.', options: ['we to be', 'us to be', 'us be'], answer: 1, explain: 'Objeto + to.' },
    { type: 'listen', say: 'She asked me not to tell anyone.', options: ['She asked me not to tell anyone.', 'She asked me to tell anyone.', "She asked me, don't tell anyone."], answer: 0, explain: 'ask + not to.' },
    { type: 'fill', q: 'Remind me ___ eggs. (buy)', answers: ['to buy'], explain: 'remind + persona + to.' },
    { type: 'fill', q: 'Please ask them not ___ noise. (make)', answers: ['to make'], explain: 'not to.' },
    { type: 'fix', q: 'Corrige: "I want he come to the party."', answers: ['I want him to come to the party.', 'I want him to come to the party'], explain: 'him + to.' },
    { type: 'translate', dir: 'es-en', q: '¿Quieres que te ayude?', answers: ['Do you want me to help you?', 'Do you want me to help you', 'Would you like me to help you?', 'Would you like me to help you'], explain: 'want + me + to.' },
    { type: 'order', words: ['My', 'me', 'parents', 'allowed', 'travel', 'to'], answer: 'My parents allowed me to travel', explain: 'allow + persona + to.' }
  ],
  summary: {
    rules: ['want / would like / need / ask / tell / expect / remind / allow + persona + to + verbo.', 'Persona en forma de objeto: me, him, her, us, them.', 'Negativa: persona + not to.', 'help + persona + (to) + verbo.'],
    avoid: ['"I want that you…".', '"She wants I…".', '"He said me to…".'],
    remember: 'Quiero que vengas = I want you to come.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — want', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/want_1' },
    { name: 'Oxford Learner\'s Dictionaries — tell', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/tell' }
  ],
  verification: 'Patrón verbo + objeto + to-infinitivo verificado con las entradas de Oxford (want somebody to do something; tell somebody to do something). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
