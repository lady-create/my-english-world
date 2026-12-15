export default {
  id: 'A0-063',
  objective: 'Usar los adjetivos posesivos my, your, his, her, its, our, their, y elegir his o her según el DUEÑO (no según la cosa).',
  learn: ['Los 7 posesivos.', 'his = de él; her = de ella (el gran error de hispanohablantes).', 'Que no cambian en plural: my book, my books.', 'their / there / they\'re.'],
  realLife: '"Su madre" en español puede ser de él, de ella, de usted o de ellos. En inglés hay que elegir, y equivocarse cambia el significado.',
  prereq: ["A0-062 Possessive 's"],
  sections: [
    { type: 'grammar', title: '1. Los posesivos', html: `
<table class="t"><tr><th>Pronombre</th><th>Posesivo</th><th>Ejemplo</th></tr>
<tr><td>I</td><td><b>my</b></td><td>my name (mi nombre)</td></tr>
<tr><td>you</td><td><b>your</b></td><td>your phone (tu / su teléfono)</td></tr>
<tr><td>he</td><td><b>his</b></td><td>his car (el auto de él)</td></tr>
<tr><td>she</td><td><b>her</b></td><td>her car (el auto de ella)</td></tr>
<tr><td>it</td><td><b>its</b></td><td>its name (el nombre de él/ella: animal, cosa)</td></tr>
<tr><td>we</td><td><b>our</b></td><td>our house (nuestra casa)</td></tr>
<tr><td>they</td><td><b>their</b></td><td>their kids (los hijos de ellos)</td></tr></table>
<p>Nunca cambian: <i>my brother, my sisters</i> (no "mys").</p>` },
    { type: 'grammar', title: '2. his o her: mira al dueño', html: `
<p>En español "su" no dice si el dueño es hombre o mujer. En inglés sí:</p>
<ul><li>Ana y <b>su</b> hermano → Ana and <b>her</b> brother. (el dueño es Ana → her)</li>
<li>Tom y <b>su</b> hermana → Tom and <b>his</b> sister. (el dueño es Tom → his)</li></ul>
<p>El género de la cosa poseída no importa. Error típico: "Ana and his brother".</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'my', es: 'mi, mis', sounds: 'mái', ipa: 'maɪ', ex: 'my keys', exEs: 'mis llaves', notes: '' },
      { en: 'your', es: 'tu, tus, su, sus (de usted/ustedes)', sounds: 'iór / ier', ipa: 'jʊr', ex: 'your name', exEs: 'tu nombre', notes: "Suena como you're." },
      { en: 'his', es: 'su, sus (de él)', sounds: 'jiz', ipa: 'hɪz', ex: 'Tom and his wife', exEs: 'Tom y su esposa', notes: 'Termina en /z/.' },
      { en: 'her', es: 'su, sus (de ella)', sounds: 'jer', ipa: 'hər', ex: 'Ana and her husband', exEs: 'Ana y su esposo', notes: '' },
      { en: 'its', es: 'su (de una cosa o animal)', sounds: 'its', ipa: 'ɪts', ex: 'The dog wants its ball.', exEs: 'El perro quiere su pelota.', notes: "Sin apóstrofo; it's = it is." },
      { en: 'our', es: 'nuestro/a/os/as', sounds: 'áuer / ar', ipa: 'ˈaʊər', ex: 'our teacher', exEs: 'nuestra profesora', notes: 'Muchos dicen /ɑr/. Suena como hour.' },
      { en: 'their', es: 'su, sus (de ellos/ellas)', sounds: 'der (d suave)', ipa: 'ðɛr', ex: 'their children', exEs: 'sus hijos (de ellos)', notes: "Suena igual que there y they're." }
    ] },
    { type: 'pron', title: '4. Homófonos', html: `<p>Suenan igual: <b>their / there / they're</b> /ðɛr/; <b>your / you're</b>; <b>its / it's</b>; <b>our / hour</b>. Al hablar no hay problema; al escribir, piensa en el significado.</p>`,
      items: [{ en: 'their', ipa: 'ðɛr' }, { en: 'his', ipa: 'hɪz' }, { en: 'her', ipa: 'hər' }, { en: 'our', ipa: 'ˈaʊər' }] },
    { type: 'secrets', items: [
      { t: 'Partes del cuerpo', d: 'En inglés se usa el posesivo con el cuerpo y la ropa: I wash my hands (me lavo las manos), Take off your shoes (quítate los zapatos). En español usamos "las", "los".' },
      { t: 'their para una persona', d: 'Si no sabes el género: "Someone left their bag here."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: presentando vecinos', lines: [
      { who: 'Jordan', en: 'These are our neighbors, Ana and Tom.', es: 'Estos son nuestros vecinos, Ana y Tom.' },
      { who: 'Jordan', en: 'Ana is a nurse. Her brother is my teacher!', es: 'Ana es enfermera. ¡Su hermano es mi profesor!' },
      { who: 'Leo', en: 'And Tom?', es: '¿Y Tom?' },
      { who: 'Jordan', en: 'He works at a bank. Their dog is very friendly.', es: 'Él trabaja en un banco. Su perro (de ellos) es muy amigable.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Ana and ___ brother', options: ['his', 'her'], answer: 1, explain: 'Dueña: Ana → her.' },
    { type: 'mc', q: 'Tom and ___ sister', options: ['his', 'her'], answer: 0, explain: 'Dueño: Tom → his.' },
    { type: 'mc', q: '"nuestra casa" →', options: ['our house', 'ours house', 'we house'], answer: 0, explain: 'our.' },
    { type: 'match', pairs: [['I', 'my'], ['we', 'our'], ['they', 'their'], ['it', 'its']], explain: 'Pronombre → posesivo.' },
    { type: 'listen', say: 'their children', options: ['their children', 'there children', 'the children'], answer: 0, explain: 'their = de ellos.' },
    { type: 'fill', q: 'I love ___ parents. (mis)', answers: ['my'], explain: 'my.' },
    { type: 'speak', say: 'My name is Jordan. Her name is Ana. His name is Tom.', es: 'Me llamo Jordan. Ella se llama Ana. Él se llama Tom.' }
  ],
  test: [
    { type: 'mc', q: 'Mr. and Mrs. Lee and ___ kids', options: ['his', 'her', 'their'], answer: 2, explain: 'Dueños plurales → their.' },
    { type: 'mc', q: 'The cat is eating ___ food.', options: ["it's", 'its', 'his'], answer: 1, explain: 'its.' },
    { type: 'mc', q: '"Me lavo las manos" →', options: ['I wash the hands.', 'I wash my hands.'], answer: 1, explain: 'Posesivo con el cuerpo.' },
    { type: 'mc', q: '"mis hermanas" →', options: ['mys sisters', 'my sisters'], answer: 1, explain: 'my no cambia.' },
    { type: 'mc', q: 'Is this ___ bag, Mia? (tu)', options: ['your', "you're", 'you'], answer: 0, explain: 'your.' },
    { type: 'listen', say: 'his wife', options: ['his wife', 'her wife', "he's wife"], answer: 0, explain: 'his.' },
    { type: 'listen', say: 'our teacher', options: ['our teacher', 'a teacher', 'her teacher'], answer: 0, explain: 'our.' },
    { type: 'fill', q: 'Maria and ___ husband are from Chile.', answers: ['her'], explain: 'her.' },
    { type: 'translate', dir: 'es-en', q: 'Su hermano (de ella) es médico.', answers: ['Her brother is a doctor', 'Her brother is a doctor.', "Her brother's a doctor."], explain: 'her brother.' },
    { type: 'translate', dir: 'es-en', q: 'Su casa (de ellos) es grande.', answers: ['Their house is big', 'Their house is big.', 'Their house is large.'], explain: 'their house.' }
  ],
  summary: { rules: ['my, your, his, her, its, our, their.', 'his/her según el dueño.', 'No cambian en plural.'], avoid: ['"Ana and his brother".', "Confundir its/it's, their/there."], remember: '¿De quién es? Si es de un hombre: his; de una mujer: her.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Posesivos estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
