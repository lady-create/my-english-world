export default {
  id: 'A0-033',
  objective: 'Usar the para cosas concretas o ya conocidas, y saber cuándo el inglés NO usa artículo aunque el español sí.',
  learn: ['the = el, la, los, las.', 'a primero, the después (información nueva vs. conocida).', 'Cosas únicas: the sun, the moon.', 'Sin artículo: generalizaciones (I like music), días, idiomas, deportes, comidas.', 'Pronunciación: /ðə/ y /ði/.'],
  realLife: 'Uno de los errores más comunes de hispanohablantes es poner "the" donde no va: "The life is beautiful" en vez de "Life is beautiful". Esta lección te lo evita.',
  prereq: ['A0-032 A and An'],
  sections: [
    { type: 'grammar', title: '1. the: lo concreto y conocido', html: `
<p><b>the</b> = el / la / los / las. Una sola forma para singular, plural, masculino y femenino.</p>
<ul><li><b>Algo ya mencionado:</b> I have <b>a</b> dog and <b>a</b> cat. <b>The</b> dog is black. (Primero a, después the.)</li>
<li><b>Algo que ambos saben cuál es:</b> Close <b>the</b> door, please. (la puerta de esta habitación)</li>
<li><b>Algo único:</b> <b>the</b> sun, <b>the</b> moon, <b>the</b> sky, <b>the</b> internet.</li>
<li><b>Con of / con información que lo define:</b> <b>the</b> capital of Peru, <b>the</b> book on the table.</li></ul>` },
    { type: 'grammar', title: '2. Sin artículo (¡ojo, hispanohablantes!)', html: `
<table class="t"><tr><th>Español (con artículo)</th><th>Inglés (sin artículo)</th></tr>
<tr><td><b>La</b> vida es bella.</td><td>Life is beautiful.</td></tr>
<tr><td>Me gusta <b>la</b> música.</td><td>I like music.</td></tr>
<tr><td><b>Los</b> perros son leales.</td><td>Dogs are loyal.</td></tr>
<tr><td>Hablo <b>el</b> inglés. / <b>El</b> inglés es útil.</td><td>English is useful.</td></tr>
<tr><td><b>El</b> lunes</td><td>on Monday</td></tr>
<tr><td>Juego <b>al</b> fútbol.</td><td>I play soccer.</td></tr>
<tr><td><b>El</b> desayuno es a las 8.</td><td>Breakfast is at 8.</td></tr></table>
<p><b>Regla práctica:</b> cuando hablas <b>en general</b> (todos los perros, la música en general), en inglés <b>no</b> se usa the.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'the', es: 'el, la, los, las', sounds: 'de (d suave) / di', ipa: 'ðə', ex: 'The door is open.', exEs: 'La puerta está abierta.', notes: 'Antes de sonido vocal muchos dicen /ði/: the apple.' },
      { en: 'sun', es: 'sol', sounds: 'san', ipa: 'sʌn', ex: 'The sun is hot.', exEs: 'El sol está caliente.', notes: 'Suena igual que son (hijo).' },
      { en: 'moon', es: 'luna', sounds: 'muun', ipa: 'mun', ex: 'The moon is beautiful tonight.', exEs: 'La luna está hermosa esta noche.', notes: '' },
      { en: 'door', es: 'puerta', sounds: 'dor', ipa: 'dɔr', ex: 'Close the door, please.', exEs: 'Cierra la puerta, por favor.', notes: '' },
      { en: 'life', es: 'vida', sounds: 'láif', ipa: 'laɪf', ex: 'Life is beautiful.', exEs: 'La vida es bella.', notes: 'Sin the en sentido general.' },
      { en: 'music', es: 'música', sounds: 'MIÚ-sik (con z)', ipa: 'ˈmjuzɪk', ex: 'I like music.', exEs: 'Me gusta la música.', notes: '' },
      { en: 'capital', es: 'capital', sounds: 'KÆ-pi-dol', ipa: 'ˈkæpətəl', ex: 'Lima is the capital of Peru.', exEs: 'Lima es la capital de Perú.', notes: 't suave americana.' },
      { en: 'soccer', es: 'fútbol', sounds: 'SÁ-ker', ipa: 'ˈsɑkər', ex: 'I play soccer.', exEs: 'Juego fútbol.', notes: 'EE. UU.: soccer. Reino Unido: football (en EE. UU. football es el fútbol americano).' }
    ] },
    { type: 'pron', title: '4. /ðə/ o /ði/', html: `<p><b>the</b> casi siempre suena débil, <b>/ðə/</b>. Antes de una palabra que empieza con <b>sonido vocal</b>, muchos hablantes dicen <b>/ði/</b>: <i>the apple</i> /ði ˈæpəl/, <i>the hour</i>. Ambas formas se entienden; usar /ði/ ante vocal suena más natural. Para énfasis ("THE place to be") se dice /ði/ acentuado.</p>`,
      items: [{ en: 'the book', ipa: 'ðə ˈbʊk' }, { en: 'the apple', ipa: 'ði ˈæpəl' }, { en: 'the sun', ipa: 'ðə ˈsʌn' }, { en: 'the end', ipa: 'ði ˈɛnd' }] },
    { type: 'secrets', items: [
      { t: 'the + nombres de países', d: 'Casi todos los países van sin the (Peru, Mexico, Spain), pero algunos lo llevan: the United States, the UK, the Philippines, the Netherlands.' },
      { t: 'home, school, work', d: 'Se dice go home, at school, at work sin the cuando hablas de su función normal: I\'m at work (estoy trabajando).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: una casa nueva', lines: [
      { who: 'Leo', en: 'I have a new apartment!', es: '¡Tengo un departamento nuevo!' },
      { who: 'Ana', en: 'Great! Is the apartment big?', es: '¡Genial! ¿El departamento es grande?' },
      { who: 'Leo', en: 'No, but the view is amazing. I see the sea and the moon at night.', es: 'No, pero la vista es increíble. Veo el mar y la luna de noche.' },
      { who: 'Ana', en: 'Life is good!', es: '¡La vida es buena!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"La vida es bella" →', options: ['The life is beautiful.', 'Life is beautiful.', 'A life is beautiful.'], answer: 1, explain: 'General → sin the.' },
    { type: 'mc', q: 'I have a cat. ___ cat is white.', options: ['A', 'The', '—'], answer: 1, explain: 'Ya mencionado → the.' },
    { type: 'mc', q: '___ sun is hot.', options: ['A', 'The', '—'], answer: 1, explain: 'Único → the.' },
    { type: 'match', pairs: [['Me gusta la música.', 'I like music.'], ['Cierra la puerta.', 'Close the door.'], ['el lunes', 'on Monday'], ['la capital de Perú', 'the capital of Peru']], explain: 'Con y sin the.' },
    { type: 'listen', say: 'the apple', options: ['the apple', 'a apple', 'that apple'], answer: 0, explain: 'the apple /ði ˈæpəl/.' },
    { type: 'fix', q: 'Corrige: "The dogs are loyal animals." (hablando en general de todos los perros)', answers: ['Dogs are loyal animals', 'Dogs are loyal animals.'], explain: 'General → sin the.' },
    { type: 'speak', say: 'Life is beautiful. I like music.', es: 'La vida es bella. Me gusta la música.' }
  ],
  test: [
    { type: 'mc', q: '"Me gusta el chocolate" →', options: ['I like the chocolate.', 'I like chocolate.', 'I like a chocolate.'], answer: 1, explain: 'General → sin the.' },
    { type: 'mc', q: '___ moon is beautiful tonight.', options: ['The', 'A', '—'], answer: 0, explain: 'Única → the.' },
    { type: 'mc', q: 'Lima is ___ capital of Peru.', options: ['a', 'the', '—'], answer: 1, explain: 'the capital of…' },
    { type: 'mc', q: '"El inglés es útil" →', options: ['The English is useful.', 'English is useful.', 'An English is useful.'], answer: 1, explain: 'Idiomas sin the.' },
    { type: 'mc', q: '"the" antes de "apple" suele sonar…', options: ['/ðə/', '/ði/', '/ðeɪ/'], answer: 1, explain: 'Ante vocal: /ði/.' },
    { type: 'listen', say: 'Close the door, please', options: ['Close the door, please', 'Close a door, please', 'Close the floor, please'], answer: 0, explain: 'the door.' },
    { type: 'listen', say: 'I play soccer', options: ['I play soccer', 'I play the soccer', 'I pay soccer'], answer: 0, explain: 'Deportes sin the.' },
    { type: 'fill', q: 'I have a dog. ___ dog is black.', answers: ['The'], explain: 'Segunda mención → the.' },
    { type: 'translate', dir: 'es-en', q: 'Los perros son leales.', answers: ['Dogs are loyal', 'Dogs are loyal.'], explain: 'General → sin the.' },
    { type: 'translate', dir: 'en-es', q: 'The sun is hot.', answers: ['El sol está caliente', 'El sol está caliente.', 'El sol es caliente', 'El sol es caliente.', 'El sol quema', 'El sol quema.'], explain: 'the sun = el sol.' }
  ],
  summary: {
    rules: ['the = el/la/los/las.', 'a la primera vez, the después.', 'the con cosas únicas y concretas.', 'Sin the al hablar en general, idiomas, días, deportes, comidas.'],
    avoid: ['"The life", "the music" en sentido general.', '"I play the soccer".'],
    remember: 'En general → sin the. Concreto o conocido → the.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Usos de the estándar a nivel A0 (simplificados; hay más casos en niveles superiores). La variación /ðə/–/ði/ ante vocal es tendencia, no regla obligatoria. Transcripciones pendientes de contraste palabra por palabra.'
};
