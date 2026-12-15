export default {
  id: 'A0-038',
  objective: 'Nombrar los objetos cotidianos de tu bolso, tu casa y tu escritorio, con artículo y plural correctos.',
  learn: ['20 objetos de uso diario.', 'Preguntar "What is this?" y "What are these?".', 'Usar a/an, the y plurales con objetos reales.', 'Diferencias EE. UU. / Reino Unido: cell phone/mobile, wallet/purse.'],
  realLife: 'Con este vocabulario puedes pedir prestado algo, describir lo que perdiste o preguntar en una tienda. Son palabras de altísima frecuencia.',
  prereq: ['A0-037 This, That, These, Those'],
  sections: [
    { type: 'grammar', title: '1. Preguntar por objetos', html: `
<table class="t"><tr><th>Pregunta</th><th>Respuesta</th></tr>
<tr><td>What is this? / What's this?</td><td>It's <b>a</b> pen. / It's <b>an</b> umbrella.</td></tr>
<tr><td>What is that?</td><td>It's my wallet.</td></tr>
<tr><td>What are these?</td><td>They're keys.</td></tr>
<tr><td>What are those?</td><td>They're glasses.</td></tr></table>
<p>Observa: la pregunta usa this/these, pero la respuesta usa <b>it / they</b>.</p>` },
    { type: 'vocab', title: '2. En el bolso', items: [
      { en: 'wallet', es: 'billetera', sounds: 'UÁ-let', ipa: 'ˈwɑlət', ex: 'My wallet is in my bag.', exEs: 'Mi billetera está en mi bolso.', notes: 'EE. UU.: purse = cartera/bolso de mujer; Reino Unido: purse = monedero.' },
      { en: 'cell phone', es: 'celular', sounds: 'SEL foun', ipa: 'ˈsɛl foʊn', ex: 'Is this your cell phone?', exEs: '¿Este es tu celular?', notes: 'Reino Unido: mobile (phone). En ambos: phone.' },
      { en: 'pen', es: 'lapicero, bolígrafo', sounds: 'pen', ipa: 'pɛn', ex: 'Can I borrow a pen?', exEs: '¿Me prestas un lapicero?', notes: '' },
      { en: 'pencil', es: 'lápiz', sounds: 'PÉN-sol', ipa: 'ˈpɛnsəl', ex: 'a pencil and an eraser', exEs: 'un lápiz y un borrador', notes: '' },
      { en: 'notebook', es: 'cuaderno', sounds: 'NÓUT-buk', ipa: 'ˈnoʊtbʊk', ex: 'This is my English notebook.', exEs: 'Este es mi cuaderno de inglés.', notes: 'notebook también puede ser una laptop pequeña.' },
      { en: 'umbrella', es: 'paraguas', sounds: 'am-BRÉ-la', ipa: 'ʌmˈbrɛlə', ex: 'Take an umbrella.', exEs: 'Lleva un paraguas.', notes: '' },
      { en: 'glasses', es: 'lentes', sounds: 'GLÆ-sis', ipa: 'ˈɡlæsɪz', ex: 'Where are my glasses?', exEs: '¿Dónde están mis lentes?', notes: 'Siempre plural.' },
      { en: 'keys', es: 'llaves', sounds: 'kiiz', ipa: 'kiz', ex: 'These are my keys.', exEs: 'Estas son mis llaves.', notes: '' },
      { en: 'ID card', es: 'documento de identidad (DNI)', sounds: 'ái-DÍ kard', ipa: 'ˌaɪˈdi kɑrd', ex: 'Here is my ID card.', exEs: 'Aquí está mi DNI.', notes: 'ID se lee letra por letra.' },
      { en: 'charger', es: 'cargador', sounds: 'CHÁR-yer', ipa: 'ˈtʃɑrdʒər', ex: 'Is that your charger?', exEs: '¿Ese es tu cargador?', notes: '' }
    ] },
    { type: 'vocab', title: '3. En casa y en el escritorio', items: [
      { en: 'chair', es: 'silla', sounds: 'cher', ipa: 'tʃɛr', ex: 'The chair is new.', exEs: 'La silla es nueva.', notes: '' },
      { en: 'bed', es: 'cama', sounds: 'bed', ipa: 'bɛd', ex: 'The cat is on the bed.', exEs: 'El gato está en la cama.', notes: '' },
      { en: 'window', es: 'ventana', sounds: 'UÍN-dou', ipa: 'ˈwɪndoʊ', ex: 'Open the window, please.', exEs: 'Abre la ventana, por favor.', notes: '' },
      { en: 'laptop', es: 'laptop, portátil', sounds: 'LÆP-tap', ipa: 'ˈlæptɑp', ex: 'My laptop is old.', exEs: 'Mi laptop es vieja.', notes: '' },
      { en: 'cup', es: 'taza', sounds: 'kap', ipa: 'kʌp', ex: 'a cup of tea', exEs: 'una taza de té', notes: '' },
      { en: 'bottle', es: 'botella', sounds: 'BÁ-dol', ipa: 'ˈbɑtəl', ex: 'a bottle of water', exEs: 'una botella de agua', notes: 't suave americana. Británico: /ˈbɒtl/.' },
      { en: 'clock', es: 'reloj (de pared)', sounds: 'klak', ipa: 'klɑk', ex: 'The clock is on the wall.', exEs: 'El reloj está en la pared.', notes: 'watch = reloj de pulsera.' },
      { en: 'lamp', es: 'lámpara', sounds: 'læmp', ipa: 'læmp', ex: 'Turn on the lamp.', exEs: 'Prende la lámpara.', notes: '' }
    ] },
    { type: 'pron', title: '4. Palabras con sonidos difíciles', html: `<p>Repite: <b>chair</b> y <b>charger</b> empiezan con /tʃ/ ("ch"). <b>glasses</b> y <b>laptop</b> tienen /æ/. <b>bottle</b> tiene la t suave americana.</p>`,
      items: [{ en: 'chair', ipa: 'tʃɛr' }, { en: 'charger', ipa: 'ˈtʃɑrdʒər' }, { en: 'laptop', ipa: 'ˈlæptɑp' }, { en: 'bottle', ipa: 'ˈbɑtəl' }] },
    { type: 'secrets', items: [
      { t: 'clock vs watch', d: 'El español usa "reloj" para los dos. En inglés: clock (pared, mesa, despertador) y watch (pulsera).' },
      { t: 'Can I borrow…?', d: '¿Me prestas…? = Can I borrow your pen? Lend es "prestar" desde el punto de vista de quien da: Can you lend me a pen?' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: ¿qué hay en tu bolso?', lines: [
      { who: 'Mia', en: "What's this?", es: '¿Qué es esto?' },
      { who: 'Jordan', en: "It's my charger. And these are my keys.", es: 'Es mi cargador. Y estas son mis llaves.' },
      { who: 'Mia', en: 'And that?', es: '¿Y eso?' },
      { who: 'Jordan', en: "That's my wallet. Oh, where are my glasses?", es: 'Es mi billetera. Ay, ¿dónde están mis lentes?' },
      { who: 'Mia', en: 'They are on your head!', es: '¡Están en tu cabeza!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Billetera" →', options: ['wallet', 'window', 'watch'], answer: 0, explain: 'wallet.' },
    { type: 'mc', q: '"What are these?" — ', options: ["It's keys.", "They're keys.", "This is keys."], answer: 1, explain: 'Plural → They are.' },
    { type: 'mc', q: '"Reloj de pared" →', options: ['watch', 'clock', 'lamp'], answer: 1, explain: 'clock.' },
    { type: 'match', pairs: [['chair', 'silla'], ['notebook', 'cuaderno'], ['charger', 'cargador'], ['bottle', 'botella']], explain: 'Objetos.' },
    { type: 'listen', say: 'umbrella', options: ['umbrella', 'umbrellas', 'a bell'], answer: 0, explain: 'umbrella.' },
    { type: 'fill', q: "What's this? — It's ___ umbrella.", answers: ['an'], explain: 'an umbrella.' },
    { type: 'write', q: 'Escribe 4 objetos que hay en tu bolso o mochila, con a/an.', model: 'In my bag: a wallet, a cell phone, an umbrella and a notebook.', checklist: ['¿a/an correcto en cada objeto?', '¿Plural en glasses/keys si los incluyes?'] }
  ],
  test: [
    { type: 'mc', q: '"Lápiz" →', options: ['pen', 'pencil', 'pence'], answer: 1, explain: 'pencil.' },
    { type: 'mc', q: '"Celular" (EE. UU.) →', options: ['cell phone', 'mobile only', 'cellular'], answer: 0, explain: 'cell phone (UK: mobile).' },
    { type: 'mc', q: '"What is that?" — ', options: ["It's my laptop.", "They're my laptop.", "That are my laptop."], answer: 0, explain: 'Singular → It is.' },
    { type: 'mc', q: '"Lentes" →', options: ['glass', 'glasses', 'a glasses'], answer: 1, explain: 'glasses (plural).' },
    { type: 'mc', q: '"¿Me prestas tu lapicero?" →', options: ['Can I borrow your pen?', 'Can I lend your pen?', 'Can you borrow me your pen?'], answer: 0, explain: 'borrow = tomar prestado.' },
    { type: 'listen', say: 'wallet', options: ['wallet', 'wall', 'water'], answer: 0, explain: 'wallet.' },
    { type: 'listen', say: 'a cup of tea', options: ['a cup of tea', 'a cap of tea', 'a cup of tie'], answer: 0, explain: 'cup /kʌp/.' },
    { type: 'listen-type', say: 'chair', answers: ['chair'], explain: 'chair /tʃɛr/.' },
    { type: 'fill', q: 'The ___ is on the wall. (reloj de pared)', answers: ['clock'], explain: 'clock.' },
    { type: 'translate', dir: 'es-en', q: 'Abre la ventana, por favor.', answers: ['Open the window, please', 'Open the window, please.', 'Please open the window', 'Please open the window.', 'Open the window please'], explain: 'Open the window, please.' }
  ],
  summary: {
    rules: ['What is this? → It is a/an…', 'What are these? → They are…', 'glasses, keys: plural.'],
    avoid: ['Confundir clock y watch.', '"Can I lend your pen?"'],
    remember: 'Pregunta con this/these, responde con it/they.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Vocabulario de uso frecuente. Las diferencias EE. UU./Reino Unido (cell phone/mobile, purse) son las habituales en diccionarios de aprendices; transcripciones pendientes de contraste palabra por palabra.'
};
