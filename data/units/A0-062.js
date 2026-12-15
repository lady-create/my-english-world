export default {
  id: 'A0-062',
  objective: "Expresar posesión con 's (Ana's book) y s' (my parents' house), en lugar de \"el libro de Ana\".",
  learn: ["Nombre + 's: Ana's phone.", "Plural en -s + ': my parents' car.", "Plurales irregulares + 's: the children's toys.", "Whose…? para preguntar de quién es.", "No confundir 's posesivo con 's = is."],
  realLife: '"El auto de mi papá", "la casa de mis abuelos", "el cumpleaños de Ana": todo eso en inglés se dice con \'s.',
  prereq: ['A0-061 Family Members'],
  sections: [
    { type: 'grammar', title: "1. 's: el dueño va primero", html: `
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>el teléfono <b>de Ana</b></td><td><b>Ana's</b> phone</td></tr>
<tr><td>el auto <b>de mi papá</b></td><td><b>my dad's</b> car</td></tr>
<tr><td>la hermana <b>de Tom</b></td><td><b>Tom's</b> sister</td></tr></table>
<p>Orden: <b>dueño + 's + cosa</b>. Sin "the" delante del nombre: no "the Ana's phone".</p>` },
    { type: 'grammar', title: "2. Plurales", html: `
<ul><li>Plural terminado en -s: solo <b>apóstrofo</b>: <i>my parents' house</i> (la casa de mis padres), <i>the students' books</i>.</li>
<li>Plural irregular: <b>'s</b>: <i>the children's room</i>, <i>women's clothes</i>, <i>people's names</i>.</li>
<li>Nombres que acaban en s: <i>James's</i> o <i>James'</i> (ambas se ven).</li></ul>` },
    { type: 'grammar', title: "3. Whose? y 's vs is", html: `
<ul><li><b>Whose</b> bag is this? — It's <b>Mia's</b>. (¿De quién es este bolso? — Es de Mia.)</li>
<li><i>Ana's here</i> = Ana is here. <i>Ana's book</i> = el libro de Ana. Si después viene un sustantivo, es posesivo.</li>
<li>Con cosas (no personas) es más común <b>of</b>: <i>the end of the movie, the door of the car</i> (también <i>the car door</i>).</li></ul>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'whose', es: 'de quién', sounds: 'juuz', ipa: 'huz', ex: 'Whose phone is this?', exEs: '¿De quién es este teléfono?', notes: "Suena igual que who's (who is)." },
      { en: "my dad's car", es: 'el auto de mi papá', sounds: 'mai dædz kar', ipa: 'maɪ ˈdædz ˈkɑr', ex: "My dad's car is old.", exEs: 'El auto de mi papá es viejo.', notes: '' },
      { en: "my parents' house", es: 'la casa de mis padres', sounds: 'mai PÉ-rents jaus', ipa: 'maɪ ˈpɛrənts ˈhaʊs', ex: "My parents' house is big.", exEs: 'La casa de mis padres es grande.', notes: 'Suena igual que parents; el apóstrofo solo se ve al escribir.' },
      { en: 'toys', es: 'juguetes', sounds: 'tóiz', ipa: 'tɔɪz', ex: "The children's toys are on the floor.", exEs: 'Los juguetes de los niños están en el piso.', notes: '' },
      { en: 'name', es: 'nombre', sounds: 'néim', ipa: 'neɪm', ex: "What's your sister's name?", exEs: '¿Cómo se llama tu hermana?', notes: '' },
      { en: 'birthday party', es: 'fiesta de cumpleaños', sounds: 'BERZ-dei PAR-di', ipa: 'ˈbərθˌdeɪ ˌpɑrti', ex: "It's Ana's birthday party.", exEs: 'Es la fiesta de cumpleaños de Ana.', notes: '' }
    ] },
    { type: 'pron', title: "5. Cómo suena 's", html: `<p>Sigue la regla de los plurales (A0-035): <b>/s/</b> tras sonido sordo (<i>Pat's</i>), <b>/z/</b> tras sonoro o vocal (<i>Ana's, Tom's</i>), <b>/ɪz/</b> tras silbante (<i>Rose's, George's</i>).</p>`,
      items: [{ en: "Pat's", ipa: 'pæts' }, { en: "Tom's", ipa: 'tɑmz' }, { en: "Rose's", ipa: 'ˈroʊzɪz' }] },
    { type: 'secrets', items: [
      { t: "Sin sustantivo", d: "Se puede omitir la cosa si se entiende: \"Is this your bag?\" — \"No, it's Mia's.\" También para casas y tiendas: at my grandma's (en casa de mi abuela)." },
      { t: "it's / its", d: "El posesivo de it NO lleva apóstrofo: its. it's = it is." }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: después de la fiesta', lines: [
      { who: 'Mom', en: 'Whose jacket is this?', es: '¿De quién es esta casaca?' },
      { who: 'Jordan', en: "It's Leo's. And that bag is Mia's.", es: 'Es de Leo. Y ese bolso es de Mia.' },
      { who: 'Mom', en: "And the toys? Are they the children's?", es: '¿Y los juguetes? ¿Son de los niños?' },
      { who: 'Jordan', en: "Yes, they're my cousins' toys.", es: 'Sí, son los juguetes de mis primos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"el libro de Ana" →', options: ["the book of Ana", "Ana's book", "the Ana's book"], answer: 1, explain: "Ana's book." },
    { type: 'mc', q: '"la casa de mis padres" →', options: ["my parents's house", "my parents' house", "my parent's house"], answer: 1, explain: "Plural en -s → s'." },
    { type: 'mc', q: '"la habitación de los niños" →', options: ["the childrens' room", "the children's room", "the childs' room"], answer: 1, explain: "children's." },
    { type: 'match', pairs: [["Tom's here.", 'Tom está aquí.'], ["Tom's car", 'el auto de Tom'], ['Whose?', '¿De quién?'], ['its', 'su (de una cosa)']], explain: "'s posesivo vs is." },
    { type: 'listen', say: "Whose bag is this?", options: ["Whose bag is this?", "Who's back is this?", "Who is this?"], answer: 0, explain: 'Whose…?' },
    { type: 'order', words: ["sister's", 'is', 'name', 'My', 'Ana'], answer: "My sister's name is Ana", explain: "my sister's name." },
    { type: 'speak', say: "This is my mom's car. That is my brother's bike.", es: 'Este es el auto de mi mamá. Esa es la bici de mi hermano.' }
  ],
  test: [
    { type: 'mc', q: '"el esposo de mi tía" →', options: ["my aunt's husband", "the husband of my aunt's", "my aunts husband"], answer: 0, explain: "my aunt's husband." },
    { type: 'mc', q: '"los libros de los estudiantes" →', options: ["the students' books", "the student's books (varios estudiantes)", "the students's books"], answer: 0, explain: "students'." },
    { type: 'mc', q: "\"Mia's happy\" significa…", options: ['la felicidad de Mia', 'Mia está feliz'], answer: 1, explain: "'s = is (sin sustantivo después)." },
    { type: 'mc', q: '___ phone is this? — It\'s Leo\'s.', options: ["Who's", 'Whose', 'Who'], answer: 1, explain: 'Whose.' },
    { type: 'mc', q: '"en casa de mi abuela" →', options: ["at my grandma's", 'at my grandma', "in grandma's of me"], answer: 0, explain: "at my grandma's." },
    { type: 'listen', say: "It's Rose's phone", options: ["It's Rose's phone", "It's Rose phone", "It's roses' phone"], answer: 0, explain: "Rose's /ɪz/." },
    { type: 'listen', say: "my parents' house", options: ["my parents' house", 'my parent house', "my parents' horse"], answer: 0, explain: "parents' house." },
    { type: 'fill', q: "This is Tom___ bike. (la bici de Tom)", answers: ["'s", '’s'], explain: "Tom's." },
    { type: 'translate', dir: 'es-en', q: 'el auto de mi papá', answers: ["my dad's car", "my father's car"], explain: "my dad's car." },
    { type: 'translate', dir: 'es-en', q: '¿De quién es este bolso?', answers: ['Whose bag is this?', 'Whose bag is this', 'Whose is this bag?'], explain: 'Whose bag is this?' }
  ],
  summary: { rules: ["dueño + 's + cosa.", "Plural en -s: s'. Irregular: 's.", 'Whose? = ¿de quién?'], avoid: ['"the car of my dad" (posible pero poco natural).', '"the Ana\'s phone".'], remember: "En inglés el dueño va primero: Ana's phone." },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: "Reglas del genitivo sajón estándar (simplificadas para A0). Transcripciones pendientes de contraste palabra por palabra."
};
