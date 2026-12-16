export default {
  id: 'B2-002',
  objective: 'Combinar tiempos en condicionales mixtos para unir un pasado irreal con un presente irreal (y al revés).',
  learn: [
    'Pasado → presente: If + past perfect, would + verbo: If I had taken that job, I would live in Chile now.',
    'Presente → pasado: If + past simple, would have + participio: If I were more organized, I wouldn\'t have lost the keys.',
    'Las palabras de tiempo (now, today, yesterday, last year) te dicen qué mitad es pasado y cuál presente.',
    'También con could y might: If I had learned to drive, I could take you to the airport now.'
  ],
  realLife: 'Para explicar cómo una decisión del pasado afecta tu vida hoy, o cómo tu forma de ser explica algo que pasó.',
  prereq: ['B2-001 Third Conditional', 'B1-024 Second Conditional', 'B1-006 Past Perfect'],
  sections: [
    { type: 'grammar', title: '1. Tipo 1: pasado irreal → presente irreal', html: `
<table class="t"><tr><th>Condición (pasado)</th><th>Resultado (presente)</th></tr>
<tr><td><i>If I <b>had taken</b> that job,</i></td><td><i>I <b>would live</b> in Chile now.</i></td></tr>
<tr><td><i>If she <b>hadn't missed</b> the flight,</i></td><td><i>she <b>would be</b> here today.</i></td></tr>
<tr><td><i>If we <b>had saved</b> more,</i></td><td><i>we <b>could buy</b> a house now.</i></td></tr></table>
<div class="card inner"><p>Realidad: <i>No acepté ese trabajo → no vivo en Chile ahora.</i> El pasado (had + participio) cambia el presente (would + verbo).</p></div>` },
    { type: 'grammar', title: '2. Tipo 2: presente irreal → pasado irreal', html: `
<table class="t"><tr><th>Condición (siempre / ahora)</th><th>Resultado (pasado)</th></tr>
<tr><td><i>If I <b>were</b> more organized,</i></td><td><i>I <b>wouldn't have lost</b> the keys.</i></td></tr>
<tr><td><i>If he <b>spoke</b> English,</i></td><td><i>he <b>would have understood</b> the message.</i></td></tr>
<tr><td><i>If they <b>weren't</b> so shy,</i></td><td><i>they <b>would have come</b> to the party.</i></td></tr></table>
<div class="card inner"><p>Aquí la condición es una característica permanente (no soy organizado) que explica algo del pasado (perdí las llaves).</p>
<p><b>Truco:</b> busca las palabras de tiempo. <i>now / today / these days</i> → presente; <i>yesterday / last week / in 2020</i> → pasado.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'job offer', es: 'oferta de trabajo', sounds: 'YÓB o-fer', ipa: 'ˈdʒɑb ˌɔfər', ex: 'I turned down a job offer.', exEs: 'Rechacé una oferta de trabajo.', notes: '' },
      { en: 'turn down', es: 'rechazar', sounds: 'tern DÁUN', ipa: 'ˌtərn ˈdaʊn', ex: "If I hadn't turned it down, I'd be rich now.", exEs: 'Si no lo hubiera rechazado, ahora sería rico.', notes: '' },
      { en: 'organized', es: 'organizado', sounds: 'ÓR-ga-naizd', ipa: 'ˈɔrɡəˌnaɪzd', ex: "If I were more organized, I wouldn't have forgotten.", exEs: 'Si fuera más organizado, no me habría olvidado.', notes: '' },
      { en: 'shy', es: 'tímido', sounds: 'SHÁI', ipa: 'ˈʃaɪ', ex: 'She is too shy to speak.', exEs: 'Es demasiado tímida para hablar.', notes: '' },
      { en: 'degree', es: 'título universitario, carrera', sounds: 'di-GRÍI', ipa: 'dɪˈɡri', ex: 'If I had finished my degree, I would be an engineer.', exEs: 'Si hubiera terminado la carrera, sería ingeniero.', notes: '' },
      { en: 'move abroad', es: 'mudarse al extranjero', sounds: 'muuv a-BRÓOD', ipa: 'ˈmuv əˈbrɔd', ex: 'They moved abroad in 2019.', exEs: 'Se mudaron al extranjero en 2019.', notes: '' },
      { en: 'fluent', es: 'con fluidez', sounds: 'FLÚ-ent', ipa: 'ˈfluənt', ex: "If I'd started earlier, I'd be fluent now.", exEs: 'Si hubiera empezado antes, ahora hablaría con fluidez.', notes: '' },
      { en: 'still', es: 'todavía', sounds: 'STÍL', ipa: 'ˈstɪl', ex: 'We would still be friends.', exEs: 'Todavía seríamos amigos.', notes: '' },
      { en: 'nowadays', es: 'hoy en día', sounds: 'NÁU-a-deiz', ipa: 'ˈnaʊəˌdeɪz', ex: 'Nowadays I work from home.', exEs: 'Hoy en día trabajo desde casa.', notes: '' },
      { en: 'careful', es: 'cuidadoso', sounds: 'KÉR-ful', ipa: 'ˈkɛrfəl', ex: "If he were more careful, he wouldn't have crashed.", exEs: 'Si fuera más cuidadoso, no habría chocado.', notes: '' },
      { en: 'regret', es: 'arrepentirse de', sounds: 'ri-GRÉT', ipa: 'rɪˈɡrɛt', ex: "I don't regret it.", exEs: 'No me arrepiento.', notes: 'Lo verás a fondo en B2-004.' },
      { en: 'path', es: 'camino', sounds: 'PÁZ', ipa: 'ˈpæθ', ex: 'Life took a different path.', exEs: 'La vida tomó otro camino.', notes: '' }
    ] },
    { type: 'pron', title: '4. I\'d be / I\'d have been', html: `<p>En el habla, <i>would</i> casi siempre se contrae: <i>I'd be</i> /aɪd ˈbi/, <i>she'd live</i> /ʃid ˈlɪv/. En el tipo 2 escucharás <i>I wouldn't have</i> /aɪ ˈwʊdənəv/. Distingue bien <i>I'd be here</i> (presente) de <i>I'd have been here</i> (pasado).</p>`,
      items: [{ en: "If I'd taken the job, I'd be in Chile now.", ipa: 'ɪf aɪd ˈteɪkən ðə ˈdʒɑb aɪd bi ɪn ˈtʃɪli ˈnaʊ' }, { en: "If I were taller, I'd have joined the team.", ipa: 'ɪf aɪ wər ˈtɔlər aɪd əv ˈdʒɔɪnd ðə ˈtim' }, { en: 'fluent', ipa: 'ˈfluənt' }, { en: 'nowadays', ipa: 'ˈnaʊəˌdeɪz' }] },
    { type: 'secrets', items: [
      { t: 'Los nativos los usan sin pensar', d: 'Los libros enseñan "tipo 0, 1, 2, 3", pero en la conversación real se mezclan constantemente. Lo que manda es el significado de cada mitad.' },
      { t: 'La palabra "now" es tu brújula', d: 'Si ves now, today o still en el resultado, casi seguro necesitas would + verbo, no would have.' },
      { t: 'Tono de reflexión', d: 'Los condicionales mixtos son típicos cuando alguien habla de su vida: "If I hadn\'t met her, I wouldn\'t be here today."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: decisiones de vida', lines: [
      { who: 'Lucía', en: 'Do you ever think about that job offer in Madrid?', es: '¿Alguna vez piensas en esa oferta de trabajo en Madrid?' },
      { who: 'Tomás', en: "Sometimes. If I had taken it, I would live in Spain now.", es: 'A veces. Si la hubiera aceptado, ahora viviría en España.' },
      { who: 'Lucía', en: "And you would be fluent in Spanish slang!", es: '¡Y dominarías la jerga española!' },
      { who: 'Tomás', en: "True. But if I'd moved, I wouldn't have met Ana.", es: 'Cierto. Pero si me hubiera mudado, no habría conocido a Ana.' },
      { who: 'Lucía', en: "So you don't regret turning it down?", es: '¿Entonces no te arrepientes de haberla rechazado?' },
      { who: 'Tomás', en: "Not at all. If I were a braver person, I might have gone. But I'm happy here.", es: 'Para nada. Si fuera más valiente, quizá habría ido. Pero estoy feliz aquí.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'If I had finished my degree, I ___ an engineer now.', options: ['would be', 'would have been', 'had been'], answer: 0, explain: '"now" → resultado presente: would + verbo.' },
    { type: 'mc', q: 'If he were more careful, he ___ the car yesterday.', options: ["wouldn't have crashed", "wouldn't crash", "didn't crash"], answer: 0, explain: '"yesterday" → resultado pasado: would have + participio.' },
    { type: 'mc', q: '"If I hadn\'t missed the flight, I would be in Lima now." ¿Qué es verdad?', options: ['Perdí el vuelo y no estoy en Lima.', 'No perdí el vuelo y estoy en Lima.', 'Voy a perder el vuelo.'], answer: 0, explain: 'Ambas mitades son irreales.' },
    { type: 'fill', q: "If I had started earlier, I ___ be fluent now.", answers: ['would', "'d", 'could'], explain: 'would/could + verbo.' },
    { type: 'fill', q: 'If she ___ so shy, she would have come to the party. (be, negativo)', answers: ["weren't", 'were not', "wasn't", 'was not'], explain: 'Característica presente → past simple.' },
    { type: 'fill', q: 'I ___ down a job offer last year. (rechacé)', answers: ['turned'], explain: 'turn down → turned down.' },
    { type: 'match', pairs: [['fluent', 'con fluidez'], ['shy', 'tímido'], ['nowadays', 'hoy en día'], ['degree', 'carrera, título']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "If I had saved more money, I would have bought a house now."', answers: ['If I had saved more money, I would buy a house now.', 'If I had saved more money, I could buy a house now.', "If I'd saved more money, I would buy a house now.", "If I'd saved more money, I could buy a house now."], explain: '"now" → would/could + verbo.' },
    { type: 'translate', dir: 'es-en', q: 'Si hubiera aceptado el trabajo, ahora viviría en Chile.', answers: ['If I had taken the job, I would live in Chile now', "If I'd taken the job, I would live in Chile now", "If I had taken the job, I'd live in Chile now", "If I'd taken the job, I'd live in Chile now", 'If I had accepted the job, I would live in Chile now', "If I'd accepted the job, I'd live in Chile now", 'If I had taken the job, I would be living in Chile now'], explain: 'Pasado → presente.' },
    { type: 'speak', say: "If I hadn't met her, I wouldn't be here today.", es: 'Contrae: "wúd-nt bi".' },
    { type: 'write', q: 'Escribe 2 condicionales mixtos sobre tu vida: uno de pasado → presente y otro de presente → pasado.', model: "If I hadn't moved to Lima, I wouldn't have this job now. If I were more patient, I would have finished that online course last year.", checklist: ['Uno con If + had + participio → would + verbo', 'Otro con If + past simple → would have + participio', 'Palabras de tiempo claras (now, last year…)'] }
  ],
  test: [
    { type: 'mc', q: 'If we had booked earlier, we ___ on the beach right now.', options: ['would be', 'would have been', 'were'], answer: 0, explain: '"right now" → presente.' },
    { type: 'mc', q: 'If I ___ Japanese, I would have understood the instructions.', options: ['spoke', 'had spoken', 'would speak'], answer: 0, explain: 'Habilidad presente (no hablo japonés) → past simple. "had spoken" también existe, pero indicaría una ocasión concreta.' },
    { type: 'mc', q: '¿Cuál es un condicional mixto (pasado → presente)?', options: ["If she had studied medicine, she would be a doctor now.", "If she studied medicine, she would be a doctor.", "If she had studied medicine, she would have become a doctor."], answer: 0, explain: 'had studied (pasado) + would be now (presente).' },
    { type: 'mc', q: '"If he weren\'t so lazy, he would have passed." La razón del suspenso es…', options: ['algo permanente: es perezoso', 'algo que pasó una sola vez', 'algo futuro'], answer: 0, explain: 'Presente irreal → pasado irreal.' },
    { type: 'listen', say: "If I'd taken the job, I'd be in Chile now.", options: ["If I'd taken the job, I'd be in Chile now.", "If I take the job, I'll be in Chile.", "If I'd taken the job, I'd have been in Chile."], answer: 0, explain: "I'd be … now." },
    { type: 'fill', q: 'If I had learned to drive, I ___ take you to the airport now. (podría)', answers: ['could'], explain: 'could + verbo.' },
    { type: 'fill', q: "If I hadn't met her, I wouldn't ___ here today.", answers: ['be'], explain: "wouldn't be (presente)." },
    { type: 'fix', q: 'Corrige: "If I would be braver, I would have gone."', answers: ['If I were braver, I would have gone.', 'If I was braver, I would have gone.', "If I were braver, I'd have gone."], explain: 'Sin would tras if.' },
    { type: 'translate', dir: 'es-en', q: 'Si fuera más organizado, no habría perdido las llaves.', answers: ["If I were more organized, I wouldn't have lost the keys", "If I was more organized, I wouldn't have lost the keys", "If I were more organized, I would not have lost the keys", "If I were more organised, I wouldn't have lost the keys", "If I were more organized, I wouldn't have lost my keys"], explain: 'Presente → pasado.' },
    { type: 'order', words: ['now', 'If', 'had', 'I', 'saved', 'would', 'I', 'be', 'rich'], answer: 'If I had saved I would be rich now', explain: 'Pasado → presente.' }
  ],
  summary: {
    rules: ['Pasado → presente: If + had + participio, would + verbo.', 'Presente → pasado: If + past simple, would have + participio.', 'now/today → would + verbo; yesterday/last year → would have.'],
    avoid: ['would have + now.', 'would después de if.', 'Ignorar las palabras de tiempo.'],
    remember: 'Cada mitad del condicional tiene su propio tiempo.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences (mixed conditionals)', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Wikipedia — Contraction (grammar)', url: 'https://en.wikipedia.org/wiki/Contraction_(grammar)' }
  ],
  verification: 'Estructuras mixtas revisadas con el artículo sobre oraciones condicionales (sección de condicionales mixtos); contracciones de would según el artículo sobre contracciones. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
