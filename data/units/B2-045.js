export default {
  id: 'B2-045',
  objective: 'Hablar de hábitos y estados del pasado con used to y would, y saber cuándo solo es posible used to.',
  learn: [
    'used to + verbo: hábitos y estados pasados que ya no ocurren: I used to live in Piura. I used to play football every day.',
    'would + verbo: solo hábitos repetidos (acciones), típico al contar recuerdos: Every summer, we would go to the beach.',
    'Con estados (be, have, live, like, know) solo used to: ✗ I would have long hair. ✓ I used to have long hair.',
    'Negativo y pregunta: I didn\'t use to… / Did you use to…? (sin -d tras did).'
  ],
  realLife: 'Para contar tu infancia, comparar el antes y el ahora, y narrar recuerdos con un estilo natural.',
  prereq: ['B2-044 Needn\'t Have vs. Didn\'t Need To', 'B1-008 Narrative Tenses Together', 'B2-009 Conditionals: Full Contrast'],
  sections: [
    { type: 'grammar', title: '1. used to vs. would', html: `
<table class="t"><tr><th></th><th>used to</th><th>would</th></tr>
<tr><td>Hábitos (acciones repetidas)</td><td>✓ <i>We <b>used to</b> visit Grandma on Sundays.</i></td><td>✓ <i>We <b>would</b> visit Grandma on Sundays.</i></td></tr>
<tr><td>Estados (be, have, live, like…)</td><td>✓ <i>I <b>used to</b> be shy.</i></td><td>✗ <i>I would be shy.</i></td></tr>
<tr><td>Acción única</td><td>✗</td><td>✗ (usa past simple: <i>I went to Cusco in 2010.</i>)</td></tr></table>
<div class="card inner"><p>Al narrar, es típico empezar con <i>used to</i> y seguir con <i>would</i> para no repetir: <i>When I was a kid, we <b>used to</b> spend summers in Huanchaco. We <b>would</b> wake up early and my dad <b>would</b> take us surfing.</i></p></div>` },
    { type: 'grammar', title: '2. Forma y errores', html: `
<table class="t"><tr><th>Forma</th><th>Ejemplo</th></tr>
<tr><td>Afirmativa</td><td><i>She <b>used to</b> work in a bank.</i></td></tr>
<tr><td>Negativa</td><td><i>I <b>didn't use to</b> like coffee.</i> (también <i>I never used to…</i>)</td></tr>
<tr><td>Pregunta</td><td><i><b>Did</b> you <b>use to</b> play an instrument?</i></td></tr></table>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>I use to live in Lima.</i> (pasado)</td><td><i>I <b>used</b> to live in Lima.</i></td></tr>
<tr><td><i>Did you used to…?</i></td><td><i>Did you <b>use</b> to…?</i></td></tr>
<tr><td><i>I am used to play…</i> (= hábito pasado)</td><td><i>I used to play…</i> (<i>be used to</i> es otra cosa: B2-046)</td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'childhood', es: 'infancia', sounds: 'CHÁILD-jud', ipa: 'ˈtʃaɪldˌhʊd', ex: 'In my childhood, we used to play outside.', exEs: 'En mi infancia, jugábamos afuera.', notes: '' },
      { en: 'shy', es: 'tímido', sounds: 'SHÁI', ipa: 'ˈʃaɪ', ex: 'I used to be very shy.', exEs: 'Yo era muy tímido.', notes: '' },
      { en: 'nowadays', es: 'hoy en día', sounds: 'NÁU-a-deiz', ipa: 'ˈnaʊəˌdeɪz', ex: 'Nowadays I drink coffee every day.', exEs: 'Hoy en día tomo café todos los días.', notes: '' },
      { en: 'neighborhood', es: 'barrio', sounds: 'NÉI-ber-jud', ipa: 'ˈneɪbərˌhʊd', ex: 'Our neighborhood used to be quiet.', exEs: 'Nuestro barrio antes era tranquilo.', notes: '' },
      { en: 'hang out', es: 'pasar el rato', sounds: 'jang ÁUT', ipa: 'ˌhæŋ ˈaʊt', ex: 'We would hang out at the park.', exEs: 'Pasábamos el rato en el parque.', notes: '' },
      { en: 'climb', es: 'trepar, escalar', sounds: 'KLÁIM', ipa: 'ˈklaɪm', ex: 'We would climb trees.', exEs: 'Trepábamos árboles.', notes: 'La b es muda.' },
      { en: 'cassette', es: 'casete', sounds: 'ka-SÉT', ipa: 'kəˈsɛt', ex: 'People used to listen to cassettes.', exEs: 'La gente escuchaba casetes.', notes: '' },
      { en: 'landline', es: 'teléfono fijo', sounds: 'LÁND-lain', ipa: 'ˈlændˌlaɪn', ex: 'We used to have a landline.', exEs: 'Teníamos teléfono fijo.', notes: '' },
      { en: 'memory', es: 'recuerdo', sounds: 'MÉ-mo-ri', ipa: 'ˈmɛməri', ex: 'It is one of my best memories.', exEs: 'Es uno de mis mejores recuerdos.', notes: '' },
      { en: 'tell stories', es: 'contar historias', sounds: 'tel STÓ-riz', ipa: 'ˈtɛl ˈstɔriz', ex: 'My grandpa would tell us stories.', exEs: 'Mi abuelo nos contaba historias.', notes: '' },
      { en: 'no longer', es: 'ya no', sounds: 'nou LÓN-guer', ipa: 'ˌnoʊ ˈlɔŋɡər', ex: 'I no longer live there.', exEs: 'Ya no vivo allí.', notes: '' },
      { en: 'any more', es: 'ya no (al final)', sounds: 'e-ni MÓR', ipa: 'ˌɛni ˈmɔr', ex: "I don't play any more.", exEs: 'Ya no juego.', notes: 'AmE: anymore.' }
    ] },
    { type: 'pron', title: '4. used to = "iús-tu"', html: `<p><i>used to</i> se pronuncia /ˈjustə/ ("IÚS-ta"), con <b>s</b>, no con z, y la d desaparece. Es igual en <i>use to</i> (negativa y pregunta). En cambio, el verbo <i>use</i> (usar) es /ˈjuz/. <i>would</i> se reduce a <i>'d</i>: <i>we'd go</i> /wid ˈɡoʊ/.</p>`,
      items: [{ en: 'I used to live in Piura.', ipa: 'aɪ ˈjustə ˈlɪv ɪn piˈurə' }, { en: 'Did you use to play football?', ipa: 'dɪd ju ˈjustə ˈpleɪ ˈfʊtˌbɔl' }, { en: "We'd go to the beach every summer.", ipa: 'wid ˈɡoʊ tə ðə ˈbitʃ ˈɛvri ˈsʌmər' }, { en: 'neighborhood', ipa: 'ˈneɪbərˌhʊd' }] },
    { type: 'secrets', items: [
      { t: 'El "imperfecto" español', d: 'Cuando en español dirías "jugaba", "vivía", "iba", piensa en used to (o would para acciones repetidas). El past simple solo no siempre transmite esa idea de costumbre.' },
      { t: 'would necesita contexto', d: 'would no funciona solo: "We would go there" suena incompleto sin un marco como "When I was a child…" o "Every summer…".' },
      { t: 'Nostalgia', d: 'Los textos nostálgicos ("When I was young, we would…") usan mucho would. Es un recurso narrativo precioso para tus redacciones.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: recuerdos de infancia', lines: [
      { who: 'Nieta', en: "Grandma, what was life like when you were a child?", es: 'Abuela, ¿cómo era la vida cuando eras niña?' },
      { who: 'Abuela', en: "Very different! We used to live on a farm near Cajamarca.", es: '¡Muy distinta! Vivíamos en una granja cerca de Cajamarca.' },
      { who: 'Nieta', en: "Did you use to have a TV?", es: '¿Tenían televisor?' },
      { who: 'Abuela', en: "No! In the evenings, my father would tell us stories, and we would listen for hours.", es: '¡No! En las noches, mi padre nos contaba historias y las escuchábamos durante horas.' },
      { who: 'Nieta', en: "That sounds nice. Did you go to school?", es: 'Suena lindo. ¿Ibas al colegio?' },
      { who: 'Abuela', en: "Yes. We would walk five kilometers every morning. I didn't use to complain, though!", es: 'Sí. Caminábamos cinco kilómetros cada mañana. ¡Pero no me quejaba!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ long hair when I was a teenager.', options: ['used to have', 'would have', 'use to have'], answer: 0, explain: 'Estado → solo used to.' },
    { type: 'mc', q: 'Every summer, we ___ go to the beach.', options: ['would', 'were', 'use'], answer: 0, explain: 'Hábito → would (o used to).' },
    { type: 'mc', q: '___ you use to play an instrument?', options: ['Did', 'Do', 'Were'], answer: 0, explain: 'Did you use to…?' },
    { type: 'fill', q: 'I didn\'t ___ to like coffee. (usar la forma correcta)', answers: ['use'], explain: "didn't use to." },
    { type: 'fill', q: 'My grandpa would ___ us stories every night.', answers: ['tell'], explain: 'would + verbo.' },
    { type: 'fill', q: 'I no ___ live there. (ya no)', answers: ['longer'], explain: 'no longer.' },
    { type: 'match', pairs: [['childhood', 'infancia'], ['landline', 'teléfono fijo'], ['hang out', 'pasar el rato'], ['memory', 'recuerdo']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "When I was a child, I would be very shy."', answers: ['When I was a child, I used to be very shy.', 'When I was a child, I was very shy.'], explain: 'Estado → used to.' },
    { type: 'translate', dir: 'es-en', q: 'Antes vivíamos en una granja.', answers: ['We used to live on a farm', 'We used to live in a farm'], explain: 'used to + live.' },
    { type: 'speak', say: 'When I was a kid, we would climb trees every afternoon.', es: '"wid KLÁIM".' },
    { type: 'write', q: 'Escribe un párrafo nostálgico (4–5 oraciones) sobre tu infancia: empieza con used to y continúa con would. Incluye al menos un estado con used to.', model: "When I was a child, my family used to live in a small house near the river. I used to be very curious. Every Saturday, my brother and I would go fishing with our uncle. We would come back home tired and dirty, and my mom would make hot chocolate for us.", checklist: ['Empieza con used to', 'Continúa con would para hábitos', 'Un estado con used to (be, have, live…)', 'Sin would para estados'] }
  ],
  test: [
    { type: 'mc', q: 'She ___ in a bank, but now she\'s a teacher.', options: ['used to work', 'would work', 'use to work'], answer: 0, explain: 'Sin un marco temporal ("every summer…"), would no funciona; used to sí.' },
    { type: 'mc', q: '¿Cuál es INCORRECTA?', options: ['I would know all my neighbors.', 'I used to know all my neighbors.', 'We would play in the street every day.'], answer: 0, explain: 'know = estado → no would.' },
    { type: 'mc', q: 'used to se pronuncia…', options: ['/ˈjustə/', '/ˈjuzd tu/', '/ˈʌsɛd tu/'], answer: 0, explain: '"IÚS-ta".' },
    { type: 'mc', q: 'Para una acción única en el pasado ("Fui a Cusco en 2010") usas…', options: ['past simple', 'used to', 'would'], answer: 0, explain: 'I went to Cusco in 2010.' },
    { type: 'listen', say: 'We used to have a landline.', options: ['We used to have a landline.', "We're used to having a landline.", 'We use a landline.'], answer: 0, explain: 'used to have.' },
    { type: 'fill', q: 'Our neighborhood ___ to be quiet. (antes era)', answers: ['used'], explain: 'used to.' },
    { type: 'fill', q: "I don't play football any ___ .", answers: ['more'], explain: 'any more.' },
    { type: 'fix', q: 'Corrige: "Did you used to live here?"', answers: ['Did you use to live here?'], explain: 'Did + use.' },
    { type: 'translate', dir: 'es-en', q: 'Yo era muy tímido.', answers: ['I used to be very shy', 'I was very shy'], explain: 'used to be.' },
    { type: 'order', words: ['to', 'I', 'used', 'piano', 'play', 'the'], answer: 'I used to play the piano', explain: 'used to + verbo.' }
  ],
  summary: {
    rules: ['used to = hábitos y estados pasados.', 'would = solo hábitos (acciones), con contexto.', "didn't use to / Did you use to…?"],
    avoid: ['would con estados (be, have, know…).', 'Did you used to…?', 'Confundir used to con be used to.'],
    remember: '"jugaba, vivía" → used to; recuerdos repetidos → would.'
  },
  sources: [
    { name: 'Wikipedia — English markers of habitual aspect', url: 'https://en.wikipedia.org/wiki/English_markers_of_habitual_aspect' },
    { name: 'Wikipedia — English modal auxiliary verbs (would for past habits)', url: 'https://en.wikipedia.org/wiki/English_modal_auxiliary_verbs' }
  ],
  verification: 'used to para estados y hábitos pasados, would para hábitos en narraciones (con referencia temporal) revisados con el artículo sobre marcadores de aspecto habitual y el de verbos modales. Personajes y lugares de la narración son ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
