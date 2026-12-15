export default {
  id: 'A1-078',
  objective: 'Comprar ropa y otros productos en inglés: pedir tallas y colores, probarte cosas, comparar precios y decidir, usando comparativos y superlativos.',
  learn: [
    'Tallas: small, medium, large, extra large (S, M, L, XL); números de calzado.',
    'Frases clave: Do you have this in a smaller size? / It\'s too big / It doesn\'t fit.',
    'Comparar al comprar: This one is cheaper / the most comfortable / not as nice as…',
    'Decidir y pagar: I\'ll take it / I\'ll think about it / Can I return it?'
  ],
  realLife: 'Para comprar ropa, zapatos o tecnología en viajes o tiendas en línea en inglés, y entender las etiquetas y políticas de devolución.',
  prereq: ['A1-058 I\'d Like...', 'A1-073 Irregular Comparatives', 'A1-076 Superlatives with Most'],
  sections: [
    { type: 'text', title: '1. Tallas y "fit"', html: `
<table class="t"><tr><th>Frase</th><th>Significado</th></tr>
<tr><td>What size are you? / What's your size?</td><td>¿Qué talla eres?</td></tr>
<tr><td>I'm a medium. / I'm a size 8.</td><td>Soy talla M. / Soy talla 8.</td></tr>
<tr><td>Can I try it on?</td><td>¿Me lo puedo probar?</td></tr>
<tr><td>It's <b>too</b> big / small / long / tight.</td><td>Es <b>demasiado</b> grande / pequeño / largo / ajustado.</td></tr>
<tr><td>It <b>fits</b> (me) perfectly. / It doesn't fit.</td><td>Me queda perfecto (de talla). / No me queda.</td></tr>
<tr><td>It <b>suits</b> you. / It looks great on you.</td><td>Te queda bien (de estilo). / Se te ve genial.</td></tr>
<tr><td>Do you have this in a <b>smaller</b> size / in <b>blue</b>?</td><td>¿Tiene esto en una talla más pequeña / en azul?</td></tr></table>
<p><b>fit</b> = la talla es correcta. <b>suit</b> = el estilo o color te favorece.</p>` },
    { type: 'text', title: '2. Precios, ofertas y decisiones', html: `
<ul>
<li><b>How much is it?</b> / How much are they? (zapatos, jeans: plural)</li>
<li><b>It's on sale.</b> = Está en oferta. <b>20% off</b> = 20 % de descuento. <b>Buy one, get one free.</b> = 2×1.</li>
<li>Comparar: <i>The black ones are cheaper, but the brown ones are more comfortable.</i></li>
<li>Decidir: <b>I'll take it / them.</b> (Me lo/los llevo.) · <b>I'll think about it.</b> (Lo voy a pensar.) · <b>I'm just looking, thanks.</b> (Solo estoy mirando.)</li>
<li>Devoluciones: <b>Can I return it?</b> · <b>Can I exchange it?</b> (¿Puedo cambiarlo?) · <b>Keep your receipt.</b></li>
</ul>
<p><b>Ojo con "one / ones":</b> para no repetir el sustantivo: <i>I like the red <b>one</b></i> (singular) / <i>the black <b>ones</b></i> (plural).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'size', es: 'talla, tamaño', sounds: 'SÁIZ', ipa: 'saɪz', ex: 'Do you have a bigger size?', exEs: '¿Tiene una talla más grande?', notes: 'z sonora.' },
      { en: 'try on', es: 'probarse', sounds: 'trai ÓN', ipa: 'ˈtraɪ ˈɑn', ex: 'Can I try these on?', exEs: '¿Me puedo probar estos?', notes: 'try it/them on.' },
      { en: 'fitting room', es: 'probador', sounds: 'FÍ-ring rum', ipa: 'ˈfɪtɪŋ ˌrum', ex: 'Where are the fitting rooms?', exEs: '¿Dónde están los probadores?', notes: 'También changing room.' },
      { en: 'fit', es: 'quedar (de talla)', sounds: 'FÍT', ipa: 'fɪt', ex: "These jeans don't fit me.", exEs: 'Estos jeans no me quedan.', notes: 'Talla.' },
      { en: 'suit', es: 'quedar bien (de estilo)', sounds: 'SÚT', ipa: 'sut', ex: 'That color really suits you.', exEs: 'Ese color te queda muy bien.', notes: 'suit = terno también.' },
      { en: 'too', es: 'demasiado', sounds: 'TÚ', ipa: 'tu', ex: "It's too expensive.", exEs: 'Es demasiado caro.', notes: 'too + adjetivo (negativo).' },
      { en: 'tight', es: 'ajustado, apretado', sounds: 'TÁIT', ipa: 'taɪt', ex: 'The shoes are too tight.', exEs: 'Los zapatos están demasiado apretados.', notes: 'loose = suelto.' },
      { en: '20% off', es: '20 % de descuento', sounds: 'TUÉN-ti per-SÉNT OF', ipa: 'ˈtwɛnti pərˈsɛnt ˈɔf', ex: 'Everything is 30% off today.', exEs: 'Hoy todo tiene 30 % de descuento.', notes: '"30% off" = thirty percent off.' },
      { en: "I'll take it.", es: 'Me lo llevo.', sounds: 'ail TÉIK it', ipa: 'aɪl ˈteɪk ɪt', ex: "It's perfect. I'll take it.", exEs: 'Es perfecto. Me lo llevo.', notes: 'Plural: I\'ll take them.' },
      { en: "I'm just looking.", es: 'Solo estoy mirando.', sounds: 'aim yust LÚ-king', ipa: 'aɪm ˈdʒʌst ˈlʊkɪŋ', ex: "Can I help you? — I'm just looking, thanks.", exEs: '¿Le ayudo? — Solo estoy mirando, gracias.', notes: 'Muy útil.' },
      { en: 'return', es: 'devolver', sounds: 'ri-TÉRN', ipa: 'rɪˈtɜrn', ex: 'Can I return it if it doesn\'t fit?', exEs: '¿Puedo devolverlo si no me queda?', notes: 'exchange = cambiar.' },
      { en: 'the … one(s)', es: 'el/la/los … (sin repetir)', sounds: 'de RÉD uan', ipa: 'ðə ˈrɛd wʌn', ex: 'I prefer the blue one.', exEs: 'Prefiero el azul.', notes: 'ones para plural.' }
    ] },
    { type: 'pron', title: '4. too, two, to', html: `<p><b>too</b> (demasiado), <b>two</b> (dos) y <b>to</b> (a, hacia) suenan igual en su forma fuerte: /tu/. Pero <i>to</i> casi siempre es débil /tə/, y <i>too</i> lleva acento.</p>`,
      items: [{ en: "It's too big.", ipa: 'ɪts ˈtu ˈbɪɡ' }, { en: 'two shirts', ipa: 'ˈtu ˈʃɜrts' }, { en: 'Can I try it on?', ipa: 'kən aɪ ˈtraɪ ɪt ˈɑn' }, { en: "I'll take it.", ipa: 'aɪl ˈteɪk ɪt' }] },
    { type: 'secrets', items: [
      { t: 'Tallas distintas', d: 'Las tallas de EE. UU., Reino Unido y Europa no coinciden, sobre todo en zapatos. Pregunta: "What\'s this in European sizes?" o revisa la tabla (size chart) en tiendas en línea.' },
      { t: 'too vs. very', d: '"It\'s very big" = es muy grande (puede estar bien). "It\'s too big" = es demasiado grande (no me sirve). too siempre es un problema.' },
      { t: 'Pantalones en plural', d: 'jeans, pants, shorts, glasses, shoes son plurales: "They\'re too long", "How much are they?". Para contarlos: a pair of jeans.' },
      { t: 'Return policy', d: 'En EE. UU. muchas tiendas aceptan devoluciones en 30 días con el recibo. Pregunta siempre: "What\'s the return policy?"' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: comprando zapatillas', lines: [
      { who: 'Clerk', en: 'Hi! Can I help you?', es: '¡Hola! ¿Le puedo ayudar?' },
      { who: 'You', en: "Yes, I'm looking for running shoes. Can I try these on in a size 7?", es: 'Sí, busco zapatillas para correr. ¿Me puedo probar estas en talla 7?' },
      { who: 'Clerk', en: 'Sure. … How do they feel?', es: 'Claro. … ¿Cómo se sienten?' },
      { who: 'You', en: "They're a bit tight. Do you have them in a bigger size?", es: 'Están un poco apretadas. ¿Las tiene en una talla más grande?' },
      { who: 'Clerk', en: 'Here you go, a seven and a half. These ones are also on sale, 30% off.', es: 'Aquí tiene, siete y medio. Estas otras también están en oferta, con 30 % de descuento.' },
      { who: 'You', en: "Hmm, the sale ones are cheaper, but these are more comfortable. They fit perfectly. I'll take them!", es: 'Mmm, las de oferta son más baratas, pero estas son más cómodas. Me quedan perfectas. ¡Me las llevo!' },
      { who: 'Clerk', en: 'Great choice. Keep your receipt. You can return them in 30 days.', es: 'Excelente elección. Guarde su boleta. Puede devolverlas en 30 días.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"It doesn\'t fit" significa…', options: ['No me queda (de talla).', 'No me gusta el color.', 'No está en oferta.'], answer: 0, explain: 'fit = talla.' },
    { type: 'mc', q: '"That color suits you" significa…', options: ['Ese color te queda bien.', 'Ese color es un terno.', 'Ese color es tu talla.'], answer: 0, explain: 'suit = favorecer.' },
    { type: 'mc', q: 'No quieres ayuda del vendedor:', options: ["I'm just looking, thanks.", "I don't want you.", 'Go away.'], answer: 0, explain: "I'm just looking." },
    { type: 'fill', q: 'Can I try it ___?', answers: ['on'], explain: 'try on.' },
    { type: 'fill', q: "It's ___ expensive. I can't buy it. (demasiado)", answers: ['too'], explain: 'too = demasiado.' },
    { type: 'fill', q: 'I like the black ___. (los negros, sin repetir "shoes")', answers: ['ones'], explain: 'ones para plural.' },
    { type: 'match', pairs: [['tight', 'apretado'], ['fitting room', 'probador'], ['return', 'devolver'], ['size', 'talla']], explain: 'Vocabulario de compras.' },
    { type: 'order', words: ['in', 'you', 'Do', 'size', 'have', 'smaller', 'a', 'this'], answer: 'Do you have this in a smaller size', explain: 'Do you have this in a smaller size?' },
    { type: 'translate', dir: 'es-en', q: 'Es perfecto. Me lo llevo.', answers: ["It's perfect. I'll take it", "It's perfect. I'll take it.", 'It is perfect. I will take it', "It's perfect, I'll take it"], explain: "I'll take it." },
    { type: 'speak', say: "They're a bit tight. Do you have them in a bigger size?", es: 'Están un poco apretados. ¿Los tiene en una talla más grande?' }
  ],
  test: [
    { type: 'mc', q: '"30% off" significa…', options: ['30 % más caro', '30 % de descuento', 'Cerrado a las 3'], answer: 1, explain: 'off = descuento.' },
    { type: 'mc', q: '¿Cuál expresa un problema?', options: ["It's very nice.", "It's too long.", "It's long."], answer: 1, explain: 'too = demasiado.' },
    { type: 'mc', q: 'Jeans: "How much ___?"', options: ['is it', 'are they', 'is they'], answer: 1, explain: 'jeans es plural.' },
    { type: 'mc', q: '"I\'ll think about it" significa…', options: ['Me lo llevo.', 'Lo voy a pensar.', 'No me gusta.'], answer: 1, explain: 'Decides después.' },
    { type: 'listen', say: "It's too big.", options: ["It's too big.", "It's too bad.", "It's a big one."], answer: 0, explain: 'too big = demasiado grande.' },
    { type: 'fill', q: 'These jeans don\'t ___ me. (quedar de talla)', answers: ['fit'], explain: 'fit.' },
    { type: 'fill', q: "Can I ___ it if it doesn't fit? (devolver)", answers: ['return', 'exchange'], explain: 'return / exchange.' },
    { type: 'translate', dir: 'es-en', q: '¿Tiene esto en azul?', answers: ['Do you have this in blue?', 'Do you have this in blue', 'Do you have it in blue?'], explain: 'in + color.' },
    { type: 'translate', dir: 'es-en', q: 'Las negras son más baratas, pero las marrones son más cómodas.', answers: ['The black ones are cheaper, but the brown ones are more comfortable', 'The black ones are cheaper but the brown ones are more comfortable'], explain: 'ones + comparativos.' },
    { type: 'translate', dir: 'en-es', q: 'That color really suits you.', answers: ['Ese color te queda muy bien', 'Ese color realmente te queda bien', 'Ese color te queda realmente bien', 'Ese color te favorece mucho'], explain: 'suit = favorecer.' }
  ],
  summary: {
    rules: ['Can I try it on? / Do you have this in a bigger size?', 'fit = talla; suit = estilo.', "too + adjetivo = demasiado (problema).", "I'll take it / I'll think about it / I'm just looking."],
    avoid: ['Confundir too / two / to al escribir.', 'Usar is con jeans/shoes.', 'Repetir el sustantivo (usa one/ones).'],
    remember: "Pruébatelo, compáralo y di: I'll take it!"
  },
  sources: [
    { name: 'Cambridge Dictionary — fit or suit?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/fit-or-suit' },
    { name: 'Cambridge Dictionary — Too', url: 'https://dictionary.cambridge.org/grammar/british-grammar/too' }
  ],
  verification: 'Diferencia fit/suit y uso de too contrastados con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
