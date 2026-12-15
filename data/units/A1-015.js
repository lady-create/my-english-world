export default {
  id: 'A1-015',
  objective: 'Hablar de lo que haces en tu tiempo libre con vocabulario de actividades cotidianas y las preguntas típicas: What do you do in your free time?',
  learn: [
    'Unas 12 actividades de ocio frecuentes (read, listen to music, hang out with friends…).',
    'La pregunta What do you do in your free time? y sus variantes.',
    'Verbos que necesitan preposición: listen to, look at, hang out with.',
    'Cómo responder con frecuencia y detalles.'
  ],
  realLife: 'Es uno de los primeros temas en cualquier conversación social, en una cita, con compañeros de trabajo o en el examen oral A1.',
  prereq: ['A1-013 How Often...?', 'A1-014 Once a Week, Twice a Month'],
  sections: [
    { type: 'text', title: '1. La pregunta clave', html: `
<p>Para preguntar por los pasatiempos:</p>
<ul><li><i>What do you do in your free time?</i> (¿Qué haces en tu tiempo libre?) — la más común.</li>
<li><i>What do you do for fun?</i> (¿Qué haces para divertirte?) — muy americana e informal.</li>
<li><i>What do you like to do on weekends?</i> (¿Qué te gusta hacer los fines de semana?)</li>
<li><i>Do you have any hobbies?</i> (¿Tienes algún pasatiempo?)</li></ul>
<p><b>Ojo:</b> <i>free time</i> = tiempo libre (sin artículo: <i>in my free time</i>). <i>Spare time</i> significa lo mismo y es algo más británico.</p>` },
    { type: 'grammar', title: '2. Verbos que necesitan su preposición', html: `
<p>Algunos verbos llevan una preposición obligatoria cuando tienen objeto:</p>
<table class="t"><tr><th>Verbo + preposición</th><th>Ejemplo</th><th>Error típico</th></tr>
<tr><td>listen <b>to</b></td><td>I listen to music.</td><td>✗ I listen music.</td></tr>
<tr><td>look <b>at</b></td><td>Look at this photo!</td><td>✗ Look this photo.</td></tr>
<tr><td>hang out <b>with</b></td><td>I hang out with friends.</td><td>✗ I hang out friends.</td></tr>
<tr><td>go <b>for</b> a walk</td><td>We go for a walk on Sundays.</td><td>✗ We go to walk.</td></tr></table>
<p>En cambio, <b>watch</b> y <b>play</b> no llevan preposición: <i>I watch movies</i>, <i>I play video games</i>.</p>
<p><b>watch, see y look at:</b> <i>watch</i> = mirar algo que se mueve, con atención (TV, una película, un partido); <i>look at</i> = dirigir la vista a algo (una foto); <i>see</i> = ver, percibir.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'free time', es: 'tiempo libre', sounds: 'frí TÁIM', ipa: 'ˈfri ˈtaɪm', ex: 'What do you do in your free time?', exEs: '¿Qué haces en tu tiempo libre?', notes: 'in my/your free time.' },
      { en: 'read', es: 'leer', sounds: 'ríd', ipa: 'rid', ex: 'I read before bed.', exEs: 'Leo antes de dormir.', notes: 'En presente /rid/. (En pasado se escribe igual pero suena /rɛd/.)' },
      { en: 'listen to music', es: 'escuchar música', sounds: 'LÍsen tu MIÚsik', ipa: 'ˈlɪsən tə ˈmjuzɪk', ex: 'She listens to music on the bus.', exEs: 'Ella escucha música en el bus.', notes: 'music se pronuncia "MIÚ-zik", con /j/ al inicio y /z/.' },
      { en: 'watch series', es: 'ver series', sounds: 'uách SÍriz', ipa: 'wɑtʃ ˈsɪriz', ex: 'We watch series on weekends.', exEs: 'Vemos series los fines de semana.', notes: 'series es igual en singular y plural: one series, two series.' },
      { en: 'hang out with friends', es: 'pasar el rato con amigos, salir con amigos', sounds: 'jang ÁUT uiz FRENDZ', ipa: 'hæŋ ˈaʊt wɪð ˈfrɛndz', ex: 'I hang out with friends on Fridays.', exEs: 'Salgo con amigos los viernes.', notes: 'Informal y muy común.' },
      { en: 'go for a walk', es: 'salir a caminar, dar un paseo', sounds: 'góu for a UÓK', ipa: 'ɡoʊ fər ə ˈwɔk', ex: 'We go for a walk after dinner.', exEs: 'Salimos a caminar después de la cena.', notes: 'walk: la l es muda, /wɔk/.' },
      { en: 'play video games', es: 'jugar videojuegos', sounds: 'pléi VÍdiou guéimz', ipa: 'pleɪ ˈvɪdioʊ ˌɡeɪmz', ex: 'My son plays video games every day.', exEs: 'Mi hijo juega videojuegos todos los días.', notes: 'video: "VÍ-di-ou".' },
      { en: 'cook', es: 'cocinar', sounds: 'kuk', ipa: 'kʊk', ex: 'I cook something special on Sundays.', exEs: 'Cocino algo especial los domingos.', notes: '/ʊ/ corta.' },
      { en: 'go shopping', es: 'ir de compras', sounds: 'góu SHÓping', ipa: 'ɡoʊ ˈʃɑpɪŋ', ex: 'They go shopping once a month.', exEs: 'Van de compras una vez al mes.', notes: 'go + -ing (lo verás en A1-017).' },
      { en: 'take photos', es: 'tomar fotos', sounds: 'téik FÓUtouz', ipa: 'teɪk ˈfoʊtoʊz', ex: 'I take photos of flowers.', exEs: 'Tomo fotos de flores.', notes: 'Se dice take photos (no "make photos").' },
      { en: 'paint', es: 'pintar', sounds: 'péint', ipa: 'peɪnt', ex: 'My aunt paints in her free time.', exEs: 'Mi tía pinta en su tiempo libre.', notes: 'Diptongo /eɪ/.' },
      { en: 'relax', es: 'descansar, relajarse', sounds: 'ri-LÁKS', ipa: 'rɪˈlæks', ex: 'On Sundays I just relax at home.', exEs: 'Los domingos solo descanso en casa.', notes: 'just = solo, simplemente.' }
    ] },
    { type: 'pron', title: '4. Frases de tiempo libre', html: `<p>Une las palabras y marca el acento en el verbo y en el sustantivo principal.</p>`,
      items: [{ en: 'I listen to music.', ipa: 'aɪ ˈlɪsən tə ˈmjuzɪk' }, { en: 'I hang out with friends.', ipa: 'aɪ ˈhæŋ ˈaʊt wɪð ˈfrɛndz' }, { en: 'We go for a walk.', ipa: 'wi ˈɡoʊ fər ə ˈwɔk' }, { en: 'What do you do in your free time?', ipa: 'ˈwʌt də jə ˈdu ɪn jər ˈfri ˈtaɪm' }] },
    { type: 'secrets', items: [
      { t: 'Hobby vs. free time', d: 'hobby suena a actividad "seria" (pintar, coleccionar, tocar un instrumento). Para cosas como ver series o salir con amigos, se habla de free time o de lo que haces for fun.' },
      { t: 'Netflix and chill', d: 'Verás esta expresión en redes. Literalmente es "ver Netflix y relajarse", pero en el uso real suele tener un sentido romántico. Para hablar de series sin dobles sentidos, di I watch series.' },
      { t: 'La respuesta de tres partes', d: 'Actividad + frecuencia + detalle: I go for a walk every evening. It helps me relax. Así suenas fluida desde el nivel A1.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una cita', lines: [
      { who: 'Daniel', en: 'So, what do you do in your free time?', es: 'Y, ¿qué haces en tu tiempo libre?' },
      { who: 'You', en: 'I read a lot and I take photos. And you?', es: 'Leo mucho y tomo fotos. ¿Y tú?' },
      { who: 'Daniel', en: 'I play the guitar and I hang out with friends on weekends.', es: 'Toco la guitarra y salgo con amigos los fines de semana.' },
      { who: 'You', en: 'Do you watch series?', es: '¿Ves series?' },
      { who: 'Daniel', en: 'Sometimes. I usually listen to podcasts.', es: 'A veces. Normalmente escucho pódcasts.' },
      { who: 'You', en: 'Me too! What podcasts do you listen to?', es: '¡Yo también! ¿Qué pódcasts escuchas?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I listen ___ music every day.', options: ['—', 'to', 'at'], answer: 1, explain: 'listen to.' },
    { type: 'mc', q: 'We ___ a walk after dinner.', options: ['go for', 'go to', 'make'], answer: 0, explain: 'go for a walk.' },
    { type: 'mc', q: 'Look ___ this photo!', options: ['to', 'at', '—'], answer: 1, explain: 'look at.' },
    { type: 'mc', q: 'I ___ photos of flowers.', options: ['make', 'take', 'do'], answer: 1, explain: 'take photos.' },
    { type: 'fill', q: 'I hang out ___ friends on Fridays.', answers: ['with'], explain: 'hang out with.' },
    { type: 'fill', q: 'What do you do in your ___ time?', answers: ['free', 'spare'], explain: 'free time.' },
    { type: 'match', pairs: [['read', 'leer'], ['paint', 'pintar'], ['go shopping', 'ir de compras'], ['relax', 'descansar']], explain: 'Actividades de ocio.' },
    { type: 'fix', q: 'Corrige: "She listens music on the bus."', answers: ['She listens to music on the bus', 'She listens to music on the bus.'], explain: 'listens to music.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué haces en tu tiempo libre?', answers: ['What do you do in your free time?', 'What do you do in your spare time?'], explain: 'in your free time.' },
    { type: 'speak', say: 'In my free time, I read and I listen to music. On weekends, I hang out with friends.', es: 'En mi tiempo libre, leo y escucho música. Los fines de semana, salgo con amigos.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I watch series.', 'I watch to series.', 'I see at series.'], answer: 0, explain: 'watch sin preposición.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['We go to walk on Sundays.', 'We go for a walk on Sundays.', 'We walk for on Sundays.'], answer: 1, explain: 'go for a walk.' },
    { type: 'mc', q: '"What do you do for fun?" pregunta por…', options: ['tu trabajo', 'tus actividades de diversión', 'tu dirección'], answer: 1, explain: 'for fun = para divertirte.' },
    { type: 'mc', q: '"hang out with friends" =', options: ['colgar ropa con amigos', 'pasar el rato con amigos', 'llamar a amigos'], answer: 1, explain: 'Expresión informal.' },
    { type: 'fill', q: 'My son ___ (play) video games every day.', answers: ['plays'], explain: 'plays.' },
    { type: 'fill', q: 'She listens ___ podcasts.', answers: ['to'], explain: 'listen to.' },
    { type: 'fix', q: 'Corrige: "I make photos in my free time."', answers: ['I take photos in my free time', 'I take pictures in my free time'], explain: 'take photos.' },
    { type: 'listen', say: 'music', options: ['music', 'museum', 'magic'], answer: 0, explain: 'music /ˈmjuzɪk/.' },
    { type: 'translate', dir: 'es-en', q: 'Leo antes de dormir.', answers: ['I read before bed', 'I read before going to bed', 'I read before I go to bed', 'I read before sleeping'], explain: 'before bed.' },
    { type: 'translate', dir: 'es-en', q: 'Salimos a caminar después de la cena.', answers: ['We go for a walk after dinner'], explain: 'go for a walk after dinner.' }
  ],
  summary: {
    rules: ['What do you do in your free time? / for fun?', 'listen to, look at, hang out with, go for a walk.', 'watch y play sin preposición.', 'take photos (no make).'],
    avoid: ['"listen music".', '"go to walk".', '"make photos".'],
    remember: 'Actividad + frecuencia + detalle.'
  },
  sources: [
    { name: 'Cambridge Dictionary — listen to', url: 'https://dictionary.cambridge.org/dictionary/english/listen' },
    { name: "Oxford Learner's Dictionaries — hang out (phrasal verb)", url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/hang-out' }
  ],
  verification: 'Colocaciones y régimen preposicional contrastados con Cambridge y Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
