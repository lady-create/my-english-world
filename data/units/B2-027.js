export default {
  id: 'B2-027',
  objective: 'Entender y usar el lenguaje de reporte típico de las noticias: atribución (said, according to, told reporters), titulares, verbos neutrales y valorativos, y el "presente de titular".',
  learn: [
    'Atribución: …, police said. / …, according to officials. / The minister told reporters that…',
    'Verbos neutrales (say, state, report) vs. valorativos (claim, admit, insist, reveal).',
    'Titulares: presente simple para el pasado (Mayor Opens Bridge), to + verbo para el futuro (President to Visit Peru), sin artículos ni be.',
    'Fuentes vagas: sources close to…, a spokesperson for…, officials, eyewitnesses.'
  ],
  realLife: 'Para leer noticias en inglés, entender titulares rápidos y detectar si un periodista es neutral o toma partido.',
  prereq: ['B2-023 Impersonal Reporting', 'B2-022 Reporting Opinions', 'B2-011 It Is Said That...'],
  sections: [
    { type: 'grammar', title: '1. El idioma de los titulares', html: `
<table class="t"><tr><th>Titular</th><th>Significado completo</th></tr>
<tr><td><i>Mayor <b>Opens</b> New Bridge</i></td><td>The mayor <b>has opened / opened</b> a new bridge.</td></tr>
<tr><td><i>Minister <b>to Resign</b></i></td><td>The minister <b>is going to</b> resign.</td></tr>
<tr><td><i>Three <b>Injured</b> in Crash</i></td><td>Three people <b>were injured</b> in a crash.</td></tr>
<tr><td><i>Prices <b>Rise</b> Again</i></td><td>Prices <b>have risen</b> again.</td></tr></table>
<div class="card inner"><p>Regla rápida de titulares: <b>presente</b> = pasado reciente; <b>to + verbo</b> = futuro; <b>participio solo</b> = pasiva; sin <i>a/the</i> ni <i>is/are</i>. También se usan palabras cortas: <i>bid</i> (intento), <i>vow</i> (prometer), <i>slam</i> (criticar duramente), <i>probe</i> (investigación).</p></div>` },
    { type: 'grammar', title: '2. Atribución en el cuerpo de la noticia', html: `
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>…, + fuente + said.</td><td><i>"The road will reopen on Monday," <b>a police spokesperson said</b>.</i></td></tr>
<tr><td>told reporters / told [medio]</td><td><i>The coach <b>told reporters</b> he was proud of the team.</i></td></tr>
<tr><td>according to</td><td><i>Ten people were rescued, <b>according to</b> firefighters.</i></td></tr>
<tr><td>fuente anónima</td><td><i><b>Sources close to</b> the singer say she is fine.</i></td></tr></table>
<div class="card inner"><p><b>Neutral vs. valorativo:</b> <i>The company <b>said</b> it was not responsible</i> (neutral). <i>The company <b>claimed</b> it was not responsible</i> (insinúa duda). <i>The company <b>admitted</b> it was responsible</i> (reconoce algo negativo). <i>The report <b>revealed</b> that…</i> (sale a la luz algo oculto).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario periodístico', items: [
      { en: 'headline', es: 'titular', sounds: 'JÉD-lain', ipa: 'ˈhɛdˌlaɪn', ex: 'Did you see the headline?', exEs: '¿Viste el titular?', notes: '' },
      { en: 'spokesperson', es: 'portavoz, vocero', sounds: 'SPÓUKS-per-son', ipa: 'ˈspoʊksˌpərsən', ex: 'A spokesperson for the airline said…', exEs: 'Un vocero de la aerolínea dijo…', notes: '' },
      { en: 'official', es: 'funcionario, autoridad', sounds: 'o-FÍ-shal', ipa: 'əˈfɪʃəl', ex: 'Officials confirmed the news.', exEs: 'Las autoridades confirmaron la noticia.', notes: '' },
      { en: 'eyewitness', es: 'testigo presencial', sounds: 'ÁI-uit-nes', ipa: 'ˈaɪˌwɪtnəs', ex: 'Eyewitnesses described a loud noise.', exEs: 'Testigos presenciales describieron un fuerte ruido.', notes: '' },
      { en: 'state', es: 'declarar, afirmar', sounds: 'STÉIT', ipa: 'ˈsteɪt', ex: 'The report states that…', exEs: 'El informe afirma que…', notes: '' },
      { en: 'reveal', es: 'revelar', sounds: 'ri-VÍIL', ipa: 'rɪˈvil', ex: 'The study revealed a problem.', exEs: 'El estudio reveló un problema.', notes: '' },
      { en: 'vow', es: 'prometer, jurar (titulares)', sounds: 'VÁU', ipa: 'ˈvaʊ', ex: 'Mayor Vows to Fix Roads', exEs: 'Alcalde promete arreglar las pistas', notes: '' },
      { en: 'slam', es: 'criticar duramente (titulares)', sounds: 'SLÁM', ipa: 'ˈslæm', ex: 'Fans Slam New Kit', exEs: 'Hinchas critican duramente la nueva camiseta', notes: '' },
      { en: 'probe', es: 'investigación (titulares)', sounds: 'PRÓUB', ipa: 'ˈproʊb', ex: 'Police Launch Probe', exEs: 'La policía abre una investigación', notes: '' },
      { en: 'bid', es: 'intento, oferta (titulares)', sounds: 'BÍD', ipa: 'ˈbɪd', ex: 'City in Bid to Host Games', exEs: 'La ciudad intenta ser sede de los juegos', notes: '' },
      { en: 'unconfirmed', es: 'no confirmado', sounds: 'an-kon-FÉRMD', ipa: 'ˌʌnkənˈfərmd', ex: 'There are unconfirmed reports of…', exEs: 'Hay informes no confirmados de…', notes: '' },
      { en: 'press conference', es: 'conferencia de prensa', sounds: 'PRÉS kon-fe-rens', ipa: 'ˈprɛs ˌkɑnfərəns', ex: 'She spoke at a press conference.', exEs: 'Habló en una conferencia de prensa.', notes: '' }
    ] },
    { type: 'pron', title: '4. Leer titulares en voz alta', html: `<p>Los titulares se leen con fuerza en casi todas las palabras porque no tienen palabras débiles: <i><b>MA</b>yor <b>O</b>pens <b>NEW</b> <b>BRIDGE</b></i>. Atención a <i>spokesperson</i> /ˈspoʊksˌpərsən/ y <i>eyewitness</i> /ˈaɪˌwɪtnəs/ (fuerza en la primera parte).</p>`,
      items: [{ en: 'Mayor Opens New Bridge', ipa: 'ˈmeɪər ˈoʊpənz ˈnu ˈbrɪdʒ' }, { en: 'spokesperson', ipa: 'ˈspoʊksˌpərsən' }, { en: 'eyewitness', ipa: 'ˈaɪˌwɪtnəs' }, { en: 'The coach told reporters he was proud.', ipa: 'ðə ˈkoʊtʃ ˈtoʊld rɪˈpɔrtərz hi wəz ˈpraʊd' }] },
    { type: 'secrets', items: [
      { t: 'El verbo delata la postura', d: 'Si un periódico escribe "the minister claimed" en lugar de "the minister said", está sugiriendo que no le cree del todo. Lee los verbos con atención.' },
      { t: 'Titulares ambiguos', d: 'Al quitar artículos y verbos, algunos titulares se vuelven ambiguos o graciosos. Si no lo entiendes, lee la primera oración: ahí está la información completa.' },
      { t: 'Atribución al final', d: 'En inglés periodístico la fuente suele ir al final: "…, police said." En español solemos ponerla al principio ("La policía informó que…").' }
    ] },
    { type: 'text', title: '5. Lectura: una noticia (ficticia)', html: `<p><b>Mountain Road to Reopen After Landslide</b></p>
<p>The main road to San Isidro, a small fictional town in the Andes, will reopen on Monday, officials said yesterday. The road was closed last week after heavy rain caused a landslide.</p>
<p>"Our teams have worked day and night," a spokesperson for the transport department told reporters. According to eyewitnesses, several cars were trapped for hours, but nobody was seriously injured.</p>
<p>Local business owners claim that they lost thousands of soles during the closure. The department admitted that the warning system had failed and vowed to improve it before the next rainy season.</p>` },
    { type: 'dialogue', title: '6. Ejemplo real: comentando la noticia', lines: [
      { who: 'Inés', en: "Did you see the headline? 'Mountain Road to Reopen'.", es: '¿Viste el titular? "Carretera de montaña volverá a abrir".' },
      { who: 'Raúl', en: "Yes, officials said it'll open on Monday.", es: 'Sí, las autoridades dijeron que abrirá el lunes.' },
      { who: 'Inés', en: "And the department admitted that the warning system had failed.", es: 'Y el departamento admitió que el sistema de alerta había fallado.' },
      { who: 'Raúl', en: "Interesting. They didn't just say it; they admitted it.", es: 'Interesante. No solo lo dijeron; lo admitieron.' },
      { who: 'Inés', en: "The shop owners claim they lost a lot of money.", es: 'Los dueños de tiendas afirman que perdieron mucho dinero.' },
      { who: 'Raúl', en: "'Claim'… so the newspaper isn't sure about that part.", es: '"Afirman"… o sea que el periódico no está seguro de esa parte.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Titular "Minister to Resign" significa…', options: ['El ministro va a renunciar.', 'El ministro renunció hace años.', 'El ministro quiere un trabajo.'], answer: 0, explain: 'to + verbo = futuro.' },
    { type: 'mc', q: 'Titular "Three Injured in Crash" significa…', options: ['Tres personas resultaron heridas en un choque.', 'Tres personas chocaron a propósito.', 'Habrá tres heridos.'], answer: 0, explain: 'Participio = pasiva.' },
    { type: 'mc', q: '¿Qué verbo es neutral?', options: ['said', 'claimed', 'admitted'], answer: 0, explain: 'say = neutral.' },
    { type: 'fill', q: 'The coach ___ reporters he was proud of the team.', answers: ['told'], explain: 'told reporters.' },
    { type: 'fill', q: 'Ten people were rescued, ___ to firefighters.', answers: ['according'], explain: 'according to.' },
    { type: 'fill', q: 'A ___ for the airline said flights were delayed. (vocero)', answers: ['spokesperson', 'spokesman', 'spokeswoman'], explain: 'spokesperson.' },
    { type: 'match', pairs: [['probe', 'investigación'], ['vow', 'prometer'], ['slam', 'criticar duramente'], ['bid', 'intento']], explain: 'Palabras de titulares.' },
    { type: 'mc', local: true, q: 'Según la noticia, ¿por qué se cerró la carretera?', options: ['Por un derrumbe causado por lluvias.', 'Por una protesta.', 'Por obras de ampliación.'], answer: 0, explain: '"heavy rain caused a landslide".' },
    { type: 'mc', local: true, q: '¿Qué admitió el departamento de transporte?', options: ['Que el sistema de alerta había fallado.', 'Que los negocios perdieron dinero.', 'Que hubo heridos graves.'], answer: 0, explain: '"admitted that the warning system had failed".' },
    { type: 'translate', dir: 'en-es', q: 'Mayor Vows to Fix Roads', answers: ['Alcalde promete arreglar las pistas', 'El alcalde promete arreglar las pistas', 'Alcalde promete arreglar las calles', 'El alcalde promete arreglar las calles', 'Alcalde promete arreglar las carreteras', 'El alcalde promete arreglar las carreteras', 'Alcaldesa promete arreglar las calles', 'La alcaldesa promete arreglar las calles'], explain: 'vow = prometer.' },
    { type: 'speak', say: 'The road will reopen on Monday, officials said.', es: 'Atribución al final.' },
    { type: 'write', q: 'Escribe un titular y una noticia corta (3 oraciones) sobre un hecho inventado en tu ciudad. Usa una atribución con said, una con according to y un verbo valorativo (claim, admit o reveal).', model: "City Park to Close for Repairs\nThe central park will close for three months, officials said on Tuesday. According to the city council, the playground is unsafe. Some neighbors claim the repairs are unnecessary.", checklist: ['Titular con estilo de titular (sin artículos, presente o to + verbo)', 'Atribución con said', 'according to', 'Un verbo valorativo'] }
  ],
  test: [
    { type: 'mc', q: 'Titular "Prices Rise Again" se refiere a…', options: ['algo que ya pasó recientemente', 'algo que pasará en diez años', 'una opinión'], answer: 0, explain: 'Presente de titular = pasado reciente.' },
    { type: 'mc', q: '"The report revealed that…" sugiere que…', options: ['salió a la luz algo que estaba oculto', 'el informe es falso', 'el informe pide algo'], answer: 0, explain: 'reveal.' },
    { type: 'mc', q: '"The company claimed it was not responsible." El periodista…', options: ['insinúa duda', 'confirma que es verdad', 'es totalmente neutral'], answer: 0, explain: 'claim = distancia.' },
    { type: 'mc', q: 'En inglés periodístico, la fuente ("police said") suele ir…', options: ['al final de la oración', 'siempre al principio', 'en el titular'], answer: 0, explain: 'Atribución al final.' },
    { type: 'listen', say: 'Officials confirmed the news at a press conference.', options: ['Officials confirmed the news at a press conference.', 'Officials denied the news at a press conference.', 'Officials confirmed the news at a press release.'], answer: 0, explain: 'confirmed … press conference.' },
    { type: 'fill', q: 'There are ___ reports of a fire downtown. (no confirmados)', answers: ['unconfirmed'], explain: 'unconfirmed.' },
    { type: 'fill', q: '___ described a loud noise before the crash. (testigos presenciales)', answers: ['Eyewitnesses', 'Witnesses'], explain: 'eyewitnesses.' },
    { type: 'fix', q: 'Desarrolla el titular "Police Launch Probe" en una oración completa.', answers: ['The police have launched an investigation.', 'The police have launched a probe.', 'Police have launched an investigation.', 'The police launched an investigation.', 'Police have launched a probe.', 'The police launched a probe.'], explain: 'Presente de titular → present perfect / pasado.' },
    { type: 'translate', dir: 'es-en', q: 'Las autoridades confirmaron la noticia.', answers: ['Officials confirmed the news', 'The authorities confirmed the news'], explain: 'officials / authorities.' },
    { type: 'order', words: ['reopen', 'Road', 'to', 'Monday', 'on'], answer: 'Road to reopen on Monday', explain: 'Titular: to + verbo = futuro.' }
  ],
  summary: {
    rules: ['Titulares: presente = pasado; to + verbo = futuro; participio = pasiva.', 'Atribución: …, police said / according to / told reporters.', 'say/state = neutral; claim/admit/reveal = valorativos.'],
    avoid: ['Leer titulares como presente literal.', 'Ignorar el verbo de reporte.', 'Presentar rumores sin atribución.'],
    remember: 'El verbo de reporte muestra la postura del periodista.'
  },
  sources: [
    { name: 'Wikipedia — Headline', url: 'https://en.wikipedia.org/wiki/Headline' },
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' }
  ],
  verification: 'Rasgos de los titulares (presente simple, to + verbo para el futuro, omisión de artículos y de be, palabras cortas como slam, probe y bid) revisados con el artículo Headline; estilo indirecto con el artículo correspondiente. vow como palabra de titular y los matices de claim/admit siguen el uso periodístico estándar (no verificados con enlace). Pueblo, carretera y noticia ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
