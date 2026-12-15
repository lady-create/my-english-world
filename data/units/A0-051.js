export default {
  id: 'A0-051',
  objective: 'Nombrar los colores básicos, preguntar "What color is it?" y usar light / dark para matizar.',
  learn: ['11 colores básicos.', 'What color is…? / What color are…?', 'light (claro) y dark (oscuro).', 'color (EE. UU.) vs colour (Reino Unido).', 'El color va antes del sustantivo: a red car.'],
  realLife: 'Para describir ropa, objetos perdidos, un auto o tu casa, los colores son imprescindibles.',
  prereq: ['A0-049 Phone Numbers and Prices'],
  sections: [
    { type: 'grammar', title: '1. Preguntar por el color', html: `
<ul><li><b>What color is</b> your car? — It's <b>blue</b>.</li>
<li><b>What color are</b> your eyes? — They're <b>brown</b>.</li>
<li>Escritura: <b>color</b> (EE. UU.) / <b>colour</b> (Reino Unido). Misma pronunciación.</li></ul>
<p>El color es un adjetivo: va <b>antes</b> del sustantivo y no cambia en plural: <i>a red car, two red cars</i> (no "a car red", no "reds cars").</p>` },
    { type: 'grammar', title: '2. Matices', html: `
<ul><li><b>light</b> + color = claro: light blue (celeste).</li>
<li><b>dark</b> + color = oscuro: dark green (verde oscuro).</li>
<li>Mezclas: blue-green, reddish (rojizo).</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'red', es: 'rojo', sounds: 'red (r inglesa)', ipa: 'rɛd', ex: 'a red dress', exEs: 'un vestido rojo', notes: '' },
      { en: 'blue', es: 'azul', sounds: 'bluu', ipa: 'blu', ex: 'The sky is blue.', exEs: 'El cielo es azul.', notes: '' },
      { en: 'green', es: 'verde', sounds: 'griin', ipa: 'ɡrin', ex: 'green eyes', exEs: 'ojos verdes', notes: '' },
      { en: 'yellow', es: 'amarillo', sounds: 'IÉ-lou', ipa: 'ˈjɛloʊ', ex: 'a yellow taxi', exEs: 'un taxi amarillo', notes: 'Empieza con /j/, no con "ll" fuerte.' },
      { en: 'black', es: 'negro', sounds: 'blæk', ipa: 'blæk', ex: 'black coffee', exEs: 'café negro (sin leche)', notes: '' },
      { en: 'white', es: 'blanco', sounds: 'uáit', ipa: 'waɪt', ex: 'a white shirt', exEs: 'una camisa blanca', notes: 'La h no suena.' },
      { en: 'brown', es: 'marrón, café', sounds: 'bráun', ipa: 'braʊn', ex: 'brown eyes', exEs: 'ojos marrones', notes: 'Para el pelo castaño también se usa brown.' },
      { en: 'pink', es: 'rosado, rosa', sounds: 'pink', ipa: 'pɪŋk', ex: 'pink flowers', exEs: 'flores rosadas', notes: '' },
      { en: 'purple', es: 'morado, violeta', sounds: 'PÉR-pol', ipa: 'ˈpərpəl', ex: 'a purple bag', exEs: 'un bolso morado', notes: '' },
      { en: 'orange', es: 'anaranjado, naranja', sounds: 'ÓR-inch', ipa: 'ˈɔrɪndʒ', ex: 'an orange T-shirt', exEs: 'un polo anaranjado', notes: '' },
      { en: 'gray', es: 'gris', sounds: 'gréi', ipa: 'ɡreɪ', ex: 'a gray sky', exEs: 'un cielo gris', notes: 'Reino Unido: grey.' }
    ] },
    { type: 'pron', title: '4. Sonidos clave', html: `<p><b>white</b> /waɪt/ empieza con /w/ (como "u"); <b>yellow</b> con /j/; <b>purple</b> tiene /ər/. Practica estas tres.</p>`,
      items: [{ en: 'white', ipa: 'waɪt' }, { en: 'yellow', ipa: 'ˈjɛloʊ' }, { en: 'purple', ipa: 'ˈpərpəl' }, { en: 'brown', ipa: 'braʊn' }] },
    { type: 'secrets', items: [
      { t: 'Expresiones con colores', d: 'I\'m feeling blue = estoy triste. Green with envy = muerto de envidia. Out of the blue = de repente, sin aviso.' },
      { t: 'black coffee', d: 'black coffee es café sin leche; white coffee (británico) es café con leche.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: objeto perdido', lines: [
      { who: 'Jordan', en: 'Excuse me, my bag is lost.', es: 'Disculpe, perdí mi bolso.' },
      { who: 'Clerk', en: 'What color is it?', es: '¿De qué color es?' },
      { who: 'Jordan', en: "It's dark blue with a white flower.", es: 'Es azul oscuro con una flor blanca.' },
      { who: 'Clerk', en: 'Is this your bag?', es: '¿Es este su bolso?' },
      { who: 'Jordan', en: 'Yes, it is! Thank you!', es: '¡Sí! ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"amarillo" →', options: ['yellow', 'jelly', 'gold'], answer: 0, explain: 'yellow.' },
    { type: 'mc', q: '"un auto rojo" →', options: ['a car red', 'a red car', 'a reds car'], answer: 1, explain: 'Color antes del sustantivo.' },
    { type: 'mc', q: '"celeste" →', options: ['dark blue', 'light blue', 'blue light'], answer: 1, explain: 'light blue.' },
    { type: 'match', pairs: [['green', 'verde'], ['purple', 'morado'], ['gray', 'gris'], ['brown', 'marrón']], explain: 'Colores.' },
    { type: 'listen', say: 'white', options: ['white', 'wide', 'wait'], answer: 0, explain: 'white /waɪt/.' },
    { type: 'fill', q: 'What ___ is your car? (color)', answers: ['color', 'colour'], explain: 'What color…?' },
    { type: 'speak', say: 'My bag is dark blue. My shoes are white.', es: 'Mi bolso es azul oscuro. Mis zapatos son blancos.' }
  ],
  test: [
    { type: 'mc', q: '"negro" →', options: ['black', 'block', 'blank'], answer: 0, explain: 'black.' },
    { type: 'mc', q: '"rosado" →', options: ['rose', 'pink', 'red'], answer: 1, explain: 'pink.' },
    { type: 'mc', q: '"dos camisas blancas" →', options: ['two whites shirts', 'two white shirts', 'two shirts whites'], answer: 1, explain: 'El adjetivo no cambia.' },
    { type: 'mc', q: 'What color ___ your eyes?', options: ['is', 'are'], answer: 1, explain: 'eyes → are.' },
    { type: 'mc', q: '"I\'m feeling blue" significa…', options: ['tengo frío', 'estoy triste', 'estoy feliz'], answer: 1, explain: 'blue = triste (expresión).' },
    { type: 'listen', say: 'purple', options: ['purple', 'people', 'pupil'], answer: 0, explain: 'purple.' },
    { type: 'listen', say: 'a green car', options: ['a green car', 'a gray car', 'a grain car'], answer: 0, explain: 'green.' },
    { type: 'listen-type', say: 'yellow', answers: ['yellow'], explain: 'yellow.' },
    { type: 'fill', q: 'The sky is ___. (azul)', answers: ['blue'], explain: 'blue.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo ojos marrones.', answers: ['I have brown eyes', 'I have brown eyes.', 'My eyes are brown', 'My eyes are brown.', "I've got brown eyes."], explain: 'brown eyes.' }
  ],
  summary: {
    rules: ['What color is/are…?', 'Color antes del sustantivo y sin plural.', 'light = claro; dark = oscuro.'],
    avoid: ['"a car red".', '"reds cars".'],
    remember: 'color (EE. UU.) = colour (Reino Unido).'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar; expresiones idiomáticas de uso común. Transcripciones pendientes de contraste palabra por palabra.'
};
