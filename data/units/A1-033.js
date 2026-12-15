export default {
  id: 'A1-033',
  objective: 'Usar los adjetivos posesivos my, your, his, her, its, our, their y elegir correctamente entre his y her.',
  learn: [
    'Los siete adjetivos posesivos y su pronunciación.',
    'Que his/her depende de quién posee (no del objeto, como en español "su").',
    'La diferencia entre its (de eso) e it\'s (it is).',
    'Que los posesivos no cambian en plural: my books (no "mys books").'
  ],
  realLife: 'Para hablar de tu familia, tus cosas y las de los demás sin ambigüedades: "su hermano" puede ser his brother o her brother, y en inglés hay que elegir.',
  prereq: ['A0 Pronombres personales', 'A1-031 Have and Has'],
  sections: [
    { type: 'grammar', title: '1. Pronombres y posesivos', html: `
<table class="t"><tr><th>Pronombre</th><th>Posesivo</th><th>Ejemplo</th><th>Español</th></tr>
<tr><td>I</td><td><b>my</b></td><td>my phone</td><td>mi teléfono</td></tr>
<tr><td>you</td><td><b>your</b></td><td>your car</td><td>tu / su (de usted) / su (de ustedes) carro</td></tr>
<tr><td>he</td><td><b>his</b></td><td>his wife</td><td>su esposa (de él)</td></tr>
<tr><td>she</td><td><b>her</b></td><td>her husband</td><td>su esposo (de ella)</td></tr>
<tr><td>it</td><td><b>its</b></td><td>its name</td><td>su nombre (de un animal o cosa)</td></tr>
<tr><td>we</td><td><b>our</b></td><td>our house</td><td>nuestra casa</td></tr>
<tr><td>they</td><td><b>their</b></td><td>their kids</td><td>sus hijos (de ellos/ellas)</td></tr></table>
<p><b>No cambian en plural ni en género:</b> <i>my book, my books</i> · <i>our house, our houses</i>. Nunca "mys" ni "ours houses".</p>` },
    { type: 'grammar', title: '2. His o her: manda el dueño', html: `
<p>En español "su" no dice si el dueño es hombre o mujer. En inglés sí: piensa en <b>quién tiene</b> la cosa, no en la cosa.</p>
<ul><li><i>Carlos and <b>his</b> sister.</i> (Carlos y su hermana: el dueño es Carlos → his.)</li>
<li><i>Ana and <b>her</b> brother.</i> (Ana y su hermano: la dueña es Ana → her.)</li>
<li><i>Ana loves <b>her</b> dog.</i> (aunque el perro sea macho, la dueña es Ana.)</li></ul>
<p>Es uno de los errores más frecuentes de los hispanohablantes, incluso en niveles altos. Antes de decir his/her, pregúntate: <b>¿de quién es?</b></p>
<h3>its vs. it's</h3>
<p><i><b>its</b></i> = posesivo (de eso): <i>The dog wants its food.</i><br><i><b>it's</b></i> = it is / it has: <i>It's cold.</i><br>Truco: si puedes decir "it is", lleva apóstrofo.</p>
<h3>their, there, they're</h3>
<p>Suenan igual /ðɛr/: <i>their</i> (su, de ellos), <i>there</i> (allí, hay), <i>they're</i> (ellos están/son).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'my', es: 'mi, mis', sounds: 'mái', ipa: 'maɪ', ex: 'This is my brother.', exEs: 'Este es mi hermano.', notes: 'Igual en singular y plural.' },
      { en: 'your', es: 'tu, tus; su, sus (de usted/ustedes)', sounds: 'iór', ipa: 'jʊr', ex: "What's your name?", exEs: '¿Cómo te llamas?', notes: "your ≠ you're (you are)." },
      { en: 'his', es: 'su, sus (de él)', sounds: 'jiz', ipa: 'hɪz', ex: 'Carlos lives with his parents.', exEs: 'Carlos vive con sus padres.', notes: 'i corta, s como /z/.' },
      { en: 'her', es: 'su, sus (de ella)', sounds: 'jer', ipa: 'hɜr', ex: 'Ana is talking to her brother.', exEs: 'Ana está hablando con su hermano.', notes: 'También es pronombre objeto: I love her.' },
      { en: 'its', es: 'su, sus (de animal o cosa)', sounds: 'its', ipa: 'ɪts', ex: 'The cat is playing with its toy.', exEs: 'El gato está jugando con su juguete.', notes: "Sin apóstrofo. it's = it is." },
      { en: 'our', es: 'nuestro, nuestra, nuestros, nuestras', sounds: 'áuer', ipa: 'ˈaʊər', ex: 'Our apartment is small.', exEs: 'Nuestro departamento es pequeño.', notes: 'Suena igual que hour.' },
      { en: 'their', es: 'su, sus (de ellos/ellas)', sounds: 'der (d suave)', ipa: 'ðɛr', ex: 'Their kids are very polite.', exEs: 'Sus hijos son muy educados.', notes: "Suena igual que there y they're." },
      { en: 'husband', es: 'esposo', sounds: 'JÁZ-band', ipa: 'ˈhʌzbənd', ex: 'Her husband is a chef.', exEs: 'Su esposo es chef.', notes: 's = /z/.' },
      { en: 'wife', es: 'esposa', sounds: 'uáif', ipa: 'waɪf', ex: 'His wife is from Chile.', exEs: 'Su esposa es de Chile.', notes: 'Plural: wives.' },
      { en: 'toy', es: 'juguete', sounds: 'tói', ipa: 'tɔɪ', ex: 'The dog has a new toy.', exEs: 'El perro tiene un juguete nuevo.', notes: 'Diptongo /ɔɪ/.' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p>Cuidado con <i>his</i> /hɪz/ vs. <i>he's</i> /hiz/ (vocal corta vs. larga), y con <i>our</i>, que suena como <i>hour</i>.</p>`,
      items: [{ en: 'his, he\'s', ipa: 'hɪz · hiz' }, { en: 'her husband', ipa: 'hər ˈhʌzbənd' }, { en: 'our house', ipa: 'ˈaʊər ˈhaʊs' }, { en: 'their kids', ipa: 'ðɛr ˈkɪdz' }] },
    { type: 'secrets', items: [
      { t: 'La pregunta mágica', d: '¿De quién es? Si es de un hombre → his. De una mujer → her. De un animal o cosa → its. De varios → their. El objeto no importa.' },
      { t: 'Partes del cuerpo con posesivo', d: 'En español: "Me lavo las manos". En inglés: I wash my hands. Siempre posesivo con partes del cuerpo y ropa: She\'s brushing her hair. He\'s putting on his jacket.' },
      { t: 'Your para todo', d: 'your sirve para tú, usted y ustedes. El contexto aclara. En una tienda, "Your change" puede ser "su vuelto".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: mirando fotos', lines: [
      { who: 'Friend', en: 'Who is this?', es: '¿Quién es?' },
      { who: 'You', en: "That's my cousin Ana and her husband, Marco.", es: 'Es mi prima Ana y su esposo, Marco.' },
      { who: 'Friend', en: 'And the kids?', es: '¿Y los niños?' },
      { who: 'You', en: 'Those are their kids. And that\'s Marco with his mother.', es: 'Son sus hijos. Y ese es Marco con su mamá.' },
      { who: 'Friend', en: 'What a cute dog!', es: '¡Qué perro tan lindo!' },
      { who: 'You', en: "That's our dog, Toby. Its bed is in my room!", es: 'Es nuestro perro, Toby. ¡Su cama está en mi cuarto!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Carlos lives with ___ parents.', options: ['her', 'his', 'their'], answer: 1, explain: 'El dueño es Carlos → his.' },
    { type: 'mc', q: 'Ana is talking to ___ brother.', options: ['his', 'her', 'its'], answer: 1, explain: 'La dueña es Ana → her.' },
    { type: 'mc', q: 'The dog wants ___ food.', options: ["it's", 'its', 'his'], answer: 1, explain: 'Posesivo de animal → its.' },
    { type: 'mc', q: 'We love ___ new apartment.', options: ['our', 'their', 'us'], answer: 0, explain: 'we → our.' },
    { type: 'fill', q: 'My parents and ___ dog live in Cusco.', answers: ['their'], explain: 'they → their.' },
    { type: 'fill', q: 'What is ___ name? (tu)', answers: ['your'], explain: 'your.' },
    { type: 'match', pairs: [['I', 'my'], ['she', 'her'], ['we', 'our'], ['they', 'their']], explain: 'Pronombre → posesivo.' },
    { type: 'fix', q: 'Corrige: "Ana loves his dog." (el perro de Ana)', answers: ['Ana loves her dog', 'Ana loves her dog.'], explain: 'La dueña es Ana → her.' },
    { type: 'translate', dir: 'es-en', q: 'Me lavo las manos.', answers: ['I wash my hands'], explain: 'Posesivo con partes del cuerpo.' },
    { type: 'speak', say: "This is my sister and her husband. Those are their kids.", es: 'Esta es mi hermana y su esposo. Esos son sus hijos.' }
  ],
  test: [
    { type: 'mc', q: 'Mr. López is with ___ wife.', options: ['her', 'his', 'its'], answer: 1, explain: 'Dueño hombre → his.' },
    { type: 'mc', q: 'Maria and ___ husband are doctors.', options: ['his', 'her', 'their'], answer: 1, explain: 'Dueña María → her.' },
    { type: 'mc', q: '___ cold today.', options: ['Its', "It's", 'Its\''], answer: 1, explain: "It's = it is." },
    { type: 'mc', q: '"Their" suena igual que…', options: ['there', 'three', 'tear'], answer: 0, explain: "their / there / they're." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['mys books', 'my books', 'mine books'], answer: 1, explain: 'my no cambia.' },
    { type: 'fill', q: 'The company changed ___ logo.', answers: ['its'], explain: 'Cosa → its.' },
    { type: 'fill', q: 'She is brushing ___ hair.', answers: ['her'], explain: 'Posesivo con el cuerpo.' },
    { type: 'fix', q: 'Corrige: "The kids are with they mother."', answers: ['The kids are with their mother', 'The kids are with their mother.'], explain: 'their.' },
    { type: 'translate', dir: 'es-en', q: 'Su esposo es chef. (de ella)', answers: ['Her husband is a chef', "Her husband's a chef"], explain: 'her husband; profesión con a.' },
    { type: 'translate', dir: 'es-en', q: 'Nuestro departamento es pequeño.', answers: ['Our apartment is small', 'Our flat is small'], explain: 'our.' }
  ],
  summary: {
    rules: ['my, your, his, her, its, our, their.', 'his/her según el dueño, no según el objeto.', "its (posesivo) ≠ it's (it is).", 'Posesivo con partes del cuerpo y ropa: wash my hands.'],
    avoid: ['"Ana and his brother".', '"The dog wants it\'s food".', '"the hands" en lugar de "my hands".'],
    remember: '¿De quién es? Esa respuesta elige el posesivo.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Possession: possessive determiners', url: 'https://dictionary.cambridge.org/grammar/british-grammar/possession-john-s-car-a-friend-of-mine' },
    { name: 'British Council LearnEnglish — Possessives: adjectives', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/possessives-adjectives' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
