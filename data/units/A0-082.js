export default {
  id: 'A0-082',
  objective: 'Nombrar prendas de ropa y accesorios, describirlos con color y talla, y usar "I\'m wearing…" como frase fija.',
  learn: ['20 prendas y accesorios.', 'Prendas siempre en plural: pants, jeans, shorts.', 'Diferencias EE. UU./Reino Unido: pants/trousers, sweater/jumper.', 'Tallas: small, medium, large.', 'I\'m wearing… (llevo puesto).'],
  realLife: 'Comprar ropa, describir lo que llevas para que te encuentren o hablar de moda requiere este vocabulario.',
  prereq: ['A0-081 Food and Drinks'],
  sections: [
    { type: 'grammar', title: '1. Describir la ropa', html: `
<ul><li>Color + prenda: <i>a <b>black</b> dress, <b>blue</b> jeans</i>.</li>
<li><b>I'm wearing</b> a white shirt and black pants. (= llevo puesto; presente continuo, que verás en A1.)</li>
<li>Talla: <i>What size are you? — I'm a medium.</i> / <i>Do you have it in small?</i></li></ul>` },
    { type: 'grammar', title: '2. Siempre plural', html: `
<p><b>pants, jeans, shorts, pajamas, glasses</b> son plurales: <i>My jeans <b>are</b> new.</i> Para contar: <i>a pair of jeans, two pairs of shoes</i>.</p>
<p>¡Cuidado! En EE. UU. <b>pants</b> = pantalones; en el Reino Unido <b>pants</b> = ropa interior (pantalones = trousers).</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'shirt', es: 'camisa', sounds: 'shert', ipa: 'ʃərt', ex: 'a white shirt', exEs: 'una camisa blanca', notes: '' },
      { en: 'T-shirt', es: 'polo, camiseta', sounds: 'TÍI-shert', ipa: 'ˈtiˌʃərt', ex: 'a red T-shirt', exEs: 'un polo rojo', notes: '' },
      { en: 'pants', es: 'pantalones', sounds: 'pænts', ipa: 'pænts', ex: 'black pants', exEs: 'pantalones negros', notes: 'Reino Unido: trousers.' },
      { en: 'jeans', es: 'jeans, vaqueros', sounds: 'yiinz', ipa: 'dʒinz', ex: 'My jeans are blue.', exEs: 'Mi jean es azul.', notes: '' },
      { en: 'skirt', es: 'falda', sounds: 'skert', ipa: 'skərt', ex: 'a long skirt', exEs: 'una falda larga', notes: '' },
      { en: 'dress', es: 'vestido', sounds: 'dres', ipa: 'drɛs', ex: 'a pink dress', exEs: 'un vestido rosado', notes: '' },
      { en: 'jacket', es: 'casaca, chaqueta', sounds: 'YÆ-ket', ipa: 'ˈdʒækɪt', ex: 'a leather jacket', exEs: 'una casaca de cuero', notes: '' },
      { en: 'sweater', es: 'chompa, suéter', sounds: 'SUÉ-der', ipa: 'ˈswɛtər', ex: 'a warm sweater', exEs: 'una chompa abrigadora', notes: 'Reino Unido: jumper.' },
      { en: 'coat', es: 'abrigo', sounds: 'kóut', ipa: 'koʊt', ex: 'a winter coat', exEs: 'un abrigo de invierno', notes: '' },
      { en: 'shoes', es: 'zapatos', sounds: 'shuuz', ipa: 'ʃuz', ex: 'new shoes', exEs: 'zapatos nuevos', notes: '' },
      { en: 'sneakers', es: 'zapatillas deportivas', sounds: 'SNÍI-kers', ipa: 'ˈsnikərz', ex: 'white sneakers', exEs: 'zapatillas blancas', notes: 'Reino Unido: trainers.' },
      { en: 'socks', es: 'medias, calcetines', sounds: 'saks', ipa: 'sɑks', ex: 'a pair of socks', exEs: 'un par de medias', notes: '' },
      { en: 'hat / cap', es: 'sombrero / gorra', sounds: 'hæt / kæp', ipa: 'hæt / kæp', ex: 'a baseball cap', exEs: 'una gorra de béisbol', notes: '' },
      { en: 'bag', es: 'bolso, cartera', sounds: 'bæg', ipa: 'bæɡ', ex: 'a leather bag', exEs: 'un bolso de cuero', notes: '' },
      { en: 'size', es: 'talla', sounds: 'sáiz', ipa: 'saɪz', ex: 'What size are you?', exEs: '¿Qué talla eres?', notes: '' },
      { en: 'wear', es: 'llevar puesto, usar (ropa)', sounds: 'uer', ipa: 'wɛr', ex: "I'm wearing a dress.", exEs: 'Llevo un vestido.', notes: 'Suena igual que where.' }
    ] },
    { type: 'pron', title: '4. /ər/ en shirt y skirt', html: `<p><b>shirt, skirt</b> tienen /ər/ (como en bird, nurse). No digas "shirt" con "i" española.</p>`,
      items: [{ en: 'shirt', ipa: 'ʃərt' }, { en: 'skirt', ipa: 'skərt' }, { en: 'jacket', ipa: 'ˈdʒækɪt' }, { en: 'sweater', ipa: 'ˈswɛtər' }] },
    { type: 'secrets', items: [
      { t: 'wear vs use', d: 'Para ropa, joyas y lentes se usa wear, no use: I wear glasses (uso lentes).' },
      { t: 'Tallas', d: 'Las tallas numéricas de ropa y calzado de EE. UU., Reino Unido y Latinoamérica son distintas. Consulta la tabla de cada tienda.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una tienda', lines: [
      { who: 'Clerk', en: 'Can I help you?', es: '¿Le puedo ayudar?' },
      { who: 'Jordan', en: 'Yes, do you have this jacket in medium?', es: 'Sí, ¿tiene esta casaca en talla M?' },
      { who: 'Clerk', en: 'Yes. Black or brown?', es: 'Sí. ¿Negra o marrón?' },
      { who: 'Jordan', en: 'Black, please. How much is it?', es: 'Negra, por favor. ¿Cuánto cuesta?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"falda" →', options: ['skirt', 'shirt', 'short'], answer: 0, explain: 'skirt.' },
    { type: 'mc', q: '"pantalones" (EE. UU.) →', options: ['pants', 'trousers', 'pant'], answer: 0, explain: 'pants.' },
    { type: 'mc', q: 'My jeans ___ new.', options: ['is', 'are'], answer: 1, explain: 'jeans plural.' },
    { type: 'match', pairs: [['sweater', 'chompa'], ['socks', 'medias'], ['coat', 'abrigo'], ['sneakers', 'zapatillas']], explain: 'Ropa.' },
    { type: 'listen', say: 'a white shirt', options: ['a white shirt', 'a white skirt', 'a wide shirt'], answer: 0, explain: 'shirt.' },
    { type: 'fill', q: 'I ___ glasses. (uso)', answers: ['wear'], explain: 'wear.' },
    { type: 'speak', say: "I'm wearing blue jeans and a white T-shirt.", es: 'Llevo jeans azules y un polo blanco.' }
  ],
  test: [
    { type: 'mc', q: '"un par de medias" →', options: ['a pair of socks', 'a socks', 'two sock'], answer: 0, explain: 'a pair of.' },
    { type: 'mc', q: 'En el Reino Unido, "pants" significa…', options: ['pantalones', 'ropa interior'], answer: 1, explain: 'Ropa interior.' },
    { type: 'mc', q: '"¿Qué talla eres?" →', options: ['What size are you?', 'What size you are?', 'How size are you?'], answer: 0, explain: 'What size are you?' },
    { type: 'mc', q: '"Uso lentes" →', options: ['I use glasses.', 'I wear glasses.'], answer: 1, explain: 'wear.' },
    { type: 'mc', q: '"casaca" →', options: ['jacket', 'jacuzzi', 'jack'], answer: 0, explain: 'jacket.' },
    { type: 'listen', say: 'a long skirt', options: ['a long skirt', 'a long shirt', 'a long skit'], answer: 0, explain: 'skirt.' },
    { type: 'listen', say: 'a warm sweater', options: ['a warm sweater', 'a warm sweeter', 'a worm sweater'], answer: 0, explain: 'sweater.' },
    { type: 'listen-type', say: 'shoes', answers: ['shoes'], explain: 'shoes.' },
    { type: 'fill', q: 'Do you have it ___ small? (en talla S)', answers: ['in'], explain: 'in small.' },
    { type: 'translate', dir: 'es-en', q: 'un vestido negro', answers: ['a black dress'], explain: 'a black dress.' }
  ],
  summary: { rules: ['Color + prenda.', 'pants, jeans, shorts: plural.', 'wear para ropa y lentes.'], avoid: ['"a jean".', 'use para ropa.'], remember: 'pants (EE. UU.) = trousers (Reino Unido).' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar con diferencias EE. UU./Reino Unido habituales. Transcripciones pendientes de contraste palabra por palabra.'
};
