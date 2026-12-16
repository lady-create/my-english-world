export default {
  id: 'B2-057',
  objective: 'Poner un elemento al principio de la oración (fronting) para destacarlo, contrastarlo o enlazarlo con lo anterior, y reconocer la inversión tras lugares y direcciones.',
  learn: [
    'Fronting del objeto para contrastar: This one I like; that one I don\'t. Coffee I can live without, but not tea.',
    'Fronting del complemento con as/though (concesión): Strange as it may seem, I enjoy exams. Tired as she was, she kept going.',
    'Lugar o dirección al inicio + verbo + sujeto (narración, estilo literario): In the corner stood an old piano. Into the room came two students.',
    'Con pronombre no se invierte: Here it comes (no "Here comes it"). Here comes the bus.'
  ],
  realLife: 'Para dar fuerza a lo que importa en conversaciones, contrastar gustos y escribir narraciones o descripciones más elegantes.',
  prereq: ['B2-056 Intensifiers for Emphasis', 'B2-039 Emphasis Through Structure', 'B1-089 Telling Stories Aloud'],
  sections: [
    { type: 'grammar', title: '1. Fronting del objeto y del complemento', html: `
<table class="t"><tr><th>Orden normal</th><th>Con fronting</th><th>Efecto</th></tr>
<tr><td><i>I like this one, but I don't like that one.</i></td><td><i><b>This one</b> I like; <b>that one</b> I don't.</i></td><td>Contraste</td></tr>
<tr><td><i>I won't eat that pizza.</i></td><td><i><b>That pizza</b>, I won't eat.</i></td><td>Destacar el tema</td></tr>
<tr><td><i>Although it may seem strange, I enjoy exams.</i></td><td><i><b>Strange as it may seem</b>, I enjoy exams.</i></td><td>Concesión</td></tr>
<tr><td><i>Although she was tired, she kept going.</i></td><td><i><b>Tired as she was</b>, she kept going.</i></td><td>Concesión</td></tr></table>
<div class="card inner"><p>En el fronting del objeto <b>no hay inversión</b>: sujeto y verbo siguen en su orden (<i>This one <b>I like</b></i>). Suena enfático y se usa sobre todo al hablar, para contrastar dos cosas. En <i>Adjetivo + as + sujeto + verbo</i>, <i>as</i> significa «aunque» (también <i>though</i>: <i>Tired though she was…</i>).</p></div>` },
    { type: 'grammar', title: '2. Lugar o dirección al inicio + inversión', html: `
<table class="t"><tr><th>Orden normal</th><th>Con inversión (literario)</th></tr>
<tr><td><i>An old piano stood in the corner.</i></td><td><i><b>In the corner stood</b> an old piano.</i></td></tr>
<tr><td><i>Two students came into the room.</i></td><td><i><b>Into the room came</b> two students.</i></td></tr>
<tr><td><i>A small café is at the end of the street.</i></td><td><i><b>At the end of the street is</b> a small café.</i></td></tr>
<tr><td><i>The bus comes here.</i> (cotidiano)</td><td><i><b>Here comes</b> the bus! · <b>There goes</b> my train!</i></td></tr></table>
<div class="card inner"><p>Aquí se invierte el <b>verbo principal</b> (no se usa <i>do</i>): <i>In the corner <b>stood</b> a piano</i>, no <i>did stand</i>. Funciona con verbos de posición o movimiento (<i>stand, lie, sit, come, go, run</i>) y con <i>be</i>. Si el sujeto es un <b>pronombre</b>, no hay inversión: <i>Here <b>it comes</b>.</i> · <i>There <b>she goes</b>.</i></p></div>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>Here comes it.</i></td><td><i>Here it comes.</i></td></tr>
<tr><td><i>In the corner did stand a piano.</i></td><td><i>In the corner stood a piano.</i></td></tr>
<tr><td><i>Strange as may it seem…</i></td><td><i>Strange as it may seem…</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'fronting', es: 'anteposición (poner al inicio)', sounds: 'FRÁN-ting', ipa: 'ˈfrʌntɪŋ', ex: 'Fronting adds emphasis.', exEs: 'Anteponer añade énfasis.', notes: 'Término gramatical.' },
      { en: 'strange as it may seem', es: 'por extraño que parezca', sounds: 'STRÉINCH as it mei SÍIM', ipa: 'ˈstreɪndʒ əz ɪt meɪ ˈsim', ex: 'Strange as it may seem, I love Mondays.', exEs: 'Por extraño que parezca, me encantan los lunes.', notes: '' },
      { en: 'live without', es: 'vivir sin', sounds: 'liv ui-DÁUT', ipa: 'ˈlɪv wɪˈðaʊt', ex: "Coffee I can live without.", exEs: 'El café, puedo vivir sin él.', notes: '' },
      { en: 'corner', es: 'rincón, esquina', sounds: 'KÓR-ner', ipa: 'ˈkɔrnər', ex: 'In the corner stood an old piano.', exEs: 'En el rincón había un piano viejo.', notes: '' },
      { en: 'lie (lay, lain)', es: 'estar tendido, yacer', sounds: 'LÁI', ipa: 'ˈlaɪ', ex: 'On the floor lay a pile of letters.', exEs: 'En el suelo había un montón de cartas.', notes: 'No confundir con lie (mentir).' },
      { en: 'pile', es: 'montón, pila', sounds: 'PÁIL', ipa: 'ˈpaɪl', ex: 'A pile of books.', exEs: 'Un montón de libros.', notes: '' },
      { en: 'dusty', es: 'polvoriento', sounds: 'DÁS-ti', ipa: 'ˈdʌsti', ex: 'The attic was dusty.', exEs: 'El ático estaba polvoriento.', notes: '' },
      { en: 'attic', es: 'ático, desván', sounds: 'Á-tik', ipa: 'ˈætɪk', ex: 'We found it in the attic.', exEs: 'Lo encontramos en el desván.', notes: '' },
      { en: 'rush', es: 'salir/entrar corriendo', sounds: 'RÁSH', ipa: 'ˈrʌʃ', ex: 'Out rushed the children.', exEs: 'Salieron corriendo los niños.', notes: '' },
      { en: 'keep going', es: 'seguir adelante', sounds: 'kiip GÓU-ing', ipa: 'ˌkip ˈɡoʊɪŋ', ex: 'Tired as she was, she kept going.', exEs: 'Aunque estaba cansada, siguió adelante.', notes: '' },
      { en: 'There goes…', es: 'Ahí se va…', sounds: 'DER góus', ipa: 'ˈðɛr ˌɡoʊz', ex: 'There goes my train!', exEs: '¡Ahí se va mi tren!', notes: 'Cotidiano.' },
      { en: 'Here comes…', es: 'Ahí viene…', sounds: 'JÍR cams', ipa: 'ˈhɪr ˌkʌmz', ex: 'Here comes the bus!', exEs: '¡Ahí viene el bus!', notes: 'Cotidiano.' }
    ] },
    { type: 'pron', title: '4. Acento en lo que va al principio', html: `<p>El elemento antepuesto lleva el acento principal y suele ir seguido de una breve pausa: <i><b>THIS</b> one | I like; <b>THAT</b> one | I don't.</i> En <i>Here comes the bus</i> el acento cae en <b>bus</b>, pero en <i>Here it comes</i> cae en <b>here</b>.</p>`,
      items: [{ en: "This one I like; that one I don't.", ipa: 'ˈðɪs wʌn aɪ ˈlaɪk ˈðæt wʌn aɪ ˈdoʊnt' }, { en: 'Strange as it may seem, I enjoy exams.', ipa: 'ˈstreɪndʒ əz ɪt meɪ ˈsim aɪ ɪnˈdʒɔɪ ɪɡˈzæmz' }, { en: 'Here comes the bus!', ipa: 'ˌhɪr ˌkʌmz ðə ˈbʌs' }, { en: 'attic', ipa: 'ˈætɪk' }] },
    { type: 'secrets', items: [
      { t: 'Muy parecido al español', d: 'En español anteponemos todo el tiempo («Ese libro ya lo leí»). En inglés es posible, pero más marcado: úsalo solo cuando quieras contrastar o destacar, y sin añadir pronombre extra ("That book I read", no "That book I read it").' },
      { t: 'Para escribir cuentos', d: 'La inversión tras un lugar ("Into the room came…", "On the table lay…") es típica de narraciones y descripciones. Úsala una vez para crear suspense; en conversación suena teatral.' },
      { t: 'Here / There en la vida diaria', d: '"Here you are", "Here we go", "There you go", "Here it comes" son expresiones del día a día con el mismo patrón: con pronombre, sin inversión.' }
    ] },
    { type: 'text', title: '5. Lectura: el desván de la abuela', html: `<p><i>Last summer, Camila helped her family clean her grandmother's attic. Dusty as it was, the room was full of surprises. In one corner stood an old piano; in another lay a pile of letters tied with a ribbon. Most of the furniture they gave away, but the piano they kept. Strange as it may seem, nobody in the family had known it was there. When Camila opened the window, in came the afternoon light, and for the first time in years someone played a few notes on the old piano.</i></p>` },
    { type: 'dialogue', title: '6. Ejemplo real: ordenando la casa', lines: [
      { who: 'Camila', en: "What should we do with all these things?", es: '¿Qué hacemos con todas estas cosas?' },
      { who: 'Tomás', en: "The old chairs we can give away. The piano we keep.", es: 'Las sillas viejas las podemos regalar. El piano nos lo quedamos.' },
      { who: 'Camila', en: "And these letters? Grandma's, I think.", es: '¿Y estas cartas? De la abuela, creo.' },
      { who: 'Tomás', en: "Those we definitely keep. Strange as it may seem, I've never seen her handwriting.", es: 'Esas definitivamente nos las quedamos. Por extraño que parezca, nunca he visto su letra.' },
      { who: 'Camila', en: "Look, here comes Mom with more boxes!", es: '¡Mira, ahí viene mamá con más cajas!' },
      { who: 'Tomás', en: "And there goes my free afternoon.", es: 'Y ahí se va mi tarde libre.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'This one I like; that one I ___.', options: ["don't", "don't like it", 'not'], answer: 0, explain: 'Contraste con fronting.' },
    { type: 'mc', q: 'Look! Here ___!', options: ['it comes', 'comes it', 'does it come'], answer: 0, explain: 'Pronombre: sin inversión.' },
    { type: 'mc', q: 'In the corner ___ an old piano.', options: ['stood', 'did stand', 'it stood'], answer: 0, explain: 'Se invierte el verbo principal.' },
    { type: 'mc', q: '"Tired as she was, she kept going" significa…', options: ['Aunque estaba cansada, siguió.', 'Como estaba cansada, paró.', 'Estaba tan cansada como él.'], answer: 0, explain: 'as = aunque.' },
    { type: 'fill', q: 'Strange as it may ___, I enjoy exams.', answers: ['seem', 'sound'], explain: 'Strange as it may seem.' },
    { type: 'fill', q: 'Here ___ the bus! (viene)', answers: ['comes'], explain: 'Here comes + sustantivo.' },
    { type: 'match', pairs: [['attic', 'desván'], ['pile', 'montón'], ['dusty', 'polvoriento'], ['corner', 'rincón']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "There goes she!"', answers: ['There she goes!', 'There she goes'], explain: 'Pronombre antes del verbo.' },
    { type: 'translate', dir: 'es-en', q: 'Por extraño que parezca, me encantan los lunes.', answers: ['Strange as it may seem, I love Mondays', 'Strange as it seems, I love Mondays', 'Strange though it may seem, I love Mondays'], explain: 'Strange as it may seem.' },
    { type: 'mc', q: 'Según la lectura, ¿qué se quedó la familia?', options: ['El piano.', 'Todos los muebles.', 'Nada.'], answer: 0, explain: 'the piano they kept.', local: true },
    { type: 'mc', q: 'Según la lectura, ¿qué había en otro rincón?', options: ['Un montón de cartas atadas con una cinta.', 'Un piano viejo.', 'Una ventana rota.'], answer: 0, explain: 'in another lay a pile of letters.', local: true },
    { type: 'speak', say: "This one I like; that one I don't.", es: 'Acento en THIS y THAT.' },
    { type: 'write', q: 'Describe una habitación o un lugar misterioso (3–4 oraciones) usando una inversión tras un lugar, un fronting de objeto y "Adjetivo as it was".', model: "Small as it was, the shop was full of treasures. On the shelves stood hundreds of old cameras. Near the window lay a box of black-and-white photos. The cameras I couldn't afford, but the photos I bought.", checklist: ['Lugar + verbo + sujeto', 'Objeto al inicio sin inversión', 'Adjetivo + as + sujeto + verbo', 'Pronombres sin inversión'] }
  ],
  test: [
    { type: 'mc', q: 'On the table ___ a pile of letters.', options: ['lay', 'did lie', 'it lay'], answer: 0, explain: 'Inversión con lie.' },
    { type: 'mc', q: 'Coffee I can live without, but tea I ___.', options: ["can't", "can't live without it", 'not'], answer: 0, explain: 'Fronting sin pronombre extra.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['There she goes.', 'There goes she.', 'There does she go.'], answer: 0, explain: 'Pronombre: sin inversión.' },
    { type: 'mc', q: 'La inversión tras un lugar ("Into the room came…") es típica de…', options: ['narraciones y textos literarios', 'mensajes de texto', 'preguntas'], answer: 0, explain: 'Estilo narrativo.' },
    { type: 'listen', say: 'Here comes the bus!', options: ['Here comes the bus!', 'There goes the bus!', 'Here comes the taxi!'], answer: 0, explain: 'bus.' },
    { type: 'fill', q: 'Into the room ___ two students. (entraron)', answers: ['came', 'walked', 'ran', 'rushed'], explain: 'Dirección + verbo + sujeto.' },
    { type: 'fill', q: 'Tired ___ she was, she kept going.', answers: ['as', 'though'], explain: 'Adjetivo + as.' },
    { type: 'fix', q: 'Corrige: "That book I read it last year."', answers: ['That book I read last year.', 'I read that book last year.'], explain: 'Sin pronombre extra.' },
    { type: 'translate', dir: 'es-en', q: '¡Ahí se va mi tren!', answers: ['There goes my train'], explain: 'There goes…' },
    { type: 'order', words: ['the', 'In', 'stood', 'corner', 'a', 'piano'], answer: 'In the corner stood a piano', explain: 'Lugar + verbo + sujeto.' }
  ],
  summary: {
    rules: ['Objeto al inicio (sin inversión) para contrastar: This one I like.', 'Adjetivo + as/though + sujeto + verbo = aunque.', 'Lugar/dirección + verbo + sujeto (literario); con pronombre, sin inversión.'],
    avoid: ['Here comes it / There goes she.', 'Añadir un pronombre extra: That book I read it.', 'Usar do en la inversión de lugar.'],
    remember: 'Here comes the bus — Here it comes.'
  },
  sources: [
    { name: 'Wikipedia — Topicalization', url: 'https://en.wikipedia.org/wiki/Topicalization' },
    { name: 'Wikipedia — Subject–verb inversion in English', url: 'https://en.wikipedia.org/wiki/Subject%E2%80%93verb_inversion_in_English' }
  ],
  verification: 'Fronting del objeto revisado con el artículo Topicalization (que no trata el efecto de énfasis). Inversión locativa y direccional («In the corner lay a lamp», «Into the room came two students») y su rareza con pronombres revisadas con el artículo Subject–verb inversion in English. Here comes / There goes, la concesión con as y el valor enfático siguen gramáticas de aprendizaje. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
