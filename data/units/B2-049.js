export default {
  id: 'B2-049',
  objective: 'Usar modales y estructuras indirectas para pedir, ofrecer, sugerir y rechazar con cortesía (Could you…?, Would you mind…?, I was wondering if…, You might want to…).',
  learn: [
    'Pedir: Can you… < Could you… < Would you mind + -ing…? < I was wondering if you could…',
    'Pedir permiso: Can I… < Could I… < May I… < Would it be OK if I + pasado…?',
    'Sugerir con suavidad: You might want to… / It might be a good idea to… / Shall we…?',
    'Rechazar con educación: I\'m afraid I can\'t… / I\'d love to, but… / That might be difficult.'
  ],
  realLife: 'Para correos y conversaciones de trabajo, atención al cliente, pedir favores y decir que no sin ofender.',
  prereq: ['B2-024 Reporting Complex Questions', 'B2-048 Speculating in Conversation', 'B1-084 Formal Emails'],
  sections: [
    { type: 'grammar', title: '1. Escala de cortesía', html: `
<table class="t"><tr><th>Más directo</th><th>→</th><th>Más cortés</th></tr>
<tr><td><i>Can you help me?</i></td><td><i>Could you help me?</i></td><td><i>Would you mind helping me?</i></td></tr>
<tr><td><i>Can I open the window?</i></td><td><i>Could I / May I open the window?</i></td><td><i>Would it be OK if I opened the window?</i></td></tr>
<tr><td><i>Send me the file.</i></td><td><i>Could you send me the file?</i></td><td><i>I was wondering if you could send me the file.</i></td></tr></table>
<div class="card inner"><p><b>Would you mind…?</b> va con <b>-ing</b>: <i>Would you mind <b>closing</b> the door?</i> Para aceptar se responde en negativo: <i><b>Not at all.</b></i> / <i>No problem.</i> (= no me molesta).</p>
<p>El pasado suaviza: <i>I <b>was</b> wondering… · <b>Would</b> it be OK if I <b>left</b> early?</i></p></div>` },
    { type: 'grammar', title: '2. Sugerir y rechazar', html: `
<table class="t"><tr><th>Función</th><th>Frases</th></tr>
<tr><td>Sugerir</td><td><i>You <b>might want to</b> check the address. · It <b>might be a good idea to</b> book early. · <b>Shall we</b> take a break?</i></td></tr>
<tr><td>Ofrecer</td><td><i><b>Would you like</b> some coffee? · <b>Shall I</b> carry that for you? · <b>Can I</b> get you anything?</i></td></tr>
<tr><td>Rechazar</td><td><i><b>I'm afraid</b> I can't make it. · <b>I'd love to, but</b> I have plans. · <b>That might be a bit difficult.</b></i></td></tr>
<tr><td>Corregir con tacto</td><td><i><b>I might be wrong, but</b> I think the meeting is at three.</i></td></tr></table>
<div class="card inner"><p>En inglés, decir solo "No" o dar órdenes directas puede sonar brusco. Por eso se usan estas fórmulas incluso entre colegas.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'would you mind', es: '¿te importaría…?', sounds: 'wud yu MÁIND', ipa: 'wʊd ju ˈmaɪnd', ex: 'Would you mind waiting a moment?', exEs: '¿Le importaría esperar un momento?', notes: '+ -ing' },
      { en: 'I was wondering if', es: 'me preguntaba si', sounds: 'ai wos UÁN-de-ring if', ipa: 'aɪ wəz ˈwʌndərɪŋ ɪf', ex: 'I was wondering if you could help me.', exEs: 'Me preguntaba si podrías ayudarme.', notes: '' },
      { en: "I'm afraid", es: 'me temo que', sounds: 'aim a-FRÉID', ipa: 'aɪm əˈfreɪd', ex: "I'm afraid I can't come.", exEs: 'Me temo que no puedo ir.', notes: 'No es "tengo miedo" aquí.' },
      { en: 'make it', es: 'poder ir, llegar', sounds: 'MÉIK it', ipa: 'ˈmeɪk ɪt', ex: "Sorry, I can't make it tonight.", exEs: 'Perdón, no puedo ir esta noche.', notes: '' },
      { en: 'not at all', es: 'para nada, en absoluto', sounds: 'nat a-TÓL', ipa: 'ˈnɑt ə ˈtɔl', ex: '"Would you mind…?" — "Not at all."', exEs: '"¿Te importaría…?" — "Para nada."', notes: '' },
      { en: 'shall we', es: '¿vamos a…?, ¿qué tal si…?', sounds: 'SHAL ui', ipa: 'ˈʃæl wi', ex: 'Shall we start?', exEs: '¿Empezamos?', notes: '' },
      { en: 'you might want to', es: 'quizás quieras…, te convendría', sounds: 'yu mait UÁNT tu', ipa: 'ju maɪt ˈwɑnt tu', ex: 'You might want to bring a jacket.', exEs: 'Te convendría traer una chaqueta.', notes: '' },
      { en: 'request', es: 'petición, solicitud', sounds: 'ri-KUÉST', ipa: 'rɪˈkwɛst', ex: 'I have a small request.', exEs: 'Tengo una pequeña petición.', notes: '' },
      { en: 'polite', es: 'educado, cortés', sounds: 'po-LÁIT', ipa: 'pəˈlaɪt', ex: 'It is more polite to say "could".', exEs: 'Es más educado decir "could".', notes: '' },
      { en: 'blunt', es: 'brusco, directo', sounds: 'BLÁNT', ipa: 'ˈblʌnt', ex: 'A simple "No" can sound blunt.', exEs: 'Un simple "No" puede sonar brusco.', notes: '' },
      { en: 'favor', es: 'favor', sounds: 'FÉI-ver', ipa: 'ˈfeɪvər', ex: 'Could you do me a favor?', exEs: '¿Me harías un favor?', notes: 'BrE: favour.' },
      { en: 'decline', es: 'rechazar (formal)', sounds: 'di-KLÁIN', ipa: 'dɪˈklaɪn', ex: 'She politely declined the invitation.', exEs: 'Rechazó la invitación con cortesía.', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación cortés', html: `<p>La cortesía también está en la voz: las peticiones suben al final y tienen un tono suave y amplio. <i>Could you help me? ↗</i> Una frase cortés con tono plano y seco puede sonar irónica. <i>Would you</i> se une: /ˈwʊdʒu/ ("wú-yu").</p>`,
      items: [{ en: 'Would you mind closing the door?', ipa: 'ˈwʊdʒu ˈmaɪnd ˈkloʊzɪŋ ðə ˈdɔr' }, { en: 'I was wondering if you could help me.', ipa: 'aɪ wəz ˈwʌndərɪŋ ɪf ju kəd ˈhɛlp mi' }, { en: "I'm afraid I can't make it.", ipa: 'aɪm əˈfreɪd aɪ ˈkænt ˈmeɪk ɪt' }, { en: 'polite', ipa: 'pəˈlaɪt' }] },
    { type: 'secrets', items: [
      { t: 'Responder a "Would you mind…?"', d: 'Si dices "Yes" a "Would you mind helping me?", ¡significa que sí te molesta! Para aceptar, di "Not at all" o "Of course not".' },
      { t: '"Please" no basta', d: 'En español, "Pásame la sal, por favor" es educado. En inglés, "Pass me the salt, please" puede sonar algo seco; "Could you pass me the salt?" es lo habitual.' },
      { t: 'Correos de trabajo', d: '"I was wondering if you could…" y "Would it be possible to…?" son fórmulas de oro para pedir algo a un jefe o cliente.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la oficina', lines: [
      { who: 'Lucía', en: "Hi Tom, sorry to bother you. I was wondering if you could help me with this report.", es: 'Hola, Tom, perdona que te moleste. Me preguntaba si podrías ayudarme con este informe.' },
      { who: 'Tom', en: "I'd love to, but I'm afraid I have a meeting now. Would this afternoon be OK?", es: 'Me encantaría, pero me temo que tengo una reunión ahora. ¿Te va bien esta tarde?' },
      { who: 'Lucía', en: "Perfect. Would you mind checking the figures on page three?", es: 'Perfecto. ¿Te importaría revisar las cifras de la página tres?' },
      { who: 'Tom', en: "Not at all. You might want to ask Sara too; she prepared the data.", es: 'Para nada. Quizás quieras preguntarle también a Sara; ella preparó los datos.' },
      { who: 'Lucía', en: "Good idea. Would it be OK if I sent you the file now?", es: 'Buena idea. ¿Te parece bien si te envío el archivo ahora?' },
      { who: 'Tom', en: "Sure. Shall we meet at four?", es: 'Claro. ¿Nos vemos a las cuatro?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es la petición MÁS cortés?', options: ['I was wondering if you could help me.', 'Can you help me?', 'Help me.'], answer: 0, explain: 'Pasado + indirecto.' },
    { type: 'mc', q: 'Would you mind ___ the window?', options: ['opening', 'to open', 'open'], answer: 0, explain: 'mind + -ing.' },
    { type: 'mc', q: '"Would you mind waiting?" Para aceptar respondes…', options: ['Not at all.', 'Yes, I mind.', 'Yes, please.'], answer: 0, explain: 'Not at all = no me molesta.' },
    { type: 'fill', q: "I'm ___ I can't come tonight. (me temo)", answers: ['afraid'], explain: "I'm afraid." },
    { type: 'fill', q: 'Would it be OK if I ___ early? (leave, pasado)', answers: ['left'], explain: 'if + pasado.' },
    { type: 'fill', q: 'You might want ___ bring a jacket.', answers: ['to'], explain: 'might want to.' },
    { type: 'match', pairs: [['blunt', 'brusco'], ['polite', 'educado'], ['decline', 'rechazar'], ['request', 'petición']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Haz más cortés: "Send me the report."', answers: ['Could you send me the report?', 'Could you send me the report, please?', 'Would you mind sending me the report?', 'I was wondering if you could send me the report.', 'Would you send me the report?', 'Can you send me the report?'], explain: 'Could you…? / Would you mind…?' },
    { type: 'translate', dir: 'es-en', q: 'Me encantaría, pero no puedo ir.', answers: ["I'd love to, but I can't make it", 'I would love to, but I cannot make it', "I'd love to, but I can't go", "I'd love to, but I can't come", "I would love to, but I can't make it", "I'd love to but I can't make it"], explain: "I'd love to, but…" },
    { type: 'speak', say: 'I was wondering if you could help me with this report.', es: 'Tono suave.' },
    { type: 'write', q: 'Escribe un correo breve (4 oraciones) a un profesor o jefe pidiendo cambiar la fecha de una entrega. Usa I was wondering if, Would it be possible / OK if, y una fórmula de agradecimiento.', model: "Dear Ms. Ramos,\nI was wondering if I could have a few more days to finish the project. Would it be possible to submit it next Monday instead of Friday? I'm afraid I've been ill this week. Thank you very much for your understanding.", checklist: ['I was wondering if…', 'Would it be possible / OK if…', 'Una razón con I\'m afraid', 'Agradecimiento'] }
  ],
  test: [
    { type: 'mc', q: 'Para ofrecer ayuda: "___ I carry that for you?"', options: ['Shall', 'Would', 'Must'], answer: 0, explain: 'Shall I…?' },
    { type: 'mc', q: '"I\'m afraid I can\'t" significa…', options: ['Me temo que no puedo.', 'Tengo miedo de no poder.', 'No me atrevo.'], answer: 0, explain: "I'm afraid = me temo." },
    { type: 'mc', q: 'Para corregir con tacto:', options: ['I might be wrong, but I think it\'s at three.', "You're wrong. It's at three.", 'No. Three.'], answer: 0, explain: 'Suaviza.' },
    { type: 'mc', q: 'Responder "Yes" a "Would you mind helping me?" significa…', options: ['que sí te molesta', 'que aceptas encantado', 'nada'], answer: 0, explain: 'Cuidado.' },
    { type: 'listen', say: 'Would you mind closing the door?', options: ['Would you mind closing the door?', 'Would you mind opening the door?', 'Do you mind if I close the door?'], answer: 0, explain: 'closing.' },
    { type: 'fill', q: 'Could you do me a ___ ?', answers: ['favor', 'favour'], explain: 'favor.' },
    { type: 'fill', q: "Sorry, I can't ___ it tonight. (poder ir)", answers: ['make'], explain: 'make it.' },
    { type: 'fix', q: 'Corrige: "Would you mind to wait a moment?"', answers: ['Would you mind waiting a moment?'], explain: 'mind + -ing.' },
    { type: 'translate', dir: 'es-en', q: '¿Le importaría esperar un momento?', answers: ['Would you mind waiting a moment', 'Would you mind waiting for a moment', 'Would you mind waiting a minute'], explain: 'Would you mind + -ing.' },
    { type: 'order', words: ['Shall', 'take', 'we', 'a', 'break'], answer: 'Shall we take a break', explain: 'Shall we…?' }
  ],
  summary: {
    rules: ['Could you…? < Would you mind + -ing? < I was wondering if you could…', 'Would it be OK if I + pasado?', "Rechazar: I'm afraid… / I'd love to, but…"],
    avoid: ['Would you mind + to.', 'Responder "Yes" a Would you mind… para aceptar.', 'Órdenes directas con solo "please".'],
    remember: 'Más indirecto y más pasado = más cortés.'
  },
  sources: [
    { name: 'Wikipedia — English modal auxiliary verbs (could, might for politeness)', url: 'https://en.wikipedia.org/wiki/English_modal_auxiliary_verbs' },
    { name: 'Wikipedia — Politeness theory', url: 'https://en.wikipedia.org/wiki/Politeness_theory' }
  ],
  verification: 'could como forma más cortés ("Can/could you pass me the cheese?") y might como forma más indecisa o cortés revisados con el artículo sobre verbos modales ingleses; la cortesía indirecta con el artículo Politeness theory. Las fórmulas concretas (Would you mind + -ing, I was wondering if…) siguen guías de uso estándar (no verificadas con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
