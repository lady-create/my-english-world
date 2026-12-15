export default {
  id: 'B1-062',
  objective: 'Expresar necesidad y ausencia de necesidad con need to, don\'t need to y needn\'t, y usar need + sustantivo o need + -ing.',
  learn: [
    'need to + verbo = necesitar hacer algo: I need to buy milk.',
    "don't need to = no hace falta (igual que don't have to): You don't need to call me.",
    "needn't + verbo (sin to) = no hace falta; es más británico y algo formal: You needn't worry.",
    'need + sustantivo: I need a break. / need + -ing (sentido pasivo): The car needs washing = needs to be washed.'
  ],
  realLife: 'Decir lo que necesitas en una tienda o trámite, tranquilizar a alguien ("you don\'t need to worry") y hablar de reparaciones en casa.',
  prereq: ["B1-061 Must or Have To?", "A2-042 Have To and Don't Have To", 'A2-063 Verbs + To'],
  sections: [
    { type: 'grammar', title: '1. need to y don\'t need to', html: `
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th><th>Pasado</th></tr>
<tr><td><i>I <b>need to</b> leave.</i></td><td><i>I <b>don't need to</b> leave.</i></td><td><i><b>Do</b> I <b>need to</b> leave?</i></td><td><i>I <b>needed to</b> leave.</i></td></tr>
<tr><td><i>She <b>needs to</b> rest.</i></td><td><i>She <b>doesn't need to</b> rest.</i></td><td><i><b>Does</b> she <b>need to</b> rest?</i></td><td><i>She <b>didn't need to</b> rest.</i></td></tr></table>
<div class="card inner"><p><b>need to</b> funciona como un verbo normal: lleva <i>do/does/did</i> y <b>-s</b> con he/she/it.</p></div>` },
    { type: 'grammar', title: '2. needn\'t y need + -ing', html: `
<table class="t"><tr><th>Forma</th><th>Ejemplo</th><th>Nota</th></tr>
<tr><td>needn't + verbo base</td><td><i>You <b>needn't</b> bring food.</i></td><td>Como modal: sin to, sin -s. Más británico.</td></tr>
<tr><td>need + sustantivo</td><td><i>I <b>need</b> a new phone.</i></td><td>Muy común.</td></tr>
<tr><td>need + -ing</td><td><i>The plants <b>need watering</b>.</i></td><td>= need to be watered.</td></tr>
<tr><td>need to be + participio</td><td><i>The form <b>needs to be signed</b>.</i></td><td>Igual, más común en EE. UU.</td></tr></table>
<div class="card inner"><p><b>Error típico:</b> ✗ <i>You needn't to worry.</i> ✓ <i>You needn't worry.</i> / ✓ <i>You don't need to worry.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'need', es: 'necesitar; necesidad', sounds: 'NÍID', ipa: 'ˈnid', ex: 'I need a break.', exEs: 'Necesito un descanso.', notes: '' },
      { en: 'break', es: 'descanso, pausa', sounds: 'BRÉIK', ipa: 'ˈbreɪk', ex: "Let's take a ten-minute break.", exEs: 'Tomemos un descanso de diez minutos.', notes: '' },
      { en: 'worry', es: 'preocuparse', sounds: 'UÉ-ri', ipa: 'ˈwəri', ex: "You don't need to worry.", exEs: 'No tienes que preocuparte.', notes: '' },
      { en: 'water (v.)', es: 'regar', sounds: 'UÓ-ter', ipa: 'ˈwɔtər', ex: 'The plants need watering.', exEs: 'Hay que regar las plantas.', notes: 'EE. UU.: t suave, "uó-der".' },
      { en: 'repair', es: 'reparar; reparación', sounds: 'ri-PÉR', ipa: 'rɪˈpɛr', ex: 'The roof needs repairing.', exEs: 'Hay que reparar el techo.', notes: '' },
      { en: 'form', es: 'formulario', sounds: 'FÓRM', ipa: 'ˈfɔrm', ex: 'The form needs to be signed.', exEs: 'El formulario tiene que firmarse.', notes: '' },
      { en: 'sign', es: 'firmar', sounds: 'SÁIN', ipa: 'ˈsaɪn', ex: 'Please sign here.', exEs: 'Firme aquí, por favor.', notes: 'La g no suena.' },
      { en: 'appointment', es: 'cita', sounds: 'a-PÓINT-ment', ipa: 'əˈpɔɪntmənt', ex: 'Do I need an appointment?', exEs: '¿Necesito cita?', notes: '' },
      { en: 'in advance', es: 'con antelación', sounds: 'in ad-VÁNS', ipa: 'ɪn ədˈvæns', ex: 'You need to book in advance.', exEs: 'Hay que reservar con antelación.', notes: '' },
      { en: 'iron (v.)', es: 'planchar', sounds: 'ÁI-ern', ipa: 'ˈaɪərn', ex: 'This shirt needs ironing.', exEs: 'Hay que planchar esta camisa.', notes: 'La r casi no se oye.' },
      { en: 'urgent', es: 'urgente', sounds: 'ÉR-yent', ipa: 'ˈərdʒənt', ex: "It's not urgent.", exEs: 'No es urgente.', notes: '' },
      { en: 'cash', es: 'efectivo', sounds: 'KÁSH', ipa: 'ˈkæʃ', ex: "You don't need cash; they take cards.", exEs: 'No necesitas efectivo; aceptan tarjeta.', notes: '' }
    ] },
    { type: 'pron', title: '4. need to y needn\'t', html: `<p>En <i>need to</i> la d casi desaparece antes de la t: /ˈnit tə/ ("níi-ta"). En <i>needn't</i> se oyen dos sílabas: /ˈnidənt/. <i>sign</i> e <i>iron</i> tienen letras mudas.</p>`,
      items: [{ en: 'I need to go.', ipa: 'aɪ ˈnid tə ˈgoʊ' }, { en: "You needn't worry.", ipa: 'ju ˈnidənt ˈwəri' }, { en: 'sign', ipa: 'ˈsaɪn' }, { en: 'iron', ipa: 'ˈaɪərn' }] },
    { type: 'secrets', items: [
      { t: 'La opción segura', d: "Si no recuerdas si needn't lleva to o no, usa don't need to: es correcta siempre y es la más común en EE. UU." },
      { t: 'Tranquilizar con need', d: '"You don\'t need to apologize" (no hace falta que te disculpes) es una frase amable muy útil cuando alguien se siente mal por un pequeño error.' },
      { t: 'Casa y reparaciones', d: 'Con cosas, need + -ing es muy natural: "My hair needs cutting", "The car needs fixing". Te ahorra la pasiva.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: trámite en la municipalidad', lines: [
      { who: 'You', en: 'Hi. I need to renew my parking permit. Do I need an appointment?', es: 'Hola. Necesito renovar mi permiso de estacionamiento. ¿Necesito cita?' },
      { who: 'Clerk', en: "No, you don't need to book. But you need to fill in this form.", es: 'No, no hace falta reservar. Pero tiene que llenar este formulario.' },
      { who: 'You', en: 'Does it need to be signed by the owner of the car?', es: '¿Tiene que firmarlo el dueño del carro?' },
      { who: 'Clerk', en: "Yes. And you'll need to pay the fee. You needn't bring cash; we take cards.", es: 'Sí. Y tendrá que pagar la tasa. No hace falta traer efectivo; aceptamos tarjeta.' },
      { who: 'You', en: 'Great. I was worried it was complicated.', es: 'Genial. Me preocupaba que fuera complicado.' },
      { who: 'Clerk', en: "Don't worry. It only takes ten minutes.", es: 'No se preocupe. Solo toma diez minutos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "¿Cuál es correcta?", options: ["You needn't worry.", "You needn't to worry.", "You don't need worry."], answer: 0, explain: "needn't + verbo sin to." },
    { type: 'mc', q: '"The plants need watering" significa…', options: ['Hay que regar las plantas.', 'Las plantas están regando.'], answer: 0, explain: 'need + -ing = pasiva.' },
    { type: 'mc', q: '___ she need to bring her passport?', options: ['Does', 'Needs', 'Is'], answer: 0, explain: 'need to usa do/does.' },
    { type: 'fill', q: 'I ___ a break. (necesito)', answers: ['need'], explain: 'need + sustantivo.' },
    { type: 'fill', q: 'This shirt needs ___ . (planchar)', answers: ['ironing'], explain: 'need + -ing.' },
    { type: 'fill', q: 'You need to book in ___ . (con antelación)', answers: ['advance'], explain: 'in advance.' },
    { type: 'match', pairs: [['appointment', 'cita'], ['form', 'formulario'], ['sign', 'firmar'], ['cash', 'efectivo']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She need to rest."', answers: ['She needs to rest.', 'She needs to rest'], explain: 'need to lleva -s.' },
    { type: 'translate', dir: 'es-en', q: 'No hace falta que te disculpes.', answers: ["You don't need to apologize", "You needn't apologize", "You don't need to apologise", "You needn't apologise"], explain: "don't need to / needn't." },
    { type: 'speak', say: "You don't need to book, but you need to fill in this form.", es: 'Pronuncia "níi-ta".' },
    { type: 'write', q: 'Escribe 4 frases sobre tu casa o tus planes: 2 cosas que necesitas hacer, 1 que no hace falta hacer y 1 cosa que "needs + -ing".', model: "I need to buy a birthday present for my sister. I also need to call the bank. I don't need to cook tonight because we're eating out. My bike needs fixing.", checklist: ['Usé need to dos veces', "Usé don't need to o needn't", 'Usé need + -ing'] }
  ],
  test: [
    { type: 'mc', q: "\"You don't need to come\" ≈", options: ["You don't have to come.", "You mustn't come."], answer: 0, explain: 'No necesario.' },
    { type: 'mc', q: 'Pasado negativo:', options: ["I didn't need to wait.", "I needn't to wait.", "I don't needed to wait."], answer: 0, explain: "didn't need to." },
    { type: 'mc', q: '"The form needs to be signed" ≈', options: ['The form needs signing.', 'The form needs to sign.'], answer: 0, explain: 'Sentido pasivo.' },
    { type: 'mc', q: '¿Qué letra no suena en "sign"?', options: ['g', 's', 'n'], answer: 0, explain: '/saɪn/.' },
    { type: 'listen', say: "You needn't bring cash; we take cards.", options: ["You needn't bring cash; we take cards.", "You need to bring cash; we don't take cards.", "You needn't bring cards; we take cash."], answer: 0, explain: "needn't bring cash." },
    { type: 'fill', q: 'The roof needs ___ . (reparar)', answers: ['repairing', 'fixing'], explain: 'need + -ing.' },
    { type: 'fill', q: "It's not ___ . (urgente)", answers: ['urgent'], explain: 'urgent.' },
    { type: 'fix', q: 'Corrige: "Do I need make an appointment?"', answers: ['Do I need to make an appointment?', 'Do I need to make an appointment'], explain: 'need to + verbo.' },
    { type: 'translate', dir: 'es-en', q: 'Mi carro necesita un lavado. (usa need + -ing)', answers: ['My car needs washing', 'My car needs cleaning'], explain: 'needs washing.' },
    { type: 'order', words: ['to', 'need', "don't", 'You', 'worry'], answer: "You don't need to worry", explain: "don't need to." }
  ],
  summary: {
    rules: ['need to + verbo: verbo normal con do/does y -s.', "needn't + verbo sin to (británico).", 'need + -ing = necesita ser + participio.'],
    avoid: ["needn't to…", 'She need to…', "Confundir don't need to con mustn't."],
    remember: "Ante la duda: don't need to."
  },
  sources: [
    { name: 'Wikipedia — English modal verbs (need, dare)', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' },
    { name: 'Wikipedia — English auxiliary verbs', url: 'https://en.wikipedia.org/wiki/English_auxiliary_verbs' }
  ],
  verification: 'Uso de need como verbo léxico (need to, do-support) y como semimodal (needn\'t + infinitivo sin to) revisado con los artículos sobre verbos modales y auxiliares; need + -ing con sentido pasivo es uso estándar descrito en gramáticas de referencia. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
