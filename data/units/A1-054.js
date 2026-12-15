export default {
  id: 'A1-054',
  objective: 'Preguntar por cantidades y precios con How much…? y How many…?, y responder con números y expresiones de cantidad.',
  learn: [
    'How many + plural contable…? / How much + incontable…?',
    'How much is it? / How much does it cost? para precios.',
    'Cómo decir precios en dólares y soles.',
    'Respuestas cortas: Two. / Not much. / A lot.'
  ],
  realLife: 'En tiendas, mercados y restaurantes: "¿Cuánto cuesta?", "¿Cuántos quiere?", "¿Cuánta leche necesitamos?".',
  prereq: ['A1-052 Much and Many', 'A0 Números'],
  sections: [
    { type: 'grammar', title: '1. Cantidad', html: `
<table class="t"><tr><th>Pregunta</th><th>Con</th><th>Ejemplo</th><th>Respuesta</th></tr>
<tr><td><b>How many</b>…?</td><td>plural contable</td><td>How many eggs do we need?</td><td>Six. / A dozen.</td></tr>
<tr><td><b>How much</b>…?</td><td>incontable</td><td>How much milk do we need?</td><td>Two liters. / Not much.</td></tr></table>
<p><b>Con there:</b> <i>How many people are there?</i> · <i>How much rice is there?</i></p>
<p><b>Sin sustantivo</b>, si ya se sabe de qué hablas: <i>I need some apples. — How many?</i></p>` },
    { type: 'grammar', title: '2. Precios', html: `
<p>Para el precio se usa <b>How much</b> (el dinero es incontable):</p>
<ul><li><i>How much is this T-shirt?</i> — <i>It's 15 dollars.</i></li>
<li><i>How much are these shoes?</i> — <i>They're 80 dollars.</i></li>
<li><i>How much does it cost?</i> — <i>It costs 20 soles.</i></li>
<li><i>How much is it?</i> (¿Cuánto es?)</li></ul>
<p><b>Cómo se dicen los precios:</b> $4.50 = "four fifty" o "four dollars and fifty cents" · $12.99 = "twelve ninety-nine" · S/ 35 = "thirty-five soles" (/ˈsoʊleɪz/) · $1,200 = "twelve hundred" o "one thousand two hundred dollars".</p>
<p><b>El signo va delante al escribir</b> ($15) pero <b>la palabra después al hablar</b> ("fifteen dollars").</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'How much is it?', es: '¿Cuánto es? ¿Cuánto cuesta?', sounds: 'jau MÁCH iz it', ipa: 'haʊ ˈmʌtʃ ɪz ɪt', ex: 'Excuse me, how much is it?', exEs: 'Disculpe, ¿cuánto cuesta?', notes: 'Frase esencial.' },
      { en: 'cost', es: 'costar', sounds: 'kost', ipa: 'kɔst', ex: 'How much does it cost?', exEs: '¿Cuánto cuesta?', notes: 'It costs 20 dollars.' },
      { en: 'dollar', es: 'dólar', sounds: 'DÓ-ler', ipa: 'ˈdɑlər', ex: "It's ten dollars.", exEs: 'Son diez dólares.', notes: 'buck = dólar (informal).' },
      { en: 'cent', es: 'centavo', sounds: 'sent', ipa: 'sɛnt', ex: 'Fifty cents, please.', exEs: 'Cincuenta centavos, por favor.', notes: 'Igual que "sent" (enviado).' },
      { en: 'price', es: 'precio', sounds: 'práis', ipa: 'praɪs', ex: "What's the price?", exEs: '¿Cuál es el precio?', notes: 'prize = premio (con z).' },
      { en: 'cheap', es: 'barato', sounds: 'chíp', ipa: 'tʃip', ex: "It's cheap here.", exEs: 'Aquí es barato.', notes: 'Vocal larga. ship = barco.' },
      { en: 'expensive', es: 'caro', sounds: 'iks-PÉN-siv', ipa: 'ɪkˈspɛnsɪv', ex: "That's too expensive.", exEs: 'Eso es demasiado caro.', notes: 'Acento en la segunda sílaba.' },
      { en: 'a dozen', es: 'una docena', sounds: 'a DÁ-zen', ipa: 'ə ˈdʌzən', ex: 'A dozen eggs, please.', exEs: 'Una docena de huevos, por favor.', notes: 'Sin "of" después de un número: a dozen eggs.' },
      { en: 'liter', es: 'litro', sounds: 'LÍ-rer', ipa: 'ˈlitər', ex: 'Two liters of milk.', exEs: 'Dos litros de leche.', notes: 'UK: litre.' },
      { en: 'kilo', es: 'kilo', sounds: 'KÍ-lou', ipa: 'ˈkiloʊ', ex: 'A kilo of rice, please.', exEs: 'Un kilo de arroz, por favor.', notes: 'En EE. UU. se usa más pound (libra).' }
    ] },
    { type: 'pron', title: '4. Precios en voz alta', html: `<p>Escucha cómo se leen los precios. Fíjate en que la palabra <i>dollars</i> va al final.</p>`,
      items: [{ en: 'four fifty', ipa: 'ˈfɔr ˈfɪfti' }, { en: 'twelve ninety-nine', ipa: 'ˈtwɛlv ˈnaɪnti ˈnaɪn' }, { en: 'fifteen dollars', ipa: 'ˌfɪfˈtin ˈdɑlərz' }, { en: 'How much are these shoes?', ipa: 'haʊ ˈmʌtʃ ər ˈðiz ˈʃuz' }] },
    { type: 'secrets', items: [
      { t: 'Fifteen o fifty', d: 'Los números -teen y -ty se confunden mucho. -teen lleva el acento al final (fif-TEEN); -ty al principio (FIF-ty). Si dudas, pregunta: One five or five zero?' },
      { t: 'Impuestos sorpresa', d: 'En EE. UU. el precio de la etiqueta normalmente no incluye el impuesto (sales tax): se suma en la caja. No te sorprendas si pagas un poco más.' },
      { t: 'Regatear con cortesía', d: 'En mercados: Is there a discount? / Can you give me a better price? En tiendas de EE. UU. o Europa normalmente no se regatea.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un mercado', lines: [
      { who: 'You', en: 'Excuse me, how much are the avocados?', es: 'Disculpe, ¿cuánto cuestan las paltas?' },
      { who: 'Seller', en: "They're two dollars each, or five for eight dollars.", es: 'Cuestan dos dólares cada una, o cinco por ocho dólares.' },
      { who: 'You', en: "OK, five, please. And how much is the cheese?", es: 'Bien, cinco, por favor. ¿Y cuánto cuesta el queso?' },
      { who: 'Seller', en: "It's twelve fifty a kilo. How much do you want?", es: 'Doce cincuenta el kilo. ¿Cuánto quiere?' },
      { who: 'You', en: 'Half a kilo. How much is that in total?', es: 'Medio kilo. ¿Cuánto es en total?' },
      { who: 'Seller', en: "That's fourteen twenty-five.", es: 'Son catorce veinticinco.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'How ___ eggs do we need?', options: ['much', 'many'], answer: 1, explain: 'eggs contable.' },
    { type: 'mc', q: 'How ___ milk do we need?', options: ['much', 'many'], answer: 0, explain: 'milk incontable.' },
    { type: 'mc', q: 'How much ___ these shoes?', options: ['is', 'are'], answer: 1, explain: 'shoes plural.' },
    { type: 'mc', q: '$4.50 se dice…', options: ['dollars four fifty', 'four fifty', 'four point fifty dollars'], answer: 1, explain: '"four fifty".' },
    { type: 'fill', q: 'How much does it ___? (cuesta)', answers: ['cost'], explain: 'does it cost (sin -s).' },
    { type: 'fill', q: 'It ___ 20 dollars. (cuesta)', answers: ['costs'], explain: 'It costs.' },
    { type: 'match', pairs: [['cheap', 'barato'], ['expensive', 'caro'], ['price', 'precio'], ['a dozen', 'una docena']], explain: 'Compras.' },
    { type: 'listen', say: 'fifteen dollars', options: ['fifteen dollars', 'fifty dollars', 'five dollars'], answer: 0, explain: 'fif-TEEN.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuánto cuesta esta camiseta?', answers: ['How much is this T-shirt?', 'How much does this T-shirt cost?', 'How much is this t-shirt?', 'How much does this t-shirt cost?'], explain: 'How much is…?' },
    { type: 'speak', say: "Excuse me, how much is it? That's too expensive!", es: 'Disculpe, ¿cuánto cuesta? ¡Eso es demasiado caro!' }
  ],
  test: [
    { type: 'mc', q: 'How ___ people are there?', options: ['much', 'many'], answer: 1, explain: 'people → many.' },
    { type: 'mc', q: 'How ___ money do you have?', options: ['much', 'many'], answer: 0, explain: 'money → much.' },
    { type: 'mc', q: 'How much ___ this bag?', options: ['is', 'are'], answer: 0, explain: 'Singular.' },
    { type: 'mc', q: '"barato" =', options: ['chip', 'cheap', 'ship'], answer: 1, explain: 'cheap /tʃip/.' },
    { type: 'listen', say: 'fifty dollars', options: ['fifteen dollars', 'fifty dollars', 'fifty cents'], answer: 1, explain: 'FIF-ty.' },
    { type: 'listen', say: 'twelve ninety-nine', options: ['twelve ninety-nine', 'twenty ninety-nine', 'twelve nineteen'], answer: 0, explain: '$12.99.' },
    { type: 'fill', q: 'A ___ eggs, please. (docena)', answers: ['dozen'], explain: 'a dozen eggs.' },
    { type: 'fix', q: 'Corrige: "How much does it costs?"', answers: ['How much does it cost?', 'How much does it cost'], explain: 'does + cost.' },
    { type: 'fix', q: 'Corrige: "How many water do you drink?"', answers: ['How much water do you drink?', 'How much water do you drink'], explain: 'water → much.' },
    { type: 'translate', dir: 'es-en', q: 'Eso es demasiado caro.', answers: ["That's too expensive", 'That is too expensive', "It's too expensive", 'It is too expensive'], explain: 'too expensive.' }
  ],
  summary: {
    rules: ['How many + plural contable? / How much + incontable?', 'Precio: How much is/are…? / How much does it cost?', 'Se dice "four fifty" o "four dollars and fifty cents".', 'cheap / expensive; a dozen; a kilo / a liter.'],
    avoid: ['"How many money".', '"How much does it costs?"', 'Confundir fifteen y fifty.'],
    remember: 'Precio = How much.'
  },
  sources: [
    { name: 'Cambridge Dictionary — How much, how many', url: 'https://dictionary.cambridge.org/grammar/british-grammar/much-many-a-lot-of-lots-of-quantifiers' },
    { name: 'Cambridge Dictionary — Numbers: money', url: 'https://dictionary.cambridge.org/grammar/british-grammar/numbers' }
  ],
  verification: 'Gramática y lectura de precios contrastadas con Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
