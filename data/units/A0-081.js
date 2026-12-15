export default {
  id: 'A0-081',
  objective: 'Nombrar alimentos y bebidas básicos, distinguir contables e incontables, y pedir algo con "I\'d like… / Can I have…, please?".',
  learn: ['25 alimentos y bebidas.', 'Contables (an apple) vs incontables (rice, water).', 'a cup of / a glass of / a bottle of / a piece of.', 'Pedir: I\'d like a coffee, please. / Can I have the menu?', 'Comidas del día: breakfast, lunch, dinner.'],
  realLife: 'Pedir en un restaurante o cafetería es una de las primeras cosas que harás en un viaje.',
  prereq: ['A0-079 And, But, Or'],
  sections: [
    { type: 'grammar', title: '1. Contables e incontables', html: `
<table class="t"><tr><th>Contables (a/an, plural)</th><th>Incontables (sin a/an, sin plural)</th></tr>
<tr><td>an apple, two eggs, a sandwich, a banana</td><td>rice, bread, water, milk, coffee, cheese, meat, sugar</td></tr></table>
<p>Para contar incontables usa un recipiente o porción: <b>a cup of</b> coffee, <b>a glass of</b> water, <b>a bottle of</b> juice, <b>a piece of</b> cake, <b>a slice of</b> bread. En una cafetería, "a coffee" (= una taza de café) es normal.</p>` },
    { type: 'grammar', title: '2. Pedir con cortesía', html: `
<ul><li><b>I'd like</b> a coffee, please. (= I would like: quisiera)</li>
<li><b>Can I have</b> a glass of water, please?</li>
<li><b>Could I have</b> the check, please? (EE. UU.) / the bill (Reino Unido) — la cuenta.</li></ul>
<p>"I want…" es gramaticalmente correcto pero puede sonar brusco al pedir.</p>` },
    { type: 'vocab', title: '3. Comida', items: [
      { en: 'bread', es: 'pan', sounds: 'bred', ipa: 'brɛd', ex: 'a slice of bread', exEs: 'una tajada de pan', notes: 'Incontable.' },
      { en: 'rice', es: 'arroz', sounds: 'ráis', ipa: 'raɪs', ex: 'chicken and rice', exEs: 'pollo con arroz', notes: 'Incontable.' },
      { en: 'chicken', es: 'pollo', sounds: 'CHÍ-ken', ipa: 'ˈtʃɪkən', ex: 'I love chicken.', exEs: 'Me encanta el pollo.', notes: 'Como comida, incontable.' },
      { en: 'meat', es: 'carne', sounds: 'miit', ipa: 'mit', ex: "I don't eat meat.", exEs: 'No como carne.', notes: 'Suena igual que meet.' },
      { en: 'fish', es: 'pescado', sounds: 'fish', ipa: 'fɪʃ', ex: 'fish and chips', exEs: 'pescado con papas fritas', notes: '' },
      { en: 'egg', es: 'huevo', sounds: 'eg', ipa: 'ɛɡ', ex: 'two eggs', exEs: 'dos huevos', notes: 'Contable.' },
      { en: 'cheese', es: 'queso', sounds: 'chiiz', ipa: 'tʃiz', ex: 'a cheese sandwich', exEs: 'un sándwich de queso', notes: '' },
      { en: 'vegetables', es: 'verduras', sounds: 'VÉCH-ta-bols', ipa: 'ˈvɛdʒtəbəlz', ex: 'Eat your vegetables!', exEs: '¡Come tus verduras!', notes: '' },
      { en: 'fruit', es: 'fruta', sounds: 'fruut', ipa: 'frut', ex: 'fresh fruit', exEs: 'fruta fresca', notes: 'Normalmente incontable.' },
      { en: 'potatoes', es: 'papas', sounds: 'po-TÉI-dous', ipa: 'pəˈteɪtoʊz', ex: 'mashed potatoes', exEs: 'puré de papas', notes: 'EE. UU.: French fries; Reino Unido: chips.' },
      { en: 'soup', es: 'sopa', sounds: 'suup', ipa: 'sup', ex: 'a bowl of soup', exEs: 'un plato de sopa', notes: '' },
      { en: 'cake', es: 'torta, pastel', sounds: 'kéik', ipa: 'keɪk', ex: 'a piece of cake', exEs: 'un pedazo de torta', notes: '' }
    ] },
    { type: 'vocab', title: '4. Bebidas y comidas del día', items: [
      { en: 'water', es: 'agua', sounds: 'UÓ-der', ipa: 'ˈwɔtər', ex: 'a glass of water', exEs: 'un vaso de agua', notes: '' },
      { en: 'coffee', es: 'café', sounds: 'KÓ-fi', ipa: 'ˈkɔfi', ex: 'a cup of coffee', exEs: 'una taza de café', notes: 'Variante /ˈkɑfi/.' },
      { en: 'tea', es: 'té', sounds: 'tii', ipa: 'ti', ex: 'tea with milk', exEs: 'té con leche', notes: '' },
      { en: 'milk', es: 'leche', sounds: 'milk', ipa: 'mɪlk', ex: 'a bottle of milk', exEs: 'una botella de leche', notes: '' },
      { en: 'juice', es: 'jugo', sounds: 'yuus', ipa: 'dʒus', ex: 'orange juice', exEs: 'jugo de naranja', notes: '' },
      { en: 'breakfast', es: 'desayuno', sounds: 'BRÉK-fest', ipa: 'ˈbrɛkfəst', ex: 'Breakfast is at 8.', exEs: 'El desayuno es a las 8.', notes: '' },
      { en: 'lunch', es: 'almuerzo', sounds: 'lanch', ipa: 'lʌntʃ', ex: 'lunch time', exEs: 'hora del almuerzo', notes: '' },
      { en: 'dinner', es: 'cena', sounds: 'DÍ-ner', ipa: 'ˈdɪnər', ex: 'Dinner is ready!', exEs: '¡La cena está lista!', notes: '' },
      { en: 'check / bill', es: 'la cuenta', sounds: 'chek / bil', ipa: 'tʃɛk / bɪl', ex: 'Could I have the check, please?', exEs: '¿Me trae la cuenta, por favor?', notes: 'check (EE. UU.), bill (Reino Unido).' }
    ] },
    { type: 'pron', title: '5. Sonidos clave', html: `<p><b>cheese, chicken, lunch</b> tienen /tʃ/; <b>juice</b> /dʒ/ (una "y" fuerte, no "j" española). <b>breakfast</b> se dice "BREK-fest", no "break-fast".</p>`,
      items: [{ en: 'breakfast', ipa: 'ˈbrɛkfəst' }, { en: 'juice', ipa: 'dʒus' }, { en: 'cheese', ipa: 'tʃiz' }, { en: 'vegetables', ipa: 'ˈvɛdʒtəbəlz' }] },
    { type: 'secrets', items: [
      { t: 'Propina en EE. UU.', d: 'En restaurantes con servicio de mesa en EE. UU. se espera propina (tip), habitualmente alrededor del 15–20 %. Varía por lugar y servicio.' },
      { t: 'A piece of cake', d: '"It\'s a piece of cake" también significa "es pan comido" (muy fácil).' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en un café', lines: [
      { who: 'Server', en: 'Hi! What would you like?', es: '¡Hola! ¿Qué desea?' },
      { who: 'Jordan', en: "I'd like a cup of coffee and a piece of chocolate cake, please.", es: 'Quisiera una taza de café y un pedazo de torta de chocolate, por favor.' },
      { who: 'Server', en: 'Sure. Milk and sugar?', es: 'Claro. ¿Leche y azúcar?' },
      { who: 'Jordan', en: 'Just milk, thanks. Can I have a glass of water too?', es: 'Solo leche, gracias. ¿Me trae también un vaso de agua?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es incontable?', options: ['egg', 'rice', 'apple'], answer: 1, explain: 'rice.' },
    { type: 'mc', q: '"un vaso de agua" →', options: ['a water glass', 'a glass of water', 'a water'], answer: 1, explain: 'a glass of water.' },
    { type: 'mc', q: 'Pedir con cortesía:', options: ['I want coffee.', "I'd like a coffee, please.", 'Give coffee.'], answer: 1, explain: "I'd like…" },
    { type: 'match', pairs: [['breakfast', 'desayuno'], ['lunch', 'almuerzo'], ['dinner', 'cena'], ['check', 'la cuenta']], explain: 'Comidas.' },
    { type: 'listen', say: 'orange juice', options: ['orange juice', 'orange shoes', 'orange cheese'], answer: 0, explain: 'juice /dʒus/.' },
    { type: 'fill', q: 'a ___ of cake (un pedazo)', answers: ['piece', 'slice'], explain: 'a piece of.' },
    { type: 'speak', say: "I'd like a cup of tea and a sandwich, please.", es: 'Quisiera una taza de té y un sándwich, por favor.' }
  ],
  test: [
    { type: 'mc', q: '"pan" en inglés es…', options: ['contable: a bread', 'incontable: bread'], answer: 1, explain: 'bread incontable.' },
    { type: 'mc', q: '"papas fritas" (EE. UU.) →', options: ['chips', 'French fries'], answer: 1, explain: 'French fries.' },
    { type: 'mc', q: '"La cuenta, por favor" (EE. UU.) →', options: ['The count, please.', 'The check, please.', 'The account, please.'], answer: 1, explain: 'check.' },
    { type: 'mc', q: '"It\'s a piece of cake" significa…', options: ['es un pedazo de torta', 'es muy fácil', 'Ambas, según el contexto'], answer: 2, explain: 'Literal o figurado.' },
    { type: 'mc', q: '"two ___" (huevos)', options: ['eggs', 'egg', 'egges'], answer: 0, explain: 'eggs.' },
    { type: 'listen', say: 'a bowl of soup', options: ['a bowl of soup', 'a ball of soap', 'a bowl of soap'], answer: 0, explain: 'soup.' },
    { type: 'listen', say: 'breakfast', options: ['breakfast', 'break fast', 'bread first'], answer: 0, explain: 'BREK-fest.' },
    { type: 'listen-type', say: 'cheese', answers: ['cheese'], explain: 'cheese.' },
    { type: 'fill', q: 'Can I ___ the menu, please?', answers: ['have', 'see'], explain: 'Can I have…?' },
    { type: 'translate', dir: 'es-en', q: 'Quisiera un vaso de agua, por favor.', answers: ["I'd like a glass of water, please", "I'd like a glass of water, please.", 'I would like a glass of water, please.', "I'd like a glass of water please", 'Can I have a glass of water, please?'], explain: "I'd like…" }
  ],
  summary: { rules: ['Incontables: rice, bread, water, milk, meat…', 'a cup/glass/bottle/piece of + incontable.', "Pedir: I'd like… / Can I have…?"], avoid: ['"a bread", "two rices".', 'Pedir con "I want" a secas.'], remember: 'check (EE. UU.) = bill (Reino Unido).' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar. El porcentaje de propina en EE. UU. es una costumbre general sin cifra oficial; se indica como habitual y variable. Transcripciones pendientes de contraste palabra por palabra.'
};
