export default {
  id: 'A0-001',
  objective: 'Entender cómo funciona el inglés antes de empezar: letras, sonidos, orden de las palabras y cómo vas a estudiar en esta academia.',
  learn: [
    'Por qué el inglés no se lee "como se escribe".',
    'Qué diferencias principales hay entre el inglés y el español.',
    'Qué es la pronunciación aproximada y qué es el IPA.',
    'Tus primeras 8 palabras útiles.'
  ],
  realLife: 'Saber esto desde el principio evita que aprendas mal la pronunciación y que traduzcas palabra por palabra. Es la base de todo lo que viene.',
  prereq: ['Ninguno. Empiezas desde cero.'],
  sections: [
    { type: 'text', title: '1. Bienvenida: cómo vas a aprender', html: `
<p>En cada unidad vas a encontrar siempre el mismo recorrido: <b>explicación → vocabulario → pronunciación → gramática → ejemplos → práctica → examen final</b>. Para aprobar una unidad necesitas <b>80 %</b> en su examen final. Si no llegas, no pasa nada: el sistema te dirá qué repasar y podrás intentarlo de nuevo.</p>
<p>En todas las palabras verás cuatro datos:</p>
<ul>
<li><b>ENGLISH</b>: la palabra escrita en inglés.</li>
<li><b>ESPAÑOL</b>: su traducción (o traducciones, si depende del contexto).</li>
<li><b>CÓMO SUENA</b>: una ayuda escrita con letras del español. Es solo una pista: <i>no</i> sustituye al sonido real.</li>
<li><b>IPA</b>: la transcripción fonética internacional, que sí representa los sonidos con precisión. La aprenderás poco a poco.</li>
</ul>
<p>El botón 🔊 reproduce la palabra con la <b>voz sintética de tu navegador</b>. La calidad depende de tu dispositivo: en iPhone y en Windows suele sonar bien, pero no es una grabación de una persona nativa. Lo sabrás siempre.</p>` },
    { type: 'text', title: '2. La gran diferencia: letras ≠ sonidos', html: `
<p>En español, casi cada letra suena siempre igual. Si ves "mesa", sabes cómo se dice. En inglés <b>no</b>: la misma letra puede sonar de muchas formas, y el mismo sonido puede escribirse de muchas formas.</p>
<p>Mira estas tres palabras. Se escriben casi igual, pero suenan muy distinto:</p>
<table class="t"><tr><th>English</th><th>IPA (EE. UU.)</th><th>Significado</th></tr>
<tr><td>though</td><td>/ðoʊ/</td><td>aunque</td></tr>
<tr><td>through</td><td>/θru/</td><td>a través de</td></tr>
<tr><td>tough</td><td>/tʌf/</td><td>duro, difícil</td></tr></table>
<p>Por eso en esta academia vas a aprender <b>las palabras por su sonido</b>, no solo por su escritura. El español tiene 5 sonidos vocálicos; el inglés tiene muchos más (el número exacto depende del acento y del análisis que se use, pero en inglés americano hay más de diez vocales y varios diptongos). Esa es la parte más nueva para ti.</p>` },
    { type: 'text', title: '3. Otras diferencias importantes con el español', html: `
<ol>
<li><b>El sujeto casi siempre aparece.</b> En español dices "Llueve" o "Soy Ana". En inglés necesitas un sujeto: <i>It is raining</i>, <i>I am Ana</i>. Nunca "Am Ana".</li>
<li><b>El adjetivo va antes del sustantivo.</b> "una casa grande" → <i>a big house</i> (literalmente "una grande casa").</li>
<li><b>Los adjetivos no cambian.</b> <i>a big house</i>, <i>two big houses</i>: <i>big</i> no tiene plural ni femenino.</li>
<li><b>No hay género gramatical para las cosas.</b> La mesa, el libro: los dos son <i>the</i>. <i>The table, the book.</i></li>
<li><b>El orden básico es Sujeto + Verbo + Complemento</b> y es bastante fijo: <i>I like coffee.</i></li>
<li><b>El acento de la palabra cambia el sonido de las vocales.</b> Las sílabas sin acento se debilitan mucho (lo verás con la schwa /ə/).</li>
</ol>` },
    { type: 'vocab', title: '4. Tus primeras palabras', items: [
      { en: 'English', es: 'inglés (idioma); inglés/inglesa (de Inglaterra)', sounds: 'ÍNGLISH', ipa: 'ˈɪŋɡlɪʃ', ex: 'I am learning English.', exEs: 'Estoy aprendiendo inglés.', notes: 'Los nombres de idiomas y nacionalidades se escriben SIEMPRE con mayúscula en inglés.' },
      { en: 'Spanish', es: 'español (idioma); español/española', sounds: 'SPÁNISH', ipa: 'ˈspænɪʃ', ex: 'My language is Spanish.', exEs: 'Mi idioma es el español.', notes: 'No digas "espanish": el inglés empieza directamente con /sp/, sin "e" delante.' },
      { en: 'word', es: 'palabra', sounds: 'uérd (con r inglesa)', ipa: 'wərd', ex: 'This word is new.', exEs: 'Esta palabra es nueva.', notes: 'La "or" de word suena como la vocal de bird, no como "or" en español.' },
      { en: 'letter', es: 'letra; carta', sounds: 'LÉRer (t suave, casi como r española)', ipa: 'ˈlɛtər', ex: 'A is the first letter.', exEs: 'La A es la primera letra.', notes: 'Dos significados: letra del alfabeto y carta (correo). El contexto decide. En EE. UU. la t entre vocales suele sonar como un toque rápido.' },
      { en: 'sound', es: 'sonido; sonar', sounds: 'sáund', ipa: 'saʊnd', ex: 'This letter has two sounds.', exEs: 'Esta letra tiene dos sonidos.', notes: 'Puede ser sustantivo (a sound) o verbo (it sounds good = suena bien).' },
      { en: 'yes', es: 'sí', sounds: 'iés', ipa: 'jɛs', ex: 'Yes, I understand.', exEs: 'Sí, entiendo.', notes: '' },
      { en: 'no', es: 'no', sounds: 'nóu', ipa: 'noʊ', ex: 'No, thank you.', exEs: 'No, gracias.', notes: 'No es una "o" pura: se desliza hacia "u" (diptongo /oʊ/).' },
      { en: 'hello', es: 'hola', sounds: 'jelóu (j muy suave, como un soplo)', ipa: 'həˈloʊ', ex: 'Hello, my name is Jordan.', exEs: 'Hola, me llamo Jordan.', notes: 'Oxford registra tres pronunciaciones americanas: /həˈloʊ/, /hɛˈloʊ/ y /ˈhɛloʊ/. Las tres son correctas.', verified: 'Oxford Learner\'s Dictionaries' }
    ] },
    { type: 'pron', title: '5. Pronunciación: la h inglesa y la "s" inicial', html: `
<p><b>La h inglesa /h/</b> es solo un soplo de aire, como cuando empañas un espejo. No raspa la garganta como la "j" española. Escucha <i>hello</i> en lento y luego normal.</p>
<p><b>"S" + consonante al principio.</b> El español nunca empieza una palabra con "sp", "st", "sc"... y por eso añadimos una "e": "España", "estudiar". En inglés esa "e" no existe: <i>Spanish</i>, <i>student</i>, <i>school</i>. Practica empezando directamente con un siseo: "ssss-panish".</p>`,
      items: [
        { en: 'hello', ipa: 'həˈloʊ' }, { en: 'Spanish', ipa: 'ˈspænɪʃ' }, { en: 'student', ipa: 'ˈstudənt' }, { en: 'school', ipa: 'skul' }
      ] },
    { type: 'secrets', items: [
      { t: 'Truco: escucha antes de leer', d: 'Con cada palabra nueva, pulsa 🔊 antes de mirar cómo se escribe. Así tu cerebro guarda el sonido real y no la "lectura en español".' },
      { t: 'Por qué la ortografía es tan rara', d: 'La ortografía inglesa se fijó en gran parte hace siglos, y la pronunciación siguió cambiando después (uno de esos cambios es el llamado "Gran Cambio Vocálico"). Por eso muchas palabras se escriben como se pronunciaban antes.' },
      { t: 'Error típico: "I have 20 years"', d: 'En inglés la edad se dice con TO BE: I am 20 (years old). Lo estudiarás en la unidad A0-048, pero ya sabes que no se traduce palabra por palabra.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: primer contacto', lines: [
      { who: 'Teacher', en: 'Hello! Do you speak English?', es: '¡Hola! ¿Hablas inglés?' },
      { who: 'You', en: 'No... Spanish. I am learning English.', es: 'No... español. Estoy aprendiendo inglés.' },
      { who: 'Teacher', en: 'Great! Welcome!', es: '¡Genial! ¡Bienvenida!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es la principal diferencia entre la ortografía española y la inglesa?', options: ['En inglés cada letra suena siempre igual', 'En inglés una misma letra puede sonar de varias formas', 'En inglés no hay vocales', 'No hay diferencias'], answer: 1, explain: 'En español la relación letra–sonido es muy regular. En inglés no: though, through y tough lo demuestran.' },
    { type: 'mc', q: '¿Cómo se dice "una casa grande"?', options: ['a house big', 'a big house', 'a bigs house', 'big a house'], answer: 1, explain: 'El adjetivo va ANTES del sustantivo y no cambia: a big house.' },
    { type: 'fill', q: '___ am learning English. (Yo)', answers: ['I'], explain: 'El sujeto es obligatorio. "Yo" es I, siempre con mayúscula.' },
    { type: 'listen', say: 'hello', options: ['hello', 'yellow', 'hollow'], answer: 0, explain: 'Has escuchado hello /həˈloʊ/: hola.' },
    { type: 'match', pairs: [['word', 'palabra'], ['letter', 'letra / carta'], ['sound', 'sonido'], ['yes', 'sí']], explain: 'Recuerda que letter tiene dos significados.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy aprendiendo inglés.', answers: ['I am learning English', "I'm learning English"], explain: '"Estoy" incluye el sujeto "yo", que en inglés hay que escribir: I am. English va con mayúscula.' },
    { type: 'fix', q: 'Corrige: "I am learning english."', answers: ['I am learning English.', 'I am learning English', "I'm learning English"], explain: 'Los idiomas van con mayúscula en inglés: English.' },
    { type: 'speak', say: 'Hello, I am learning English.', es: 'Hola, estoy aprendiendo inglés.' }
  ],
  test: [
    { type: 'mc', q: '"Llueve" en inglés necesita...', options: ['un sujeto: It is raining', 'nada más: Raining', 'el artículo: The raining'], answer: 0, explain: 'El inglés necesita sujeto: It is raining.' },
    { type: 'mc', q: '¿Qué significa "letter" en "I have a letter for you"?', options: ['letra', 'carta', 'palabra'], answer: 1, explain: 'Aquí, por contexto, es una carta: "Tengo una carta para ti".' },
    { type: 'mc', q: '¿Cómo empieza correctamente la palabra "Spanish"?', options: ['Con una "e" delante: "espanish"', 'Directamente con /sp/', 'Con /ʃ/'], answer: 1, explain: 'En inglés no se añade "e": /ˈspænɪʃ/.' },
    { type: 'translate', dir: 'en-es', q: 'This word is new.', answers: ['Esta palabra es nueva', 'Esta palabra es nueva.'], explain: 'word = palabra; new = nueva. El adjetivo inglés no cambia, pero en español concuerda: "nueva".' },
    { type: 'order', words: ['house', 'a', 'big'], answer: 'a big house', explain: 'Artículo + adjetivo + sustantivo.' },
    { type: 'listen', say: 'yes', options: ['yes', 'jazz', 'less'], answer: 0, explain: 'yes /jɛs/ = sí.' },
    { type: 'mc', q: '¿Qué es el IPA?', options: ['Un diccionario americano', 'Un alfabeto que representa los sonidos con precisión', 'Una aplicación'], answer: 1, explain: 'El Alfabeto Fonético Internacional (IPA) representa cada sonido con un símbolo.' },
    { type: 'fill', q: 'My language is ______. (español)', answers: ['Spanish'], explain: 'Spanish, con mayúscula.' },
    { type: 'mc', q: '¿Cuál de estas afirmaciones es correcta?', options: ['"CÓMO SUENA" es exacto y sustituye al IPA', '"CÓMO SUENA" es solo una ayuda aproximada', 'El IPA es solo para profesores'], answer: 1, explain: 'La aproximación escrita es una pista; el sonido real lo dan el audio y el IPA.' },
    { type: 'translate', dir: 'es-en', q: 'Hola, me llamo Ana.', answers: ['Hello, my name is Ana', 'Hello my name is Ana', "Hello, I'm Ana", 'Hello, I am Ana', 'Hi, my name is Ana', "Hi, I'm Ana", 'Hi, I am Ana'], explain: '"Me llamo" se dice normalmente my name is... (mi nombre es) o I am / I\'m...' }
  ],
  summary: {
    rules: ['En inglés, letra ≠ sonido: aprende cada palabra escuchándola.', 'El sujeto es obligatorio.', 'Adjetivo antes del sustantivo, y sin plural ni género.', 'Idiomas y nacionalidades con mayúscula.'],
    avoid: ['Añadir "e" antes de sp/st/sc: espanish, estudent.', 'Leer las palabras como en español.', 'Traducir palabra por palabra.'],
    remember: 'La aproximación escrita es una ayuda; el audio y el IPA son la referencia.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — "hello" (NAmE)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/hello' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Pronunciación de "hello" contrastada con Oxford. El resto de transcripciones siguen la convención americana estándar y están marcadas para revisión entrada por entrada.'
};
