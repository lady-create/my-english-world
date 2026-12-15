export default {
  id: 'A0-095',
  objective: 'Reconocer los primeros falsos amigos entre inglés y español y traducir frases cortas de A0 por significado, no palabra por palabra.',
  learn: ['Qué es un cognado y qué es un falso amigo.', '10 falsos amigos frecuentes.', 'Traducir estructuras, no palabras: tener años, tener hambre, hace frío.', 'Revisar el orden de las palabras al traducir.'],
  realLife: 'Evita malentendidos reales: decir "I\'m embarrassed" cuando quieres decir que estás embarazada, o buscar una "library" para comprar un libro.',
  prereq: ['A0-094 Speaking: A First Conversation'],
  sections: [
    { type: 'text', title: '1. Cognados y falsos amigos', html: `
<p><b>Cognados</b>: palabras parecidas que significan lo mismo: <i>hospital, family, important, music, restaurant</i>. ¡Son tus aliados!</p>
<p><b>Falsos amigos</b>: se parecen, pero significan otra cosa. Hay que aprenderlos uno por uno.</p>` },
    { type: 'vocab', title: '2. Diez falsos amigos frecuentes', items: [
      { en: 'library', es: 'biblioteca (librería = bookstore)', sounds: 'LÁI-bre-ri', ipa: 'ˈlaɪˌbrɛri', ex: 'I study at the library.', exEs: 'Estudio en la biblioteca.', notes: 'Librería = bookstore.' },
      { en: 'embarrassed', es: 'avergonzado/a (embarazada = pregnant)', sounds: 'im-BÉ-rest', ipa: 'ɪmˈbɛrəst', ex: "I'm embarrassed.", exEs: 'Tengo vergüenza.', notes: 'Embarazada = pregnant.' },
      { en: 'actually', es: 'en realidad (actualmente = currently)', sounds: 'ÆK-chu-a-li', ipa: 'ˈæktʃuəli', ex: "Actually, I'm from Chile.", exEs: 'En realidad, soy de Chile.', notes: 'Actualmente = currently / now.' },
      { en: 'parents', es: 'padres (papá y mamá) (parientes = relatives)', sounds: 'PÉ-rents', ipa: 'ˈpɛrənts', ex: 'My parents live in Lima.', exEs: 'Mis padres viven en Lima.', notes: 'Parientes = relatives.' },
      { en: 'relatives', es: 'parientes, familiares', sounds: 'RÉ-la-tivs', ipa: 'ˈrɛlətɪvz', ex: 'I have relatives in Spain.', exEs: 'Tengo parientes en España.', notes: '' },
      { en: 'large', es: 'grande (largo = long)', sounds: 'larch', ipa: 'lɑrdʒ', ex: 'a large coffee', exEs: 'un café grande', notes: 'Largo = long.' },
      { en: 'carpet', es: 'alfombra (carpeta = folder)', sounds: 'KÁR-pet', ipa: 'ˈkɑrpət', ex: 'a red carpet', exEs: 'una alfombra roja', notes: 'Carpeta = folder.' },
      { en: 'exit', es: 'salida (éxito = success)', sounds: 'ÉG-sit / ÉK-sit', ipa: 'ˈɛɡzɪt', ex: 'Where is the exit?', exEs: '¿Dónde está la salida?', notes: 'Éxito = success. También se oye /ˈɛksɪt/.' },
      { en: 'soup', es: 'sopa (jabón = soap)', sounds: 'suup', ipa: 'sup', ex: 'chicken soup', exEs: 'sopa de pollo', notes: 'soap /soʊp/ = jabón.' },
      { en: 'fabric', es: 'tela (fábrica = factory)', sounds: 'FÆ-bric', ipa: 'ˈfæbrɪk', ex: 'This fabric is soft.', exEs: 'Esta tela es suave.', notes: 'Fábrica = factory.' }
    ] },
    { type: 'grammar', title: '3. Traduce estructuras, no palabras', html: `
<table><tr><th>Español</th><th>✗ Palabra por palabra</th><th>✓ Inglés</th></tr>
<tr><td>Tengo 20 años.</td><td>I have 20 years.</td><td>I'm 20.</td></tr>
<tr><td>Tengo hambre.</td><td>I have hunger.</td><td>I'm hungry.</td></tr>
<tr><td>Hace frío.</td><td>Makes cold.</td><td>It's cold.</td></tr>
<tr><td>Es médica.</td><td>She is doctor.</td><td>She's a doctor.</td></tr>
<tr><td>Me gusta el café.</td><td>Me likes the coffee.</td><td>I like coffee.</td></tr>
<tr><td>un coche rojo</td><td>a car red</td><td>a red car</td></tr></table>` },
    { type: 'secrets', items: [
      { t: 'Truco "carpeta–alfombra"', d: 'Agrupa los falsos amigos en parejas con su traducción real (library/bookstore, embarrassed/pregnant). Recordarás los dos a la vez.' },
      { t: 'Cognado no siempre suena igual', d: 'hospital, chocolate o animal se escriben casi igual, pero el acento y las vocales cambian: escucha siempre el audio.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"library" significa…', options: ['librería', 'biblioteca', 'libreta'], answer: 1, explain: 'Librería = bookstore.' },
    { type: 'mc', q: '"Estoy embarazada" en inglés es…', options: ["I'm embarrassed.", "I'm pregnant."], answer: 1, explain: 'embarrassed = avergonzada.' },
    { type: 'mc', q: '"Actually" significa…', options: ['actualmente', 'en realidad'], answer: 1, explain: 'Actualmente = currently.' },
    { type: 'match', pairs: [['parents', 'padres'], ['relatives', 'parientes'], ['carpet', 'alfombra'], ['exit', 'salida']], explain: 'Falsos amigos.' },
    { type: 'fill', q: 'a ___ pizza (grande)', answers: ['large', 'big'], explain: 'large / big = grande.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo hambre.', answers: ["I'm hungry", 'I am hungry'], explain: 'to be + hungry.' },
    { type: 'translate', dir: 'en-es', q: 'My parents are at the library.', answers: ['Mis padres están en la biblioteca', 'Mis papás están en la biblioteca'], explain: 'parents = padres; library = biblioteca.' }
  ],
  test: [
    { type: 'mc', q: '"carpet" significa…', options: ['carpeta', 'alfombra', 'carpa'], answer: 1, explain: 'Carpeta = folder.' },
    { type: 'mc', q: '"exit" significa…', options: ['éxito', 'salida', 'examen'], answer: 1, explain: 'Éxito = success.' },
    { type: 'mc', q: '"soup" significa…', options: ['jabón', 'sopa'], answer: 1, explain: 'Jabón = soap.' },
    { type: 'mc', q: '"fabric" significa…', options: ['fábrica', 'tela'], answer: 1, explain: 'Fábrica = factory.' },
    { type: 'mc', q: '"Tengo parientes en México" →', options: ['I have parents in Mexico.', 'I have relatives in Mexico.'], answer: 1, explain: 'parents = padres.' },
    { type: 'mc', q: '"a large table" →', options: ['una mesa larga', 'una mesa grande'], answer: 1, explain: 'large = grande; largo = long.' },
    { type: 'fix', q: 'Corrige: "I have 25 years."', answers: ["I'm 25", 'I am 25', "I'm 25 years old", 'I am 25 years old'], explain: 'Edad con to be.' },
    { type: 'fix', q: 'Corrige: "She is doctor."', answers: ['She is a doctor', "She's a doctor"], explain: 'a + profesión.' },
    { type: 'translate', dir: 'es-en', q: 'Hace frío.', answers: ["It's cold", 'It is cold'], explain: 'It + to be + cold.' },
    { type: 'translate', dir: 'es-en', q: 'una casa grande', answers: ['a big house', 'a large house'], explain: 'Adjetivo antes del sustantivo.' }
  ],
  summary: { rules: ['Los cognados ayudan; los falsos amigos engañan.', 'Traduce la estructura: I\'m 20, I\'m hungry, It\'s cold.', 'Adjetivo antes del sustantivo.'], avoid: ['library = librería', 'embarrassed = embarazada', 'actually = actualmente'], remember: 'Aprende cada falso amigo junto a su traducción real.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Significados de los falsos amigos de uso general y documentados en diccionarios bilingües; no se consultó una entrada concreta en esta sesión. IPA según la clave de Oxford (NAmE); variantes como /ˈɛksɪt/ y /ˈækʃəli/ existen en el habla real. Pendiente de contraste entrada por entrada.'
};
