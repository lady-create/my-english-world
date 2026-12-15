export default {
  id: 'A1-066',
  objective: 'Decir cómo haces algo con adverbios de modo: formar adverbios con -ly, conocer los irregulares well, fast, hard, late, early, y colocarlos bien en la oración.',
  learn: [
    'Adjetivo describe a una persona o cosa; adverbio describe cómo se hace una acción.',
    'Regla general: adjetivo + -ly (slow → slowly, careful → carefully).',
    'Irregulares: good → well; fast → fast; hard → hard; late → late; early → early.',
    'Posición: verbo + (objeto) + adverbio: She speaks English well.'
  ],
  realLife: 'Para describir cómo trabajas, hablas, manejas o estudias, y para entender comentarios como "You speak very well!" o "Please drive carefully".',
  prereq: ['A1-065 Skills and Talents'],
  sections: [
    { type: 'grammar', title: '1. Adjetivo vs. adverbio', html: `
<table class="t"><tr><th>Adjetivo (¿cómo es?)</th><th>Adverbio (¿cómo lo hace?)</th></tr>
<tr><td>She is a <b>careful</b> driver.</td><td>She drives <b>carefully</b>.</td></tr>
<tr><td>He is a <b>quick</b> learner.</td><td>He learns <b>quickly</b>.</td></tr>
<tr><td>Your English is <b>good</b>.</td><td>You speak English <b>well</b>.</td></tr></table>
<p>En español pasa igual: <i>cuidadoso → cuidadosamente</i>. La terminación <b>-ly</b> equivale a <b>-mente</b>.</p>` },
    { type: 'grammar', title: '2. Cómo formar adverbios', html: `
<table class="t"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>+ ly</td><td>slow → slowly, quiet → quietly, bad → badly</td></tr>
<tr><td>-y → -ily</td><td>easy → easily, happy → happily</td></tr>
<tr><td>-le → -ly</td><td>terrible → terribly, possible → possibly</td></tr>
<tr><td>-ful → -fully</td><td>careful → carefully, beautiful → beautifully</td></tr></table>
<p><b>Irregulares (¡memorízalos!):</b> good → <b>well</b> · fast → <b>fast</b> · hard → <b>hard</b> · late → <b>late</b> · early → <b>early</b>.</p>
<p>⚠️ <i>hardly</i> y <i>lately</i> existen pero significan otra cosa (casi no / últimamente). ✗ <i>fastly</i> no existe.</p>` },
    { type: 'grammar', title: '3. Dónde va el adverbio', html: `
<p>El adverbio de modo va <b>después del verbo</b>, o <b>después del objeto</b> si lo hay. Nunca entre el verbo y el objeto.</p>
<ul>
<li>She speaks <b>slowly</b>. (verbo + adverbio)</li>
<li>She speaks English <b>well</b>. ✓ — ✗ She speaks well English.</li>
<li>He drives his car <b>carefully</b>.</li>
</ul>
<p>Para intensificar: <i>very well</i>, <i>really fast</i>, <i>quite slowly</i>.</p>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'well', es: 'bien', sounds: 'WÉL', ipa: 'wɛl', ex: 'You speak English very well!', exEs: '¡Hablas inglés muy bien!', notes: 'Adverbio de good.' },
      { en: 'fast', es: 'rápido', sounds: 'FÆST', ipa: 'fæst', ex: 'He runs fast.', exEs: 'Él corre rápido.', notes: 'Adjetivo y adverbio iguales.' },
      { en: 'hard', es: 'duro, mucho (esfuerzo)', sounds: 'JÁRD', ipa: 'hɑrd', ex: 'She works hard.', exEs: 'Ella trabaja duro.', notes: 'hardly = casi no.' },
      { en: 'slowly', es: 'despacio, lentamente', sounds: 'SLÓU-li', ipa: 'ˈsloʊli', ex: 'Please speak slowly.', exEs: 'Por favor, habla despacio.', notes: 'De slow.' },
      { en: 'quickly', es: 'rápidamente', sounds: 'KUÍK-li', ipa: 'ˈkwɪkli', ex: 'Come here quickly!', exEs: '¡Ven aquí rápido!', notes: 'De quick.' },
      { en: 'carefully', es: 'con cuidado', sounds: 'KÉR-fo-li', ipa: 'ˈkɛrfəli', ex: 'Drive carefully!', exEs: '¡Maneja con cuidado!', notes: 'Despedida típica.' },
      { en: 'badly', es: 'mal', sounds: 'BÆD-li', ipa: 'ˈbædli', ex: 'I sing badly.', exEs: 'Canto mal.', notes: 'De bad.' },
      { en: 'quietly', es: 'en voz baja, en silencio', sounds: 'KUÁ-iet-li', ipa: 'ˈkwaɪətli', ex: 'The baby is sleeping. Talk quietly.', exEs: 'El bebé duerme. Habla bajito.', notes: 'No confundir con quite.' },
      { en: 'loudly', es: 'en voz alta, fuerte', sounds: 'LÁUD-li', ipa: 'ˈlaʊdli', ex: 'He laughs loudly.', exEs: 'Él se ríe muy fuerte.', notes: 'De loud.' },
      { en: 'easily', es: 'fácilmente', sounds: 'Í-zi-li', ipa: 'ˈizəli', ex: 'She learns languages easily.', exEs: 'Ella aprende idiomas fácilmente.', notes: 'easy → easily.' },
      { en: 'early', es: 'temprano', sounds: 'ÉR-li', ipa: 'ˈɜrli', ex: 'I get up early.', exEs: 'Me levanto temprano.', notes: 'Igual como adjetivo.' },
      { en: 'late', es: 'tarde', sounds: 'LÉIT', ipa: 'leɪt', ex: 'He always arrives late.', exEs: 'Él siempre llega tarde.', notes: 'lately = últimamente.' }
    ] },
    { type: 'pron', title: '5. well vs. will vs. wall', html: `<p><b>well</b> lleva /ɛ/ como la "e" española. No lo confundas con <i>will</i> /ɪ/ ni con <i>wall</i> /ɔ/.</p>`,
      items: [{ en: 'well', ipa: 'wɛl' }, { en: 'will', ipa: 'wɪl' }, { en: 'wall', ipa: 'wɔl' }, { en: 'carefully', ipa: 'ˈkɛrfəli' }, { en: 'She speaks English very well.', ipa: 'ʃi ˈspiks ˈɪŋɡlɪʃ ˈvɛri ˈwɛl' }] },
    { type: 'secrets', items: [
      { t: '"I\'m good" vs. "I\'m well"', d: 'Ante "How are you?", ambas son correctas: I\'m good (informal, muy común en EE. UU.) / I\'m well (algo más formal; aquí well es adjetivo = sano).' },
      { t: 'Hard ≠ hardly', d: '"I work hard" = trabajo mucho. "I hardly work" = casi no trabajo. ¡Significados opuestos!' },
      { t: 'Elogios típicos', d: '"Your English is very good!" o "You speak English really well!" Si te lo dicen, responde: "Thank you! I\'m still learning."' },
      { t: 'Take it easy', d: 'Expresión fija: tómalo con calma. Aquí easy funciona como adverbio sin -ly.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: hablando de un compañero', lines: [
      { who: 'Lucy', en: "How's the new guy at work?", es: '¿Qué tal el nuevo del trabajo?' },
      { who: 'You', en: "He's great. He works really hard and learns quickly.", es: 'Es genial. Trabaja muy duro y aprende rápido.' },
      { who: 'Lucy', en: 'Does he speak Spanish?', es: '¿Habla español?' },
      { who: 'You', en: "Yes, he speaks it very well. But he talks fast!", es: 'Sí, lo habla muy bien. ¡Pero habla rápido!' },
      { who: 'Lucy', en: 'Ha! And is he on time?', es: '¡Ja! ¿Y es puntual?' },
      { who: 'You', en: 'Always. He arrives early every day.', es: 'Siempre. Llega temprano todos los días.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Adverbio de "good":', options: ['goodly', 'well', 'good'], answer: 1, explain: 'good → well.' },
    { type: 'mc', q: 'Adverbio de "fast":', options: ['fastly', 'fast', 'fastily'], answer: 1, explain: 'fast → fast.' },
    { type: 'mc', q: 'Orden correcto:', options: ['She speaks well English.', 'She speaks English well.', 'She well speaks English.'], answer: 1, explain: 'Verbo + objeto + adverbio.' },
    { type: 'fill', q: 'Please drive ___. (careful)', answers: ['carefully'], explain: 'careful → carefully.' },
    { type: 'fill', q: 'She learns ___. (easy)', answers: ['easily'], explain: 'y → ily.' },
    { type: 'fill', q: 'He is a ___ driver. (slow / slowly)', answers: ['slow'], explain: 'Describe a la persona → adjetivo.' },
    { type: 'match', pairs: [['quietly', 'en voz baja'], ['loudly', 'fuerte'], ['badly', 'mal'], ['early', 'temprano']], explain: 'Adverbios.' },
    { type: 'fix', q: 'Corrige: "He runs very fastly."', answers: ['He runs very fast', 'He runs very fast.'], explain: 'fastly no existe.' },
    { type: 'translate', dir: 'es-en', q: 'Ella trabaja duro.', answers: ['She works hard', 'She works hard.'], explain: 'hard (no hardly).' },
    { type: 'speak', say: 'You speak English very well!', es: '¡Hablas inglés muy bien! (well con /ɛ/)' }
  ],
  test: [
    { type: 'mc', q: '"I hardly work" significa…', options: ['Trabajo mucho.', 'Casi no trabajo.', 'Trabajo duro.'], answer: 1, explain: 'hardly = casi no.' },
    { type: 'mc', q: 'Adverbio de "happy":', options: ['happyly', 'happily', 'happly'], answer: 1, explain: 'y → ily.' },
    { type: 'mc', q: 'She is a ___ singer. She sings ___.', options: ['beautiful / beautifully', 'beautifully / beautiful', 'beautiful / beautiful'], answer: 0, explain: 'Adjetivo con singer; adverbio con sings.' },
    { type: 'mc', q: 'Adverbio de "terrible":', options: ['terriblely', 'terribly', 'terrible'], answer: 1, explain: '-le → -ly.' },
    { type: 'listen', say: 'well', options: ['well', 'will', 'wall'], answer: 0, explain: '/wɛl/.' },
    { type: 'fill', q: 'He always arrives ___. (tarde)', answers: ['late'], explain: 'late (no lately).' },
    { type: 'fill', q: 'Talk ___, please. The baby is sleeping. (quiet)', answers: ['quietly'], explain: 'quietly.' },
    { type: 'fix', q: 'Corrige: "You speak very good English" → con well', answers: ['You speak English very well', 'You speak English very well.'], explain: 'speak English well.' },
    { type: 'translate', dir: 'es-en', q: 'Por favor, habla despacio.', answers: ['Please speak slowly', 'Speak slowly, please', 'Please speak slowly.', 'Speak slowly please'], explain: 'slowly.' },
    { type: 'translate', dir: 'en-es', q: 'She learns languages easily.', answers: ['Ella aprende idiomas fácilmente', 'Ella aprende idiomas con facilidad', 'Aprende idiomas fácilmente'], explain: 'easily = fácilmente.' }
  ],
  summary: {
    rules: ['Adjetivo + -ly = adverbio (-mente).', 'good → well; fast, hard, late, early no cambian.', 'Verbo + objeto + adverbio.', 'Adjetivo describe personas/cosas; adverbio, acciones.'],
    avoid: ['"fastly".', '"speak well English".', 'Confundir hard y hardly, late y lately.'],
    remember: 'Bueno es good; hacerlo bien es well.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Adverbs: forms', url: 'https://dictionary.cambridge.org/grammar/british-grammar/adverbs-forms' },
    { name: 'Oxford Learner\'s Dictionaries — well (adverb)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/well_1' },
    { name: 'Oxford Learner\'s Dictionaries — hardly', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/hardly' }
  ],
  verification: 'Formación de adverbios e irregulares contrastados con Cambridge Grammar y Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
