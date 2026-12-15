export default {
  id: 'A2-034',
  objective: 'Usar just, already y yet con el Present Perfect para hablar de acciones recientes, adelantadas o pendientes, y conocer la alternativa americana con Past Simple.',
  learn: ['just = hace un momento.', 'already = ya (antes de lo esperado).', 'yet = ya (en preguntas) / todavía (en negativas), al final.', 'EE. UU.: también "I just ate" / "Did you eat yet?"'],
  realLife: '"Have you eaten yet?", "I\'ve already paid", "The bus has just left": muy frecuentes en el día a día.',
  prereq: ['A2-033 Been or Gone?'],
  sections: [
    { type: 'grammar', title: '1. Posición y significado', html: `
<table><tr><th>Palabra</th><th>Significado</th><th>Posición</th><th>Ejemplo</th></tr>
<tr><td><b>just</b></td><td>hace un momento</td><td>entre have y participio</td><td>The bus <b>has just left</b>.</td></tr>
<tr><td><b>already</b></td><td>ya (antes de lo esperado)</td><td>entre have y participio</td><td>I<b>'ve already paid</b>.</td></tr>
<tr><td><b>yet</b> (pregunta)</td><td>ya</td><td>al final</td><td>Have you finished <b>yet</b>?</td></tr>
<tr><td><b>yet</b> (negativa)</td><td>todavía</td><td>al final</td><td>I haven't finished <b>yet</b>.</td></tr></table>` },
    { type: 'grammar', title: '2. Inglés americano y británico', html: `
<p>En inglés americano es muy común usar el <b>Past Simple</b> con just, already y yet para hechos muy recientes; en el británico se prefiere el Present Perfect:</p>
<table><tr><th>🇺🇸 frecuente</th><th>🇬🇧 preferido</th></tr>
<tr><td>I <b>just ate</b>.</td><td>I<b>'ve just eaten</b>.</td></tr>
<tr><td><b>Did</b> you <b>eat yet</b>?</td><td><b>Have</b> you <b>eaten yet</b>?</td></tr>
<tr><td>I <b>already did</b> it.</td><td>I<b>'ve already done</b> it.</td></tr></table>
<p>Ambas formas se entienden en todas partes. En exámenes internacionales, el Present Perfect es la opción segura.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'just', es: 'acabar de', sounds: 'yast', ipa: 'dʒʌst', ex: "I've just arrived.", exEs: 'Acabo de llegar.', notes: '"Acabo de" = have just.' },
      { en: 'already', es: 'ya', sounds: 'ol-RÉ-di', ipa: 'ɔlˈrɛdi', ex: "She's already left.", exEs: 'Ya se fue.', notes: '' },
      { en: 'yet', es: 'ya (?) / todavía (no)', sounds: 'yet', ipa: 'jɛt', ex: "I haven't decided yet.", exEs: 'Todavía no he decidido.', notes: 'Al final de la oración.' },
      { en: 'pay → paid → paid', es: 'pagar', sounds: 'peid', ipa: 'peɪd', ex: "I've already paid.", exEs: 'Ya pagué.', notes: '' },
      { en: 'leave → left → left', es: 'salir, irse', sounds: 'left', ipa: 'lɛft', ex: 'The train has just left.', exEs: 'El tren acaba de salir.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"Acabo de" = have just', d: 'Acabo de comer = I\'ve just eaten (🇺🇸 también I just ate). Nunca "I finish of eat".' },
      { t: 'still vs yet', d: 'still (todavía) va en el medio y en afirmativas: I\'m still waiting. yet va al final en negativas: I haven\'t eaten yet.' }
    ] },
    { type: 'dialogue', title: '4. En la oficina', lines: [
      { who: 'Boss', en: 'Have you sent the report yet?', es: '¿Ya enviaste el informe?' },
      { who: 'Jordan', en: "Yes, I've just sent it.", es: 'Sí, acabo de enviarlo.' },
      { who: 'Boss', en: 'Great. And the invoices?', es: 'Genial. ¿Y las facturas?' },
      { who: 'Jordan', en: "I haven't finished them yet, but I've already checked half.", es: 'Todavía no las termino, pero ya revisé la mitad.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: "I've ___ arrived. (acabo de)", answers: ['just'], explain: 'just.' },
    { type: 'fill', q: "Have you done your homework ___?", answers: ['yet'], explain: 'yet al final.' },
    { type: 'fill', q: "She's ___ paid. (ya)", answers: ['already'], explain: 'already.' },
    { type: 'mc', q: "I haven't eaten ___.", options: ['already', 'yet', 'just'], answer: 1, explain: 'Negativa → yet.' },
    { type: 'mc', q: 'Forma americana frecuente de "I\'ve just eaten":', options: ['I just ate.', 'I just eat.'], answer: 0, explain: 'Past Simple.' },
    { type: 'translate', dir: 'es-en', q: 'Acabo de llegar.', answers: ["I've just arrived", 'I have just arrived', 'I just arrived', "I've just got here", 'I just got here'], explain: 'just.' }
  ],
  test: [
    { type: 'mc', q: 'Posición de already:', options: ["I've already seen it.", "I've seen already it."], answer: 0, explain: 'have + already + participio.' },
    { type: 'mc', q: 'Posición de yet:', options: ['Have you yet finished?', 'Have you finished yet?'], answer: 1, explain: 'Al final.' },
    { type: 'mc', q: '"Todavía no he decidido" →', options: ["I haven't decided yet.", "I haven't decided already."], answer: 0, explain: 'yet.' },
    { type: 'mc', q: '"The bus has just left" significa…', options: ['El bus acaba de salir.', 'El bus solo salió.'], answer: 0, explain: 'just = acabar de.' },
    { type: 'mc', q: '¿Cuál es correcta en inglés americano?', options: ['Did you eat yet?', 'Did you ate yet?'], answer: 0, explain: 'Did + base.' },
    { type: 'fill', q: "We've ___ finished! Let's celebrate. (acabamos de)", answers: ['just'], explain: 'just.' },
    { type: 'fill', q: "I'm ___ waiting for the bus. (todavía)", answers: ['still'], explain: 'still.' },
    { type: 'fix', q: 'Corrige: "Have you yet called her?"', answers: ['Have you called her yet?', 'Have you called her yet'], explain: 'yet al final.' },
    { type: 'order', words: ['already', "I've", 'paid'], answer: "I've already paid", explain: 'have + already + participio.' },
    { type: 'translate', dir: 'es-en', q: '¿Ya terminaste?', answers: ['Have you finished yet?', 'Did you finish yet?', 'Are you done yet?', 'Have you finished?', 'Are you finished yet?'], explain: 'yet.' }
  ],
  summary: { rules: ['just / already: entre have y participio.', 'yet: al final, en preguntas y negativas.', '🇺🇸 también Past Simple: I just ate.'], avoid: ['yet en medio de la oración.', 'already en negativas.'], remember: 'Acabo de = have just.' },
  sources: [
    { name: 'British Council LearnEnglish — Present perfect', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Uso de just, already y yet con Present Perfect y la nota de que en EE. UU. se usa a menudo Past Simple para hechos recientes contrastados con British Council. Las posiciones de cada adverbio y still vs yet son usos estándar no contrastados con una fuente concreta en esta sesión.'
};
