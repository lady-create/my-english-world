export default {
  id: 'B2-012',
  objective: 'Usar infinitivos y gerundios en pasiva (to be done, being done, to have been done, having been done) después de verbos, adjetivos y preposiciones.',
  learn: [
    'Infinitivo pasivo: to be + participio: I want to be told the truth.',
    'Gerundio pasivo: being + participio: I hate being interrupted.',
    'Pasado: to have been + participio / having been + participio: She was happy to have been chosen. After having been delayed…',
    'Se elige igual que en activa: verbos que piden to (want, expect, hope) o -ing (enjoy, hate, avoid, mind).'
  ],
  realLife: 'Para hablar de cómo te gusta (o no) que te traten, en entrevistas, quejas, evaluaciones y conversaciones sobre sentimientos.',
  prereq: ['B2-011 It Is Said That...', 'B1-034 Passive with Modals', 'B1-036 Passive: Future and Present Perfect'],
  sections: [
    { type: 'grammar', title: '1. Las cuatro formas', html: `
<table class="t"><tr><th></th><th>Activa</th><th>Pasiva</th></tr>
<tr><td>Infinitivo</td><td><i>I want to <b>invite</b> her.</i></td><td><i>I want to <b>be invited</b>.</i></td></tr>
<tr><td>Gerundio</td><td><i>I hate <b>interrupting</b> people.</i></td><td><i>I hate <b>being interrupted</b>.</i></td></tr>
<tr><td>Infinitivo perfecto</td><td><i>I'm glad to <b>have met</b> you.</i></td><td><i>I'm glad to <b>have been invited</b>.</i></td></tr>
<tr><td>Gerundio perfecto</td><td><i>He denied <b>having taken</b> it.</i></td><td><i>He denied <b>having been paid</b>.</i></td></tr></table>
<div class="card inner"><p>Pregunta clave: ¿el sujeto <b>hace</b> la acción o la <b>recibe</b>? <i>I like <b>helping</b></i> (yo ayudo) vs. <i>I like <b>being helped</b></i> (me ayudan).</p></div>` },
    { type: 'grammar', title: '2. Dónde aparecen', html: `
<table class="t"><tr><th>Después de…</th><th>Ejemplo</th></tr>
<tr><td>verbos + to (want, expect, hope, need, refuse)</td><td><i>Children need <b>to be loved</b>.</i></td></tr>
<tr><td>verbos + -ing (enjoy, hate, avoid, mind, remember)</td><td><i>Do you mind <b>being photographed</b>?</i></td></tr>
<tr><td>preposiciones</td><td><i>She's afraid <b>of being</b> left alone.</i></td></tr>
<tr><td>adjetivos (happy, lucky, proud)</td><td><i>We were lucky <b>to be given</b> a second chance.</i></td></tr>
<tr><td>modales (repaso)</td><td><i>It must <b>be done</b> today.</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'interrupt', es: 'interrumpir', sounds: 'in-te-RÁPT', ipa: 'ˌɪntəˈrʌpt', ex: 'I hate being interrupted.', exEs: 'Odio que me interrumpan.', notes: '' },
      { en: 'ignore', es: 'ignorar', sounds: 'ig-NÓR', ipa: 'ɪɡˈnɔr', ex: 'Nobody likes being ignored.', exEs: 'A nadie le gusta que lo ignoren.', notes: '' },
      { en: 'treat', es: 'tratar', sounds: 'TRÍIT', ipa: 'ˈtrit', ex: 'I expect to be treated with respect.', exEs: 'Espero que me traten con respeto.', notes: '' },
      { en: 'promote', es: 'ascender (en el trabajo)', sounds: 'pro-MÓUT', ipa: 'prəˈmoʊt', ex: 'She hopes to be promoted.', exEs: 'Ella espera que la asciendan.', notes: '' },
      { en: 'choose', es: 'elegir', sounds: 'CHÚUZ', ipa: 'ˈtʃuz', ex: "I'm proud to have been chosen.", exEs: 'Estoy orgulloso de haber sido elegido.', notes: 'chose, chosen.' },
      { en: 'deny', es: 'negar', sounds: 'di-NÁI', ipa: 'dɪˈnaɪ', ex: 'He denied having been paid.', exEs: 'Negó que le hubieran pagado.', notes: '' },
      { en: 'mind', es: 'importar, molestar', sounds: 'MÁIND', ipa: 'ˈmaɪnd', ex: "I don't mind being called by my nickname.", exEs: 'No me molesta que me llamen por mi apodo.', notes: '' },
      { en: 'leave alone', es: 'dejar solo/en paz', sounds: 'liiv a-LÓUN', ipa: 'ˈliv əˈloʊn', ex: 'He wants to be left alone.', exEs: 'Quiere que lo dejen en paz.', notes: '' },
      { en: 'take seriously', es: 'tomar en serio', sounds: 'teik SÍ-ri-os-li', ipa: 'ˈteɪk ˈsɪriəsli', ex: 'I want to be taken seriously.', exEs: 'Quiero que me tomen en serio.', notes: '' },
      { en: 'second chance', es: 'segunda oportunidad', sounds: 'SÉ-kond CHÁNS', ipa: 'ˈsɛkənd ˈtʃæns', ex: 'We were lucky to be given a second chance.', exEs: 'Tuvimos suerte de que nos dieran otra oportunidad.', notes: '' },
      { en: 'photograph', es: 'fotografiar', sounds: 'FÓU-to-graf', ipa: 'ˈfoʊtəˌɡræf', ex: 'Do you mind being photographed?', exEs: '¿Te molesta que te fotografíen?', notes: '' },
      { en: 'look after', es: 'cuidar', sounds: 'luk ÁF-ter', ipa: 'ˌlʊk ˈæftər', ex: 'The baby needs to be looked after.', exEs: 'Hay que cuidar al bebé.', notes: '' }
    ] },
    { type: 'pron', title: '4. being y been', html: `<p>No confundas <i>being</i> /ˈbiɪŋ/ (dos sílabas: "BÍ-ing") con <i>been</i> /bɪn/ (una sílaba corta: "bin"). En <i>to be told</i>, <i>to be</i> se dice débil: /tə bi ˈtoʊld/.</p>`,
      items: [{ en: 'I hate being interrupted.', ipa: 'aɪ ˈheɪt ˈbiɪŋ ˌɪntəˈrʌptəd' }, { en: "I'm glad to have been invited.", ipa: 'aɪm ˈɡlæd tə əv bɪn ɪnˈvaɪtəd' }, { en: 'I want to be told the truth.', ipa: 'aɪ ˈwɑnt tə bi ˈtoʊld ðə ˈtruθ' }, { en: 'being', ipa: 'ˈbiɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'En español usamos "que me…"', d: '"Odio que me interrumpan" no se traduce con "that": se dice I hate being interrupted. El gerundio pasivo hace el trabajo.' },
      { t: 'Frases muy útiles en entrevistas', d: '"I\'d like to be given more responsibility" o "I\'m used to being asked difficult questions" suenan profesionales y naturales.' },
      { t: 'Reglas de seguridad', d: 'En carteles verás "Children must be accompanied by an adult" o "Bags may be searched": modal + be + participio.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: evaluación de desempeño', lines: [
      { who: 'Boss', en: "How do you feel about your first year here?", es: '¿Cómo te sientes con tu primer año aquí?' },
      { who: 'Paula', en: "Very good. I'm proud to have been chosen for the new project.", es: 'Muy bien. Estoy orgullosa de haber sido elegida para el nuevo proyecto.' },
      { who: 'Boss', en: "You did great work. Is there anything you'd change?", es: 'Hiciste un gran trabajo. ¿Cambiarías algo?' },
      { who: 'Paula', en: "Well, I don't enjoy being interrupted in meetings. I'd like to be taken more seriously.", es: 'Bueno, no me gusta que me interrumpan en las reuniones. Me gustaría que me tomaran más en serio.' },
      { who: 'Boss', en: "That's fair. And do you hope to be promoted next year?", es: 'Es justo. ¿Y esperas que te asciendan el próximo año?' },
      { who: 'Paula', en: "Yes, I'd love to be given more responsibility.", es: 'Sí, me encantaría que me dieran más responsabilidad.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I hate ___ when I\'m talking.', options: ['being interrupted', 'to interrupt', 'interrupting'], answer: 0, explain: 'Me interrumpen → gerundio pasivo.' },
    { type: 'mc', q: 'She hopes ___ next year.', options: ['to be promoted', 'being promoted', 'to promote'], answer: 0, explain: 'hope + to; la ascienden → pasiva.' },
    { type: 'mc', q: "I'm proud ___ for the team last year.", options: ['to have been chosen', 'to choose', 'being chosen'], answer: 0, explain: 'Pasado + pasiva: to have been + participio.' },
    { type: 'fill', q: 'Nobody likes ___ ignored.', answers: ['being'], explain: 'like + being + participio.' },
    { type: 'fill', q: 'Children need to ___ loved.', answers: ['be'], explain: 'need to be.' },
    { type: 'fill', q: 'He wants to be left ___ . (en paz)', answers: ['alone'], explain: 'be left alone.' },
    { type: 'match', pairs: [['deny', 'negar'], ['promote', 'ascender'], ['treat', 'tratar'], ['look after', 'cuidar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I don\'t like to be interrupt."', answers: ["I don't like to be interrupted.", "I don't like being interrupted."], explain: 'be + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Quiero que me tomen en serio.', answers: ['I want to be taken seriously'], explain: 'want to be + participio.' },
    { type: 'speak', say: "I'd love to be given more responsibility.", es: '"tə bi ˈɡɪvən".' },
    { type: 'write', q: 'Escribe 3 oraciones sobre cómo te gusta (o no) que te traten, usando being + participio y to be + participio.', model: "I really enjoy being surprised on my birthday. I don't like being told what to do all the time. At work, I expect to be treated with respect.", checklist: ['Al menos un gerundio pasivo (being + participio)', 'Al menos un infinitivo pasivo (to be + participio)', 'Verbos correctos (enjoy/hate + -ing; want/expect + to)'] }
  ],
  test: [
    { type: 'mc', q: 'Do you mind ___ ?', options: ['being photographed', 'to be photographed', 'photograph'], answer: 0, explain: 'mind + -ing.' },
    { type: 'mc', q: 'He denied ___ money.', options: ['having been given', 'to have given', 'to be given'], answer: 0, explain: 'deny + -ing; pasado + pasiva.' },
    { type: 'mc', q: '"I like being helped" significa…', options: ['Me gusta que me ayuden.', 'Me gusta ayudar.', 'Me gustó ayudar.'], answer: 0, explain: 'Gerundio pasivo.' },
    { type: 'mc', q: 'She is afraid ___ alone.', options: ['of being left', 'to leave', 'of leaving'], answer: 0, explain: 'preposición + being + participio.' },
    { type: 'listen', say: "I'm glad to have been invited.", options: ["I'm glad to have been invited.", "I'm glad to have invited you.", "I'm glad to be inviting you."], answer: 0, explain: 'to have been invited.' },
    { type: 'fill', q: 'We were lucky to be ___ a second chance. (give)', answers: ['given'], explain: 'to be given.' },
    { type: 'fill', q: 'The baby needs to be looked ___ .', answers: ['after'], explain: 'look after.' },
    { type: 'fix', q: 'Corrige: "I expect being treated with respect."', answers: ['I expect to be treated with respect.'], explain: 'expect + to.' },
    { type: 'translate', dir: 'es-en', q: 'Odio que me ignoren.', answers: ['I hate being ignored', 'I hate to be ignored'], explain: 'hate + being + participio.' },
    { type: 'order', words: ['enjoy', "don't", 'I', 'being', 'interrupted'], answer: "I don't enjoy being interrupted", explain: 'enjoy + being + participio.' }
  ],
  summary: {
    rules: ['to be + participio (want, hope, expect, need).', 'being + participio (enjoy, hate, mind, preposiciones).', 'Pasado: to have been / having been + participio.'],
    avoid: ['Olvidar el participio (to be interrupt).', 'Confundir being y been.', 'Usar that donde el español usa "que me…".'],
    remember: '¿El sujeto hace o recibe la acción?'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (non-finite passives)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Gerund', url: 'https://en.wikipedia.org/wiki/Gerund' }
  ],
  verification: 'Infinitivos y participios pasivos revisados con el artículo sobre la voz pasiva inglesa (sección de pasivas no finitas); patrones verbo + -ing / to siguen el uso estándar. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
