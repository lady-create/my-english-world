export default {
  id: 'A1-002',
  objective: 'Escribir correctamente la tercera persona singular del Present Simple (he, she, it): works, watches, studies, plays, goes, has.',
  learn: [
    'La regla general: verbo + -s.',
    'Cuándo se añade -es (verbos en -s, -sh, -ch, -x, -z y -o).',
    'Qué pasa con los verbos que terminan en consonante + y (study → studies) y en vocal + y (play → plays).',
    'Los dos irregulares: have → has, y la forma de be (is).'
  ],
  realLife: 'Te permitirá hablar de otras personas (mi mamá trabaja, mi jefe viaja) y escribir mensajes sin errores de ortografía, que son muy visibles en un correo o un examen.',
  prereq: ['A1-001 Present Simple: Affirmative'],
  sections: [
    { type: 'text', title: '1. ¿Quién es la "tercera persona singular"?', html: `
<p>Es <b>he</b> (él), <b>she</b> (ella), <b>it</b> (eso, un objeto o animal) y <b>cualquier sujeto que puedas reemplazar por uno de ellos</b>:</p>
<ul><li><i>My mother</i> → she → <i>My mother <b>works</b> at night.</i></li>
<li><i>The bus</i> → it → <i>The bus <b>leaves</b> at 8.</i></li>
<li><i>Carlos</i> → he → <i>Carlos <b>plays</b> soccer.</i></li>
<li><i>Everybody</i> (todo el mundo) también es singular: <i>Everybody <b>likes</b> pizza.</i></li></ul>
<p>Cuidado: <i>my parents</i>, <i>Ana and Luis</i> o <i>people</i> son plurales (they), así que <b>no</b> llevan -s: <i>People <b>like</b> pizza.</i></p>` },
    { type: 'grammar', title: '2. Las reglas de ortografía', html: `
<table class="t"><tr><th>Terminación del verbo</th><th>Qué se añade</th><th>Ejemplos</th></tr>
<tr><td>La mayoría</td><td><b>-s</b></td><td>work → works · live → lives · eat → eats</td></tr>
<tr><td>-s, -ss, -sh, -ch, -x, -z</td><td><b>-es</b></td><td>miss → misses · wash → washes · watch → watches · fix → fixes · buzz → buzzes</td></tr>
<tr><td>-o</td><td><b>-es</b></td><td>go → goes · do → does</td></tr>
<tr><td>consonante + y</td><td>y → <b>-ies</b></td><td>study → studies · try → tries · cry → cries</td></tr>
<tr><td>vocal + y</td><td><b>-s</b> (la y se queda)</td><td>play → plays · say → says · buy → buys</td></tr>
<tr><td>Irregular</td><td>—</td><td>have → <b>has</b> · be → <b>is</b></td></tr></table>
<p><b>¿Por qué -es?</b> Porque después de sonidos como /s/, /ʃ/ o /tʃ/ es imposible pronunciar otra s sin añadir una vocal. La e marca esa sílaba extra: <i>watch-es</i>. (La pronunciación completa la verás en A1-003.)</p>
<p><b>Truco para la y:</b> mira la letra anterior. Si es vocal (a, e, o, u), la y se queda: <i>plays</i>. Si es consonante, la y se convierte en <i>ies</i>: <i>studies</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'watch', es: 'mirar, ver (TV, una película)', sounds: 'uách', ipa: 'wɑtʃ', ex: 'She watches TV at night.', exEs: 'Ella ve televisión de noche.', notes: 'Termina en -ch → watches. watch también es "reloj de pulsera".' },
      { en: 'wash', es: 'lavar', sounds: 'uásh', ipa: 'wɑʃ', ex: 'He washes the dishes after dinner.', exEs: 'Él lava los platos después de cenar.', notes: 'Termina en -sh → washes.' },
      { en: 'fix', es: 'arreglar, reparar', sounds: 'fiks', ipa: 'fɪks', ex: 'My dad fixes cars.', exEs: 'Mi papá arregla carros.', notes: 'Termina en -x → fixes.' },
      { en: 'go', es: 'ir', sounds: 'góu', ipa: 'ɡoʊ', ex: 'The bus goes downtown.', exEs: 'El bus va al centro.', notes: 'Termina en -o → goes /ɡoʊz/.' },
      { en: 'do', es: 'hacer', sounds: 'dú', ipa: 'du', ex: 'She does her homework every day.', exEs: 'Ella hace su tarea todos los días.', notes: 'does se pronuncia /dʌz/, no "dóus".' },
      { en: 'study', es: 'estudiar', sounds: 'STÁdi', ipa: 'ˈstʌdi', ex: 'My sister studies medicine.', exEs: 'Mi hermana estudia medicina.', notes: 'consonante + y → studies.' },
      { en: 'try', es: 'intentar; probar', sounds: 'trái', ipa: 'traɪ', ex: 'He always tries his best.', exEs: 'Él siempre da lo mejor de sí.', notes: 'consonante + y → tries.' },
      { en: 'play', es: 'jugar; tocar (un instrumento)', sounds: 'pléi', ipa: 'pleɪ', ex: 'Ana plays the guitar.', exEs: 'Ana toca la guitarra.', notes: 'vocal + y → plays.' },
      { en: 'buy', es: 'comprar', sounds: 'bái', ipa: 'baɪ', ex: 'He buys bread every morning.', exEs: 'Él compra pan todas las mañanas.', notes: 'vocal + y → buys. Suena igual que bye.' },
      { en: 'have', es: 'tener', sounds: 'jav', ipa: 'hæv', ex: 'She has a new job.', exEs: 'Ella tiene un trabajo nuevo.', notes: 'Irregular: he/she/it has /hæz/. "She haves" no existe.' }
    ] },
    { type: 'pron', title: '4. Escucha y fíjate en la sílaba extra de -es', html: `<p>Cuando el verbo termina en -s, -sh, -ch, -x o -z, la forma con -es tiene una sílaba más. Cuenta las sílabas mientras escuchas.</p>`,
      items: [{ en: 'watch, watches', ipa: 'wɑtʃ · ˈwɑtʃɪz' }, { en: 'wash, washes', ipa: 'wɑʃ · ˈwɑʃɪz' }, { en: 'fix, fixes', ipa: 'fɪks · ˈfɪksɪz' }, { en: 'study, studies', ipa: 'ˈstʌdi · ˈstʌdiz' }] },
    { type: 'secrets', items: [
      { t: 'Dice/does no rima con goes', d: 'goes se pronuncia /ɡoʊz/, pero does es /dʌz/ y says es /sɛz/. Son las dos sorpresas de pronunciación de esta unidad.' },
      { t: 'Una sola -s por oración', d: 'Si el verbo ya lleva -s, no la pongas también en otras palabras: She likes music (no "She likes musics"). Y en preguntas y negativas la -s pasa a does: lo verás en A1-004.' },
      { t: 'El error número uno de los exámenes', d: 'Olvidar la -s con he/she/it es el error más frecuente en los exámenes de nivel A1 y A2, incluso en estudiantes avanzados. Revisa cada he/she/it al terminar de escribir.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: hablando de la familia', lines: [
      { who: 'Kate', en: 'What does your sister do?', es: '¿A qué se dedica tu hermana?' },
      { who: 'You', en: 'She studies medicine. She goes to the university every day.', es: 'Estudia medicina. Va a la universidad todos los días.' },
      { who: 'Kate', en: 'Wow. And your brother?', es: 'Guau. ¿Y tu hermano?' },
      { who: 'You', en: 'He fixes computers. He has a small shop.', es: 'Arregla computadoras. Tiene una tiendita.' },
      { who: 'Kate', en: 'My brother plays the drums in a band!', es: '¡Mi hermano toca la batería en una banda!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'He ___ TV every night.', options: ['watchs', 'watches', 'watch'], answer: 1, explain: 'watch termina en -ch → watches.' },
    { type: 'mc', q: 'My sister ___ medicine.', options: ['studys', 'studies', 'study'], answer: 1, explain: 'consonante + y → -ies: studies.' },
    { type: 'mc', q: 'Ana ___ the guitar.', options: ['plaies', 'plays', 'playes'], answer: 1, explain: 'vocal + y → solo -s: plays.' },
    { type: 'fill', q: 'She ___ (have) two children.', answers: ['has'], explain: 'have es irregular: has.' },
    { type: 'fill', q: 'The bus ___ (go) downtown.', answers: ['goes'], explain: '-o → -es: goes.' },
    { type: 'fill', q: 'My dad ___ (fix) cars.', answers: ['fixes'], explain: '-x → -es: fixes.' },
    { type: 'match', pairs: [['wash', 'washes'], ['try', 'tries'], ['buy', 'buys'], ['do', 'does']], explain: '-sh → -es · consonante + y → -ies · vocal + y → -s · -o → -es.' },
    { type: 'fix', q: 'Corrige: "She haves a cat."', answers: ['She has a cat', 'She has a cat.'], explain: 'have → has.' },
    { type: 'mc', q: '¿Qué sujeto NO lleva -s en el verbo?', options: ['My mother', 'People', 'Everybody'], answer: 1, explain: 'people es plural (they): people like.' },
    { type: 'speak', say: 'She watches TV. He fixes cars. My sister studies medicine.', es: 'Ella ve televisión. Él arregla carros. Mi hermana estudia medicina.' }
  ],
  test: [
    { type: 'mc', q: 'He ___ the dishes.', options: ['washs', 'washes', 'washies'], answer: 1, explain: '-sh → -es.' },
    { type: 'mc', q: 'She ___ her best.', options: ['trys', 'tries', 'tryes'], answer: 1, explain: 'consonante + y → -ies.' },
    { type: 'mc', q: 'He ___ bread every morning.', options: ['buys', 'buies', 'buyes'], answer: 0, explain: 'vocal + y → -s.' },
    { type: 'mc', q: 'My parents ___ in Cusco.', options: ['lives', 'live', 'livs'], answer: 1, explain: 'my parents = they → sin -s.' },
    { type: 'fill', q: 'She ___ (do) yoga on Sundays.', answers: ['does'], explain: 'do → does.' },
    { type: 'fill', q: 'It ___ (rain) a lot in April.', answers: ['rains'], explain: 'Regla general: + s.' },
    { type: 'fill', q: 'Everybody ___ (like) the new teacher.', answers: ['likes'], explain: 'everybody es singular: likes.' },
    { type: 'fix', q: 'Corrige: "My brother play soccer."', answers: ['My brother plays soccer', 'My brother plays soccer.'], explain: 'my brother = he → plays.' },
    { type: 'fix', q: 'Corrige: "She studys English."', answers: ['She studies English', 'She studies English.'], explain: 'studies.' },
    { type: 'translate', dir: 'es-en', q: 'Ella tiene un trabajo nuevo.', answers: ['She has a new job', 'She has a new job.'], explain: 'has + adjetivo antes del sustantivo: a new job.' },
    { type: 'translate', dir: 'es-en', q: 'Mi papá ve televisión de noche.', answers: ['My dad watches TV at night', 'My father watches TV at night', 'My dad watches television at night', 'My father watches television at night'], explain: 'watches TV at night.' }
  ],
  summary: {
    rules: ['he / she / it (y todo sujeto singular) + verbo + -s.', '-s, -sh, -ch, -x, -z, -o → -es.', 'consonante + y → -ies; vocal + y → -s.', 'have → has; be → is.'],
    avoid: ['Olvidar la -s: "She work".', '"studys", "plaies", "haves".', 'Poner -s con sujetos plurales: "People likes".'],
    remember: 'Al revisar un texto, busca cada he, she, it y sujeto singular y comprueba su -s.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Present simple: spelling of third person', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-simple-i-work' },
    { name: 'British Council LearnEnglish — Present simple', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-simple' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Reglas ortográficas contrastadas con Cambridge Grammar y British Council. Transcripciones según la convención americana estándar (clave de Oxford); pendientes de contraste entrada por entrada.'
};
