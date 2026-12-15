export default {
  id: 'A2-063',
  objective: 'Usar los verbos que van seguidos de to + verbo: want, need, decide, hope, plan, promise, agree, refuse, learn, forget, offer y afford.',
  learn: [
    'Después de ciertos verbos va to + verbo base: I decided to study English.',
    'Lista clave: want, need, decide, hope, plan, promise, agree, refuse, learn, forget, offer, can\'t afford.',
    'Negativa del segundo verbo: not to: I decided not to go.',
    'Error típico: ✗ I want go → ✓ I want to go.'
  ],
  realLife: 'Para hablar de planes, decisiones y promesas: "I\'m planning to travel", "I promise to call you", "I can\'t afford to buy a car".',
  prereq: ['A2-062 Verbs + -ing', 'A2-023 Going To: Plans'],
  sections: [
    { type: 'grammar', title: '1. Verbos + to + verbo', html: `
<p>Otros verbos piden <b>to + verbo base</b> después. Muchos hablan de algo <b>futuro</b>: lo que quieres, planeas, decides o prometes hacer.</p>
<table class="t"><tr><th>Verbo</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>want</b></td><td>querer</td><td>I want <b>to learn</b> French.</td></tr>
<tr><td><b>need</b></td><td>necesitar</td><td>You need <b>to rest</b>.</td></tr>
<tr><td><b>decide</b></td><td>decidir</td><td>She decided <b>to change</b> jobs.</td></tr>
<tr><td><b>hope</b></td><td>esperar (desear)</td><td>I hope <b>to see</b> you soon.</td></tr>
<tr><td><b>plan</b></td><td>planear</td><td>We're planning <b>to move</b>.</td></tr>
<tr><td><b>promise</b></td><td>prometer</td><td>He promised <b>to call</b> me.</td></tr>
<tr><td><b>agree</b></td><td>aceptar, estar de acuerdo en</td><td>They agreed <b>to help</b> us.</td></tr>
<tr><td><b>refuse</b></td><td>negarse a</td><td>She refused <b>to pay</b>.</td></tr>
<tr><td><b>learn</b></td><td>aprender a</td><td>I learned <b>to swim</b> at ten.</td></tr>
<tr><td><b>forget</b></td><td>olvidarse de</td><td>Don't forget <b>to lock</b> the door.</td></tr>
<tr><td><b>offer</b></td><td>ofrecerse a</td><td>He offered <b>to drive</b> me home.</td></tr>
<tr><td><b>can't afford</b></td><td>no poder pagar</td><td>I can't afford <b>to buy</b> a car.</td></tr></table>` },
    { type: 'grammar', title: '2. La negativa: not to', html: `
<p>Para negar el <b>segundo</b> verbo, pon <b>not</b> antes de <b>to</b>:</p>
<ul><li><i>I decided <b>not to go</b> to the party.</i> (Decidí no ir.)</li>
<li><i>He promised <b>not to be</b> late again.</i> (Prometió no llegar tarde otra vez.)</li></ul>
<p>Compara con negar el <b>primer</b> verbo: <i>I <b>didn't decide</b> to go.</i> (No fui yo quien lo decidió.)</p>
<div class="card inner"><p>💡 <b>Aprender a, decidir, negarse a, olvidarse de…</b> En español estas preposiciones desaparecen en inglés: todo se resuelve con <b>to</b>. <i>Me olvidé de llamar</i> = <i>I forgot <b>to call</b>.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'decide', es: 'decidir', sounds: 'di-SÁID', ipa: 'dɪˈsaɪd', ex: 'I decided to study English.', exEs: 'Decidí estudiar inglés.', notes: '+ to.' },
      { en: 'hope', es: 'esperar (con deseo)', sounds: 'JÓUP', ipa: 'ˈhoʊp', ex: 'I hope to visit Cusco.', exEs: 'Espero visitar Cusco.', notes: 'Esperar el bus = wait for.' },
      { en: 'plan', es: 'planear', sounds: 'PLÆN', ipa: 'ˈplæn', ex: "We're planning to move.", exEs: 'Planeamos mudarnos.', notes: 'planning (doble n).' },
      { en: 'promise', es: 'prometer', sounds: 'PRÁ-mis', ipa: 'ˈprɑməs', ex: 'I promise to call you.', exEs: 'Prometo llamarte.', notes: '' },
      { en: 'agree', es: 'aceptar, estar de acuerdo', sounds: 'a-GRÍI', ipa: 'əˈɡri', ex: 'She agreed to help me.', exEs: 'Ella aceptó ayudarme.', notes: '' },
      { en: 'refuse', es: 'negarse a', sounds: 'ri-FIÚS', ipa: 'rɪˈfjuz', ex: 'He refused to answer.', exEs: 'Él se negó a responder.', notes: 'La s suena /z/.' },
      { en: 'learn', es: 'aprender', sounds: 'LÉRN', ipa: 'ˈlɜrn', ex: 'I learned to drive last year.', exEs: 'Aprendí a manejar el año pasado.', notes: '' },
      { en: 'forget', es: 'olvidar(se de)', sounds: 'for-GUÉT', ipa: 'fərˈɡɛt', ex: "Don't forget to buy bread.", exEs: 'No te olvides de comprar pan.', notes: 'Pasado: forgot.' },
      { en: 'offer', es: 'ofrecer(se)', sounds: 'Á-fer', ipa: 'ˈɔfər', ex: 'He offered to carry my bag.', exEs: 'Se ofreció a llevar mi bolso.', notes: '' },
      { en: "can't afford", es: 'no poder pagar', sounds: 'kænt a-FÓRD', ipa: 'ˈkænt əˈfɔrd', ex: "I can't afford to travel this year.", exEs: 'Este año no puedo pagar un viaje.', notes: '' },
      { en: 'move', es: 'mudarse', sounds: 'MÚUV', ipa: 'ˈmuv', ex: 'They decided to move to Arequipa.', exEs: 'Decidieron mudarse a Arequipa.', notes: '' },
      { en: 'save money', es: 'ahorrar dinero', sounds: 'séiv MÁ-ni', ipa: 'ˈseɪv ˈmʌni', ex: 'I need to save money.', exEs: 'Necesito ahorrar dinero.', notes: '' }
    ] },
    { type: 'pron', title: '4. "To" débil', html: `<p>En estas frases <b>to</b> casi siempre suena débil: /tə/. <i>want to</i> en conversación rápida suena "wanna" (no lo escribas así).</p>`,
      items: [{ en: 'I want to go.', ipa: 'aɪ ˈwɑnt tə ˈɡoʊ' }, { en: 'I decided to stay.', ipa: 'aɪ dɪˈsaɪdəd tə ˈsteɪ' }, { en: 'I promise to call you.', ipa: 'aɪ ˈprɑməs tə ˈkɔl ju' }, { en: "I can't afford it.", ipa: 'aɪ ˈkænt əˈfɔrd ɪt' }] },
    { type: 'secrets', items: [
      { t: 'Truco: mirar al futuro', d: 'Querer, planear, decidir, prometer, esperar… son cosas que todavía no pasan. Por eso muchas veces van con "to", que "apunta" hacia adelante.' },
      { t: 'Hope ≠ wait', d: '"Espero verte" = I hope to see you (deseo). "Espero el bus" = I\'m waiting for the bus (tiempo).' },
      { t: 'Afford', d: '"I can\'t afford it" (no me alcanza) es una frase muy común al comprar. Se usa casi siempre con can / can\'t.' },
      { t: 'Learn to vs. learn about', d: '"Learn to swim" = aprender a nadar (habilidad). "Learn about history" = aprender sobre historia (tema).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planes para el año', lines: [
      { who: 'Leo', en: 'What are your plans for next year?', es: '¿Cuáles son tus planes para el próximo año?' },
      { who: 'You', en: "I want to learn to drive. And I'm planning to move to a bigger apartment.", es: 'Quiero aprender a manejar. Y planeo mudarme a un departamento más grande.' },
      { who: 'Leo', en: 'Nice! Can you afford it?', es: '¡Qué bien! ¿Te alcanza?' },
      { who: 'You', en: "Not yet. I need to save money first. I decided not to travel this summer.", es: 'Todavía no. Primero necesito ahorrar. Decidí no viajar este verano.' },
      { who: 'Leo', en: 'I can help you move. I promise to bring my car!', es: 'Puedo ayudarte con la mudanza. ¡Prometo traer mi carro!' },
      { who: 'You', en: "Thanks! Don't forget to tell me when you're free.", es: '¡Gracias! No te olvides de decirme cuándo estás libre.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I want ___ French.', options: ['learn', 'to learn', 'learning'], answer: 1, explain: 'want + to.' },
    { type: 'mc', q: 'She decided ___ jobs.', options: ['to change', 'changing', 'change'], answer: 0, explain: 'decide + to.' },
    { type: 'mc', q: '"Decidí no ir":', options: ['I decided to not going.', "I didn't decided to go.", 'I decided not to go.'], answer: 2, explain: 'not to + verbo.' },
    { type: 'fill', q: "Don't forget ___ the door. (lock)", answers: ['to lock'], explain: 'forget + to.' },
    { type: 'fill', q: 'He promised ___ me. (call)', answers: ['to call'], explain: 'promise + to.' },
    { type: 'fill', q: 'I learned ___ when I was ten. (swim)', answers: ['to swim'], explain: 'learn + to.' },
    { type: 'match', pairs: [['refuse', 'negarse a'], ['agree', 'aceptar'], ['offer', 'ofrecerse a'], ["can't afford", 'no poder pagar']], explain: 'Verbos + to.' },
    { type: 'fix', q: 'Corrige: "I need go to the bank."', answers: ['I need to go to the bank.', 'I need to go to the bank'], explain: 'need + to.' },
    { type: 'translate', dir: 'es-en', q: 'Espero verte pronto.', answers: ['I hope to see you soon', 'I hope to see you soon.'], explain: 'hope + to.' },
    { type: 'write', q: 'Escribe 3 planes o decisiones para este año con want to, plan to y decide (not) to.', model: "I want to run a 10K race. I'm planning to visit my aunt in Trujillo. I decided not to buy new clothes for three months.", checklist: ['Usas to + verbo base', 'Al menos una negativa con not to', 'Sin -ing después de want/plan/decide'] }
  ],
  test: [
    { type: 'mc', q: 'They agreed ___ us.', options: ['helping', 'to help', 'help'], answer: 1, explain: 'agree + to.' },
    { type: 'mc', q: '"Se negó a pagar":', options: ['She refused to pay.', 'She refused paying.', 'She refused pay.'], answer: 0, explain: 'refuse + to.' },
    { type: 'mc', q: '"I can\'t afford to buy it" significa…', options: ['No quiero comprarlo.', 'No me alcanza para comprarlo.', 'No sé comprarlo.'], answer: 1, explain: 'afford.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I enjoy to dance.', 'I hope to dance.', 'I hope dancing.'], answer: 1, explain: 'hope + to; enjoy + -ing.' },
    { type: 'listen', say: "We're planning to move next year.", options: ["We're planning to move next year.", "We're planning a move next year.", "We're planning to meet next year."], answer: 0, explain: 'plan + to.' },
    { type: 'fill', q: 'He offered ___ me home. (drive)', answers: ['to drive'], explain: 'offer + to.' },
    { type: 'fill', q: 'I need ___ money. (save)', answers: ['to save'], explain: 'need + to.' },
    { type: 'fix', q: 'Corrige: "He promised to not be late."', answers: ['He promised not to be late.', 'He promised not to be late'], explain: 'not to.' },
    { type: 'translate', dir: 'es-en', q: 'Me olvidé de comprar pan.', answers: ['I forgot to buy bread', 'I forgot to buy bread.', 'I forgot to buy some bread'], explain: 'forget + to; sin "of".' },
    { type: 'order', words: ['decided', 'She', 'to', 'not', 'come'], answer: 'She decided not to come', explain: 'decide + not to.' }
  ],
  summary: {
    rules: ['want, need, decide, hope, plan, promise, agree, refuse, learn, forget, offer, afford + to + verbo.', 'Negativa del segundo verbo: not to.', 'Preposiciones del español (a, de) → to.'],
    avoid: ['"I want go".', '"I decided to not going".', '"I forgot of call".'],
    remember: 'Planes y decisiones → to + verbo.'
  },
  sources: [
    { name: 'British Council LearnEnglish — Verbs followed by -ing or infinitive', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/verbs-followed-ing-or-infinitive' },
    { name: 'Oxford Learner\'s Dictionaries — afford', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/afford' }
  ],
  verification: 'Lista de verbos + to contrastada con British Council y con los patrones del diccionario Oxford (decide to do something). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
