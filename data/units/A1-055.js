export default {
  id: 'A1-055',
  objective: 'Expresar cantidades exactas de cosas incontables con recipientes y porciones: a cup of coffee, a bottle of water, a piece of cake.',
  learn: [
    'Recipientes: a cup / glass / bottle / can / box / bag / jar / carton of…',
    'Porciones: a piece / slice / loaf / bar of…',
    'Medidas: a kilo / liter / pound of…',
    'El plural: two cups of coffee (el recipiente lleva -s, el contenido no).'
  ],
  realLife: 'Para comprar en el mercado, pedir en una cafetería, seguir una receta o hacer la lista del supermercado con precisión.',
  prereq: ['A1-051 Countable and Uncountable Nouns', 'A1-054 How Much? How Many?'],
  sections: [
    { type: 'grammar', title: '1. Recipientes y porciones', html: `
<p>Estructura: <b>a / número + recipiente + of + sustantivo</b></p>
<table class="t"><tr><th>Recipiente</th><th>Ejemplos</th></tr>
<tr><td>a <b>cup</b> of</td><td>coffee, tea (taza)</td></tr>
<tr><td>a <b>glass</b> of</td><td>water, juice, wine (vaso, copa)</td></tr>
<tr><td>a <b>bottle</b> of</td><td>water, oil, wine (botella)</td></tr>
<tr><td>a <b>can</b> of</td><td>soda, tuna (lata)</td></tr>
<tr><td>a <b>carton</b> of</td><td>milk, juice (caja de cartón)</td></tr>
<tr><td>a <b>box</b> of</td><td>cereal, chocolates (caja)</td></tr>
<tr><td>a <b>bag</b> of</td><td>rice, chips (bolsa)</td></tr>
<tr><td>a <b>jar</b> of</td><td>jam, honey (frasco)</td></tr></table>
<table class="t"><tr><th>Porción</th><th>Ejemplos</th></tr>
<tr><td>a <b>piece</b> of</td><td>cake, bread, cheese, paper, advice</td></tr>
<tr><td>a <b>slice</b> of</td><td>pizza, bread, ham (rebanada, tajada)</td></tr>
<tr><td>a <b>loaf</b> of</td><td>bread (una barra/hogaza de pan)</td></tr>
<tr><td>a <b>bar</b> of</td><td>chocolate, soap (barra, pastilla)</td></tr></table>` },
    { type: 'grammar', title: '2. Plural y medidas', html: `
<p><b>El plural va en el recipiente</b>, nunca en el incontable: <i>two cups of coffee</i>, <i>three bottles of water</i>, <i>two slices of pizza</i>. ✗ <i>two cup of coffees</i>.</p>
<p><b>loaf → loaves</b> (plural irregular).</p>
<p><b>Medidas:</b> <i>a kilo of rice</i>, <i>half a kilo of cheese</i> (medio kilo), <i>a liter of milk</i>. En EE. UU. se usan mucho <i>a pound of</i> (libra ≈ 454 g) y <i>a gallon of</i> (galón ≈ 3,8 L).</p>
<p><b>Pronunciación débil de "of":</b> al hablar, <i>of</i> suena /əv/ o incluso /ə/: <i>a cup of tea</i> → "a cuppa tea". Lo practicarás en A1-059.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'a cup of', es: 'una taza de', sounds: 'a KÁ-pov', ipa: 'ə ˈkʌp əv', ex: 'A cup of coffee, please.', exEs: 'Una taza de café, por favor.', notes: 'Se une: "a-KA-pəv".' },
      { en: 'a glass of', es: 'un vaso de', sounds: 'a GLÁS ov', ipa: 'ə ˈɡlæs əv', ex: 'Can I have a glass of water?', exEs: '¿Me da un vaso de agua?', notes: 'glass = vaso / vidrio.' },
      { en: 'a bottle of', es: 'una botella de', sounds: 'a BÁ-rel ov', ipa: 'ə ˈbɑtəl əv', ex: 'Two bottles of water.', exEs: 'Dos botellas de agua.', notes: 't americana: "bá-rel".' },
      { en: 'a can of', es: 'una lata de', sounds: 'a KÁN ov', ipa: 'ə ˈkæn əv', ex: 'A can of tuna.', exEs: 'Una lata de atún.', notes: 'UK: a tin of.' },
      { en: 'a carton of', es: 'una caja (cartón) de', sounds: 'a KÁR-ten ov', ipa: 'ə ˈkɑrtən əv', ex: 'A carton of milk.', exEs: 'Una caja de leche.', notes: 'Para líquidos.' },
      { en: 'a jar of', es: 'un frasco de', sounds: 'a YÁR ov', ipa: 'ə ˈdʒɑr əv', ex: 'A jar of honey.', exEs: 'Un frasco de miel.', notes: 'jam = mermelada.' },
      { en: 'a piece of', es: 'un trozo, un pedazo de', sounds: 'a PÍS ov', ipa: 'ə ˈpis əv', ex: 'A piece of cake.', exEs: 'Un pedazo de torta.', notes: '"It\'s a piece of cake" = es pan comido.' },
      { en: 'a slice of', es: 'una tajada, rebanada de', sounds: 'a SLÁIS ov', ipa: 'ə ˈslaɪs əv', ex: 'Two slices of pizza.', exEs: 'Dos tajadas de pizza.', notes: 'Cortes finos.' },
      { en: 'a loaf of', es: 'una barra (hogaza) de', sounds: 'a LÓUF ov', ipa: 'ə ˈloʊf əv', ex: 'A loaf of bread.', exEs: 'Un pan de molde / una hogaza.', notes: 'Plural: loaves.' },
      { en: 'a bar of', es: 'una barra, pastilla de', sounds: 'a BÁR ov', ipa: 'ə ˈbɑr əv', ex: 'A bar of chocolate.', exEs: 'Una barra de chocolate.', notes: 'También a bar of soap (jabón).' },
      { en: 'half a kilo', es: 'medio kilo', sounds: 'jaf a KÍ-lou', ipa: 'ˈhæf ə ˈkiloʊ', ex: 'Half a kilo of cheese, please.', exEs: 'Medio kilo de queso, por favor.', notes: 'half a (no "a half of").' },
      { en: 'a pound of', es: 'una libra de', sounds: 'a PÁUND ov', ipa: 'ə ˈpaʊnd əv', ex: 'A pound of coffee.', exEs: 'Una libra de café.', notes: 'Medida común en EE. UU.' }
    ] },
    { type: 'pron', title: '4. "of" débil', html: `<p>En estas expresiones <i>of</i> casi desaparece: /əv/ o /ə/. Escucha y une las palabras.</p>`,
      items: [{ en: 'a cup of tea', ipa: 'ə ˈkʌp ə ˈti' }, { en: 'a glass of water', ipa: 'ə ˈɡlæs əv ˈwɔtər' }, { en: 'a piece of cake', ipa: 'ə ˈpis əv ˈkeɪk' }, { en: 'two bottles of water', ipa: 'ˈtu ˈbɑtəlz əv ˈwɔtər' }] },
    { type: 'secrets', items: [
      { t: 'Piece of cake', d: '"It\'s a piece of cake!" = ¡Es pan comido! / ¡Es facilísimo! Una de las expresiones más usadas del inglés.' },
      { t: 'Cuppa', d: 'En el Reino Unido, "a cuppa" = una taza de té. Fancy a cuppa? (¿Te provoca un tecito?).' },
      { t: 'Can o tin', d: 'US: a can of beans. UK: a tin of beans. Ambos se entienden.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la cafetería', lines: [
      { who: 'Barista', en: 'Hi! What can I get you?', es: '¡Hola! ¿Qué le sirvo?' },
      { who: 'You', en: "Two cups of coffee and a glass of water, please.", es: 'Dos tazas de café y un vaso de agua, por favor.' },
      { who: 'Barista', en: 'Anything to eat?', es: '¿Algo de comer?' },
      { who: 'You', en: 'Yes, a piece of chocolate cake and a slice of banana bread.', es: 'Sí, un pedazo de torta de chocolate y una tajada de queque de plátano.' },
      { who: 'Barista', en: 'Sure. And a bottle of water to go?', es: 'Claro. ¿Y una botella de agua para llevar?' },
      { who: 'You', en: 'No, thanks. That\'s all.', es: 'No, gracias. Eso es todo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'A ___ of coffee.', options: ['glass', 'cup', 'slice'], answer: 1, explain: 'cup.' },
    { type: 'mc', q: 'A ___ of pizza.', options: ['slice', 'bottle', 'jar'], answer: 0, explain: 'slice.' },
    { type: 'mc', q: 'A ___ of honey.', options: ['can', 'jar', 'loaf'], answer: 1, explain: 'jar.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['two cup of coffees', 'two cups of coffee', 'two cups of coffees'], answer: 1, explain: 'Plural en el recipiente.' },
    { type: 'fill', q: 'A ___ of bread. (barra)', answers: ['loaf'], explain: 'a loaf of bread.' },
    { type: 'fill', q: 'A ___ of chocolate. (barra)', answers: ['bar'], explain: 'a bar of chocolate.' },
    { type: 'match', pairs: [['a carton of', 'milk'], ['a can of', 'tuna'], ['a bag of', 'rice'], ['a bar of', 'soap']], explain: 'Recipientes.' },
    { type: 'fix', q: 'Corrige: "A half kilo of cheese."', answers: ['Half a kilo of cheese', 'Half a kilo of cheese.'], explain: 'half a kilo.' },
    { type: 'translate', dir: 'es-en', q: 'Un vaso de agua, por favor.', answers: ['A glass of water, please', 'A glass of water please', 'Can I have a glass of water, please?'], explain: 'a glass of water.' },
    { type: 'speak', say: 'Two cups of coffee, a glass of water and a piece of cake, please.', es: 'Dos tazas de café, un vaso de agua y un pedazo de torta, por favor.' }
  ],
  test: [
    { type: 'mc', q: 'A ___ of soda.', options: ['can', 'loaf', 'piece'], answer: 0, explain: 'can.' },
    { type: 'mc', q: 'Plural de "loaf":', options: ['loafs', 'loaves', 'loafes'], answer: 1, explain: 'loaves.' },
    { type: 'mc', q: '"It\'s a piece of cake" significa…', options: ['Es un pastel.', 'Es muy fácil.', 'Es un regalo.'], answer: 1, explain: 'Pan comido.' },
    { type: 'mc', q: '"una lata" en inglés británico:', options: ['a tin', 'a jar', 'a carton'], answer: 0, explain: 'tin (UK).' },
    { type: 'fill', q: 'Three ___ of water. (botellas)', answers: ['bottles'], explain: 'bottles.' },
    { type: 'fill', q: 'A ___ of advice. (un consejo)', answers: ['piece'], explain: 'a piece of advice.' },
    { type: 'fill', q: 'A ___ of milk. (caja)', answers: ['carton'], explain: 'carton.' },
    { type: 'fix', q: 'Corrige: "Two slice of pizzas."', answers: ['Two slices of pizza', 'Two slices of pizza.'], explain: 'slices of pizza.' },
    { type: 'translate', dir: 'es-en', q: 'Medio kilo de queso, por favor.', answers: ['Half a kilo of cheese, please', 'Half a kilo of cheese please'], explain: 'Half a kilo of.' },
    { type: 'translate', dir: 'es-en', q: 'Una barra de chocolate.', answers: ['A bar of chocolate', 'A chocolate bar'], explain: 'a bar of chocolate.' }
  ],
  summary: {
    rules: ['recipiente/porción + of + sustantivo.', 'cup, glass, bottle, can, carton, box, bag, jar / piece, slice, loaf, bar.', 'El plural va en el recipiente: two cups of coffee.', 'half a kilo; a pound of (US).'],
    avoid: ['"two cup of coffees".', '"a half kilo".', 'Pronunciar of con fuerza.'],
    remember: 'Los incontables se cuentan con su "envase".'
  },
  sources: [
    { name: 'Cambridge Dictionary — Nouns: countable and uncountable (a piece of…)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/nouns-countable-and-uncountable' },
    { name: 'Cambridge Dictionary — piece of cake (idiom)', url: 'https://dictionary.cambridge.org/dictionary/english/piece-of-cake' }
  ],
  verification: 'Partitivos contrastados con Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
