export default {
  id: 'A0-042',
  objective: 'Leer y decir números grandes (cientos, miles, millones) y entender la diferencia de puntos y comas entre el inglés y el español.',
  learn: ['hundred, thousand, million: sin s cuando van con número.', 'Dónde va "and" (diferencia EE. UU. / Reino Unido).', 'La coma de miles y el punto decimal.', 'Cómo decir años: 1990, 2005, 2026.'],
  realLife: 'Precios de casas, sueldos, población de ciudades y años de nacimiento usan números grandes. Y confundir 1.500 con 1,500 puede costarte dinero.',
  prereq: ['A0-041 Numbers 21–100'],
  sections: [
    { type: 'grammar', title: '1. hundred, thousand, million', html: `
<table class="t"><tr><th>Número</th><th>Inglés</th></tr>
<tr><td>200</td><td>two hundred</td></tr>
<tr><td>350</td><td>three hundred (and) fifty</td></tr>
<tr><td>1,000</td><td>one thousand / a thousand</td></tr>
<tr><td>2,500</td><td>two thousand five hundred</td></tr>
<tr><td>10,000</td><td>ten thousand</td></tr>
<tr><td>1,000,000</td><td>one million / a million</td></tr></table>
<p><b>Sin s:</b> two hundred, five thousand, three million (no "two hundreds"). Solo llevan s cuando no hay número exacto: <i>hundreds of people</i> (cientos de personas), <i>millions of dollars</i>.</p>` },
    { type: 'grammar', title: '2. ¿Y "and"?', html: `
<p>En el <b>Reino Unido</b> se dice siempre <b>and</b> entre cientos y decenas: <i>three hundred <b>and</b> fifty</i>. En <b>EE. UU.</b> es frecuente omitirlo: <i>three hundred fifty</i>. Ambas formas se entienden.</p>` },
    { type: 'grammar', title: '3. Comas y puntos: ¡al revés!', html: `
<table class="t"><tr><th></th><th>Inglés</th><th>Español (muchos países)</th></tr>
<tr><td>Mil quinientos</td><td><b>1,500</b></td><td>1.500</td></tr>
<tr><td>Uno coma cinco</td><td><b>1.5</b> (one point five)</td><td>1,5</td></tr></table>
<p>El punto decimal se lee <b>point</b>: 2.75 = "two point seven five". (En Perú y México también se usa el punto decimal, como en inglés.)</p>` },
    { type: 'grammar', title: '4. Los años', html: `
<ul><li>1990 → <b>nineteen ninety</b> (se divide en dos: 19 / 90)</li>
<li>1805 → <b>eighteen oh five</b></li>
<li>2000 → <b>two thousand</b></li>
<li>2008 → <b>two thousand (and) eight</b></li>
<li>2026 → <b>twenty twenty-six</b> o <b>two thousand (and) twenty-six</b></li></ul>` },
    { type: 'vocab', title: '5. Vocabulario', items: [
      { en: 'hundred', es: 'cien, ciento', sounds: 'JÁN-dred', ipa: 'ˈhʌndrəd', ex: 'two hundred dollars', exEs: 'doscientos dólares', notes: '' },
      { en: 'thousand', es: 'mil', sounds: 'ZÁU-zend (z española al inicio)', ipa: 'ˈθaʊzənd', ex: 'five thousand people', exEs: 'cinco mil personas', notes: 'Empieza con /θ/.' },
      { en: 'million', es: 'millón', sounds: 'MÍL-ien', ipa: 'ˈmɪljən', ex: 'ten million', exEs: 'diez millones', notes: '' },
      { en: 'billion', es: 'mil millones', sounds: 'BÍL-ien', ipa: 'ˈbɪljən', ex: 'a billion dollars', exEs: 'mil millones de dólares', notes: '¡Falso amigo! billion = 1,000,000,000 (mil millones), no "billón" (un millón de millones).' },
      { en: 'point', es: 'coma / punto decimal', sounds: 'póint', ipa: 'pɔɪnt', ex: 'one point five', exEs: 'uno coma cinco', notes: '' },
      { en: 'percent', es: 'por ciento', sounds: 'per-SÉNT', ipa: 'pərˈsɛnt', ex: 'fifty percent', exEs: 'cincuenta por ciento', notes: 'Reino Unido: per cent.' },
      { en: 'population', es: 'población', sounds: 'pa-piu-LÉI-shon', ipa: 'ˌpɑpjəˈleɪʃən', ex: 'The population is ten million.', exEs: 'La población es de diez millones.', notes: '' },
      { en: 'year', es: 'año', sounds: 'iír', ipa: 'jɪr', ex: 'in the year 2000', exEs: 'en el año 2000', notes: '' }
    ] },
    { type: 'pron', title: '6. Escucha números grandes', html: `<p>En los números largos, cada grupo tiene su acento. Repite despacio y luego a velocidad normal.</p>`,
      items: [{ en: 'three hundred fifty', ipa: 'ˈθri ˈhʌndrəd ˈfɪfti' }, { en: 'two thousand five hundred', ipa: 'ˈtu ˈθaʊzənd ˈfaɪv ˈhʌndrəd' }, { en: 'nineteen ninety', ipa: 'ˌnaɪnˈtin ˈnaɪnti' }] },
    { type: 'secrets', items: [
      { t: 'billion ≠ billón', d: 'En inglés moderno, a billion = mil millones (10⁹). En español, un billón = un millón de millones (10¹²). Cuidado al leer noticias económicas.' },
      { t: 'oh por cero', d: 'En años, números de habitación y teléfonos, el 0 se dice a menudo "oh": room 304 = three-oh-four.' }
    ] },
    { type: 'dialogue', title: '7. Ejemplo real: datos de una ciudad', lines: [
      { who: 'Student', en: 'What is the population of Lima?', es: '¿Cuál es la población de Lima?' },
      { who: 'Teacher', en: 'About ten million people.', es: 'Unos diez millones de personas.' },
      { who: 'Student', en: 'Wow! Is it old?', es: '¡Guau! ¿Es antigua?' },
      { who: 'Teacher', en: 'Yes. The old city center is from fifteen thirty-five.', es: 'Sí. El centro histórico es de 1535.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '500 →', options: ['five hundreds', 'five hundred', 'five hundred of'], answer: 1, explain: 'Sin s.' },
    { type: 'mc', q: '1990 (año) →', options: ['one nine nine zero', 'nineteen ninety', 'one thousand ninety'], answer: 1, explain: 'nineteen ninety.' },
    { type: 'mc', q: '"one point five" =', options: ['uno coma cinco (1,5)', 'quince (15)', 'mil quinientos (1.500)'], answer: 0, explain: 'point = coma decimal.' },
    { type: 'match', pairs: [['1,000', 'one thousand'], ['1,000,000', 'one million'], ['100', 'one hundred'], ['1,000,000,000', 'one billion']], explain: 'Grandes números.' },
    { type: 'listen', say: 'two thousand five hundred', options: ['2,500', '2,005', '25,000'], answer: 0, explain: '2,500.' },
    { type: 'fill', q: '7,000 = seven ___', answers: ['thousand'], explain: 'seven thousand.' },
    { type: 'speak', say: 'nineteen ninety-five, two thousand eight, twenty twenty-six', es: '1995, 2008, 2026' }
  ],
  test: [
    { type: 'mc', q: '"cientos de personas" →', options: ['hundred of people', 'hundreds of people', 'hundreds people'], answer: 1, explain: 'Sin número exacto → hundreds of.' },
    { type: 'mc', q: 'a billion =', options: ['1.000.000.000 (mil millones)', '1.000.000.000.000 (un billón)', '1.000.000'], answer: 0, explain: 'billion = mil millones.' },
    { type: 'mc', q: 'En inglés "1,500" significa…', options: ['uno coma cinco', 'mil quinientos'], answer: 1, explain: 'La coma separa miles.' },
    { type: 'mc', q: '2008 →', options: ['twenty oh eight / two thousand eight', 'two zero zero eight', 'twenty hundred eight'], answer: 0, explain: 'two thousand (and) eight o twenty oh-eight.' },
    { type: 'listen', say: 'three hundred fifty', options: ['350', '315', '3,050'], answer: 0, explain: '350.' },
    { type: 'listen', say: 'nineteen eighty-four', options: ['1984', '1948', '9184'], answer: 0, explain: '1984.' },
    { type: 'listen-type', say: 'ten thousand', answers: ['10,000', '10000', 'ten thousand'], explain: '10,000.' },
    { type: 'fill', q: '2.5 = two ___ five', answers: ['point'], explain: 'point.' },
    { type: 'fill', q: '50% = fifty ___', answers: ['percent', 'per cent'], explain: 'percent.' },
    { type: 'translate', dir: 'es-en', q: 'tres millones', answers: ['three million', '3 million', '3,000,000'], explain: 'three million (sin s).' }
  ],
  summary: {
    rules: ['hundred / thousand / million sin s con número.', 'hundreds of, thousands of: sin número exacto.', '1,500 = mil quinientos; 1.5 = one point five.', 'Años en dos partes: nineteen ninety.'],
    avoid: ['"two hundreds".', 'Confundir billion con billón.'],
    remember: 'Coma para miles, punto para decimales.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Convenciones numéricas estándar del inglés. La población de Lima (unos 10 millones) y la fundación española en 1535 son datos generales ampliamente citados; no se consultó una fuente concreta en esta sesión. Transcripciones pendientes de contraste palabra por palabra.'
};
