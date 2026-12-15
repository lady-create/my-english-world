export default {
  id: 'B1-059',
  objective: 'Escribir y decir definiciones claras en inglés con la fórmula "A ___ is a ___ that/who/where…".',
  learn: [
    'Fórmula básica: A [palabra] is a [categoría] + who / which / that / where + detalle.',
    'Personas → who: A dentist is a person who takes care of teeth.',
    'Cosas → that/which: A fridge is a machine that keeps food cold.',
    'Lugares → where: A library is a place where you can borrow books. Momentos → when: Lunchtime is the time when people eat.'
  ],
  realLife: 'Definir es clave para explicar palabras de tu cultura (ceviche, chicha), sobrevivir cuando no sabes una palabra y preparar exámenes como juegos de vocabulario o "describe the word".',
  prereq: ['B1-051 Who, Which and That', 'B1-052 Where, Whose and When', 'B1-058 Describing People and Things'],
  sections: [
    { type: 'grammar', title: '1. La fórmula de la definición', html: `
<table class="t"><tr><th>Palabra</th><th>Categoría</th><th>Detalle</th></tr>
<tr><td><i>A dentist is</i></td><td><i>a person</i></td><td><i><b>who</b> takes care of teeth.</i></td></tr>
<tr><td><i>A fridge is</i></td><td><i>a machine</i></td><td><i><b>that</b> keeps food cold.</i></td></tr>
<tr><td><i>A library is</i></td><td><i>a place</i></td><td><i><b>where</b> you can borrow books.</i></td></tr>
<tr><td><i>A birthday is</i></td><td><i>the day</i></td><td><i><b>when</b> you were born (each year).</i></td></tr>
<tr><td><i>An orphan is</i></td><td><i>a child</i></td><td><i><b>whose</b> parents have died.</i></td></tr></table>
<div class="card inner"><p><b>Categorías útiles:</b> <i>a person, a thing, a machine, a tool, a place, an animal, a kind of food, a drink, a feeling, a time</i>.</p></div>` },
    { type: 'grammar', title: '2. Definir palabras de tu cultura', html: `
<p>Para explicar algo que no existe en inglés, usa <b>a kind of / a type of</b> + relativo:</p>
<div class="card inner"><p><i><b>Ceviche</b> is a kind of dish which is made with raw fish and lime juice.</i></p>
<p><i><b>Chicha morada</b> is a sweet drink that is made from purple corn.</i></p>
<p><i>A <b>combi</b> is a small bus that people use in some Peruvian cities.</i></p></div>
<div class="card inner"><p><b>Errores típicos:</b> ✗ <i>A dentist is who takes care of teeth.</i> (falta la categoría) · ✗ <i>A library is a place which you borrow books.</i> (con verbo + objeto completo, lugar → where).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'definition', es: 'definición', sounds: 'de-fi-NÍ-shon', ipa: 'ˌdɛfəˈnɪʃən', ex: 'Write a short definition.', exEs: 'Escribe una definición corta.', notes: '' },
      { en: 'define', es: 'definir', sounds: 'di-FÁIN', ipa: 'dɪˈfaɪn', ex: 'Can you define this word?', exEs: '¿Puedes definir esta palabra?', notes: 'Acento cambia: DEfinition vs deFINE.' },
      { en: 'tool', es: 'herramienta', sounds: 'TÚUL', ipa: 'ˈtul', ex: 'A hammer is a tool.', exEs: 'Un martillo es una herramienta.', notes: '' },
      { en: 'kind of', es: 'tipo de', sounds: 'KÁIND ov', ipa: 'ˈkaɪnd əv', ex: 'Ceviche is a kind of dish.', exEs: 'El ceviche es un tipo de plato.', notes: '' },
      { en: 'raw', es: 'crudo', sounds: 'RÓO', ipa: 'ˈrɔ', ex: "It's made with raw fish.", exEs: 'Se hace con pescado crudo.', notes: '' },
      { en: 'lime', es: 'limón (verde)', sounds: 'LÁIM', ipa: 'ˈlaɪm', ex: 'Add lime juice.', exEs: 'Añade jugo de limón.', notes: 'El limón peruano es lime; lemon es el amarillo.' },
      { en: 'corn', es: 'maíz', sounds: 'KÓRN', ipa: 'ˈkɔrn', ex: 'Purple corn is typical in Peru.', exEs: 'El maíz morado es típico en Perú.', notes: '' },
      { en: 'borrow', es: 'pedir prestado', sounds: 'BÓ-rou', ipa: 'ˈbɑroʊ', ex: 'You can borrow books at the library.', exEs: 'Puedes sacar libros prestados en la biblioteca.', notes: 'lend = prestar (a alguien).' },
      { en: 'take care of', es: 'cuidar', sounds: 'teik KÉR ov', ipa: 'ˌteɪk ˈkɛr əv', ex: 'A dentist takes care of teeth.', exEs: 'Un dentista cuida los dientes.', notes: '' },
      { en: 'orphan', es: 'huérfano/a', sounds: 'ÓR-fen', ipa: 'ˈɔrfən', ex: 'An orphan is a child whose parents have died.', exEs: 'Un huérfano es un niño cuyos padres han muerto.', notes: '' },
      { en: 'feeling', es: 'sentimiento, sensación', sounds: 'FÍI-ling', ipa: 'ˈfilɪŋ', ex: 'Jealousy is a feeling.', exEs: 'Los celos son un sentimiento.', notes: '' },
      { en: 'device', es: 'aparato, dispositivo', sounds: 'di-VÁIS', ipa: 'dɪˈvaɪs', ex: 'A phone is a device that you use to call people.', exEs: 'Un teléfono es un aparato para llamar.', notes: '' }
    ] },
    { type: 'pron', title: '4. Acento que se mueve', html: `<p>En la familia <i>define / definition</i> el acento cambia de lugar: <b>de-FINE</b> /dɪˈfaɪn/ pero <b>de-fi-NI-tion</b> /ˌdɛfəˈnɪʃən/. Las palabras en <i>-tion</i> llevan el acento en la sílaba anterior.</p>`,
      items: [{ en: 'define', ipa: 'dɪˈfaɪn' }, { en: 'definition', ipa: 'ˌdɛfəˈnɪʃən' }, { en: 'device', ipa: 'dɪˈvaɪs' }, { en: 'A library is a place where you can borrow books.', ipa: 'ə ˈlaɪˌbrɛri ɪz ə ˈpleɪs wɛr ju kən ˈbɑroʊ ˈbʊks' }] },
    { type: 'secrets', items: [
      { t: 'Así escriben los diccionarios', d: 'Los diccionarios para estudiantes definen casi siempre con categoría + relativo. Si lees definiciones en inglés, aprendes esta estructura sin darte cuenta.' },
      { t: 'Juego de definiciones', d: 'Practica con un amigo: uno define ("It\'s a place where you sleep when you travel") y el otro adivina (a hotel). Es práctica oral muy efectiva.' },
      { t: 'device o devise', d: 'device (con c) es un aparato; devise (con s) es un verbo: idear. Pronunciación también distinta: /s/ vs /z/.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: explicar comida peruana', lines: [
      { who: 'Tom', en: 'What is "ceviche"? I see it on every menu.', es: '¿Qué es "ceviche"? Lo veo en todas las cartas.' },
      { who: 'You', en: "It's a kind of dish which is made with raw fish and lime juice.", es: 'Es un tipo de plato que se hace con pescado crudo y jugo de limón.' },
      { who: 'Tom', en: 'Raw fish? Interesting. And "chicha morada"?', es: '¿Pescado crudo? Interesante. ¿Y "chicha morada"?' },
      { who: 'You', en: "It's a sweet drink that is made from purple corn. It doesn't have alcohol.", es: 'Es una bebida dulce que se hace con maíz morado. No tiene alcohol.' },
      { who: 'Tom', en: 'And a "huarique"?', es: '¿Y un "huarique"?' },
      { who: 'You', en: "It's a small, simple restaurant where the food is really good.", es: 'Es un restaurante pequeño y sencillo donde la comida es muy buena.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'A dentist is a person ___ takes care of teeth.', options: ['who', 'where', 'whose'], answer: 0, explain: 'Persona → who.' },
    { type: 'mc', q: 'A library is a place ___ you can borrow books.', options: ['where', 'which', 'who'], answer: 0, explain: 'Lugar + oración completa → where.' },
    { type: 'mc', q: 'An orphan is a child ___ parents have died.', options: ['whose', 'who', 'that'], answer: 0, explain: 'Posesivo → whose.' },
    { type: 'fill', q: 'A fridge is a machine ___ keeps food cold. (que)', answers: ['that', 'which'], explain: 'that/which.' },
    { type: 'fill', q: 'Ceviche is a ___ of dish. (tipo)', answers: ['kind', 'type'], explain: 'a kind of.' },
    { type: 'fill', q: "It's made with ___ fish. (crudo)", answers: ['raw'], explain: 'raw.' },
    { type: 'match', pairs: [['tool', 'herramienta'], ['device', 'aparato'], ['corn', 'maíz'], ['borrow', 'pedir prestado']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "A dentist is who takes care of teeth."', answers: ['A dentist is a person who takes care of teeth.', 'A dentist is a person who takes care of teeth', 'A dentist is someone who takes care of teeth.', 'A dentist is a doctor who takes care of teeth.'], explain: 'Falta la categoría.' },
    { type: 'translate', dir: 'es-en', q: 'Un martillo es una herramienta que usas para clavar clavos.', answers: ['A hammer is a tool that you use to hit nails', 'A hammer is a tool which you use to hit nails', 'A hammer is a tool that you use to put in nails'], explain: 'tool + that.' },
    { type: 'speak', say: "Chicha morada is a sweet drink that is made from purple corn.", es: 'Explica la chicha morada.' },
    { type: 'write', q: 'Define tres palabras: un trabajo, un lugar y una comida o bebida de tu país.', model: 'A pilot is a person who flies planes. A market is a place where you can buy fresh food. Lomo saltado is a kind of dish which is made with beef, onions, tomatoes and fries.', checklist: ['Puse siempre una categoría (a person, a place, a kind of…)', 'Usé who para el trabajo', 'Usé where para el lugar', 'Usé which/that para la comida'] }
  ],
  test: [
    { type: 'mc', q: 'Lunchtime is the time ___ people eat.', options: ['when', 'who', 'whose'], answer: 0, explain: 'Tiempo → when.' },
    { type: 'mc', q: '¿Qué falta en "A hotel is where you sleep when you travel"?', options: ['la categoría: a place', 'el verbo', 'nada'], answer: 0, explain: 'A hotel is a place where…' },
    { type: 'mc', q: '"definition" lleva el acento en…', options: ['NI', 'DE', 'TION'], answer: 0, explain: 'de-fi-NI-tion.' },
    { type: 'mc', q: '"It\'s a device that you use to take photos." Es…', options: ['a camera', 'a fridge', 'a hammer'], answer: 0, explain: 'Cámara.' },
    { type: 'listen', say: 'A library is a place where you can borrow books.', options: ['A library is a place where you can borrow books.', 'A library is a place where you can buy books.', 'A bookstore is a place where you can buy books.'], answer: 0, explain: 'library / borrow.' },
    { type: 'fill', q: 'Add ___ juice. (limón verde)', answers: ['lime'], explain: 'lime.' },
    { type: 'fill', q: 'A dentist takes ___ of teeth. (cuida)', answers: ['care'], explain: 'take care of.' },
    { type: 'fix', q: 'Corrige: "A library is a place which you borrow books."', answers: ['A library is a place where you borrow books.', 'A library is a place where you borrow books', 'A library is a place where you can borrow books.'], explain: 'Lugar → where.' },
    { type: 'translate', dir: 'es-en', q: 'Un piloto es una persona que vuela aviones.', answers: ['A pilot is a person who flies planes', 'A pilot is a person who flies airplanes', 'A pilot is someone who flies planes'], explain: 'person + who.' },
    { type: 'order', words: ['a', 'is', 'that', 'cold', 'machine', 'food', 'keeps', 'A fridge'], answer: 'A fridge is a machine that keeps food cold', explain: 'Fórmula completa.' }
  ],
  summary: {
    rules: ['A ___ is a [categoría] + relativo + detalle.', 'Persona → who; cosa → that/which; lugar → where; tiempo → when; posesión → whose.', 'Para cosas culturales: a kind of / a type of.'],
    avoid: ['Olvidar la categoría (is who…).', 'which en lugar de where para lugares.', 'Confundir lime y lemon, borrow y lend.'],
    remember: 'Si no sabes la palabra, defínela.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Definition (genus and differentia)', url: 'https://en.wikipedia.org/wiki/Definition' },
    { name: 'Wikipedia — Ceviche', url: 'https://en.wikipedia.org/wiki/Ceviche' },
    { name: 'Wikipedia — Chicha morada', url: 'https://en.wikipedia.org/wiki/Chicha_morada' }
  ],
  verification: 'Estructura de definición (categoría + rasgo distintivo) revisada con el artículo sobre definiciones; ceviche (pescado crudo curado en cítricos) y chicha morada (maíz morado) según sus artículos. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
