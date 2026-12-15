export default {
  id: 'A2-036',
  objective: 'Memorizar los participios irregulares más frecuentes agrupados por patrón (A-B-B, A-B-C, A-B-A, A-A-A) para usarlos con seguridad en el Present Perfect.',
  learn: ['Patrón A-B-B: buy–bought–bought.', 'Patrón A-B-C: see–saw–seen.', 'Patrón A-B-A: come–came–come.', 'Patrón A-A-A: put–put–put.', 'get–got–gotten (EE. UU.).'],
  realLife: 'Sin participios no hay Present Perfect. Con estos 30 verbos cubres la gran mayoría de experiencias y noticias cotidianas.',
  prereq: ['A2-035 Present Perfect or Past Simple?'],
  sections: [
    { type: 'grammar', title: '1. Por patrones', html: `
<table><tr><th>Patrón</th><th>Verbos (base – pasado – participio)</th></tr>
<tr><td><b>A-B-B</b> (pasado = participio)</td><td>buy–bought–bought, bring–brought–brought, think–thought–thought, teach–taught–taught, find–found–found, have–had–had, make–made–made, meet–met–met, leave–left–left, lose–lost–lost, say–said–said, sleep–slept–slept, tell–told–told, hear–heard–heard</td></tr>
<tr><td><b>A-B-C</b> (tres formas distintas)</td><td>be–was/were–been, go–went–gone, do–did–done, see–saw–seen, eat–ate–eaten, take–took–taken, give–gave–given, write–wrote–written, speak–spoke–spoken, drive–drove–driven, break–broke–broken, know–knew–known, fly–flew–flown, drink–drank–drunk, swim–swam–swum, begin–began–begun</td></tr>
<tr><td><b>A-B-A</b></td><td>come–came–come, run–ran–run, become–became–become</td></tr>
<tr><td><b>A-A-A</b></td><td>put–put–put, cut–cut–cut, cost–cost–cost, let–let–let</td></tr></table>
<p>🇺🇸 <b>get–got–gotten</b> / 🇬🇧 get–got–got: <i>I've gotten better</i> (EE. UU.).</p>` },
    { type: 'vocab', title: '2. Participios que suenan distinto', items: [
      { en: 'done', es: 'hecho', sounds: 'dan', ipa: 'dʌn', ex: "I've done my homework.", exEs: 'He hecho mi tarea.', notes: 'Suena "dan", no "don".' },
      { en: 'seen', es: 'visto', sounds: 'siin', ipa: 'sin', ex: "Have you seen my keys?", exEs: '¿Has visto mis llaves?', notes: '' },
      { en: 'eaten', es: 'comido', sounds: 'ÍI-ten', ipa: 'ˈitn', ex: "I haven't eaten.", exEs: 'No he comido.', notes: '' },
      { en: 'written', es: 'escrito', sounds: 'RÍ-ten', ipa: 'ˈrɪtn', ex: "She's written a book.", exEs: 'Ha escrito un libro.', notes: 'w muda; i corta.' },
      { en: 'taken', es: 'tomado, llevado', sounds: 'TÉI-ken', ipa: 'ˈteɪkən', ex: "I've taken the pills.", exEs: 'He tomado las pastillas.', notes: '' },
      { en: 'known', es: 'conocido, sabido', sounds: 'noun', ipa: 'noʊn', ex: "I've known her for years.", exEs: 'La conozco desde hace años.', notes: 'k muda.' },
      { en: 'drunk', es: 'bebido; borracho', sounds: 'drank', ipa: 'drʌŋk', ex: "I've drunk two liters of water.", exEs: 'He bebido dos litros de agua.', notes: 'También significa "borracho".' },
      { en: 'heard', es: 'oído', sounds: 'jerd', ipa: 'hərd', ex: 'Have you heard the news?', exEs: '¿Has oído la noticia?', notes: 'Rima con bird.' },
      { en: 'gotten', es: 'conseguido, vuelto (EE. UU.)', sounds: 'GÁ-ten', ipa: 'ˈɡɑtn', ex: "It's gotten cold.", exEs: 'Se ha puesto frío.', notes: 'RU: got.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Estudia los grupos, no la lista', d: 'Aprende 4–5 verbos de un patrón por día y repásalos con la sección Repaso. Agruparlos por sonido (bought/brought/thought) ayuda mucho.' },
      { t: 'Si dudas, -en', d: 'Muchos participios A-B-C terminan en -en o -n: taken, eaten, given, written, spoken, broken, known, flown. Es una pista, no una regla.' }
    ] }
  ],
  practice: [
    { type: 'match', pairs: [['go', 'gone'], ['do', 'done'], ['see', 'seen'], ['write', 'written']], explain: 'A-B-C.' },
    { type: 'match', pairs: [['buy', 'bought'], ['meet', 'met'], ['hear', 'heard'], ['tell', 'told']], explain: 'A-B-B.' },
    { type: 'fill', q: 'speak → spoke → ___', answers: ['spoken'], explain: 'spoken.' },
    { type: 'fill', q: 'come → came → ___', answers: ['come'], explain: 'A-B-A.' },
    { type: 'fill', q: 'put → put → ___', answers: ['put'], explain: 'A-A-A.' },
    { type: 'listen', say: 'done', options: ['done', 'don', 'down'], answer: 0, explain: '/dʌn/.' },
    { type: 'mc', q: 'EE. UU.: "It\'s ___ cold."', options: ['gotten', 'getten'], answer: 0, explain: 'gotten.' }
  ],
  test: [
    { type: 'mc', q: 'Participio de "take":', options: ['took', 'taken', 'taked'], answer: 1, explain: 'taken.' },
    { type: 'mc', q: 'Participio de "drink":', options: ['drank', 'drunk', 'drinked'], answer: 1, explain: 'drunk.' },
    { type: 'mc', q: 'Participio de "run":', options: ['ran', 'run', 'runned'], answer: 1, explain: 'A-B-A.' },
    { type: 'mc', q: 'Participio de "think":', options: ['thought', 'thinked', 'thunk'], answer: 0, explain: 'A-B-B.' },
    { type: 'mc', q: 'Participio de "fly":', options: ['flew', 'flown', 'flied'], answer: 1, explain: 'flown.' },
    { type: 'fill', q: 'Have you ___ (hear) the news?', answers: ['heard'], explain: 'heard.' },
    { type: 'fill', q: "She's ___ (give) me a present.", answers: ['given'], explain: 'given.' },
    { type: 'fill', q: "I've ___ (know) him since school.", answers: ['known'], explain: 'known.' },
    { type: 'fix', q: 'Corrige: "I have wrote an email."', answers: ['I have written an email', "I've written an email"], explain: 'written.' },
    { type: 'fix', q: 'Corrige: "Have you began the course?"', answers: ['Have you begun the course?', 'Have you begun the course'], explain: 'begun.' }
  ],
  summary: { rules: ['A-B-B, A-B-C, A-B-A, A-A-A.', '🇺🇸 get–got–gotten.'], avoid: ['have + pasado (have wrote, have began).'], remember: 'done suena /dʌn/.' },
  sources: [
    { name: 'British Council LearnEnglish — Irregular verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/irregular-verbs' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Formas contrastadas con la lista del British Council, incluida la nota got/gotten. fly, drink, swim y become no figuran en esa lista; son formas estándar no contrastadas en esta sesión. IPA según la clave de Oxford.'
};
