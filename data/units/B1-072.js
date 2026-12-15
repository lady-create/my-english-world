export default {
  id: 'B1-072',
  objective: 'Saber dónde va el objeto con un phrasal verb: separables (turn the TV off / turn it off) e inseparables (look after the kids / look after them).',
  learn: [
    'Separables: el objeto puede ir antes o después de la partícula: Turn off the light. / Turn the light off.',
    'Con un pronombre (it, them, her…), en los separables va SIEMPRE en medio: Turn it off. ✗ Turn off it.',
    'Inseparables: el objeto siempre va después de la partícula: Look after the baby. / Look after her.',
    'Intransitivos (sin objeto): wake up, sit down, get up, break down. Phrasal verbs de tres palabras: inseparables (look forward to it).'
  ],
  realLife: '"Pick it up", "turn it off", "put them away" son frases que usas a diario en casa, en el trabajo o con niños; colocar mal el pronombre es uno de los errores más notorios.',
  prereq: ['B1-071 What Is a Phrasal Verb?', 'A2-051 Object Pronouns'],
  sections: [
    { type: 'grammar', title: '1. Separables', html: `
<table class="t"><tr><th>Phrasal verb</th><th>Con sustantivo</th><th>Con pronombre</th></tr>
<tr><td>turn off (apagar)</td><td><i>Turn off the TV. / Turn the TV off.</i></td><td><i>Turn <b>it</b> off.</i></td></tr>
<tr><td>pick up (recoger)</td><td><i>Pick up your toys. / Pick your toys up.</i></td><td><i>Pick <b>them</b> up.</i></td></tr>
<tr><td>put on (ponerse)</td><td><i>Put on your coat. / Put your coat on.</i></td><td><i>Put <b>it</b> on.</i></td></tr>
<tr><td>fill in (llenar)</td><td><i>Fill in the form. / Fill the form in.</i></td><td><i>Fill <b>it</b> in.</i></td></tr></table>
<div class="card inner"><p>✗ <i>Turn off it.</i> ✗ <i>Pick up them.</i> → Con pronombre, siempre <b>verbo + pronombre + partícula</b>.</p></div>` },
    { type: 'grammar', title: '2. Inseparables e intransitivos', html: `
<table class="t"><tr><th>Tipo</th><th>Ejemplos</th></tr>
<tr><td>Inseparables (objeto después)</td><td><i>look after the kids → look after <b>them</b></i> (cuidar)<br><i>get on the bus → get on <b>it</b></i> (subir)<br><i>run into an old friend → run into <b>him</b></i> (encontrarse por casualidad)</td></tr>
<tr><td>Tres palabras (siempre juntos)</td><td><i>look forward to <b>it</b></i>, <i>get along with <b>her</b></i>, <i>run out of <b>it</b></i></td></tr>
<tr><td>Intransitivos (sin objeto)</td><td><i>I woke up late. The car broke down. Please sit down.</i></td></tr></table>
<div class="card inner"><p><b>Truco:</b> si no sabes si es separable, pon el objeto <b>después</b> de la partícula (<i>turn off the TV</i>): con sustantivos casi siempre es correcto. El problema solo aparece con pronombres, así que aprende esos casos como bloques: <i>turn it off, pick it up, put it on</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'turn off', es: 'apagar', sounds: 'tern ÓF', ipa: 'ˌtərn ˈɔf', ex: 'Turn it off, please.', exEs: 'Apágalo, por favor.', notes: 'Lo contrario: turn on.' },
      { en: 'pick up', es: 'recoger, levantar', sounds: 'pik ÁP', ipa: 'ˌpɪk ˈʌp', ex: 'Pick them up.', exEs: 'Recógelos.', notes: 'También: recoger a alguien.' },
      { en: 'put on', es: 'ponerse (ropa)', sounds: 'put ÓN', ipa: 'ˌpʊt ˈɑn', ex: 'Put your jacket on.', exEs: 'Ponte la chaqueta.', notes: '' },
      { en: 'take off', es: 'quitarse (ropa); despegar', sounds: 'teik ÓF', ipa: 'ˌteɪk ˈɔf', ex: 'Take your shoes off.', exEs: 'Quítate los zapatos.', notes: '' },
      { en: 'fill in', es: 'llenar (un formulario)', sounds: 'fil ÍN', ipa: 'ˌfɪl ˈɪn', ex: 'Fill it in and sign it.', exEs: 'Llénalo y fírmalo.', notes: 'EE. UU. también: fill out.' },
      { en: 'put away', es: 'guardar (en su sitio)', sounds: 'put a-UÉI', ipa: 'ˌpʊt əˈweɪ', ex: 'Put your clothes away.', exEs: 'Guarda tu ropa.', notes: '' },
      { en: 'throw away', es: 'tirar (a la basura)', sounds: 'zrou a-UÉI', ipa: 'ˌθroʊ əˈweɪ', ex: "Don't throw it away!", exEs: '¡No lo tires!', notes: '' },
      { en: 'look after', es: 'cuidar', sounds: 'luk ÁF-ter', ipa: 'ˌlʊk ˈæftər', ex: 'Can you look after the kids?', exEs: '¿Puedes cuidar a los niños?', notes: 'Inseparable.' },
      { en: 'get on', es: 'subir (bus, tren, avión)', sounds: 'guet ÓN', ipa: 'ˌgɛt ˈɑn', ex: 'Get on the bus.', exEs: 'Sube al bus.', notes: 'Inseparable. Contrario: get off.' },
      { en: 'run into', es: 'encontrarse por casualidad', sounds: 'ran ÍN-tu', ipa: 'ˌrʌn ˈɪntu', ex: 'I ran into Sara at the mall.', exEs: 'Me encontré con Sara en el centro comercial.', notes: 'Inseparable.' },
      { en: 'break down', es: 'averiarse', sounds: 'breik DÁUN', ipa: 'ˌbreɪk ˈdaʊn', ex: 'The car broke down.', exEs: 'El carro se averió.', notes: 'Intransitivo.' },
      { en: 'wake up', es: 'despertarse', sounds: 'ueik ÁP', ipa: 'ˌweɪk ˈʌp', ex: 'I woke up late.', exEs: 'Me desperté tarde.', notes: 'Con objeto es separable: wake me up.' }
    ] },
    { type: 'pron', title: '4. Pronombre débil, partícula fuerte', html: `<p>En <i>turn it off</i>, el pronombre es débil y se une: "tér-ni-TÓF". En <i>pick them up</i>, <i>them</i> se reduce a /ðəm/ o incluso /əm/: "pi-kem-ÁP". La partícula lleva el acento.</p>`,
      items: [{ en: 'Turn it off.', ipa: 'ˈtərn ɪt ˈɔf' }, { en: 'Pick them up.', ipa: 'ˈpɪk ðəm ˈʌp' }, { en: 'Put it on.', ipa: 'ˈpʊt ɪt ˈɑn' }, { en: "Don't throw it away!", ipa: 'doʊnt ˈθroʊ ɪt əˈweɪ' }] },
    { type: 'secrets', items: [
      { t: 'Bloques de oro', d: 'Memoriza como bloques: turn it on/off, pick it up, put it on, take it off, throw it away, fill it in. Cubren el 80 % de las situaciones de casa.' },
      { t: 'wake up es especial', d: 'Sin objeto: "I woke up." Con objeto, separable: "Wake me up at seven." ✗ "Wake up me".' },
      { t: 'Escucha series', d: 'En escenas familiares oirás constantemente "Put it down!", "Pick it up!", "Turn it off!". Fíjate en el orden.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: cuidar a los sobrinos', lines: [
      { who: 'Sister', en: 'Thanks for looking after the kids tonight!', es: '¡Gracias por cuidar a los niños esta noche!' },
      { who: 'You', en: 'No problem. Any rules?', es: 'No hay problema. ¿Alguna norma?' },
      { who: 'Sister', en: "They can watch TV until eight. Then turn it off.", es: 'Pueden ver tele hasta las ocho. Después apágala.' },
      { who: 'You', en: 'OK. And their toys?', es: 'Vale. ¿Y sus juguetes?' },
      { who: 'Sister', en: "They have to pick them up and put them away before bed.", es: 'Tienen que recogerlos y guardarlos antes de dormir.' },
      { who: 'You', en: "Got it. And I'll wake them up at seven tomorrow.", es: 'Entendido. Y los despierto a las siete mañana.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Turn it off.', 'Turn off it.'], answer: 0, explain: 'Pronombre en medio.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Look after them.', 'Look them after.'], answer: 0, explain: 'look after es inseparable.' },
    { type: 'mc', q: '"The car broke down" es un phrasal verb…', options: ['intransitivo (sin objeto)', 'separable'], answer: 0, explain: 'Sin objeto.' },
    { type: 'fill', q: 'Put your jacket ___ . (ponte)', answers: ['on'], explain: 'put on.' },
    { type: 'fill', q: "Don't throw it ___ ! (tirar)", answers: ['away'], explain: 'throw away.' },
    { type: 'fill', q: 'I ran ___ Sara at the mall. (me encontré)', answers: ['into'], explain: 'run into.' },
    { type: 'match', pairs: [['put away', 'guardar'], ['fill in', 'llenar'], ['get on', 'subir'], ['wake up', 'despertarse']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Your toys are on the floor. Pick up them."', answers: ['Your toys are on the floor. Pick them up.', 'Pick them up.', 'Pick them up'], explain: 'Pick them up.' },
    { type: 'translate', dir: 'es-en', q: 'Quítate los zapatos, por favor.', answers: ['Take your shoes off, please', 'Take off your shoes, please', 'Please take your shoes off', 'Please take off your shoes'], explain: 'take off.' },
    { type: 'speak', say: "They have to pick them up and put them away.", es: 'Pronombres en medio.' },
    { type: 'write', q: 'Escribe 4 instrucciones para alguien que cuida tu casa, usando pronombres con phrasal verbs (turn it off, put them away…).', model: "The plants need water: please water them on Monday. When you leave, turn the lights off. If you get letters, pick them up and put them on my desk. Don't throw the old newspapers away; I need them.", checklist: ['Usé al menos 3 phrasal verbs separables', 'Puse los pronombres en medio', 'Usé al menos un inseparable o intransitivo'] }
  ],
  test: [
    { type: 'mc', q: 'Con sustantivo, en un separable:', options: ['Las dos posiciones son correctas.', 'Solo antes de la partícula.'], answer: 0, explain: 'Turn off the TV / Turn the TV off.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Wake me up at seven.', 'Wake up me at seven.'], answer: 0, explain: 'Pronombre en medio.' },
    { type: 'mc', q: '"look forward to" es…', options: ['inseparable (tres palabras)', 'separable'], answer: 0, explain: 'Tres palabras.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Get on the bus.', 'Get the bus on.'], answer: 0, explain: 'Inseparable.' },
    { type: 'listen', say: "They can watch TV until eight. Then turn it off.", options: ["They can watch TV until eight. Then turn it off.", "They can watch TV until nine. Then turn it off.", "They can't watch TV after eight. Turn it on."], answer: 0, explain: 'eight / turn it off.' },
    { type: 'fill', q: 'Fill it ___ and sign it. (llénalo)', answers: ['in', 'out'], explain: 'fill in.' },
    { type: 'fill', q: 'Take your shoes ___ . (quítate)', answers: ['off'], explain: 'take off.' },
    { type: 'fix', q: 'Corrige: "This form is important. Please fill in it."', answers: ['This form is important. Please fill it in.', 'Please fill it in.', 'Please fill it in'], explain: 'fill it in.' },
    { type: 'translate', dir: 'es-en', q: '¿Puedes cuidar a mi perro?', answers: ['Can you look after my dog', 'Could you look after my dog', 'Can you take care of my dog'], explain: 'look after.' },
    { type: 'order', words: ['them', 'away', 'Put'], answer: 'Put them away', explain: 'Pronombre en medio.' }
  ],
  summary: {
    rules: ['Separable + sustantivo: dos posiciones.', 'Separable + pronombre: siempre en medio (turn it off).', 'Inseparables y de tres palabras: objeto al final.'],
    avoid: ['turn off it / pick up them.', 'look them after.', 'wake up me.'],
    remember: 'turn it off, pick it up, put it on, throw it away.'
  },
  sources: [
    { name: 'Wikipedia — English phrasal verbs (object placement)', url: 'https://en.wikipedia.org/wiki/English_phrasal_verbs' },
    { name: 'Wikipedia — Phrasal verb', url: 'https://en.wikipedia.org/wiki/Phrasal_verb' }
  ],
  verification: 'Posición del objeto (pronombre antes de la partícula: "handed it in"; sustantivo antes o después) revisada con el artículo sobre phrasal verbs en inglés. La clasificación separable/inseparable es la terminología didáctica habitual. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
