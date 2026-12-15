export default {
  id: 'B1-051',
  objective: 'Usar los pronombres relativos who, which y that para dar información sobre personas y cosas dentro de una oración.',
  learn: [
    'who = personas: The woman who lives next door is a doctor.',
    'which = cosas y animales: The book which I bought is great.',
    'that = personas o cosas (más informal, solo en cláusulas sin comas): The phone that I lost was new.',
    'El relativo reemplaza al sujeto u objeto: no lo repitas. ✗ The man who he called me.'
  ],
  realLife: 'Para describir y precisar sin hacer frases cortas y repetitivas: "I have a friend who speaks five languages", "Is this the bus that goes to the airport?".',
  prereq: ['A2-051 Object Pronouns', 'A2-079 Writing Linked Paragraphs'],
  sections: [
    { type: 'grammar', title: '1. Who, which, that', html: `
<table class="t"><tr><th>Relativo</th><th>Para</th><th>Ejemplo</th></tr>
<tr><td><b>who</b></td><td>personas</td><td><i>I have a friend <b>who</b> speaks five languages.</i></td></tr>
<tr><td><b>which</b></td><td>cosas, animales</td><td><i>This is the bus <b>which</b> goes to the airport.</i></td></tr>
<tr><td><b>that</b></td><td>personas o cosas</td><td><i>The man <b>that</b> called you is here. / The bus <b>that</b> goes to the airport…</i></td></tr></table>
<p>En español todos son <b>que</b> (o <i>quien</i>, <i>el cual</i>). En inglés eliges según sea persona o cosa.</p>` },
    { type: 'grammar', title: '2. Unir dos frases', html: `
<div class="card inner"><p><i>I have a neighbor. <b>She</b> plays the violin.</i> → <i>I have a neighbor <b>who</b> plays the violin.</i></p>
<p><i>I bought a jacket. <b>It</b> was on sale.</i> → <i>I bought a jacket <b>which / that</b> was on sale.</i></p>
<p><i>The cake was delicious. Ana made <b>it</b>.</i> → <i>The cake <b>which / that</b> Ana made was delicious.</i></p></div>
<p>⚠️ No repitas el pronombre: ✗ <i>the jacket which I bought <b>it</b></i> → ✓ <i>the jacket which I bought</i>.</p>
<p>⚠️ No uses <i>what</i> como relativo: ✗ <i>the book what I read</i> → ✓ <i>the book that / which I read</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'next door', es: 'en la casa de al lado', sounds: 'nekst DÓR', ipa: 'ˌnɛkst ˈdɔr', ex: 'The woman who lives next door is a doctor.', exEs: 'La señora que vive al lado es médica.', notes: '' },
      { en: 'on sale', es: 'en oferta', sounds: 'on SÉIL', ipa: 'ɑn ˈseɪl', ex: 'I bought a jacket that was on sale.', exEs: 'Compré una casaca que estaba en oferta.', notes: '' },
      { en: 'violin', es: 'violín', sounds: 'vai-o-LÍN', ipa: 'ˌvaɪəˈlɪn', ex: 'She plays the violin.', exEs: 'Toca el violín.', notes: '' },
      { en: 'app', es: 'aplicación', sounds: 'ÆP', ipa: 'ˈæp', ex: 'Is there an app that translates menus?', exEs: '¿Hay una aplicación que traduzca menús?', notes: '' },
      { en: 'plumber', es: 'gasfitero, plomero', sounds: 'PLÁ-mer', ipa: 'ˈplʌmər', ex: 'I need a plumber who can come today.', exEs: 'Necesito un gasfitero que pueda venir hoy.', notes: 'La b no suena.' },
      { en: 'recommend', es: 'recomendar', sounds: 're-ko-MÉND', ipa: 'ˌrɛkəˈmɛnd', ex: 'The restaurant that you recommended was great.', exEs: 'El restaurante que recomendaste era genial.', notes: '' },
      { en: 'landlord', es: 'arrendador, dueño (de un alquiler)', sounds: 'LÆND-lord', ipa: 'ˈlændˌlɔrd', ex: 'The landlord who owns my flat is very kind.', exEs: 'El dueño de mi departamento es muy amable.', notes: '' },
      { en: 'lose (lost)', es: 'perder', sounds: 'LÚUZ', ipa: 'ˈluz', ex: 'The phone that I lost was new.', exEs: 'El teléfono que perdí era nuevo.', notes: '' },
      { en: 'go to (route)', es: 'ir a (ruta)', sounds: 'GÓU tu', ipa: 'ˈɡoʊ tu', ex: 'Is this the bus that goes to the airport?', exEs: '¿Es este el bus que va al aeropuerto?', notes: '' },
      { en: 'fix', es: 'arreglar', sounds: 'FÍKS', ipa: 'ˈfɪks', ex: 'Do you know someone who can fix computers?', exEs: '¿Conoces a alguien que arregle computadoras?', notes: '' },
      { en: 'relative pronoun', es: 'pronombre relativo', sounds: 'RÉ-la-tiv PRÓU-naun', ipa: 'ˈrɛlət̬ɪv ˈproʊˌnaʊn', ex: 'Who and which are relative pronouns.', exEs: 'Who y which son pronombres relativos.', notes: '' },
      { en: 'clause', es: 'cláusula, oración', sounds: 'KLÓZ', ipa: 'ˈklɔz', ex: 'A relative clause gives extra information.', exEs: 'Una oración de relativo da información adicional.', notes: '' }
    ] },
    { type: 'pron', title: '4. "that" débil', html: `<p>Como relativo, <b>that</b> es débil: /ðət/. <b>who</b> /hu/ empieza con /h/ suave. <b>which</b> /wɪtʃ/ suena igual que <i>witch</i> (bruja).</p>`,
      items: [{ en: 'I have a friend who speaks five languages.', ipa: 'aɪ həv ə ˈfrɛnd hu ˈspiks ˈfaɪv ˈlæŋɡwɪdʒəz' }, { en: 'The phone that I lost was new.', ipa: 'ðə ˈfoʊn ðət aɪ ˈlɔst wəz ˈnu' }, { en: 'which', ipa: 'ˈwɪtʃ' }, { en: 'plumber', ipa: 'ˈplʌmər' }] },
    { type: 'secrets', items: [
      { t: 'That es comodín', d: 'Si dudas entre who y which, "that" funciona para ambos en frases sin comas. En conversación es lo más común.' },
      { t: 'Pedir servicios', d: '"I\'m looking for someone who can…" es la fórmula perfecta para pedir recomendaciones de servicios.' },
      { t: 'What no es "que"', d: '"Lo que" sí es what ("What I need is…"), pero "el libro que…" nunca es "the book what".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: pedir una recomendación', lines: [
      { who: 'You', en: 'Do you know someone who can fix a leaking tap?', es: '¿Conoces a alguien que pueda arreglar un caño que gotea?' },
      { who: 'Neighbor', en: 'Yes, there\'s a plumber who lives on the next street.', es: 'Sí, hay un gasfitero que vive en la calle de al lado.' },
      { who: 'You', en: 'Is he the one that fixed your shower?', es: '¿Es el que arregló tu ducha?' },
      { who: 'Neighbor', en: "That's right. He's the man who wears a red cap.", es: 'Así es. Es el señor que usa una gorra roja.' },
      { who: 'You', en: 'Great. And do you know a shop that sells cheap paint?', es: 'Genial. ¿Y conoces una tienda que venda pintura barata?' },
      { who: 'Neighbor', en: "Try the hardware store which is next to the bank.", es: 'Prueba la ferretería que está al lado del banco.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I have a friend ___ speaks five languages.', options: ['who', 'which', 'what'], answer: 0, explain: 'Persona → who.' },
    { type: 'mc', q: 'This is the bus ___ goes to the airport.', options: ['which', 'who', 'what'], answer: 0, explain: 'Cosa → which.' },
    { type: 'mc', q: 'The man ___ called you is here.', options: ['that', 'which', 'what'], answer: 0, explain: 'that = persona o cosa.' },
    { type: 'fill', q: 'I need a plumber ___ can come today.', answers: ['who', 'that'], explain: 'Persona.' },
    { type: 'fill', q: 'I bought a jacket that was on ___ .', answers: ['sale'], explain: 'on sale.' },
    { type: 'fill', q: 'Is there an app ___ translates menus?', answers: ['that', 'which'], explain: 'Cosa.' },
    { type: 'match', pairs: [['plumber', 'gasfitero'], ['landlord', 'arrendador'], ['next door', 'al lado'], ['on sale', 'en oferta']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The book what I read was boring."', answers: ['The book that I read was boring.', 'The book which I read was boring.', 'The book I read was boring.'], explain: 'that / which, no what.' },
    { type: 'translate', dir: 'es-en', q: 'La señora que vive al lado es médica.', answers: ['The woman who lives next door is a doctor', 'The woman that lives next door is a doctor', 'The lady who lives next door is a doctor'], explain: 'who.' },
    { type: 'speak', say: 'I have a friend who speaks five languages.', es: 'Describe a alguien con who.' }
  ],
  test: [
    { type: 'mc', q: 'The cake ___ Ana made was delicious.', options: ['that', 'who', 'what'], answer: 0, explain: 'Cosa.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['the jacket which I bought', 'the jacket which I bought it'], answer: 0, explain: 'No repitas it.' },
    { type: 'mc', q: 'Do you know someone ___ can fix computers?', options: ['who', 'which'], answer: 0, explain: 'Persona.' },
    { type: 'mc', q: '"which" suena igual que…', options: ['witch', 'wish'], answer: 0, explain: 'Homófonos.' },
    { type: 'listen', say: 'The restaurant that you recommended was great.', options: ['The restaurant that you recommended was great.', 'The restaurant that you recommend is great.', 'The restaurant which you remembered was great.'], answer: 0, explain: 'recommended / was.' },
    { type: 'fill', q: 'The phone that I ___ was new. (perder)', answers: ['lost'], explain: 'lost.' },
    { type: 'fill', q: 'A relative ___ gives extra information. (cláusula)', answers: ['clause'], explain: 'clause.' },
    { type: 'fix', q: 'Corrige: "The man who he lives here is my uncle."', answers: ['The man who lives here is my uncle.', 'The man that lives here is my uncle.', 'The man who lives here is my uncle'], explain: 'Sin he.' },
    { type: 'translate', dir: 'es-en', q: '¿Es este el bus que va al aeropuerto?', answers: ['Is this the bus that goes to the airport', 'Is this the bus which goes to the airport'], explain: 'that / which.' },
    { type: 'order', words: ['who', 'a', 'friend', 'I', 'have', 'cooks', 'well'], answer: 'I have a friend who cooks well', explain: 'who.' }
  ],
  summary: {
    rules: ['who = personas; which = cosas; that = ambos (sin comas).', 'El relativo reemplaza un sujeto u objeto.'],
    avoid: ['Repetir el pronombre (it, he).', '"what" como relativo.'],
    remember: 'Que (persona) = who; que (cosa) = which / that.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Oxford Learner\'s Dictionaries — plumber', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/plumber' }
  ],
  verification: 'Uso de who, which y that en oraciones de relativo revisado con la descripción de las oraciones de relativo del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
