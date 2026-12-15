export default {
  id: 'A1-063',
  objective: 'Pedir permiso y hacer peticiones sencillas con can (Can I…? / Can you…?), y dar o negar permiso con amabilidad.',
  learn: [
    'Can I…? = pedir permiso para hacer algo yo.',
    'Can you…? = pedirle a otra persona que haga algo.',
    "Responder: Sure / Of course / Go ahead — Sorry, you can't… / I'm afraid not.",
    "You can / You can't para dar o negar permiso (reglas)."
  ],
  realLife: 'Para pedir usar el baño, sentarte, pasar, tomar una foto o pedir un favor en clase, en el trabajo o de viaje.',
  prereq: ["A1-061 Can and Can't: Ability", "A1-062 How Can and Can't Sound"],
  sections: [
    { type: 'grammar', title: '1. Can I…? vs. Can you…?', html: `
<table class="t"><tr><th>Pregunta</th><th>Quién hace la acción</th><th>Ejemplo</th></tr>
<tr><td><b>Can I</b> + verbo?</td><td>yo (pido permiso)</td><td>Can I open the window? — ¿Puedo abrir la ventana?</td></tr>
<tr><td><b>Can you</b> + verbo?</td><td>tú (te pido un favor)</td><td>Can you open the window? — ¿Puedes abrir la ventana?</td></tr>
<tr><td><b>Can we</b> + verbo?</td><td>nosotros</td><td>Can we sit here? — ¿Podemos sentarnos aquí?</td></tr></table>
<p>Añade <b>please</b> para sonar amable: <i>Can I use your phone, please?</i> o <i>Can you help me, please?</i></p>
<p><b>Can I have…?</b> sirve para pedir cosas: <i>Can I have the menu, please?</i> (¿Me da la carta?).</p>` },
    { type: 'grammar', title: '2. Responder', html: `
<table class="t"><tr><th>Sí</th><th>No (con amabilidad)</th></tr>
<tr><td><b>Sure.</b> / <b>Of course.</b> / <b>Go ahead.</b> (adelante) / <b>No problem.</b></td><td><b>Sorry, you can't.</b> / <b>I'm afraid not.</b> (me temo que no) / <b>Sorry, not right now.</b></td></tr></table>
<p>Al negar, se suele dar una razón: <i>Sorry, you can't park here. It's for staff only.</i></p>
<p><b>Reglas y permisos:</b> <i>You can</i> = está permitido; <i>You can't</i> = está prohibido. <i>You can take photos, but you can't use flash.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Can I…?', es: '¿Puedo…?', sounds: 'kn ÁI', ipa: 'kən aɪ', ex: 'Can I come in?', exEs: '¿Puedo pasar?', notes: 'Permiso.' },
      { en: 'Can you…?', es: '¿Puedes…?', sounds: 'kn YU', ipa: 'kən ju', ex: 'Can you repeat that, please?', exEs: '¿Puedes repetir eso, por favor?', notes: 'Petición.' },
      { en: 'Sure.', es: 'Claro.', sounds: 'SHÚR', ipa: 'ʃʊr', ex: 'Can I sit here? — Sure.', exEs: '¿Me puedo sentar aquí? — Claro.', notes: 'Muy común en EE. UU.' },
      { en: 'Go ahead.', es: 'Adelante.', sounds: 'góu a-JÉD', ipa: 'ˈɡoʊ əˈhɛd', ex: 'Can I ask a question? — Go ahead.', exEs: '¿Puedo hacer una pregunta? — Adelante.', notes: 'Dar permiso.' },
      { en: "I'm afraid not.", es: 'Me temo que no.', sounds: 'aim a-FRÉID nat', ipa: 'aɪm əˈfreɪd ˈnɑt', ex: "Can I pay later? — I'm afraid not.", exEs: '¿Puedo pagar después? — Me temo que no.', notes: 'Negativa cortés.' },
      { en: 'borrow', es: 'pedir prestado', sounds: 'BÁ-rou', ipa: 'ˈbɑroʊ', ex: 'Can I borrow your pen?', exEs: '¿Me prestas tu lapicero?', notes: 'Yo recibo: borrow.' },
      { en: 'lend', es: 'prestar', sounds: 'LÉND', ipa: 'lɛnd', ex: 'Can you lend me your pen?', exEs: '¿Me prestas tu lapicero?', notes: 'Tú das: lend me.' },
      { en: 'use', es: 'usar', sounds: 'YÚS', ipa: 'juz', ex: 'Can I use the bathroom?', exEs: '¿Puedo usar el baño?', notes: 'Verbo: /juz/ con z.' },
      { en: 'open / close', es: 'abrir / cerrar', sounds: 'ÓU-pen / KLÓUS', ipa: 'ˈoʊpən / kloʊz', ex: 'Can you close the door, please?', exEs: '¿Puedes cerrar la puerta, por favor?', notes: 'close (verbo) con /z/.' },
      { en: 'turn on / turn off', es: 'encender / apagar', sounds: 'tern ÓN / tern ÓF', ipa: 'ˈtɜrn ˈɑn / ˈtɜrn ˈɔf', ex: 'Can I turn on the light?', exEs: '¿Puedo prender la luz?', notes: 'Aparatos y luces.' },
      { en: 'take a photo', es: 'tomar una foto', sounds: 'téik a FÓU-tou', ipa: 'ˈteɪk ə ˈfoʊtoʊ', ex: 'Can you take a photo of us?', exEs: '¿Nos puedes tomar una foto?', notes: 'take, no "do".' },
      { en: 'come in', es: 'pasar, entrar', sounds: 'kom ÍN', ipa: 'ˈkʌm ˈɪn', ex: 'Can I come in? — Yes, come in!', exEs: '¿Puedo pasar? — ¡Sí, pasa!', notes: 'Al tocar una puerta.' }
    ] },
    { type: 'pron', title: '4. Entonación amable', html: `<p>Las preguntas de sí/no como <i>Can I…?</i> suben de tono al final ↗. Una entonación plana puede sonar exigente. Escucha y repite subiendo al final.</p>`,
      items: [{ en: 'Can I come in?', ipa: 'kən aɪ ˈkʌm ˈɪn' }, { en: 'Can you help me, please?', ipa: 'kən ju ˈhɛlp mi ˈpliz' }, { en: 'Can I borrow your pen?', ipa: 'kən aɪ ˈbɑroʊ jər ˈpɛn' }, { en: 'Sure, go ahead.', ipa: 'ˈʃʊr ˈɡoʊ əˈhɛd' }] },
    { type: 'secrets', items: [
      { t: 'borrow vs. lend', d: '"¿Me prestas…?" tiene dos versiones: Can I borrow your pen? (yo tomo) o Can you lend me your pen? (tú das). ✗ Can you borrow me… es un error típico.' },
      { t: 'May I…?', d: '"May I come in?" es más formal que Can I. Lo oirás en hoteles, entrevistas o con profesores. Can I es perfectamente educado en casi todo.' },
      { t: 'Can I get…?', d: 'En cafeterías de EE. UU. la gente pide "Can I get a coffee?". Significa "¿Me da un café?", no "¿puedo ir a buscarlo?".' },
      { t: 'Do you mind…?', d: 'Para pedir con mucha delicadeza: "Do you mind if I sit here?" Ojo: se responde "No, not at all" para decir que sí puedes (¡no me molesta!).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: primer día en la oficina', lines: [
      { who: 'You', en: 'Hi, can I sit here?', es: 'Hola, ¿me puedo sentar aquí?' },
      { who: 'Mia', en: "Sure, go ahead. You're new, right?", es: 'Claro, adelante. Eres nueva, ¿verdad?' },
      { who: 'You', en: 'Yes. Can I ask you a question? Can I use this printer?', es: 'Sí. ¿Te puedo hacer una pregunta? ¿Puedo usar esta impresora?' },
      { who: 'Mia', en: "Of course. But you can't use the one in the manager's office.", es: 'Por supuesto. Pero no puedes usar la de la oficina del gerente.' },
      { who: 'You', en: 'OK. And can you lend me a pen? I forgot mine.', es: 'Ok. ¿Y me prestas un lapicero? Olvidé el mío.' },
      { who: 'Mia', en: 'No problem. Here you are.', es: 'No hay problema. Aquí tienes.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Quieres permiso para abrir la ventana:', options: ['Can you open the window?', 'Can I open the window?', 'I can open the window.'], answer: 1, explain: 'Can I = permiso para mí.' },
    { type: 'mc', q: 'Quieres que tu amigo cierre la puerta:', options: ['Can I close the door?', 'Can you close the door, please?', 'You close door.'], answer: 1, explain: 'Can you = favor.' },
    { type: 'mc', q: '"Go ahead" significa…', options: ['Vete', 'Adelante (sí puedes)', 'Sigue recto'], answer: 1, explain: 'Dar permiso.' },
    { type: 'fill', q: 'Can I ___ your pen? (pedir prestado)', answers: ['borrow'], explain: 'borrow = tomar prestado.' },
    { type: 'fill', q: 'Can you ___ me your pen? (prestar)', answers: ['lend'], explain: 'lend = dar prestado.' },
    { type: 'match', pairs: [['Sure.', 'Claro.'], ["I'm afraid not.", 'Me temo que no.'], ['Come in!', '¡Pasa!'], ['No problem.', 'No hay problema.']], explain: 'Respuestas.' },
    { type: 'order', words: ['I', 'Can', 'bathroom', 'the', 'use'], answer: 'Can I use the bathroom', explain: 'Can I + verbo…' },
    { type: 'fix', q: 'Corrige: "Can you borrow me your book?"', answers: ['Can you lend me your book?', 'Can I borrow your book?', 'Can you lend me your book', 'Can I borrow your book'], explain: 'lend me o Can I borrow.' },
    { type: 'translate', dir: 'es-en', q: '¿Nos puedes tomar una foto?', answers: ['Can you take a photo of us?', 'Can you take a picture of us?', 'Can you take a photo of us please?', 'Can you take a picture of us please?'], explain: 'take a photo of us.' },
    { type: 'speak', say: 'Excuse me, can I sit here?', es: 'Disculpa, ¿me puedo sentar aquí? (sube el tono al final)' }
  ],
  test: [
    { type: 'mc', q: '"Can I have the menu, please?" significa…', options: ['¿Tengo la carta?', '¿Me da la carta, por favor?', '¿Puedo tener una carta en casa?'], answer: 1, explain: 'Can I have = pedir algo.' },
    { type: 'mc', q: 'Respuesta cortés negativa:', options: ['No.', "I'm afraid not.", 'Never.'], answer: 1, explain: "I'm afraid not." },
    { type: 'mc', q: 'Una señal dice "You can\'t smoke here". Significa…', options: ['Puedes fumar.', 'Prohibido fumar aquí.', 'No sabes fumar.'], answer: 1, explain: "You can't = prohibido." },
    { type: 'mc', q: 'Más formal que "Can I…?":', options: ['May I…?', 'Do I…?', 'Will I…?'], answer: 0, explain: 'May I…?' },
    { type: 'listen', say: 'Can you repeat that, please?', options: ['Can you repeat that, please?', 'Can I repeat that, please?', 'Can you read that, please?'], answer: 0, explain: 'Pedir que repitan.' },
    { type: 'fill', q: 'Can I ___ on the light? (prender)', answers: ['turn'], explain: 'turn on.' },
    { type: 'fill', q: 'Can I come ___? (pasar)', answers: ['in'], explain: 'come in.' },
    { type: 'translate', dir: 'es-en', q: '¿Puedo usar tu teléfono?', answers: ['Can I use your phone?', 'Can I use your phone, please?', 'Can I use your phone please?'], explain: 'Can I use…?' },
    { type: 'translate', dir: 'es-en', q: '¿Me puedes ayudar, por favor?', answers: ['Can you help me, please?', 'Can you help me please?', 'Can you help me please'], explain: 'Can you help me?' },
    { type: 'translate', dir: 'en-es', q: 'You can take photos, but you can\'t use flash.', answers: ['Puedes tomar fotos, pero no puedes usar flash', 'Puede tomar fotos, pero no puede usar flash', 'Se pueden tomar fotos, pero no se puede usar flash', 'Puedes tomar fotos pero no puedes usar flash'], explain: 'can / can\'t = permitido / prohibido.' }
  ],
  summary: {
    rules: ['Can I…? = permiso. Can you…? = favor.', 'Can I have…? = pedir algo.', "Sí: Sure / Of course / Go ahead. No: I'm afraid not / Sorry, you can't.", "You can / You can't = permitido / prohibido."],
    avoid: ['"Can you borrow me…?" (es lend me).', 'Entonación plana que suena exigente.', 'Olvidar please.'],
    remember: 'Can I…? para mí; Can you…? para ti. Y siempre please.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Can (permission and requests)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/can' },
    { name: 'Cambridge Dictionary — Borrow or lend?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/borrow-or-lend' }
  ],
  verification: 'Usos de can para permiso y peticiones, y borrow/lend, contrastados con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
