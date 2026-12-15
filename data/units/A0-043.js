export default {
  id: 'A0-043',
  objective: 'Usar los números ordinales (first, second, third…) para fechas, pisos, puestos y cumpleaños, y escribirlos en forma abreviada (1st, 2nd, 3rd, 4th).',
  learn: ['first, second, third: irregulares.', 'El resto: número + th (fourth, sixth).', 'Cambios de ortografía: fifth, eighth, ninth, twelfth, twentieth.', 'Abreviaturas 1st, 2nd, 3rd, 4th, 21st.', 'Pisos: EE. UU. vs Reino Unido.'],
  realLife: 'Las fechas en inglés usan ordinales ("March 3rd", "my 30th birthday"), y también los pisos de un edificio y los puestos en una competencia.',
  prereq: ['A0-042 Big Numbers'],
  sections: [
    { type: 'grammar', title: '1. Formación', html: `
<table class="t"><tr><th>Cardinal</th><th>Ordinal</th><th>Abrev.</th></tr>
<tr><td>one</td><td><b>first</b></td><td>1st</td></tr>
<tr><td>two</td><td><b>second</b></td><td>2nd</td></tr>
<tr><td>three</td><td><b>third</b></td><td>3rd</td></tr>
<tr><td>four</td><td>fourth</td><td>4th</td></tr>
<tr><td>five</td><td><b>fifth</b> (ve → f)</td><td>5th</td></tr>
<tr><td>six / seven</td><td>sixth / seventh</td><td>6th / 7th</td></tr>
<tr><td>eight</td><td><b>eighth</b> (solo una t)</td><td>8th</td></tr>
<tr><td>nine</td><td><b>ninth</b> (sin e)</td><td>9th</td></tr>
<tr><td>ten / eleven</td><td>tenth / eleventh</td><td>10th / 11th</td></tr>
<tr><td>twelve</td><td><b>twelfth</b> (ve → f)</td><td>12th</td></tr>
<tr><td>twenty</td><td><b>twentieth</b> (y → ie)</td><td>20th</td></tr>
<tr><td>twenty-one</td><td>twenty-<b>first</b></td><td>21st</td></tr>
<tr><td>thirty</td><td>thirtieth</td><td>30th</td></tr></table>
<p>En números compuestos solo cambia el último: <i>twenty-second (22nd), thirty-third (33rd)</i>. Pero 11th, 12th, 13th llevan th.</p>` },
    { type: 'grammar', title: '2. Usos', html: `
<ul><li><b>Fechas:</b> June 5th, the 1st of May.</li>
<li><b>Cumpleaños y aniversarios:</b> my 18th birthday.</li>
<li><b>Pisos:</b> on the second floor. En <b>EE. UU.</b>, el primer piso (first floor) es el que está a nivel de la calle. En el <b>Reino Unido</b> ese es el <i>ground floor</i>, y el first floor está arriba.</li>
<li><b>Orden:</b> the first time (la primera vez), the third street on the left.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'first', es: 'primero/a', sounds: 'ferst', ipa: 'fərst', ex: 'It is my first time in London.', exEs: 'Es mi primera vez en Londres.', notes: '' },
      { en: 'second', es: 'segundo/a', sounds: 'SÉ-kond', ipa: 'ˈsɛkənd', ex: 'the second floor', exEs: 'el segundo piso', notes: 'También: segundo (de tiempo).' },
      { en: 'third', es: 'tercero/a', sounds: 'zerd (z española)', ipa: 'θərd', ex: 'She is third in the race.', exEs: 'Ella va tercera en la carrera.', notes: '/θ/ + /ər/.' },
      { en: 'fifth', es: 'quinto/a', sounds: 'fifz', ipa: 'fɪfθ', ex: 'the fifth day', exEs: 'el quinto día', notes: 'Final /fθ/: difícil; muchos nativos lo simplifican.' },
      { en: 'eighth', es: 'octavo/a', sounds: 'eitz', ipa: 'eɪtθ', ex: 'May eighth', exEs: '8 de mayo', notes: '' },
      { en: 'twelfth', es: 'duodécimo/a', sounds: 'tuelfz', ipa: 'twɛlfθ', ex: 'December twelfth', exEs: '12 de diciembre', notes: '' },
      { en: 'twentieth', es: 'vigésimo/a', sounds: 'TUÉN-ti-ez', ipa: 'ˈtwɛntiəθ', ex: 'the twentieth century', exEs: 'el siglo XX', notes: 'Los siglos se dicen con ordinales.' },
      { en: 'floor', es: 'piso (de edificio)', sounds: 'flor', ipa: 'flɔr', ex: 'I live on the third floor.', exEs: 'Vivo en el tercer piso.', notes: 'on the … floor.' },
      { en: 'birthday', es: 'cumpleaños', sounds: 'BERZ-dei', ipa: 'ˈbərθˌdeɪ', ex: 'Happy 30th birthday!', exEs: '¡Feliz cumpleaños número 30!', notes: '' }
    ] },
    { type: 'pron', title: '4. El sonido final /θ/', html: `<p>Casi todos los ordinales terminan en <b>/θ/</b> (lengua entre los dientes). Practica: <i>fourth, fifth, sixth, tenth</i>. No digas "fort" ni "fift": se oiría como otra palabra.</p>`,
      items: [{ en: 'fourth', ipa: 'fɔrθ' }, { en: 'fifth', ipa: 'fɪfθ' }, { en: 'sixth', ipa: 'sɪksθ' }, { en: 'tenth', ipa: 'tɛnθ' }] },
    { type: 'secrets', items: [
      { t: 'Siglos con ordinales', d: 'Siglo XXI = the twenty-first century (21st century). No se usan números romanos en inglés para los siglos.' },
      { t: 'Reyes y papas', d: 'Elizabeth II se lee "Elizabeth the Second"; Henry VIII, "Henry the Eighth".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un edificio de EE. UU.', lines: [
      { who: 'Jordan', en: 'Excuse me, where is the English class?', es: 'Disculpe, ¿dónde está la clase de inglés?' },
      { who: 'Guard', en: "It's on the fourth floor, the second door on the right.", es: 'Está en el cuarto piso, la segunda puerta a la derecha.' },
      { who: 'Jordan', en: 'Fourth floor, second door. Thanks!', es: 'Cuarto piso, segunda puerta. ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '3rd =', options: ['three', 'third', 'threeth'], answer: 1, explain: 'third.' },
    { type: 'mc', q: 'Ordinal de five:', options: ['fiveth', 'fifth', 'fift'], answer: 1, explain: 'fifth.' },
    { type: 'mc', q: 'Abreviatura de twenty-second:', options: ['22th', '22nd', '22st'], answer: 1, explain: '22nd.' },
    { type: 'match', pairs: [['1st', 'first'], ['2nd', 'second'], ['8th', 'eighth'], ['9th', 'ninth']], explain: 'Ordinales.' },
    { type: 'listen', say: 'the fourth floor', options: ['the fourth floor', 'the four floor', 'the forty floor'], answer: 0, explain: 'fourth /fɔrθ/.' },
    { type: 'fill', q: '12th = ___', answers: ['twelfth'], explain: 'twelfth.' },
    { type: 'speak', say: 'first, second, third, fourth, fifth', es: 'primero, segundo, tercero, cuarto, quinto' }
  ],
  test: [
    { type: 'mc', q: 'Ordinal de nine:', options: ['nineth', 'ninth', 'nineht'], answer: 1, explain: 'ninth sin e.' },
    { type: 'mc', q: '21st se lee…', options: ['twenty-one', 'twenty-first', 'twentieth-first'], answer: 1, explain: 'twenty-first.' },
    { type: 'mc', q: '11th es…', options: ['eleventh', 'elevenst', 'eleventy'], answer: 0, explain: 'eleventh (11th, no 11st).' },
    { type: 'mc', q: 'Siglo XXI →', options: ['the twenty-one century', 'the twenty-first century', 'the XXI century'], answer: 1, explain: '21st century.' },
    { type: 'mc', q: 'En EE. UU., "first floor" es…', options: ['el piso a nivel de la calle', 'el piso de arriba de la calle'], answer: 0, explain: 'En EE. UU. first floor = planta baja.' },
    { type: 'listen', say: 'third', options: ['third', 'three', 'thirty'], answer: 0, explain: 'third.' },
    { type: 'listen', say: 'my thirtieth birthday', options: ['my thirtieth birthday', 'my thirteenth birthday', 'my thirty birthday'], answer: 0, explain: 'thirtieth = 30th.' },
    { type: 'fill', q: '3rd = ___', answers: ['third'], explain: 'third.' },
    { type: 'fill', q: 'Abreviatura de "second": 2___', answers: ['nd'], explain: '2nd.' },
    { type: 'translate', dir: 'es-en', q: 'Es mi primera vez.', answers: ["It's my first time", "It's my first time.", 'It is my first time', 'It is my first time.'], explain: 'my first time.' }
  ],
  summary: {
    rules: ['first, second, third; el resto + th.', 'fifth, eighth, ninth, twelfth, twentieth.', '1st, 2nd, 3rd, 4th… 21st, 22nd, 23rd.', 'Fechas, pisos, siglos y cumpleaños.'],
    avoid: ['"nineth", "fiveth".', '"11st", "12nd".'],
    remember: 'Mira el último dígito: 1 → st, 2 → nd, 3 → rd (salvo 11, 12, 13), el resto → th.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Ordinales y convenciones de pisos EE. UU./Reino Unido estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
