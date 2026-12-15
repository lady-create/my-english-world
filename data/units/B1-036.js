export default {
  id: 'B1-036',
  objective: 'Formar la pasiva en futuro (will be / is going to be + participio) y en Present Perfect (has/have been + participio).',
  learn: [
    'Futuro: will be + participio: The results will be announced tomorrow.',
    'Plan: am/is/are going to be + participio: The old school is going to be demolished.',
    'Present Perfect: has / have been + participio: My flight has been canceled.',
    'Negativa y pregunta: It hasn\'t been decided yet. Has the package been sent?'
  ],
  realLife: 'Para dar y recibir actualizaciones: "Your order has been shipped", "The meeting has been moved to Friday", "You will be notified by email".',
  prereq: ['B1-031 Passive: Present', 'B1-001 Present Perfect vs. Past Simple', 'B1-015 Future Forms Review'],
  sections: [
    { type: 'grammar', title: '1. Futuro pasivo', html: `
<table class="t"><tr><th></th><th>will be + participio</th><th>be going to be + participio</th></tr>
<tr><td>Afirmativa</td><td><i>The winners <b>will be announced</b> on Monday.</i></td><td><i>A new park <b>is going to be built</b> here.</i></td></tr>
<tr><td>Negativa</td><td><i>You <b>won't be charged</b> for the delivery.</i></td><td><i>The road <b>isn't going to be closed</b>.</i></td></tr>
<tr><td>Pregunta</td><td><i><b>Will</b> lunch <b>be provided</b>?</i></td><td><i><b>Is</b> the meeting <b>going to be recorded</b>?</i></td></tr></table>` },
    { type: 'grammar', title: '2. Present Perfect pasivo', html: `
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td><i>Your order <b>has been shipped</b>.<br>The tickets <b>have been sold</b>.</i></td><td><i>It <b>hasn't been decided</b> yet.</i></td><td><i><b>Has</b> the package <b>been sent</b>?</i></td></tr></table>
<p>Se usa igual que el Present Perfect activo: resultado presente, novedades, con <i>just, already, yet</i>.</p>
<p><i>The meeting <b>has just been moved</b> to Friday.</i></p>
<p><i>Have the invitations <b>been sent yet</b>?</i></p>
<p>⚠️ No olvides <b>been</b>: ✗ <i>My flight has canceled</i> (significaría que el vuelo canceló algo) → ✓ <i>My flight <b>has been</b> canceled.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'announce', es: 'anunciar', sounds: 'a-NÁUNS', ipa: 'əˈnaʊns', ex: 'The results will be announced tomorrow.', exEs: 'Los resultados se anunciarán mañana.', notes: '' },
      { en: 'demolish', es: 'demoler', sounds: 'di-MÓ-lish', ipa: 'dɪˈmɑlɪʃ', ex: 'The old school is going to be demolished.', exEs: 'Van a demoler el colegio viejo.', notes: '' },
      { en: 'ship', es: 'enviar (un pedido)', sounds: 'SHÍP', ipa: 'ˈʃɪp', ex: 'Your order has been shipped.', exEs: 'Tu pedido ha sido enviado.', notes: '' },
      { en: 'order', es: 'pedido', sounds: 'ÓR-der', ipa: 'ˈɔrdər', ex: 'Has my order been sent?', exEs: '¿Ya enviaron mi pedido?', notes: '' },
      { en: 'charge', es: 'cobrar', sounds: 'CHÁRCH', ipa: 'ˈtʃɑrdʒ', ex: "You won't be charged.", exEs: 'No se le cobrará.', notes: '' },
      { en: 'provide', es: 'proporcionar, dar', sounds: 'pro-VÁID', ipa: 'prəˈvaɪd', ex: 'Will lunch be provided?', exEs: '¿Se dará almuerzo?', notes: '' },
      { en: 'notify', es: 'notificar, avisar', sounds: 'NÓU-ti-fai', ipa: 'ˈnoʊt̬əˌfaɪ', ex: 'You will be notified by email.', exEs: 'Se le notificará por correo.', notes: '' },
      { en: 'postpone', es: 'posponer', sounds: 'poust-PÓUN', ipa: 'poʊstˈpoʊn', ex: 'The match has been postponed.', exEs: 'El partido ha sido pospuesto.', notes: '' },
      { en: 'move (a meeting)', es: 'cambiar (de fecha)', sounds: 'MÚUV', ipa: 'ˈmuv', ex: 'The meeting has been moved to Friday.', exEs: 'La reunión se pasó al viernes.', notes: '' },
      { en: 'decide', es: 'decidir', sounds: 'di-SÁID', ipa: 'dɪˈsaɪd', ex: "It hasn't been decided yet.", exEs: 'Todavía no se ha decidido.', notes: '' },
      { en: 'delivery', es: 'entrega, envío', sounds: 'di-LÍ-ve-ri', ipa: 'dɪˈlɪvəri', ex: 'Delivery is free.', exEs: 'El envío es gratis.', notes: '' },
      { en: 'approve', es: 'aprobar', sounds: 'a-PRÚUV', ipa: 'əˈpruv', ex: 'Your application has been approved.', exEs: 'Tu solicitud ha sido aprobada.', notes: '' }
    ] },
    { type: 'pron', title: '4. "has been" reducido', html: `<p><b>has been</b> se oye /həz bɪn/ o <i>'s been</i> /z bɪn/: <i>It's been sent</i>. <b>will be</b> → /wəl bi/ o <i>'ll be</i>: <i>It'll be done</i>.</p>`,
      items: [{ en: 'Your order has been shipped.', ipa: 'jər ˈɔrdər həz bɪn ˈʃɪpt' }, { en: "It's been canceled.", ipa: 'ɪts bɪn ˈkænsəld' }, { en: 'You will be notified.', ipa: 'ju wəl bi ˈnoʊt̬əˌfaɪd' }, { en: 'postponed', ipa: 'poʊstˈpoʊnd' }] },
    { type: 'secrets', items: [
      { t: 'Correos automáticos', d: '"Your password has been changed", "Your payment has been received": los correos automáticos están llenos de Present Perfect pasivo.' },
      { t: 'Atención al cliente', d: '"Has my order been shipped yet?" es la pregunta perfecta para consultar un pedido.' },
      { t: 'Malas noticias suaves', d: '"The event has been canceled" suena menos personal que "We canceled the event". Las empresas lo usan mucho.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: consultar un pedido', lines: [
      { who: 'You', en: "Hi, I ordered a laptop last week. Has it been shipped yet?", es: 'Hola, pedí una laptop la semana pasada. ¿Ya la enviaron?' },
      { who: 'Agent', en: "Let me check. Yes, it has been shipped. It will be delivered on Thursday.", es: 'Déjeme revisar. Sí, ha sido enviada. Será entregada el jueves.' },
      { who: 'You', en: 'Will I be charged for delivery?', es: '¿Me cobrarán el envío?' },
      { who: 'Agent', en: "No, you won't. Delivery is free for orders over 500 soles.", es: 'No. El envío es gratis para pedidos de más de 500 soles.' },
      { who: 'You', en: 'Great. And will I be notified when it arrives?', es: 'Genial. ¿Y me avisarán cuando llegue?' },
      { who: 'Agent', en: "Yes, you'll be sent a text message with the tracking number.", es: 'Sí, se le enviará un mensaje de texto con el número de seguimiento.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The results ___ tomorrow.', options: ['will be announced', 'will announce', 'are announce'], answer: 0, explain: 'will be + participio.' },
    { type: 'mc', q: 'My flight ___ .', options: ['has been canceled', 'has canceled', 'is cancel'], answer: 0, explain: 'has been + participio.' },
    { type: 'mc', q: '___ the package been sent?', options: ['Has', 'Is', 'Did'], answer: 0, explain: 'Has + sujeto + been.' },
    { type: 'fill', q: 'A new park is going to ___ built here.', answers: ['be'], explain: 'going to be.' },
    { type: 'fill', q: "It hasn't ___ decided yet.", answers: ['been'], explain: 'been.' },
    { type: 'fill', q: 'You will be ___ by email. (notify)', answers: ['notified'], explain: 'Participio.' },
    { type: 'match', pairs: [['postpone', 'posponer'], ['charge', 'cobrar'], ['approve', 'aprobar'], ['delivery', 'entrega']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The meeting has moved to Friday." (pasiva)', answers: ['The meeting has been moved to Friday.', 'The meeting has been moved to Friday'], explain: 'has been + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Tu pedido ha sido enviado.', answers: ['Your order has been shipped', 'Your order has been sent'], explain: 'Present Perfect pasivo.' },
    { type: 'speak', say: 'Has my order been shipped yet?', es: 'Consulta por un pedido.' }
  ],
  test: [
    { type: 'mc', q: '"The match has been postponed" significa:', options: ['El partido fue pospuesto (y sigue así).', 'El partido pospuso algo.'], answer: 0, explain: 'Pasiva.' },
    { type: 'mc', q: '___ lunch be provided?', options: ['Will', 'Does', 'Has'], answer: 0, explain: 'Will + be + participio.' },
    { type: 'mc', q: 'Your application ___ approved.', options: ['has been', 'has', 'is being been'], answer: 0, explain: 'has been.' },
    { type: 'mc', q: "You ___ charged for the delivery.", options: ["won't be", "won't", "haven't"], answer: 0, explain: "won't be + participio." },
    { type: 'listen', say: 'The meeting has been moved to Friday.', options: ['The meeting has been moved to Friday.', 'The meeting has been moved to Monday.', 'The meeting was moved on Friday.'], answer: 0, explain: 'has been / Friday.' },
    { type: 'fill', q: 'The old school is going to be ___ . (demoler)', answers: ['demolished'], explain: 'demolished.' },
    { type: 'fill', q: 'Have the invitations been sent ___ ? (ya)', answers: ['yet'], explain: 'yet.' },
    { type: 'fix', q: 'Corrige: "The tickets have sold." (se vendieron todas, pasiva)', answers: ['The tickets have been sold.', 'The tickets have been sold'], explain: 'have been sold.' },
    { type: 'translate', dir: 'es-en', q: 'Los resultados se anunciarán mañana.', answers: ['The results will be announced tomorrow', 'The results are going to be announced tomorrow'], explain: 'Futuro pasivo.' },
    { type: 'order', words: ['been', 'has', 'order', 'your', 'shipped'], answer: 'your order has been shipped', explain: 'Present Perfect pasivo.' }
  ],
  summary: {
    rules: ['will be + participio.', 'be going to be + participio.', 'has / have been + participio.'],
    avoid: ['Omitir been: "has canceled" (pasiva).', 'Omitir be después de will.'],
    remember: 'Ha sido enviado = has been sent.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Oxford Learner\'s Dictionaries — postpone', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/postpone' }
  ],
  verification: 'Pasiva en futuro y en Present Perfect revisada con la descripción de la voz pasiva inglesa. Diálogo y precios ficticios. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
