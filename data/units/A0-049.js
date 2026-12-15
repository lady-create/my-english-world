export default {
  id: 'A0-049',
  objective: 'Decir y entender números de teléfono (dígito a dígito) y precios en dólares, centavos y libras; preguntar "How much is it?".',
  learn: ['Teléfonos: dígito a dígito, con "oh" o "zero" y "double".', 'Precios: $4.50 = four fifty / four dollars and fifty cents.', 'Libras y peniques: £3.20.', 'How much is it? / How much are they?', 'Correos electrónicos: at y dot.'],
  realLife: 'Dar tu número, pagar en una tienda o entender un precio por teléfono son tareas de supervivencia en cualquier viaje o trabajo internacional.',
  prereq: ['A0-048 How Old Are You?'],
  sections: [
    { type: 'grammar', title: '1. Números de teléfono', html: `
<ul><li>Se dicen <b>dígito a dígito</b>: 555-0123 = "five five five, oh one two three".</li>
<li>El 0 se dice <b>oh</b> (muy común) o <b>zero</b> (más claro).</li>
<li>Dos iguales seguidos: en el Reino Unido se dice <b>double</b> (77 = "double seven"); en EE. UU. es más común repetir: "seven seven".</li>
<li>Pausas: se agrupan como están escritos (3-3-4 en EE. UU.).</li>
<li>Preguntar: <b>What's your phone number?</b> — <i>It's…</i></li></ul>` },
    { type: 'grammar', title: '2. Precios', html: `
<table class="t"><tr><th>Escrito</th><th>Forma completa</th><th>Forma habitual</th></tr>
<tr><td>$5</td><td>five dollars</td><td>five dollars / five bucks (informal EE. UU.)</td></tr>
<tr><td>$4.50</td><td>four dollars and fifty cents</td><td><b>four fifty</b></td></tr>
<tr><td>$0.99</td><td>ninety-nine cents</td><td>ninety-nine cents</td></tr>
<tr><td>£3.20</td><td>three pounds twenty (pence)</td><td>three twenty</td></tr>
<tr><td>€10</td><td>ten euros</td><td>ten euros</td></tr></table>
<p>El símbolo se escribe <b>antes</b> ($5), pero se dice <b>después</b>: "five dollars". Plural: dollars, cents, pounds; pero <b>pence</b> es plural irregular de penny.</p>` },
    { type: 'grammar', title: '3. Preguntar precios', html: `
<ul><li><b>How much is</b> this? / How much is it? — It's $12.</li>
<li><b>How much are</b> these shoes? — They're $60.</li>
<li><b>That's</b> $15.75, please. (en la caja)</li></ul>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'phone number', es: 'número de teléfono', sounds: 'fóun NÁM-ber', ipa: 'ˈfoʊn ˌnʌmbər', ex: "What's your phone number?", exEs: '¿Cuál es tu número de teléfono?', notes: '' },
      { en: 'zero / oh', es: 'cero', sounds: 'SÍ-rou / ou', ipa: 'ˈzɪroʊ / oʊ', ex: 'oh-one-two', exEs: 'cero-uno-dos', notes: '' },
      { en: 'double', es: 'doble', sounds: 'DÁ-bol', ipa: 'ˈdʌbəl', ex: 'double five', exEs: 'cinco cinco', notes: 'Más británico.' },
      { en: 'dollar', es: 'dólar', sounds: 'DÁ-ler', ipa: 'ˈdɑlər', ex: 'It costs ten dollars.', exEs: 'Cuesta diez dólares.', notes: '' },
      { en: 'cent', es: 'centavo', sounds: 'sent', ipa: 'sɛnt', ex: 'fifty cents', exEs: 'cincuenta centavos', notes: 'Suena igual que sent (enviado).' },
      { en: 'pound', es: 'libra (esterlina)', sounds: 'páund', ipa: 'paʊnd', ex: 'five pounds', exEs: 'cinco libras', notes: 'También unidad de peso (lb).' },
      { en: 'how much', es: 'cuánto (cuesta)', sounds: 'jáu mach', ipa: 'ˌhaʊ ˈmʌtʃ', ex: 'How much is it?', exEs: '¿Cuánto cuesta?', notes: '' },
      { en: 'cheap', es: 'barato/a', sounds: 'chiip', ipa: 'tʃip', ex: "It's cheap!", exEs: '¡Es barato!', notes: 'No confundir con chip /tʃɪp/.' },
      { en: 'expensive', es: 'caro/a', sounds: 'ex-PÉN-siv', ipa: 'ɪkˈspɛnsɪv', ex: "That's expensive.", exEs: 'Eso es caro.', notes: '' },
      { en: 'email', es: 'correo electrónico', sounds: 'Í-meil', ipa: 'ˈiˌmeɪl', ex: 'ana@mail.com = "ana at mail dot com"', exEs: 'ana@mail.com', notes: '@ = at; . = dot.' }
    ] },
    { type: 'pron', title: '5. Escucha precios y teléfonos', html: `<p>Repite. Observa que en los precios cortos ("four fifty") no se dice dollars ni cents.</p>`,
      items: [{ en: 'four fifty', ipa: 'ˈfɔr ˈfɪfti' }, { en: 'ninety-nine cents', ipa: 'ˌnaɪntiˈnaɪn ˈsɛnts' }] },
    { type: 'secrets', items: [
      { t: 'Ninety-nine cents', d: 'Los precios como $9.99 se leen "nine ninety-nine". Y recuerda: en EE. UU. el precio en la etiqueta normalmente no incluye el impuesto de venta (sales tax), que se suma en la caja.' },
      { t: 'Deletrear el correo', d: 'Para dar tu correo con claridad, deletrea el usuario con el alfabeto (A0-008/009): "A-N-A underscore L-I-M-A at mail dot com" (ana_lima@mail.com). Guion bajo _ = underscore; guion - = dash / hyphen.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en una cafetería', lines: [
      { who: 'Jordan', en: 'A coffee and a muffin, please. How much is it?', es: 'Un café y un muffin, por favor. ¿Cuánto es?' },
      { who: 'Cashier', en: "That's six seventy-five.", es: 'Son seis setenta y cinco.' },
      { who: 'Jordan', en: 'Here you are. Ten dollars.', es: 'Aquí tiene. Diez dólares.' },
      { who: 'Cashier', en: "Thanks! Your change is three twenty-five.", es: '¡Gracias! Su cambio es tres veinticinco.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '$4.50 se dice normalmente…', options: ['four point fifty', 'four fifty', 'four and fifty'], answer: 1, explain: 'four fifty.' },
    { type: 'mc', q: '"How much ___ these shoes?"', options: ['is', 'are'], answer: 1, explain: 'shoes (plural) → are.' },
    { type: 'mc', q: '@ en un correo se dice…', options: ['arroba', 'at', 'and'], answer: 1, explain: 'at.' },
    { type: 'match', pairs: [['cheap', 'barato'], ['expensive', 'caro'], ['change', 'cambio (vuelto)'], ['cent', 'centavo']], explain: 'Dinero.' },
    { type: 'listen', say: 'nine ninety-nine', options: ['$9.99', '$99.9', '$19.99'], answer: 0, explain: 'nine ninety-nine.' },
    { type: 'fill', q: '___ much is it?', answers: ['How'], explain: 'How much is it?' },
    { type: 'speak', say: 'My phone number is nine eight seven, six five four, three two one.', es: 'Mi número es 987 654 321.' }
  ],
  test: [
    { type: 'mc', q: '$20 →', options: ['twenty dollar', 'twenty dollars', 'dollars twenty'], answer: 1, explain: 'twenty dollars.' },
    { type: 'mc', q: '£2.50 →', options: ['two fifty', 'two pounds fifty', 'Ambas son correctas'], answer: 2, explain: 'Ambas.' },
    { type: 'mc', q: '"¿Cuánto cuesta?" →', options: ['How many is it?', 'How much is it?', 'How much it is?'], answer: 1, explain: 'How much is it?' },
    { type: 'mc', q: '0 en un teléfono suele decirse…', options: ['oh / zero', 'nothing', 'none'], answer: 0, explain: 'oh o zero.' },
    { type: 'mc', q: 'Plural de penny (moneda británica):', options: ['pennys', 'pence', 'pences'], answer: 1, explain: 'pence (o pennies para las monedas físicas).' },
    { type: 'listen', say: 'six seventy-five', options: ['$6.75', '$67.50', '$6.57'], answer: 0, explain: '$6.75.' },
    { type: 'listen', say: 'fifteen dollars', options: ['$15', '$50', '$5'], answer: 0, explain: 'fif-TEEN.' },
    { type: 'listen-type', say: 'three two one', answers: ['321', '3 2 1', 'three two one'], explain: '3-2-1.' },
    { type: 'fill', q: 'It\'s very ___. Only one dollar! (barato)', answers: ['cheap'], explain: 'cheap.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuál es tu número de teléfono?', answers: ["What's your phone number?", 'What is your phone number?', "What's your number?", 'What is your number?', "What's your phone number"], explain: "What's your phone number?" }
  ],
  summary: {
    rules: ['Teléfonos: dígito a dígito; 0 = oh / zero.', '$4.50 = four fifty.', 'How much is it? / How much are they?', '@ = at; . = dot.'],
    avoid: ['"twenty dollar".', '"How much it is?".'],
    remember: 'El símbolo se escribe antes, pero se dice después: $5 = five dollars.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Convenciones estándar para teléfonos, precios y correos. La nota sobre el sales tax en EE. UU. es un hecho general (varía por estado). Transcripciones pendientes de contraste palabra por palabra.'
};
