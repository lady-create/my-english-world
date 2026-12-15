export default {
  id: 'B1-017',
  objective: 'Construir oraciones de futuro con when, as soon as, before, after, until y once, usando presente (no will) en la cláusula de tiempo.',
  learn: [
    'Regla de oro: después de when, as soon as, before, after, until, once → presente, aunque hablemos del futuro.',
    'I\'ll call you when I arrive. (✗ when I will arrive)',
    'Para acción terminada antes: Present Perfect: I\'ll tell you as soon as I\'ve finished.',
    'La otra parte de la frase lleva will, going to o imperativo: Call me as soon as you get home.'
  ],
  realLife: 'Para prometer y coordinar: "I\'ll send it as soon as I get to the office", "Don\'t leave until I arrive", "Text me when you get home".',
  prereq: ['B1-015 Future Forms Review', 'A2-075 When, Before, After', 'A2-076 Zero Conditional'],
  sections: [
    { type: 'grammar', title: '1. Presente después de la conjunción', html: `
<table class="t"><tr><th>Cláusula principal (futuro)</th><th>Cláusula de tiempo (presente)</th></tr>
<tr><td><i>I'<b>ll call</b> you</i></td><td><i><b>when</b> I <b>arrive</b>.</i></td></tr>
<tr><td><i>We'<b>re going to</b> eat</i></td><td><i><b>as soon as</b> Dad <b>gets</b> home.</i></td></tr>
<tr><td><i><b>Wait</b> here</i></td><td><i><b>until</b> I <b>come</b> back.</i></td></tr>
<tr><td><i>She'<b>ll</b> feel better</i></td><td><i><b>after</b> she <b>has</b> some rest.</i></td></tr>
<tr><td><i>I'<b>ll</b> have a shower</i></td><td><i><b>before</b> I <b>go</b> out.</i></td></tr></table>
<p>El orden puede invertirse; entonces va coma: <i><b>When I arrive</b>, I'll call you.</i></p>
<p>En español pasa algo parecido con el subjuntivo: <i>Te llamo cuando <b>llegue</b></i> (no "cuando llegaré").</p>` },
    { type: 'grammar', title: '2. Present Perfect para "cuando ya haya…"', html: `
<div class="card inner"><p>Para subrayar que la primera acción estará <b>terminada</b>, usa Present Perfect:</p>
<p><i>I'll lend you the book <b>when I've read</b> it.</i> (cuando lo haya leído)</p>
<p><i>You can go out <b>once you've done</b> your homework.</i> (una vez que hayas hecho)</p>
<p><i>Don't send it <b>until you've checked</b> it.</i></p></div>
<p><b>once</b> = una vez que · <b>as soon as</b> = en cuanto, apenas · <b>until</b> = hasta que.</p>
<p>⚠️ <b>when</b> en preguntas directas sí lleva will: <i><b>When will</b> you arrive?</i> La regla es solo para cláusulas de tiempo.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'as soon as', es: 'en cuanto, apenas', sounds: 'as SÚUN as', ipa: 'əz ˈsun əz', ex: "I'll call you as soon as I land.", exEs: 'Te llamo en cuanto aterrice.', notes: '' },
      { en: 'once', es: 'una vez que', sounds: 'UÁNS', ipa: 'ˈwʌns', ex: "Once you've finished, you can leave.", exEs: 'Una vez que hayas terminado, puedes irte.', notes: '' },
      { en: 'until', es: 'hasta que', sounds: 'an-TÍL', ipa: 'ənˈtɪl', ex: 'Wait here until I come back.', exEs: 'Espera aquí hasta que vuelva.', notes: '' },
      { en: 'get home', es: 'llegar a casa', sounds: 'get JÓUM', ipa: 'ˈɡɛt ˈhoʊm', ex: 'Text me when you get home.', exEs: 'Escríbeme cuando llegues a casa.', notes: 'Sin "to".' },
      { en: 'lend', es: 'prestar (dar)', sounds: 'LÉND', ipa: 'ˈlɛnd', ex: "I'll lend you the book when I've read it.", exEs: 'Te presto el libro cuando lo haya leído.', notes: 'lend ≠ borrow.' },
      { en: 'borrow', es: 'pedir prestado', sounds: 'BÓ-rou', ipa: 'ˈbɑroʊ', ex: 'Can I borrow your charger?', exEs: '¿Me prestas tu cargador?', notes: '' },
      { en: 'check', es: 'revisar', sounds: 'CHÉK', ipa: 'ˈtʃɛk', ex: "Don't send it until you've checked it.", exEs: 'No lo envíes hasta que lo hayas revisado.', notes: '' },
      { en: 'let someone know', es: 'avisar a alguien', sounds: 'let sam-uan NÓU', ipa: 'ˈlɛt ˌsʌmwən ˈnoʊ', ex: "I'll let you know when I hear something.", exEs: 'Te aviso cuando sepa algo.', notes: '' },
      { en: 'come back', es: 'volver', sounds: 'kam BÆK', ipa: 'ˌkʌm ˈbæk', ex: 'Call me when you come back.', exEs: 'Llámame cuando vuelvas.', notes: '' },
      { en: 'rest', es: 'descanso, descansar', sounds: 'RÉST', ipa: 'ˈrɛst', ex: "You'll feel better after you rest.", exEs: 'Te sentirás mejor después de descansar.', notes: '' },
      { en: 'settle in', es: 'instalarse, adaptarse', sounds: 'se-tol ÍN', ipa: 'ˌsɛt̬l ˈɪn', ex: "Visit us once you've settled in.", exEs: 'Visítanos una vez que te hayas instalado.', notes: '' },
      { en: 'right away', es: 'enseguida', sounds: 'rait a-UÉI', ipa: 'ˌraɪt əˈweɪ', ex: "I'll reply right away.", exEs: 'Responderé enseguida.', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación en frases de dos partes', html: `<p>Cuando la cláusula de tiempo va primero, la voz <b>sube</b> un poco antes de la coma (la frase no ha terminado) y <b>baja</b> al final: <i>When I arrive ↗, I'll call you ↘.</i></p>`,
      items: [{ en: "When I arrive, I'll call you.", ipa: 'wɛn aɪ əˈraɪv aɪl ˈkɔl ju' }, { en: "I'll call you as soon as I land.", ipa: 'aɪl ˈkɔl ju əz ˈsun əz aɪ ˈlænd' }, { en: 'Wait here until I come back.', ipa: 'ˈweɪt ˈhɪr ənˈtɪl aɪ ˌkʌm ˈbæk' }, { en: 'once', ipa: 'ˈwʌns' }] },
    { type: 'secrets', items: [
      { t: 'Piensa en el subjuntivo', d: 'Si en español usarías subjuntivo después de "cuando, en cuanto, hasta que" (llegue, termine, vuelva), en inglés usa presente simple.' },
      { t: 'Lend y borrow', d: 'Lend = yo te doy. Borrow = yo tomo. "Can you lend me…?" y "Can I borrow…?" piden lo mismo desde lados opuestos.' },
      { t: 'Frase de seguridad', d: '"Text me when you get home" es lo que se dicen amigos al despedirse de noche. Muy natural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: despedida en el aeropuerto', lines: [
      { who: 'Mom', en: 'Call me as soon as you land, OK?', es: 'Llámame en cuanto aterrices, ¿sí?' },
      { who: 'You', en: "I will. And I'll send you photos when I get to the hotel.", es: 'Sí. Y te mando fotos cuando llegue al hotel.' },
      { who: 'Mom', en: "Don't go out at night until you know the area.", es: 'No salgas de noche hasta que conozcas la zona.' },
      { who: 'You', en: "Don't worry. Once I've settled in, I'll be fine.", es: 'Tranquila. Una vez que me haya instalado, estaré bien.' },
      { who: 'Mom', en: 'And let me know before you take the tour.', es: 'Y avísame antes de hacer el tour.' },
      { who: 'You', en: "Of course. I'll message you right away.", es: 'Claro. Te escribo enseguida.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I'll call you when I ___ .", options: ['arrive', 'will arrive', 'arrived'], answer: 0, explain: 'Presente después de when.' },
    { type: 'mc', q: 'Wait here ___ I come back.', options: ['until', 'by', 'as soon'], answer: 0, explain: 'hasta que = until.' },
    { type: 'mc', q: "You can go out once you ___ your homework.", options: ["'ve done", "'ll do", 'did'], answer: 0, explain: 'Acción terminada → Present Perfect.' },
    { type: 'fill', q: 'Text me when you ___ home. (get)', answers: ['get'], explain: 'Presente.' },
    { type: 'fill', q: "I'll call you as ___ as I land.", answers: ['soon'], explain: 'as soon as.' },
    { type: 'fill', q: "Can I ___ your charger? (pedir prestado)", answers: ['borrow'], explain: 'borrow.' },
    { type: 'match', pairs: [['once', 'una vez que'], ['right away', 'enseguida'], ['lend', 'prestar'], ['settle in', 'instalarse']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I will tell you when I will know."', answers: ["I'll tell you when I know.", 'I will tell you when I know.', "I'll tell you when I know"], explain: 'Presente en la cláusula de tiempo.' },
    { type: 'translate', dir: 'es-en', q: 'Te aviso cuando sepa algo.', answers: ["I'll let you know when I hear something", "I'll let you know when I know something", 'I will let you know when I hear something', 'I will let you know when I know something'], explain: 'let someone know + presente.' },
    { type: 'speak', say: "I'll send you a message as soon as I get home.", es: 'Promete avisar a alguien.' }
  ],
  test: [
    { type: 'mc', q: '___ will you arrive? (pregunta directa)', options: ['When', 'As soon as'], answer: 0, explain: 'When will…? en preguntas directas sí lleva will.' },
    { type: 'mc', q: "Don't send it until you ___ it.", options: ["'ve checked", "'ll check", 'checking'], answer: 0, explain: 'Present Perfect.' },
    { type: 'mc', q: "She'll feel better after she ___ some rest.", options: ['has', 'will have', 'had'], answer: 0, explain: 'Presente.' },
    { type: 'mc', q: 'When I arrive ___ I\'ll call you.', options: [',', '.'], answer: 0, explain: 'Coma cuando la cláusula va primero.' },
    { type: 'listen', say: "I'll call you as soon as I land.", options: ["I'll call you as soon as I land.", "I'll call you as soon as I can.", "I called you as soon as I landed."], answer: 0, explain: 'land.' },
    { type: 'fill', q: "I'll lend you the book when I've ___ it. (read)", answers: ['read'], explain: 'read (participio).' },
    { type: 'fill', q: 'Call me when you come ___ .', answers: ['back'], explain: 'come back.' },
    { type: 'fix', q: 'Corrige: "As soon as she will get here, we\'ll start."', answers: ["As soon as she gets here, we'll start.", 'As soon as she gets here, we will start.', "As soon as she gets here we'll start.", "As soon as she gets here, we'll start"], explain: 'Presente.' },
    { type: 'translate', dir: 'es-en', q: 'Espera aquí hasta que vuelva.', answers: ['Wait here until I come back', 'Wait here until I get back', 'Wait here till I come back'], explain: 'until + presente.' },
    { type: 'order', words: ['when', 'me', 'get', 'text', 'you', 'home'], answer: 'text me when you get home', explain: 'Imperativo + when + presente.' }
  ],
  summary: {
    rules: ['when, as soon as, before, after, until, once + presente.', 'Present Perfect para "cuando ya haya…".', 'Coma si la cláusula de tiempo va primero.'],
    avoid: ['will después de when / as soon as / until.', 'Confundir lend y borrow.'],
    remember: 'Cuando llegue = when I arrive.'
  },
  sources: [
    { name: 'Wikipedia — Uses of English verb forms (dependent clauses: present for future)', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Oxford Learner\'s Dictionaries — once (conjunction)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/once_1' }
  ],
  verification: 'Uso del presente y del presente perfecto con valor futuro en cláusulas de tiempo revisado con la descripción de usos verbales del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
