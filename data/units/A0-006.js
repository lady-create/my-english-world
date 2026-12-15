export default {
  id: 'A0-006',
  objective: 'Reconocer y producir las vocales cortas del inglés americano: /ɪ/, /ɛ/, /æ/, /ʌ/, /ʊ/ y /ɑ/, y distinguirlas entre sí.',
  learn: ['Las seis vocales "cortas" y cómo se colocan la boca y la lengua.', 'Por qué ship y sheep, o bed y bad, son palabras diferentes.', 'Las escrituras más frecuentes de cada vocal.'],
  realLife: 'Si confundes estas vocales puedes decir otra palabra sin querer: sheet (hoja) y una palabrota muy parecida, o beach (playa) y otra palabra grosera, se distinguen solo por /i/ y /ɪ/. Dominarlas te hace más clara.',
  prereq: ['A0-005 Meet the IPA'],
  sections: [
    { type: 'text', title: '1. Más vocales que el español', html: `
<p>El español tiene 5 vocales: a, e, i, o, u. El inglés americano tiene más del doble de sonidos vocálicos. Por eso un hispanohablante tiende a "meter" varias vocales inglesas en una sola española, y algunas palabras se confunden.</p>
<p>Las <b>vocales cortas</b> (también llamadas "laxas" o relajadas) se pronuncian con los músculos de la boca más relajados y suelen ser más breves. En palabras de una sílaba suelen ir seguidas de consonante: <i>sit, bed, cat, cup, put, hot</i>.</p>` },
    { type: 'text', title: '2. Las seis vocales cortas', html: `
<table class="t"><tr><th>IPA</th><th>Palabra clave</th><th>Cómo hacerla</th><th>Escrituras frecuentes</th></tr>
<tr><td>/ɪ/</td><td>sit</td><td>Una "i" corta y floja, que tira un poco hacia la "e".</td><td>i (sit), y (gym)</td></tr>
<tr><td>/ɛ/</td><td>bed</td><td>Como la "e" española de "mes".</td><td>e (bed), ea (head)</td></tr>
<tr><td>/æ/</td><td>cat</td><td>Boca muy abierta como para "a", lengua adelantada como para "e".</td><td>a (cat, man)</td></tr>
<tr><td>/ʌ/</td><td>cup</td><td>Una "a" breve y relajada, con la boca poco abierta. Solo en sílaba acentuada.</td><td>u (cup), o (love, son)</td></tr>
<tr><td>/ʊ/</td><td>book</td><td>Una "u" corta y floja, con los labios poco redondeados.</td><td>oo (book), u (put)</td></tr>
<tr><td>/ɑ/</td><td>hot</td><td>Una "a" abierta y hacia atrás.</td><td>o (hot, stop), a (father)</td></tr></table>
<p><b>Nota sobre variedades:</b> en el inglés británico estándar <i>hot</i> se dice con otra vocal, /ɒ/ (redondeada). En EE. UU. es /ɑ/.</p>` },
    { type: 'pron', title: '3. Pares que debes distinguir', html: `
<p>Escucha cada par varias veces. Primero solo escucha; después repite. Recuerda que el sonido sintético no es perfecto: si dudas, compara con el IPA.</p>
<ul><li><b>/ɪ/ – /i/</b>: ship / sheep, sit / seat, live / leave.</li>
<li><b>/ɛ/ – /æ/</b>: bed / bad, men / man, pen / pan.</li>
<li><b>/æ/ – /ʌ/</b>: cap / cup, bag / bug, cat / cut.</li></ul>`,
      items: [{ en: 'ship, sheep', ipa: 'ʃɪp · ʃip' }, { en: 'bed, bad', ipa: 'bɛd · bæd' }, { en: 'cap, cup', ipa: 'kæp · kʌp' }, { en: 'hot, hat', ipa: 'hɑt · hæt' }] },
    { type: 'vocab', title: '4. Vocabulario con vocales cortas', items: [
      { en: 'sit', es: 'sentarse; estar sentado', sounds: 'sit (i corta y floja)', ipa: 'sɪt', ex: 'Please sit down.', exEs: 'Por favor, siéntate.', notes: 'sit down = sentarse (acción).' },
      { en: 'bed', es: 'cama', sounds: 'bed', ipa: 'bɛd', ex: 'The bed is big.', exEs: 'La cama es grande.', notes: '' },
      { en: 'bad', es: 'malo', sounds: 'bad (a abierta hacia la e)', ipa: 'bæd', ex: 'This is bad news.', exEs: 'Estas son malas noticias.', notes: 'news (noticias) es incontable: this news, no "these news".' },
      { en: 'cup', es: 'taza', sounds: 'kap (a breve)', ipa: 'kʌp', ex: 'A cup of coffee, please.', exEs: 'Una taza de café, por favor.', notes: '' },
      { en: 'book', es: 'libro; reservar', sounds: 'buk (u corta)', ipa: 'bʊk', ex: 'I want to book a table.', exEs: 'Quiero reservar una mesa.', notes: 'Como verbo significa "reservar".' },
      { en: 'hot', es: 'caliente; caluroso; picante', sounds: 'jat (a abierta, h suave)', ipa: 'hɑt', ex: 'The soup is hot.', exEs: 'La sopa está caliente.', notes: 'Varios significados: hot coffee (caliente), a hot day (caluroso), hot sauce (picante). Británico: /hɒt/.' },
      { en: 'ship', es: 'barco (grande); enviar', sounds: 'ship (i corta)', ipa: 'ʃɪp', ex: 'We ship to Peru.', exEs: 'Enviamos a Perú.', notes: 'Compárala con sheep /ʃip/ (oveja).' },
      { en: 'man', es: 'hombre', sounds: 'man (a abierta)', ipa: 'mæn', ex: 'That man is my teacher.', exEs: 'Ese hombre es mi profesor.', notes: 'Plural irregular: men /mɛn/. La única diferencia al oído es la vocal.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Truco de la sonrisa y el bostezo', d: 'Para /i/ (sheep) estira los labios como sonriendo y tensa. Para /ɪ/ (ship) relaja todo, casi como con desgana. Para /æ/ abre la mandíbula como al empezar un bostezo, pero diciendo "e".' },
      { t: 'La "u" que suena "a"', d: 'En cup, sun, love, money la letra u u o suena /ʌ/, parecido a una "a" breve. Por eso "money" no suena "moni" con o.' },
      { t: 'Error típico: men y man', d: 'Muchos hispanohablantes dicen igual man y men. La diferencia es solo /æ/ frente a /ɛ/: practica abrir más la boca en man.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una cafetería', lines: [
      { who: 'Barista', en: 'Hi! What can I get you?', es: '¡Hola! ¿Qué te sirvo?' },
      { who: 'You', en: 'A cup of hot chocolate, please.', es: 'Una taza de chocolate caliente, por favor.' },
      { who: 'Barista', en: 'Sure. Sit anywhere.', es: 'Claro. Siéntate donde quieras.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'ship', options: ['ship', 'sheep'], answer: 0, explain: 'ship /ʃɪp/, vocal corta.' },
    { type: 'listen', say: 'bad', options: ['bed', 'bad'], answer: 1, explain: 'bad /bæd/.' },
    { type: 'listen', say: 'cup', options: ['cap', 'cup'], answer: 1, explain: 'cup /kʌp/.' },
    { type: 'match', pairs: [['/ɪ/', 'sit'], ['/ɛ/', 'bed'], ['/æ/', 'cat'], ['/ʌ/', 'cup'], ['/ʊ/', 'book']], explain: 'Palabras clave de las vocales cortas.' },
    { type: 'mc', q: '¿Qué vocal tiene "love"?', options: ['/ɑ/', '/ʌ/', '/oʊ/'], answer: 1, explain: 'love /lʌv/: la o suena /ʌ/.' },
    { type: 'translate', dir: 'es-en', q: 'Una taza de café, por favor.', answers: ['A cup of coffee, please', 'A cup of coffee please', 'A cup of coffee, please.'], explain: 'cup = taza.' },
    { type: 'speak', say: 'ship, sheep. bed, bad. cap, cup.', es: 'Pares de vocales' }
  ],
  test: [
    { type: 'listen', say: 'sheep', options: ['ship', 'sheep'], answer: 1, explain: 'sheep /ʃip/, vocal larga y tensa.' },
    { type: 'listen', say: 'men', options: ['man', 'men'], answer: 1, explain: 'men /mɛn/.' },
    { type: 'listen', say: 'hat', options: ['hot', 'hat', 'hut'], answer: 1, explain: 'hat /hæt/.' },
    { type: 'mc', q: '¿Cuál de estas vocales NO existe en español?', options: ['/ɛ/', '/æ/', '/ɑ/'], answer: 1, explain: '/æ/ es nueva para ti. /ɛ/ y /ɑ/ se parecen a la e y la a españolas.' },
    { type: 'mc', q: '¿Qué palabra tiene /ʊ/?', options: ['book', 'boot', 'boat'], answer: 0, explain: 'book /bʊk/. boot /but/ y boat /boʊt/ tienen otras vocales.' },
    { type: 'mc', q: '"hot" en "hot sauce" significa…', options: ['caliente', 'picante', 'caluroso'], answer: 1, explain: 'hot tiene varios significados; con salsa es "picante".' },
    { type: 'mc', q: 'En inglés británico estándar, "hot" suena…', options: ['/hɑt/', '/hɒt/', '/hʌt/'], answer: 1, explain: 'Británico /hɒt/; americano /hɑt/.' },
    { type: 'fill', q: 'El plural de man es ___', answers: ['men'], explain: 'man → men, con cambio de vocal /æ/ → /ɛ/.' },
    { type: 'translate', dir: 'en-es', q: 'Please sit down.', answers: ['Por favor, siéntate', 'Por favor siéntate', 'Siéntate, por favor', 'Por favor, siéntese', 'Siéntese, por favor', 'Por favor, siéntate.'], explain: 'sit down = sentarse.' },
    { type: 'translate', dir: 'es-en', q: 'Quiero reservar una mesa.', answers: ['I want to book a table', 'I want to book a table.', "I'd like to book a table", 'I would like to book a table'], explain: 'book como verbo = reservar.' }
  ],
  summary: {
    rules: ['Seis vocales cortas: /ɪ/ sit, /ɛ/ bed, /æ/ cat, /ʌ/ cup, /ʊ/ book, /ɑ/ hot.', '/ɪ/ e /i/ distinguen palabras: ship/sheep.', '/æ/ y /ɛ/ distinguen palabras: man/men.'],
    avoid: ['Pronunciar /æ/ como una a española.', 'Pronunciar /ɪ/ como una i española larga.'],
    remember: 'Muchas palabras inglesas se diferencian solo por la vocal: escucha con atención.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Inventario vocálico según la clave americana de Oxford (consultada). Transcripciones de palabras: convención americana estándar, pendientes de contraste individual.'
};
