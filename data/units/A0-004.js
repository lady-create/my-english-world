export default {
  id: 'A0-004',
  objective: 'Entender por qué en inglés la escritura no indica siempre el sonido, y reconocer los patrones más útiles: letras con varios sonidos, combinaciones de letras, letras mudas y la "e" final.',
  learn: [
    'Que una letra puede tener varios sonidos (c, g).',
    'Que dos letras juntas pueden formar un solo sonido (sh, ch, th, ph, ck, ng).',
    'Que existen letras mudas (know, write, hour).',
    'Que la "e" final suele cambiar la vocal anterior (hat → hate).'
  ],
  realLife: 'Cuando veas una palabra nueva podrás adivinar mejor cómo suena, y entenderás por qué debes comprobarla con el audio o el IPA antes de memorizarla.',
  prereq: ['A0-003 The Alphabet (N–Z)'],
  sections: [
    { type: 'text', title: '1. Una letra, varios sonidos', html: `
<p>En español la "c" ya tiene dos sonidos ("casa", "cena"). En inglés pasa con muchas más letras. Dos ejemplos muy frecuentes:</p>
<table class="t"><tr><th>Letra</th><th>Sonido</th><th>Ejemplos</th><th>Regla útil</th></tr>
<tr><td>c</td><td>/k/</td><td>cat, cup, car</td><td>delante de a, o, u y consonantes</td></tr>
<tr><td>c</td><td>/s/</td><td>city, center, nice</td><td>normalmente delante de e, i, y</td></tr>
<tr><td>g</td><td>/ɡ/</td><td>go, big, green</td><td>delante de a, o, u y consonantes</td></tr>
<tr><td>g</td><td>/dʒ/</td><td>age, giant, gym</td><td>a menudo delante de e, i, y… pero con excepciones</td></tr></table>
<p><b>Excepciones reales:</b> <i>get</i>, <i>give</i> y <i>girl</i> tienen g + e/i y suenan con /ɡ/. Por eso la regla de la "g" es una tendencia, no una ley. Las reglas ortográficas del inglés ayudan a adivinar, pero hay que comprobar cada palabra.</p>` },
    { type: 'text', title: '2. Dos letras, un sonido (dígrafos)', html: `
<table class="t"><tr><th>Letras</th><th>Sonido</th><th>Ejemplos</th></tr>
<tr><td>sh</td><td>/ʃ/</td><td>she, shop, fish</td></tr>
<tr><td>ch</td><td>/tʃ/</td><td>chair, lunch, watch (tch)</td></tr>
<tr><td>th</td><td>/θ/ o /ð/</td><td>think, three · this, mother</td></tr>
<tr><td>ph</td><td>/f/</td><td>phone, photo</td></tr>
<tr><td>ck</td><td>/k/</td><td>back, clock</td></tr>
<tr><td>ng</td><td>/ŋ/</td><td>sing, long</td></tr>
<tr><td>wh</td><td>/w/</td><td>what, white (excepción: who /hu/)</td></tr></table>
<p>Un detalle importante: <i>ch</i> también puede sonar /k/ en palabras de origen griego como <i>school</i> o <i>Christmas</i>.</p>` },
    { type: 'text', title: '3. Letras mudas', html: `
<p>Algunas letras se escriben pero no se pronuncian. No es un error: son restos de pronunciaciones antiguas o de otros idiomas.</p>
<ul><li><b>k</b> muda antes de n al inicio: <i>know</i> /noʊ/, <i>knife</i> /naɪf/.</li>
<li><b>w</b> muda antes de r al inicio: <i>write</i> /raɪt/, <i>wrong</i> /rɔŋ/.</li>
<li><b>h</b> muda en algunas palabras: <i>hour</i>, <i>honest</i>. Por eso decimos <i>an hour</i> (lo verás en A0-032).</li>
<li><b>s</b> muda en <i>island</i> /ˈaɪlənd/; <b>t</b> muda en <i>listen</i> /ˈlɪsən/.</li>
<li><b>b</b> muda tras m al final: <i>climb</i> /klaɪm/, <i>comb</i> /koʊm/.</li></ul>` },
    { type: 'grammar', title: '4. La "e" final que no suena pero cambia todo', html: `
<p>En muchas palabras de una sílaba con el patrón <b>vocal + consonante + e</b>, la <b>e final no se pronuncia</b> y hace que la vocal anterior "diga su nombre" (el nombre que aprendiste en el alfabeto):</p>
<table class="t"><tr><th>Sin e</th><th>Con e</th></tr>
<tr><td>hat /hæt/ sombrero</td><td>hate /heɪt/ odiar</td></tr>
<tr><td>kit /kɪt/ equipo, kit</td><td>kite /kaɪt/ cometa</td></tr>
<tr><td>not /nɑt/ no</td><td>note /noʊt/ nota</td></tr>
<tr><td>cut /kʌt/ cortar</td><td>cute /kjut/ lindo</td></tr></table>
<p><b>Cuándo no funciona:</b> palabras muy comunes como <i>have</i> /hæv/, <i>give</i> /ɡɪv/, <i>love</i> /lʌv/ o <i>come</i> /kʌm/ no siguen el patrón. Apréndelas como excepciones.</p>` },
    { type: 'vocab', title: '5. Vocabulario de la unidad', items: [
      { en: 'city', es: 'ciudad', sounds: 'SÍri (t suave, casi una r española)', ipa: 'ˈsɪti', ex: 'Lima is a big city.', exEs: 'Lima es una ciudad grande.', notes: 'c + i = /s/. En EE. UU. la t entre vocales suele sonar como un toque rápido.' },
      { en: 'age', es: 'edad', sounds: 'éidy', ipa: 'eɪdʒ', ex: 'What is your age?', exEs: '¿Cuál es tu edad?', notes: 'g + e = /dʒ/ y la e final hace que la a suene /eɪ/. En una conversación es más natural preguntar How old are you?' },
      { en: 'phone', es: 'teléfono; llamar por teléfono', sounds: 'fóun', ipa: 'foʊn', ex: 'My phone is new.', exEs: 'Mi teléfono es nuevo.', notes: 'ph = /f/. También es verbo: I will phone you (te llamaré).' },
      { en: 'know', es: 'saber; conocer', sounds: 'nóu', ipa: 'noʊ', ex: 'I know the answer.', exEs: 'Sé la respuesta.', notes: 'La k es muda. Suena igual que no. Significa "saber" o "conocer" según el contexto: I know Ana = conozco a Ana.' },
      { en: 'write', es: 'escribir', sounds: 'ráit', ipa: 'raɪt', ex: 'Write your name, please.', exEs: 'Escribe tu nombre, por favor.', notes: 'La w es muda. Suena igual que right (correcto; derecha).' },
      { en: 'hour', es: 'hora (período de 60 minutos)', sounds: 'áuer', ipa: 'ˈaʊər', ex: 'The class is one hour.', exEs: 'La clase dura una hora.', notes: 'La h es muda. Para preguntar la hora del reloj se usa time: What time is it?' },
      { en: 'listen', es: 'escuchar', sounds: 'LÍsen', ipa: 'ˈlɪsən', ex: 'Listen to the word.', exEs: 'Escucha la palabra.', notes: 'La t es muda. Se dice listen TO something.' },
      { en: 'school', es: 'escuela, colegio', sounds: 'skúl', ipa: 'skul', ex: 'My school is near.', exEs: 'Mi escuela está cerca.', notes: 'ch = /k/ aquí. Empieza con /sk/, sin "e" delante.' }
    ] },
    { type: 'pron', title: '6. Escucha los contrastes', html: `<p>Escucha cada pareja varias veces. Fíjate en cómo la "e" final cambia la vocal, y repite en voz alta.</p>`,
      items: [{ en: 'hat, hate', ipa: 'hæt · heɪt' }, { en: 'kit, kite', ipa: 'kɪt · kaɪt' }, { en: 'not, note', ipa: 'nɑt · noʊt' }, { en: 'cut, cute', ipa: 'kʌt · kjut' }] },
    { type: 'secrets', items: [
      { t: 'Pistas, no leyes', d: 'Las reglas de esta unidad aciertan muchas veces, pero no siempre. Úsalas para adivinar y confirma con 🔊 o con el IPA del diccionario.' },
      { t: 'Palabras que suenan igual', d: 'know y no, write y right, hour y our suenan igual o casi igual. Se llaman homófonos. El contexto te dirá cuál es.' },
      { t: 'Error típico: pronunciar todas las letras', d: 'Decir "k-now" o "w-rite" es el error más visible de quien lee como en español. Si una palabra empieza por kn- o wr-, la primera letra calla.' }
    ] },
    { type: 'dialogue', title: '7. Ejemplo real: en clase', lines: [
      { who: 'Teacher', en: 'Listen and write the word: phone.', es: 'Escucha y escribe la palabra: phone.' },
      { who: 'You', en: 'F-O-N-E?', es: '¿F-O-N-E?' },
      { who: 'Teacher', en: 'Good try! It is P-H-O-N-E.', es: '¡Buen intento! Es P-H-O-N-E.' },
      { who: 'You', en: 'Ah, I know! P-H sounds like F.', es: '¡Ah, ya sé! P-H suena como F.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cómo suena la c en "city"?', options: ['/k/', '/s/', '/tʃ/'], answer: 1, explain: 'c delante de i suele sonar /s/.' },
    { type: 'mc', q: '¿Qué letra es muda en "know"?', options: ['k', 'n', 'w'], answer: 0, explain: 'kn- al inicio: la k no suena. know /noʊ/.' },
    { type: 'mc', q: '¿Qué sonido tiene "ph" en "phone"?', options: ['/p/', '/f/', '/h/'], answer: 1, explain: 'ph = /f/.' },
    { type: 'listen', say: 'kite', options: ['kit', 'kite', 'cat'], answer: 1, explain: 'kite /kaɪt/: la e final hace que la i suene /aɪ/.' },
    { type: 'listen', say: 'note', options: ['not', 'nut', 'note'], answer: 2, explain: 'note /noʊt/.' },
    { type: 'match', pairs: [['sh', '/ʃ/'], ['ch', '/tʃ/'], ['ph', '/f/'], ['ng', '/ŋ/']], explain: 'Dos letras, un solo sonido.' },
    { type: 'fill', q: 'Completa con la letra muda: _rite (escribir)', answers: ['w', 'write'], explain: 'write: la w no suena.' },
    { type: 'translate', dir: 'es-en', q: 'Escucha la palabra.', answers: ['Listen to the word', 'Listen to the word.'], explain: 'Con un objeto, listen necesita to: listen to the word. "Listen the word" es incorrecto.' },
    { type: 'speak', say: 'hat, hate. kit, kite. not, note.', es: 'Contrastes con la e final' }
  ],
  test: [
    { type: 'mc', q: '¿En cuál de estas palabras la g suena /ɡ/ aunque va delante de i?', options: ['giant', 'give', 'gym'], answer: 1, explain: 'give /ɡɪv/ es una excepción a la tendencia de g + i = /dʒ/.' },
    { type: 'mc', q: '¿Qué letra no se pronuncia en "listen"?', options: ['l', 's', 't'], answer: 2, explain: 'listen /ˈlɪsən/: t muda.' },
    { type: 'mc', q: '¿Qué palabra NO sigue la regla de la e final?', options: ['cute', 'love', 'hate'], answer: 1, explain: 'love /lʌv/ es una excepción frecuente.' },
    { type: 'listen', say: 'hate', options: ['hat', 'hate', 'heat'], answer: 1, explain: 'hate /heɪt/.' },
    { type: 'listen', say: 'cut', options: ['cut', 'cute', 'cat'], answer: 0, explain: 'cut /kʌt/.' },
    { type: 'mc', q: 'En "school", "ch" suena…', options: ['/tʃ/', '/k/', '/ʃ/'], answer: 1, explain: 'school /skul/: ch = /k/ en palabras de origen griego.' },
    { type: 'mc', q: '"hour" y "our" son…', options: ['homófonos (suenan igual o casi igual)', 'sinónimos', 'falsos amigos'], answer: 0, explain: 'La h de hour es muda.' },
    { type: 'fill', q: 'La c suena /s/ en: ___ (cat / city / cup)', answers: ['city'], explain: 'c + i = /s/.' },
    { type: 'translate', dir: 'en-es', q: 'I know the answer.', answers: ['Sé la respuesta', 'Sé la respuesta.', 'Yo sé la respuesta', 'Conozco la respuesta'], explain: 'know = saber. "Conozco la respuesta" también se entiende, pero "Sé la respuesta" es lo natural.' },
    { type: 'translate', dir: 'es-en', q: 'Mi teléfono es nuevo.', answers: ['My phone is new', 'My phone is new.'], explain: 'phone, con ph = /f/.' }
  ],
  summary: {
    rules: ['c y g cambian de sonido según la letra siguiente (con excepciones como get, give).', 'sh, ch, th, ph, ck, ng representan un solo sonido.', 'kn-, wr- al inicio: la primera letra es muda.', 'vocal + consonante + e final: la vocal suele decir su nombre (hat → hate).'],
    avoid: ['Pronunciar letras mudas: "k-now", "w-rite".', 'Aplicar la regla de la e final a have, give, love, come.', 'Decir "listen the word" en lugar de "listen to the word".'],
    remember: 'Las reglas ortográficas son pistas; el audio y el IPA son la referencia.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Transcripciones según la convención americana estándar (clave de Oxford). Pendientes de contraste entrada por entrada con el diccionario.'
};
