export default {
  id: 'A0-007',
  objective: 'Reconocer y producir las vocales largas /i/, /u/, /ɔ/, /ər/ y los diptongos /eɪ/, /aɪ/, /ɔɪ/, /aʊ/, /oʊ/.',
  learn: ['Qué diferencia una vocal larga de una corta.', 'Qué es un diptongo y cuáles tiene el inglés.', 'Por qué "no" en inglés no suena como "no" en español.', 'Las escrituras más frecuentes.'],
  realLife: 'Las vocales largas y los diptongos aparecen en las palabras más comunes: see, you, go, my, day, now. Pronunciarlas bien hace que te entiendan a la primera.',
  prereq: ['A0-006 Short Vowels'],
  sections: [
    { type: 'text', title: '1. Vocales largas (tensas)', html: `
<p>Las vocales "largas" se pronuncian con los músculos más tensos y suelen durar algo más. Cambridge las marca con <b>ː</b> (/iː/); la clave americana de Oxford las escribe sin ese signo (/i/). Es el mismo sonido.</p>
<table class="t"><tr><th>IPA</th><th>Palabra clave</th><th>Cómo hacerla</th><th>Escrituras frecuentes</th></tr>
<tr><td>/i/</td><td>see</td><td>"i" española, larga, labios estirados.</td><td>ee (see), ea (tea), e (me), ie (piece)</td></tr>
<tr><td>/u/</td><td>too</td><td>"u" española, larga, labios redondeados.</td><td>oo (food), ue (blue), o (do)</td></tr>
<tr><td>/ɔ/</td><td>saw</td><td>"o" abierta. Muchos estadounidenses la dicen igual que /ɑ/.</td><td>aw (saw), au (cause), al (call)</td></tr>
<tr><td>/ər/</td><td>bird</td><td>Vocal con "r": la lengua se recoge sin tocar el paladar.</td><td>ir (bird), er (her), ur (turn), or (work)</td></tr></table>` },
    { type: 'text', title: '2. Diptongos: dos vocales que se deslizan', html: `
<p>Un <b>diptongo</b> es un sonido que empieza en una vocal y se desliza hacia otra dentro de la misma sílaba. El español también tiene diptongos ("aire", "hoy", "causa"), así que varios te resultarán fáciles.</p>
<table class="t"><tr><th>IPA</th><th>Clave</th><th>Parecido en español</th><th>Escrituras</th></tr>
<tr><td>/eɪ/</td><td>day</td><td>"ei" de "rey"</td><td>ay (day), a_e (name), ai (rain)</td></tr>
<tr><td>/aɪ/</td><td>my</td><td>"ai" de "aire"</td><td>y (my), i_e (time), igh (night)</td></tr>
<tr><td>/ɔɪ/</td><td>boy</td><td>"oi" de "hoy"</td><td>oy (boy), oi (coin)</td></tr>
<tr><td>/aʊ/</td><td>now</td><td>"au" de "causa"</td><td>ow (now), ou (house)</td></tr>
<tr><td>/oʊ/</td><td>go</td><td>no existe igual: "o" que termina en "u"</td><td>o (go), oa (boat), ow (know), o_e (home)</td></tr></table>
<p><b>La más importante para ti es /oʊ/.</b> Si dices <i>no</i>, <i>go</i> o <i>phone</i> con una "o" española pura, se entiende, pero suena muy extranjero. Redondea los labios al final: "nou", "gou", "foun".</p>` },
    { type: 'pron', title: '3. Escucha y repite', html: `<p>Escucha la vocal corta y luego la larga o el diptongo. Exagera la diferencia al principio; con práctica saldrá natural.</p>`,
      items: [{ en: 'sit, seat', ipa: 'sɪt · sit' }, { en: 'full, fool', ipa: 'fʊl · ful' }, { en: 'go, no, home', ipa: 'ɡoʊ · noʊ · hoʊm' }, { en: 'day, my, boy, now', ipa: 'deɪ · maɪ · bɔɪ · naʊ' }] },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'see', es: 'ver', sounds: 'sii', ipa: 'si', ex: 'I see the sea.', exEs: 'Veo el mar.', notes: 'see y sea (mar) suenan igual.' },
      { en: 'food', es: 'comida', sounds: 'fuud', ipa: 'fud', ex: 'The food is good.', exEs: 'La comida es buena.', notes: 'food /u/ larga; good /ʊ/ corta, aunque las dos se escriben con oo.' },
      { en: 'work', es: 'trabajar; trabajo', sounds: 'uérk (r inglesa)', ipa: 'wərk', ex: 'I work in an office.', exEs: 'Trabajo en una oficina.', notes: 'No confundir con walk /wɔk/ (caminar), que no tiene r pronunciada.' },
      { en: 'day', es: 'día', sounds: 'déi', ipa: 'deɪ', ex: 'Have a nice day!', exEs: '¡Que tengas un buen día!', notes: '' },
      { en: 'time', es: 'tiempo; hora; vez', sounds: 'táim', ipa: 'taɪm', ex: 'What time is it?', exEs: '¿Qué hora es?', notes: 'Varios significados: tiempo (I have time), hora (what time), vez (one time = una vez).' },
      { en: 'boy', es: 'niño, chico', sounds: 'bói', ipa: 'bɔɪ', ex: 'The boy is ten.', exEs: 'El niño tiene diez años.', notes: '' },
      { en: 'house', es: 'casa', sounds: 'jáus (h suave)', ipa: 'haʊs', ex: 'My house is small.', exEs: 'Mi casa es pequeña.', notes: 'house = el edificio; home = el hogar.' },
      { en: 'home', es: 'hogar; casa (en sentido de "mi casa")', sounds: 'jóum', ipa: 'hoʊm', ex: 'I go home at six.', exEs: 'Voy a casa a las seis.', notes: 'Con go no se usa "to": go home, no "go to home".' }
    ] },
    { type: 'secrets', items: [
      { t: 'oo tiene dos sonidos', d: 'food, too, school: /u/ larga. book, good, look, foot: /ʊ/ corta. No hay regla fiable: apréndelas por grupos.' },
      { t: 'work y walk', d: 'work /wərk/ (trabajar) tiene r. walk /wɔk/ (caminar) tiene la l muda y no tiene r. Es una de las confusiones más comunes.' },
      { t: 'Fusión "cot–caught"', d: 'En gran parte de EE. UU. y Canadá, cot (cuna) y caught (atrapado) suenan igual: /ɑ/ y /ɔ/ se fusionan. No es un error: es variación regional real.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: despedirse del trabajo', lines: [
      { who: 'Coworker', en: 'Are you going home?', es: '¿Te vas a casa?' },
      { who: 'You', en: 'Yes, it is time to go. See you tomorrow!', es: 'Sí, es hora de irme. ¡Hasta mañana!' },
      { who: 'Coworker', en: 'Bye! Have a nice day!', es: '¡Adiós! ¡Que te vaya bien!' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'seat', options: ['sit', 'seat'], answer: 1, explain: 'seat /sit/, vocal larga.' },
    { type: 'listen', say: 'fool', options: ['full', 'fool'], answer: 1, explain: 'fool /ful/.' },
    { type: 'match', pairs: [['/eɪ/', 'day'], ['/aɪ/', 'my'], ['/ɔɪ/', 'boy'], ['/aʊ/', 'now'], ['/oʊ/', 'go']], explain: 'Los cinco diptongos principales.' },
    { type: 'mc', q: '¿Cuál es el diptongo que no existe igual en español?', options: ['/aɪ/', '/oʊ/', '/ɔɪ/'], answer: 1, explain: '/oʊ/: una o que termina en u.' },
    { type: 'mc', q: '¿Qué palabra tiene /u/ larga?', options: ['good', 'food', 'book'], answer: 1, explain: 'food /fud/.' },
    { type: 'fix', q: 'Corrige: "I go to home at six."', answers: ['I go home at six.', 'I go home at six'], explain: 'Con home no se usa to: go home.' },
    { type: 'speak', say: 'No. Go home. See you!', es: 'No. Ve a casa. ¡Nos vemos!' }
  ],
  test: [
    { type: 'listen', say: 'work', options: ['work', 'walk'], answer: 0, explain: 'work /wərk/ tiene r.' },
    { type: 'listen', say: 'boat', options: ['bought', 'boat', 'but'], answer: 1, explain: 'boat /boʊt/.' },
    { type: 'listen', say: 'now', options: ['no', 'now', 'new'], answer: 1, explain: 'now /naʊ/.' },
    { type: 'mc', q: '¿Qué es un diptongo?', options: ['Dos sílabas', 'Una vocal que se desliza hacia otra en la misma sílaba', 'Una vocal muda'], answer: 1, explain: 'Por ejemplo /aɪ/ en my.' },
    { type: 'mc', q: '¿Qué palabra tiene /ʊ/ corta?', options: ['school', 'good', 'too'], answer: 1, explain: 'good /ɡʊd/.' },
    { type: 'mc', q: '"time" en "one time" significa…', options: ['tiempo', 'hora', 'vez'], answer: 2, explain: 'one time = una vez.' },
    { type: 'mc', q: 'see y sea…', options: ['suenan igual', 'suenan distinto'], answer: 0, explain: 'Ambas /si/. Son homófonos.' },
    { type: 'match', pairs: [['/i/', 'see'], ['/u/', 'too'], ['/ər/', 'bird'], ['/ɔ/', 'saw']], explain: 'Vocales largas.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué hora es?', answers: ['What time is it?', 'What time is it', "What's the time?"], explain: 'Para la hora se usa time, no hour.' },
    { type: 'translate', dir: 'en-es', q: 'My house is small.', answers: ['Mi casa es pequeña', 'Mi casa es pequeña.', 'Mi casa es chica'], explain: 'house = casa (edificio).' }
  ],
  summary: {
    rules: ['Vocales largas: /i/ see, /u/ too, /ɔ/ saw, /ər/ bird.', 'Diptongos: /eɪ/ day, /aɪ/ my, /ɔɪ/ boy, /aʊ/ now, /oʊ/ go.', '/oʊ/ termina redondeando hacia "u".'],
    avoid: ['Decir no, go, phone con una o española pura.', 'Confundir work y walk.', 'Decir "go to home".'],
    remember: 'oo puede ser /u/ (food) o /ʊ/ (good): confirma con el audio.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Inventario de vocales y diptongos según la clave americana de Oxford (consultada). Transcripciones de palabras: convención americana estándar.'
};
