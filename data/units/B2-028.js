export default {
  id: 'B2-028',
  objective: 'Reportar no solo lo que alguien dijo, sino cómo lo dijo y qué quiso decir: verbos de actitud (complain, boast, beg, urge, joke, hint, imply) y adverbios de modo.',
  learn: [
    'Verbos con actitud: complain (quejarse), boast (presumir), beg (rogar), urge (instar), joke (bromear), grumble (refunfuñar).',
    'Lo que no se dice directamente: hint (insinuar, dar una pista), imply (dar a entender), make it clear that (dejar claro).',
    'Adverbios de modo: She said angrily / sarcastically / calmly / proudly that…',
    'Patrones: beg / urge someone to…, boast about / complain about…, joke that…, hint that…'
  ],
  realLife: 'Para contar discusiones, chismes y reuniones con matices, y para entender textos narrativos con personajes.',
  prereq: ['B2-021 Reporting Verb Patterns', 'B2-026 Quoting vs. Reporting', 'B1-046 Reporting Verbs: Introduction'],
  sections: [
    { type: 'grammar', title: '1. Verbos que muestran actitud', html: `
<table class="t"><tr><th>Verbo</th><th>Patrón</th><th>Ejemplo</th></tr>
<tr><td>complain</td><td>complain (to sb) about sth / that</td><td><i>She <b>complained that</b> the soup was cold.</i></td></tr>
<tr><td>boast</td><td>boast about sth / that</td><td><i>He <b>boasted about</b> his new car.</i></td></tr>
<tr><td>beg</td><td>beg sb to do</td><td><i>The kids <b>begged</b> us <b>to stay</b> longer.</i></td></tr>
<tr><td>urge</td><td>urge sb to do</td><td><i>The doctor <b>urged</b> him <b>to stop</b> smoking.</i></td></tr>
<tr><td>joke</td><td>joke that / about</td><td><i>She <b>joked that</b> she needed a vacation from her vacation.</i></td></tr>
<tr><td>grumble</td><td>grumble about sth</td><td><i>He <b>grumbled about</b> the traffic all morning.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Lo que se insinúa y el modo', html: `
<table class="t"><tr><th>Expresión</th><th>Ejemplo</th></tr>
<tr><td>hint that</td><td><i>The boss <b>hinted that</b> there might be a bonus.</i> (dio una pista)</td></tr>
<tr><td>imply that</td><td><i>Are you <b>implying that</b> I'm lying?</i> (dar a entender)</td></tr>
<tr><td>make it clear that</td><td><i>She <b>made it clear that</b> she wasn't happy.</i></td></tr>
<tr><td>adverbio de modo</td><td><i>"Great job," he said <b>sarcastically</b>.</i> / <i>She <b>calmly</b> explained the rules.</i></td></tr></table>
<div class="card inner"><p><b>imply</b> (el hablante insinúa) ≠ <b>infer</b> (el oyente deduce): <i>He <b>implied</b> I was late; I <b>inferred</b> that he was annoyed.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'boast', es: 'presumir, alardear', sounds: 'BÓUST', ipa: 'ˈboʊst', ex: 'He always boasts about his grades.', exEs: 'Siempre presume de sus notas.', notes: 'Informal: brag.' },
      { en: 'beg', es: 'rogar, suplicar', sounds: 'BÉG', ipa: 'ˈbɛɡ', ex: 'She begged me not to tell anyone.', exEs: 'Me rogó que no se lo contara a nadie.', notes: '' },
      { en: 'urge', es: 'instar, exhortar', sounds: 'ÉRCH', ipa: 'ˈərdʒ', ex: 'Experts urge people to drink more water.', exEs: 'Los expertos instan a beber más agua.', notes: '' },
      { en: 'grumble', es: 'refunfuñar', sounds: 'GRÁM-bel', ipa: 'ˈɡrʌmbəl', ex: 'Stop grumbling and help me.', exEs: 'Deja de refunfuñar y ayúdame.', notes: '' },
      { en: 'hint', es: 'insinuar, dar una pista', sounds: 'JÍNT', ipa: 'ˈhɪnt', ex: 'She hinted that she wanted a dog.', exEs: 'Insinuó que quería un perro.', notes: '' },
      { en: 'imply', es: 'dar a entender', sounds: 'im-PLÁI', ipa: 'ɪmˈplaɪ', ex: 'What are you implying?', exEs: '¿Qué estás insinuando?', notes: '' },
      { en: 'infer', es: 'deducir', sounds: 'in-FÉR', ipa: 'ɪnˈfər', ex: 'I inferred that she was upset.', exEs: 'Deduje que estaba molesta.', notes: '' },
      { en: 'sarcastically', es: 'con sarcasmo', sounds: 'sar-KÁS-tik-li', ipa: 'sɑrˈkæstɪkli', ex: '"Wonderful," he said sarcastically.', exEs: '—Maravilloso —dijo con sarcasmo.', notes: '' },
      { en: 'proudly', es: 'con orgullo', sounds: 'PRÁUD-li', ipa: 'ˈpraʊdli', ex: 'She proudly showed us her diploma.', exEs: 'Nos mostró su diploma con orgullo.', notes: '' },
      { en: 'calmly', es: 'con calma', sounds: 'KÁAM-li', ipa: 'ˈkɑmli', ex: 'He calmly explained the problem.', exEs: 'Explicó el problema con calma.', notes: 'La l no suena.' },
      { en: 'sigh', es: 'suspirar', sounds: 'SÁI', ipa: 'ˈsaɪ', ex: '"I give up," she sighed.', exEs: '—Me rindo —suspiró.', notes: '' },
      { en: 'tone', es: 'tono', sounds: 'TÓUN', ipa: 'ˈtoʊn', ex: "I didn't like his tone.", exEs: 'No me gustó su tono.', notes: '' }
    ] },
    { type: 'pron', title: '4. La entonación cambia el significado', html: `<p>Una misma frase puede ser sincera o sarcástica según el tono. <i>Great job.</i> con voz alegre y subida = felicitación. <i>Gre-e-eat job.</i> más lento, alargado y con tono más bajo = sarcasmo. Al reportar, el adverbio (<i>sarcastically</i>) recoge ese tono. Practica <i>calmly</i> /ˈkɑmli/ (sin l) y <i>urge</i> /ˈərdʒ/.</p>`,
      items: [{ en: '"Wonderful," he said sarcastically.', ipa: 'ˈwʌndərfəl hi ˈsɛd sɑrˈkæstɪkli' }, { en: 'calmly', ipa: 'ˈkɑmli' }, { en: 'urge', ipa: 'ˈərdʒ' }, { en: 'She hinted that she wanted a dog.', ipa: 'ʃi ˈhɪntəd ðət ʃi ˈwɑntəd ə ˈdɔɡ' }] },
    { type: 'secrets', items: [
      { t: '"Take a hint"', d: '"Can\'t you take a hint?" significa "¿no captas la indirecta?". Muy usado cuando alguien no entiende que debe irse o callarse.' },
      { t: 'imply vs. infer', d: 'Incluso nativos los confunden. Recuerda: quien habla implies; quien escucha infers.' },
      { t: 'Verbos como said en novelas', d: 'Los escritores usan said casi siempre y reservan verbos como sighed, snapped o whispered para momentos importantes. Si los usas todo el tiempo, el texto suena exagerado.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: contando una cena familiar', lines: [
      { who: 'Bea', en: "How was dinner at your aunt's?", es: '¿Qué tal la cena en casa de tu tía?' },
      { who: 'Luis', en: "Ugh. My cousin boasted about his new job all night.", es: 'Uf. Mi primo presumió de su nuevo trabajo toda la noche.' },
      { who: 'Bea', en: "Classic. And your aunt?", es: 'Clásico. ¿Y tu tía?' },
      { who: 'Luis', en: "She hinted that I should find a girlfriend. Twice!", es: 'Insinuó que debería conseguir novia. ¡Dos veces!' },
      { who: 'Bea', en: "Ha! Did you say anything?", es: '¡Ja! ¿Dijiste algo?' },
      { who: 'Luis', en: "I just joked that I'm married to my work. My grandma begged me to visit more often, though. That was sweet.", es: 'Solo bromeé con que estoy casado con mi trabajo. Eso sí, mi abuela me rogó que la visitara más seguido. Eso fue tierno.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Please, please don\'t go!" → She ___ me not to go.', options: ['begged', 'boasted', 'hinted'], answer: 0, explain: 'beg = rogar.' },
    { type: 'mc', q: '"I\'m the best player on the team, obviously." → He ___ about being the best player.', options: ['boasted', 'urged', 'begged'], answer: 0, explain: 'boast = presumir.' },
    { type: 'mc', q: 'Quien escucha y saca una conclusión…', options: ['infers', 'implies', 'boasts'], answer: 0, explain: 'infer = deducir.' },
    { type: 'fill', q: 'The doctor ___ him to stop smoking. (instó)', answers: ['urged'], explain: 'urge sb to.' },
    { type: 'fill', q: 'She complained ___ the noise. (de)', answers: ['about', 'of'], explain: 'complain about.' },
    { type: 'fill', q: '"Great job," he said ___ . (con sarcasmo)', answers: ['sarcastically'], explain: 'sarcastically.' },
    { type: 'match', pairs: [['grumble', 'refunfuñar'], ['sigh', 'suspirar'], ['hint', 'insinuar'], ['tone', 'tono']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "My boss urged me apply for the job."', answers: ['My boss urged me to apply for the job.'], explain: 'urge + persona + to.' },
    { type: 'translate', dir: 'es-en', q: 'Me rogó que no se lo contara a nadie.', answers: ["She begged me not to tell anyone", "He begged me not to tell anyone", 'She begged me not to tell anybody', 'He begged me not to tell anybody'], explain: 'beg + not to.' },
    { type: 'speak', say: 'She made it clear that she was not happy.', es: 'Fuerza en CLEAR.' },
    { type: 'write', q: 'Cuenta una situación reciente (reunión, cena, clase) en 4 oraciones usando al menos tres verbos de actitud y un adverbio de modo.', model: "At the meeting, our manager calmly explained the new schedule. Carlos complained that he couldn't work on Saturdays. Then Ana joked that she would bring pizza to make it better. In the end, the manager urged everyone to send their questions by email.", checklist: ['Al menos 3 verbos de actitud', 'Un adverbio de modo', 'Patrones correctos (urge sb to, complain about/that…)'] }
  ],
  test: [
    { type: 'mc', q: 'The boss ___ that there might be a bonus, but didn\'t promise it.', options: ['hinted', 'begged', 'grumbled'], answer: 0, explain: 'hint = dar una pista.' },
    { type: 'mc', q: '"Are you implying that I\'m lying?" significa…', options: ['¿Estás insinuando que miento?', '¿Estás deduciendo que miento?', '¿Estás presumiendo que miento?'], answer: 0, explain: 'imply.' },
    { type: 'mc', q: 'He grumbled ___ the traffic all morning.', options: ['about', 'to', 'that about'], answer: 0, explain: 'grumble about.' },
    { type: 'mc', q: '"Can\'t you take a hint?" significa…', options: ['¿No captas la indirecta?', '¿Puedes darme una pista?', '¿No puedes tomar algo?'], answer: 0, explain: 'Expresión común.' },
    { type: 'listen', say: '"I give up," she sighed.', options: ['"I give up," she sighed.', '"I give up," she said.', '"I gave up," she sighed.'], answer: 0, explain: 'give up … sighed.' },
    { type: 'fill', q: 'She ___ that she needed a vacation from her vacation. (bromeó)', answers: ['joked'], explain: 'joke that.' },
    { type: 'fill', q: 'He ___ explained the problem. (con calma)', answers: ['calmly'], explain: 'calmly.' },
    { type: 'fix', q: 'Corrige: "He boasted that about his new car."', answers: ['He boasted about his new car.', 'He boasted that he had a new car.'], explain: 'boast about / that.' },
    { type: 'translate', dir: 'es-en', q: 'Ella dejó claro que no estaba contenta.', answers: ['She made it clear that she was not happy', "She made it clear that she wasn't happy", "She made it clear she wasn't happy", 'She made it clear she was not happy'], explain: 'make it clear that.' },
    { type: 'order', words: ['begged', 'The', 'kids', 'us', 'to', 'stay'], answer: 'The kids begged us to stay', explain: 'beg sb to.' }
  ],
  summary: {
    rules: ['complain/boast/grumble about; joke/hint/imply that.', 'beg/urge + persona + to.', 'Adverbios de modo: angrily, calmly, sarcastically.'],
    avoid: ['Confundir imply e infer.', 'urge/beg sin to.', 'Usar verbos dramáticos en cada línea.'],
    remember: 'Reporta también el tono, no solo las palabras.'
  },
  sources: [
    { name: 'Wikipedia — Implicature', url: 'https://en.wikipedia.org/wiki/Implicature' },
    { name: 'Wikipedia — Sarcasm', url: 'https://en.wikipedia.org/wiki/Sarcasm' }
  ],
  verification: 'La idea de que se comunica más de lo que se dice literalmente (implicatura) revisada con el artículo correspondiente; el papel de la entonación en el sarcasmo con el artículo Sarcasm. Patrones de cada verbo (beg/urge sb to, boast about…) y la distinción imply/infer siguen diccionarios de aprendizaje (no verificados con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
