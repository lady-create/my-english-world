// Nombres de las letras en inglés americano. Notación: clave americana de Oxford
// con /j/ y /θ/ en IPA estándar. "H" contrastada con Oxford (NAmE /eɪtʃ/).
const L = (en, ipa, sounds, ex, exEs, notes = '', verified) => ({ en, ipa, sounds, ex, exEs, notes, es: `letra ${en}`, verified, letter: true });

export default {
  id: 'A0-002',
  objective: 'Decir y reconocer los nombres de las letras A–M en inglés, y entender que el nombre de una letra no es su único sonido.',
  learn: ['Los nombres de las letras A a M.', 'Los grupos de letras que riman entre sí.', 'Las confusiones típicas de hispanohablantes: A/E/I y G/J.'],
  realLife: 'Deletrear es imprescindible para dar tu nombre, tu correo o un código por teléfono, en un hotel o en una oficina.',
  prereq: ['A0-001 Welcome to English'],
  sections: [
    { type: 'text', title: '1. El nombre de la letra no es su sonido', html: `
<p>Cada letra tiene un <b>nombre</b> (lo que dices al deletrear) y uno o varios <b>sonidos</b> (cómo suena dentro de las palabras). Ejemplo: la letra <b>A</b> se llama /eɪ/ ("éi"), pero en <i>cat</i> suena /æ/ y en <i>father</i> suena /ɑ/.</p>
<p>En esta unidad aprendes los <b>nombres</b>. Los sonidos los trabajarás en las unidades A0-004 a A0-008.</p>
<p>El alfabeto inglés tiene las mismas 26 letras que el español sin la Ñ. Los dígrafos "ch" y "ll" no se consideran letras aparte.</p>` },
    { type: 'vocab', title: '2. Las letras A–M', items: [
      L('A', 'eɪ', 'éi', 'A is for apple.', 'La A es de apple (manzana).', 'Error típico: decir "a" como en español. Suena como "ei" de "rey".'),
      L('B', 'bi', 'bi', 'B is for book.', 'La B es de book (libro).'),
      L('C', 'si', 'si', 'C is for cat.', 'La C es de cat (gato).', 'Se llama "si", aunque en cat suena /k/.'),
      L('D', 'di', 'di', 'D is for dog.', 'La D es de dog (perro).'),
      L('E', 'i', 'i', 'E is for egg.', 'La E es de egg (huevo).', '¡Ojo! La letra E se llama "i". Es la confusión número uno.'),
      L('F', 'ɛf', 'ef', 'F is for fish.', 'La F es de fish (pez).'),
      L('G', 'dʒi', 'dyi (sonora, como "yi" fuerte)', 'G is for girl.', 'La G es de girl (chica).', 'Se llama /dʒi/. No confundir con J /dʒeɪ/.'),
      L('H', 'eɪtʃ', 'éich', 'H is for house.', 'La H es de house (casa).', 'Algunas variedades (por ejemplo en Irlanda y parte del Reino Unido y Australia) dicen /heɪtʃ/; la forma americana estándar es /eɪtʃ/.', 'Oxford Learner\'s Dictionaries (NAmE)'),
      L('I', 'aɪ', 'ái', 'I is for ice.', 'La I es de ice (hielo).', '¡Ojo! La letra I se llama "ái", como el pronombre I (yo).'),
      L('J', 'dʒeɪ', 'dyéi', 'J is for juice.', 'La J es de juice (jugo).', 'Rima con A, H, K: todas terminan en /eɪ/.'),
      L('K', 'keɪ', 'kéi', 'K is for key.', 'La K es de key (llave).'),
      L('L', 'ɛl', 'el', 'L is for lemon.', 'La L es de lemon (limón).'),
      L('M', 'ɛm', 'em', 'M is for milk.', 'La M es de milk (leche).')
    ] },
    { type: 'pron', title: '3. Grupos que riman: la forma más fácil de memorizar', html: `
<p>Agrupar las letras por su vocal hace que las recuerdes mucho mejor:</p>
<table class="t"><tr><th>Sonido</th><th>Letras (A–M)</th></tr>
<tr><td>/eɪ/ "éi"</td><td>A, H, J, K</td></tr>
<tr><td>/i/ "i"</td><td>B, C, D, E, G</td></tr>
<tr><td>/ɛ/ "e"</td><td>F, L, M</td></tr>
<tr><td>/aɪ/ "ái"</td><td>I</td></tr></table>
<p>Escucha cada grupo seguido varias veces y repítelo en voz alta.</p>`,
      items: [{ en: 'A, H, J, K', ipa: 'eɪ' }, { en: 'B, C, D, E, G', ipa: 'i' }, { en: 'F, L, M', ipa: 'ɛ' }, { en: 'I', ipa: 'aɪ' }] },
    { type: 'secrets', items: [
      { t: 'El triángulo peligroso: A, E, I', d: 'Para un hispanohablante, A-E-I en inglés suena "éi-i-ái". Repite tres veces: "éi, i, ái". Si lo dominas, ya evitas el error de deletreo más frecuente.' },
      { t: 'G y J están "cruzadas"', d: 'G = "dyi" y J = "dyéi". Truco: J rima con A, H, K ("éi"); G rima con B, C, D, E ("i").' },
      { t: 'Truco con canciones', d: 'La canción del alfabeto que cantan los niños angloparlantes sigue exactamente este orden. Escucharla unas cuantas veces ayuda a fijar los nombres, aunque sea infantil.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: en recepción', lines: [
      { who: 'Receptionist', en: 'Can you spell your last name, please?', es: '¿Puede deletrear su apellido, por favor?' },
      { who: 'You', en: 'Yes. D-I-A-Z.', es: 'Sí. D-I-A-Z.' },
      { who: 'Receptionist', en: 'Thank you.', es: 'Gracias.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'E', options: ['A', 'E', 'I'], answer: 1, explain: 'La letra E se llama /i/.' },
    { type: 'listen', say: 'I', options: ['E', 'I', 'A'], answer: 1, explain: 'La letra I se llama /aɪ/.' },
    { type: 'listen', say: 'A', options: ['E', 'I', 'A'], answer: 2, explain: 'La letra A se llama /eɪ/.' },
    { type: 'mc', q: '¿Qué letra se llama /dʒi/?', options: ['J', 'G', 'Y'], answer: 1, explain: 'G = /dʒi/. J = /dʒeɪ/.' },
    { type: 'mc', q: '¿Qué letra NO rima con las demás?', options: ['A', 'H', 'K', 'E'], answer: 3, explain: 'A, H, K terminan en /eɪ/. E es /i/.' },
    { type: 'match', pairs: [['A', 'éi'], ['E', 'i'], ['I', 'ái'], ['G', 'dyi'], ['J', 'dyéi']], explain: 'Repasa los grupos: /eɪ/, /i/, /aɪ/.' },
    { type: 'listen-type', say: 'H', answers: ['H'], explain: 'H se llama /eɪtʃ/.' },
    { type: 'speak', say: 'A, E, I', es: 'Las letras A, E, I' }
  ],
  test: [
    { type: 'listen', say: 'G', options: ['G', 'J', 'E'], answer: 0, explain: 'G = /dʒi/.' },
    { type: 'listen', say: 'J', options: ['G', 'J', 'H'], answer: 1, explain: 'J = /dʒeɪ/.' },
    { type: 'listen', say: 'E', options: ['I', 'A', 'E'], answer: 2, explain: 'E = /i/.' },
    { type: 'mc', q: 'La letra A en inglés se llama...', options: ['/a/', '/eɪ/', '/i/'], answer: 1, explain: '/eɪ/, como "ei" de "rey".' },
    { type: 'mc', q: '¿Cuál de estos grupos comparte el sonido /ɛ/ ("e")?', options: ['F, L, M', 'B, C, D', 'A, H, K'], answer: 0, explain: 'F /ɛf/, L /ɛl/, M /ɛm/.' },
    { type: 'mc', q: 'En "cat", la C suena...', options: ['/si/ como su nombre', '/k/', '/s/'], answer: 1, explain: 'El nombre de la letra (/si/) no es su sonido en cat (/k/).' },
    { type: 'listen-type', say: 'K', answers: ['K'], explain: 'K = /keɪ/.' },
    { type: 'listen-type', say: 'I', answers: ['I'], explain: 'I = /aɪ/.' },
    { type: 'mc', q: '¿Cómo se llama la letra H en inglés americano estándar?', options: ['/eɪtʃ/', '/aʃe/', '/dʒeɪ/'], answer: 0, explain: '/eɪtʃ/. Algunas variedades dicen /heɪtʃ/.' },
    { type: 'mc', q: 'Deletreando "BED" dirías...', options: ['bi - i - di', 'be - e - de', 'bi - éi - di'], answer: 0, explain: 'B /bi/, E /i/, D /di/.' }
  ],
  summary: {
    rules: ['A /eɪ/, E /i/, I /aɪ/: el triángulo que más confunde.', 'G /dʒi/ y J /dʒeɪ/ están "cruzadas" respecto a lo que esperamos.', 'El nombre de la letra no es su único sonido.'],
    avoid: ['Decir A, E, I como en español al deletrear.', 'Confundir G y J.'],
    remember: 'Agrupa por rima: A-H-J-K / B-C-D-E-G / F-L-M / I.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — "H" (NAmE /eɪtʃ/)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/h' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'H contrastada con Oxford. El resto de nombres de letras siguen la convención americana estándar; pendientes de contraste entrada por entrada.'
};
