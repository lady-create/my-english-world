export default {
  id: 'A0-008',
  objective: 'Entender y producir la schwa /ə/, el sonido vocálico más frecuente del inglés, y saber cuándo aparece.',
  learn: ['Qué es la schwa y cómo se hace.', 'Por qué aparece en sílabas sin acento.', 'Cómo cambia la pronunciación de palabras como banana, about o problem.', 'Las formas débiles: a, the, of, to.'],
  realLife: 'La schwa es la clave del ritmo natural del inglés. Sin ella hablas "sílaba por sílaba" como en español y cuesta más entenderte; con ella entenderás mejor el inglés rápido.',
  prereq: ['A0-007 Long Vowels and Diphthongs'],
  sections: [
    { type: 'text', title: '1. El sonido más común del inglés', html: `
<p>La <b>schwa</b>, escrita <span class="ipa">/ə/</span>, es una vocal muy corta y relajada. Para hacerla, deja la boca, la lengua y los labios en reposo y emite un sonido breve, como el "eh…" neutro de quien duda.</p>
<p>Lo más importante: <b>la schwa solo aparece en sílabas sin acento</b>, y puede escribirse con <b>cualquier vocal</b>:</p>
<table class="t"><tr><th>Palabra</th><th>IPA</th><th>Letra que suena /ə/</th></tr>
<tr><td>about</td><td>/əˈbaʊt/</td><td>a</td></tr>
<tr><td>problem</td><td>/ˈprɑbləm/</td><td>e</td></tr>
<tr><td>pencil</td><td>/ˈpɛnsəl/</td><td>i</td></tr>
<tr><td>today</td><td>/təˈdeɪ/</td><td>o</td></tr>
<tr><td>support</td><td>/səˈpɔrt/</td><td>u</td></tr></table>` },
    { type: 'grammar', title: '2. Acento y debilitamiento', html: `
<p>En español todas las vocales suenan claras, tengan acento o no: "ba-na-na" tiene tres "a" iguales. En inglés, la sílaba acentuada es fuerte y las demás se debilitan:</p>
<p><b>banana</b> = <span class="ipa">/bəˈnænə/</span>: solo la sílaba del medio tiene una vocal plena (/æ/). Las otras dos son schwa.</p>
<p>Por eso aprender <b>dónde va el acento</b> de cada palabra es tan importante: te dice qué vocal suena clara y cuáles se debilitan.</p>
<h3>Formas débiles</h3>
<p>Muchas palabras pequeñas y frecuentes tienen una forma "débil" con schwa cuando no se enfatizan:</p>
<ul><li><i>a</i> → /ə/: <i>a book</i> /ə ˈbʊk/</li>
<li><i>the</i> → /ðə/ delante de consonante: <i>the cat</i></li>
<li><i>of</i> → /əv/: <i>a cup of tea</i></li>
<li><i>to</i> → /tə/: <i>I want to go</i></li>
<li><i>and</i> → /ən/: <i>you and me</i></li></ul>
<p>Si lees estas palabras con vocal plena en cada caso, se entiende, pero suena lento y robótico.</p>` },
    { type: 'pron', title: '3. Escucha la diferencia', html: `<p>Escucha la palabra en lento y luego normal. Fíjate en que las sílabas débiles casi desaparecen.</p>`,
      items: [{ en: 'banana', ipa: 'bəˈnænə' }, { en: 'about', ipa: 'əˈbaʊt' }, { en: 'a cup of tea', ipa: 'ə ˈkʌp əv ˈti' }, { en: 'today', ipa: 'təˈdeɪ' }] },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'banana', es: 'plátano, banana', sounds: 'be-NÁ-ne (a central abierta hacia la e)', ipa: 'bəˈnænə', ex: 'I eat a banana every day.', exEs: 'Como un plátano todos los días.', notes: 'Británico: /bəˈnɑːnə/.' },
      { en: 'problem', es: 'problema', sounds: 'PRÁ-blem (e muy débil)', ipa: 'ˈprɑbləm', ex: 'No problem!', exEs: '¡No hay problema!', notes: 'Acento en la primera sílaba, no en la segunda como en español.' },
      { en: 'today', es: 'hoy', sounds: 'te-DÉI (e débil)', ipa: 'təˈdeɪ', ex: 'Today is Monday.', exEs: 'Hoy es lunes.', notes: '' },
      { en: 'pencil', es: 'lápiz', sounds: 'PÉN-sel', ipa: 'ˈpɛnsəl', ex: 'Do you have a pencil?', exEs: '¿Tienes un lápiz?', notes: '' },
      { en: 'family', es: 'familia', sounds: 'FÉ-me-li (a abierta)', ipa: 'ˈfæməli', ex: 'My family is big.', exEs: 'Mi familia es grande.', notes: 'Acento en la primera sílaba. Muchos hablantes la reducen a dos sílabas: /ˈfæmli/.' },
      { en: 'computer', es: 'computadora, ordenador', sounds: 'kem-PIÚ-rer', ipa: 'kəmˈpjutər', ex: 'My computer is new.', exEs: 'Mi computadora es nueva.', notes: 'La primera y la última sílaba tienen schwa.' },
      { en: 'tomato', es: 'tomate', sounds: 'te-MÉI-rou', ipa: 'təˈmeɪtoʊ', ex: 'A tomato salad, please.', exEs: 'Una ensalada de tomate, por favor.', notes: 'Diferencia famosa: EE. UU. /təˈmeɪtoʊ/, Reino Unido /təˈmɑːtəʊ/.' },
      { en: 'chocolate', es: 'chocolate', sounds: 'CHÓK-let', ipa: 'ˈtʃɔklət', ex: 'I love chocolate.', exEs: 'Me encanta el chocolate.', notes: 'Normalmente dos sílabas, no cuatro como en español. También se oye /ˈtʃɑklət/.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Palabras "transparentes" que se dicen distinto', d: 'family, chocolate, problem, banana se parecen al español, pero el acento y la schwa las cambian mucho. Las palabras parecidas al español son las que más hay que escuchar.' },
      { t: 'El truco del "eh" perezoso', d: 'Si no sabes qué vocal poner en una sílaba sin acento, una schwa suele acercarte más al inglés real que una vocal española clara.' },
      { t: 'tomato: una diferencia real US/UK', d: 'La diferencia /eɪ/ (EE. UU.) frente a /ɑː/ (Reino Unido) en tomato es real y conocida. Ninguna es "más correcta".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la oficina', lines: [
      { who: 'Coworker', en: 'Is there a problem with the computer?', es: '¿Hay algún problema con la computadora?' },
      { who: 'You', en: 'No problem today. It is fine.', es: 'Hoy no hay problema. Está bien.' },
      { who: 'Coworker', en: 'Great. A cup of coffee?', es: 'Genial. ¿Una taza de café?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿En qué tipo de sílaba aparece la schwa?', options: ['Acentuada', 'Sin acento', 'Solo al final'], answer: 1, explain: 'La schwa solo aparece en sílabas débiles.' },
    { type: 'mc', q: 'En "banana" /bəˈnænə/, ¿cuántas vocales son schwa?', options: ['1', '2', '3'], answer: 1, explain: 'La primera y la última.' },
    { type: 'mc', q: '¿Dónde va el acento en "problem"?', options: ['PRO-blem', 'pro-BLEM'], answer: 0, explain: '/ˈprɑbləm/: primera sílaba.' },
    { type: 'listen', say: 'computer', options: ['/kəmˈpjutər/', '/ˈkɑmpjutər/'], answer: 0, explain: 'com-PU-ter.' },
    { type: 'match', pairs: [['a', '/ə/'], ['of', '/əv/'], ['to', '/tə/'], ['and', '/ən/']], explain: 'Formas débiles.' },
    { type: 'translate', dir: 'es-en', q: '¡No hay problema!', answers: ['No problem!', 'No problem', "There's no problem", 'There is no problem'], explain: 'La expresión natural es "No problem!".' },
    { type: 'speak', say: 'A cup of tea and a banana.', es: 'Una taza de té y un plátano.' }
  ],
  test: [
    { type: 'mc', q: '¿Cómo se escribe la schwa en IPA?', options: ['/ʌ/', '/ə/', '/e/'], answer: 1, explain: '/ə/.' },
    { type: 'mc', q: '¿Con qué letras puede escribirse la schwa?', options: ['Solo con a', 'Solo con e', 'Con cualquier vocal'], answer: 2, explain: 'about, problem, pencil, today, support.' },
    { type: 'mc', q: '"chocolate" en inglés suele tener…', options: ['2 sílabas', '4 sílabas como en español'], answer: 0, explain: '/ˈtʃɔklət/.' },
    { type: 'mc', q: 'En "today", la o suena…', options: ['/oʊ/', '/ə/', '/ɑ/'], answer: 1, explain: '/təˈdeɪ/.' },
    { type: 'mc', q: 'La pronunciación británica de tomato es…', options: ['/təˈmeɪtoʊ/', '/təˈmɑːtəʊ/'], answer: 1, explain: 'UK /təˈmɑːtəʊ/; US /təˈmeɪtoʊ/.' },
    { type: 'listen', say: 'family', options: ['family', 'famous', 'finally'], answer: 0, explain: 'family /ˈfæməli/.' },
    { type: 'listen', say: 'pencil', options: ['pencil', 'pence', 'pen'], answer: 0, explain: 'pencil /ˈpɛnsəl/.' },
    { type: 'fill', q: 'Today is Monday = ___ es lunes.', answers: ['Hoy'], explain: 'today = hoy.' },
    { type: 'translate', dir: 'es-en', q: 'Mi familia es grande.', answers: ['My family is big', 'My family is big.', 'My family is large'], explain: 'family /ˈfæməli/.' },
    { type: 'order', words: ['tea', 'cup', 'a', 'of'], answer: 'a cup of tea', explain: 'a cup of + bebida.' }
  ],
  summary: {
    rules: ['La schwa /ə/ es una vocal relajada que solo aparece sin acento.', 'Cualquier vocal escrita puede sonar /ə/.', 'Las palabras pequeñas (a, of, to, and) tienen formas débiles con schwa.'],
    avoid: ['Pronunciar todas las vocales claras como en español.', 'Acentuar "problem" o "family" como en español.'],
    remember: 'Aprende el acento de cada palabra: te dice dónde está la vocal fuerte.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key (/ə/ about)', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Símbolo y ejemplo /ə/ según la clave de Oxford (consultada). Resto de transcripciones: convención americana estándar.'
};
