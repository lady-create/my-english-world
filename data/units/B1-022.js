export default {
  id: 'B1-022',
  objective: 'Usar el primer condicional (if + presente, will + verbo) para situaciones futuras reales o probables: planes, advertencias, promesas y negociaciones.',
  learn: [
    'Forma: If + presente simple, will / won\'t + verbo: If it rains, we\'ll stay at home.',
    'Nunca will en la cláusula con if: ✗ If it will rain.',
    'Variantes en el resultado: might, can, should, going to, imperativo: If you see Ana, tell her to call me.',
    'Usos: advertencias (If you touch it, you\'ll burn yourself), promesas (If you help me, I\'ll buy you lunch), planes condicionados.'
  ],
  realLife: 'Para negociar ("If you lower the price, I\'ll take two"), advertir ("If you don\'t hurry, we\'ll miss the bus") y hacer planes que dependen de algo ("If I finish early, I\'ll join you").',
  prereq: ['B1-021 Zero Conditional Review', 'B1-017 When, As Soon As (Future Time Clauses)', 'B1-015 Future Forms Review'],
  sections: [
    { type: 'grammar', title: '1. Forma', html: `
<table class="t"><tr><th>Condición (presente)</th><th>Resultado (futuro)</th></tr>
<tr><td><i>If it <b>rains</b>,</i></td><td><i>we'<b>ll stay</b> at home.</i></td></tr>
<tr><td><i>If you <b>don't hurry</b>,</i></td><td><i>we'<b>ll miss</b> the bus.</i></td></tr>
<tr><td><i>If I <b>have</b> time,</i></td><td><i>I <b>might</b> call you.</i></td></tr>
<tr><td><i>If you <b>see</b> Ana,</i></td><td><i><b>tell</b> her to call me.</i></td></tr></table>
<p>Pregunta: <i>What <b>will</b> you do if you <b>don't get</b> the job?</i></p>
<p>Orden invertido: <i>We'll stay at home <b>if</b> it rains.</i> (sin coma)</p>` },
    { type: 'grammar', title: '2. Usos frecuentes', html: `
<div class="card inner"><p><b>Advertencia</b>: <i>If you touch that, you'<b>ll</b> burn yourself.</i></p>
<p><b>Promesa / trato</b>: <i>If you help me move, I'<b>ll</b> buy you dinner.</i></p>
<p><b>Amenaza suave</b>: <i>If you're late again, I <b>won't</b> wait for you.</i></p>
<p><b>Negociación</b>: <i>If you give me a discount, I'<b>ll</b> buy two.</i></p></div>
<p><b>Cero vs. primero</b>: <i>If you heat ice, it melts</i> (siempre). <i>If you leave the ice cream in the sun, it'll melt</i> (esta situación concreta).</p>
<p>⚠️ En español también se usa presente: <i>Si llueve, nos quedamos / nos quedaremos.</i> En inglés, la segunda parte normalmente lleva <i>will</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'miss', es: 'perder (transporte)', sounds: 'MÍS', ipa: 'ˈmɪs', ex: "If we don't hurry, we'll miss the bus.", exEs: 'Si no nos apuramos, perderemos el bus.', notes: '' },
      { en: 'burn yourself', es: 'quemarse', sounds: 'BÉRN yor-self', ipa: 'ˈbərn jərˌsɛlf', ex: "If you touch it, you'll burn yourself.", exEs: 'Si lo tocas, te vas a quemar.', notes: '' },
      { en: 'discount', es: 'descuento', sounds: 'DÍS-kaunt', ipa: 'ˈdɪsˌkaʊnt', ex: "If you give me a discount, I'll buy two.", exEs: 'Si me hace descuento, compro dos.', notes: '' },
      { en: 'lower', es: 'bajar (precio)', sounds: 'LÓU-er', ipa: 'ˈloʊər', ex: "If you lower the price, I'll take it.", exEs: 'Si baja el precio, me lo llevo.', notes: '' },
      { en: 'deal', es: 'trato', sounds: 'DÍIL', ipa: 'ˈdil', ex: "It's a deal!", exEs: '¡Trato hecho!', notes: '' },
      { en: 'get the job', es: 'conseguir el trabajo', sounds: 'get da YÓB', ipa: 'ˈɡɛt ðə ˈdʒɑb', ex: "If I get the job, I'll move to Lima.", exEs: 'Si consigo el trabajo, me mudo a Lima.', notes: '' },
      { en: 'hurry', es: 'apurarse', sounds: 'JÉ-ri', ipa: 'ˈhəri', ex: "If you don't hurry, you'll be late.", exEs: 'Si no te apuras, llegarás tarde.', notes: '' },
      { en: 'warn', es: 'advertir', sounds: 'UÓRN', ipa: 'ˈwɔrn', ex: "I'm warning you: if you're late, I'll leave.", exEs: 'Te advierto: si llegas tarde, me voy.', notes: '' },
      { en: 'pass (an exam)', es: 'aprobar', sounds: 'PÆS', ipa: 'ˈpæs', ex: "If you study, you'll pass.", exEs: 'Si estudias, aprobarás.', notes: '' },
      { en: 'fail', es: 'reprobar, fallar', sounds: 'FÉIL', ipa: 'ˈfeɪl', ex: "If you don't study, you might fail.", exEs: 'Si no estudias, podrías reprobar.', notes: '' },
      { en: 'move (house)', es: 'mudarse', sounds: 'MÚUV', ipa: 'ˈmuv', ex: "If you help me move, I'll buy you dinner.", exEs: 'Si me ayudas con la mudanza, te invito a cenar.', notes: '' },
      { en: 'What if…?', es: '¿Y si…?', sounds: 'uot ÍF', ipa: 'ˈwʌt ˈɪf', ex: "What if it rains?", exEs: '¿Y si llueve?', notes: '' }
    ] },
    { type: 'pron', title: '4. "\'ll" después del sujeto', html: `<p>El sonido <b>'ll</b> es una /l/ oscura muy corta: <i>we'll</i> /wil/, <i>you'll</i> /jul/, <i>it'll</i> /ˈɪt̬l/. Si no lo pronuncias, la frase suena a presente: <i>we stay</i> vs. <i>we'll stay</i>.</p>`,
      items: [{ en: "If it rains, we'll stay at home.", ipa: 'ɪf ɪt ˈreɪnz wil ˈsteɪ ət ˈhoʊm' }, { en: "It'll melt.", ipa: 'ˈɪt̬l ˈmɛlt' }, { en: "You'll burn yourself.", ipa: 'jul ˈbərn jərˈsɛlf' }, { en: 'discount', ipa: 'ˈdɪsˌkaʊnt' }] },
    { type: 'secrets', items: [
      { t: 'Regatear en inglés', d: '"If I buy three, will you give me a better price?" es la estructura perfecta para negociar en un mercado.' },
      { t: 'Unless llega pronto', d: '"If you don\'t…" se puede decir con "unless": lo verás en la próxima unidad.' },
      { t: 'What if…?', d: '"What if…?" + presente plantea una posibilidad preocupante: "What if nobody comes?" (¿Y si no viene nadie?).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un mercado', lines: [
      { who: 'You', en: 'How much is this alpaca scarf?', es: '¿Cuánto cuesta esta chalina de alpaca?' },
      { who: 'Seller', en: "It's 80 soles.", es: 'Cuesta 80 soles.' },
      { who: 'You', en: "If I buy two, will you give me a discount?", es: 'Si compro dos, ¿me hace un descuento?' },
      { who: 'Seller', en: "If you take two, I'll give them to you for 140.", es: 'Si se lleva dos, se los dejo en 140.' },
      { who: 'You', en: "If you make it 130, I'll take them now.", es: 'Si lo deja en 130, me los llevo ahora.' },
      { who: 'Seller', en: "OK, it's a deal!", es: '¡Bueno, trato hecho!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "If it ___ , we'll stay at home.", options: ['rains', 'will rain', 'rained'], answer: 0, explain: 'Presente después de if.' },
    { type: 'mc', q: "If you don't hurry, we ___ the bus.", options: ["'ll miss", 'miss always', 'missed'], answer: 0, explain: 'will en el resultado.' },
    { type: 'mc', q: 'If you see Ana, ___ her to call me.', options: ['tell', "you'd tell", 'telling'], answer: 0, explain: 'Imperativo.' },
    { type: 'fill', q: "If you touch it, you'll burn ___ .", answers: ['yourself'], explain: 'burn yourself.' },
    { type: 'fill', q: "If I ___ (get) the job, I'll move to Lima.", answers: ['get'], explain: 'Presente.' },
    { type: 'fill', q: "If you don't study, you ___ fail. (podrías)", answers: ['might', 'could', 'may'], explain: 'Modal de posibilidad.' },
    { type: 'match', pairs: [['discount', 'descuento'], ['deal', 'trato'], ['warn', 'advertir'], ['fail', 'reprobar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "If you will help me, I will buy you dinner."', answers: ["If you help me, I'll buy you dinner.", 'If you help me, I will buy you dinner.', "If you help me I'll buy you dinner."], explain: 'Sin will después de if.' },
    { type: 'translate', dir: 'es-en', q: 'Si baja el precio, me lo llevo.', answers: ["If you lower the price, I'll take it", 'If you lower the price, I will take it', "If you lower the price I'll take it"], explain: 'Primer condicional.' },
    { type: 'speak', say: "If I finish work early, I'll join you for dinner.", es: 'Haz un plan que depende de algo.' }
  ],
  test: [
    { type: 'mc', q: 'What ___ you do if you don\'t get the job?', options: ['will', 'do', 'did'], answer: 0, explain: 'Pregunta en primer condicional.' },
    { type: 'mc', q: "If you leave the ice cream in the sun, it ___ .", options: ["'ll melt", 'melted', "'d melted"], answer: 0, explain: 'Situación concreta futura.' },
    { type: 'mc', q: 'If you study, you ___ .', options: ["'ll pass", 'passed', 'would passed'], answer: 0, explain: 'Resultado probable.' },
    { type: 'mc', q: '___ it rains? (¿Y si llueve?)', options: ['What if', 'If what'], answer: 0, explain: 'What if…?' },
    { type: 'listen', say: "If it rains, we'll stay at home.", options: ["If it rains, we'll stay at home.", 'If it rains, we stay at home.', "If it rained, we'd stay at home."], answer: 0, explain: "we'll." },
    { type: 'fill', q: "It's a ___ ! (trato hecho)", answers: ['deal'], explain: 'deal.' },
    { type: 'fill', q: "If you help me ___ , I'll buy you dinner. (mudanza)", answers: ['move'], explain: 'move.' },
    { type: 'fix', q: 'Corrige: "If I will see her, I tell her."', answers: ["If I see her, I'll tell her.", 'If I see her, I will tell her.', "If I see her I'll tell her."], explain: 'if + presente, will.' },
    { type: 'translate', dir: 'es-en', q: 'Si no te apuras, llegarás tarde.', answers: ["If you don't hurry, you'll be late", 'If you do not hurry, you will be late', "If you don't hurry you'll be late", "If you don't hurry, you will be late"], explain: 'Advertencia.' },
    { type: 'order', words: ["we'll", 'if', 'it', 'stay', 'rains', 'home'], answer: "if it rains we'll stay home", explain: 'if + presente, will.' }
  ],
  summary: {
    rules: ['If + presente, will + verbo.', 'Resultado también con might, can, should o imperativo.', 'Advertencias, promesas, tratos, planes.'],
    avoid: ['will después de if.', 'Omitir \'ll en el resultado.'],
    remember: 'Si pasa A (presente), pasará B (will).'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences (first conditional)', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Oxford Learner\'s Dictionaries — discount', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/discount_1' }
  ],
  verification: 'Forma y usos del primer condicional revisados con la descripción de oraciones condicionales del inglés. Precios del diálogo ficticios. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
