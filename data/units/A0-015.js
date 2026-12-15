export default {
  id: 'A0-015',
  objective: 'Usar con naturalidad please, thank you, sorry, excuse me y sus respuestas, y saber cuándo usar cada una.',
  learn: ['please y thank you, y cómo responder a thank you.', 'Diferencia entre sorry y excuse me.', 'Pardon? para pedir que repitan.', 'Por qué en inglés se dice please más que en español.'],
  realLife: 'La cortesía es esencial en países de habla inglesa. Una petición sin "please" puede sonar brusca aunque tu gramática sea perfecta.',
  prereq: ['A0-014 Nice to Meet You'],
  sections: [
    { type: 'grammar', title: '1. Please y thank you', html: `
<p><b>please</b> = por favor. Va al principio o al final: <i>Please sit down.</i> / <i>A coffee, please.</i></p>
<p>En inglés, especialmente en el británico, se dice <b>please</b> y <b>thank you</b> con mucha frecuencia, incluso en situaciones donde en español no los diríamos (por ejemplo, al pedir algo en una tienda o al recibir el cambio).</p>
<table class="t"><tr><th>Dar las gracias</th><th>Responder</th></tr>
<tr><td>Thank you. / Thanks. (informal)</td><td>You're welcome. (De nada)</td></tr>
<tr><td>Thank you very much. / Thanks a lot.</td><td>No problem. / Sure. (informal)</td></tr>
<tr><td>Thanks so much!</td><td>My pleasure. / Don't mention it. (más formal)</td></tr></table>` },
    { type: 'grammar', title: '2. Sorry o excuse me', html: `
<table class="t"><tr><th>Expresión</th><th>Cuándo</th><th>Ejemplo</th></tr>
<tr><td><b>Excuse me</b></td><td><b>Antes</b> de molestar: llamar la atención, pedir paso, interrumpir.</td><td>Excuse me, where is the bathroom?</td></tr>
<tr><td><b>Sorry</b> / <b>I'm sorry</b></td><td><b>Después</b> de un error o molestia: disculparse.</td><td>Sorry, I'm late.</td></tr>
<tr><td><b>Sorry?</b> / <b>Pardon?</b> / <b>Excuse me?</b></td><td>No entendiste y pides que repitan (con entonación de pregunta).</td><td>Sorry? Can you repeat that?</td></tr>
<tr><td><b>I'm sorry</b></td><td>También para dar el pésame o lamentar algo: "lo siento".</td><td>I'm sorry to hear that.</td></tr></table>
<p><b>Responder a una disculpa:</b> <i>That's OK. / No problem. / Don't worry.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'thank you', es: 'gracias', sounds: 'ZÉNK-iu (z española)', ipa: 'ˈθæŋk ju', ex: 'Thank you for your help.', exEs: 'Gracias por tu ayuda.', notes: 'thank empieza con /θ/: no digas "tenk" ni "senk".' },
      { en: "you're welcome", es: 'de nada', sounds: 'ior UÉL-kem', ipa: 'jər ˈwɛlkəm', ex: "Thank you! — You're welcome.", exEs: '¡Gracias! — De nada.', notes: 'welcome también es "bienvenido": Welcome to Lima!' },
      { en: 'sorry', es: 'perdón; lo siento', sounds: 'SÁ-ri', ipa: 'ˈsɑri', ex: "Sorry, I'm late.", exEs: 'Perdón, llego tarde.', notes: 'Británico: /ˈsɒri/.' },
      { en: 'excuse me', es: 'disculpe, perdone, con permiso', sounds: 'ex-KIÚS mi', ipa: 'ɪkˈskjuz mi', ex: 'Excuse me, is this seat free?', exEs: 'Disculpe, ¿está libre este asiento?', notes: 'El verbo excuse termina en /z/; el sustantivo an excuse (una excusa) termina en /s/.' },
      { en: 'pardon', es: '¿perdón? (no entendí)', sounds: 'PÁR-den', ipa: 'ˈpɑrdən', ex: 'Pardon? I can\'t hear you.', exEs: '¿Perdón? No te oigo.', notes: 'Más común en el Reino Unido. En EE. UU. se oye más Sorry? o Excuse me?' },
      { en: 'help', es: 'ayuda; ayudar', sounds: 'jelp', ipa: 'hɛlp', ex: 'Can you help me, please?', exEs: '¿Me puedes ayudar, por favor?', notes: '' },
      { en: 'late', es: 'tarde (con retraso)', sounds: 'léit', ipa: 'leɪt', ex: 'The bus is late.', exEs: 'El bus está retrasado.', notes: '"Por la tarde" es in the afternoon, no late.' },
      { en: "don't worry", es: 'no te preocupes', sounds: 'dount UÉ-ri', ipa: 'ˌdoʊnt ˈwəri', ex: "Don't worry, it's OK.", exEs: 'No te preocupes, está bien.', notes: '' }
    ] },
    { type: 'pron', title: '4. El sonido /θ/ en thank you', html: `<p>Pon la punta de la lengua entre los dientes y sopla sin voz, como la "z" o "c" del español de España. Luego di "ank you". Si tu español no tiene ese sonido, practica despacio: es nuevo para ti (lo verás a fondo en A0-018).</p>`,
      items: [{ en: 'thank you', ipa: 'ˈθæŋk ju' }, { en: 'thanks', ipa: 'θæŋks' }, { en: 'excuse me', ipa: 'ɪkˈskjuz mi' }] },
    { type: 'secrets', items: [
      { t: 'Excuse me antes, sorry después', d: 'Truco: Excuse me = "permiso, voy a molestar". Sorry = "perdón, ya molesté".' },
      { t: '"Please" no responde a "thank you"', d: 'En alemán o en otros idiomas se responde "por favor" a "gracias", pero en inglés no: se dice You\'re welcome.' },
      { t: 'Sorry es la palabra británica por excelencia', d: 'Muchos británicos dicen sorry con mucha frecuencia, incluso cuando otra persona les choca. Es cortesía, no siempre una disculpa real.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la calle', lines: [
      { who: 'You', en: 'Excuse me, where is the station?', es: 'Disculpe, ¿dónde está la estación?' },
      { who: 'Man', en: 'Sorry?', es: '¿Perdón?' },
      { who: 'You', en: 'The train station, please.', es: 'La estación de tren, por favor.' },
      { who: 'Man', en: 'Oh! It is on the left.', es: '¡Ah! Está a la izquierda.' },
      { who: 'You', en: 'Thank you very much!', es: '¡Muchas gracias!' },
      { who: 'Man', en: "You're welcome.", es: 'De nada.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Quieres pasar entre personas en el bus. Dices…', options: ['Sorry!', 'Excuse me.', 'Thank you.'], answer: 1, explain: 'Antes de molestar: Excuse me.' },
    { type: 'mc', q: 'Pisas a alguien sin querer. Dices…', options: ['Excuse me.', 'Sorry!', 'Please.'], answer: 1, explain: 'Después de molestar: Sorry.' },
    { type: 'mc', q: 'Alguien dice "Thank you!". Respondes…', options: ['Please.', "You're welcome.", 'Sorry.'], answer: 1, explain: "You're welcome." },
    { type: 'match', pairs: [['Thanks a lot', 'Muchas gracias'], ["Don't worry", 'No te preocupes'], ['Pardon?', '¿Perdón? (no entendí)'], ['My pleasure', 'Un placer']], explain: 'Expresiones de cortesía.' },
    { type: 'listen', say: 'Excuse me', options: ['Excuse me', 'Excellent', 'Explain me'], answer: 0, explain: 'Excuse me /ɪkˈskjuz mi/.' },
    { type: 'translate', dir: 'es-en', q: 'Perdón, llego tarde.', answers: ["Sorry, I'm late", "Sorry, I'm late.", "I'm sorry, I'm late", 'Sorry I am late', 'Sorry, I am late.'], explain: 'Estar tarde se dice to be late: I\'m late.' },
    { type: 'speak', say: 'Thank you very much!', es: '¡Muchas gracias!' }
  ],
  test: [
    { type: 'mc', q: 'Para llamar la atención de un camarero:', options: ['Sorry!', 'Excuse me!', 'Pardon!'], answer: 1, explain: 'Excuse me.' },
    { type: 'mc', q: 'No oíste lo que dijeron. Dices…', options: ['Sorry?', 'Thanks.', "You're welcome."], answer: 0, explain: 'Sorry? / Pardon? / Excuse me? con entonación de pregunta.' },
    { type: 'mc', q: 'Respuesta a "I\'m sorry, I\'m late."', options: ["That's OK.", "You're welcome.", 'Please.'], answer: 0, explain: "That's OK / Don't worry." },
    { type: 'mc', q: '"welcome" en "Welcome to Lima" significa…', options: ['de nada', 'bienvenido', 'por favor'], answer: 1, explain: 'Bienvenido/a.' },
    { type: 'mc', q: '¿Con qué sonido empieza "thank"?', options: ['/t/', '/θ/', '/s/'], answer: 1, explain: '/θ/.' },
    { type: 'listen', say: "You're welcome", options: ["You're welcome", 'You are well', 'Your well'], answer: 0, explain: 'De nada.' },
    { type: 'listen', say: "Don't worry", options: ["Don't worry", "Don't hurry", "Don't wear it"], answer: 0, explain: 'No te preocupes.' },
    { type: 'fill', q: 'A coffee, ___. (por favor)', answers: ['please'], explain: 'please.' },
    { type: 'translate', dir: 'es-en', q: '¿Me puedes ayudar, por favor?', answers: ['Can you help me, please?', 'Can you help me please?', 'Could you help me, please?', 'Can you please help me?', 'Could you please help me?'], explain: 'help = ayudar.' },
    { type: 'translate', dir: 'en-es', q: 'Thank you for your help.', answers: ['Gracias por tu ayuda', 'Gracias por tu ayuda.', 'Gracias por su ayuda', 'Gracias por su ayuda.'], explain: 'your = tu / su.' }
  ],
  summary: {
    rules: ['please al pedir; thank you al recibir.', "Thank you → You're welcome.", 'Excuse me antes de molestar; sorry después.', 'Sorry? / Pardon? para pedir que repitan.'],
    avoid: ['Responder "please" a "thank you".', 'Decir "tenk you" sin /θ/.'],
    remember: 'En inglés se usa please con mucha frecuencia: úsalo siempre al pedir algo.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Usos de cortesía estándar; transcripciones según la convención americana estándar, pendientes de contraste individual.'
};
