export default {
  id: 'A1-087',
  objective: 'Hacer y recibir llamadas telefónicas sencillas: saludar, identificarte, preguntar por alguien, dejar y tomar un mensaje, deletrear y dar números, y resolver problemas de audio.',
  learn: [
    "Abrir una llamada: Hello, this is Ana. / Hi, it's Ana. (no ✗ I am Ana).",
    'Preguntar por alguien: Can I speak to…, please? / Is … there?',
    'Respuestas: Speaking. / Hold on, please. / Sorry, he\'s not here right now.',
    'Mensajes: Can I leave a message? / Can I take a message? / Can you ask her to call me back?'
  ],
  realLife: 'Para llamar a un hotel, un consultorio, una empresa o un amigo, y para contestar el teléfono en el trabajo sin pánico.',
  prereq: ['A1-027 What Are You Doing? (On the Phone)', 'A1-064 Could You...?', "A1-062 How Can and Can't Sound"],
  sections: [
    { type: 'text', title: '1. Frases clave de una llamada', html: `
<table class="t"><tr><th>Momento</th><th>Quien llama</th><th>Quien contesta</th></tr>
<tr><td>Saludo</td><td>Hi, <b>this is</b> Ana (from ABC). / Hi, <b>it's</b> Ana.</td><td>Hello? / Good morning, Hotel Sol. <b>How can I help you?</b></td></tr>
<tr><td>Pedir a alguien</td><td><b>Can I speak to</b> Mr. Ruiz, please? / <b>Is</b> Tom <b>there</b>?</td><td><b>Speaking.</b> (soy yo) / <b>Hold on</b>, please. / <b>Who's calling?</b></td></tr>
<tr><td>No está</td><td>—</td><td>Sorry, <b>he's not available</b> right now. <b>Can I take a message?</b></td></tr>
<tr><td>Mensaje</td><td><b>Can I leave a message?</b> / Can you ask him to <b>call me back</b>?</td><td>Sure. <b>What's your number?</b> / Could you spell your name?</td></tr>
<tr><td>Despedida</td><td>Thanks for your help. Bye!</td><td>Thank you for calling. Bye!</td></tr></table>
<p>En inglés, al teléfono <b>no se dice "I am Ana"</b>: se dice <b>"This is Ana"</b> o <b>"It's Ana"</b>.</p>` },
    { type: 'text', title: '2. Problemas en la línea y números', html: `
<ul>
<li><i>Sorry, <b>I can't hear you</b>.</i> · <i><b>You're breaking up.</b></i> (Se corta.) · <i>Could you speak up, please?</i> (más fuerte)</li>
<li><i>Sorry, <b>wrong number</b>.</i> (número equivocado) · <i>The line is busy.</i> (está ocupado)</li>
<li><i>Let me call you back.</i> (te devuelvo la llamada)</li>
</ul>
<p><b>Números de teléfono:</b> se dicen dígito por dígito, en grupos: <i>987 654 321</i> → <i>nine-eight-seven, six-five-four, three-two-one</i>. El <b>0</b> se dice <i>"oh"</i> (o <i>zero</i>). Dos iguales seguidos: <i>double</i> (UK): 77 → <i>double seven</i>, aunque en EE. UU. es más común <i>seven seven</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'This is…', es: 'Habla… / Soy… (al teléfono)', sounds: 'DÍS iz', ipa: 'ˈðɪs ɪz', ex: 'Hi, this is Carla from the dentist.', exEs: 'Hola, habla Carla, del dentista.', notes: 'No "I am".' },
      { en: 'Can I speak to…?', es: '¿Puedo hablar con…?', sounds: 'kn ai SPÍK tu', ipa: 'kən aɪ ˈspik tu', ex: 'Can I speak to Mrs. Lee, please?', exEs: '¿Puedo hablar con la señora Lee, por favor?', notes: 'speak to / with.' },
      { en: 'Speaking.', es: 'Soy yo. / Con él/ella.', sounds: 'SPÍ-king', ipa: 'ˈspikɪŋ', ex: 'Can I speak to Tom? — Speaking.', exEs: '¿Puedo hablar con Tom? — Con él.', notes: 'Respuesta corta.' },
      { en: 'Hold on, please.', es: 'Espere un momento, por favor.', sounds: 'JÓULD on PLÍS', ipa: 'ˈhoʊld ˈɑn ˈpliz', ex: "Hold on, please. I'll get her.", exEs: 'Un momento, por favor. Se la paso.', notes: 'También Just a moment.' },
      { en: "Who's calling?", es: '¿De parte de quién?', sounds: 'JUZ KÓ-ling', ipa: 'ˈhuz ˈkɔlɪŋ', ex: "May I ask who's calling?", exEs: '¿De parte de quién?', notes: 'Pregunta de sujeto (A1-082).' },
      { en: 'leave a message', es: 'dejar un mensaje', sounds: 'LÍV a MÉ-sich', ipa: 'ˈliv ə ˈmɛsɪdʒ', ex: 'Can I leave a message?', exEs: '¿Puedo dejar un mensaje?', notes: 'Quien llama.' },
      { en: 'take a message', es: 'tomar un mensaje', sounds: 'TÉIK a MÉ-sich', ipa: 'ˈteɪk ə ˈmɛsɪdʒ', ex: 'Can I take a message?', exEs: '¿Quiere dejarle un mensaje?', notes: 'Quien contesta.' },
      { en: 'call back', es: 'devolver la llamada', sounds: 'kol BÆK', ipa: 'ˈkɔl ˈbæk', ex: 'Can you ask her to call me back?', exEs: '¿Le puede pedir que me devuelva la llamada?', notes: 'call me back.' },
      { en: 'wrong number', es: 'número equivocado', sounds: 'RÓNG NÓM-ber', ipa: 'ˈrɔŋ ˈnʌmbər', ex: 'Sorry, I think you have the wrong number.', exEs: 'Lo siento, creo que se equivocó de número.', notes: 'w muda.' },
      { en: "You're breaking up.", es: 'Se está cortando.', sounds: 'yur BRÉI-king óp', ipa: 'jʊr ˈbreɪkɪŋ ˈʌp', ex: "Sorry, you're breaking up. Can you repeat that?", exEs: 'Perdón, se corta. ¿Puedes repetir?', notes: 'Mala señal.' },
      { en: 'speak up', es: 'hablar más fuerte', sounds: 'spik ÓP', ipa: 'ˈspik ˈʌp', ex: 'Could you speak up, please?', exEs: '¿Podría hablar más fuerte, por favor?', notes: 'No es "hablar arriba".' },
      { en: 'available', es: 'disponible', sounds: 'a-VÉI-la-bol', ipa: 'əˈveɪləbəl', ex: "She's not available right now.", exEs: 'Ella no está disponible ahora.', notes: 'Fórmula de oficina.' }
    ] },
    { type: 'pron', title: '4. Números al teléfono', html: `<p>Practica leer números en grupos, con una pequeña pausa entre grupos y tono que sube al final de cada grupo menos el último.</p>`,
      items: [{ en: 'nine-eight-seven, six-five-four, three-two-one', ipa: 'ˈnaɪn ˈeɪt ˈsɛvən ˈsɪks ˈfaɪv ˈfɔr ˈθri ˈtu ˈwʌn' }, { en: 'oh', ipa: 'oʊ' }, { en: 'This is Ana speaking.', ipa: 'ˈðɪs ɪz ˈænə ˈspikɪŋ' }, { en: 'Can I take a message?', ipa: 'kən aɪ ˈteɪk ə ˈmɛsɪdʒ' }] },
    { type: 'secrets', items: [
      { t: 'El teléfono es más difícil', d: 'Sin gestos ni labios, entender es más difícil. Es normal. Usa sin vergüenza: "Could you speak more slowly?", "Could you spell that?".' },
      { t: 'Repite los datos', d: 'Repite números y nombres para confirmar: "So that\'s 987 654 321, right?" Evita errores.' },
      { t: 'Deletrear con palabras', d: 'Para letras confusas (B/V, M/N): "B as in boy, V as in Victor". Lo aprendiste en A0; al teléfono es oro.' },
      { t: 'Voicemail', d: 'Buzón de voz. Mensaje modelo: "Hi, this is Ana. Please call me back at 987 654 321. Thanks!"' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llamada a una clínica', lines: [
      { who: 'Receptionist', en: 'Good morning, Sunshine Clinic. How can I help you?', es: 'Buenos días, Clínica Sunshine. ¿En qué le puedo ayudar?' },
      { who: 'You', en: 'Hi, this is Lucía Torres. Can I speak to Dr. Brown, please?', es: 'Hola, habla Lucía Torres. ¿Puedo hablar con el doctor Brown, por favor?' },
      { who: 'Receptionist', en: "I'm sorry, he's not available right now. Can I take a message?", es: 'Lo siento, ahora no está disponible. ¿Quiere dejarle un mensaje?' },
      { who: 'You', en: 'Yes, please. Can you ask him to call me back?', es: 'Sí, por favor. ¿Le puede pedir que me devuelva la llamada?' },
      { who: 'Receptionist', en: "Of course. Sorry, you're breaking up. Could you spell your last name?", es: 'Claro. Perdón, se está cortando. ¿Podría deletrear su apellido?' },
      { who: 'You', en: 'T-O-R-R-E-S. And my number is 987 654 321.', es: 'T-O-R-R-E-S. Y mi número es 987 654 321.' },
      { who: 'Receptionist', en: "So that's 987 654 321, right? Thank you for calling, Ms. Torres.", es: 'Entonces es 987 654 321, ¿cierto? Gracias por llamar, señora Torres.' },
      { who: 'You', en: 'Right. Thanks a lot. Bye!', es: 'Correcto. Muchas gracias. ¡Adiós!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Te identificas al teléfono:', options: ['I am Ana.', 'This is Ana.', 'Here Ana is.'], answer: 1, explain: 'This is / It\'s…' },
    { type: 'mc', q: '"Can I speak to Tom?" Tú eres Tom:', options: ['Speaking.', "I'm Tom here.", 'Yes, me.'], answer: 0, explain: 'Speaking = soy yo.' },
    { type: 'mc', q: '"Hold on, please" significa…', options: ['Cuelgue.', 'Espere un momento.', 'Hable más fuerte.'], answer: 1, explain: 'Espere.' },
    { type: 'fill', q: 'Can I ___ a message? (quien llama: dejar)', answers: ['leave'], explain: 'leave a message.' },
    { type: 'fill', q: 'Can I ___ a message? (quien contesta: tomar)', answers: ['take'], explain: 'take a message.' },
    { type: 'fill', q: 'Could you speak ___, please? (más fuerte)', answers: ['up'], explain: 'speak up.' },
    { type: 'match', pairs: [['wrong number', 'número equivocado'], ["You're breaking up.", 'Se está cortando.'], ["Who's calling?", '¿De parte de quién?'], ['available', 'disponible']], explain: 'Frases del teléfono.' },
    { type: 'order', words: ['ask', 'Can', 'call', 'her', 'me', 'you', 'to', 'back'], answer: 'Can you ask her to call me back', explain: 'ask her to call me back.' },
    { type: 'translate', dir: 'es-en', q: '¿Puedo hablar con la señora Díaz, por favor?', answers: ['Can I speak to Mrs. Díaz, please?', 'Can I speak to Mrs Díaz, please?', 'Could I speak to Mrs. Díaz, please?', 'Can I speak with Mrs. Díaz, please?', 'Can I speak to Ms. Díaz, please?'], explain: 'Can I speak to…?' },
    { type: 'speak', say: "Hi, this is Ana. Can I leave a message?", es: 'Hola, habla Ana. ¿Puedo dejar un mensaje?' }
  ],
  test: [
    { type: 'mc', q: 'El 0 en un número de teléfono se dice a menudo…', options: ['"oh"', '"nothing"', '"circle"'], answer: 0, explain: '"oh" o zero.' },
    { type: 'mc', q: '"She\'s not available right now" significa…', options: ['Ella no existe.', 'Ella no está disponible ahora.', 'Ella no tiene teléfono.'], answer: 1, explain: 'available = disponible.' },
    { type: 'mc', q: 'Llamaste al número equivocado. Dices:', options: ['Sorry, wrong number.', 'Who are you?', 'Bad phone.'], answer: 0, explain: 'Wrong number.' },
    { type: 'mc', q: 'Para confirmar un número:', options: ["So that's 555 1234, right?", 'Again all.', 'I know.'], answer: 0, explain: 'Repetir + right?' },
    { type: 'listen', say: 'Can I take a message?', options: ['Can I take a message?', 'Can I make a massage?', 'Can I take a passage?'], answer: 0, explain: 'take a message.' },
    { type: 'listen-type', say: 'nine eight seven six five four', answers: ['987654', '987 654', 'nine eight seven six five four'], explain: 'Dígito por dígito.' },
    { type: 'fill', q: 'May I ask who\'s ___? (llamando)', answers: ['calling'], explain: "who's calling." },
    { type: 'translate', dir: 'es-en', q: 'Lo siento, no te escucho.', answers: ["Sorry, I can't hear you", "I'm sorry, I can't hear you", "Sorry I can't hear you", 'Sorry, I cannot hear you'], explain: "I can't hear you." },
    { type: 'translate', dir: 'es-en', q: 'Te devuelvo la llamada.', answers: ["I'll call you back", 'Let me call you back', 'I will call you back', "I'll call you back."], explain: 'call you back.' },
    { type: 'translate', dir: 'en-es', q: 'Hi, this is Ana from the bank.', answers: ['Hola, habla Ana, del banco', 'Hola, habla Ana del banco', 'Hola, soy Ana, del banco', 'Hola, soy Ana del banco'], explain: 'This is = habla / soy.' }
  ],
  summary: {
    rules: ["This is / It's + nombre (no I am).", 'Can I speak to…? → Speaking / Hold on / Not available.', 'leave (quien llama) / take (quien contesta) a message.', 'Números dígito por dígito; 0 = "oh".'],
    avoid: ['"I am Ana" al teléfono.', 'Confundir leave y take a message.', 'Asentir sin entender: pide que repitan.'],
    remember: 'Al teléfono: This is…, Can I speak to…?, Could you call me back?'
  },
  sources: [
    { name: 'Cambridge Dictionary — Speaking on the telephone', url: 'https://dictionary.cambridge.org/grammar/british-grammar/speaking-on-the-telephone' },
    { name: 'Oxford Learner\'s Dictionaries — break up (phrasal verb)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/break-up' }
  ],
  verification: 'Fórmulas telefónicas contrastadas con Cambridge Grammar. Lectura de números (oh / double) según usos descritos en diccionarios Oxford y Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
