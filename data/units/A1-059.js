export default {
  id: 'A1-059',
  objective: 'Reconocer y producir las formas débiles de of, a, and (y otras palabras pequeñas) para entender el inglés hablado real y sonar más natural.',
  learn: [
    'Qué es una forma débil: las palabras gramaticales se reducen a la schwa /ə/.',
    'of → /əv/ o /ə/; a → /ə/; and → /ən/ o /n/.',
    'Otras formas débiles frecuentes: to /tə/, for /fər/, can /kən/, some /səm/.',
    'Cuándo se usa la forma fuerte: al final de la frase o cuando la enfatizas.'
  ],
  realLife: 'Es la razón número uno por la que "entiendes cuando lees pero no cuando escuchas". Si conoces las formas débiles, las frases rápidas dejan de ser un misterio.',
  prereq: ['A0-008 The Schwa /ə/', 'A1-055 A Cup Of, A Piece Of'],
  sections: [
    { type: 'text', title: '1. Palabras fuertes y palabras débiles', html: `
<p>En inglés, las palabras que llevan el significado (sustantivos, verbos, adjetivos) se dicen con fuerza. Las palabras "de pegamento" (artículos, preposiciones, conjunciones, auxiliares) se <b>reducen</b> y su vocal se convierte casi siempre en la <b>schwa /ə/</b>, el sonido relajado que viste en A0-008.</p>
<p>Ejemplo: <i>a cup of tea and a piece of cake</i></p>
<p>Escrito parece que tiene 10 palabras iguales de importantes. Hablado suena así: <b>ə KÁ-pə TÍ ən ə PÍ-səv KÉIK</b>. Solo <b>cup, tea, piece, cake</b> se oyen con claridad.</p>` },
    { type: 'grammar', title: '2. Las tres estrellas: of, a, and', html: `
<table class="t"><tr><th>Palabra</th><th>Fuerte</th><th>Débil</th><th>Ejemplo hablado</th></tr>
<tr><td><b>of</b></td><td>/ʌv/</td><td>/əv/, ante consonante a veces /ə/</td><td>a lot of time → "a-LÁ-rə TÁIM"</td></tr>
<tr><td><b>a</b></td><td>/eɪ/</td><td>/ə/</td><td>a banana → "ə ba-NÁ-na"</td></tr>
<tr><td><b>and</b></td><td>/ænd/</td><td>/ən/, /n/</td><td>rock and roll → "rock 'n' roll"; fish and chips → "fish 'n' chips"</td></tr></table>
<p>La forma fuerte /eɪ/ de <i>a</i> casi solo aparece cuando la deletreas o la enfatizas: <i>I said A book, not THE book.</i></p>` },
    { type: 'grammar', title: '3. Otras formas débiles que ya usas', html: `
<table class="t"><tr><th>Palabra</th><th>Débil</th><th>Ejemplo</th></tr>
<tr><td>to</td><td>/tə/</td><td>I want <b>to</b> go → "ai WÁNT tə GÓU"</td></tr>
<tr><td>for</td><td>/fər/</td><td>a table <b>for</b> two → "ə TÉI-bəl fər TÚ"</td></tr>
<tr><td>can</td><td>/kən/</td><td>I <b>can</b> swim → "ai kən SWÍM" (lo verás en A1-062)</td></tr>
<tr><td>some</td><td>/səm/</td><td><b>some</b> water → "səm WÁ-rer"</td></tr>
<tr><td>the</td><td>/ðə/</td><td><b>the</b> menu → "ðə MÉN-yu"</td></tr>
<tr><td>are</td><td>/ər/</td><td>Where <b>are</b> you from? → "WÉR ər yu FRÓM"</td></tr></table>
<p><b>¡Ojo con el final!</b> Al final de una frase la palabra vuelve a su forma fuerte: <i>What are you looking <b>at</b>?</i> /æt/ · <i>Where are you <b>from</b>?</i> /frʌm/ · <i>Yes, I <b>can</b>.</i> /kæn/.</p>` },
    { type: 'vocab', title: '4. Expresiones con formas débiles', items: [
      { en: 'a lot of', es: 'mucho, muchos', sounds: 'a-LÁ-rov', ipa: 'ə ˈlɑt əv', ex: 'I have a lot of work.', exEs: 'Tengo mucho trabajo.', notes: 'Informal escrito: "a lotta".' },
      { en: 'a cup of tea', es: 'una taza de té', sounds: 'a-KÁ-pa TÍ', ipa: 'ə ˈkʌp ə ˈti', ex: 'Would you like a cup of tea?', exEs: '¿Quieres una taza de té?', notes: 'UK informal: a cuppa.' },
      { en: 'fish and chips', es: 'pescado con papas fritas', sounds: 'FÍSH-en CHÍPS', ipa: 'ˈfɪʃ ən ˈtʃɪps', ex: 'Fish and chips is a British classic.', exEs: 'El fish and chips es un clásico británico.', notes: 'and → /ən/.' },
      { en: 'salt and pepper', es: 'sal y pimienta', sounds: 'SÓLT-en PÉ-per', ipa: 'ˈsɔlt ən ˈpɛpər', ex: 'Can you pass the salt and pepper?', exEs: '¿Me pasas la sal y la pimienta?', notes: 'Orden fijo en inglés.' },
      { en: 'bread and butter', es: 'pan con mantequilla', sounds: 'BRÉD-en BÁ-rer', ipa: 'ˈbrɛd ən ˈbʌtər', ex: "I'd like bread and butter.", exEs: 'Quisiera pan con mantequilla.', notes: 'También "el sustento" en sentido figurado.' },
      { en: 'black and white', es: 'blanco y negro', sounds: 'BLÆK-en WÁIT', ipa: 'ˈblæk ən ˈwaɪt', ex: 'An old black and white movie.', exEs: 'Una película antigua en blanco y negro.', notes: 'El orden es al revés que en español.' },
      { en: 'a piece of cake', es: 'un pedazo de torta / pan comido', sounds: 'a-PÍ-səv KÉIK', ipa: 'ə ˈpis əv ˈkeɪk', ex: "The test? It's a piece of cake.", exEs: '¿El examen? Es pan comido.', notes: 'Visto en A1-055.' },
      { en: 'kind of', es: 'más o menos, algo', sounds: 'KÁIN-də', ipa: 'ˈkaɪnd əv', ex: "I'm kind of tired.", exEs: 'Estoy algo cansado.', notes: 'Informal escrito: "kinda".' },
      { en: 'a glass of water', es: 'un vaso de agua', sounds: 'a-GLÆ-səv WÁ-rer', ipa: 'ə ˈɡlæs əv ˈwɔtər', ex: 'A glass of water, please.', exEs: 'Un vaso de agua, por favor.', notes: 'glass + of se unen.' },
      { en: 'want to', es: 'querer (hacer algo)', sounds: 'WÁN-tə', ipa: 'ˈwɑnt tə', ex: 'I want to go home.', exEs: 'Quiero ir a casa.', notes: 'Informal: "wanna".' },
      { en: 'for you', es: 'para ti', sounds: 'fər YÚ', ipa: 'fər ˈju', ex: 'This is for you.', exEs: 'Esto es para ti.', notes: 'for → /fər/.' },
      { en: 'up and down', es: 'arriba y abajo', sounds: 'ÁP-en DÁUN', ipa: 'ˈʌp ən ˈdaʊn', ex: 'He walks up and down.', exEs: 'Camina de arriba abajo.', notes: 'Pareja fija con and débil.' }
    ] },
    { type: 'pron', title: '5. Escucha: débil en medio, fuerte al final', html: `<p>Compara las dos frases de cada par. En la primera la palabra es débil; en la segunda, al final o enfatizada, es fuerte.</p>`,
      items: [{ en: 'Where are you from?', ipa: 'ˈwɛr ər ju ˈfrʌm' }, { en: 'I can swim.', ipa: 'aɪ kən ˈswɪm' }, { en: 'Yes, I can.', ipa: 'ˈjɛs aɪ ˈkæn' }, { en: 'What is it for?', ipa: 'ˈwʌt ˈɪz ɪt ˈfɔr' }, { en: 'a cup of coffee', ipa: 'ə ˈkʌp ə ˈkɔfi' }] },
    { type: 'secrets', items: [
      { t: 'Wanna, gonna, kinda, lotta', d: 'Son formas débiles escritas tal como suenan. Las verás en canciones y chats. Entiéndelas, pero en exámenes y correos formales escribe want to, going to, kind of, a lot of.' },
      { t: "Rock 'n' roll", d: "El 'n' de rock 'n' roll, fish 'n' chips o salt 'n' pepper es exactamente la forma débil de and." },
      { t: 'No hables "robot"', d: 'Si dices todas las palabras con la misma fuerza (A CUP OF TEA AND A…), se te entiende, pero suenas mecánico. Reducir las palabritas da ritmo inmediato.' },
      { t: 'Escucha el esqueleto', d: 'Para entender audio rápido, concéntrate en las palabras fuertes: cup… tea… piece… cake. El cerebro rellena el resto.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en la cafetería (marca las débiles)', lines: [
      { who: 'Barista', en: 'Hi! What can I get for you?', es: '¡Hola! ¿Qué te sirvo? (can /kən/, for /fər/)' },
      { who: 'You', en: "I'd like a cup of coffee and a piece of cake.", es: 'Quisiera una taza de café y un pedazo de torta. (a /ə/, of /ə/, and /ən/)' },
      { who: 'Barista', en: 'Sure. For here or to go?', es: 'Claro. ¿Para tomar aquí o para llevar? (to /tə/)' },
      { who: 'You', en: 'For here. And some water, please.', es: 'Para aquí. Y agua, por favor. (some /səm/)' },
      { who: 'Barista', en: 'Here you are. Lots of milk in the coffee?', es: 'Aquí tienes. ¿Mucha leche en el café? (of /ə/)' },
      { who: 'You', en: 'Just a little. Thanks a lot!', es: 'Solo un poco. ¡Muchas gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'En "a cup of tea", la palabra "of" suena…', options: ['/ɔf/ como "of" en español', '/əv/ o /ə/, muy débil', '/ʌv/ con fuerza'], answer: 1, explain: 'of en medio de frase es débil.' },
    { type: 'mc', q: '¿Qué palabras se oyen con claridad en "a glass of water and a sandwich"?', options: ['a, of, and', 'glass, water, sandwich', 'todas por igual'], answer: 1, explain: 'Las palabras de contenido son fuertes.' },
    { type: 'mc', q: 'El sonido más común de las formas débiles es…', options: ['/æ/', '/ə/ (schwa)', '/i/'], answer: 1, explain: 'La schwa.' },
    { type: 'listen', say: 'fish and chips', options: ['fish and chips', 'fish or chips', 'fish with chips'], answer: 0, explain: "and → /ən/: fish 'n' chips." },
    { type: 'listen', say: 'a lot of people', options: ['a lot of people', 'a lot people', 'a lotta pupil'], answer: 0, explain: 'of casi desaparece pero está ahí.' },
    { type: 'mc', q: '"Where are you from?" ¿Cómo suena "from" aquí?', options: ['Fuerte /frʌm/, porque está al final', 'Débil /frəm/', 'No se pronuncia'], answer: 0, explain: 'Al final de la frase, forma fuerte.' },
    { type: 'match', pairs: [['wanna', 'want to'], ['kinda', 'kind of'], ['lotta', 'lot of'], ["'n'", 'and']], explain: 'Formas débiles escritas.' },
    { type: 'fill', q: "Rock '__' roll (palabra completa)", answers: ['and'], explain: "'n' = and." },
    { type: 'listen-type', say: 'a cup of tea', answers: ['a cup of tea'], explain: 'Escríbelo completo aunque "of" suene /ə/.' },
    { type: 'speak', say: "I'd like a cup of coffee and a piece of cake.", es: 'Reduce a, of y and. Solo cup, coffee, piece, cake con fuerza.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es una palabra de contenido (normalmente fuerte)?', options: ['of', 'and', 'water'], answer: 2, explain: 'Sustantivo = contenido.' },
    { type: 'mc', q: 'Forma débil de "and":', options: ['/ænd/', '/ən/', '/and/'], answer: 1, explain: '/ən/ o /n/.' },
    { type: 'mc', q: 'Forma débil de "to" en "I want to go":', options: ['/tu/', '/tə/', '/tou/'], answer: 1, explain: '/tə/.' },
    { type: 'mc', q: '"Yes, I can." — ¿Cómo suena can?', options: ['Débil /kən/', 'Fuerte /kæn/', 'No se dice'], answer: 1, explain: 'Al final → forma fuerte.' },
    { type: 'mc', q: '¿Dónde NO usarías "wanna"?', options: ['En un chat con amigos', 'En una canción', 'En un correo formal'], answer: 2, explain: 'Formal → want to.' },
    { type: 'listen', say: 'salt and pepper', options: ['salt and pepper', 'salt or pepper', 'salted pepper'], answer: 0, explain: 'and débil /ən/.' },
    { type: 'listen', say: 'a piece of cake', options: ['a piece of cake', 'a piece cake', 'peace of cake'], answer: 0, explain: 'of /əv/.' },
    { type: 'listen-type', say: 'a glass of water', answers: ['a glass of water'], explain: 'of y a son débiles pero se escriben.' },
    { type: 'listen-type', say: 'bread and butter', answers: ['bread and butter'], explain: "and → 'n'." },
    { type: 'fill', q: '"kinda" = kind ___', answers: ['of'], explain: 'kind of.' }
  ],
  summary: {
    rules: ['Las palabras pequeñas se reducen a /ə/ en medio de la frase.', 'of /əv, ə/ · a /ə/ · and /ən, n/ · to /tə/ · for /fər/.', 'Al final de la frase o con énfasis: forma fuerte.', 'Escucha primero las palabras de contenido.'],
    avoid: ['Decir todas las palabras con la misma fuerza.', 'Escribir wanna/gonna en textos formales.', 'Omitir of o and al escribir lo que oyes.'],
    remember: 'Las palabras pequeñas se susurran; las importantes se dicen fuerte.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — of (strong and weak forms)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/of' },
    { name: 'Oxford Learner\'s Dictionaries — and (strong and weak forms)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/and' },
    { name: 'Cambridge Dictionary — Pronunciation: weak forms (a, an, the)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the' }
  ],
  verification: 'Formas fuertes y débiles de of, and, a, to, for, can según las entradas de Oxford (clave americana). Transcripciones de frases pendientes de contraste entrada por entrada.'
};
