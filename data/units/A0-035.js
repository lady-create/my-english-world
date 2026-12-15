export default {
  id: 'A0-035',
  objective: 'Pronunciar correctamente la terminación del plural: /s/, /z/ o /ɪz/, según el último sonido de la palabra.',
  learn: ['Las tres pronunciaciones de -s / -es.', 'Cómo decidir: sonido sordo, sonoro o silbante.', 'Que la misma regla vale para he works, Tom\'s, it\'s.', 'Práctica con pares: cat/cats, dog/dogs, bus/buses.'],
  realLife: 'Si dices todos los plurales con /s/ o añades una "e" de más ("bookes"), te entenderán, pero sonarás extranjera/o. Esta regla hace tu inglés mucho más claro.',
  prereq: ['A0-034 Regular Plurals'],
  sections: [
    { type: 'grammar', title: '1. Tres sonidos', html: `
<table class="t"><tr><th>Si la palabra termina en…</th><th>-s suena</th><th>Ejemplos</th></tr>
<tr><td>Sonido <b>sordo</b> (sin vibración): /p t k f θ/</td><td><b>/s/</b></td><td>cups, cats, books, cliffs, months</td></tr>
<tr><td>Sonido <b>sonoro</b> (con vibración) o vocal: /b d g v ð m n ŋ l r/ y vocales</td><td><b>/z/</b></td><td>jobs, dogs, bags, pens, cars, keys, days</td></tr>
<tr><td>Sonido <b>silbante</b>: /s z ʃ ʒ tʃ dʒ/</td><td><b>/ɪz/</b> (sílaba extra)</td><td>buses, roses, dishes, watches, oranges</td></tr></table>
<p><b>Prueba de la garganta:</b> pon la mano en el cuello y di el último sonido. Si vibra → /z/. Si no vibra → /s/.</p>` },
    { type: 'grammar', title: '2. Fíjate en el sonido, no en la letra', html: `
<ul><li><i>orange</i> termina en letra e, pero en sonido /dʒ/ → orange<b>s</b> /ˈɔrɪndʒɪz/ (sílaba extra).</li>
<li><i>house</i> termina en sonido /s/ → houses /ˈhaʊzɪz/ (y además la s de la raíz pasa a /z/: caso especial).</li>
<li><i>key</i> termina en vocal → keys /kiz/.</li></ul>
<p>La misma regla se usará con el verbo en tercera persona (<i>he works /s/, she reads /z/, he watches /ɪz/</i>) en A1, y con el posesivo <i>Tom's</i> /z/.</p>` },
    { type: 'vocab', title: '3. Vocabulario (palabra → plural)', items: [
      { en: 'cats', es: 'gatos', sounds: 'kæts', ipa: 'kæts', ex: 'Two cats are on the bed.', exEs: 'Dos gatos están en la cama.', notes: '/t/ sorda → /s/.' },
      { en: 'books', es: 'libros', sounds: 'buks', ipa: 'bʊks', ex: 'My books are here.', exEs: 'Mis libros están aquí.', notes: '/k/ sorda → /s/.' },
      { en: 'cups', es: 'tazas', sounds: 'kaps', ipa: 'kʌps', ex: 'Two cups of coffee.', exEs: 'Dos tazas de café.', notes: '/p/ → /s/.' },
      { en: 'dogs', es: 'perros', sounds: 'dogz', ipa: 'dɔɡz', ex: 'The dogs are hungry.', exEs: 'Los perros tienen hambre.', notes: '/g/ sonora → /z/.' },
      { en: 'pens', es: 'lapiceros, bolígrafos', sounds: 'penz', ipa: 'pɛnz', ex: 'Where are the pens?', exEs: '¿Dónde están los lapiceros?', notes: '/n/ → /z/.' },
      { en: 'bags', es: 'bolsas, bolsos', sounds: 'bægz', ipa: 'bæɡz', ex: 'The bags are heavy.', exEs: 'Las bolsas pesan.', notes: '/g/ → /z/.' },
      { en: 'roses', es: 'rosas', sounds: 'RÓU-zis', ipa: 'ˈroʊzɪz', ex: 'The roses are red.', exEs: 'Las rosas son rojas.', notes: '/z/ → /ɪz/.' },
      { en: 'oranges', es: 'naranjas', sounds: 'ÓR-in-chis', ipa: 'ˈɔrɪndʒɪz', ex: 'Three oranges, please.', exEs: 'Tres naranjas, por favor.', notes: '/dʒ/ → /ɪz/.' },
      { en: 'houses', es: 'casas', sounds: 'JÁU-zis', ipa: 'ˈhaʊzɪz', ex: 'The houses are big.', exEs: 'Las casas son grandes.', notes: 'Caso especial: la s de house pasa a /z/.' }
    ] },
    { type: 'pron', title: '4. Escucha y compara', html: `<p>Escucha cada par y fíjate en el final. En /z/ el zumbido es suave; en inglés no es una s española. En /ɪz/ cuenta las sílabas.</p>`,
      items: [{ en: 'cats', ipa: 'kæts' }, { en: 'dogs', ipa: 'dɔɡz' }, { en: 'buses', ipa: 'ˈbʌsɪz' }, { en: 'keys', ipa: 'kiz' }, { en: 'watches', ipa: 'ˈwɑtʃɪz' }] },
    { type: 'secrets', items: [
      { t: 'No añadas "e"', d: 'Hispanohablantes a veces dicen "bookes" o "cat-es". Solo hay sílaba extra con los sonidos silbantes (s, z, sh, ch, j…).' },
      { t: 'Al final de frase, la /z/ se debilita', d: 'En posición final, la /z/ puede perder parte de su vibración, pero sigue siendo más suave y corta que /s/. Lo importante es no añadir sílaba.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en el mercado', lines: [
      { who: 'Seller', en: 'Hello! Oranges, apples, tomatoes…', es: '¡Hola! Naranjas, manzanas, tomates…' },
      { who: 'Jordan', en: 'Six oranges and two bags, please.', es: 'Seis naranjas y dos bolsas, por favor.' },
      { who: 'Seller', en: 'Here you are. And the roses?', es: 'Aquí tiene. ¿Y las rosas?' },
      { who: 'Jordan', en: 'Yes! Three roses, please.', es: '¡Sí! Tres rosas, por favor.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"cats": la s suena…', options: ['/s/', '/z/', '/ɪz/'], answer: 0, explain: '/t/ sorda → /s/.' },
    { type: 'mc', q: '"dogs": la s suena…', options: ['/s/', '/z/', '/ɪz/'], answer: 1, explain: '/g/ sonora → /z/.' },
    { type: 'mc', q: '"buses": la terminación suena…', options: ['/s/', '/z/', '/ɪz/'], answer: 2, explain: 'Silbante → /ɪz/.' },
    { type: 'match', pairs: [['books', '/s/'], ['pens', '/z/'], ['dishes', '/ɪz/']], explain: 'Tres sonidos.' },
    { type: 'listen', say: 'roses', options: ['rose', 'roses', 'rows'], answer: 1, explain: 'roses: dos sílabas.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene "oranges"?', options: ['2', '3', '4'], answer: 1, explain: 'or-an-ges: 3.' },
    { type: 'speak', say: 'Two cats, two dogs, two buses.', es: 'Dos gatos, dos perros, dos buses.' }
  ],
  test: [
    { type: 'mc', q: '"cups" →', options: ['/s/', '/z/', '/ɪz/'], answer: 0, explain: '/p/ → /s/.' },
    { type: 'mc', q: '"keys" →', options: ['/s/', '/z/', '/ɪz/'], answer: 1, explain: 'Vocal → /z/.' },
    { type: 'mc', q: '"watches" →', options: ['/s/', '/z/', '/ɪz/'], answer: 2, explain: '/tʃ/ → /ɪz/.' },
    { type: 'mc', q: '"bags" →', options: ['/s/', '/z/', '/ɪz/'], answer: 1, explain: '/g/ → /z/.' },
    { type: 'mc', q: '¿Cuál tiene una sílaba extra?', options: ['books', 'boxes', 'bags'], answer: 1, explain: 'boxes: /ˈbɑksɪz/.' },
    { type: 'mc', q: 'Para decidir entre /s/ y /z/ miras…', options: ['la última letra', 'el último sonido', 'la primera letra'], answer: 1, explain: 'El sonido.' },
    { type: 'listen', say: 'houses', options: ['house', 'houses', 'horses'], answer: 1, explain: 'houses /ˈhaʊzɪz/.' },
    { type: 'listen', say: 'cats', options: ['cat', 'cats', 'cuts'], answer: 1, explain: 'cats.' },
    { type: 'listen-type', say: 'dogs', answers: ['dogs'], explain: 'dogs /dɔɡz/.' },
    { type: 'listen-type', say: 'boxes', answers: ['boxes'], explain: 'boxes.' }
  ],
  summary: {
    rules: ['Tras sonido sordo → /s/.', 'Tras sonido sonoro o vocal → /z/.', 'Tras s, z, sh, ch, j → /ɪz/ (sílaba extra).'],
    avoid: ['Añadir "e" donde no hay sílaba extra.', 'Decir todas las -s como /s/.'],
    remember: 'Mano en la garganta: si vibra, /z/.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Regla fonológica estándar de las tres realizaciones del morfema -s. La pronunciación /ˈhaʊzɪz/ de houses es la forma de referencia habitual; transcripciones pendientes de contraste palabra por palabra.'
};
