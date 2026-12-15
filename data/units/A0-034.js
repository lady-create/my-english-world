export default {
  id: 'A0-034',
  objective: 'Formar el plural regular de los sustantivos en inglés con -s, -es, -ies y -ves, siguiendo las reglas de ortografía.',
  learn: ['Regla general: + s.', '+ es después de s, ss, sh, ch, x, z (y algunos en -o).', 'Consonante + y → -ies; vocal + y → + s.', 'Algunos -f/-fe → -ves.', 'Que los adjetivos NO se ponen en plural.'],
  realLife: 'Hablar de "two coffees", "three boxes" o "my keys" requiere el plural. Las reglas de ortografía son pocas y muy regulares.',
  prereq: ['A0-033 The'],
  sections: [
    { type: 'grammar', title: '1. Las reglas', html: `
<table class="t"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>General: <b>+ s</b></td><td>book → books, car → cars, apple → apples</td></tr>
<tr><td>Termina en <b>s, ss, sh, ch, x, z</b>: <b>+ es</b></td><td>bus → buses, class → classes, dish → dishes, watch → watches, box → boxes</td></tr>
<tr><td><b>Consonante + y</b>: y → <b>ies</b></td><td>city → cities, baby → babies, family → families</td></tr>
<tr><td><b>Vocal + y</b>: <b>+ s</b></td><td>day → days, key → keys, boy → boys</td></tr>
<tr><td>Algunos en <b>-o</b>: <b>+ es</b></td><td>tomato → tomatoes, potato → potatoes (pero photo → photos, piano → pianos)</td></tr>
<tr><td>Algunos en <b>-f / -fe</b>: → <b>ves</b></td><td>knife → knives, wife → wives, leaf → leaves (pero roof → roofs)</td></tr></table>
<p>Las palabras en -o y -f tienen excepciones: cuando dudes, consulta el diccionario.</p>` },
    { type: 'grammar', title: '2. Los adjetivos no cambian', html: `
<p>En español: <i>las casas blancas</i>. En inglés el adjetivo <b>nunca</b> lleva s: <i>the white houses</i> (no "the whites houses").</p>
<p>Y recuerda: con plural no se usa a/an: <i>a book → books</i> (no "a books").</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'box / boxes', es: 'caja / cajas', sounds: 'baks / BÁK-sis', ipa: 'bɑks / ˈbɑksɪz', ex: 'The boxes are heavy.', exEs: 'Las cajas son pesadas.', notes: 'Británico: /bɒks/.' },
      { en: 'bus / buses', es: 'bus / buses', sounds: 'bas / BÁ-sis', ipa: 'bʌs / ˈbʌsɪz', ex: 'Two buses are late.', exEs: 'Dos buses están retrasados.', notes: '' },
      { en: 'watch / watches', es: 'reloj de pulsera / relojes', sounds: 'uách / UÁ-chis', ipa: 'wɑtʃ / ˈwɑtʃɪz', ex: 'My watches are old.', exEs: 'Mis relojes son viejos.', notes: '' },
      { en: 'baby / babies', es: 'bebé / bebés', sounds: 'BÉI-bi / BÉI-bis', ipa: 'ˈbeɪbi / ˈbeɪbiz', ex: 'The babies are asleep.', exEs: 'Los bebés están dormidos.', notes: '' },
      { en: 'key / keys', es: 'llave / llaves', sounds: 'kii / kiis', ipa: 'ki / kiz', ex: 'Where are my keys?', exEs: '¿Dónde están mis llaves?', notes: 'Vocal + y → solo s.' },
      { en: 'knife / knives', es: 'cuchillo / cuchillos', sounds: 'náif / náivs', ipa: 'naɪf / naɪvz', ex: 'The knives are sharp.', exEs: 'Los cuchillos están afilados.', notes: 'La k no suena.' },
      { en: 'tomato / tomatoes', es: 'tomate / tomates', sounds: 'to-MÉI-dou', ipa: 'təˈmeɪtoʊ', ex: 'Two tomatoes, please.', exEs: 'Dos tomates, por favor.', notes: 'Británico: /təˈmɑːtəʊ/.' },
      { en: 'photo / photos', es: 'foto / fotos', sounds: 'FÓU-dou / FÓU-dous', ipa: 'ˈfoʊtoʊ / ˈfoʊtoʊz', ex: 'Nice photos!', exEs: '¡Lindas fotos!', notes: 'Excepción: solo + s.' }
    ] },
    { type: 'pron', title: '4. -es añade una sílaba', html: `<p>Cuando el plural es <b>-es</b> después de s, x, sh, ch, la palabra gana <b>una sílaba</b>: <i>box</i> (1) → <i>boxes</i> (2). Lo verás en detalle en la próxima unidad (A0-035).</p>`,
      items: [{ en: 'boxes', ipa: 'ˈbɑksɪz' }, { en: 'watches', ipa: 'ˈwɑtʃɪz' }, { en: 'cities', ipa: 'ˈsɪtiz' }, { en: 'knives', ipa: 'naɪvz' }] },
    { type: 'secrets', items: [
      { t: 'Sustantivos como adjetivos no se pluralizan', d: 'a shoe store (zapatería), no "a shoes store"; a ten-dollar bill, no "a ten-dollars bill".' },
      { t: 'Apellidos', d: 'Para hablar de una familia: the Smiths (los Smith), the Garcias (los García). En inglés el apellido sí lleva plural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: mudanza', lines: [
      { who: 'Ana', en: 'Where are the boxes?', es: '¿Dónde están las cajas?' },
      { who: 'Leo', en: 'In the kitchen, with the dishes and the knives.', es: 'En la cocina, con los platos y los cuchillos.' },
      { who: 'Ana', en: 'And my keys?', es: '¿Y mis llaves?' },
      { who: 'Leo', en: 'They are on the table, next to the photos.', es: 'Están en la mesa, junto a las fotos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Plural de box:', options: ['boxs', 'boxes', 'boxies'], answer: 1, explain: 'x → + es.' },
    { type: 'mc', q: 'Plural de city:', options: ['citys', 'cities', 'cityes'], answer: 1, explain: 'Consonante + y → ies.' },
    { type: 'mc', q: 'Plural de day:', options: ['days', 'dayes', 'daies'], answer: 0, explain: 'Vocal + y → + s.' },
    { type: 'match', pairs: [['knife', 'knives'], ['watch', 'watches'], ['baby', 'babies'], ['photo', 'photos']], explain: 'Plurales.' },
    { type: 'listen', say: 'boxes', options: ['box', 'boxes'], answer: 1, explain: 'boxes: dos sílabas.' },
    { type: 'fill', q: 'one bus, two ___', answers: ['buses'], explain: 's → + es.' },
    { type: 'fix', q: 'Corrige: "the whites houses"', answers: ['the white houses', 'The white houses'], explain: 'El adjetivo no cambia.' }
  ],
  test: [
    { type: 'mc', q: 'Plural de family:', options: ['familys', 'families', 'familyes'], answer: 1, explain: 'families.' },
    { type: 'mc', q: 'Plural de key:', options: ['keys', 'kies', 'keyes'], answer: 0, explain: 'keys.' },
    { type: 'mc', q: 'Plural de wife:', options: ['wifes', 'wives', 'wifies'], answer: 1, explain: 'wives.' },
    { type: 'mc', q: 'Plural de potato:', options: ['potatos', 'potatoes', 'potaties'], answer: 1, explain: 'potatoes.' },
    { type: 'mc', q: '"Los autos rojos" →', options: ['the reds cars', 'the red cars', 'the cars reds'], answer: 1, explain: 'Adjetivo sin s, antes del sustantivo.' },
    { type: 'listen', say: 'watches', options: ['watch', 'watches', 'washes'], answer: 1, explain: 'watches.' },
    { type: 'listen', say: 'knives', options: ['knife', 'knives', 'nights'], answer: 1, explain: 'knives /naɪvz/.' },
    { type: 'fill', q: 'one dish, two ___', answers: ['dishes'], explain: 'sh → + es.' },
    { type: 'fill', q: 'one boy, two ___', answers: ['boys'], explain: 'Vocal + y → + s.' },
    { type: 'translate', dir: 'es-en', q: 'Las cajas son pesadas.', answers: ['The boxes are heavy', 'The boxes are heavy.'], explain: 'boxes + are.' }
  ],
  summary: {
    rules: ['+ s en general.', '+ es tras s, ss, sh, ch, x, z.', 'consonante + y → ies; vocal + y → s.', 'Algunos -f/-fe → ves; algunos -o → es.'],
    avoid: ['Pluralizar adjetivos.', '"a books".'],
    remember: 'Los adjetivos en inglés nunca llevan s de plural.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Reglas ortográficas de plural estándar con sus excepciones más comunes. Transcripciones pendientes de contraste palabra por palabra.'
};
