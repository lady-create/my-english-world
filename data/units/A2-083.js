export default {
  id: 'A2-083',
  objective: 'Comprar con más detalle y hacer devoluciones o cambios: probarte ropa, decir que algo no queda, pedir un reembolso o un cambio y entender ofertas y formas de pago.',
  learn: [
    'Probar: Can I try this on? / Where are the fitting rooms?',
    'Problemas: It doesn\'t fit. / It\'s too tight. / It\'s broken / damaged.',
    'Devolver: I\'d like to return this. / Can I get a refund? / Can I exchange it for a smaller size?',
    'Pagar: Cash or card? / Do you take credit cards? / Here\'s the receipt.'
  ],
  realLife: 'Para comprar en tiendas físicas o en línea, entender las políticas de devolución y resolver problemas con un producto sin perder tu dinero.',
  prereq: ['A1-078 Shopping: Sizes and Prices', 'A2-054 Too and Enough', 'A2-007 Didn\'t: Negative'],
  sections: [
    { type: 'grammar', title: '1. En la tienda', html: `
<table class="t"><tr><th>Quieres…</th><th>Dices</th></tr>
<tr><td>Solo mirar</td><td>I'm just looking, thanks.</td></tr>
<tr><td>Probarte algo</td><td>Can I <b>try</b> this <b>on</b>? Where are the <b>fitting rooms</b>?</td></tr>
<tr><td>Otra talla / color</td><td>Do you have this <b>in a medium</b>? / <b>in blue</b>?</td></tr>
<tr><td>Decir cómo queda</td><td>It <b>fits</b> perfectly. / It <b>doesn't fit</b>. / It's <b>too tight</b> / <b>too loose</b>.</td></tr>
<tr><td>Ofertas</td><td>Is this <b>on sale</b>? Is there a <b>discount</b>?</td></tr>
<tr><td>Pagar</td><td>Do you <b>take</b> credit cards? — <b>Cash or card</b>?</td></tr></table>
<p><b>Fit</b> = la talla/forma te queda bien. <b>Suit</b> = el estilo o color te favorece: <i>That color <b>suits</b> you.</i></p>` },
    { type: 'grammar', title: '2. Devoluciones y cambios', html: `
<div class="card inner"><p><b>Explicar el problema</b> (pasado simple):</p>
<ul><li>I <b>bought</b> this jacket last week, but it <b>doesn't fit</b>.</li>
<li>I <b>ordered</b> it online, and it <b>arrived damaged</b>.</li>
<li>It <b>stopped working</b> after two days.</li></ul></div>
<table class="t"><tr><th>Pedir</th><th>Significa</th></tr>
<tr><td>I'd like to <b>return</b> this.</td><td>Quisiera devolver esto.</td></tr>
<tr><td>Can I get a <b>refund</b>?</td><td>¿Me pueden devolver el dinero?</td></tr>
<tr><td>Can I <b>exchange</b> it for a smaller size?</td><td>¿Puedo cambiarlo por una talla más chica?</td></tr>
<tr><td>Here's the <b>receipt</b>.</td><td>Aquí está el recibo/boleta.</td></tr></table>
<p>La tienda puede decir: <i>Do you have the receipt?</i> / <i>We can give you <b>store credit</b>.</i> (saldo para comprar en la tienda) / <i>Sale items <b>can't be returned</b>.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'try on', es: 'probarse (ropa)', sounds: 'trai ÁN', ipa: 'ˌtraɪ ˈɑn', ex: 'Can I try these jeans on?', exEs: '¿Puedo probarme estos jeans?', notes: '' },
      { en: 'fitting room', es: 'probador', sounds: 'FÍ-ring ruum', ipa: 'ˈfɪtɪŋ ˌrum', ex: 'The fitting rooms are at the back.', exEs: 'Los probadores están al fondo.', notes: '' },
      { en: 'fit', es: 'quedar (talla)', sounds: 'FÍT', ipa: 'ˈfɪt', ex: "These shoes don't fit me.", exEs: 'Estos zapatos no me quedan.', notes: '' },
      { en: 'tight / loose', es: 'apretado / suelto', sounds: 'TÁIT / LÚUS', ipa: 'ˈtaɪt / ˈlus', ex: "It's too tight. Do you have a bigger size?", exEs: 'Está muy apretado. ¿Tiene una talla más grande?', notes: 'loose ≠ lose.' },
      { en: 'on sale', es: 'en oferta', sounds: 'on SÉIL', ipa: 'ɑn ˈseɪl', ex: 'These shirts are on sale.', exEs: 'Estas camisas están en oferta.', notes: 'for sale = a la venta.' },
      { en: 'discount', es: 'descuento', sounds: 'DÍS-kaunt', ipa: 'ˈdɪskaʊnt', ex: "There's a 20% discount today.", exEs: 'Hoy hay 20 % de descuento.', notes: '' },
      { en: 'receipt', es: 'recibo, boleta', sounds: 'ri-SÍIT', ipa: 'rɪˈsit', ex: 'Keep the receipt.', exEs: 'Guarde el recibo.', notes: 'La p no suena.' },
      { en: 'return', es: 'devolver', sounds: 'ri-TÉRN', ipa: 'rɪˈtɜrn', ex: "I'd like to return this.", exEs: 'Quisiera devolver esto.', notes: '' },
      { en: 'refund', es: 'reembolso', sounds: 'RÍI-fand', ipa: 'ˈriˌfʌnd', ex: 'Can I get a refund?', exEs: '¿Me pueden reembolsar?', notes: '' },
      { en: 'exchange', es: 'cambiar (por otro)', sounds: 'eks-CHÉINCH', ipa: 'ɪksˈtʃeɪndʒ', ex: 'Can I exchange it for a medium?', exEs: '¿Puedo cambiarlo por una talla M?', notes: '' },
      { en: 'damaged', es: 'dañado', sounds: 'DÆ-micht', ipa: 'ˈdæmɪdʒd', ex: 'The box arrived damaged.', exEs: 'La caja llegó dañada.', notes: '' },
      { en: 'store credit', es: 'saldo en la tienda', sounds: 'STÓR KRÉ-dit', ipa: 'ˈstɔr ˌkrɛdət', ex: 'We can give you store credit.', exEs: 'Podemos darle saldo para la tienda.', notes: '' }
    ] },
    { type: 'pron', title: '4. Letras mudas de compras', html: `<p><b>receipt</b> /rɪˈsit/: la <b>p</b> no suena. <b>loose</b> /lus/ (suelto) tiene s sorda; <b>lose</b> /luz/ (perder) tiene s sonora.</p>`,
      items: [{ en: 'receipt', ipa: 'rɪˈsit' }, { en: 'loose', ipa: 'ˈlus' }, { en: "I'd like to return this.", ipa: 'aɪd ˈlaɪk tə rɪˈtɜrn ˈðɪs' }, { en: 'Can I try this on?', ipa: 'kən aɪ ˈtraɪ ðɪs ˈɑn' }] },
    { type: 'secrets', items: [
      { t: 'On sale vs. for sale', d: '"On sale" = con descuento. "For sale" = está a la venta (por ejemplo, un letrero en una casa).' },
      { t: 'Try it on', d: 'Con pronombre, va en medio: try it on, try them on (no ✗ try on it).' },
      { t: 'Guarda todo', d: 'Para devolver algo casi siempre te pedirán el receipt. Al comprar en línea, revisa la "return policy" (política de devoluciones) antes de pagar.' },
      { t: 'Fit vs. suit', d: 'Fit = talla. Suit = te favorece. "It fits, but it doesn\'t suit me" = me queda bien de talla, pero no me favorece.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: devolver una chaqueta', lines: [
      { who: 'Clerk', en: 'Hi, can I help you?', es: 'Hola, ¿la puedo ayudar?' },
      { who: 'You', en: "Yes. I bought this jacket last week, but it doesn't fit. It's too tight.", es: 'Sí. Compré esta chaqueta la semana pasada, pero no me queda. Está muy apretada.' },
      { who: 'Clerk', en: 'Do you have the receipt?', es: '¿Tiene el recibo?' },
      { who: 'You', en: "Yes, here it is. Can I exchange it for a large?", es: 'Sí, aquí está. ¿Puedo cambiarla por una talla L?' },
      { who: 'Clerk', en: "I'm sorry, we don't have it in a large. I can give you a refund or store credit.", es: 'Lo siento, no la tenemos en L. Puedo darle un reembolso o saldo para la tienda.' },
      { who: 'You', en: "A refund, please. I paid by card.", es: 'Un reembolso, por favor. Pagué con tarjeta.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Puedo probármelo?":', options: ['Can I try it on?', 'Can I try on it?', 'Can I prove it?'], answer: 0, explain: 'try it on.' },
    { type: 'mc', q: '"These shoes are on sale" significa…', options: ['están a la venta', 'están en oferta', 'están agotados'], answer: 1, explain: 'on sale.' },
    { type: 'mc', q: '"Quiero que me devuelvan el dinero":', options: ["I'd like a refund.", "I'd like a receipt.", "I'd like a discount."], answer: 0, explain: 'refund.' },
    { type: 'fill', q: "It's too ___ . Do you have a bigger size? (apretado)", answers: ['tight'], explain: 'tight.' },
    { type: 'fill', q: "These jeans don't ___ me. (quedar)", answers: ['fit'], explain: 'fit.' },
    { type: 'fill', q: 'Can I ___ it for a smaller size? (cambiar)', answers: ['exchange'], explain: 'exchange.' },
    { type: 'match', pairs: [['receipt', 'recibo'], ['fitting room', 'probador'], ['damaged', 'dañado'], ['store credit', 'saldo en la tienda']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I buyed this last week and it no fit."', answers: ["I bought this last week and it doesn't fit.", 'I bought this last week, but it doesn\'t fit.', 'I bought this last week and it does not fit.'], explain: "bought; doesn't fit." },
    { type: 'translate', dir: 'es-en', q: 'Quisiera devolver esto.', answers: ["I'd like to return this", 'I would like to return this', "I'd like to return this."], explain: 'return.' },
    { type: 'speak', say: "I ordered this online and it arrived damaged. Can I get a refund?", es: 'Lo pedí en línea y llegó dañado. ¿Me pueden reembolsar?' }
  ],
  test: [
    { type: 'mc', q: 'Te ofrecen ayuda, pero solo quieres mirar:', options: ["I'm just looking, thanks.", "I'm only see.", 'No help.'], answer: 0, explain: 'Fórmula fija.' },
    { type: 'mc', q: '"That color suits you" significa…', options: ['Ese color te queda bien (te favorece).', 'Ese color es tu talla.', 'Ese color está en oferta.'], answer: 0, explain: 'suit.' },
    { type: 'mc', q: 'La p de "receipt"…', options: ['suena fuerte', 'no suena'], answer: 1, explain: '/rɪˈsit/.' },
    { type: 'mc', q: 'La tienda dice "Sale items can\'t be returned". Significa…', options: ['Los artículos en oferta no se pueden devolver.', 'Puedes devolver todo.', 'La tienda está cerrada.'], answer: 0, explain: 'Política de devolución.' },
    { type: 'listen', say: 'Do you have this in a medium?', options: ['Do you have this in a medium?', 'Do you have this in a minute?', 'Do you have this in blue?'], answer: 0, explain: 'Talla.' },
    { type: 'fill', q: 'Do you ___ credit cards? (aceptan)', answers: ['take', 'accept'], explain: 'take / accept.' },
    { type: 'fill', q: 'Where are the ___ rooms? (probadores)', answers: ['fitting'], explain: 'fitting rooms.' },
    { type: 'fix', q: 'Corrige: "Can I try on them?"', answers: ['Can I try them on?', 'Can I try them on'], explain: 'Pronombre en medio.' },
    { type: 'translate', dir: 'es-en', q: 'La caja llegó dañada.', answers: ['The box arrived damaged', 'The box arrived damaged.', 'The package arrived damaged'], explain: 'arrived damaged.' },
    { type: 'order', words: ['get', 'Can', 'refund', 'a', 'I'], answer: 'Can I get a refund', explain: 'Pedir reembolso.' }
  ],
  summary: {
    rules: ['Probar: Can I try it on?', "Problema: It doesn't fit / It's too tight / It arrived damaged.", "Devolver: I'd like to return this / Can I get a refund / exchange it?", 'Guarda el receipt.'],
    avoid: ['"try on it".', 'Confundir on sale y for sale.', 'Pronunciar la p de receipt.'],
    remember: 'Return, refund, exchange, receipt.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — refund', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/refund_1' },
    { name: 'Oxford Learner\'s Dictionaries — receipt', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/receipt' }
  ],
  verification: 'Vocabulario de compras y devoluciones (fit/suit, on sale/for sale, refund, receipt) revisado con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
