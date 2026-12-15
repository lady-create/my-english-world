export default {
  id: 'A2-075',
  objective: 'Unir dos acciones en el tiempo con when, before y after, en pasado, presente y futuro: When I get home, I\'ll call you.',
  learn: [
    'when = cuando; before = antes de que / antes de; after = después de que / después de.',
    'Si la frase empieza con when/before/after, va una coma: After I eat, I rest.',
    'Para el futuro, después de when/before/after usa PRESENTE: When I arrive, I\'ll call you (no ✗ when I will arrive).',
    'before / after + -ing también funcionan: After eating, I rest.'
  ],
  realLife: 'Para contar rutinas e historias en orden, dar instrucciones ("Before you leave, turn off the lights") y hacer planes ("I\'ll text you when I get there").',
  prereq: ['A2-012 When and While', 'A2-021 Will: Predictions', 'A2-066 Prepositions + -ing'],
  sections: [
    { type: 'grammar', title: '1. When, before, after + oración', html: `
<table class="t"><tr><th>Conector</th><th>Ejemplo</th><th>Significado</th></tr>
<tr><td><b>when</b></td><td><b>When</b> I got home, I took a shower.</td><td>Cuando llegué a casa, me duché.</td></tr>
<tr><td><b>before</b></td><td>I check my email <b>before</b> I start work.</td><td>Reviso mi correo antes de empezar a trabajar.</td></tr>
<tr><td><b>after</b></td><td><b>After</b> we had dinner, we watched a movie.</td><td>Después de cenar, vimos una película.</td></tr></table>
<p><b>Posición:</b> la parte con when/before/after puede ir primero o segundo. Si va <b>primero</b>, pon una <b>coma</b>:</p>
<p><i><b>Before</b> you leave, close the window.</i> = <i>Close the window <b>before</b> you leave.</i></p>
<p><b>Con -ing</b> (cuando el sujeto es el mismo): <i><b>After having</b> dinner, we watched a movie.</i> / <i>I check my email <b>before starting</b> work.</i></p>` },
    { type: 'grammar', title: '2. El futuro: presente después del conector', html: `
<p>Cuando hablas del <b>futuro</b>, la parte con <b>when / before / after</b> va en <b>presente simple</b>; la otra parte, con <b>will</b>, <b>going to</b> o un imperativo:</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>Cuando <b>llegue</b>, te llamo.</td><td>When I <b>arrive</b>, I'll call you.</td></tr>
<tr><td>Antes de que <b>salgas</b>, apaga la luz.</td><td>Before you <b>leave</b>, turn off the light.</td></tr>
<tr><td>Después de que <b>termine</b>, voy a descansar.</td><td>After I <b>finish</b>, I'm going to rest.</td></tr></table>
<div class="card inner"><p>❌ <i>When I <b>will arrive</b>, I'll call you.</i> ✓ <i>When I <b>arrive</b>, I'll call you.</i></p>
<p>Es como el subjuntivo español ("cuando llegue"): en inglés se resuelve con el presente simple.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'when', es: 'cuando', sounds: 'UÉN', ipa: 'ˈwɛn', ex: "When I get home, I'll call you.", exEs: 'Cuando llegue a casa, te llamo.', notes: '' },
      { en: 'before', es: 'antes (de / de que)', sounds: 'bi-FÓR', ipa: 'bɪˈfɔr', ex: 'Before you leave, close the window.', exEs: 'Antes de irte, cierra la ventana.', notes: '' },
      { en: 'after', es: 'después (de / de que)', sounds: 'ÆF-ter', ipa: 'ˈæftər', ex: 'After we ate, we went for a walk.', exEs: 'Después de comer, salimos a caminar.', notes: '' },
      { en: 'get home', es: 'llegar a casa', sounds: 'guet JÓUM', ipa: 'ˈɡɛt ˈhoʊm', ex: 'I get home at seven.', exEs: 'Llego a casa a las siete.', notes: 'Sin "to".' },
      { en: 'get there', es: 'llegar (allí)', sounds: 'guet DÉR', ipa: 'ˈɡɛt ˈðɛr', ex: "I'll text you when I get there.", exEs: 'Te escribo cuando llegue.', notes: '' },
      { en: 'text', es: 'escribir un mensaje', sounds: 'TÉKST', ipa: 'ˈtɛkst', ex: 'Text me after the meeting.', exEs: 'Escríbeme después de la reunión.', notes: '' },
      { en: 'take a shower', es: 'ducharse', sounds: 'téik a SHÁU-er', ipa: 'ˈteɪk ə ˈʃaʊər', ex: 'I take a shower before I go to bed.', exEs: 'Me ducho antes de acostarme.', notes: '' },
      { en: 'brush your teeth', es: 'lavarse los dientes', sounds: 'brash yor TÍIZ', ipa: 'ˈbrʌʃ jər ˈtiθ', ex: 'Brush your teeth after you eat.', exEs: 'Lávate los dientes después de comer.', notes: '' },
      { en: 'as soon as', es: 'en cuanto, apenas', sounds: 'æz SÚUN æz', ipa: 'əz ˈsun əz', ex: "I'll call you as soon as I land.", exEs: 'Te llamo apenas aterrice.', notes: 'También + presente.' },
      { en: 'land', es: 'aterrizar', sounds: 'LÆND', ipa: 'ˈlænd', ex: 'The plane landed at ten.', exEs: 'El avión aterrizó a las diez.', notes: '' },
      { en: 'graduate', es: 'graduarse', sounds: 'GRÆ-yu-eit', ipa: 'ˈɡrædʒuˌeɪt', ex: "After I graduate, I'm going to travel.", exEs: 'Después de graduarme, voy a viajar.', notes: '' },
      { en: 'turn off', es: 'apagar', sounds: 'tern ÁF', ipa: 'ˌtɜrn ˈɔf', ex: 'Turn off the lights before you leave.', exEs: 'Apaga las luces antes de irte.', notes: '' }
    ] },
    { type: 'pron', title: '4. Pausa en la coma', html: `<p>Cuando la frase empieza con <i>when / before / after</i>, la voz <b>sube</b> un poco en la coma y luego <b>baja</b> al final: <i>When I get home ↗, I'll call you ↘.</i></p>`,
      items: [{ en: "When I get home, I'll call you.", ipa: 'wɛn aɪ ˈɡɛt ˈhoʊm aɪl ˈkɔl ju' }, { en: 'Before you leave, close the window.', ipa: 'bɪˈfɔr ju ˈliv ˈkloʊz ðə ˈwɪndoʊ' }, { en: 'after', ipa: 'ˈæftər' }, { en: 'as soon as', ipa: 'əz ˈsun əz' }] },
    { type: 'secrets', items: [
      { t: 'Subjuntivo → presente', d: 'Cuando en español usarías subjuntivo para el futuro ("cuando llegue", "antes de que salgas"), en inglés usa el presente simple: when I arrive, before you leave.' },
      { t: 'Mensajes de viaje', d: '"I\'ll text you when I get there" y "Call me as soon as you land" son frases que usarás en cada viaje.' },
      { t: 'When vs. if', d: 'when = estás segura de que pasará ("When I get home…"). if = quizá pase ("If I get home early…"). Lo verás en el condicional.' },
      { t: 'Get home sin "to"', d: 'Se dice get home, go home, come home: sin "to". Pero: get to work, get to the airport.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: antes de un viaje', lines: [
      { who: 'Mom', en: 'What time is your flight?', es: '¿A qué hora es tu vuelo?' },
      { who: 'You', en: "At six. Before I go to the airport, I'll pass by your house.", es: 'A las seis. Antes de ir al aeropuerto, paso por tu casa.' },
      { who: 'Mom', en: 'OK. And call me as soon as you land!', es: '¡Bueno! ¡Y llámame apenas aterrices!' },
      { who: 'You', en: "Of course. I'll text you when I get to the hotel too.", es: 'Claro. También te escribo cuando llegue al hotel.' },
      { who: 'Mom', en: "After you check in, eat something. You never eat when you travel!", es: 'Después de registrarte, come algo. ¡Nunca comes cuando viajas!' },
      { who: 'You', en: 'I promise!', es: '¡Lo prometo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "When I ___ home, I'll call you.", options: ['will get', 'get', 'got'], answer: 1, explain: 'Futuro: presente después de when.' },
    { type: 'mc', q: '___ you leave, turn off the lights.', options: ['After', 'Before'], answer: 1, explain: 'Antes de irte.' },
    { type: 'mc', q: '¿Dónde va la coma?', options: ['When I got home I, took a shower.', 'When I got home, I took a shower.', 'When, I got home I took a shower.'], answer: 1, explain: 'Coma al final de la primera parte.' },
    { type: 'fill', q: "I'll call you as soon as I ___ . (land)", answers: ['land'], explain: 'Presente.' },
    { type: 'fill', q: 'Brush your teeth after you ___ . (eat)', answers: ['eat'], explain: 'Presente.' },
    { type: 'fill', q: 'I check my email before ___ work. (start, con -ing)', answers: ['starting'], explain: 'before + -ing.' },
    { type: 'match', pairs: [['as soon as', 'en cuanto, apenas'], ['get there', 'llegar (allí)'], ['land', 'aterrizar'], ['graduate', 'graduarse']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "When I will arrive, I will call you."', answers: ["When I arrive, I will call you.", "When I arrive, I'll call you.", 'When I arrive I will call you'], explain: 'Presente después de when.' },
    { type: 'translate', dir: 'es-en', q: 'Te escribo cuando llegue.', answers: ["I'll text you when I get there", 'I will text you when I get there', "I'll text you when I arrive", 'I will text you when I arrive', "I'll write to you when I arrive"], explain: 'when + presente.' },
    { type: 'write', q: 'Describe tu rutina de la mañana con when, before y after (3 oraciones).', model: 'When my alarm rings, I get up. I drink coffee before I take a shower. After I have breakfast, I go to work.', checklist: ['Usas when, before y after', 'Coma si el conector va al inicio', 'Presente simple para la rutina'] }
  ],
  test: [
    { type: 'mc', q: "After I ___ , I'm going to travel.", options: ['graduate', 'will graduate', 'graduated'], answer: 0, explain: 'Presente para el futuro.' },
    { type: 'mc', q: 'After we ___ dinner, we watched a movie.', options: ['have', 'had', 'will have'], answer: 1, explain: 'Historia en pasado.' },
    { type: 'mc', q: '"Call me as soon as you land" significa…', options: ['Llámame apenas aterrices.', 'Llámame antes de aterrizar.', 'Llámame si aterrizas.'], answer: 0, explain: 'as soon as.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I get to home at seven.', 'I get home at seven.'], answer: 1, explain: 'get home sin to.' },
    { type: 'listen', say: "I'll text you when I get there.", options: ["I'll text you when I get there.", "I'll text you when I got there.", "I'll text you before I get there."], answer: 0, explain: 'when + presente.' },
    { type: 'fill', q: 'Before you ___ , close the window. (leave)', answers: ['leave'], explain: 'Presente.' },
    { type: 'fill', q: 'After ___ dinner, we went for a walk. (have, con -ing)', answers: ['having'], explain: 'after + -ing.' },
    { type: 'fix', q: 'Corrige: "Before you will go out, call me."', answers: ['Before you go out, call me.', 'Before you go out call me'], explain: 'Presente.' },
    { type: 'translate', dir: 'es-en', q: 'Cuando llegué a casa, me duché.', answers: ['When I got home, I took a shower', 'When I got home I took a shower', 'When I got home, I had a shower', 'When I arrived home, I took a shower'], explain: 'when + pasado.' },
    { type: 'order', words: ['you', 'the', 'Turn', 'lights', 'leave', 'off', 'before'], answer: 'Turn off the lights before you leave', alts: ['Turn the lights off before you leave'], explain: 'Orden + before + presente.' }
  ],
  summary: {
    rules: ['when / before / after + oración (o + -ing).', 'Coma si la oración empieza con el conector.', 'Futuro: when / before / after / as soon as + PRESENTE.', 'Otra parte: will, going to o imperativo.'],
    avoid: ['"When I will arrive".', '"get to home".', 'Olvidar la coma al inicio.'],
    remember: 'Cuando llegue = when I arrive.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — when', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/when' },
    { name: 'Wikipedia — Uses of English verb forms', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' }
  ],
  verification: 'Uso del presente en oraciones temporales con sentido futuro y puntuación de when/before/after revisados con el diccionario Oxford y la descripción de usos verbales. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
