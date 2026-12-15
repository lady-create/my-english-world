export default {
  id: 'A0-087',
  objective: 'Conocer 20 verbos de acción básicos y usarlos en imperativo (Open the door) y con I / you / we / they en presente (I work, We eat).',
  learn: ['20 verbos de alta frecuencia.', 'Imperativo: verbo solo (Sit down, Don\'t run).', 'Presente con I/you/we/they: igual que el infinitivo (I eat).', 'Aviso: con he/she/it se añade -s (A1).', 'Verbo + objeto: eat breakfast, drink water.'],
  realLife: 'Con estos verbos puedes hablar de tu día, dar instrucciones y entender carteles: "Push", "Pull", "Don\'t touch".',
  prereq: ['A0-086 Transportation'],
  sections: [
    { type: 'grammar', title: '1. Imperativo', html: `
<ul><li>Afirmativo: el verbo solo. <i><b>Open</b> the window. <b>Listen</b>. <b>Sit</b> down, please.</i></li>
<li>Negativo: <b>Don't</b> + verbo. <i><b>Don't</b> run! <b>Don't</b> touch.</i></li>
<li>Con please suena más amable.</li></ul>` },
    { type: 'grammar', title: '2. Presente con I, you, we, they', html: `
<p>Con estos sujetos el verbo <b>no cambia</b>: <i>I work. You work. We work. They work.</i></p>
<p>Con <b>he / she / it</b> se añade -s (<i>She works</i>): lo estudiarás a fondo en A1 (Present Simple). Por ahora practica con I, you, we, they.</p>` },
    { type: 'vocab', title: '3. Verbos', items: [
      { en: 'eat', es: 'comer', sounds: 'iit', ipa: 'it', ex: 'We eat lunch at 1.', exEs: 'Almorzamos a la 1.', notes: '' },
      { en: 'drink', es: 'beber, tomar', sounds: 'drink', ipa: 'drɪŋk', ex: 'I drink water.', exEs: 'Tomo agua.', notes: '' },
      { en: 'sleep', es: 'dormir', sounds: 'sliip', ipa: 'slip', ex: 'I sleep eight hours.', exEs: 'Duermo ocho horas.', notes: '' },
      { en: 'work', es: 'trabajar', sounds: 'uerk', ipa: 'wərk', ex: 'They work in an office.', exEs: 'Trabajan en una oficina.', notes: '' },
      { en: 'go', es: 'ir', sounds: 'góu', ipa: 'ɡoʊ', ex: 'We go to school.', exEs: 'Vamos al colegio.', notes: '' },
      { en: 'come', es: 'venir', sounds: 'kam', ipa: 'kʌm', ex: 'Come here, please.', exEs: 'Ven aquí, por favor.', notes: '' },
      { en: 'read', es: 'leer', sounds: 'riid', ipa: 'rid', ex: 'I read books.', exEs: 'Leo libros.', notes: '' },
      { en: 'write', es: 'escribir', sounds: 'ráit', ipa: 'raɪt', ex: 'Write your name.', exEs: 'Escribe tu nombre.', notes: 'w muda.' },
      { en: 'listen', es: 'escuchar', sounds: 'LÍ-sen', ipa: 'ˈlɪsən', ex: 'Listen to me.', exEs: 'Escúchame.', notes: 't muda; listen to + algo.' },
      { en: 'speak', es: 'hablar', sounds: 'spiik', ipa: 'spik', ex: 'We speak Spanish.', exEs: 'Hablamos español.', notes: '' },
      { en: 'open', es: 'abrir', sounds: 'ÓU-pen', ipa: 'ˈoʊpən', ex: 'Open the door.', exEs: 'Abre la puerta.', notes: '' },
      { en: 'close', es: 'cerrar', sounds: 'klóuz', ipa: 'kloʊz', ex: 'Close the window.', exEs: 'Cierra la ventana.', notes: 'Verbo /z/; adjetivo close (cerca) /s/.' },
      { en: 'sit', es: 'sentarse', sounds: 'sit (i corta)', ipa: 'sɪt', ex: 'Sit down, please.', exEs: 'Siéntate, por favor.', notes: '' },
      { en: 'stand', es: 'estar de pie / pararse', sounds: 'stænd', ipa: 'stænd', ex: 'Stand up!', exEs: '¡Párate!', notes: '' },
      { en: 'run', es: 'correr', sounds: 'ran', ipa: 'rʌn', ex: "Don't run!", exEs: '¡No corras!', notes: '' },
      { en: 'buy', es: 'comprar', sounds: 'bái', ipa: 'baɪ', ex: 'We buy food on Saturdays.', exEs: 'Compramos comida los sábados.', notes: 'Suena igual que bye.' },
      { en: 'help', es: 'ayudar', sounds: 'jelp', ipa: 'hɛlp', ex: 'Help me, please.', exEs: 'Ayúdame, por favor.', notes: '' },
      { en: 'push / pull', es: 'empujar / jalar', sounds: 'push / pul', ipa: 'pʊʃ / pʊl', ex: 'PUSH (en una puerta)', exEs: 'EMPUJE', notes: 'Carteles en puertas.' }
    ] },
    { type: 'pron', title: '4. Pares de vocales', html: `<p><b>eat</b> /it/ vs <b>it</b> /ɪt/; <b>sleep</b> /slip/ vs <b>slip</b>; <b>sit</b> /sɪt/ vs <b>seat</b> /sit/. La vocal larga cambia el significado.</p>`,
      items: [{ en: 'eat', ipa: 'it' }, { en: 'sit', ipa: 'sɪt' }, { en: 'listen', ipa: 'ˈlɪsən' }, { en: 'write', ipa: 'raɪt' }] },
    { type: 'secrets', items: [
      { t: 'Let\'s', d: 'Let\'s + verbo = vamos a…: Let\'s go! Let\'s eat! (¡Vamos! ¡A comer!)' },
      { t: 'Carteles', d: 'PUSH / PULL (empuje / jale), EXIT (salida), NO ENTRY (prohibido el paso), KEEP OUT (no pasar).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: primera clase', lines: [
      { who: 'Teacher', en: 'Good morning! Please sit down and open your books.', es: '¡Buenos días! Siéntense y abran sus libros, por favor.' },
      { who: 'Teacher', en: "Listen and repeat. Don't write now.", es: 'Escuchen y repitan. No escriban ahora.' },
      { who: 'Jordan', en: 'Can we speak Spanish?', es: '¿Podemos hablar en español?' },
      { who: 'Teacher', en: "No, let's speak English!", es: '¡No, hablemos en inglés!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¡No corras!" →', options: ["Don't run!", 'No run!', 'Not run!'], answer: 0, explain: "Don't + verbo." },
    { type: 'mc', q: '"Tomamos café" →', options: ['We drinks coffee.', 'We drink coffee.', 'We are drink coffee.'], answer: 1, explain: 'we + verbo sin cambio.' },
    { type: 'mc', q: 'Cartel "PULL" en una puerta significa…', options: ['empuje', 'jale'], answer: 1, explain: 'pull = jalar.' },
    { type: 'match', pairs: [['sleep', 'dormir'], ['buy', 'comprar'], ['write', 'escribir'], ['listen', 'escuchar']], explain: 'Verbos.' },
    { type: 'listen', say: 'Sit down, please', options: ['Sit down, please', 'Seat down, please', 'Sit town, please'], answer: 0, explain: 'sit.' },
    { type: 'fill', q: "___ go! (¡Vamos!)", answers: ["Let's", 'Let’s', 'Lets'], explain: "Let's go!" },
    { type: 'speak', say: 'Open the door, please. Close the window.', es: 'Abre la puerta, por favor. Cierra la ventana.' }
  ],
  test: [
    { type: 'mc', q: '"Ven aquí" →', options: ['Come here.', 'Go here.', 'You come here.'], answer: 0, explain: 'Imperativo.' },
    { type: 'mc', q: '"Trabajan en un banco" →', options: ['They work in a bank.', 'They works in a bank.', 'They are work in a bank.'], answer: 0, explain: 'they + work.' },
    { type: 'mc', q: '"Escúchame" →', options: ['Listen me.', 'Listen to me.'], answer: 1, explain: 'listen to.' },
    { type: 'mc', q: '¿Qué letra no suena en "write"?', options: ['w', 'r', 't'], answer: 0, explain: 'w muda.' },
    { type: 'mc', q: '"I eat" vs "she eats": con he/she/it el verbo…', options: ['no cambia', 'lleva -s'], answer: 1, explain: 'Lleva -s (A1).' },
    { type: 'listen', say: "Don't touch", options: ["Don't touch", "Don't teach", 'Do touch'], answer: 0, explain: "Don't touch." },
    { type: 'listen', say: 'We eat lunch at one', options: ['We eat lunch at one', 'We it lunch at one', 'We eat lunch at nine'], answer: 0, explain: 'eat /it/.' },
    { type: 'order', words: ['your', 'Write', 'please', 'name'], answer: 'Write your name please', explain: 'Imperativo + objeto.' },
    { type: 'translate', dir: 'es-en', q: 'Abre la ventana, por favor.', answers: ['Open the window, please', 'Open the window, please.', 'Please open the window', 'Please open the window.', 'Open the window please'], explain: 'Open the window.' },
    { type: 'translate', dir: 'es-en', q: 'Hablamos español.', answers: ['We speak Spanish', 'We speak Spanish.'], explain: 'We speak Spanish.' }
  ],
  summary: { rules: ['Imperativo: verbo solo; negativo: Don\'t + verbo.', 'I/you/we/they + verbo sin cambios.', "Let's + verbo."], avoid: ['"No run!".', '"Listen me".'], remember: 'Con he/she/it, verbo + s (lo verás en A1).' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario y estructuras estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
