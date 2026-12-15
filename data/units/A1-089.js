export default {
  id: 'A1-089',
  objective: 'Entender y producir el ritmo del inglés: qué palabras llevan acento en la frase, cómo las demás se reducen, y cómo mover el acento para cambiar el significado.',
  learn: [
    'El inglés es un idioma de ritmo acentual: los golpes fuertes caen a intervalos parecidos.',
    'Palabras de contenido (fuertes) vs. palabras gramaticales (débiles).',
    'El acento principal (la palabra más importante) suele ir en la última palabra de contenido.',
    'Acento contrastivo: I want the RED one (no la azul).'
  ],
  realLife: 'Dominar el ritmo hace que te entiendan mejor que una pronunciación "perfecta" de cada sonido, y te ayuda a entender a nativos que hablan rápido.',
  prereq: ['A1-059 Weak Forms: of, a, and', "A1-062 How Can and Can't Sound"],
  sections: [
    { type: 'text', title: '1. Ritmo de "ametralladora" vs. ritmo de "tambor"', html: `
<p>El español tiene un ritmo <b>silábico</b>: cada sílaba dura más o menos lo mismo (ta-ta-ta-ta-ta). El inglés tiene un ritmo <b>acentual</b>: lo que se repite a intervalos regulares son los <b>golpes fuertes</b>, y las sílabas débiles entre ellos se comprimen.</p>
<table class="t"><tr><th>Frase</th><th>Golpes</th></tr>
<tr><td><b>CATS</b> <b>EAT</b> <b>FISH</b>.</td><td>3</td></tr>
<tr><td>The <b>CATS</b> will <b>EAT</b> the <b>FISH</b>.</td><td>3</td></tr>
<tr><td>The <b>CATS</b> have been <b>EAT</b>ing the <b>FISH</b>.</td><td>3</td></tr></table>
<p>Las tres frases duran <b>casi lo mismo</b> al hablar, porque tienen tres golpes. Las palabras extra se dicen más rápido y más débiles.</p>` },
    { type: 'grammar', title: '2. ¿Qué palabras son fuertes?', html: `
<table class="t"><tr><th>Fuertes (contenido)</th><th>Débiles (gramaticales)</th></tr>
<tr><td>sustantivos (cat, Lima), verbos principales (eat, go), adjetivos (big), adverbios (slowly), palabras interrogativas (where, why), negativas (not, can't, don't), demostrativos (this, that)</td><td>artículos (a, the), preposiciones (to, of, for, at), pronombres (I, you, him), auxiliares (do, does, can, are), conjunciones (and, but)</td></tr></table>
<p><b>El acento principal</b> (el más fuerte de todos) suele caer en la <b>última palabra de contenido</b>: <i>I'd like a cup of <b>COFFEE</b>.</i> · <i>Where do you <b>LIVE</b>?</i></p>` },
    { type: 'grammar', title: '3. Acento contrastivo', html: `
<p>Puedes mover el acento principal para <b>corregir</b> o <b>contrastar</b>. El significado cambia:</p>
<table class="t"><tr><th>Frase</th><th>Significa</th></tr>
<tr><td><b>I</b> want the red one.</td><td>Yo (no tú) quiero la roja.</td></tr>
<tr><td>I want the <b>RED</b> one.</td><td>La roja (no la azul).</td></tr>
<tr><td>I <b>WANT</b> the red one.</td><td>¡Sí la quiero! (insistencia)</td></tr></table>
<p>Ejemplo real: <i>Is it on Monday? — No, it's on <b>TUES</b>day.</i></p>` },
    { type: 'vocab', title: '4. Frases para practicar el ritmo', items: [
      { en: 'What do you want to do?', es: '¿Qué quieres hacer?', sounds: 'WÁT da-ya-WÁ-na DÚ', ipa: 'ˈwʌt də jə ˈwɑnə ˈdu', ex: 'What do you want to do tonight?', exEs: '¿Qué quieres hacer esta noche?', notes: 'want to → "wanna".' },
      { en: "I'd like a cup of coffee.", es: 'Quisiera una taza de café.', sounds: 'aid LÁIK a KÁ-pa KÓ-fi', ipa: 'aɪd ˈlaɪk ə ˈkʌp ə ˈkɔfi', ex: "I'd like a cup of coffee, please.", exEs: 'Quisiera una taza de café, por favor.', notes: '3 golpes.' },
      { en: 'Where are you from?', es: '¿De dónde eres?', sounds: 'WÉR-ar-yu FRÓM', ipa: 'ˈwɛr ər ju ˈfrʌm', ex: 'Where are you from originally?', exEs: '¿De dónde eres originalmente?', notes: 'from fuerte al final.' },
      { en: "I don't know.", es: 'No sé.', sounds: 'ai DÓUN NÓU', ipa: 'aɪ ˈdoʊnt ˈnoʊ', ex: "I don't know the answer.", exEs: 'No sé la respuesta.', notes: 'Informal: "dunno".' },
      { en: 'Nice to meet you.', es: 'Mucho gusto.', sounds: 'NÁIS tu MÍ-chu', ipa: 'ˈnaɪs tə ˈmitʃu', ex: "I'm Ana. Nice to meet you.", exEs: 'Soy Ana. Mucho gusto.', notes: 'meet you → "míchu".' },
      { en: 'See you later.', es: 'Nos vemos luego.', sounds: 'SÍ-ya LÉI-rer', ipa: 'ˈsi jə ˈleɪtər', ex: 'Bye! See you later.', exEs: '¡Chao! Nos vemos luego.', notes: '' },
      { en: 'Can I have the check?', es: '¿Me trae la cuenta?', sounds: 'kn-ai JÆV de CHÉK', ipa: 'kən aɪ ˈhæv ðə ˈtʃɛk', ex: 'Excuse me, can I have the check?', exEs: 'Disculpe, ¿me trae la cuenta?', notes: '2 golpes.' },
      { en: "It's not far from here.", es: 'No está lejos de aquí.', sounds: 'its NÁT FÁR from JÍR', ipa: 'ɪts ˈnɑt ˈfɑr frəm ˈhɪr', ex: "The hotel? It's not far from here.", exEs: '¿El hotel? No está lejos de aquí.', notes: 'not es fuerte.' },
      { en: 'How are you doing?', es: '¿Cómo te va?', sounds: 'JÁU-ar-ya DÚ-ing', ipa: 'ˈhaʊ ər jə ˈduɪŋ', ex: "Hey! How are you doing?", exEs: '¡Hola! ¿Cómo te va?', notes: '' },
      { en: 'I want the red one.', es: 'Quiero la roja.', sounds: 'ai WÁNT de RÉD wan', ipa: 'aɪ ˈwɑnt ðə ˈrɛd wʌn', ex: 'Not the blue one. I want the RED one.', exEs: 'No la azul. Quiero la ROJA.', notes: 'Acento contrastivo.' },
      { en: 'Thanks a lot.', es: 'Muchas gracias.', sounds: 'ZÆNK-sa LÁT', ipa: 'ˈθæŋks ə ˈlɑt', ex: 'Thanks a lot for your help!', exEs: '¡Muchas gracias por tu ayuda!', notes: 'a casi desaparece.' },
      { en: 'What time is it?', es: '¿Qué hora es?', sounds: 'wat TÁIM i-zit', ipa: 'ˈwʌt ˈtaɪm ɪz ɪt', ex: 'Sorry, what time is it?', exEs: 'Perdón, ¿qué hora es?', notes: 'is it → "í-zit".' }
    ] },
    { type: 'pron', title: '5. Escucha los golpes', html: `<p>Escucha cada frase y da un golpecito en la mesa en cada sílaba fuerte (en mayúsculas en la columna "suena"). Luego repite manteniendo el mismo ritmo.</p>`,
      items: [{ en: 'Cats eat fish.', ipa: 'ˈkæts ˈit ˈfɪʃ' }, { en: 'The cats will eat the fish.', ipa: 'ðə ˈkæts wəl ˈit ðə ˈfɪʃ' }, { en: "I'd like a cup of coffee.", ipa: 'aɪd ˈlaɪk ə ˈkʌp ə ˈkɔfi' }, { en: 'No, it\'s on Tuesday.', ipa: 'ˈnoʊ ɪts ɑn ˈtuzˌdeɪ' }] },
    { type: 'secrets', items: [
      { t: 'Por qué los nativos "se comen" palabras', d: 'No es pereza: es el ritmo. Las palabras débiles tienen que caber entre los golpes, así que se reducen. Ahora ya sabes qué buscar.' },
      { t: 'El ritmo pesa más que los sonidos', d: 'Investigaciones sobre inteligibilidad muestran que el acento y el ritmo influyen mucho en que te entiendan. Un buen ritmo con algún sonido imperfecto se entiende mejor que lo contrario.' },
      { t: 'Shadowing', d: 'Técnica: escucha una frase corta y repítela al mismo tiempo que el audio, copiando el ritmo y la melodía. 5 minutos al día hacen una gran diferencia.' },
      { t: 'Canciones y rap', d: 'Las canciones en inglés siguen el ritmo acentual. Cantar ayuda a sentir dónde caen los golpes.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: corrigiendo con el acento', lines: [
      { who: 'Clerk', en: 'So, you want the blue shirt in medium?', es: 'Entonces, ¿quiere la camisa azul en talla M?' },
      { who: 'You', en: 'No, I want the RED shirt in medium.', es: 'No, quiero la camisa ROJA en M.' },
      { who: 'Clerk', en: 'Sorry! The red one in medium. And the meeting is on Monday?', es: '¡Perdón! La roja en M. ¿Y la cita es el lunes?' },
      { who: 'You', en: "No, it's on TUESDAY. At ten.", es: 'No, es el MARTES. A las diez.' },
      { who: 'Clerk', en: 'Got it. Tuesday at ten. Thanks a lot!', es: 'Entendido. Martes a las diez. ¡Muchas gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es una palabra de contenido (fuerte)?', options: ['the', 'coffee', 'of'], answer: 1, explain: 'Sustantivo.' },
    { type: 'mc', q: '¿Cuál suele ser débil?', options: ['where', 'not', 'to'], answer: 2, explain: 'Preposición.' },
    { type: 'mc', q: 'En "Where do you LIVE?", el acento principal está en…', options: ['where', 'do', 'live'], answer: 2, explain: 'Última palabra de contenido.' },
    { type: 'mc', q: '"I want the RED one" significa…', options: ['Yo, no tú.', 'La roja, no otra.', 'Sí, la quiero.'], answer: 1, explain: 'Contraste en red.' },
    { type: 'mc', q: '"Cats eat fish" y "The cats will eat the fish" duran…', options: ['casi lo mismo', 'la segunda el doble', 'la primera más'], answer: 0, explain: 'Mismos golpes.' },
    { type: 'listen', say: "I don't know.", options: ["I don't know.", 'I do now.', "I don't go."], answer: 0, explain: "don't y know fuertes." },
    { type: 'listen-type', say: 'Nice to meet you.', answers: ['Nice to meet you'], explain: 'meet you → "míchu".' },
    { type: 'match', pairs: [['wanna', 'want to'], ['dunno', "don't know"], ['gonna', 'going to'], ['kinda', 'kind of']], explain: 'Formas reducidas por el ritmo.' },
    { type: 'fill', q: "Is it on Monday? — No, it's on ___. (martes, con énfasis)", answers: ['Tuesday', 'TUESDAY'], explain: 'Acento contrastivo.' },
    { type: 'speak', say: "I'd like a cup of coffee, please.", es: 'Golpes en LIKE, CUP, COFFEE, PLEASE.' }
  ],
  test: [
    { type: 'mc', q: 'El ritmo del inglés es…', options: ['silábico, como el español', 'acentual: golpes regulares', 'sin ritmo'], answer: 1, explain: 'Ritmo acentual.' },
    { type: 'mc', q: '¿Las palabras negativas (not, can\'t) son…?', options: ['fuertes', 'débiles', 'mudas'], answer: 0, explain: 'Cambian el sentido: fuertes.' },
    { type: 'mc', q: '"I want the red one" con acento en I significa…', options: ['Yo (no otra persona) la quiero.', 'La roja.', 'La quiero mucho.'], answer: 0, explain: 'Contraste en el sujeto.' },
    { type: 'mc', q: 'La técnica de repetir a la vez que el audio se llama…', options: ['shadowing', 'reading', 'spelling'], answer: 0, explain: 'Shadowing.' },
    { type: 'listen', say: 'What time is it?', options: ['What time is it?', 'What time was it?', 'What size is it?'], answer: 0, explain: 'is it → "í-zit".' },
    { type: 'listen', say: 'See you later.', options: ['See you later.', 'See you tomorrow.', 'See you, Laura.'], answer: 0, explain: 'later.' },
    { type: 'listen-type', say: 'Thanks a lot.', answers: ['Thanks a lot'], explain: 'a casi desaparece, pero se escribe.' },
    { type: 'listen-type', say: 'Where are you from?', answers: ['Where are you from'], explain: 'from fuerte al final.' },
    { type: 'fill', q: '"wanna" = want ___', answers: ['to'], explain: 'want to.' },
    { type: 'mc', q: 'En "Can I have the CHECK?", ¿cuántos golpes fuertes hay?', options: ['1', '2 (HAVE, CHECK)', '5'], answer: 1, explain: 'have y check.' }
  ],
  summary: {
    rules: ['Inglés = ritmo acentual: golpes regulares, débiles comprimidas.', 'Fuertes: sustantivos, verbos, adjetivos, adverbios, wh-, negativas.', 'Acento principal: última palabra de contenido.', 'Mueve el acento para contrastar.'],
    avoid: ['Dar la misma fuerza a todas las sílabas.', 'Acentuar a, the, of, to.', 'Olvidar las palabras débiles al escribir lo que oyes.'],
    remember: 'Habla como un tambor, no como una ametralladora.'
  },
  sources: [
    { name: 'Wikipedia — Stress (linguistics)', url: 'https://en.wikipedia.org/wiki/Stress_(linguistics)' },
    { name: 'Wikipedia — Isochrony (stress-timed vs. syllable-timed)', url: 'https://en.wikipedia.org/wiki/Isochrony' }
  ],
  verification: 'Descripción del ritmo acentual y del acento de frase según la descripción lingüística estándar (ritmo acentual del inglés frente al silábico del español; la isocronía estricta es una simplificación didáctica). La afirmación sobre inteligibilidad es una generalización de la literatura de enseñanza de pronunciación. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
