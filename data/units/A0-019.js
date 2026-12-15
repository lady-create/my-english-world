export default {
  id: 'A0-019',
  objective: 'Decir, entender y escribir los números del 0 al 20, y distinguir las parejas que se confunden (13/30, 14/40…).',
  learn: ['Los números de 0 a 20.', 'Cómo se dice el 0 (zero, oh).', 'La diferencia de acento entre thirteen y thirty.', 'Preguntas útiles con números.'],
  realLife: 'Necesitas números para precios, teléfonos, horarios, habitaciones de hotel, puertas de embarque y edades.',
  prereq: ['A0-018 The TH Sounds'],
  sections: [
    { type: 'text', title: '1. Del 0 al 12', html: `
<table class="t"><tr><th>#</th><th>English</th><th>IPA</th><th>#</th><th>English</th><th>IPA</th></tr>
<tr><td>0</td><td>zero</td><td>/ˈzɪroʊ/</td><td>7</td><td>seven</td><td>/ˈsɛvən/</td></tr>
<tr><td>1</td><td>one</td><td>/wʌn/</td><td>8</td><td>eight</td><td>/eɪt/</td></tr>
<tr><td>2</td><td>two</td><td>/tu/</td><td>9</td><td>nine</td><td>/naɪn/</td></tr>
<tr><td>3</td><td>three</td><td>/θri/</td><td>10</td><td>ten</td><td>/tɛn/</td></tr>
<tr><td>4</td><td>four</td><td>/fɔr/</td><td>11</td><td>eleven</td><td>/ɪˈlɛvən/</td></tr>
<tr><td>5</td><td>five</td><td>/faɪv/</td><td>12</td><td>twelve</td><td>/twɛlv/</td></tr>
<tr><td>6</td><td>six</td><td>/sɪks/</td><td></td><td></td><td></td></tr></table>
<p><b>one</b> se escribe con o pero suena /wʌn/ ("uan"). <b>eight</b> suena igual que <i>ate</i>.</p>` },
    { type: 'text', title: '2. Del 13 al 20: la terminación -teen', html: `
<table class="t"><tr><th>#</th><th>English</th><th>IPA</th></tr>
<tr><td>13</td><td>thirteen</td><td>/ˌθərˈtin/</td></tr><tr><td>14</td><td>fourteen</td><td>/ˌfɔrˈtin/</td></tr>
<tr><td>15</td><td>fifteen</td><td>/ˌfɪfˈtin/</td></tr><tr><td>16</td><td>sixteen</td><td>/ˌsɪksˈtin/</td></tr>
<tr><td>17</td><td>seventeen</td><td>/ˌsɛvənˈtin/</td></tr><tr><td>18</td><td>eighteen</td><td>/ˌeɪˈtin/</td></tr>
<tr><td>19</td><td>nineteen</td><td>/ˌnaɪnˈtin/</td></tr><tr><td>20</td><td>twenty</td><td>/ˈtwɛnti/</td></tr></table>
<p>Fíjate: <b>thirteen</b> (no "threeteen") y <b>fifteen</b> (no "fiveteen"). <b>eighteen</b> tiene una sola t.</p>` },
    { type: 'grammar', title: '3. 13 o 30: el acento lo decide', html: `
<p>Las parejas 13/30, 14/40, 15/50… se confunden mucho. La diferencia está en el <b>acento</b> y en la vocal final:</p>
<table class="t"><tr><th>-teen</th><th>-ty</th></tr>
<tr><td>thir<b>TEEN</b> /ˌθərˈtin/ — acento al final, "iin" larga</td><td><b>THIR</b>ty /ˈθərti/ — acento al principio, "i" corta</td></tr>
<tr><td>four<b>TEEN</b></td><td><b>FOR</b>ty (¡sin u!)</td></tr></table>
<p>Ojo: cuando <i>thirteen</i> va delante de un sustantivo o al contar, el acento puede pasar al principio ("THIRteen DOLlars"). Por eso, en la duda, se pregunta: <i>Thirteen — one three? Or thirty — three zero?</i></p>
<p><b>El cero:</b> <i>zero</i> es lo general. En números de teléfono, habitaciones y años se dice a menudo <i>oh</i> /oʊ/: room 205 = "two oh five".</p>` },
    { type: 'vocab', title: '4. Vocabulario útil', items: [
      { en: 'number', es: 'número', sounds: 'NÁM-ber', ipa: 'ˈnʌmbər', ex: 'What is your phone number?', exEs: '¿Cuál es tu número de teléfono?', notes: '' },
      { en: 'one', es: 'uno', sounds: 'uan', ipa: 'wʌn', ex: 'I have one brother.', exEs: 'Tengo un hermano.', notes: 'Suena igual que won (ganó).' },
      { en: 'eight', es: 'ocho', sounds: 'éit', ipa: 'eɪt', ex: 'Class starts at eight.', exEs: 'La clase empieza a las ocho.', notes: 'gh muda.' },
      { en: 'twelve', es: 'doce', sounds: 'tuelv', ipa: 'twɛlv', ex: 'There are twelve months.', exEs: 'Hay doce meses.', notes: '' },
      { en: 'fifteen', es: 'quince', sounds: 'fif-TÍIN', ipa: 'ˌfɪfˈtin', ex: 'I am fifteen minutes late.', exEs: 'Llego quince minutos tarde.', notes: 'No "fiveteen".' },
      { en: 'twenty', es: 'veinte', sounds: 'TUÉN-ti', ipa: 'ˈtwɛnti', ex: 'It costs twenty dollars.', exEs: 'Cuesta veinte dólares.', notes: 'En habla rápida americana a veces suena "tuéni".' },
      { en: 'how many', es: 'cuántos, cuántas', sounds: 'jau MÉ-ni', ipa: 'ˌhaʊ ˈmɛni', ex: 'How many students are there?', exEs: '¿Cuántos estudiantes hay?', notes: 'Con sustantivos contables (A1).' },
      { en: 'count', es: 'contar (números)', sounds: 'káunt', ipa: 'kaʊnt', ex: "Let's count to ten.", exEs: 'Contemos hasta diez.', notes: '"Contar una historia" es tell a story, no count.' }
    ] },
    { type: 'pron', title: '5. Escucha y repite', html: `<p>Escucha cada pareja -teen / -ty y fíjate en dónde cae el acento.</p>`,
      items: [{ en: 'thirteen, thirty', ipa: 'ˌθərˈtin · ˈθərti' }, { en: 'fourteen, forty', ipa: 'ˌfɔrˈtin · ˈfɔrti' }, { en: 'fifteen, fifty', ipa: 'ˌfɪfˈtin · ˈfɪfti' }, { en: 'one, two, three, four, five', ipa: 'wʌn tu θri fɔr faɪv' }] },
    { type: 'secrets', items: [
      { t: 'four y forty', d: 'four lleva u, pero forty no: f-o-r-t-y. Es uno de los errores de ortografía más comunes, también entre nativos.' },
      { t: 'Los números como palabras', d: 'one = won, two = too = to, four = for, eight = ate. Los mensajes informales aprovechan esto: "2day" (today), "4U" (for you), "gr8" (great).' },
      { t: 'Doble número en teléfonos', d: 'Para 55 en un teléfono muchos dicen "double five". Lo verás en A0-049.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en el hotel', lines: [
      { who: 'Receptionist', en: 'Your room is number fifteen.', es: 'Su habitación es la número quince.' },
      { who: 'You', en: 'Sorry, fifteen or fifty?', es: 'Perdón, ¿quince o cincuenta?' },
      { who: 'Receptionist', en: 'Fifteen. One five.', es: 'Quince. Uno cinco.' },
      { who: 'You', en: 'Thank you!', es: '¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'listen-type', say: 'seven', answers: ['7', 'seven'], explain: 'seven = 7.' },
    { type: 'listen-type', say: 'twelve', answers: ['12', 'twelve'], explain: 'twelve = 12.' },
    { type: 'listen', say: 'thirteen', options: ['13', '30'], answer: 0, explain: 'thirTEEN = 13.' },
    { type: 'listen', say: 'forty', options: ['14', '40'], answer: 1, explain: 'FORty = 40.' },
    { type: 'mc', q: '¿Cómo se escribe 15?', options: ['fiveteen', 'fifteen', 'fivteen'], answer: 1, explain: 'fifteen.' },
    { type: 'match', pairs: [['8', 'eight'], ['11', 'eleven'], ['18', 'eighteen'], ['20', 'twenty']], explain: 'Números del 0 al 20.' },
    { type: 'fill', q: '3 + 4 = ___ (en letras)', answers: ['seven'], explain: 'seven.' },
    { type: 'speak', say: 'thirteen, thirty, fourteen, forty', es: '13, 30, 14, 40' }
  ],
  test: [
    { type: 'listen-type', say: 'nine', answers: ['9', 'nine'], explain: 'nine = 9.' },
    { type: 'listen-type', say: 'sixteen', answers: ['16', 'sixteen'], explain: 'sixteen = 16.' },
    { type: 'listen', say: 'fifty', options: ['15', '50'], answer: 1, explain: 'FIFty = 50.' },
    { type: 'listen', say: 'fourteen', options: ['14', '40'], answer: 0, explain: 'fourTEEN = 14.' },
    { type: 'mc', q: '¿Cómo suena "one"?', options: ['/oʊn/', '/wʌn/', '/ɔn/'], answer: 1, explain: '/wʌn/, "uan".' },
    { type: 'mc', q: 'Room 205 se dice normalmente…', options: ['two zero five o two oh five', 'twenty-five', 'two hundred five only'], answer: 0, explain: 'En habitaciones y teléfonos el 0 puede ser oh.' },
    { type: 'mc', q: '¿Cómo se escribe 40?', options: ['fourty', 'forty'], answer: 1, explain: 'forty, sin u.' },
    { type: 'fill', q: '10 + 3 = ___ (en letras)', answers: ['thirteen'], explain: 'thirteen, no threeteen.' },
    { type: 'translate', dir: 'es-en', q: 'Cuesta veinte dólares.', answers: ['It costs twenty dollars', 'It costs twenty dollars.', 'It costs 20 dollars', "It's twenty dollars", 'It is twenty dollars'], explain: 'cost = costar.' },
    { type: 'translate', dir: 'en-es', q: 'How many students are there?', answers: ['¿Cuántos estudiantes hay?', 'Cuántos estudiantes hay', '¿Cuántos alumnos hay?'], explain: 'how many = cuántos.' }
  ],
  summary: {
    rules: ['0–12 se memorizan; 13–19 terminan en -teen; 20 = twenty.', 'thirteen, fifteen, eighteen tienen ortografía especial.', '-teen: acento al final; -ty: acento al principio.'],
    avoid: ['"fiveteen", "threeteen", "fourty".', 'Confundir 13 y 30 por no marcar el acento.'],
    remember: 'En la duda, confirma: "one three or three zero?".'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Números y acentos según el uso estándar; transcripciones según la convención americana estándar, pendientes de contraste individual.'
};
