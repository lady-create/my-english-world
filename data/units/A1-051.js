export default {
  id: 'A1-051',
  objective: 'Distinguir sustantivos contables (an apple, two eggs) e incontables (water, rice, bread) y usar a/an, some y el plural correctamente.',
  learn: [
    'Qué hace que un sustantivo sea contable o incontable.',
    'Que los incontables no llevan a/an ni -s y van con verbo en singular.',
    'Incontables "sorpresa" para hispanohablantes: bread, advice, information, furniture, news.',
    'Palabras que pueden ser ambas cosas: coffee, chicken, time.'
  ],
  realLife: 'Es la base para hablar de comida, compras y cantidades, y para evitar errores muy visibles como "an information" o "breads".',
  prereq: ['A1-043 Some and Any'],
  sections: [
    { type: 'grammar', title: '1. Contables e incontables', html: `
<table class="t"><tr><th></th><th>Contables</th><th>Incontables</th></tr>
<tr><td>Qué son</td><td>Cosas que se pueden contar una a una</td><td>Masas, líquidos, materias, ideas</td></tr>
<tr><td>Ejemplos</td><td>an apple, a banana, an egg, a tomato</td><td>water, milk, rice, sugar, bread, money</td></tr>
<tr><td>a / an</td><td>✓ <i>an apple</i></td><td>✗ <i>a water</i></td></tr>
<tr><td>Plural -s</td><td>✓ <i>two apples</i></td><td>✗ <i>rices</i></td></tr>
<tr><td>Verbo</td><td>The apples <b>are</b> fresh.</td><td>The milk <b>is</b> fresh.</td></tr>
<tr><td>some / any</td><td>some apples</td><td>some milk</td></tr></table>
<p>Para "contar" un incontable se usa un recipiente o una porción: <i>a glass of water, a piece of bread, a kilo of rice</i> (A1-055).</p>` },
    { type: 'grammar', title: '2. Las trampas', html: `
<p>Algunas palabras son contables en español pero <b>incontables en inglés</b>:</p>
<table class="t"><tr><th>Incontable en inglés</th><th>Español</th><th>Para contar</th></tr>
<tr><td>bread</td><td>pan / panes</td><td>a loaf of bread, a piece of bread, a roll</td></tr>
<tr><td>advice</td><td>consejo(s)</td><td>a piece of advice</td></tr>
<tr><td>information</td><td>información, datos</td><td>a piece of information</td></tr>
<tr><td>furniture</td><td>mueble(s)</td><td>a piece of furniture</td></tr>
<tr><td>news</td><td>noticia(s)</td><td>a piece of news (news lleva -s pero es singular: <i>The news is good</i>)</td></tr>
<tr><td>homework</td><td>tarea(s)</td><td>an assignment, a task</td></tr>
<tr><td>luggage / baggage</td><td>equipaje, maletas</td><td>a suitcase, a bag</td></tr></table>
<p><b>Ambas cosas:</b> <i>coffee</i> (café como bebida: incontable; <i>two coffees</i> = dos tazas, en un pedido) · <i>chicken</i> (pollo como comida: incontable; <i>a chicken</i> = un animal) · <i>time</i> (tiempo: incontable; <i>three times</i> = tres veces).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'rice', es: 'arroz', sounds: 'ráis', ipa: 'raɪs', ex: 'We eat rice every day.', exEs: 'Comemos arroz todos los días.', notes: 'Incontable.' },
      { en: 'bread', es: 'pan', sounds: 'bred', ipa: 'brɛd', ex: 'I need some bread.', exEs: 'Necesito pan.', notes: 'Incontable. Un pan = a roll / a piece of bread.' },
      { en: 'egg', es: 'huevo', sounds: 'eg', ipa: 'ɛɡ', ex: 'I have two eggs for breakfast.', exEs: 'Como dos huevos en el desayuno.', notes: 'Contable: an egg.' },
      { en: 'cheese', es: 'queso', sounds: 'chíz', ipa: 'tʃiz', ex: 'Do you like cheese?', exEs: '¿Te gusta el queso?', notes: 'Incontable en general.' },
      { en: 'vegetables', es: 'verduras', sounds: 'VÉCH-ta-belz', ipa: 'ˈvɛdʒtəbəlz', ex: 'Eat more vegetables!', exEs: '¡Come más verduras!', notes: 'Contable. Tres sílabas: VECH-tə-bəlz.' },
      { en: 'fruit', es: 'fruta', sounds: 'frút', ipa: 'frut', ex: 'I eat a lot of fruit.', exEs: 'Como mucha fruta.', notes: 'Normalmente incontable: some fruit.' },
      { en: 'advice', es: 'consejo(s)', sounds: 'ad-VÁIS', ipa: 'ədˈvaɪs', ex: 'Can I give you some advice?', exEs: '¿Te puedo dar un consejo?', notes: 'Incontable. Verbo: advise /ədˈvaɪz/.' },
      { en: 'information', es: 'información', sounds: 'in-for-MÉI-shen', ipa: 'ˌɪnfərˈmeɪʃən', ex: 'I need some information about the course.', exEs: 'Necesito información sobre el curso.', notes: 'Nunca "informations".' },
      { en: 'furniture', es: 'muebles', sounds: 'FÉR-ni-cher', ipa: 'ˈfɜrnɪtʃər', ex: 'We need new furniture.', exEs: 'Necesitamos muebles nuevos.', notes: 'Incontable.' },
      { en: 'news', es: 'noticias', sounds: 'núz', ipa: 'nuz', ex: 'The news is good!', exEs: '¡Las noticias son buenas!', notes: 'Singular: the news is.' },
      { en: 'luggage', es: 'equipaje', sounds: 'LÁ-guich', ipa: 'ˈlʌɡɪdʒ', ex: 'How much luggage do you have?', exEs: '¿Cuánto equipaje tiene?', notes: 'Incontable. US también baggage.' },
      { en: 'money', es: 'dinero', sounds: 'MÁ-ni', ipa: 'ˈmʌni', ex: "I don't have much money.", exEs: 'No tengo mucho dinero.', notes: 'Incontable: money is.' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p>Cuidado con <i>vegetables</i> (3 sílabas, no 4), <i>bread</i> /brɛd/ y <i>advice</i> /ədˈvaɪs/ (con s).</p>`,
      items: [{ en: 'vegetables', ipa: 'ˈvɛdʒtəbəlz' }, { en: 'some bread and cheese', ipa: 'səm ˈbrɛd ən ˈtʃiz' }, { en: 'a piece of advice', ipa: 'ə ˈpis əv ədˈvaɪs' }, { en: 'The news is good.', ipa: 'ðə ˈnuz ɪz ˈɡʊd' }] },
    { type: 'secrets', items: [
      { t: 'Información siempre en singular', d: '"informations" y "advices" son de los errores más frecuentes en correos de trabajo de hispanohablantes. Escribe: some information, a piece of advice.' },
      { t: 'Panes', d: '"Compra cuatro panes" → Buy four rolls / four pieces of bread. En Perú decimos "un pan" para un panecillo; en inglés eso es a roll o a bun.' },
      { t: 'Café en el bar', d: 'En un pedido, los incontables se cuentan como porciones: Two coffees and a water, please. Es correcto y muy natural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: la lista de compras', lines: [
      { who: 'Partner', en: 'What do we need from the store?', es: '¿Qué necesitamos de la tienda?' },
      { who: 'You', en: "We need some rice, some bread and six eggs.", es: 'Necesitamos arroz, pan y seis huevos.' },
      { who: 'Partner', en: 'Is there any cheese?', es: '¿Hay queso?' },
      { who: 'You', en: "No, there isn't. And we need some fruit and vegetables.", es: 'No. Y necesitamos fruta y verduras.' },
      { who: 'Partner', en: "OK. Oh, and good news: the furniture for the bedroom is arriving tomorrow!", es: 'Bien. Ah, y buenas noticias: ¡los muebles del dormitorio llegan mañana!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es incontable?', options: ['apple', 'egg', 'rice'], answer: 2, explain: 'rice.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['an information', 'some information', 'informations'], answer: 1, explain: 'information incontable.' },
    { type: 'mc', q: 'The milk ___ fresh.', options: ['is', 'are'], answer: 0, explain: 'Incontable → singular.' },
    { type: 'mc', q: 'The news ___ good.', options: ['is', 'are'], answer: 0, explain: 'news es singular.' },
    { type: 'fill', q: 'I need ___ bread. (some / a)', answers: ['some'], explain: 'some bread.' },
    { type: 'fill', q: 'I have two ___ for breakfast. (huevos)', answers: ['eggs'], explain: 'Contable plural.' },
    { type: 'match', pairs: [['advice', 'a piece of advice'], ['bread', 'a loaf of bread'], ['furniture', 'a piece of furniture']], explain: 'Cómo contar incontables.' },
    { type: 'fix', q: 'Corrige: "Can you give me some advices?"', answers: ['Can you give me some advice?', 'Can you give me some advice', 'Can you give me a piece of advice?'], explain: 'advice incontable.' },
    { type: 'translate', dir: 'es-en', q: 'Necesitamos muebles nuevos.', answers: ['We need new furniture', 'We need some new furniture'], explain: 'furniture incontable.' },
    { type: 'speak', say: 'We need some rice, some bread and six eggs. The news is good!', es: 'Necesitamos arroz, pan y seis huevos. ¡Las noticias son buenas!' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es contable?', options: ['water', 'banana', 'sugar'], answer: 1, explain: 'a banana.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['a bread', 'breads', 'some bread'], answer: 2, explain: 'some bread.' },
    { type: 'mc', q: 'How much luggage ___ you have?', options: ['do', 'does', 'are'], answer: 0, explain: 'you → do.' },
    { type: 'mc', q: '"Two coffees, please" es…', options: ['incorrecto siempre', 'correcto en un pedido (dos tazas)', 'solo británico'], answer: 1, explain: 'Porciones en pedidos.' },
    { type: 'mc', q: '¿Cuál es incontable en inglés pero contable en español?', options: ['furniture', 'chair', 'table'], answer: 0, explain: 'furniture = muebles.' },
    { type: 'fill', q: 'There ___ some cheese in the fridge.', answers: ['is', "'s"], explain: 'Incontable → is.' },
    { type: 'fill', q: 'I need some ___ about the course. (información)', answers: ['information'], explain: 'information.' },
    { type: 'fix', q: 'Corrige: "My homeworks are difficult."', answers: ['My homework is difficult', 'My homework is difficult.'], explain: 'homework incontable.' },
    { type: 'fix', q: 'Corrige: "The money are on the table."', answers: ['The money is on the table', 'The money is on the table.'], explain: 'money → is.' },
    { type: 'translate', dir: 'es-en', q: '¿Te puedo dar un consejo?', answers: ['Can I give you some advice?', 'Can I give you a piece of advice?', 'Can I give you advice?'], explain: 'some advice / a piece of advice.' }
  ],
  summary: {
    rules: ['Contables: a/an, plural -s.', 'Incontables: sin a/an, sin -s, verbo singular, some.', 'Trampas: bread, advice, information, furniture, news, homework, luggage.', 'Para contar: a piece of, a glass of, a loaf of…'],
    avoid: ['"informations", "advices", "breads".', '"The news are".', '"a water" (fuera de un pedido).'],
    remember: 'Incontable = sin a, sin -s, con is.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Nouns: countable and uncountable', url: 'https://dictionary.cambridge.org/grammar/british-grammar/nouns-countable-and-uncountable' },
    { name: 'British Council LearnEnglish — Countable and uncountable nouns', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/countable-uncountable-nouns' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
