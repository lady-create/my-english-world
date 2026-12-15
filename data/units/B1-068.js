export default {
  id: 'B1-068',
  objective: "Hacer deducciones sobre el presente con must (estoy seguro de que sí) y can't (estoy seguro de que no), basándote en pruebas.",
  learn: [
    "must + verbo = deducción segura positiva: She's not answering. She must be busy.",
    "can't + verbo = deducción segura negativa: That can't be Tom. He's in Japan.",
    'Lo contrario de must (deducción) es can\'t, NO mustn\'t.',
    'Con acciones en curso: must be + -ing: They must be sleeping. The lights are off.'
  ],
  realLife: 'Comentar lo que ves y oyes ("You must be tired!"), mostrar empatía y razonar en conversaciones cotidianas o exámenes de descripción de imágenes.',
  prereq: ["A2-041 Must and Mustn't", 'B1-061 Must or Have To?', 'A2-044 May and Might'],
  sections: [
    { type: 'grammar', title: '1. Seguro que sí / Seguro que no', html: `
<table class="t"><tr><th>Grado de certeza</th><th>Forma</th><th>Ejemplo</th></tr>
<tr><td>~95 % sí</td><td><b>must</b></td><td><i>The restaurant is always full. The food <b>must</b> be good.</i></td></tr>
<tr><td>~95 % no</td><td><b>can't</b></td><td><i>You just ate. You <b>can't</b> be hungry again!</i></td></tr>
<tr><td>Acción en curso</td><td><b>must be / can't be + -ing</b></td><td><i>He's not picking up. He <b>must be driving</b>.</i></td></tr></table>
<div class="card inner"><p><b>Pruebas → conclusión.</b> Siempre hay una razón: <i>Her eyes are red</i> (prueba) → <i>She must be tired</i> (conclusión).</p></div>` },
    { type: 'grammar', title: '2. La trampa: mustn\'t no es lo contrario', html: `
<table class="t"><tr><th></th><th>Obligación</th><th>Deducción</th></tr>
<tr><td>Positivo</td><td><i>You <b>must</b> wear a helmet.</i></td><td><i>He <b>must</b> be rich.</i></td></tr>
<tr><td>Negativo</td><td><i>You <b>mustn't</b> smoke.</i> (prohibido)</td><td><i>He <b>can't</b> be rich.</i> (seguro que no)</td></tr></table>
<div class="card inner"><p>✗ <i>He mustn't be rich; his car is very old.</i> ✓ <i>He <b>can't</b> be rich…</i></p>
<p>También se oye <i>couldn't</i> con el mismo sentido: <i>It <b>couldn't</b> be true.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'deduction', es: 'deducción', sounds: 'di-DÁK-shon', ipa: 'dɪˈdʌkʃən', ex: "It's just a deduction.", exEs: 'Es solo una deducción.', notes: '' },
      { en: 'evidence', es: 'pruebas, indicios', sounds: 'É-vi-dens', ipa: 'ˈɛvədəns', ex: "What's your evidence?", exEs: '¿Cuáles son tus pruebas?', notes: 'Incontable.' },
      { en: 'exhausted', es: 'agotado', sounds: 'ig-ZÓS-tid', ipa: 'ɪgˈzɔstəd', ex: 'You worked twelve hours. You must be exhausted.', exEs: 'Trabajaste doce horas. Debes de estar agotado.', notes: 'La h no suena.' },
      { en: 'joke (v.)', es: 'bromear', sounds: 'YÓUK', ipa: 'ˈdʒoʊk', ex: "You must be joking!", exEs: '¡Estás bromeando!', notes: 'Expresión de sorpresa.' },
      { en: 'pick up (the phone)', es: 'contestar (el teléfono)', sounds: 'pik ÁP', ipa: 'ˌpɪk ˈʌp', ex: "He isn't picking up.", exEs: 'No contesta.', notes: '' },
      { en: 'twin', es: 'gemelo/a', sounds: 'TUÍN', ipa: 'ˈtwɪn', ex: 'You two must be twins!', exEs: '¡Ustedes deben de ser gemelos!', notes: '' },
      { en: 'expensive', es: 'caro', sounds: 'iks-PÉN-siv', ipa: 'ɪkˈspɛnsɪv', ex: 'That watch must be expensive.', exEs: 'Ese reloj debe de ser caro.', notes: '' },
      { en: 'empty', es: 'vacío', sounds: 'ÉMP-ti', ipa: 'ˈɛmpti', ex: 'The office is empty. Everyone must be at lunch.', exEs: 'La oficina está vacía. Todos deben de estar almorzando.', notes: '' },
      { en: 'lights off', es: 'luces apagadas', sounds: 'laits ÓF', ipa: 'ˈlaɪts ˈɔf', ex: "The lights are off. They can't be home.", exEs: 'Las luces están apagadas. No pueden estar en casa.', notes: '' },
      { en: 'mistake', es: 'error', sounds: 'mis-TÉIK', ipa: 'mɪˈsteɪk', ex: 'This bill is too high. There must be a mistake.', exEs: 'Esta cuenta es muy alta. Debe de haber un error.', notes: '' },
      { en: 'bill', es: 'cuenta, factura', sounds: 'BÍL', ipa: 'ˈbɪl', ex: 'Can we have the bill, please?', exEs: '¿Nos trae la cuenta, por favor?', notes: 'EE. UU. también: check.' },
      { en: 'obvious', es: 'obvio', sounds: 'ÓB-vi-os', ipa: 'ˈɑbviəs', ex: "It's obvious. She must be in love.", exEs: 'Es obvio. Debe de estar enamorada.', notes: '' }
    ] },
    { type: 'pron', title: '4. Acento en la deducción', html: `<p>Cuando deduces, <b>must</b> y <b>can't</b> suelen ir acentuados: <i>You <b>MUST</b> be tired.</i> / <i>That <b>CAN'T</b> be right.</i> En EE. UU., <i>can't</i> /kænt/ se distingue de <i>can</i> /kən/ por la vocal larga y el acento, porque la t final a veces no se oye.</p>`,
      items: [{ en: 'You must be exhausted.', ipa: 'ju ˈmʌst bi ɪgˈzɔstəd' }, { en: "That can't be right.", ipa: 'ðæt ˈkænt bi ˈraɪt' }, { en: 'evidence', ipa: 'ˈɛvədəns' }, { en: 'exhausted', ipa: 'ɪgˈzɔstəd' }] },
    { type: 'secrets', items: [
      { t: 'Empatía instantánea', d: '"You must be tired / excited / so proud!" muestra que entiendes cómo se siente la otra persona. Es de las frases más útiles para conversar.' },
      { t: '"You must be joking!"', d: 'No es una deducción literal: expresa sorpresa o incredulidad, como "¡no me digas!" o "¡estás bromeando!".' },
      { t: 'Debe de / debe', d: 'En español, "debe de ser" es deducción y "debe ser" obligación (aunque se mezclan). En inglés, la diferencia la marca el contexto y el negativo: can\'t vs mustn\'t.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la oficina', lines: [
      { who: 'Ana', en: "Where's Diego? His desk is empty and his coffee is still hot.", es: '¿Dónde está Diego? Su escritorio está vacío y su café sigue caliente.' },
      { who: 'You', en: "He must be in a meeting. He had one with the clients at ten.", es: 'Debe de estar en una reunión. Tenía una con los clientes a las diez.' },
      { who: 'Ana', en: "It can't be the client meeting. They canceled it this morning.", es: 'No puede ser la reunión con clientes. La cancelaron esta mañana.' },
      { who: 'You', en: 'Then he must be getting more coffee. He drinks a lot!', es: 'Entonces debe de estar sacando más café. ¡Toma mucho!' },
      { who: 'Ana', en: "Look, here he comes. You were right.", es: 'Mira, ahí viene. Tenías razón.' },
      { who: 'Diego', en: 'Sorry, I was getting coffee. You must be Ana, the new designer!', es: 'Perdón, estaba sacando café. ¡Tú debes de ser Ana, la nueva diseñadora!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Lo contrario de "He must be rich" (deducción) es…', options: ["He can't be rich.", "He mustn't be rich."], answer: 0, explain: "can't." },
    { type: 'mc', q: "He's not picking up. He ___ driving.", options: ['must be', 'must', 'can be'], answer: 0, explain: 'must be + -ing.' },
    { type: 'mc', q: '"You must be joking!" expresa…', options: ['sorpresa o incredulidad', 'una obligación'], answer: 0, explain: 'Expresión.' },
    { type: 'fill', q: 'You worked twelve hours. You ___ be exhausted. (deducción)', answers: ['must'], explain: 'must.' },
    { type: 'fill', q: "You just ate. You ___ be hungry! (seguro que no)", answers: ["can't", 'cannot'], explain: "can't." },
    { type: 'fill', q: "What's your ___ ? (pruebas)", answers: ['evidence'], explain: 'evidence.' },
    { type: 'match', pairs: [['empty', 'vacío'], ['twin', 'gemelo'], ['bill', 'cuenta'], ['obvious', 'obvio']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Her car is old. She mustn\'t be rich." (deducción)', answers: ["Her car is old. She can't be rich.", "She can't be rich.", "Her car is old. She can't be rich"], explain: "can't." },
    { type: 'translate', dir: 'es-en', q: 'Esta cuenta es muy alta. Debe de haber un error.', answers: ['This bill is too high. There must be a mistake', 'This bill is very high. There must be a mistake', 'This bill is too high. There must be an error'], explain: 'There must be.' },
    { type: 'speak', say: "You worked twelve hours. You must be exhausted.", es: 'Muestra empatía.' },
    { type: 'write', q: 'Mira estas pistas y escribe una deducción con must o can\'t para cada una: 1) Las luces de los vecinos están apagadas. 2) Tu amiga sonríe todo el día. 3) Un niño de 5 años dice que maneja un camión.', model: "1) The neighbors can't be home. They must be on vacation. 2) She must be in love, or she must have good news. 3) That can't be true. He must be playing a game.", checklist: ['Usé must para deducciones positivas', "Usé can't para deducciones negativas", 'No usé mustn\'t para deducir'] }
  ],
  test: [
    { type: 'mc', q: 'The lights are off. They ___ be home.', options: ["can't", "mustn't", 'must'], answer: 0, explain: "can't." },
    { type: 'mc', q: 'Al conocer a alguien de quien te hablaron:', options: ['You must be Ana!', "You can't be Ana!"], answer: 0, explain: 'must.' },
    { type: 'mc', q: '"must" en "You must wear a helmet" expresa…', options: ['obligación', 'deducción'], answer: 0, explain: 'Obligación.' },
    { type: 'mc', q: 'El restaurante siempre está lleno. →', options: ['The food must be good.', "The food can't be good."], answer: 0, explain: 'Deducción lógica.' },
    { type: 'listen', say: "That can't be Tom. He's in Japan.", options: ["That can't be Tom. He's in Japan.", "That must be Tom. He's in Japan.", "That can't be Tom. He's in Spain."], answer: 0, explain: "can't / Japan." },
    { type: 'fill', q: "That watch must be ___ . (caro)", answers: ['expensive'], explain: 'expensive.' },
    { type: 'fill', q: "He isn't picking ___ . (contesta)", answers: ['up'], explain: 'pick up.' },
    { type: 'fix', q: 'Corrige: "They must sleeping. It\'s very quiet."', answers: ["They must be sleeping. It's very quiet.", 'They must be sleeping.', "They must be sleeping. It's very quiet"], explain: 'must be + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Eso no puede ser verdad.', answers: ["That can't be true", 'That cannot be true', "That couldn't be true", "It can't be true"], explain: "can't be." },
    { type: 'order', words: ['be', 'You', 'so', 'must', 'proud'], answer: 'You must be so proud', explain: 'Empatía.' }
  ],
  summary: {
    rules: ["must = seguro que sí; can't = seguro que no.", 'must be / can\'t be + -ing para acciones en curso.', 'Siempre hay una prueba detrás.'],
    avoid: ["mustn't para deducir.", 'must + -ing sin be.', 'Confundir deducción con obligación.'],
    remember: '"You must be tired!" = empatía instantánea.'
  },
  sources: [
    { name: 'Wikipedia — English modal verbs (epistemic must, can\'t)', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' },
    { name: 'Wikipedia — Epistemic modality', url: 'https://en.wikipedia.org/wiki/Epistemic_modality' }
  ],
  verification: "Uso epistémico de must (conclusión) y can't (imposibilidad) revisado con el artículo sobre verbos modales. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada."
};
