export default {
  id: 'A0-021',
  objective: 'Conocer los pronombres personales sujeto del inglés (I, you, he, she, it, we, they) y saber que en inglés casi nunca se omiten.',
  learn: ['Los 7 pronombres sujeto y su significado.', 'Por qué I siempre va en mayúscula.', 'Que you es singular y plural a la vez.', 'Que en inglés el sujeto es obligatorio, a diferencia del español.'],
  realLife: 'Cada oración que digas en inglés empieza casi siempre por un sujeto. Si dominas los pronombres, puedes hablar de ti, de otras personas y de las cosas desde la primera frase.',
  prereq: ['A0-019 Numbers 0–20'],
  sections: [
    { type: 'grammar', title: '1. Los pronombres sujeto', html: `
<p>Un <b>pronombre sujeto</b> reemplaza al nombre de quien hace la acción o de quien se habla.</p>
<table class="t"><tr><th>Inglés</th><th>Español</th><th>Uso</th></tr>
<tr><td><b>I</b></td><td>yo</td><td>Siempre en MAYÚSCULA, en cualquier posición de la frase.</td></tr>
<tr><td><b>you</b></td><td>tú / usted / ustedes / vosotros</td><td>Una sola forma para singular y plural, formal e informal.</td></tr>
<tr><td><b>he</b></td><td>él</td><td>Un hombre o un niño.</td></tr>
<tr><td><b>she</b></td><td>ella</td><td>Una mujer o una niña.</td></tr>
<tr><td><b>it</b></td><td>(eso / ello)</td><td>Una cosa, un animal (en general) o una idea. Lo verás en A0-022.</td></tr>
<tr><td><b>we</b></td><td>nosotros / nosotras</td><td>Una sola forma para masculino y femenino.</td></tr>
<tr><td><b>they</b></td><td>ellos / ellas</td><td>Personas o cosas en plural. Sin género.</td></tr></table>` },
    { type: 'grammar', title: '2. En inglés el sujeto no se omite', html: `
<p>En español decimos <i>"Soy Ana"</i> o <i>"Es tarde"</i> sin sujeto, porque el verbo ya indica la persona. En inglés el verbo casi no cambia, así que el sujeto es <b>obligatorio</b> en las oraciones normales:</p>
<ul><li>Soy Ana → <b>I</b> am Ana. (no "Am Ana")</li>
<li>Es médico → <b>He</b> is a doctor. (no "Is a doctor")</li>
<li>Es tarde → <b>It</b> is late. (no "Is late")</li></ul>
<p>Excepción que ya conoces: las órdenes (<i>Sit down. Listen.</i>) no llevan sujeto, igual que en español.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'I', es: 'yo', sounds: 'ái', ipa: 'aɪ', ex: 'I am Jordan.', exEs: 'Yo soy Jordan.', notes: 'Siempre mayúscula: Today I am happy.' },
      { en: 'you', es: 'tú, usted, ustedes', sounds: 'iú', ipa: 'ju', ex: 'You are my friend.', exEs: 'Tú eres mi amiga / amigo.', notes: 'La misma palabra para una o varias personas.' },
      { en: 'he', es: 'él', sounds: 'ji (j suave)', ipa: 'hi', ex: 'He is my brother.', exEs: 'Él es mi hermano.', notes: 'La h se pronuncia como una j muy suave, solo aire.' },
      { en: 'she', es: 'ella', sounds: 'shi', ipa: 'ʃi', ex: 'She is a teacher.', exEs: 'Ella es profesora.', notes: 'Empieza con /ʃ/ (A0-017): "sh", como para pedir silencio.' },
      { en: 'it', es: 'eso; (sujeto de cosas y animales)', sounds: 'it (i corta)', ipa: 'ɪt', ex: 'It is a book.', exEs: 'Es un libro.', notes: 'Vocal corta /ɪ/, no la /i/ larga de eat.' },
      { en: 'we', es: 'nosotros, nosotras', sounds: 'uí', ipa: 'wi', ex: 'We are students.', exEs: 'Somos estudiantes.', notes: 'Empieza con /w/ como la "u" de "huevo".' },
      { en: 'they', es: 'ellos, ellas', sounds: 'déi (d suave, lengua entre los dientes)', ipa: 'ðeɪ', ex: 'They are from Peru.', exEs: 'Son de Perú.', notes: 'Empieza con /ð/ (A0-018), no con /d/ fuerte.' }
    ] },
    { type: 'pron', title: '4. Pronunciación de los pronombres', html: `<p>Tres pronombres tienen sonidos nuevos: <b>he</b> (/h/, aire suave), <b>she</b> (/ʃ/), <b>they</b> (/ð/). Escucha y compara <i>he</i> y <i>she</i>: solo cambia el primer sonido.</p>`,
      items: [{ en: 'he', ipa: 'hi' }, { en: 'she', ipa: 'ʃi' }, { en: 'we', ipa: 'wi' }, { en: 'they', ipa: 'ðeɪ' }, { en: 'it', ipa: 'ɪt' }] },
    { type: 'secrets', items: [
      { t: 'I mayúscula', d: 'El inglés es el único gran idioma europeo que escribe el pronombre "yo" siempre con mayúscula. No hay excepción: I, I\'m, I\'ve.' },
      { t: 'you sirve para todo', d: 'No existe diferencia entre tú y usted en el pronombre. La cortesía se marca con otras palabras: please, Sir, Madam, Mr., Ms.' },
      { t: 'they para una persona', d: 'En inglés actual también se usa they para una persona cuyo género no se conoce o no se quiere indicar: "Someone called. They left a message." Lo verás más adelante.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: presentando a la clase', lines: [
      { who: 'Teacher', en: 'Hello! I am Ms. Lee. I am your teacher.', es: '¡Hola! Soy la Sra. Lee. Soy su profesora.' },
      { who: 'Teacher', en: 'He is Tom. She is Ana.', es: 'Él es Tom. Ella es Ana.' },
      { who: 'Teacher', en: 'They are new students. You are all welcome!', es: 'Son estudiantes nuevos. ¡Todos son bienvenidos!' },
      { who: 'Ana', en: 'Thank you! We are happy to be here.', es: '¡Gracias! Estamos felices de estar aquí.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Ella" en inglés es…', options: ['he', 'she', 'we'], answer: 1, explain: 'she = ella; he = él.' },
    { type: 'mc', q: '"Nosotras" en inglés es…', options: ['we', 'they', 'you'], answer: 0, explain: 'we vale para nosotros y nosotras.' },
    { type: 'mc', q: '¿Cuál está bien escrito?', options: ['Today i am happy.', 'Today I am happy.', 'today I Am happy.'], answer: 1, explain: 'I siempre en mayúscula.' },
    { type: 'match', pairs: [['I', 'yo'], ['he', 'él'], ['they', 'ellos / ellas'], ['you', 'tú / ustedes']], explain: 'Pronombres sujeto.' },
    { type: 'listen', say: 'she', options: ['he', 'she', 'see'], answer: 1, explain: 'she /ʃi/.' },
    { type: 'fill', q: 'Tom is my friend. ___ is from London. (él)', answers: ['He'], explain: 'Tom → he.' },
    { type: 'speak', say: 'I am a student. She is a teacher.', es: 'Soy estudiante. Ella es profesora.' }
  ],
  test: [
    { type: 'mc', q: '"Ellos" en inglés es…', options: ['them', 'they', 'there'], answer: 1, explain: 'they.' },
    { type: 'mc', q: '"Ustedes" en inglés es…', options: ['you', 'we', 'they'], answer: 0, explain: 'you sirve para singular y plural.' },
    { type: 'mc', q: 'Ana is my sister. ___ is a nurse.', options: ['He', 'She', 'It'], answer: 1, explain: 'Ana → she.' },
    { type: 'mc', q: '¿Cuál es correcta para "Soy profesora"?', options: ['Am a teacher.', 'I am a teacher.', 'I a teacher.'], answer: 1, explain: 'El sujeto I es obligatorio.' },
    { type: 'mc', q: '¿Con qué sonido empieza "they"?', options: ['/d/', '/ð/', '/t/'], answer: 1, explain: '/ð/, como la d suave de "nada".' },
    { type: 'listen', say: 'we', options: ['we', 'he', 'me'], answer: 0, explain: 'we /wi/.' },
    { type: 'listen', say: 'he', options: ['she', 'he', 'hi'], answer: 1, explain: 'he /hi/. (hi también suena /haɪ/, distinto).' },
    { type: 'fill', q: 'Tom and I are friends. ___ are from Lima. (nosotros)', answers: ['We'], explain: 'Tom and I → we.' },
    { type: 'translate', dir: 'es-en', q: 'Ella es mi amiga.', answers: ['She is my friend', 'She is my friend.', "She's my friend", "She's my friend."], explain: 'friend sirve para amigo y amiga.' },
    { type: 'translate', dir: 'en-es', q: 'They are students.', answers: ['Son estudiantes', 'Son estudiantes.', 'Ellos son estudiantes', 'Ellos son estudiantes.', 'Ellas son estudiantes', 'Ellas son estudiantes.'], explain: 'they = ellos / ellas.' }
  ],
  summary: {
    rules: ['I, you, he, she, it, we, they.', 'I siempre en mayúscula.', 'you = tú, usted, ustedes, vosotros.', 'El sujeto es obligatorio en inglés (salvo en órdenes).'],
    avoid: ['Omitir el sujeto: "Is my friend".', 'Escribir "i" en minúscula.', 'Decir she con s: "si".'],
    remember: 'Si en español no dices el sujeto, en inglés igualmente debes ponerlo.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Gramática básica estándar de los pronombres sujeto. Transcripciones según la convención americana estándar; pendientes de contraste palabra por palabra con Oxford/Cambridge.'
};
