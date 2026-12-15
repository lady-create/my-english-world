export default {
  id: 'A0-078',
  objective: 'Comparar el orden de palabras del inglés y del español para evitar las traducciones palabra por palabra más comunes.',
  learn: ['Adjetivo antes del sustantivo.', 'Posesivo con \'s: el dueño primero.', 'Preguntas con inversión.', 'Negación con to be: not después del verbo.', 'Sustantivo + sustantivo: el principal al final (coffee cup).', 'Sin doble negación en inglés estándar.'],
  realLife: 'La traducción literal del español es la fuente de la mayoría de errores de nivel inicial. Tener a mano estas diferencias te ahorra muchos.',
  prereq: ['A0-077 Sentence Structure S+V+C'],
  sections: [
    { type: 'grammar', title: '1. Seis diferencias clave', html: `
<table class="t"><tr><th>Español</th><th>Traducción literal ✗</th><th>Inglés ✓</th></tr>
<tr><td>un auto rojo</td><td>a car red</td><td>a <b>red car</b></td></tr>
<tr><td>el libro de Ana</td><td>the book of Ana</td><td><b>Ana's book</b></td></tr>
<tr><td>¿Ana es doctora?</td><td>Ana is doctor?</td><td><b>Is Ana</b> a doctor?</td></tr>
<tr><td>No soy de Lima.</td><td>I no am from Lima.</td><td>I'm <b>not</b> from Lima.</td></tr>
<tr><td>una taza de café (el objeto)</td><td>a cup of coffee (= con café dentro)</td><td>a <b>coffee cup</b></td></tr>
<tr><td>No hay nadie.</td><td>There isn't nobody.</td><td>There <b>isn't anybody</b>. / There's <b>nobody</b>.</td></tr></table>` },
    { type: 'grammar', title: '2. Sustantivo + sustantivo', html: `
<p>Cuando un sustantivo describe a otro, el <b>principal va al final</b>: <i>a bus <b>stop</b></i> (parada de bus), <i>a phone <b>number</b></i>, <i>a shoe <b>store</b></i>. El primero no lleva plural: a shoe store (no "shoes store").</p>
<p><i>a cup of coffee</i> = una taza con café. <i>a coffee cup</i> = una taza para café.</p>` },
    { type: 'grammar', title: '3. Una sola negación', html: `
<p>En español decimos "no tengo nada", "no hay nadie". En inglés estándar se usa <b>una sola</b> palabra negativa: <i>I have <b>nothing</b></i> o <i>I do<b>n't</b> have <b>anything</b></i> (A1). La doble negación ("I don't have nothing") existe en algunos dialectos, pero no es estándar.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'bus stop', es: 'parada de bus', sounds: 'BAS stap', ipa: 'ˈbʌs ˌstɑp', ex: 'The bus stop is near.', exEs: 'La parada está cerca.', notes: 'Acento en el primero.' },
      { en: 'coffee cup', es: 'taza de café (el objeto)', sounds: 'KÓ-fi kap', ipa: 'ˈkɔfi ˌkʌp', ex: 'a white coffee cup', exEs: 'una taza blanca de café', notes: '' },
      { en: 'shoe store', es: 'zapatería', sounds: 'SHÚU stor', ipa: 'ˈʃu ˌstɔr', ex: 'a shoe store', exEs: 'una zapatería', notes: 'Reino Unido: shop.' },
      { en: 'nobody', es: 'nadie', sounds: 'NÓU-ba-di', ipa: 'ˈnoʊˌbɑdi', ex: "There's nobody here.", exEs: 'No hay nadie aquí.', notes: '' },
      { en: 'nothing', es: 'nada', sounds: 'NÁ-zing', ipa: 'ˈnʌθɪŋ', ex: 'Nothing is free.', exEs: 'Nada es gratis.', notes: '' },
      { en: 'anybody / anyone', es: 'nadie (en negativa); alguien (en pregunta)', sounds: 'É-ni-ba-di', ipa: 'ˈɛniˌbɑdi', ex: 'Is anybody here?', exEs: '¿Hay alguien aquí?', notes: '' }
    ] },
    { type: 'pron', title: '5. Acento en compuestos', html: `<p>En sustantivo + sustantivo, el acento suele ir en el <b>primero</b>: <b>BUS</b> stop, <b>COF</b>fee cup, <b>SHOE</b> store, <b>PHONE</b> number.</p>`,
      items: [{ en: 'bus stop', ipa: 'ˈbʌs ˌstɑp' }, { en: 'phone number', ipa: 'ˈfoʊn ˌnʌmbər' }, { en: 'coffee cup', ipa: 'ˈkɔfi ˌkʌp' }] },
    { type: 'secrets', items: [
      { t: 'Piensa en inglés, no traduzcas', d: 'Aprende bloques completos ("Ana\'s book", "Is she a doctor?") en vez de palabras sueltas. Así el orden correcto sale solo.' },
      { t: 'Doble negación en el habla informal', d: 'En canciones y en algunos dialectos oirás dos negaciones juntas ("I don\'t know nothing"). Se entiende, pero no es inglés estándar: no la uses en exámenes ni al escribir.' },
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: corrigiendo a un amigo', lines: [
      { who: 'Leo', en: 'Is this the car of your mom?', es: '¿Este es el auto de tu mamá? (literal)' },
      { who: 'Jordan', en: "You mean, is this your mom's car? Yes, it is!", es: '¿Quieres decir "is this your mom\'s car"? ¡Sí!' },
      { who: 'Leo', en: "Ha ha, thanks. It's a beautiful red car.", es: 'Ja, ja, gracias. Es un auto rojo precioso.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"una camisa blanca" →', options: ['a shirt white', 'a white shirt'], answer: 1, explain: 'Adjetivo antes.' },
    { type: 'mc', q: '"el auto de mi papá" →', options: ["my dad's car", 'the car of my dad', 'the dad car'], answer: 0, explain: "'s." },
    { type: 'mc', q: '"No hay nadie" →', options: ["There isn't nobody.", "There's nobody."], answer: 1, explain: 'Una negación.' },
    { type: 'match', pairs: [['bus stop', 'parada de bus'], ['shoe store', 'zapatería'], ['nobody', 'nadie'], ['nothing', 'nada']], explain: 'Vocabulario.' },
    { type: 'order', words: ['Ana', 'doctor', 'Is', 'a'], answer: 'Is Ana a doctor', explain: 'Inversión.' },
    { type: 'fix', q: 'Corrige: "a shoes store"', answers: ['a shoe store'], explain: 'Primer sustantivo sin plural.' },
    { type: 'speak', say: "Is this your mom's car? Yes, it's a red car.", es: '¿Es el auto de tu mamá? Sí, es un auto rojo.' }
  ],
  test: [
    { type: 'mc', q: '"¿Tu hermano es alto?" →', options: ['Your brother is tall?', 'Is your brother tall?', 'Is tall your brother?'], answer: 1, explain: 'Inversión.' },
    { type: 'mc', q: '"No estoy cansada" →', options: ["I no am tired.", "I'm not tired.", "I don't tired."], answer: 1, explain: 'not después de am.' },
    { type: 'mc', q: '"a coffee cup" es…', options: ['una taza con café', 'una taza para café'], answer: 1, explain: 'El objeto.' },
    { type: 'mc', q: '"una parada de bus" →', options: ['a stop of bus', 'a bus stop'], answer: 1, explain: 'bus stop.' },
    { type: 'mc', q: 'En "phone number", el acento va en…', options: ['phone', 'number'], answer: 0, explain: 'Primero.' },
    { type: 'order', words: ['is', 'friend', 'This', "Mia's"], answer: "This is Mia's friend", explain: "Mia's friend." },
    { type: 'order', words: ['new', 'a', 'It', 'phone', 'is'], answer: 'It is a new phone', explain: 'adjetivo antes.' },
    { type: 'listen', say: "There's nobody here", options: ["There's nobody here", "There's no body here", "There's somebody here"], answer: 0, explain: 'nobody.' },
    { type: 'translate', dir: 'es-en', q: 'el teléfono de Ana', answers: ["Ana's phone"], explain: "Ana's phone." },
    { type: 'translate', dir: 'es-en', q: 'una casa grande', answers: ['a big house', 'a large house'], explain: 'a big house.' }
  ],
  summary: { rules: ['Adjetivo + sustantivo.', "Dueño + 's + cosa.", 'Inversión en preguntas.', 'not tras to be.', 'Compuesto: principal al final.', 'Una sola negación.'], avoid: ['Traducir palabra por palabra.'], remember: 'Aprende frases completas, no palabras sueltas.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Contrastes gramaticales estándar entre inglés y español. La nota sobre la doble negación como rasgo dialectal es una descripción general aceptada. Transcripciones pendientes de contraste palabra por palabra.'
};
