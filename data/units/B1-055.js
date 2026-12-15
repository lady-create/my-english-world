export default {
  id: 'B1-055',
  objective: 'Omitir el pronombre relativo cuando es objeto de la cláusula especificativa (the book I read), y saber cuándo no se puede omitir.',
  learn: [
    'Se puede omitir si el relativo es OBJETO: The book (that) I read was great. (I = sujeto de read)',
    'No se puede omitir si es SUJETO: The man who called you… (✗ The man called you… cambia la frase)',
    'Truco: si después del relativo viene un sujeto (I, you, she, Ana…), puedes omitirlo.',
    'Nunca se omite en explicativas (con comas).'
  ],
  realLife: 'Es la forma más natural de hablar: "the movie we saw", "the people I work with", "the place we stayed". Entenderla te ayuda a seguir conversaciones rápidas.',
  prereq: ['B1-053 Defining Relative Clauses', 'B1-054 Non-defining Relative Clauses'],
  sections: [
    { type: 'grammar', title: '1. Sujeto u objeto', html: `
<table class="t"><tr><th>Relativo = objeto (se puede omitir)</th><th>Relativo = sujeto (no se omite)</th></tr>
<tr><td><i>The book <b>(that) I read</b> was great.</i></td><td><i>The book <b>that won</b> the prize was great.</i></td></tr>
<tr><td><i>The woman <b>(who) we met</b> was French.</i></td><td><i>The woman <b>who met</b> us was French.</i></td></tr>
<tr><td><i>The film <b>(which) you recommended</b>…</i></td><td><i>The film <b>which starts</b> at 8…</i></td></tr></table>
<p>Pista: <b>relativo + sujeto + verbo</b> → puedes omitir. <b>relativo + verbo</b> → no puedes.</p>` },
    { type: 'grammar', title: '2. Preposiciones al final', html: `
<div class="card inner"><p>Con verbos que llevan preposición, al omitir el relativo la preposición queda al final:</p>
<p><i>The people <b>I work with</b> are friendly.</i> (= the people with whom I work, muy formal)</p>
<p><i>That's the song <b>I was talking about</b>.</i></p>
<p><i>The house <b>we lived in</b> was small.</i></p></div>
<p>⚠️ No pongas pronombre extra: ✗ <i>The book I read <b>it</b>…</i></p>
<p>⚠️ No omitas en explicativas: ✗ <i>My car, I bought last year, is red</i> → ✓ <i>My car, <b>which</b> I bought last year, is red.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'work with', es: 'trabajar con', sounds: 'UÉRK uiz', ipa: 'ˈwərk wɪð', ex: 'The people I work with are friendly.', exEs: 'La gente con la que trabajo es amable.', notes: '' },
      { en: 'talk about', es: 'hablar de', sounds: 'TÓK a-baut', ipa: 'ˈtɔk əˌbaʊt', ex: "That's the song I was talking about.", exEs: 'Esa es la canción de la que hablaba.', notes: '' },
      { en: 'live in', es: 'vivir en', sounds: 'LÍV in', ipa: 'ˈlɪv ɪn', ex: 'The house we lived in was small.', exEs: 'La casa en la que vivíamos era pequeña.', notes: '' },
      { en: 'prize', es: 'premio', sounds: 'PRÁIZ', ipa: 'ˈpraɪz', ex: 'The book that won the prize was great.', exEs: 'El libro que ganó el premio era genial.', notes: '' },
      { en: 'look for', es: 'buscar', sounds: 'LÚK for', ipa: 'ˈlʊk fər', ex: 'Is this the key you were looking for?', exEs: '¿Es esta la llave que buscabas?', notes: '' },
      { en: 'listen to', es: 'escuchar', sounds: 'LÍ-sen tu', ipa: 'ˈlɪsən tu', ex: 'The podcast I listen to is about history.', exEs: 'El pódcast que escucho es de historia.', notes: '' },
      { en: 'depend on', es: 'depender de', sounds: 'di-PÉND on', ipa: 'dɪˈpɛnd ɑn', ex: 'She is someone I can depend on.', exEs: 'Es alguien con quien puedo contar.', notes: '' },
      { en: 'grow up with', es: 'crecer con', sounds: 'grou ÁP uiz', ipa: 'ˌɡroʊ ˈʌp wɪð', ex: 'The friends I grew up with still call me.', exEs: 'Los amigos con los que crecí todavía me llaman.', notes: '' },
      { en: 'podcast', es: 'pódcast', sounds: 'PÓD-kæst', ipa: 'ˈpɑdˌkæst', ex: 'I listen to a podcast every morning.', exEs: 'Escucho un pódcast cada mañana.', notes: '' },
      { en: 'meal', es: 'comida', sounds: 'MÍIL', ipa: 'ˈmil', ex: 'The meal we had was delicious.', exEs: 'La comida que comimos estuvo deliciosa.', notes: '' },
      { en: 'deal with', es: 'tratar con, ocuparse de', sounds: 'DÍIL uiz', ipa: 'ˈdil wɪð', ex: 'The problem we have to deal with is time.', exEs: 'El problema que debemos resolver es el tiempo.', notes: '' },
      { en: 'come from', es: 'venir de, ser de', sounds: 'KÁM from', ipa: 'ˈkʌm frəm', ex: 'The town she comes from is in the Andes.', exEs: 'El pueblo de donde viene está en los Andes.', notes: '' }
    ] },
    { type: 'pron', title: '4. Frases que se encadenan', html: `<p>Sin relativo, la frase fluye sin pausas: <i>the-book-I-read</i>, <i>the-people-I-work-with</i>. La preposición final es débil pero se oye: <i>with</i> /wɪð/, <i>about</i> /əˈbaʊt/.</p>`,
      items: [{ en: 'The book I read was great.', ipa: 'ðə ˈbʊk aɪ ˈrɛd wəz ˈɡreɪt' }, { en: 'The people I work with are friendly.', ipa: 'ðə ˈpipəl aɪ ˈwərk wɪð ər ˈfrɛndli' }, { en: "That's the song I was talking about.", ipa: 'ˈðæts ðə ˈsɔŋ aɪ wəz ˈtɔkɪŋ əˈbaʊt' }, { en: 'podcast', ipa: 'ˈpɑdˌkæst' }] },
    { type: 'secrets', items: [
      { t: 'Escucha el sujeto', d: 'Cuando oigas "the movie we saw" o "the guy she dates", no busques un "que": en inglés hablado casi siempre se omite.' },
      { t: 'Preposición al final', d: 'Terminar una frase en preposición ("the person I live with") es totalmente normal en inglés. No es un error.' },
      { t: 'Alguien con quien contar', d: '"She\'s someone I can count on / depend on" es una forma bonita de describir a una buena amiga.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: hablar de tu trabajo', lines: [
      { who: 'Friend', en: 'Do you like your new job?', es: '¿Te gusta tu nuevo trabajo?' },
      { who: 'You', en: 'Yes! The people I work with are really friendly.', es: '¡Sí! La gente con la que trabajo es muy amable.' },
      { who: 'Friend', en: 'And the boss?', es: '¿Y la jefa?' },
      { who: 'You', en: "She's someone I can depend on. The only problem we have is the long hours.", es: 'Es alguien con quien puedo contar. El único problema que tenemos es el horario largo.' },
      { who: 'Friend', en: 'Is the office the one you told me about?', es: '¿La oficina es la que me contaste?' },
      { who: 'You', en: "Yes, the one near the park. The café we went to last month is next door.", es: 'Sí, la que está cerca del parque. El café al que fuimos el mes pasado está al lado.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Se puede omitir el relativo? "The book that I read was great."', options: ['Sí', 'No'], answer: 0, explain: 'that = objeto.' },
    { type: 'mc', q: '¿Se puede omitir? "The man who called you is here."', options: ['No', 'Sí'], answer: 0, explain: 'who = sujeto.' },
    { type: 'mc', q: 'The people ___ are friendly.', options: ['I work with', 'I work with them', 'work with I'], answer: 0, explain: 'Preposición al final.' },
    { type: 'fill', q: "That's the song I was talking ___ .", answers: ['about'], explain: 'talk about.' },
    { type: 'fill', q: 'The house we lived ___ was small.', answers: ['in'], explain: 'live in.' },
    { type: 'fill', q: 'Is this the key you were looking ___ ?', answers: ['for'], explain: 'look for.' },
    { type: 'match', pairs: [['prize', 'premio'], ['meal', 'comida'], ['depend on', 'contar con'], ['deal with', 'ocuparse de']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The movie we saw it was boring."', answers: ['The movie we saw was boring.', 'The movie that we saw was boring.', 'The film we saw was boring.'], explain: 'Sin it.' },
    { type: 'translate', dir: 'es-en', q: 'La gente con la que trabajo es amable.', answers: ['The people I work with are friendly', 'The people I work with are kind', 'The people that I work with are friendly', 'The people who I work with are friendly'], explain: 'Preposición al final.' },
    { type: 'speak', say: 'The people I work with are really friendly.', es: 'Describe a tus compañeros sin pronombre relativo.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es incorrecta?', options: ['The woman met us was French.', 'The woman we met was French.'], answer: 0, explain: 'Sujeto → no se omite.' },
    { type: 'mc', q: '¿Se puede omitir which en "My car, which I bought last year, is red"?', options: ['No', 'Sí'], answer: 0, explain: 'Explicativa.' },
    { type: 'mc', q: 'The podcast ___ is about history.', options: ['I listen to', 'I listen', 'listens to I'], answer: 0, explain: 'listen to.' },
    { type: 'mc', q: 'Pista para omitir: después del relativo viene…', options: ['un sujeto', 'un verbo'], answer: 0, explain: 'Relativo objeto.' },
    { type: 'listen', say: 'The friends I grew up with still call me.', options: ['The friends I grew up with still call me.', 'The friends who grew up still call me.', 'The friends I go out with still call me.'], answer: 0, explain: 'grew up with.' },
    { type: 'fill', q: 'The town she comes ___ is in the Andes.', answers: ['from'], explain: 'come from.' },
    { type: 'fill', q: 'The meal we ___ was delicious. (tener/comer, pasado)', answers: ['had', 'ate'], explain: 'had.' },
    { type: 'fix', q: 'Corrige: "The book won the prize is mine." (el libro que ganó)', answers: ['The book that won the prize is mine.', 'The book which won the prize is mine.', 'The book that won the prize is mine'], explain: 'Sujeto → no se omite.' },
    { type: 'translate', dir: 'es-en', q: 'Es alguien con quien puedo contar.', answers: ["She's someone I can depend on", "He's someone I can depend on", "She's someone I can count on", "He's someone I can count on", 'She is someone I can count on'], explain: 'Preposición al final.' },
    { type: 'order', words: ['the', 'I', 'book', 'read', 'great', 'was'], answer: 'the book I read was great', explain: 'Relativo omitido.' }
  ],
  summary: {
    rules: ['Relativo objeto en especificativas → se puede omitir.', 'Relativo sujeto → no se omite.', 'Preposición al final: the people I work with.'],
    avoid: ['Pronombre extra: "the book I read it".', 'Omitir en explicativas.'],
    remember: 'Relativo + sujeto = puedes quitarlo.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (zero relative)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Preposition stranding', url: 'https://en.wikipedia.org/wiki/Preposition_stranding' }
  ],
  verification: 'Omisión del relativo objeto y preposición al final revisadas con las descripciones de las oraciones de relativo y del fenómeno de preposición final. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
