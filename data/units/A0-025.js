export default {
  id: 'A0-025',
  objective: 'Usar are con we, you (plural) y they, y con cualquier sujeto plural, y completar la tabla de TO BE en presente.',
  learn: ['we are, you are, they are.', 'Que cualquier sujeto plural usa are: my parents are, the books are.', 'Que "Tom and I" es we.', 'La tabla completa de TO BE afirmativo.'],
  realLife: 'Para hablar de tu familia, tus amigos o tus cosas en plural: "My parents are from Cusco", "We are a team", "They are expensive".',
  prereq: ['A0-024 TO BE: He, She, It is'],
  sections: [
    { type: 'grammar', title: '1. we / you / they + are', html: `
<table class="t"><tr><th>Sujeto</th><th>TO BE</th><th>Ejemplo</th><th>Español</th></tr>
<tr><td>we</td><td><b>are</b></td><td>We are friends.</td><td>Somos amigas/os.</td></tr>
<tr><td>you</td><td><b>are</b></td><td>You are students.</td><td>Ustedes son estudiantes.</td></tr>
<tr><td>they</td><td><b>are</b></td><td>They are from Cusco.</td><td>Son de Cusco.</td></tr></table>` },
    { type: 'grammar', title: '2. Sujetos plurales y sujetos compuestos', html: `
<ul><li><b>My parents</b> are at home. (= They are at home.)</li>
<li><b>The books</b> are on the table. (= They are…)</li>
<li><b>Tom and Ana</b> are married. (= They are married.)</li>
<li><b>Tom and I</b> are friends. (= We are friends.)</li></ul>
<p>Cortesía en inglés: se dice <b>Tom and I</b>, no "I and Tom" (te pones al final, igual que en el español cuidado).</p>` },
    { type: 'grammar', title: '3. La tabla completa', html: `
<table class="t"><tr><th>Singular</th><th>Plural</th></tr>
<tr><td>I <b>am</b></td><td>we <b>are</b></td></tr>
<tr><td>you <b>are</b></td><td>you <b>are</b></td></tr>
<tr><td>he / she / it <b>is</b></td><td>they <b>are</b></td></tr></table>
<p>Resumen: <b>am</b> solo con I; <b>is</b> con un singular que no sea I ni you; <b>are</b> con you y con todos los plurales.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'we are', es: 'somos / estamos', sounds: 'uí ar', ipa: 'wi ɑr', ex: 'We are a team.', exEs: 'Somos un equipo.', notes: '' },
      { en: 'they are', es: 'son / están', sounds: 'déi ar', ipa: 'ðeɪ ɑr', ex: 'They are at school.', exEs: 'Están en la escuela.', notes: '' },
      { en: 'friends', es: 'amigos/as', sounds: 'frends', ipa: 'frɛndz', ex: 'We are friends.', exEs: 'Somos amigos.', notes: 'Termina en /dz/.' },
      { en: 'parents', es: 'padres (papá y mamá)', sounds: 'PÉ-rents', ipa: 'ˈpɛrənts', ex: 'My parents are from Cusco.', exEs: 'Mis padres son de Cusco.', notes: '¡Falso amigo! parents ≠ parientes (relatives).' },
      { en: 'married', es: 'casada/o(s)', sounds: 'MÉ-rid', ipa: 'ˈmɛrid', ex: 'They are married.', exEs: 'Están casados.', notes: 'Muchos estadounidenses lo pronuncian igual que merry: /ˈmɛrid/. Británico: /ˈmærid/.' },
      { en: 'team', es: 'equipo', sounds: 'tiim', ipa: 'tim', ex: 'We are a good team.', exEs: 'Somos un buen equipo.', notes: '' },
      { en: 'school', es: 'escuela, colegio', sounds: 'skuul', ipa: 'skul', ex: 'The children are at school.', exEs: 'Los niños están en el colegio.', notes: 'Sin "e" inicial: no "eskul".' },
      { en: 'expensive', es: 'caro/a', sounds: 'ex-PÉN-siv', ipa: 'ɪkˈspɛnsɪv', ex: 'They are expensive.', exEs: 'Son caros.', notes: '' }
    ] },
    { type: 'pron', title: '5. are en la frase', html: `<p><b>are</b> suele sonar débil, /ər/: <i>We are friends</i> ≈ "uí-er-FRENDS". Y <i>they are</i> se contrae en <b>they're</b>, que suena igual que <i>their</i> y <i>there</i> (/ðɛr/). Lo verás en A0-026.</p>`,
      items: [{ en: 'we are', ipa: 'wi ər' }, { en: 'they are', ipa: 'ðeɪ ər' }, { en: 'friends', ipa: 'frɛndz' }, { en: 'parents', ipa: 'ˈpɛrənts' }] },
    { type: 'secrets', items: [
      { t: 'parents no son "parientes"', d: 'parents = padre y madre. "Parientes" = relatives. Es uno de los falsos amigos más comunes.' },
      { t: 'you plural', d: 'Como you no muestra el plural, en EE. UU. se oye informalmente "you guys" (y en el sur "y\'all") para hablar a un grupo.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: con amigos', lines: [
      { who: 'Leo', en: 'Hi! We are Leo and Sam.', es: '¡Hola! Somos Leo y Sam.' },
      { who: 'Jordan', en: 'Nice to meet you! Are you students?', es: '¡Mucho gusto! ¿Son estudiantes?' },
      { who: 'Sam', en: 'Yes, we are. And they are our friends, Mia and Kai.', es: 'Sí. Y ellos son nuestros amigos, Mia y Kai.' },
      { who: 'Jordan', en: 'You are a big group!', es: '¡Son un grupo grande!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'We ___ from Peru.', options: ['is', 'am', 'are'], answer: 2, explain: 'We are.' },
    { type: 'mc', q: 'My parents ___ at home.', options: ['is', 'are', 'am'], answer: 1, explain: 'Plural → are.' },
    { type: 'mc', q: 'Tom and I ___ friends.', options: ['are', 'am', 'is'], answer: 0, explain: 'Tom and I = we → are.' },
    { type: 'match', pairs: [['I', 'am'], ['she', 'is'], ['they', 'are'], ['you', 'are']], explain: 'Tabla de to be.' },
    { type: 'listen', say: 'They are married', options: ['They are married', 'They are merry', 'There are married'], answer: 0, explain: 'married.' },
    { type: 'fill', q: 'The books ___ on the table.', answers: ['are'], explain: 'Plural → are.' },
    { type: 'speak', say: 'We are friends. They are my parents.', es: 'Somos amigos. Ellos son mis padres.' }
  ],
  test: [
    { type: 'mc', q: 'They ___ at school.', options: ['are', 'is', 'am'], answer: 0, explain: 'They are.' },
    { type: 'mc', q: 'Ana and Tom ___ married.', options: ['is', 'are', 'am'], answer: 1, explain: 'Dos personas → are.' },
    { type: 'mc', q: 'I ___ tired.', options: ['are', 'is', 'am'], answer: 2, explain: 'I am.' },
    { type: 'mc', q: 'The dog ___ hungry.', options: ['are', 'is', 'am'], answer: 1, explain: 'Singular → is.' },
    { type: 'mc', q: '"parents" significa…', options: ['parientes', 'padres', 'parejas'], answer: 1, explain: 'parents = padre y madre.' },
    { type: 'listen', say: 'We are a team', options: ['We are a team', 'We are at home', 'We are a tea'], answer: 0, explain: 'team = equipo.' },
    { type: 'listen', say: 'They are expensive', options: ['They are expensive', 'They are extensive', 'There are expensive'], answer: 0, explain: 'expensive = caro.' },
    { type: 'fill', q: 'You and Ana ___ in my class.', answers: ['are'], explain: 'Plural → are.' },
    { type: 'translate', dir: 'es-en', q: 'Somos amigas.', answers: ['We are friends', 'We are friends.', "We're friends", "We're friends."], explain: 'friends sirve para masculino y femenino.' },
    { type: 'order', words: ['are', 'parents', 'My', 'Cusco', 'from'], answer: 'My parents are from Cusco', explain: 'Sujeto + are + from + lugar.' }
  ],
  summary: {
    rules: ['we / you / they + are.', 'Cualquier plural + are.', 'Tom and I = we.', 'am: I · is: he/she/it · are: you/we/they.'],
    avoid: ['"They is", "My parents is".', 'Confundir parents con parientes.'],
    remember: 'are va con you y con todo lo que sea plural.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Conjugación estándar. La nota sobre married refleja la fusión Mary–marry–merry habitual en gran parte de EE. UU.; transcripciones pendientes de contraste palabra por palabra.'
};
