export default {
  id: 'B1-077',
  objective: 'Usar las colocaciones más frecuentes con have y take (have a shower, take a photo, have a look, take a break…) y evitar traducir "tomar" y "hacer" literalmente.',
  learn: [
    'have + comida/bebida: have breakfast, have lunch, have a coffee (no "take a coffee" en EE. UU.).',
    'have + experiencias: have a good time, have a party, have a problem, have a look, have a chat.',
    'take + acciones concretas: take a photo, take a break, take a seat, take an exam, take a taxi.',
    'Algunas valen con ambos: have/take a shower, have/take a break (take es más común en EE. UU.).'
  ],
  realLife: 'Son combinaciones que usas todo el día: invitar a alguien a un café, pedir que se sienten, proponer un descanso o contar unas vacaciones.',
  prereq: ['B1-076 Make or Do?', 'B1-075 Phrasal Verbs with Take'],
  sections: [
    { type: 'grammar', title: '1. have', html: `
<table class="t"><tr><th>Grupo</th><th>Colocaciones</th></tr>
<tr><td>Comidas y bebidas</td><td><i>have breakfast / lunch / dinner, have a coffee, have a snack</i></td></tr>
<tr><td>Experiencias</td><td><i>have a good time, have fun, have a party, have a baby, have an accident</i></td></tr>
<tr><td>Conversación</td><td><i>have a chat, have a conversation, have an argument</i></td></tr>
<tr><td>Acciones breves</td><td><i>have a look, have a try, have a rest</i></td></tr>
<tr><td>Problemas</td><td><i>have a problem, have a headache, have a cold</i></td></tr></table>
<div class="card inner"><p>✗ <i>I took breakfast.</i> ✓ <i>I <b>had</b> breakfast.</i> · Con este uso, have se conjuga como verbo normal y admite -ing: <i>We're <b>having</b> lunch.</i></p></div>` },
    { type: 'grammar', title: '2. take', html: `
<table class="t"><tr><th>Grupo</th><th>Colocaciones</th></tr>
<tr><td>Fotos y notas</td><td><i>take a photo, take notes</i></td></tr>
<tr><td>Transporte</td><td><i>take a taxi / the bus / the train</i></td></tr>
<tr><td>Tiempo y descanso</td><td><i>take a break, take your time, take a day off</i></td></tr>
<tr><td>Estudios y salud</td><td><i>take an exam, take a course, take medicine</i></td></tr>
<tr><td>Otros</td><td><i>take a seat, take a risk, take part in, take place</i></td></tr></table>
<div class="card inner"><p><b>take place</b> = tener lugar: <i>The festival <b>takes place</b> in June.</i> · <b>take part in</b> = participar en: <i>I <b>took part in</b> a race.</i></p>
<p>"Tomar" en español no siempre es <i>take</i>: <i>tomar un café</i> = <b>have</b> a coffee; <i>tomar el sol</i> = <b>sunbathe</b>; <i>tomar una decisión</i> = <b>make</b> a decision.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'have a look', es: 'echar un vistazo', sounds: 'hav a LÚK', ipa: 'ˌhæv ə ˈlʊk', ex: 'Can I have a look?', exEs: '¿Puedo echar un vistazo?', notes: '' },
      { en: 'have a chat', es: 'charlar', sounds: 'hav a CHÁT', ipa: 'ˌhæv ə ˈtʃæt', ex: "Let's have a chat over coffee.", exEs: 'Charlemos con un café.', notes: '' },
      { en: 'have a good time', es: 'pasarlo bien', sounds: 'hav a gud TÁIM', ipa: 'ˌhæv ə ˌgʊd ˈtaɪm', ex: 'We had a great time in Cusco.', exEs: 'Lo pasamos genial en Cusco.', notes: '' },
      { en: 'have an argument', es: 'discutir', sounds: 'hav an ÁR-giu-ment', ipa: 'ˌhæv ən ˈɑrgjəmənt', ex: 'They had an argument about money.', exEs: 'Discutieron por dinero.', notes: 'argument = discusión.' },
      { en: 'have a snack', es: 'picar algo', sounds: 'hav a SNÁK', ipa: 'ˌhæv ə ˈsnæk', ex: "Let's have a snack.", exEs: 'Piquemos algo.', notes: '' },
      { en: 'take a break', es: 'tomar un descanso', sounds: 'teik a BRÉIK', ipa: 'ˌteɪk ə ˈbreɪk', ex: "Let's take a break.", exEs: 'Tomemos un descanso.', notes: '' },
      { en: 'take a seat', es: 'tomar asiento', sounds: 'teik a SÍIT', ipa: 'ˌteɪk ə ˈsit', ex: 'Please take a seat.', exEs: 'Tome asiento, por favor.', notes: 'Formal y amable.' },
      { en: 'take notes', es: 'tomar apuntes', sounds: 'teik NÓUTS', ipa: 'ˌteɪk ˈnoʊts', ex: 'I always take notes in class.', exEs: 'Siempre tomo apuntes en clase.', notes: '' },
      { en: 'take your time', es: 'tómate tu tiempo', sounds: 'teik yor TÁIM', ipa: 'ˌteɪk jər ˈtaɪm', ex: 'No rush. Take your time.', exEs: 'Sin prisa. Tómate tu tiempo.', notes: '' },
      { en: 'take a risk', es: 'arriesgarse', sounds: 'teik a RÍSK', ipa: 'ˌteɪk ə ˈrɪsk', ex: "Sometimes you have to take a risk.", exEs: 'A veces hay que arriesgarse.', notes: '' },
      { en: 'take place', es: 'tener lugar', sounds: 'teik PLÉIS', ipa: 'ˌteɪk ˈpleɪs', ex: 'The festival takes place in June.', exEs: 'El festival tiene lugar en junio.', notes: '' },
      { en: 'take part in', es: 'participar en', sounds: 'teik PÁRT in', ipa: 'ˌteɪk ˈpɑrt ɪn', ex: 'I took part in a 10K race.', exEs: 'Participé en una carrera de 10 km.', notes: '' }
    ] },
    { type: 'pron', title: '4. have débil o fuerte', html: `<p>Cuando <i>have</i> es verbo principal (have lunch), se pronuncia completo /hæv/. Cuando es auxiliar (I've eaten), se reduce: /əv/ o /v/. Compara: <i>I <b>have</b> lunch at one.</i> /hæv/ vs <i>I'<b>ve</b> had lunch.</i> /v/.</p>`,
      items: [{ en: 'I have lunch at one.', ipa: 'aɪ ˈhæv ˈlʌntʃ ət ˈwʌn' }, { en: "I've had lunch.", ipa: 'aɪv ˈhæd ˈlʌntʃ' }, { en: 'Please take a seat.', ipa: 'ˈpliz ˌteɪk ə ˈsit' }, { en: 'argument', ipa: 'ˈɑrgjəmənt' }] },
    { type: 'secrets', items: [
      { t: '"Tomar" no siempre es take', d: 'tomar café/té/agua → have a coffee / drink water. Decir "take a coffee" se entiende, pero suena poco natural en EE. UU.' },
      { t: 'Atención al cliente', d: '"Please take a seat. Would you like to have a coffee while you wait?" — combina las dos colocaciones con mucha cortesía.' },
      { t: 'argument ≠ argumento', d: 'An argument suele ser una discusión (pelea verbal). Para el argumento de una película, di plot.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una reunión', lines: [
      { who: 'Manager', en: "Hi, come in. Please take a seat. Would you like to have a coffee?", es: 'Hola, pasa. Toma asiento, por favor. ¿Quieres un café?' },
      { who: 'You', en: "Yes, please. I've already had breakfast, but I need more coffee!", es: 'Sí, por favor. Ya desayuné, ¡pero necesito más café!' },
      { who: 'Manager', en: "Ha ha. So, did you have a good time at the conference?", es: 'Jaja. Bueno, ¿lo pasaste bien en la conferencia?' },
      { who: 'You', en: "Yes! I took a lot of notes and took part in two workshops.", es: '¡Sí! Tomé muchos apuntes y participé en dos talleres.' },
      { who: 'Manager', en: "Great. Can I have a look at your notes later?", es: 'Genial. ¿Puedo echar un vistazo a tus apuntes luego?' },
      { who: 'You', en: "Of course. Take your time; I'll send them to you.", es: 'Por supuesto. Tómate tu tiempo; te los envío.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Desayunar:', options: ['have breakfast', 'take breakfast'], answer: 0, explain: 'have.' },
    { type: 'mc', q: 'Tomar una foto:', options: ['take a photo', 'have a photo'], answer: 0, explain: 'take.' },
    { type: 'mc', q: '"The festival takes place in June" =', options: ['El festival tiene lugar en junio.', 'El festival toma un lugar en junio.'], answer: 0, explain: 'take place.' },
    { type: 'fill', q: 'Can I have a ___ ? (vistazo)', answers: ['look'], explain: 'have a look.' },
    { type: 'fill', q: "Let's ___ a break. (tomar)", answers: ['take', 'have'], explain: 'take a break.' },
    { type: 'fill', q: 'I took ___ in a 10K race. (participé)', answers: ['part'], explain: 'take part in.' },
    { type: 'match', pairs: [['have a chat', 'charlar'], ['take a risk', 'arriesgarse'], ['take notes', 'tomar apuntes'], ['have a snack', 'picar algo']], explain: 'Colocaciones.' },
    { type: 'fix', q: 'Corrige: "We took a great time at the party."', answers: ['We had a great time at the party.', 'We had a great time at the party'], explain: 'have a good time.' },
    { type: 'translate', dir: 'es-en', q: 'Tome asiento, por favor.', answers: ['Please take a seat', 'Take a seat, please', 'Please have a seat', 'Have a seat, please'], explain: 'take a seat.' },
    { type: 'speak', say: "Please take a seat. Would you like to have a coffee?", es: 'Recibe a un visitante.' },
    { type: 'write', q: 'Cuenta tu último viaje o día especial en 4–5 oraciones con al menos 3 colocaciones con have y 2 con take.', model: "Last month I went to Arequipa with my sister. We had a great time. We took a lot of photos of the volcanoes and had lunch at a traditional restaurant. On the last day we took a tour of the city and had a long chat about our childhood.", checklist: ['Usé 3 colocaciones con have', 'Usé 2 colocaciones con take', 'No usé take con comidas'] }
  ],
  test: [
    { type: 'mc', q: 'Tomar un café (EE. UU., natural):', options: ['have a coffee', 'take a coffee'], answer: 0, explain: 'have.' },
    { type: 'mc', q: '"They had an argument" =', options: ['Discutieron.', 'Tenían un argumento de película.'], answer: 0, explain: 'argument = discusión.' },
    { type: 'mc', q: 'Tomar un taxi:', options: ['take a taxi', 'have a taxi'], answer: 0, explain: 'take.' },
    { type: 'mc', q: 'En "I\'ve had lunch", ve es…', options: ['auxiliar (reducido)', 'verbo principal'], answer: 0, explain: 'Auxiliar.' },
    { type: 'listen', say: "I took a lot of notes and took part in two workshops.", options: ["I took a lot of notes and took part in two workshops.", "I took a lot of photos and took part in two workshops.", "I took a lot of notes and had two workshops."], answer: 0, explain: 'notes / took part.' },
    { type: 'fill', q: 'No rush. Take your ___ .', answers: ['time'], explain: 'take your time.' },
    { type: 'fill', q: "Let's ___ a chat over coffee.", answers: ['have'], explain: 'have a chat.' },
    { type: 'fix', q: 'Corrige: "I always take lunch at one."', answers: ['I always have lunch at one.', 'I always have lunch at one', 'I always eat lunch at one.'], explain: 'have lunch.' },
    { type: 'translate', dir: 'es-en', q: 'A veces hay que arriesgarse.', answers: ['Sometimes you have to take a risk', 'Sometimes you have to take risks', 'Sometimes you need to take a risk'], explain: 'take a risk.' },
    { type: 'order', words: ['in', 'place', 'The', 'takes', 'June', 'festival'], answer: 'The festival takes place in June', explain: 'take place.' }
  ],
  summary: {
    rules: ['have: comidas, experiencias, conversación, acciones breves.', 'take: fotos, transporte, descansos, exámenes, riesgos.', 'take place = tener lugar; take part in = participar.'],
    avoid: ['take breakfast/lunch.', 'take a good time.', 'argument = argumento de película.'],
    remember: '"Take a seat. Would you like to have a coffee?"'
  },
  sources: [
    { name: 'Wikipedia — Light verb (have, take)', url: 'https://en.wikipedia.org/wiki/Light_verb' },
    { name: 'Wikipedia — Collocation', url: 'https://en.wikipedia.org/wiki/Collocation' }
  ],
  verification: 'Colocaciones con have y take revisadas como uso estándar en diccionarios para estudiantes; los ejemplos "take a shower", "take a break" y "have a nap" coinciden con el artículo sobre verbos ligeros. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
