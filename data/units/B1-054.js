export default {
  id: 'B1-054',
  objective: 'Usar oraciones de relativo explicativas (non-defining): información extra entre comas, con who, which, whose, where y when (nunca that).',
  learn: [
    'Non-defining = información adicional: My mother, who is a nurse, works at night.',
    'Si la quitas, la frase sigue teniendo sentido completo: My mother works at night.',
    'Siempre entre comas (o coma y punto final). Nunca se usa that.',
    'which puede referirse a toda la frase anterior: He passed the exam, which surprised everyone.'
  ],
  realLife: 'Para añadir detalles interesantes en relatos, biografías y descripciones ("Lima, which is the capital of Peru, has ten million people") y comentar algo ("…, which was great").',
  prereq: ['B1-053 Defining Relative Clauses'],
  sections: [
    { type: 'grammar', title: '1. Información extra', html: `
<table class="t"><tr><th>Con información extra</th><th>Sin ella (sigue completa)</th></tr>
<tr><td><i>My mother<b>, who is a nurse,</b> works at night.</i></td><td><i>My mother works at night.</i></td></tr>
<tr><td><i>Arequipa<b>, which is called the White City,</b> is in the south.</i></td><td><i>Arequipa is in the south.</i></td></tr>
<tr><td><i>My boss<b>, whose wife is Italian,</b> loves pasta.</i></td><td><i>My boss loves pasta.</i></td></tr>
<tr><td><i>We went to Paracas<b>, where we saw sea lions.</b></i></td><td><i>We went to Paracas.</i></td></tr></table>
<p>Se usa con nombres propios, personas únicas (<i>my mother</i>) y cosas ya identificadas.</p>` },
    { type: 'grammar', title: '2. Reglas clave', html: `
<div class="card inner"><p>⚠️ <b>Nunca that</b>: ✗ <i>My mother, that is a nurse,…</i> → ✓ <i>My mother, <b>who</b> is a nurse,…</i></p>
<p>⚠️ <b>No se puede omitir el relativo</b>: ✗ <i>My car, I bought last year, is red.</i></p></div>
<div class="card inner"><p><b>which = toda la idea anterior</b> (comentario):</p>
<p><i>He passed the exam<b>, which</b> surprised everyone.</i> (= el hecho de que aprobara)</p>
<p><i>It rained all weekend<b>, which</b> was a shame.</i></p></div>
<p>Son más comunes en la escritura; al hablar se marcan con pausas.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'nurse', es: 'enfermera', sounds: 'NÉRS', ipa: 'ˈnərs', ex: 'My mother, who is a nurse, works at night.', exEs: 'Mi madre, que es enfermera, trabaja de noche.', notes: '' },
      { en: 'capital', es: 'capital', sounds: 'KÆ-pi-tol', ipa: 'ˈkæpət̬l', ex: 'Lima, which is the capital, is on the coast.', exEs: 'Lima, que es la capital, está en la costa.', notes: '' },
      { en: 'sea lion', es: 'lobo marino', sounds: 'SÍI lai-on', ipa: 'ˈsi ˌlaɪən', ex: 'We saw sea lions in Paracas.', exEs: 'Vimos lobos marinos en Paracas.', notes: '' },
      { en: 'shame', es: 'lástima', sounds: 'SHÉIM', ipa: 'ˈʃeɪm', ex: 'It rained all weekend, which was a shame.', exEs: 'Llovió todo el fin de semana, lo cual fue una lástima.', notes: '' },
      { en: 'surprise', es: 'sorprender', sounds: 'ser-PRÁIZ', ipa: 'sərˈpraɪz', ex: 'He passed, which surprised everyone.', exEs: 'Aprobó, lo cual sorprendió a todos.', notes: '' },
      { en: 'volcano', es: 'volcán', sounds: 'vol-KÉI-nou', ipa: 'vɑlˈkeɪnoʊ', ex: 'Arequipa is near a volcano.', exEs: 'Arequipa está cerca de un volcán.', notes: '' },
      { en: 'founder', es: 'fundador', sounds: 'FÁUN-der', ipa: 'ˈfaʊndər', ex: 'The founder, who started with nothing, is now rich.', exEs: 'El fundador, que empezó sin nada, ahora es rico.', notes: '' },
      { en: 'retired', es: 'jubilado', sounds: 'ri-TÁI-erd', ipa: 'rɪˈtaɪərd', ex: 'My grandfather, who is retired, loves gardening.', exEs: 'Mi abuelo, que está jubilado, ama la jardinería.', notes: '' },
      { en: 'gardening', es: 'jardinería', sounds: 'GÁR-den-ing', ipa: 'ˈɡɑrdnɪŋ', ex: 'He loves gardening.', exEs: 'Le encanta la jardinería.', notes: '' },
      { en: 'extra information', es: 'información adicional', sounds: 'ÉKS-tra in-for-MÉI-shon', ipa: 'ˈɛkstrə ˌɪnfərˈmeɪʃən', ex: 'Commas show extra information.', exEs: 'Las comas indican información adicional.', notes: '' },
      { en: 'which was great', es: 'lo cual estuvo genial', sounds: 'uich uoz GRÉIT', ipa: 'wɪtʃ wəz ˈɡreɪt', ex: 'They gave us free dessert, which was great.', exEs: 'Nos dieron postre gratis, lo cual estuvo genial.', notes: '' },
      { en: 'known as', es: 'conocido como', sounds: 'NÓUN as', ipa: 'ˈnoʊn əz', ex: 'Arequipa, which is known as the White City…', exEs: 'Arequipa, conocida como la Ciudad Blanca…', notes: '' }
    ] },
    { type: 'pron', title: '4. Pausas = comas', html: `<p>Al hablar, las comas se convierten en <b>pausas</b> y la voz baja un poco dentro de la información extra: <i>My mother | who is a nurse | works at night.</i></p>`,
      items: [{ en: 'My mother, who is a nurse, works at night.', ipa: 'maɪ ˈmʌðər hu ɪz ə ˈnərs ˈwərks ət ˈnaɪt' }, { en: 'It rained all weekend, which was a shame.', ipa: 'ɪt ˈreɪnd ˈɔl ˈwikˌɛnd wɪtʃ wəz ə ˈʃeɪm' }, { en: 'volcano', ipa: 'vɑlˈkeɪnoʊ' }, { en: 'retired', ipa: 'rɪˈtaɪərd' }] },
    { type: 'secrets', items: [
      { t: 'Lo cual = which', d: '"…, lo cual fue genial" se traduce siempre con which: "…, which was great". Es una forma natural de comentar.' },
      { t: 'Una sola madre', d: '"My mother who is a nurse" (sin comas) sugeriría que tienes varias madres. Con personas únicas, usa comas.' },
      { t: 'Escribir biografías', d: 'Las biografías usan mucho estas cláusulas: "She studied in Lima, where she met her husband."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: contar un viaje', lines: [
      { who: 'Friend', en: 'How was your trip to the south?', es: '¿Qué tal tu viaje al sur?' },
      { who: 'You', en: 'Amazing! First we went to Paracas, where we saw sea lions and penguins.', es: '¡Increíble! Primero fuimos a Paracas, donde vimos lobos marinos y pingüinos.' },
      { who: 'Friend', en: 'And then?', es: '¿Y luego?' },
      { who: 'You', en: 'Then Arequipa, which is known as the White City. My cousin, who lives there, showed us around.', es: 'Luego Arequipa, conocida como la Ciudad Blanca. Mi prima, que vive ahí, nos mostró la ciudad.' },
      { who: 'Friend', en: 'Sounds perfect.', es: 'Suena perfecto.' },
      { who: 'You', en: 'It was. Except that my bag got lost on the bus, which was a shame.', es: 'Lo fue. Excepto que mi bolso se perdió en el bus, lo cual fue una lástima.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'My mother, ___ is a nurse, works at night.', options: ['who', 'that', 'which'], answer: 0, explain: 'Explicativa, persona → who.' },
    { type: 'mc', q: 'He passed the exam, ___ surprised everyone.', options: ['which', 'that', 'what'], answer: 0, explain: 'which = toda la idea.' },
    { type: 'mc', q: 'We went to Paracas, ___ we saw sea lions.', options: ['where', 'which', 'that'], answer: 0, explain: 'Lugar.' },
    { type: 'fill', q: 'My boss, ___ wife is Italian, loves pasta.', answers: ['whose'], explain: 'whose.' },
    { type: 'fill', q: 'It rained all weekend, which was a ___ . (lástima)', answers: ['shame'], explain: 'shame.' },
    { type: 'fill', q: 'My grandfather, who is ___ , loves gardening. (jubilado)', answers: ['retired'], explain: 'retired.' },
    { type: 'match', pairs: [['nurse', 'enfermera'], ['sea lion', 'lobo marino'], ['volcano', 'volcán'], ['known as', 'conocido como']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "My sister, that lives in Cusco, is a teacher."', answers: ['My sister, who lives in Cusco, is a teacher.', 'My sister, who lives in Cusco, is a teacher'], explain: 'Nunca that con comas.' },
    { type: 'translate', dir: 'es-en', q: 'Nos dieron postre gratis, lo cual estuvo genial.', answers: ['They gave us free dessert, which was great', 'They gave us a free dessert, which was great'], explain: 'which = lo cual.' },
    { type: 'speak', say: 'My best friend, who lives in Arequipa, is a nurse.', es: 'Añade información extra sobre alguien.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es explicativa?', options: ['Lima, which is the capital, is on the coast.', 'The city that I like most is Lima.'], answer: 0, explain: 'Entre comas.' },
    { type: 'mc', q: '¿Se puede usar that en una explicativa?', options: ['No', 'Sí'], answer: 0, explain: 'Nunca.' },
    { type: 'mc', q: 'Arequipa, ___ is known as the White City, is beautiful.', options: ['which', 'that', 'who'], answer: 0, explain: 'Cosa → which.' },
    { type: 'mc', q: '¿Se puede omitir el relativo en "My car, which I bought last year, is red"?', options: ['No', 'Sí'], answer: 0, explain: 'No en explicativas.' },
    { type: 'listen', say: 'It rained all weekend, which was a shame.', options: ['It rained all weekend, which was a shame.', 'It rained all week, which was a shame.', 'It rained all weekend, which was the same.'], answer: 0, explain: 'weekend / shame.' },
    { type: 'fill', q: 'The founder, ___ started with nothing, is now rich.', answers: ['who'], explain: 'who.' },
    { type: 'fill', q: 'They gave us free dessert, ___ was great.', answers: ['which'], explain: 'which.' },
    { type: 'fix', q: 'Corrige: "My father who is a doctor works in Piura." (solo tienes un padre)', answers: ['My father, who is a doctor, works in Piura.', 'My father, who is a doctor, works in Piura'], explain: 'Comas.' },
    { type: 'translate', dir: 'es-en', q: 'Mi madre, que es enfermera, trabaja de noche.', answers: ['My mother, who is a nurse, works at night', 'My mom, who is a nurse, works at night'], explain: 'Explicativa.' },
    { type: 'order', words: ['who', 'nurse', 'a', 'is', 'my', 'mother'], answer: 'my mother who is a nurse', explain: 'Persona + who.' }
  ],
  summary: {
    rules: ['Explicativa = información extra, entre comas.', 'who, which, whose, where, when (nunca that).', 'which puede referirse a toda la frase.'],
    avoid: ['that con comas.', 'Omitir el relativo.', 'Olvidar la segunda coma.'],
    remember: 'Lo cual = which.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (non-restrictive)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Arequipa ("White City")', url: 'https://en.wikipedia.org/wiki/Arequipa' }
  ],
  verification: 'Oraciones de relativo explicativas (no restrictivas) revisadas con la descripción de las oraciones de relativo. Apodo "Ciudad Blanca" de Arequipa según su artículo de Wikipedia. Viaje del diálogo ficticio. Transcripciones pendientes de contraste entrada por entrada.'
};
