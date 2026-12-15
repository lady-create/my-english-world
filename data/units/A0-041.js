export default {
  id: 'A0-041',
  objective: 'Decir, escribir y entender los números del 21 al 100, y distinguir por el acento -teen (13–19) de -ty (30–90).',
  learn: ['Las decenas: twenty, thirty, forty… ninety.', 'Cómo formar 21–99 con guion: twenty-one.', 'La diferencia de acento entre thirteen y thirty.', 'one hundred / a hundred.'],
  realLife: 'Edades, precios, direcciones, números de habitación: sin los números del 21 al 100 no puedes funcionar fuera de casa.',
  prereq: ['A0-039 In, On, Under'],
  sections: [
    { type: 'grammar', title: '1. Las decenas', html: `
<table class="t"><tr><th>Número</th><th>Inglés</th><th>Ojo</th></tr>
<tr><td>20</td><td>twenty</td><td></td></tr>
<tr><td>30</td><td>thirty</td><td>empieza con /θ/</td></tr>
<tr><td>40</td><td><b>forty</b></td><td>¡sin u! (four → forty)</td></tr>
<tr><td>50</td><td><b>fifty</b></td><td>five → fif-</td></tr>
<tr><td>60</td><td>sixty</td><td></td></tr>
<tr><td>70</td><td>seventy</td><td></td></tr>
<tr><td>80</td><td><b>eighty</b></td><td>solo una t</td></tr>
<tr><td>90</td><td>ninety</td><td>conserva la e de nine</td></tr>
<tr><td>100</td><td>one hundred / a hundred</td><td></td></tr></table>` },
    { type: 'grammar', title: '2. Del 21 al 99', html: `
<p>Decena + <b>guion</b> + unidad: <b>twenty-one</b> (21), <b>thirty-five</b> (35), <b>ninety-nine</b> (99). Sin "y" en medio (no "twenty and one").</p>` },
    { type: 'grammar', title: '3. -teen o -ty: el acento lo cambia todo', html: `
<table class="t"><tr><th>-teen (acento al final)</th><th>-ty (acento al principio)</th></tr>
<tr><td>thir<b>TEEN</b> (13)</td><td><b>THIR</b>ty (30)</td></tr>
<tr><td>four<b>TEEN</b> (14)</td><td><b>FOR</b>ty (40)</td></tr>
<tr><td>fif<b>TEEN</b> (15)</td><td><b>FIF</b>ty (50)</td></tr></table>
<p>Además, en EE. UU. la t de <b>-ty</b> suele sonar suave (flap): <i>thirty</i> ≈ "ZÉR-di", mientras que <i>-teen</i> tiene una t fuerte y una i larga /tin/. Si no entiendes, pregunta: <i>"One-three or three-zero?"</i></p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'twenty', es: 'veinte', sounds: 'TUÉN-i / TUÉN-ti', ipa: 'ˈtwɛnti', ex: 'I am twenty.', exEs: 'Tengo veinte años.', notes: 'En EE. UU. la t tras n a menudo casi desaparece: "TUÉ-ni".' },
      { en: 'thirty', es: 'treinta', sounds: 'ZÉR-di (z española)', ipa: 'ˈθərti', ex: 'thirty minutes', exEs: 'treinta minutos', notes: 'Acento en la primera sílaba.' },
      { en: 'thirteen', es: 'trece', sounds: 'zer-TÍIN', ipa: 'ˌθərˈtin', ex: 'She is thirteen.', exEs: 'Tiene trece años.', notes: 'Acento al final, i larga.' },
      { en: 'forty', es: 'cuarenta', sounds: 'FÓR-di', ipa: 'ˈfɔrti', ex: 'forty dollars', exEs: 'cuarenta dólares', notes: 'Se escribe sin u.' },
      { en: 'fifty', es: 'cincuenta', sounds: 'FÍF-ti', ipa: 'ˈfɪfti', ex: 'fifty percent', exEs: 'cincuenta por ciento', notes: '' },
      { en: 'sixty', es: 'sesenta', sounds: 'SÍKS-ti', ipa: 'ˈsɪksti', ex: 'sixty seconds', exEs: 'sesenta segundos', notes: '' },
      { en: 'seventy', es: 'setenta', sounds: 'SÉ-ven-ti', ipa: 'ˈsɛvənti', ex: 'seventy years', exEs: 'setenta años', notes: '' },
      { en: 'eighty', es: 'ochenta', sounds: 'ÉI-di', ipa: 'ˈeɪti', ex: 'eighty people', exEs: 'ochenta personas', notes: '' },
      { en: 'ninety', es: 'noventa', sounds: 'NÁIN-ti', ipa: 'ˈnaɪnti', ex: 'ninety-nine', exEs: 'noventa y nueve', notes: '' },
      { en: 'one hundred', es: 'cien', sounds: 'uán JÁN-dred', ipa: 'wʌn ˈhʌndrəd', ex: 'one hundred percent', exEs: 'cien por ciento', notes: 'También a hundred.' }
    ] },
    { type: 'pron', title: '5. Pares -teen / -ty', html: `<p>Escucha cada par y marca dónde va el acento. Repite exagerando: thir-TEEN / THIR-ty.</p>`,
      items: [{ en: 'thirteen', ipa: 'ˌθərˈtin' }, { en: 'thirty', ipa: 'ˈθərti' }, { en: 'fourteen', ipa: 'ˌfɔrˈtin' }, { en: 'forty', ipa: 'ˈfɔrti' }, { en: 'fifteen', ipa: 'ˌfɪfˈtin' }, { en: 'fifty', ipa: 'ˈfɪfti' }] },
    { type: 'secrets', items: [
      { t: 'forty sin u', d: 'Aunque four lleva u, forty no. Es uno de los errores de ortografía más comunes, también entre nativos.' },
      { t: 'Al contar, el acento puede moverse', d: 'Cuando cuentas seguido ("thirteen, fourteen, fifteen") o antes de un sustantivo ("FOURteen people"), el acento de -teen a veces se adelanta. La vocal larga /i/ de -teen sigue siendo la pista clave.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en el hotel', lines: [
      { who: 'Receptionist', en: 'Your room is forty-three.', es: 'Su habitación es la cuarenta y tres.' },
      { who: 'Jordan', en: 'Sorry, fourteen or forty?', es: 'Perdón, ¿catorce o cuarenta?' },
      { who: 'Receptionist', en: 'Forty. Four-three, forty-three.', es: 'Cuarenta. Cuatro-tres, cuarenta y tres.' },
      { who: 'Jordan', en: 'Thank you!', es: '¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '40 se escribe…', options: ['fourty', 'forty', 'fourthy'], answer: 1, explain: 'forty sin u.' },
    { type: 'mc', q: '35 →', options: ['thirty-five', 'thirteen-five', 'thirty and five'], answer: 0, explain: 'thirty-five.' },
    { type: 'listen', say: 'thirteen', options: ['13', '30'], answer: 0, explain: 'thir-TEEN.' },
    { type: 'listen', say: 'fifty', options: ['15', '50'], answer: 1, explain: 'FIF-ty.' },
    { type: 'match', pairs: [['eighty', '80'], ['ninety', '90'], ['sixty', '60'], ['seventy', '70']], explain: 'Decenas.' },
    { type: 'fill', q: '99 = ninety-___', answers: ['nine'], explain: 'ninety-nine.' },
    { type: 'speak', say: 'thirteen, thirty, fourteen, forty, fifteen, fifty', es: '13, 30, 14, 40, 15, 50' }
  ],
  test: [
    { type: 'mc', q: '80 se escribe…', options: ['eigthy', 'eighty', 'eightty'], answer: 1, explain: 'eighty.' },
    { type: 'mc', q: '72 →', options: ['seventy-two', 'seventeen-two', 'seven-two'], answer: 0, explain: 'seventy-two.' },
    { type: 'mc', q: 'En "thirty", el acento va…', options: ['al principio', 'al final'], answer: 0, explain: 'THIR-ty.' },
    { type: 'mc', q: '100 →', options: ['one hundred', 'one hundreds', 'a hundreds'], answer: 0, explain: 'one hundred / a hundred.' },
    { type: 'listen', say: 'forty', options: ['14', '40'], answer: 1, explain: 'FOR-ty.' },
    { type: 'listen', say: 'sixteen', options: ['16', '60'], answer: 0, explain: 'six-TEEN.' },
    { type: 'listen', say: 'ninety-one', options: ['91', '19', '71'], answer: 0, explain: '91.' },
    { type: 'listen-type', say: 'forty-eight', answers: ['48', 'forty-eight', 'forty eight'], explain: '48.' },
    { type: 'fill', q: '50 = ___', answers: ['fifty'], explain: 'fifty.' },
    { type: 'translate', dir: 'es-en', q: 'sesenta y seis', answers: ['sixty-six', 'sixty six', '66'], explain: 'sixty-six.' }
  ],
  summary: {
    rules: ['twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety.', '21–99 con guion: twenty-one.', '-teen: acento al final; -ty: al principio.'],
    avoid: ['"fourty", "ninty".', '"twenty and one".'],
    remember: 'thir-TEEN (13) vs THIR-ty (30): escucha el acento.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Numerales estándar. El desplazamiento del acento en -teen al contar es un fenómeno descrito en manuales de pronunciación; aquí se presenta como tendencia. Transcripciones pendientes de contraste palabra por palabra.'
};
