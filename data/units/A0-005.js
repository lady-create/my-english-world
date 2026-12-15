export default {
  id: 'A0-005',
  objective: 'Saber qué es el IPA (Alfabeto Fonético Internacional), cómo se lee una transcripción y por qué te ayuda a pronunciar bien.',
  learn: ['Qué es el IPA y para qué sirve.', 'Cómo leer las barras / /, el acento ˈ y los símbolos más comunes.', 'Qué símbolos se parecen al español y cuáles son nuevos.', 'Cómo usar el IPA de un diccionario.'],
  realLife: 'Cualquier diccionario serio (Cambridge, Oxford, Merriam-Webster) muestra la pronunciación con símbolos. Si los entiendes, puedes aprender la pronunciación correcta de cualquier palabra tú sola.',
  prereq: ['A0-004 Letters vs. Sounds'],
  sections: [
    { type: 'text', title: '1. ¿Qué es el IPA?', html: `
<p>El <b>Alfabeto Fonético Internacional</b> (IPA, por sus siglas en inglés) es un sistema creado por la Asociación Fonética Internacional para representar los sonidos de cualquier idioma. Su idea central es simple: <b>un símbolo = un sonido</b>, siempre.</p>
<p>Como en inglés la escritura no indica bien el sonido (lo viste en A0-004), el IPA es tu herramienta para saber exactamente cómo se pronuncia una palabra.</p>
<ul><li>Las transcripciones van entre barras: <span class="ipa">/kæt/</span> = <i>cat</i>.</li>
<li>El símbolo <b>ˈ</b> va <b>antes</b> de la sílaba acentuada: <span class="ipa">/ˈwɔtər/</span> = <i>WA-ter</i>.</li>
<li>El símbolo <b>ˌ</b> marca un acento secundario, más débil, en palabras largas.</li></ul>` },
    { type: 'text', title: '2. Símbolos que ya conoces y símbolos nuevos', html: `
<p><b>Muchas consonantes se escriben igual que en español:</b> /p/, /b/, /t/, /d/, /k/, /f/, /s/, /m/, /n/, /l/. ¡Ojo con /j/: en IPA representa el sonido de la "y" de <i>yes</i>, no la "j" española!</p>
<table class="t"><tr><th>Símbolo</th><th>Sonido</th><th>Ejemplo</th></tr>
<tr><td>/ʃ/</td><td>"sh" de silencio</td><td>she /ʃi/</td></tr>
<tr><td>/tʃ/</td><td>"ch"</td><td>chair /tʃɛr/</td></tr>
<tr><td>/dʒ/</td><td>"y" fuerte sonora</td><td>job /dʒɑb/</td></tr>
<tr><td>/θ/</td><td>"z" de España</td><td>think /θɪŋk/</td></tr>
<tr><td>/ð/</td><td>"d" suave de "cada"</td><td>this /ðɪs/</td></tr>
<tr><td>/ŋ/</td><td>"n" de "tengo"</td><td>sing /sɪŋ/</td></tr>
<tr><td>/j/</td><td>"y" suave</td><td>yes /jɛs/</td></tr>
<tr><td>/ə/</td><td>vocal relajada (schwa)</td><td>about /əˈbaʊt/</td></tr>
<tr><td>/æ/</td><td>entre "a" y "e"</td><td>cat /kæt/</td></tr></table>
<p>Puedes ver todos los símbolos, con audio y explicación de la boca, en la sección <a href="#/pron">Pronunciación</a>.</p>` },
    { type: 'text', title: '3. Distintos diccionarios, distintas notaciones', html: `
<p>No te asustes si un diccionario escribe <span class="ipa">/siː/</span> y otro <span class="ipa">/si/</span> para <i>see</i>: los dos hablan del mismo sonido. Cambridge usa los dos puntos <b>ː</b> para marcar las vocales largas; la clave americana de Oxford no los usa. Esta academia sigue la clave americana de Oxford, con los símbolos IPA estándar /j/ y /θ/.</p>
<p>Fíjate también en las etiquetas <b>UK</b> y <b>US</b>: el inglés británico y el americano a veces se pronuncian distinto. Aquí aprendes primero el americano.</p>` },
    { type: 'vocab', title: '4. Palabras para leer en IPA', items: [
      { en: 'cat', es: 'gato', sounds: 'kat (a abierta, hacia la e)', ipa: 'kæt', ex: 'The cat is black.', exEs: 'El gato es negro.', notes: '/æ/ no existe en español.' },
      { en: 'she', es: 'ella', sounds: 'shi', ipa: 'ʃi', ex: 'She is my friend.', exEs: 'Ella es mi amiga.', notes: '' },
      { en: 'think', es: 'pensar; creer', sounds: 'zink (z de España)', ipa: 'θɪŋk', ex: 'I think so.', exEs: 'Creo que sí.', notes: 'I think so no se traduce "pienso así": significa "creo que sí".' },
      { en: 'this', es: 'esto; este, esta', sounds: 'dis (d suave entre los dientes)', ipa: 'ðɪs', ex: 'This is my book.', exEs: 'Este es mi libro.', notes: '' },
      { en: 'job', es: 'trabajo, empleo', sounds: 'dyab', ipa: 'dʒɑb', ex: 'I have a new job.', exEs: 'Tengo un trabajo nuevo.', notes: 'En británico: /dʒɒb/.' },
      { en: 'sing', es: 'cantar', sounds: 'sing (sin g final fuerte)', ipa: 'sɪŋ', ex: 'I sing in the car.', exEs: 'Canto en el carro.', notes: '' },
      { en: 'water', es: 'agua', sounds: 'UÁ-rer (t suave)', ipa: 'ˈwɔtər', ex: 'A glass of water, please.', exEs: 'Un vaso de agua, por favor.', notes: 'En EE. UU. la t suele sonar como un toque rápido; muchos hablantes dicen /ˈwɑtər/.' },
      { en: 'about', es: 'sobre, acerca de; aproximadamente', sounds: 'a-BÁUT (a muy débil)', ipa: 'əˈbaʊt', ex: 'The book is about English.', exEs: 'El libro trata sobre el inglés.', notes: 'La primera a es una schwa /ə/.' }
    ] },
    { type: 'pron', title: '5. Lee y escucha', html: `<p>Primero lee la transcripción e intenta pronunciarla tú. Luego escucha y compara.</p>`,
      items: [{ en: 'cat', ipa: 'kæt' }, { en: 'think', ipa: 'θɪŋk' }, { en: 'this', ipa: 'ðɪs' }, { en: 'water', ipa: 'ˈwɔtər' }] },
    { type: 'secrets', items: [
      { t: 'No hace falta memorizarlo todo hoy', d: 'Aprenderás los símbolos de a poco, unidad por unidad. Hoy basta con saber leer las barras, el acento ˈ y reconocer los símbolos nuevos.' },
      { t: 'La j del IPA es una trampa', d: 'Para un hispanohablante, /j/ parece "jota". En IPA es la "y" de yes. La "j" de job se escribe /dʒ/.' },
      { t: 'El IPA te hace independiente', d: 'Cuando encuentres una palabra nueva en una serie o canción, búscala en un diccionario y mira el IPA: ya no dependerás de adivinar.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: consultar un diccionario', lines: [
      { who: 'Friend', en: 'How do you say this word?', es: '¿Cómo se dice esta palabra?' },
      { who: 'You', en: 'Let me check the dictionary. It says /θɪŋk/.', es: 'Déjame mirar el diccionario. Dice /θɪŋk/.' },
      { who: 'Friend', en: 'Think! Thank you.', es: '¡Think! Gracias.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Qué indica el símbolo ˈ en /ˈwɔtər/?', options: ['Que la palabra es británica', 'La sílaba acentuada que viene después', 'Una letra muda'], answer: 1, explain: 'ˈ va antes de la sílaba fuerte: WA-ter.' },
    { type: 'mc', q: 'En IPA, /j/ suena como…', options: ['la "j" de "jamón"', 'la "y" de "yes"', 'la "h" inglesa'], answer: 1, explain: '/j/ = yes. La "j" de job es /dʒ/.' },
    { type: 'match', pairs: [['/ʃ/', 'she'], ['/θ/', 'think'], ['/ð/', 'this'], ['/ŋ/', 'sing']], explain: 'Cuatro símbolos nuevos y sus palabras clave.' },
    { type: 'listen', say: 'think', options: ['/θɪŋk/', '/sɪŋk/', '/tɪŋk/'], answer: 0, explain: 'think empieza con /θ/.' },
    { type: 'mc', q: '/siː/ (Cambridge) y /si/ (Oxford americano) son…', options: ['dos palabras distintas', 'el mismo sonido con notaciones distintas', 'un error de un diccionario'], answer: 1, explain: 'ː marca la vocal larga; algunas claves no lo usan.' },
    { type: 'fill', q: '¿Qué palabra es /kæt/? ___', answers: ['cat'], explain: '/k/ + /æ/ + /t/.' },
    { type: 'speak', say: 'think, this, water', es: 'think, this, water' }
  ],
  test: [
    { type: 'mc', q: '¿Qué significa IPA?', options: ['Alfabeto Fonético Internacional', 'Inglés Para Adultos', 'Índice de Pronunciación Americana'], answer: 0, explain: 'International Phonetic Alphabet.' },
    { type: 'mc', q: 'La idea central del IPA es…', options: ['un símbolo = un sonido', 'una letra = varios sonidos', 'escribir como en español'], answer: 0, explain: 'Cada símbolo representa siempre el mismo sonido.' },
    { type: 'mc', q: '¿Qué palabra es /ʃi/?', options: ['see', 'she', 'chi'], answer: 1, explain: '/ʃ/ = sh.' },
    { type: 'mc', q: '¿Qué palabra es /dʒɑb/?', options: ['job', 'yob', 'chop'], answer: 0, explain: '/dʒ/ es la j de job.' },
    { type: 'mc', q: 'En /əˈbaʊt/, ¿qué sílaba es fuerte?', options: ['a', 'bout'], answer: 1, explain: 'ˈ va antes de bout: a-BOUT.' },
    { type: 'listen', say: 'this', options: ['/ðɪs/', '/dɪs/', '/θɪs/'], answer: 0, explain: 'this = /ðɪs/, con voz.' },
    { type: 'listen', say: 'sing', options: ['/sɪn/', '/sɪŋ/', '/θɪŋ/'], answer: 1, explain: 'sing termina en /ŋ/.' },
    { type: 'match', pairs: [['/æ/', 'cat'], ['/ə/', 'about'], ['/dʒ/', 'job'], ['/j/', 'yes']], explain: 'Repasa los símbolos de la tabla.' },
    { type: 'translate', dir: 'en-es', q: 'I think so.', answers: ['Creo que sí', 'Creo que sí.', 'Pienso que sí', 'Pienso que sí.'], explain: 'Es una expresión fija: "creo que sí". No es "pienso así".' },
    { type: 'translate', dir: 'es-en', q: 'Un vaso de agua, por favor.', answers: ['A glass of water, please', 'A glass of water please', 'A glass of water, please.'], explain: 'glass = vaso; water /ˈwɔtər/.' }
  ],
  summary: {
    rules: ['IPA: un símbolo = un sonido.', 'Las transcripciones van entre / /.', 'ˈ va antes de la sílaba acentuada.', '/j/ = y de yes; /dʒ/ = j de job.'],
    avoid: ['Leer /j/ como la jota española.', 'Pensar que /si/ y /siː/ son palabras distintas.'],
    remember: 'Cuando dudes de una pronunciación, busca la palabra en un diccionario y lee su IPA.'
  },
  sources: [
    { name: 'International Phonetic Association — The IPA', url: 'https://www.internationalphoneticassociation.org/content/ipa-chart' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Símbolos según la clave americana de Oxford (consultada). Transcripciones de palabras: convención americana estándar, pendientes de contraste entrada por entrada.'
};
