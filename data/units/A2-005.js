export default {
  id: 'A2-005',
  objective: 'Usar en afirmativa el pasado de los 12 verbos irregulares más frecuentes: go, have, do, make, get, see, come, take, say, eat, drink y buy.',
  learn: ['Qué es un verbo irregular.', '12 pasados irregulares esenciales.', 'did como pasado de do.', 'got (EE. UU. y RU) y el participio gotten (EE. UU.).'],
  realLife: 'Estos verbos aparecen en casi cualquier relato: "I went to the market, bought fruit and ate lunch with my sister."',
  prereq: ['A2-004 -ed Spelling Rules'],
  sections: [
    { type: 'text', title: '1. Verbos irregulares', html: `<p>Los verbos irregulares <b>no usan -ed</b>: su pasado hay que memorizarlo. Son pocos comparados con los regulares, pero son los <b>más usados</b>. Como los regulares, tienen la misma forma para todas las personas: <i>I went, she went, they went</i>.</p>` },
    { type: 'grammar', title: '2. Los 12 primeros', html: `
<table><tr><th>Verbo</th><th>Pasado</th><th>Español</th></tr>
<tr><td>go</td><td><b>went</b></td><td>ir → fui</td></tr>
<tr><td>have</td><td><b>had</b></td><td>tener → tuve</td></tr>
<tr><td>do</td><td><b>did</b></td><td>hacer → hice</td></tr>
<tr><td>make</td><td><b>made</b></td><td>hacer, fabricar → hice</td></tr>
<tr><td>get</td><td><b>got</b></td><td>conseguir, recibir, llegar → conseguí</td></tr>
<tr><td>see</td><td><b>saw</b></td><td>ver → vi</td></tr>
<tr><td>come</td><td><b>came</b></td><td>venir → vine</td></tr>
<tr><td>take</td><td><b>took</b></td><td>tomar, llevar → tomé</td></tr>
<tr><td>say</td><td><b>said</b></td><td>decir → dije</td></tr>
<tr><td>eat</td><td><b>ate</b></td><td>comer → comí</td></tr>
<tr><td>drink</td><td><b>drank</b></td><td>beber → bebí</td></tr>
<tr><td>buy</td><td><b>bought</b></td><td>comprar → compré</td></tr></table>` },
    { type: 'vocab', title: '3. Pronunciación de los pasados', items: [
      { en: 'went', es: 'fui / fue…', sounds: 'uent', ipa: 'wɛnt', ex: 'I went to the gym.', exEs: 'Fui al gimnasio.', notes: 'Pasado de go.' },
      { en: 'had', es: 'tuve / tuvo…', sounds: 'jæd', ipa: 'hæd', ex: 'We had a party.', exEs: 'Tuvimos una fiesta.', notes: '' },
      { en: 'did', es: 'hice / hizo…', sounds: 'did', ipa: 'dɪd', ex: 'I did my homework.', exEs: 'Hice mi tarea.', notes: '' },
      { en: 'made', es: 'hice (preparé, fabriqué)', sounds: 'meid', ipa: 'meɪd', ex: 'She made a cake.', exEs: 'Ella hizo un pastel.', notes: '' },
      { en: 'got', es: 'conseguí, recibí, llegué', sounds: 'gat', ipa: 'ɡɑt', ex: 'I got a message.', exEs: 'Recibí un mensaje.', notes: 'got home = llegué a casa.' },
      { en: 'saw', es: 'vi / vio…', sounds: 'so', ipa: 'sɔ', ex: 'We saw a movie.', exEs: 'Vimos una película.', notes: 'La w no suena.' },
      { en: 'came', es: 'vine / vino…', sounds: 'keim', ipa: 'keɪm', ex: 'He came to my house.', exEs: 'Vino a mi casa.', notes: '' },
      { en: 'took', es: 'tomé, llevé…', sounds: 'tuk', ipa: 'tʊk', ex: 'I took a taxi.', exEs: 'Tomé un taxi.', notes: '' },
      { en: 'said', es: 'dije / dijo…', sounds: 'sed', ipa: 'sɛd', ex: 'She said hello.', exEs: 'Dijo hola.', notes: '¡Suena "sed", no "seid"!' },
      { en: 'ate', es: 'comí / comió…', sounds: 'eit', ipa: 'eɪt', ex: 'We ate ceviche.', exEs: 'Comimos ceviche.', notes: 'En el RU también /ɛt/.' },
      { en: 'drank', es: 'bebí / bebió…', sounds: 'drænk', ipa: 'dræŋk', ex: 'I drank a lot of water.', exEs: 'Bebí mucha agua.', notes: '' },
      { en: 'bought', es: 'compré / compró…', sounds: 'bot', ipa: 'bɔt', ex: 'I bought new shoes.', exEs: 'Compré zapatos nuevos.', notes: 'ough = /ɔ/; gh no suena.' }
    ] },
    { type: 'secrets', items: [
      { t: 'make vs do en pasado', d: 'made = crear o preparar algo (made dinner, made a mistake). did = actividades y tareas (did homework, did the dishes).' },
      { t: 'got y gotten', d: 'El pasado simple es got en ambas variedades. Como participio, el inglés americano prefiere gotten y el británico got (lo verás en el Present Perfect).' },
      { t: 'Aprende en frases', d: 'Memoriza "I went to…", "I had…", "I bought…" como bloques; es más fácil que listas sueltas.' }
    ] }
  ],
  practice: [
    { type: 'match', pairs: [['go', 'went'], ['eat', 'ate'], ['see', 'saw'], ['buy', 'bought']], explain: 'Irregulares.' },
    { type: 'match', pairs: [['take', 'took'], ['come', 'came'], ['say', 'said'], ['drink', 'drank']], explain: 'Irregulares.' },
    { type: 'fill', q: 'I ___ (go) to the beach on Sunday.', answers: ['went'], explain: 'went.' },
    { type: 'fill', q: 'We ___ (have) a great time.', answers: ['had'], explain: 'had.' },
    { type: 'fill', q: 'She ___ (make) breakfast.', answers: ['made'], explain: 'made.' },
    { type: 'listen', say: 'said', options: ['said', 'sad', 'side'], answer: 0, explain: '/sɛd/.' },
    { type: 'translate', dir: 'es-en', q: 'Compré pan.', answers: ['I bought bread', 'I bought some bread'], explain: 'bought.' }
  ],
  test: [
    { type: 'mc', q: 'Pasado de "go":', options: ['goed', 'went', 'gone'], answer: 1, explain: 'went.' },
    { type: 'mc', q: 'Pasado de "eat":', options: ['ate', 'eated', 'eaten'], answer: 0, explain: 'ate.' },
    { type: 'mc', q: 'Pasado de "see":', options: ['seed', 'saw', 'seen'], answer: 1, explain: 'saw.' },
    { type: 'mc', q: 'I ___ my homework last night.', options: ['made', 'did'], answer: 1, explain: 'do homework.' },
    { type: 'mc', q: 'She ___ a mistake.', options: ['made', 'did'], answer: 0, explain: 'make a mistake.' },
    { type: 'fill', q: 'They ___ (take) the bus to work.', answers: ['took'], explain: 'took.' },
    { type: 'fill', q: 'He ___ (come) home late.', answers: ['came'], explain: 'came.' },
    { type: 'fill', q: 'I ___ (get) a new phone for my birthday.', answers: ['got'], explain: 'got.' },
    { type: 'fix', q: 'Corrige: "We drinked coffee."', answers: ['We drank coffee'], explain: 'drank.' },
    { type: 'listen', say: 'bought', options: ['bought', 'boat', 'but'], answer: 0, explain: '/bɔt/.' }
  ],
  summary: { rules: ['Irregulares: memoriza el pasado.', 'Misma forma para todas las personas.', 'did = pasado de do.'], avoid: ['goed, eated, buyed.'], remember: 'said suena /sɛd/; bought, /bɔt/.' },
  sources: [
    { name: 'British Council LearnEnglish — Irregular verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/irregular-verbs' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Formas de pasado contrastadas con la lista del British Council, incluida la nota got (más común en RU) / gotten (más común en EE. UU.) para el participio. La pronunciación británica /ɛt/ de "ate" no se contrastó en esta sesión. IPA según la clave de Oxford; pendiente de contraste entrada por entrada.'
};
