export default {
  id: 'B2-032',
  objective: 'Usar whom correctamente (objeto en contextos formales) y saber cuándo who es la opción natural.',
  learn: [
    'who = sujeto: The woman who called me… (ella llamó).',
    'whom = objeto, formal: The candidate whom we interviewed… (lo entrevistamos). En conversación: who o nada.',
    'Siempre whom después de preposición: to whom, with whom, for whom.',
    'Truco: si puedes responder con him/her/them → whom; con he/she/they → who.'
  ],
  realLife: 'Para escribir correos y cartas formales, textos académicos y entender textos escritos y fórmulas fijas ("To whom it may concern").',
  prereq: ['B2-031 Prepositions in Relative Clauses', 'B1-051 Who, Which, That', 'B1-055 Leaving Out the Relative Pronoun'],
  sections: [
    { type: 'grammar', title: '1. who vs. whom', html: `
<table class="t"><tr><th>Función</th><th>Formal</th><th>Conversación</th></tr>
<tr><td>Sujeto</td><td><i>The man <b>who</b> lives next door…</i></td><td><i>The man <b>who</b> lives next door…</i></td></tr>
<tr><td>Objeto</td><td><i>The man <b>whom</b> I met…</i></td><td><i>The man <b>(who)</b> I met…</i></td></tr>
<tr><td>Tras preposición</td><td><i>The man <b>to whom</b> I spoke…</i></td><td><i>The man <b>(who)</b> I spoke <b>to</b>…</i></td></tr>
<tr><td>Pregunta (objeto)</td><td><i><b>Whom</b> did you invite?</i></td><td><i><b>Who</b> did you invite?</i></td></tr></table>
<div class="card inner"><p><b>Truco he/him:</b> <i>___ did you see?</i> → <i>I saw <b>him</b></i> → <b>whom</b> (formal). <i>___ called you?</i> → <i><b>He</b> called me</i> → <b>who</b>.</p></div>` },
    { type: 'grammar', title: '2. Dónde sigue vivo whom', html: `
<table class="t"><tr><th>Contexto</th><th>Ejemplo</th></tr>
<tr><td>Fórmula de carta</td><td><i><b>To whom it may concern</b>,</i> (A quien corresponda)</td></tr>
<tr><td>Cuantificadores</td><td><i>200 people attended, <b>many of whom</b> were students.</i></td></tr>
<tr><td>Textos formales</td><td><i>The author, <b>whom</b> critics admire, has written a new novel.</i></td></tr>
<tr><td>Expresiones fijas</td><td><i>For <b>whom</b> the bell tolls</i> (título literario)</td></tr></table>
<div class="card inner"><p><b>Error de "hipercorrección":</b> ✗ <i>The person whom I think is responsible…</i> Aquí la persona <b>es</b> responsable (sujeto) → ✓ <i>who I think is responsible</i>. "I think" es solo un inciso.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'to whom it may concern', es: 'a quien corresponda', sounds: 'tu JÚUM it mei kon-SÉRN', ipa: 'tə ˈhum ɪt meɪ kənˈsərn', ex: 'To whom it may concern, I am writing to…', exEs: 'A quien corresponda: le escribo para…', notes: 'Fórmula de carta.' },
      { en: 'candidate', es: 'candidato', sounds: 'KÁN-di-deit', ipa: 'ˈkændəˌdeɪt', ex: 'The candidate whom we chose starts Monday.', exEs: 'El candidato que elegimos empieza el lunes.', notes: '' },
      { en: 'recipient', es: 'destinatario', sounds: 'ri-SÍ-pi-ent', ipa: 'rɪˈsɪpiənt', ex: 'The recipient to whom the letter was sent…', exEs: 'El destinatario al que se envió la carta…', notes: '' },
      { en: 'attend', es: 'asistir a', sounds: 'a-TÉND', ipa: 'əˈtɛnd', ex: '300 people attended, most of whom were young.', exEs: 'Asistieron 300 personas, la mayoría jóvenes.', notes: '' },
      { en: 'admire', es: 'admirar', sounds: 'ad-MÁIR', ipa: 'ədˈmaɪər', ex: 'She is a writer whom I admire.', exEs: 'Es una escritora a quien admiro.', notes: '' },
      { en: 'nominate', es: 'nominar, proponer', sounds: 'NÓ-mi-neit', ipa: 'ˈnɑməˌneɪt', ex: 'The person whom they nominated declined.', exEs: 'La persona que nominaron rechazó.', notes: '' },
      { en: 'responsible', es: 'responsable', sounds: 'ris-PÓN-si-bel', ipa: 'rɪˈspɑnsəbəl', ex: 'Who is responsible for this?', exEs: '¿Quién es responsable de esto?', notes: '' },
      { en: 'hire', es: 'contratar', sounds: 'JÁIR', ipa: 'ˈhaɪər', ex: 'The engineer whom we hired is excellent.', exEs: 'La ingeniera que contratamos es excelente.', notes: '' },
      { en: 'interview', es: 'entrevistar', sounds: 'ÍN-ter-viu', ipa: 'ˈɪntərˌvju', ex: 'Whom did you interview?', exEs: '¿A quién entrevistaste?', notes: 'Muy formal; normal: Who did you interview?' },
      { en: 'formal', es: 'formal', sounds: 'FÓR-mal', ipa: 'ˈfɔrməl', ex: 'Whom is formal English.', exEs: 'Whom es inglés formal.', notes: '' },
      { en: 'old-fashioned', es: 'anticuado', sounds: 'ould-FÁ-shond', ipa: 'ˌoʊld ˈfæʃənd', ex: 'Whom sounds old-fashioned in conversation.', exEs: 'Whom suena anticuado en una conversación.', notes: '' },
      { en: 'dedicate', es: 'dedicar', sounds: 'DÉ-di-keit', ipa: 'ˈdɛdəˌkeɪt', ex: 'The person to whom the book is dedicated…', exEs: 'La persona a quien está dedicado el libro…', notes: '' }
    ] },
    { type: 'pron', title: '4. who y whom', html: `<p><i>who</i> /hu/ y <i>whom</i> /hum/: la <b>w</b> no suena; empiezan con /h/. Solo se diferencian por la <b>m</b> final, así que pronúnciala claramente: "JÚUM". En <i>to whom</i>, <i>to</i> es débil: /tə ˈhum/.</p>`,
      items: [{ en: 'whom', ipa: 'ˈhum' }, { en: 'To whom it may concern', ipa: 'tə ˈhum ɪt meɪ kənˈsərn' }, { en: 'many of whom were students', ipa: 'ˈmɛni əv ˈhum wər ˈstudənts' }, { en: 'recipient', ipa: 'rɪˈsɪpiənt' }] },
    { type: 'secrets', items: [
      { t: 'Whom está en retirada', d: 'En el inglés hablado actual, whom se usa poco, salvo tras preposición. Si dices "Whom did you see?" en una fiesta, sonará muy formal o gracioso.' },
      { t: 'Mejor who que un whom mal puesto', d: 'Un whom donde va who (hipercorrección) se nota más que un who donde podría ir whom. Si dudas en conversación, usa who.' },
      { t: '"To whom it may concern" se está quedando antigua', d: 'Muchas empresas prefieren hoy "Dear Hiring Manager" o el nombre de la persona. Úsala solo si no sabes a quién escribir.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: revisando una carta de recomendación', lines: [
      { who: 'Laura', en: "Can you check my recommendation letter? I'm not sure about 'who' and 'whom'.", es: '¿Puedes revisar mi carta de recomendación? No estoy segura de "who" y "whom".' },
      { who: 'Diego', en: "Sure. 'Martín is a student whom I have taught for two years.' That's correct.", es: 'Claro. "Martín es un alumno a quien he enseñado durante dos años". Eso está bien.' },
      { who: 'Laura', en: "And here: 'a student whom I believe is very talented'?", es: '¿Y aquí: "un alumno quien creo es muy talentoso"?' },
      { who: 'Diego', en: "That one should be 'who'. He IS talented, so it's the subject. 'I believe' is extra.", es: 'Esa debería ser "who". Él ES talentoso, así que es sujeto. "I believe" es un inciso.' },
      { who: 'Laura', en: "Got it. And the beginning, 'To whom it may concern'?", es: 'Entendido. ¿Y el inicio, "To whom it may concern"?' },
      { who: 'Diego', en: "Fine, but if you know the name of the person, use 'Dear Dr. Salas' instead.", es: 'Está bien, pero si sabes el nombre de la persona, usa "Dear Dr. Salas".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The engineer ___ we hired is excellent. (formal)', options: ['whom', 'who she', 'whose'], answer: 0, explain: 'Objeto → whom.' },
    { type: 'mc', q: 'The woman ___ lives next door is a pilot.', options: ['who', 'whom', 'to whom'], answer: 0, explain: 'Sujeto → who.' },
    { type: 'mc', q: '300 people attended, many of ___ were students.', options: ['whom', 'who', 'them'], answer: 0, explain: 'many of whom.' },
    { type: 'fill', q: 'To ___ it may concern,', answers: ['whom'], explain: 'Fórmula fija.' },
    { type: 'fill', q: 'The person to ___ the book is dedicated is my mother.', answers: ['whom'], explain: 'Preposición + whom.' },
    { type: 'fill', q: 'She is a writer whom I ___ . (admiro)', answers: ['admire'], explain: 'admire.' },
    { type: 'match', pairs: [['recipient', 'destinatario'], ['candidate', 'candidato'], ['hire', 'contratar'], ['old-fashioned', 'anticuado']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "He is the student whom I think will win."', answers: ['He is the student who I think will win.', 'He is the student who will win, I think.'], explain: 'Sujeto de "will win" → who.' },
    { type: 'translate', dir: 'es-en', q: 'La persona con quien hablé fue muy amable. (formal)', answers: ['The person with whom I spoke was very kind', 'The person to whom I spoke was very kind', 'The person with whom I talked was very kind', 'The person to whom I talked was very kind'], explain: 'with/to whom.' },
    { type: 'speak', say: 'To whom it may concern.', es: '"tə JÚUM".' },
    { type: 'write', q: 'Escribe el inicio de una carta formal de recomendación (3 oraciones) usando whom al menos dos veces correctamente (una tras preposición).', model: "To whom it may concern,\nI am pleased to recommend Ana Torres, a student whom I have taught for three years. She is one of the most responsible people with whom I have worked.", checklist: ['To whom it may concern', 'whom como objeto', 'Preposición + whom'] }
  ],
  test: [
    { type: 'mc', q: '___ did you invite to the wedding? (conversación)', options: ['Who', 'To whom', 'Whose'], answer: 0, explain: 'En conversación: who.' },
    { type: 'mc', q: 'Truco: "___ called you?" → "He called me." Entonces…', options: ['who', 'whom'], answer: 0, explain: 'he → who.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['The man to whom I spoke was kind.', 'The man to who I spoke was kind.', 'The man whom spoke to me was kind.'], answer: 0, explain: 'Preposición + whom.' },
    { type: 'mc', q: '"Whom did you see at the party?" en una fiesta suena…', options: ['muy formal', 'normal y relajado', 'incorrecto'], answer: 0, explain: 'Whom es formal.' },
    { type: 'listen', say: 'She is a writer whom I admire.', options: ['She is a writer whom I admire.', 'She is a writer who admires me.', 'She is a writer whose work I admire.'], answer: 0, explain: 'whom I admire.' },
    { type: 'fill', q: 'The candidate ___ we interviewed starts Monday. (formal)', answers: ['whom'], explain: 'Objeto.' },
    { type: 'fill', q: 'I have two brothers, both of ___ are engineers.', answers: ['whom'], explain: 'both of whom.' },
    { type: 'fix', q: 'Corrige: "The teacher whom helped me was Mr. Ruiz."', answers: ['The teacher who helped me was Mr. Ruiz.', 'The teacher that helped me was Mr. Ruiz.'], explain: 'Sujeto → who.' },
    { type: 'translate', dir: 'es-en', q: 'Asistieron 300 personas, la mayoría de las cuales eran jóvenes.', answers: ['300 people attended, most of whom were young', 'Three hundred people attended, most of whom were young'], explain: 'most of whom.' },
    { type: 'order', words: ['whom', 'The', 'candidate', 'we', 'chose', 'is', 'here'], answer: 'The candidate whom we chose is here', explain: 'whom = objeto.' }
  ],
  summary: {
    rules: ['who = sujeto; whom = objeto (formal).', 'Preposición + whom siempre.', 'many/most/both of whom.'],
    avoid: ['to who.', 'whom como sujeto ("whom I think is…").', 'whom en conversación relajada.'],
    remember: 'he → who; him → whom.'
  },
  sources: [
    { name: 'Wikipedia — Who (pronoun)', url: 'https://en.wikipedia.org/wiki/Who_(pronoun)' },
    { name: 'Wikipedia — English relative clauses', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' }
  ],
  verification: 'Uso de whom como objeto y tras preposición revisado con el artículo sobre oraciones relativas; declive de whom e hipercorrección, con el artículo Who (pronoun). La fórmula To whom it may concern es estándar en cartas (no verificada con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
