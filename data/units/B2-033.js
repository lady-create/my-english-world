export default {
  id: 'B2-033',
  objective: 'Usar which para comentar toda una oración anterior (He was late, which annoyed me) y distinguirlo de what y that.',
  learn: [
    'which puede referirse a toda la idea anterior, no a un sustantivo: She passed the exam, which surprised everyone.',
    'Siempre va después de coma y es una cláusula no definitoria (información extra).',
    'Nunca that ni what en este uso: ✗ He lied, that made me angry. ✗ He lied, what made me angry.',
    'Expresiones útiles: which is why…, which means (that)…, which was a relief / a shame, in which case…'
  ],
  realLife: 'Para comentar y valorar lo que pasó al contar historias, escribir opiniones o explicar consecuencias.',
  prereq: ['B1-054 Non-defining Relative Clauses', 'B1-056 Commas in Relative Clauses', 'B2-031 Prepositions in Relative Clauses'],
  sections: [
    { type: 'grammar', title: '1. which = "lo cual, lo que"', html: `
<table class="t"><tr><th>Oración</th><th>¿A qué se refiere which?</th></tr>
<tr><td><i>I bought a new phone, <b>which</b> is very fast.</i></td><td>al teléfono (sustantivo)</td></tr>
<tr><td><i>The train was late, <b>which</b> meant we missed the concert.</i></td><td>a toda la idea: el tren llegó tarde</td></tr>
<tr><td><i>She didn't call, <b>which</b> was strange.</i></td><td>a que no llamó</td></tr>
<tr><td><i>They offered me the job, <b>which</b> I accepted immediately.</i></td><td>a la oferta completa</td></tr></table>
<div class="card inner"><p>En español decimos "<b>lo cual</b>" o "<b>lo que</b>": <i>Llegó tarde, lo cual me molestó</i> → <i>He arrived late, <b>which</b> annoyed me.</i> ¡No traduzcas "lo que" por <i>what</i> aquí!</p></div>` },
    { type: 'grammar', title: '2. Expresiones frecuentes', html: `
<table class="t"><tr><th>Expresión</th><th>Ejemplo</th></tr>
<tr><td>, which is why…</td><td><i>I was tired, <b>which is why</b> I went to bed early.</i></td></tr>
<tr><td>, which means (that)…</td><td><i>The store is closed, <b>which means</b> we'll have to come back.</i></td></tr>
<tr><td>, which was a relief / a shame / a surprise</td><td><i>Nobody was hurt, <b>which was a relief</b>.</i></td></tr>
<tr><td>, in which case…</td><td><i>It might rain, <b>in which case</b> we'll stay home.</i></td></tr></table>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>He forgot my birthday, what made me sad.</i></td><td><i>…, <b>which</b> made me sad.</i></td></tr>
<tr><td><i>He forgot my birthday which made me sad.</i> (sin coma)</td><td><i>He forgot my birthday<b>,</b> which made me sad.</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'annoy', es: 'molestar, fastidiar', sounds: 'a-NÓI', ipa: 'əˈnɔɪ', ex: 'He was late, which annoyed me.', exEs: 'Llegó tarde, lo cual me fastidió.', notes: '' },
      { en: 'relief', es: 'alivio', sounds: 'ri-LÍIF', ipa: 'rɪˈlif', ex: 'Nobody was hurt, which was a relief.', exEs: 'Nadie salió herido, lo cual fue un alivio.', notes: '' },
      { en: 'surprise', es: 'sorprender; sorpresa', sounds: 'ser-PRÁIZ', ipa: 'sərˈpraɪz', ex: 'She won, which surprised everyone.', exEs: 'Ganó, lo cual sorprendió a todos.', notes: '' },
      { en: 'which is why', es: 'por eso', sounds: 'uich is UÁI', ipa: 'ˈwɪtʃ ɪz ˈwaɪ', ex: 'I was sick, which is why I didn\'t come.', exEs: 'Estaba enfermo, por eso no vine.', notes: '' },
      { en: 'in which case', es: 'en cuyo caso', sounds: 'in uich KÉIS', ipa: 'ɪn ˈwɪtʃ ˈkeɪs', ex: 'It may rain, in which case we\'ll stay in.', exEs: 'Puede que llueva, en cuyo caso nos quedaremos.', notes: '' },
      { en: 'embarrassing', es: 'vergonzoso', sounds: 'em-BÉ-ra-sing', ipa: 'ɪmˈbɛrəsɪŋ', ex: 'I fell on stage, which was embarrassing.', exEs: 'Me caí en el escenario, lo cual fue vergonzoso.', notes: '' },
      { en: 'unfair', es: 'injusto', sounds: 'an-FÉR', ipa: 'ʌnˈfɛr', ex: 'They didn\'t pay us, which is unfair.', exEs: 'No nos pagaron, lo cual es injusto.', notes: '' },
      { en: 'upset', es: 'disgustar; disgustado', sounds: 'ap-SÉT', ipa: 'ʌpˈsɛt', ex: 'He didn\'t call, which upset her.', exEs: 'No llamó, lo cual la disgustó.', notes: '' },
      { en: 'cancel', es: 'cancelar', sounds: 'KÁN-sel', ipa: 'ˈkænsəl', ex: 'They canceled the flight, which meant we stayed another night.', exEs: 'Cancelaron el vuelo, lo que significó quedarnos otra noche.', notes: '' },
      { en: 'make sense', es: 'tener sentido', sounds: 'meik SÉNS', ipa: 'ˈmeɪk ˈsɛns', ex: 'She left early, which makes sense.', exEs: 'Se fue temprano, lo cual tiene sentido.', notes: '' },
      { en: 'turn out', es: 'resultar', sounds: 'tern ÁUT', ipa: 'ˌtərn ˈaʊt', ex: 'It turned out to be free, which was great.', exEs: 'Resultó ser gratis, lo cual fue genial.', notes: '' },
      { en: 'typical', es: 'típico', sounds: 'TÍ-pi-kal', ipa: 'ˈtɪpɪkəl', ex: 'He forgot again, which is typical.', exEs: 'Se olvidó otra vez, lo cual es típico.', notes: '' }
    ] },
    { type: 'pron', title: '4. La pausa antes de which', html: `<p>La coma se oye: haz una breve pausa y baja un poco la voz para el comentario: <i>She passed the exam ↘ | which surprised everyone ↘.</i> <i>which</i> /wɪtʃ/ suena igual que <i>witch</i> (bruja).</p>`,
      items: [{ en: 'She passed the exam, which surprised everyone.', ipa: 'ʃi ˈpæst ði ɪɡˈzæm ˈwɪtʃ sərˈpraɪzd ˈɛvriˌwʌn' }, { en: 'Nobody was hurt, which was a relief.', ipa: 'ˈnoʊˌbɑdi wəz ˈhərt ˈwɪtʃ wəz ə rɪˈlif' }, { en: 'which', ipa: 'ˈwɪtʃ' }, { en: 'embarrassing', ipa: 'ɪmˈbɛrəsɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'El error de "lo que = what"', d: 'Los hispanohablantes dicen mucho "…, what was great". Recuerda: si comenta lo anterior y va tras coma, es which.' },
      { t: 'Muy útil en conversación', d: '"…, which was weird" o "…, which is fair" son formas naturales de añadir tu opinión al final de una historia.' },
      { t: '"Which" solo, como respuesta', d: 'En chats y conversaciones informales, a veces la gente empieza una nueva oración con "Which is why…" o "Which means…". Es habla natural, aunque en textos formales se prefiere unirla con coma.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un día de mala suerte', lines: [
      { who: 'Paty', en: "How was your trip to Arequipa?", es: '¿Qué tal tu viaje a Arequipa?' },
      { who: 'Germán', en: "Well, the flight was delayed three hours, which was annoying.", es: 'Bueno, el vuelo se retrasó tres horas, lo cual fue fastidioso.' },
      { who: 'Paty', en: "Oh no!", es: '¡Ay, no!' },
      { who: 'Germán', en: "And the hotel lost our booking, which meant we had to find another one at midnight.", es: 'Y el hotel perdió nuestra reserva, lo que significó buscar otro a medianoche.' },
      { who: 'Paty', en: "That's terrible.", es: 'Qué terrible.' },
      { who: 'Germán', en: "But the new hotel upgraded us to a suite, which was a nice surprise. So, a happy ending!", es: 'Pero el nuevo hotel nos pasó a una suite, lo cual fue una linda sorpresa. ¡Así que final feliz!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'He forgot my birthday, ___ made me sad.', options: ['which', 'what', 'that'], answer: 0, explain: 'which = lo cual.' },
    { type: 'mc', q: 'En "The train was late, which meant we missed the concert", which se refiere a…', options: ['que el tren llegó tarde', 'el tren', 'el concierto'], answer: 0, explain: 'Toda la oración.' },
    { type: 'mc', q: 'I was tired, ___ I went to bed early.', options: ['which is why', 'what is why', 'that is because'], answer: 0, explain: 'which is why = por eso.' },
    { type: 'fill', q: 'Nobody was hurt, which was a ___ . (alivio)', answers: ['relief'], explain: 'relief.' },
    { type: 'fill', q: 'It might rain, in ___ case we\'ll stay home.', answers: ['which'], explain: 'in which case.' },
    { type: 'fill', q: 'She left early, which makes ___ . (tiene sentido)', answers: ['sense'], explain: 'make sense.' },
    { type: 'match', pairs: [['annoy', 'fastidiar'], ['unfair', 'injusto'], ['embarrassing', 'vergonzoso'], ['typical', 'típico']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "They canceled the class, what was great."', answers: ['They canceled the class, which was great.', 'They cancelled the class, which was great.'], explain: 'which, no what.' },
    { type: 'translate', dir: 'es-en', q: 'Llegó tarde, lo cual me molestó.', answers: ['He arrived late, which annoyed me', 'She arrived late, which annoyed me', 'He was late, which annoyed me', 'She was late, which annoyed me', 'He arrived late, which bothered me', 'She arrived late, which bothered me', 'He came late, which annoyed me', 'She came late, which annoyed me'], explain: 'which = lo cual.' },
    { type: 'speak', say: 'Nobody was hurt, which was a relief.', es: 'Pausa antes de which.' },
    { type: 'write', q: 'Cuenta 4 cosas que te pasaron esta semana y coméntalas con which (usa al menos una vez which is why o which means).', model: "My boss gave me Friday off, which was a nice surprise. It rained all weekend, which is why I stayed at home. My sister visited me, which made me very happy. My laptop broke, which means I need to buy a new one.", checklist: ['which se refiere a toda la oración', 'Coma antes de which', 'Una con which is why o which means'] }
  ],
  test: [
    { type: 'mc', q: 'They didn\'t pay us, ___ is unfair.', options: ['which', 'what', 'who'], answer: 0, explain: 'which.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['She won, which surprised everyone.', 'She won which surprised everyone.', 'She won, that surprised everyone.'], answer: 0, explain: 'Coma + which.' },
    { type: 'mc', q: '"The store is closed, which means we\'ll have to come back." which means = …', options: ['lo que significa', 'el cual quiere', 'que significa la tienda'], answer: 0, explain: 'which means.' },
    { type: 'mc', q: 'En "I bought a phone, which is very fast", which se refiere a…', options: ['el teléfono', 'que compré algo', 'toda la oración'], answer: 0, explain: 'Aquí sí se refiere a un sustantivo.' },
    { type: 'listen', say: 'The flight was delayed, which was annoying.', options: ['The flight was delayed, which was annoying.', 'The flight was delayed, which was amazing.', 'The flight was canceled, which was annoying.'], answer: 0, explain: 'delayed … annoying.' },
    { type: 'fill', q: 'I fell on stage, which was ___ . (vergonzoso)', answers: ['embarrassing'], explain: 'embarrassing.' },
    { type: 'fill', q: 'It turned ___ to be free, which was great.', answers: ['out'], explain: 'turn out.' },
    { type: 'fix', q: 'Corrige: "He didn\'t call me what upset me."', answers: ["He didn't call me, which upset me."], explain: 'Coma + which.' },
    { type: 'translate', dir: 'es-en', q: 'Estaba enfermo, por eso no vine.', answers: ["I was sick, which is why I didn't come", 'I was sick, which is why I did not come', "I was ill, which is why I didn't come", "I was sick, which is why I didn't go", "I was sick, so I didn't come", "I was ill, so I didn't come"], explain: 'which is why.' },
    { type: 'order', words: ['relief', 'was', 'which', 'hurt', 'was', 'Nobody', 'a'], answer: 'Nobody was hurt which was a relief', explain: 'Comentario con which.' }
  ],
  summary: {
    rules: ['which puede comentar toda la oración anterior.', 'Siempre tras coma.', 'which is why / which means / in which case.'],
    avoid: ['what en vez de which.', 'that en cláusulas no definitorias.', 'Olvidar la coma.'],
    remember: '"lo cual / lo que" tras coma = which.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (sentential relatives)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Relative clause', url: 'https://en.wikipedia.org/wiki/Relative_clause' }
  ],
  verification: 'which con antecedente oracional ("The cake was burnt, which made me angry") y la imposibilidad de that en cláusulas no restrictivas revisados con el artículo sobre oraciones relativas en inglés. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
