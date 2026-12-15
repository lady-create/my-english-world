export default {
  id: 'A1-056',
  objective: 'Hacer las compras en un supermercado en inglés: encontrar productos, preguntar dónde están, entender precios y pagar en la caja.',
  learn: [
    'Las secciones del supermercado: produce, dairy, bakery, meat, frozen food…',
    'Preguntar dónde está algo: Excuse me, where can I find…? / Where is the…?',
    'Entender y decir precios: $3.99 = three ninety-nine.',
    'Las frases de la caja: paper or plastic?, cash or card?, Do you need a bag?'
  ],
  realLife: 'Para comprar sin estrés en un viaje, entender los letreros de cualquier supermercado y responder a las preguntas rápidas del cajero.',
  prereq: ['A1-051 Countable and Uncountable Nouns', 'A1-054 How Much? How Many?', 'A1-055 A Cup Of, A Piece Of'],
  sections: [
    { type: 'text', title: '1. Las secciones (aisles y departments)', html: `
<p>Los supermercados en EE. UU. se organizan en <b>aisles</b> /aɪlz/ (pasillos) numerados y en secciones. La <b>s</b> de <i>aisle</i> es muda: suena igual que <i>I'll</i>.</p>
<table class="t"><tr><th>Sección</th><th>Qué hay</th></tr>
<tr><td><b>produce</b></td><td>frutas y verduras (¡ojo! no es "producto")</td></tr>
<tr><td><b>dairy</b></td><td>lácteos: milk, cheese, yogurt, butter</td></tr>
<tr><td><b>bakery</b></td><td>panadería: bread, cakes, muffins</td></tr>
<tr><td><b>meat and seafood</b></td><td>carnes y mariscos</td></tr>
<tr><td><b>frozen food</b></td><td>congelados</td></tr>
<tr><td><b>canned goods</b></td><td>enlatados</td></tr>
<tr><td><b>household</b> / cleaning supplies</td><td>artículos de limpieza</td></tr>
<tr><td><b>checkout</b></td><td>la caja</td></tr></table>
<p>En el Reino Unido: <i>fruit and veg</i> en vez de <i>produce</i>, <i>till</i> para la caja.</p>` },
    { type: 'grammar', title: '2. Preguntar dónde está algo', html: `
<p>Empieza siempre con <b>Excuse me</b> (disculpe) para llamar la atención con cortesía.</p>
<ul>
<li><b>Excuse me, where can I find</b> the rice? — Disculpe, ¿dónde encuentro el arroz?</li>
<li><b>Excuse me, where is</b> the milk? / <b>where are</b> the eggs? (are con plurales)</li>
<li><b>Do you have</b> any gluten-free bread? — ¿Tiene pan sin gluten? (any con preguntas, A1-043)</li>
</ul>
<p>Respuestas típicas: <i>It's in aisle five.</i> (pasillo 5) · <i>They're next to the bread.</i> · <i>It's at the back of the store.</i> (al fondo) · <i>Sorry, we're out of it.</i> (se nos acabó).</p>` },
    { type: 'grammar', title: '3. Precios', html: `
<p>Los precios se dicen normalmente <b>sin "dollars" ni "cents"</b> cuando es obvio:</p>
<ul>
<li>$3.99 → <i>three ninety-nine</i></li>
<li>$12.50 → <i>twelve fifty</i></li>
<li>$0.75 → <i>seventy-five cents</i></li>
<li>$20 → <i>twenty dollars</i> o <i>twenty bucks</i> (informal)</li>
</ul>
<p>Preguntas: <b>How much is</b> this? (singular) · <b>How much are</b> these? (plural). Letreros: <i>2 for $5</i> (two for five), <i>buy one, get one free</i> (2×1), <i>on sale</i> (en oferta), <i>$1.99/lb</i> (por libra).</p>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'aisle', es: 'pasillo', sounds: 'ÁIL', ipa: 'aɪl', ex: "The pasta is in aisle three.", exEs: 'La pasta está en el pasillo tres.', notes: 'La s es muda. Suena como "I\'ll".' },
      { en: 'produce', es: 'frutas y verduras', sounds: 'PRÓU-dus', ipa: 'ˈproʊdus', ex: 'The produce section is at the front.', exEs: 'La sección de frutas y verduras está adelante.', notes: 'Sustantivo: acento en PRO. Falso amigo.' },
      { en: 'dairy', es: 'lácteos', sounds: 'DÉ-ri', ipa: 'ˈdɛri', ex: 'Eggs are in the dairy section.', exEs: 'Los huevos están en lácteos.', notes: 'No confundir con diary (diario).' },
      { en: 'cart', es: 'carrito', sounds: 'KÁRT', ipa: 'kɑrt', ex: 'Can you get a cart?', exEs: '¿Puedes traer un carrito?', notes: 'UK: trolley.' },
      { en: 'basket', es: 'canasta', sounds: 'BÁS-ket', ipa: 'ˈbæskət', ex: 'I only need a basket.', exEs: 'Solo necesito una canasta.', notes: 'Para pocas cosas.' },
      { en: 'checkout', es: 'caja (para pagar)', sounds: 'CHÉK-aut', ipa: 'ˈtʃɛkaʊt', ex: 'The checkout is over there.', exEs: 'La caja está por allá.', notes: 'self-checkout = caja de autoservicio.' },
      { en: 'cashier', es: 'cajero, cajera', sounds: 'ka-SHÍR', ipa: 'kæˈʃɪr', ex: 'The cashier is very friendly.', exEs: 'La cajera es muy amable.', notes: 'Acento al final.' },
      { en: 'receipt', es: 'recibo, boleta', sounds: 'ri-SÍT', ipa: 'rɪˈsit', ex: 'Do you want your receipt?', exEs: '¿Quiere su boleta?', notes: 'La p es muda.' },
      { en: 'on sale', es: 'en oferta', sounds: 'on SÉIL', ipa: 'ɑn ˈseɪl', ex: 'Apples are on sale today.', exEs: 'Las manzanas están en oferta hoy.', notes: 'for sale = en venta (otra cosa).' },
      { en: 'bag', es: 'bolsa', sounds: 'BÆG', ipa: 'bæɡ', ex: 'Do you need a bag?', exEs: '¿Necesita bolsa?', notes: '/æ/ abierta, no "beg".' },
      { en: 'cash', es: 'efectivo', sounds: 'KÆSH', ipa: 'kæʃ', ex: 'Cash or card?', exEs: '¿Efectivo o tarjeta?', notes: 'Incontable.' },
      { en: "we're out of", es: 'se nos acabó', sounds: 'wir ÁU-rov', ipa: 'wɪr ˈaʊt əv', ex: "Sorry, we're out of avocados.", exEs: 'Lo siento, se nos acabaron las paltas.', notes: 'run out of = quedarse sin.' }
    ] },
    { type: 'pron', title: '5. Palabras con letras mudas', html: `<p>Tres palabras del súper que <b>no</b> se leen como se escriben: la s de <i>aisle</i>, la p de <i>receipt</i> y la segunda sílaba de <i>vegetables</i> (se dice en tres sílabas: VÉCH-ta-bols).</p>`,
      items: [{ en: 'aisle', ipa: 'aɪl' }, { en: 'receipt', ipa: 'rɪˈsit' }, { en: 'vegetables', ipa: 'ˈvɛdʒtəbəlz' }, { en: 'three ninety-nine', ipa: 'ˈθri ˈnaɪnti ˈnaɪn' }] },
    { type: 'secrets', items: [
      { t: 'Produce no es "producto"', d: 'En un súper, produce = frutas y verduras frescas. "Producto" es product.' },
      { t: 'Paper or plastic?', d: 'Pregunta clásica en EE. UU.: ¿bolsa de papel o de plástico? Hoy muchos lugares cobran la bolsa; puedes decir "I have my own bag" (tengo mi bolsa).' },
      { t: 'Precios .99', d: 'Casi todo termina en .99. Di solo los números: "four ninety-nine". Y recuerda que en EE. UU. el impuesto (tax) se suma en la caja, no está en la etiqueta.' },
      { t: 'Cash back', d: '"Do you want cash back?" = ¿Quiere retirar efectivo? Algunos cajeros te dan dinero en efectivo cargándolo a tu tarjeta. Si no quieres: "No, thanks."' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: buscar y pagar', lines: [
      { who: 'You', en: 'Excuse me, where can I find the eggs?', es: 'Disculpe, ¿dónde encuentro los huevos?' },
      { who: 'Employee', en: "They're in the dairy section, at the back of the store.", es: 'Están en lácteos, al fondo de la tienda.' },
      { who: 'You', en: 'Thanks. And do you have any brown rice?', es: 'Gracias. ¿Y tienen arroz integral?' },
      { who: 'Employee', en: "Yes, it's in aisle seven, next to the pasta.", es: 'Sí, está en el pasillo siete, al lado de la pasta.' },
      { who: 'Cashier', en: "Hi! Did you find everything OK?", es: '¡Hola! ¿Encontró todo bien?' },
      { who: 'You', en: 'Yes, thank you. How much is it?', es: 'Sí, gracias. ¿Cuánto es?' },
      { who: 'Cashier', en: "That's twenty-three fifty. Cash or card?", es: 'Son veintitrés con cincuenta. ¿Efectivo o tarjeta?' },
      { who: 'You', en: "Card, please. And I have my own bag.", es: 'Tarjeta, por favor. Y tengo mi propia bolsa.' },
      { who: 'Cashier', en: 'Great. Do you want your receipt?', es: 'Genial. ¿Quiere su boleta?' },
      { who: 'You', en: 'Yes, please. Have a nice day!', es: 'Sí, por favor. ¡Que tenga buen día!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Las manzanas y las zanahorias están en…', options: ['produce', 'dairy', 'bakery'], answer: 0, explain: 'produce = frutas y verduras.' },
    { type: 'mc', q: 'El yogur está en…', options: ['frozen food', 'dairy', 'household'], answer: 1, explain: 'dairy = lácteos.' },
    { type: 'mc', q: '"$4.99" se dice normalmente…', options: ['four dollars ninety-nine cents', 'four ninety-nine', 'four point ninety-nine'], answer: 1, explain: 'Solo los números.' },
    { type: 'listen', say: 'aisle', options: ['aisle', 'oil', 'all'], answer: 0, explain: 'aisle /aɪl/: la s es muda.' },
    { type: 'fill', q: 'Excuse me, where ___ the eggs?', answers: ['are'], explain: 'eggs es plural → are.' },
    { type: 'fill', q: 'Excuse me, where can I ___ the rice?', answers: ['find'], explain: 'where can I find…?' },
    { type: 'match', pairs: [['cart', 'carrito'], ['receipt', 'boleta'], ['checkout', 'caja'], ['aisle', 'pasillo']], explain: 'Vocabulario del súper.' },
    { type: 'translate', dir: 'es-en', q: '¿Efectivo o tarjeta?', answers: ['Cash or card?', 'Cash or card'], explain: 'Cash or card?' },
    { type: 'order', words: ['in', 'aisle', "It's", 'five'], answer: "It's in aisle five", explain: 'It\'s in aisle + número.' },
    { type: 'speak', say: 'Excuse me, where can I find the bread?', es: 'Disculpe, ¿dónde encuentro el pan?' }
  ],
  test: [
    { type: 'mc', q: '"We\'re out of milk" significa…', options: ['La leche está afuera.', 'Se nos acabó la leche.', 'La leche está en oferta.'], answer: 1, explain: 'be out of = no quedar.' },
    { type: 'mc', q: '"on sale" significa…', options: ['en oferta', 'agotado', 'en la caja'], answer: 0, explain: 'on sale = rebajado.' },
    { type: 'mc', q: 'El cajero pregunta "Paper or plastic?". Habla de…', options: ['el pago', 'la bolsa', 'la boleta'], answer: 1, explain: 'Tipo de bolsa.' },
    { type: 'mc', q: '¿Cuál NO es una sección del supermercado?', options: ['bakery', 'frozen food', 'diary'], answer: 2, explain: 'diary = diario personal; la sección es dairy.' },
    { type: 'listen', say: 'twelve fifty', options: ['twelve fifty', 'twelve fifteen', 'twenty fifty'], answer: 0, explain: '$12.50.' },
    { type: 'fill', q: 'How much ___ these apples?', answers: ['are'], explain: 'apples plural → are.' },
    { type: 'fill', q: 'Do you have ___ gluten-free bread?', answers: ['any'], explain: 'any en preguntas.' },
    { type: 'fix', q: 'Corrige: "Where is the tomatoes?"', answers: ['Where are the tomatoes?', 'Where are the tomatoes'], explain: 'tomatoes plural → are.' },
    { type: 'translate', dir: 'es-en', q: 'Disculpe, ¿dónde encuentro la leche?', answers: ['Excuse me, where can I find the milk?', 'Excuse me, where is the milk?', 'Excuse me where can I find the milk', 'Excuse me where is the milk'], explain: 'Excuse me, where can I find…?' },
    { type: 'translate', dir: 'en-es', q: 'Do you want your receipt?', answers: ['¿Quiere su boleta?', '¿Quiere su recibo?', '¿Quieres tu recibo?', '¿Quieres tu boleta?', '¿Quiere su ticket?'], explain: 'receipt = boleta/recibo.' }
  ],
  summary: {
    rules: ['Excuse me, where can I find…? / Where is…? / Where are…?', 'Precios: solo números (three ninety-nine).', 'How much is this? / How much are these?', 'produce = frutas y verduras; dairy = lácteos.'],
    avoid: ['Pronunciar la s de aisle o la p de receipt.', 'Confundir dairy y diary.', 'Decir "producto" por produce.'],
    remember: 'Excuse me + where can I find…? te salva en cualquier tienda.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — aisle', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/aisle' },
    { name: 'Oxford Learner\'s Dictionaries — receipt', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/receipt' },
    { name: 'Oxford Learner\'s Dictionaries — produce (noun)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/produce_2' }
  ],
  verification: 'Pronunciaciones de aisle, receipt y produce (sustantivo) según Oxford, clave americana. Resto de transcripciones según la misma clave; pendientes de contraste entrada por entrada.'
};
