export default {
  id: 'A0-067',
  objective: 'Nombrar las habitaciones y partes de una casa o departamento, y decir qué hay con There is / There are (primer contacto).',
  learn: ['Habitaciones: kitchen, bedroom, bathroom, living room…', 'house vs apartment (EE. UU.) / flat (Reino Unido).', 'There is a… / There are two… para describir.', 'in the kitchen, upstairs, downstairs.'],
  realLife: 'Para buscar alojamiento, describir tu casa o pedir indicaciones dentro de un edificio ("Where\'s the bathroom?").',
  prereq: ['A0-066 Where Are You From?'],
  sections: [
    { type: 'grammar', title: '1. There is / There are (hay)', html: `
<table class="t"><tr><th>Singular</th><th>Plural</th></tr>
<tr><td><b>There is</b> (There's) a kitchen.</td><td><b>There are</b> two bedrooms.</td></tr>
<tr><td><b>There isn't</b> a garden.</td><td><b>There aren't</b> any stairs.</td></tr>
<tr><td><b>Is there</b> a bathroom?</td><td><b>Are there</b> any windows?</td></tr></table>
<p>"Hay" en inglés cambia según singular o plural. Lo practicarás más en A1; aquí basta con describir tu casa.</p>` },
    { type: 'vocab', title: '2. Vocabulario', items: [
      { en: 'house', es: 'casa', sounds: 'jáus', ipa: 'haʊs', ex: 'a big house', exEs: 'una casa grande', notes: 'home = hogar (at home).' },
      { en: 'apartment', es: 'departamento, piso', sounds: 'a-PÁRT-ment', ipa: 'əˈpɑrtmənt', ex: 'I live in an apartment.', exEs: 'Vivo en un departamento.', notes: 'Reino Unido: flat.' },
      { en: 'kitchen', es: 'cocina (habitación)', sounds: 'KÍ-chen', ipa: 'ˈkɪtʃən', ex: 'The kitchen is small.', exEs: 'La cocina es pequeña.', notes: 'El aparato es stove / cooker.' },
      { en: 'bedroom', es: 'dormitorio', sounds: 'BÉD-rum', ipa: 'ˈbɛdˌrum', ex: 'There are three bedrooms.', exEs: 'Hay tres dormitorios.', notes: '' },
      { en: 'bathroom', es: 'baño', sounds: 'BÆZ-rum', ipa: 'ˈbæθˌrum', ex: 'Where is the bathroom?', exEs: '¿Dónde está el baño?', notes: 'En lugares públicos de EE. UU.: restroom. Reino Unido: toilet.' },
      { en: 'living room', es: 'sala', sounds: 'LÍ-ving rum', ipa: 'ˈlɪvɪŋ ˌrum', ex: 'The TV is in the living room.', exEs: 'La tele está en la sala.', notes: '' },
      { en: 'dining room', es: 'comedor', sounds: 'DÁI-ning rum', ipa: 'ˈdaɪnɪŋ ˌrum', ex: 'We eat in the dining room.', exEs: 'Comemos en el comedor.', notes: '' },
      { en: 'garden / yard', es: 'jardín / patio', sounds: 'GÁR-den / iard', ipa: 'ˈɡɑrdən / jɑrd', ex: 'There is a small yard.', exEs: 'Hay un patio pequeño.', notes: 'EE. UU.: yard = terreno alrededor de la casa; garden = donde se plantan flores.' },
      { en: 'stairs', es: 'escaleras', sounds: 'sterz', ipa: 'stɛrz', ex: 'The stairs are here.', exEs: 'Las escaleras están aquí.', notes: '' },
      { en: 'upstairs', es: 'arriba (piso de arriba)', sounds: 'ap-STÉRZ', ipa: 'ˌʌpˈstɛrz', ex: 'The bedrooms are upstairs.', exEs: 'Los dormitorios están arriba.', notes: 'Sin "in": no "in upstairs".' },
      { en: 'downstairs', es: 'abajo (piso de abajo)', sounds: 'daun-STÉRZ', ipa: 'ˌdaʊnˈstɛrz', ex: 'The kitchen is downstairs.', exEs: 'La cocina está abajo.', notes: '' }
    ] },
    { type: 'pron', title: '3. room débil', html: `<p>En palabras compuestas, <b>room</b> no lleva el acento principal: <b>BED</b>room, <b>BATH</b>room, <b>LIV</b>ing room. Muchos americanos dicen /rʊm/ con vocal corta; ambas formas son correctas.</p>`,
      items: [{ en: 'bedroom', ipa: 'ˈbɛdˌrum' }, { en: 'bathroom', ipa: 'ˈbæθˌrum' }, { en: 'kitchen', ipa: 'ˈkɪtʃən' }] },
    { type: 'secrets', items: [
      { t: 'Where\'s the restroom?', d: 'En EE. UU., en un restaurante o tienda, la forma educada es "Where\'s the restroom?". "Toilet" allí suele referirse al inodoro.' },
      { t: 'house ≠ home', d: 'house = el edificio; home = tu hogar. "I\'m at home" (estoy en casa), "Go home!" (sin to).' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: alquilando', lines: [
      { who: 'Agent', en: 'This apartment is great. There are two bedrooms.', es: 'Este departamento es genial. Hay dos dormitorios.' },
      { who: 'Jordan', en: 'Is there a big kitchen?', es: '¿Hay una cocina grande?' },
      { who: 'Agent', en: "Yes, there is. And there's a small living room.", es: 'Sí. Y hay una sala pequeña.' },
      { who: 'Jordan', en: 'How many bathrooms are there?', es: '¿Cuántos baños hay?' },
      { who: 'Agent', en: 'One, next to the bedrooms.', es: 'Uno, al lado de los dormitorios.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Hay dos baños" →', options: ['There is two bathrooms.', 'There are two bathrooms.', 'Have two bathrooms.'], answer: 1, explain: 'Plural → there are.' },
    { type: 'mc', q: '"dormitorio" →', options: ['bedroom', 'dormitory', 'bathroom'], answer: 0, explain: 'bedroom.' },
    { type: 'mc', q: '"Los dormitorios están arriba" →', options: ['The bedrooms are upstairs.', 'The bedrooms are in upstairs.', 'The bedrooms is upstairs.'], answer: 0, explain: 'upstairs sin in.' },
    { type: 'match', pairs: [['kitchen', 'cocina'], ['living room', 'sala'], ['dining room', 'comedor'], ['stairs', 'escaleras']], explain: 'Casa.' },
    { type: 'listen', say: 'Where is the bathroom?', options: ['Where is the bathroom?', 'Where is the bedroom?', 'Where is the ballroom?'], answer: 0, explain: 'bathroom.' },
    { type: 'fill', q: "There ___ a kitchen and two bedrooms. (hay, primera parte en singular)", answers: ['is', "'s"], explain: 'Con lista, el verbo suele concordar con el primer elemento: There is a kitchen…' },
    { type: 'write', q: 'Describe tu casa en 3 frases con There is / There are.', model: 'I live in an apartment. There are two bedrooms. There is a small kitchen.', checklist: ['¿is con singular, are con plural?', '¿a/an con singular?'] }
  ],
  test: [
    { type: 'mc', q: '"departamento" en EE. UU. →', options: ['flat', 'apartment', 'department'], answer: 1, explain: 'apartment (UK: flat).' },
    { type: 'mc', q: '___ there a garden?', options: ['Is', 'Are', 'Have'], answer: 0, explain: 'Is there…?' },
    { type: 'mc', q: '"No hay escaleras" →', options: ["There aren't any stairs.", "There isn't stairs.", "No have stairs."], answer: 0, explain: "There aren't any…" },
    { type: 'mc', q: '"Estoy en casa" →', options: ["I'm at house.", "I'm at home.", "I'm in home."], answer: 1, explain: 'at home.' },
    { type: 'mc', q: 'En un restaurante de EE. UU. preguntas por el…', options: ['restroom', 'bathroom of the house', 'WC room'], answer: 0, explain: 'restroom.' },
    { type: 'listen', say: 'The kitchen is downstairs', options: ['The kitchen is downstairs', 'The kitchen is upstairs', 'The chicken is downstairs'], answer: 0, explain: 'downstairs.' },
    { type: 'listen', say: 'There are three bedrooms', options: ['There are three bedrooms', 'There are two bedrooms', 'There is a bedroom'], answer: 0, explain: 'three.' },
    { type: 'listen-type', say: 'kitchen', answers: ['kitchen'], explain: 'kitchen.' },
    { type: 'fill', q: '___ there any windows? (¿Hay…?)', answers: ['Are'], explain: 'Are there…?' },
    { type: 'translate', dir: 'es-en', q: 'Hay una sala grande.', answers: ['There is a big living room', 'There is a big living room.', "There's a big living room", "There's a big living room.", 'There is a large living room.'], explain: 'There is a…' }
  ],
  summary: { rules: ['There is + singular; There are + plural.', 'upstairs/downstairs sin preposición.', 'apartment (EE. UU.) = flat (Reino Unido).'], avoid: ['"Have two bedrooms" para "hay".', '"in upstairs".'], remember: 'Hay = there is / there are.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario y estructura estándar. Las preferencias EE. UU./Reino Unido (restroom, yard, flat) son las habituales en diccionarios de aprendices. Transcripciones pendientes de contraste palabra por palabra.'
};
