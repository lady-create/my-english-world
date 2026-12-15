export default {
  id: 'A0-011',
  objective: 'Saludar y despedirte en inglés de forma natural según el momento del día.',
  learn: ['Saludos básicos: hello, hi, good morning…', 'Despedidas: goodbye, bye, see you…', 'Cuándo usar good night (¡no es un saludo!).', 'Cómo responder a un saludo.'],
  realLife: 'Saludar bien es lo primero que harás en cualquier conversación: en una tienda, en el trabajo, por teléfono o con amigos.',
  prereq: ['A0-001 Welcome to English'],
  sections: [
    { type: 'text', title: '1. Saludos', html: `
<table class="t"><tr><th>English</th><th>Español</th><th>Uso</th></tr>
<tr><td>Hello</td><td>Hola</td><td>Neutro: sirve casi siempre.</td></tr>
<tr><td>Hi</td><td>Hola</td><td>Informal, muy frecuente.</td></tr>
<tr><td>Hey</td><td>Hola / Oye</td><td>Muy informal, entre amigos.</td></tr>
<tr><td>Good morning</td><td>Buenos días</td><td>Hasta el mediodía aproximadamente.</td></tr>
<tr><td>Good afternoon</td><td>Buenas tardes</td><td>Del mediodía a la tarde (unas 6 p. m.).</td></tr>
<tr><td>Good evening</td><td>Buenas tardes / Buenas noches</td><td>Al <b>llegar</b> por la tarde-noche. Informalmente, solo <i>Evening!</i></td></tr></table>
<p><b>Diferencia clave con el español:</b> "Buenas noches" tiene dos traducciones. Al <b>llegar</b> de noche se dice <i>Good evening</i>. <i>Good night</i> (también escrito <i>goodnight</i>) se usa para <b>despedirse</b> tarde por la noche o antes de dormir. Oxford señala que <i>good evening</i> a veces se usa también, de manera formal, al despedirse por la noche.</p>` },
    { type: 'text', title: '2. Despedidas', html: `
<table class="t"><tr><th>English</th><th>Español</th><th>Uso</th></tr>
<tr><td>Goodbye</td><td>Adiós</td><td>Neutro, algo más formal o definitivo.</td></tr>
<tr><td>Bye / Bye-bye</td><td>Chao, adiós</td><td>Informal. Bye-bye suena infantil o muy cariñoso.</td></tr>
<tr><td>See you / See you later</td><td>Nos vemos / Hasta luego</td><td>Informal.</td></tr>
<tr><td>See you tomorrow</td><td>Hasta mañana</td><td>Si se van a ver al día siguiente.</td></tr>
<tr><td>Have a nice day</td><td>Que tengas un buen día</td><td>Muy usado en tiendas y servicios.</td></tr>
<tr><td>Good night</td><td>Buenas noches (al irse)</td><td>Por la noche, al despedirse o acostarse.</td></tr>
<tr><td>Take care</td><td>Cuídate</td><td>Amable, informal.</td></tr></table>` },
    { type: 'grammar', title: '3. Cómo responder', html: `
<p>Normalmente se responde con el mismo saludo: <i>Hi! → Hi!</i>, <i>Good morning → Good morning</i>.</p>
<p>Muy a menudo, después del saludo viene una pregunta de cortesía: <b>How are you?</b> (¿Cómo estás?). Respuestas frecuentes: <i>I'm fine, thanks. And you?</i> · <i>Good, thanks!</i> · <i>Not bad.</i> La lección A0-014 profundiza en esto.</p>
<p><b>Ojo:</b> en EE. UU. <i>How are you?</i> o <i>How's it going?</i> muchas veces es solo un saludo: no esperan una respuesta larga.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'hi', es: 'hola (informal)', sounds: 'jái', ipa: 'haɪ', ex: 'Hi, Ana!', exEs: '¡Hola, Ana!', notes: '' },
      { en: 'good morning', es: 'buenos días', sounds: 'gud MÓR-ning', ipa: 'ˌɡʊd ˈmɔrnɪŋ', ex: 'Good morning, everyone.', exEs: 'Buenos días a todos.', notes: 'morning = mañana (parte del día). "Mañana" (día siguiente) es tomorrow.' },
      { en: 'good afternoon', es: 'buenas tardes', sounds: 'gud af-ter-NÚUN', ipa: 'ˌɡʊd æftərˈnun', ex: 'Good afternoon, sir.', exEs: 'Buenas tardes, señor.', notes: '' },
      { en: 'good evening', es: 'buenas tardes/noches (al llegar)', sounds: 'gud ÍIV-ning', ipa: 'ˌɡʊd ˈivnɪŋ', ex: 'Good evening. Welcome!', exEs: 'Buenas noches. ¡Bienvenidos!', notes: 'Solo para saludar, no para despedirse.' },
      { en: 'good night', es: 'buenas noches (al despedirse)', sounds: 'gud NÁIT', ipa: 'ˌɡʊd ˈnaɪt', ex: 'Good night! Sleep well.', exEs: '¡Buenas noches! Que duermas bien.', notes: 'Nunca para saludar al llegar.' },
      { en: 'goodbye', es: 'adiós', sounds: 'gud-BÁI', ipa: 'ɡʊdˈbaɪ', ex: 'Goodbye, and thank you.', exEs: 'Adiós, y gracias.', notes: '' },
      { en: 'see you later', es: 'hasta luego, nos vemos', sounds: 'SÍI iu LÉI-rer', ipa: 'ˈsi ju ˈleɪtər', ex: 'Bye! See you later.', exEs: '¡Chao! Nos vemos.', notes: 'En mensajes se escribe a veces "see ya" o "cu" (muy informal).' },
      { en: 'take care', es: 'cuídate', sounds: 'téik KÉR', ipa: 'ˌteɪk ˈkɛr', ex: 'Take care! Bye.', exEs: '¡Cuídate! Adiós.', notes: '' }
    ] },
    { type: 'pron', title: '5. Pronunciación: la -ing de morning y evening', html: `<p>La terminación <b>-ing</b> se pronuncia /ɪŋ/: una i corta y el sonido /ŋ/ (como la n de "tengo"), sin una g fuerte al final. En el habla informal a veces se oye /ɪn/ ("mornin'").</p>`,
      items: [{ en: 'morning', ipa: 'ˈmɔrnɪŋ' }, { en: 'evening', ipa: 'ˈivnɪŋ' }, { en: 'good night', ipa: 'ˌɡʊd ˈnaɪt' }] },
    { type: 'secrets', items: [
      { t: 'Good night no es un saludo', d: 'Si llegas a una cena y dices "Good night!", parecerá que te vas. Al llegar: Good evening o simplemente Hi / Hello.' },
      { t: 'evening tiene dos sílabas', d: 'Se dice /ˈivnɪŋ/ (ÍIV-ning), no "i-ve-ning" con tres sílabas.' },
      { t: 'Hola en el teléfono', d: 'Al contestar el teléfono se dice Hello? con entonación de pregunta. Lo verás en las unidades de llamadas.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en la recepción del trabajo', lines: [
      { who: 'Receptionist', en: 'Good morning!', es: '¡Buenos días!' },
      { who: 'You', en: 'Good morning! How are you?', es: '¡Buenos días! ¿Cómo está?' },
      { who: 'Receptionist', en: "I'm fine, thanks. Have a nice day!", es: 'Bien, gracias. ¡Que tenga un buen día!' },
      { who: 'You', en: 'Thanks, you too!', es: '¡Gracias, igualmente!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Son las 9 a. m. y llegas a la oficina. Dices…', options: ['Good morning', 'Good night', 'Good evening'], answer: 0, explain: 'Por la mañana: Good morning.' },
    { type: 'mc', q: 'Son las 8 p. m. y llegas a una fiesta. Dices…', options: ['Good night', 'Good evening', 'Good afternoon'], answer: 1, explain: 'Al llegar por la noche: Good evening.' },
    { type: 'mc', q: 'Te vas a dormir. Dices…', options: ['Good evening', 'Good night', 'Good morning'], answer: 1, explain: 'Good night es para despedirse.' },
    { type: 'match', pairs: [['See you tomorrow', 'Hasta mañana'], ['Take care', 'Cuídate'], ['Have a nice day', 'Que tengas un buen día'], ['Goodbye', 'Adiós']], explain: 'Despedidas comunes.' },
    { type: 'listen', say: 'Good afternoon', options: ['Good afternoon', 'Good evening', 'Good morning'], answer: 0, explain: 'Good afternoon = buenas tardes.' },
    { type: 'translate', dir: 'es-en', q: '¡Hola! ¿Cómo estás?', answers: ['Hi! How are you?', 'Hello! How are you?', 'Hi, how are you?', 'Hello, how are you?'], explain: 'How are you? = ¿Cómo estás?' },
    { type: 'speak', say: 'Good morning! Good afternoon! Good evening! Good night!', es: 'Saludos del día' }
  ],
  test: [
    { type: 'mc', q: '"Buenas noches" al LLEGAR a un restaurante es…', options: ['Good night', 'Good evening'], answer: 1, explain: 'Good evening al llegar.' },
    { type: 'mc', q: '¿Cuál es el saludo más informal?', options: ['Good afternoon', 'Hello', 'Hey'], answer: 2, explain: 'Hey es muy informal.' },
    { type: 'mc', q: '"morning" significa…', options: ['mañana (parte del día)', 'mañana (el día siguiente)'], answer: 0, explain: 'El día siguiente es tomorrow.' },
    { type: 'mc', q: 'Una buena respuesta a "Have a nice day!" es…', options: ['Thanks, you too!', 'Good night!', 'Yes, I am.'], answer: 0, explain: 'You too = igualmente.' },
    { type: 'listen', say: 'See you later', options: ['See you later', 'See you tomorrow', 'Take care'], answer: 0, explain: 'See you later = hasta luego.' },
    { type: 'listen', say: 'Good evening', options: ['Good evening', 'Good morning', 'Good night'], answer: 0, explain: 'Good evening.' },
    { type: 'fill', q: 'Hasta mañana = See you ___', answers: ['tomorrow'], explain: 'tomorrow = mañana (día siguiente).' },
    { type: 'translate', dir: 'en-es', q: 'Take care!', answers: ['¡Cuídate!', 'Cuídate', 'Cuídate!', '¡Cuídese!', 'Cuídese'], explain: 'Take care = cuídate.' },
    { type: 'translate', dir: 'es-en', q: 'Buenas tardes, señor.', answers: ['Good afternoon, sir', 'Good afternoon sir', 'Good afternoon, sir.'], explain: 'sir = señor (trato respetuoso).' },
    { type: 'order', words: ['day', 'a', 'have', 'nice'], answer: 'have a nice day', explain: 'Have a nice day.' }
  ],
  summary: {
    rules: ['Good morning / afternoon / evening para saludar según la hora.', 'Good night solo para despedirse.', 'Hi y Hey son informales; Hello es neutro.'],
    avoid: ['Decir Good night al llegar.', 'Confundir morning (mañana del día) con tomorrow (mañana, día siguiente).'],
    remember: 'How are you? a menudo es solo un saludo: responde breve.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — "good evening"', url: 'https://www.oxfordlearnersdictionaries.com/definition/english/good-evening' },
    { name: 'Oxford Learner\'s Dictionaries — "goodnight"', url: 'https://www.oxfordlearnersdictionaries.com/definition/english/goodnight' }
  ],
  verification: 'Usos de good evening y goodnight contrastados con Oxford. Transcripciones: convención americana estándar.'
};
