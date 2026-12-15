export default {
  id: 'A0-045',
  objective: 'Decir y escribir los meses y las estaciones del año con su preposición (in January, in summer) y mayúscula correcta.',
  learn: ['Los 12 meses, con mayúscula.', 'Las 4 estaciones, en minúscula.', 'in + mes / estación / año.', 'fall (EE. UU.) vs autumn (Reino Unido).', 'Que las estaciones son opuestas en el hemisferio sur.'],
  realLife: 'Cumpleaños, vacaciones, fechas de viaje y clima: los meses y las estaciones aparecen en cualquier conversación sobre planes.',
  prereq: ['A0-044 Days of the Week'],
  sections: [
    { type: 'grammar', title: '1. Los meses', html: `
<table class="t"><tr><th>Inglés</th><th>Abrev.</th><th>Español</th></tr>
<tr><td>January</td><td>Jan.</td><td>enero</td></tr>
<tr><td>February</td><td>Feb.</td><td>febrero</td></tr>
<tr><td>March</td><td>Mar.</td><td>marzo</td></tr>
<tr><td>April</td><td>Apr.</td><td>abril</td></tr>
<tr><td>May</td><td>—</td><td>mayo</td></tr>
<tr><td>June</td><td>—</td><td>junio</td></tr>
<tr><td>July</td><td>—</td><td>julio</td></tr>
<tr><td>August</td><td>Aug.</td><td>agosto</td></tr>
<tr><td>September</td><td>Sep. / Sept.</td><td>septiembre</td></tr>
<tr><td>October</td><td>Oct.</td><td>octubre</td></tr>
<tr><td>November</td><td>Nov.</td><td>noviembre</td></tr>
<tr><td>December</td><td>Dec.</td><td>diciembre</td></tr></table>
<p>Siempre con <b>mayúscula</b>. Preposición: <b>in</b> January, <b>in</b> 2026.</p>` },
    { type: 'grammar', title: '2. Las estaciones', html: `
<table class="t"><tr><th>Inglés</th><th>Español</th></tr>
<tr><td>spring</td><td>primavera</td></tr>
<tr><td>summer</td><td>verano</td></tr>
<tr><td>fall (EE. UU.) / autumn (Reino Unido; también se entiende en EE. UU.)</td><td>otoño</td></tr>
<tr><td>winter</td><td>invierno</td></tr></table>
<p>En <b>minúscula</b>. Preposición: <b>in</b> (the) summer. Recuerda que en Perú o Chile diciembre es verano, mientras que en EE. UU. es invierno: <i>In Peru, December is in summer.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'January', es: 'enero', sounds: 'YÆ-niu-e-ri', ipa: 'ˈdʒænjuˌɛri', ex: 'My birthday is in January.', exEs: 'Mi cumpleaños es en enero.', notes: 'Empieza con /dʒ/ ("y" fuerte). Británico: /ˈdʒænjuəri/.' },
      { en: 'February', es: 'febrero', sounds: 'FÉB-iu-e-ri', ipa: 'ˈfɛbjuˌɛri', ex: 'February is short.', exEs: 'Febrero es corto.', notes: 'Muchos hablantes no pronuncian la primera r; ambas formas son aceptadas.' },
      { en: 'March', es: 'marzo', sounds: 'march', ipa: 'mɑrtʃ', ex: 'in March', exEs: 'en marzo', notes: 'march también es "marchar".' },
      { en: 'May', es: 'mayo', sounds: 'méi', ipa: 'meɪ', ex: 'in May', exEs: 'en mayo', notes: 'may también es un verbo modal (poder).' },
      { en: 'June', es: 'junio', sounds: 'yuun', ipa: 'dʒun', ex: 'in June', exEs: 'en junio', notes: '' },
      { en: 'July', es: 'julio', sounds: 'yu-LÁI', ipa: 'dʒʊˈlaɪ', ex: 'in July', exEs: 'en julio', notes: 'Acento en la segunda sílaba.' },
      { en: 'August', es: 'agosto', sounds: 'Á-gost', ipa: 'ˈɔɡəst', ex: 'in August', exEs: 'en agosto', notes: 'Variante americana /ˈɑɡəst/.' },
      { en: 'spring', es: 'primavera', sounds: 'spring', ipa: 'sprɪŋ', ex: 'Flowers grow in spring.', exEs: 'Las flores crecen en primavera.', notes: 'Sin e inicial.' },
      { en: 'summer', es: 'verano', sounds: 'SÁ-mer', ipa: 'ˈsʌmər', ex: 'It is hot in summer.', exEs: 'Hace calor en verano.', notes: '' },
      { en: 'fall / autumn', es: 'otoño', sounds: 'fol / Ó-tom', ipa: 'fɔl / ˈɔtəm', ex: 'Leaves fall in the fall.', exEs: 'Las hojas caen en otoño.', notes: 'En autumn la n final no suena.' },
      { en: 'winter', es: 'invierno', sounds: 'UÍN-ter', ipa: 'ˈwɪntər', ex: 'It is cold in winter.', exEs: 'Hace frío en invierno.', notes: '' }
    ] },
    { type: 'pron', title: '4. Acentos de los meses', html: `<p>La mayoría de meses llevan el acento en la primera sílaba (JANuary, MARCH, AUgust), pero <b>July</b> lo lleva en la segunda (ju-LY), igual que <b>September, October, November, December</b> (sep-TEM-ber, oc-TO-ber…).</p>`,
      items: [{ en: 'July', ipa: 'dʒʊˈlaɪ' }, { en: 'September', ipa: 'sɛpˈtɛmbər' }, { en: 'October', ipa: 'ɑkˈtoʊbər' }, { en: 'December', ipa: 'dɪˈsɛmbər' }] },
    { type: 'secrets', items: [
      { t: 'fall = caer', d: 'fall también es el verbo "caer". Por eso "Leaves fall in the fall" (las hojas caen en otoño) es un juego de palabras que oirás a menudo.' },
      { t: 'Mayúscula sí, mayúscula no', d: 'Meses y días: mayúscula. Estaciones: minúscula. Es una diferencia frecuente en exámenes de escritura.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planes de viaje', lines: [
      { who: 'Leo', en: 'When is your trip to New York?', es: '¿Cuándo es tu viaje a Nueva York?' },
      { who: 'Jordan', en: "It's in December.", es: 'Es en diciembre.' },
      { who: 'Leo', en: "December? It's winter there! It's very cold.", es: '¿Diciembre? ¡Allá es invierno! Hace mucho frío.' },
      { who: 'Jordan', en: "I know! In Lima it's summer in December.", es: '¡Lo sé! En Lima es verano en diciembre.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"julio" →', options: ['June', 'July', 'Julie'], answer: 1, explain: 'July.' },
    { type: 'mc', q: '"en marzo" →', options: ['on March', 'in March', 'at March'], answer: 1, explain: 'in + mes.' },
    { type: 'mc', q: '"otoño" en EE. UU. →', options: ['fall', 'spring', 'winter'], answer: 0, explain: 'fall (UK: autumn).' },
    { type: 'match', pairs: [['spring', 'primavera'], ['summer', 'verano'], ['winter', 'invierno'], ['autumn', 'otoño']], explain: 'Estaciones.' },
    { type: 'listen', say: 'July', options: ['June', 'July'], answer: 1, explain: 'ju-LY.' },
    { type: 'fix', q: 'Corrige: "my birthday is in august."', answers: ['My birthday is in August', 'My birthday is in August.'], explain: 'Mayúscula al inicio y en el mes.' },
    { type: 'speak', say: 'January, February, March, April, May, June', es: 'De enero a junio' }
  ],
  test: [
    { type: 'mc', q: '"agosto" →', options: ['August', 'Agost', 'Augustus'], answer: 0, explain: 'August.' },
    { type: 'mc', q: '"en invierno" →', options: ['in winter', 'on winter', 'at Winter'], answer: 0, explain: 'in winter.' },
    { type: 'mc', q: '¿Cuál está bien escrito?', options: ['in Summer', 'in summer', 'In summer and In Winter'], answer: 1, explain: 'Estaciones en minúscula.' },
    { type: 'mc', q: '"in 2026" usa…', options: ['in', 'on', 'at'], answer: 0, explain: 'in + año.' },
    { type: 'mc', q: '¿Dónde va el acento en "October"?', options: ['OC-to-ber', 'oc-TO-ber', 'oc-to-BER'], answer: 1, explain: 'oc-TO-ber.' },
    { type: 'listen', say: 'June', options: ['June', 'July', 'Jane'], answer: 0, explain: 'June /dʒun/.' },
    { type: 'listen', say: 'in the fall', options: ['in the fall', 'in the hall', 'in the full'], answer: 0, explain: 'fall = otoño.' },
    { type: 'listen-type', say: 'December', answers: ['December', 'december'], explain: 'December.' },
    { type: 'fill', q: 'It is hot ___ summer.', answers: ['in'], explain: 'in summer.' },
    { type: 'translate', dir: 'es-en', q: 'Mi cumpleaños es en mayo.', answers: ['My birthday is in May', 'My birthday is in May.', "My birthday's in May."], explain: 'in May.' }
  ],
  summary: {
    rules: ['Meses con mayúscula; estaciones en minúscula.', 'in + mes, estación o año.', 'fall (EE. UU.) = autumn (Reino Unido).'],
    avoid: ['"on March".', '"in Summer".'],
    remember: 'Mes, estación o año → in.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Vocabulario y preposiciones estándar. Transcripciones según la convención americana estándar (con variantes indicadas); pendientes de contraste palabra por palabra.'
};
