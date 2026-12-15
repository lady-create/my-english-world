export default {
  id: 'B1-029',
  objective: 'Reconocer y pronunciar la contracción \'d (would / had) en el habla rápida y distinguirla de \'ll y de la forma sin auxiliar.',
  learn: [
    '\'d puede ser would (I\'d go) o had (I\'d gone). Mira lo que sigue: verbo base → would; participio → had.',
    'Pronunciación: I\'d /aɪd/, you\'d /jud/, he\'d /hid/, she\'d /ʃid/, we\'d /wid/, they\'d /ðeɪd/, it\'d /ˈɪt̬əd/.',
    'Ante consonante la /d/ casi desaparece: I\'d like suena "ai-laik" con una pausa mínima.',
    'Distinguir: I\'d go / I\'ll go / I go. La diferencia está en un sonido muy corto.'
  ],
  realLife: 'Para entender a hablantes nativos en películas, series y conversaciones rápidas, donde casi nunca se oye "would" completo, y para sonar natural tú misma.',
  prereq: ['B1-024 Second Conditional', 'B1-006 Past Perfect', 'A2-029 \'ll, Gonna, Wanna: Spoken English'],
  sections: [
    { type: 'grammar', title: '1. ¿Would o had?', html: `
<table class="t"><tr><th>Frase</th><th>Lo que sigue</th><th>'d =</th></tr>
<tr><td><i>I'd like a coffee.</i></td><td>verbo base (like)</td><td>would</td></tr>
<tr><td><i>She'd already left.</i></td><td>participio (left)</td><td>had</td></tr>
<tr><td><i>We'd better go.</i></td><td>better</td><td>had (had better)</td></tr>
<tr><td><i>He'd rather stay.</i></td><td>rather</td><td>would (would rather)</td></tr>
<tr><td><i>If I were you, I'd say no.</i></td><td>verbo base (say)</td><td>would</td></tr>
<tr><td><i>They'd never seen snow.</i></td><td>participio (seen)</td><td>had</td></tr></table>
<p>Truco: <i>'d better</i> = had; <i>'d rather</i> = would.</p>` },
    { type: 'pron', title: '2. Cómo suena', html: `<p>Delante de vocal, la /d/ se oye bien y se une: <i>I'd‿ask</i> /aɪˈdæsk/. Delante de consonante se reduce a un pequeño corte: <i>I'd like</i> /aɪd ˈlaɪk/. <b>It'd</b> tiene dos sílabas: /ˈɪt̬əd/ (la t suena casi como una r suave en inglés americano).</p>`,
      items: [{ en: "I'd like a coffee.", ipa: 'aɪd ˈlaɪk ə ˈkɔfi' }, { en: "She'd already left.", ipa: 'ʃid ɔlˈrɛdi ˈlɛft' }, { en: "It'd be great.", ipa: 'ˈɪt̬əd bi ˈɡreɪt' }, { en: "We'd better go.", ipa: 'wid ˈbɛt̬ər ˈɡoʊ' }, { en: "They'd love it.", ipa: 'ðeɪd ˈlʌv ɪt' }, { en: "You'd ask him.", ipa: 'jud ˈæsk ɪm' }] },
    { type: 'grammar', title: '3. Tres formas parecidas', html: `
<div class="card inner"><p><i>I <b>go</b> to the gym.</i> (hábito) /aɪ ˈɡoʊ/</p>
<p><i>I'<b>ll</b> go to the gym.</i> (decisión, futuro) /aɪl ˈɡoʊ/</p>
<p><i>I'<b>d</b> go to the gym.</i> (hipotético) /aɪd ˈɡoʊ/</p></div>
<p>Si no estás segura de lo que oíste, el contexto ayuda: <i>if + pasado</i> anuncia <i>'d</i>; <i>tomorrow</i> anuncia <i>'ll</i>.</p>
<p>En la escritura informal se usa la contracción; en textos formales es mejor escribir <i>would</i> o <i>had</i> completo.</p>` },
    { type: 'vocab', title: '4. Expresiones frecuentes con \'d', items: [
      { en: "I'd like…", es: 'me gustaría, quisiera', sounds: 'aid LÁIK', ipa: 'aɪd ˈlaɪk', ex: "I'd like the soup, please.", exEs: 'Quisiera la sopa, por favor.', notes: 'would' },
      { en: "I'd love to", es: 'me encantaría', sounds: 'aid LÁV tu', ipa: 'aɪd ˈlʌv tu', ex: "I'd love to come!", exEs: '¡Me encantaría ir!', notes: 'would' },
      { en: "I'd rather", es: 'preferiría', sounds: 'aid RÆ-der', ipa: 'aɪd ˈræðər', ex: "I'd rather walk.", exEs: 'Preferiría caminar.', notes: 'would' },
      { en: "you'd better", es: 'más vale que', sounds: 'yud BÉ-ter', ipa: 'jud ˈbɛt̬ər', ex: "You'd better hurry.", exEs: 'Más vale que te apures.', notes: 'had' },
      { en: "it'd be", es: 'sería', sounds: 'Í-red bi', ipa: 'ˈɪt̬əd bi', ex: "It'd be nice to see you.", exEs: 'Sería lindo verte.', notes: 'would' },
      { en: "I'd never…", es: 'nunca había… / nunca…(-ría)', sounds: 'aid NÉ-ver', ipa: 'aɪd ˈnɛvər', ex: "I'd never been there before.", exEs: 'Nunca había estado ahí antes.', notes: 'had + participio' },
      { en: "Would you mind…?", es: '¿Te importaría…?', sounds: 'uu-yu MÁIND', ipa: 'ˈwʊdʒu ˈmaɪnd', ex: 'Would you mind closing the door?', exEs: '¿Te importaría cerrar la puerta?', notes: '+ -ing' },
      { en: "That'd be great", es: 'eso sería genial', sounds: 'DÆ-red bi GRÉIT', ipa: 'ˈðæt̬əd bi ˈɡreɪt', ex: "Thanks, that'd be great.", exEs: 'Gracias, eso sería genial.', notes: 'would' },
      { en: "who'd", es: 'quién habría / quién iba a', sounds: 'JÚUD', ipa: 'ˈhud', ex: "Who'd like more cake?", exEs: '¿Quién quiere más torta?', notes: 'would' },
      { en: "we'd", es: 'nosotros (would/had)', sounds: 'UÍID', ipa: 'ˈwid', ex: "We'd love to help.", exEs: 'Nos encantaría ayudar.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'That\'d be great', d: 'Cuando alguien te ofrece ayuda, "That\'d be great, thanks!" es una respuesta muy natural.' },
      { t: 'Shadowing', d: 'Repite frases cortas de series justo después del actor ("shadowing"). Con los \'d es la mejor forma de entrenar el oído.' },
      { t: 'No es un error de los nativos', d: 'Oír "I\'d" en vez de "I would" no es informal en exceso: es la forma normal de hablar, incluso en el trabajo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: una invitación', lines: [
      { who: 'Friend', en: "We're going to the beach on Sunday. Would you like to come?", es: 'Vamos a la playa el domingo. ¿Te gustaría venir?' },
      { who: 'You', en: "I'd love to! I'd never been to that beach before last year, and it was beautiful.", es: '¡Me encantaría! Nunca había ido a esa playa antes del año pasado, y era hermosa.' },
      { who: 'Friend', en: "We'd better leave early, before the traffic.", es: 'Más vale que salgamos temprano, antes del tráfico.' },
      { who: 'You', en: "I'd rather leave at seven than sit in traffic for hours.", es: 'Prefiero salir a las siete que estar horas en el tráfico.' },
      { who: 'Friend', en: 'I can pick you up if you want.', es: 'Puedo recogerte si quieres.' },
      { who: 'You', en: "That'd be great, thanks!", es: '¡Eso sería genial, gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"She\'d already left": \'d =', options: ['had', 'would'], answer: 0, explain: 'participio → had.' },
    { type: 'mc', q: '"I\'d rather walk": \'d =', options: ['would', 'had'], answer: 0, explain: "'d rather = would." },
    { type: 'mc', q: '"You\'d better hurry": \'d =', options: ['had', 'would'], answer: 0, explain: "'d better = had." },
    { type: 'fill', q: "Thanks, that'___ be great.", answers: ['d'], explain: "that'd." },
    { type: 'fill', q: "I'd ___ to come! (me encantaría)", answers: ['love'], explain: "I'd love to." },
    { type: 'fill', q: "If I were you, I'___ say no.", answers: ['d'], explain: 'would.' },
    { type: 'match', pairs: [["I'd rather", 'preferiría'], ["you'd better", 'más vale que'], ["it'd be", 'sería'], ["I'd love to", 'me encantaría']], explain: 'Expresiones.' },
    { type: 'listen', say: "I'd go to the gym.", options: ["I'd go to the gym.", "I'll go to the gym.", 'I go to the gym.'], answer: 0, explain: "I'd /aɪd/." },
    { type: 'translate', dir: 'es-en', q: 'Preferiría caminar.', answers: ["I'd rather walk", 'I would rather walk'], explain: 'would rather.' },
    { type: 'speak', say: "I'd love to come. That'd be great!", es: 'Acepta una invitación con naturalidad.' }
  ],
  test: [
    { type: 'mc', q: '"They\'d never seen snow": \'d =', options: ['had', 'would'], answer: 0, explain: 'seen = participio.' },
    { type: 'mc', q: '"It\'d be nice to see you": \'d =', options: ['would', 'had'], answer: 0, explain: 'be = verbo base.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene "it\'d"?', options: ['dos', 'una'], answer: 0, explain: '/ˈɪt̬əd/.' },
    { type: 'mc', q: 'Would you mind ___ the door?', options: ['closing', 'to close', 'close'], answer: 0, explain: 'mind + -ing.' },
    { type: 'listen', say: "I'd like a coffee.", options: ["I'd like a coffee.", 'I like a coffee.', "I'll like a coffee."], answer: 0, explain: "I'd like." },
    { type: 'listen', say: "She'd already left.", options: ["She'd already left.", "She's already left.", 'She already left.'], answer: 0, explain: "She'd." },
    { type: 'fill', q: "We'd ___ go before the traffic. (más vale)", answers: ['better'], explain: "'d better." },
    { type: 'fill', q: "I'd ___ been there before. (nunca)", answers: ['never'], explain: "had never been." },
    { type: 'translate', dir: 'es-en', q: 'Me encantaría ayudar.', answers: ["I'd love to help", 'I would love to help'], explain: "I'd love to." },
    { type: 'order', words: ["that'd", 'great', 'be', 'thanks'], answer: "thanks that'd be great", explain: 'Respuesta natural.' }
  ],
  summary: {
    rules: ["'d + verbo base = would; 'd + participio = had.", "'d better = had; 'd rather = would.", "it'd tiene dos sílabas."],
    avoid: ["Confundir I'd / I'll / I.", 'Omitir la /d/ al hablar.'],
    remember: 'Mira la palabra que sigue al \'d.'
  },
  sources: [
    { name: 'Wikipedia — English auxiliaries and contractions', url: 'https://en.wikipedia.org/wiki/English_auxiliary_verbs' },
    { name: 'Oxford Learner\'s Dictionaries — would', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/would' }
  ],
  verification: 'Valores de \'d (would/had) y expresiones fijas revisados con la descripción de auxiliares del inglés y la entrada de would de Oxford. Las transcripciones de formas débiles (it\'d, that\'d con t alveolar batida) siguen la pronunciación americana general; pendientes de contraste entrada por entrada.'
};
