export default {
  id: 'A1-043',
  objective: 'Usar some y any con sustantivos plurales e incontables: some en afirmativas y ofrecimientos, any en negativas y preguntas.',
  learn: [
    'La regla básica: some (afirmativa) / any (negativa y pregunta).',
    'Las excepciones: some en ofrecimientos y peticiones (Would you like some tea?).',
    'any en afirmativa = cualquiera (Any day is fine).',
    'Los compuestos: something, anything, someone, anyone.'
  ],
  realLife: 'Para hacer la lista de compras, ofrecer algo a una visita, pedir algo en una tienda o decir que no tienes algo.',
  prereq: ['A1-042 There Is / There Are: Negative and Questions'],
  sections: [
    { type: 'grammar', title: '1. La regla básica', html: `
<p><i>some</i> y <i>any</i> indican una cantidad indefinida ("algo de", "unos"). Van con <b>plurales</b> y con <b>incontables</b>:</p>
<table class="t"><tr><th></th><th>Plural</th><th>Incontable</th></tr>
<tr><td>Afirmativa → <b>some</b></td><td>There are some apples.</td><td>I have some money.</td></tr>
<tr><td>Negativa → <b>any</b></td><td>There aren't any apples.</td><td>I don't have any money.</td></tr>
<tr><td>Pregunta → <b>any</b></td><td>Are there any apples?</td><td>Do you have any money?</td></tr></table>
<p>Con singulares contables se usa <i>a/an</i>: <i>There's an apple.</i> (no "some apple").</p>
<p>A menudo en español no se traduce: <i>I have some money</i> = "Tengo dinero"; <i>I don't have any money</i> = "No tengo dinero".</p>` },
    { type: 'grammar', title: '2. Excepciones importantes', html: `
<ul><li><b>Ofrecimientos y peticiones → some</b>, aunque sea pregunta, porque esperas un "sí": <i>Would you like <b>some</b> coffee?</i> · <i>Can I have <b>some</b> water, please?</i></li>
<li><b>any en afirmativa = "cualquier"</b>: <i><b>Any</b> day is fine for me.</i> (Cualquier día me viene bien.) · <i>You can sit <b>anywhere</b>.</i></li></ul>
<h3>Compuestos</h3>
<table class="t"><tr><th></th><th>some-</th><th>any-</th><th>no-</th></tr>
<tr><td>cosa</td><td>something</td><td>anything</td><td>nothing</td></tr>
<tr><td>persona</td><td>someone / somebody</td><td>anyone / anybody</td><td>no one / nobody</td></tr>
<tr><td>lugar</td><td>somewhere</td><td>anywhere</td><td>nowhere</td></tr></table>
<p><i>I need <b>something</b>.</i> · <i>I don't need <b>anything</b>.</i> = <i>I need <b>nothing</b>.</i> · <i>Is <b>anyone</b> here?</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'some', es: 'algo de, unos, unas', sounds: 'sam', ipa: 'sʌm', ex: 'I have some questions.', exEs: 'Tengo unas preguntas.', notes: 'Al hablar suele ser débil: /səm/.' },
      { en: 'any', es: 'ningún, algún (neg./preg.); cualquier', sounds: 'É-ni', ipa: 'ˈɛni', ex: "I don't have any cash.", exEs: 'No tengo efectivo.', notes: 'Se pronuncia "É-ni", no "Á-ni".' },
      { en: 'cash', es: 'efectivo, dinero en efectivo', sounds: 'kash', ipa: 'kæʃ', ex: 'Do you have any cash?', exEs: '¿Tienes efectivo?', notes: 'Incontable.' },
      { en: 'something', es: 'algo', sounds: 'SÁM-zing', ipa: 'ˈsʌmˌθɪŋ', ex: 'I want something to drink.', exEs: 'Quiero algo de tomar.', notes: 'Afirmativas y ofrecimientos.' },
      { en: 'anything', es: 'nada (neg.); algo (preg.)', sounds: 'É-ni-zing', ipa: 'ˈɛniˌθɪŋ', ex: 'Do you need anything?', exEs: '¿Necesitas algo?', notes: "I don't need anything = no necesito nada." },
      { en: 'nothing', es: 'nada', sounds: 'NÁ-zing', ipa: 'ˈnʌθɪŋ', ex: "There's nothing in the fridge.", exEs: 'No hay nada en la refrigeradora.', notes: 'Con verbo afirmativo.' },
      { en: 'someone', es: 'alguien', sounds: 'SÁM-uan', ipa: 'ˈsʌmˌwʌn', ex: "There's someone at the door.", exEs: 'Hay alguien en la puerta.', notes: '= somebody.' },
      { en: 'anyone', es: 'alguien (preg.); nadie (neg.)', sounds: 'É-ni-uan', ipa: 'ˈɛniˌwʌn', ex: 'Is anyone here?', exEs: '¿Hay alguien aquí?', notes: '= anybody.' },
      { en: 'Would you like some…?', es: '¿Quieres un poco de…?', sounds: 'uud iu LÁIK sam', ipa: 'wʊd jə ˈlaɪk səm', ex: 'Would you like some tea?', exEs: '¿Quieres un poco de té?', notes: 'Ofrecimiento → some.' },
      { en: 'apples', es: 'manzanas', sounds: 'Á-pelz', ipa: 'ˈæpəlz', ex: 'We need some apples.', exEs: 'Necesitamos manzanas.', notes: 'an apple (vocal).' }
    ] },
    { type: 'pron', title: '4. Formas débiles', html: `<p><i>some</i> delante de un sustantivo suele sonar débil: /səm/. <i>any</i> es /ˈɛni/, siempre con "e".</p>`,
      items: [{ en: 'I have some questions.', ipa: 'aɪ hæv səm ˈkwɛstʃənz' }, { en: "I don't have any cash.", ipa: 'aɪ ˈdoʊnt hæv ˈɛni ˈkæʃ' }, { en: 'Would you like some tea?', ipa: 'wʊd jə ˈlaɪk səm ˈti' }, { en: 'Is anyone here?', ipa: 'ɪz ˈɛniˌwʌn ˈhɪr' }] },
    { type: 'secrets', items: [
      { t: 'La prueba del "sí esperado"', d: 'Si esperas un "sí" (ofreces o pides), usa some incluso en pregunta. Si preguntas de verdad sin saber la respuesta, usa any.' },
      { t: 'Nothing vs. not anything', d: 'Las dos son correctas: I have nothing / I don\'t have anything. Lo que no se puede es "I don\'t have nothing" en el inglés estándar.' },
      { t: 'any ≠ "ninguno" siempre', d: 'any solo significa "ninguno" acompañado de not. Solo y en afirmativa significa "cualquiera".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: preparando la cena', lines: [
      { who: 'Partner', en: 'Are there any eggs?', es: '¿Hay huevos?' },
      { who: 'You', en: "Yes, there are some eggs, but there isn't any milk.", es: 'Sí, hay unos huevos, pero no hay leche.' },
      { who: 'Partner', en: 'OK. Do we need anything else?', es: 'Bueno. ¿Necesitamos algo más?' },
      { who: 'You', en: 'Some bread and some apples.', es: 'Pan y manzanas.' },
      { who: 'Partner', en: "I'm going to the store. Would you like some chocolate?", es: 'Voy a la tienda. ¿Quieres chocolate?' },
      { who: 'You', en: 'Yes, please! Any chocolate is fine.', es: '¡Sí, por favor! Cualquier chocolate está bien.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'There are ___ apples on the table.', options: ['some', 'any', 'a'], answer: 0, explain: 'Afirmativa → some.' },
    { type: 'mc', q: "I don't have ___ cash.", options: ['some', 'any', 'a'], answer: 1, explain: 'Negativa → any.' },
    { type: 'mc', q: 'Are there ___ eggs?', options: ['some', 'any', 'an'], answer: 1, explain: 'Pregunta → any.' },
    { type: 'mc', q: 'Would you like ___ tea?', options: ['some', 'any'], answer: 0, explain: 'Ofrecimiento → some.' },
    { type: 'fill', q: 'Do you need ___? (algo)', answers: ['anything'], explain: 'Pregunta → anything.' },
    { type: 'fill', q: "There's ___ at the door. (alguien)", answers: ['someone', 'somebody'], explain: 'someone.' },
    { type: 'match', pairs: [['something', 'algo'], ['nothing', 'nada'], ['someone', 'alguien'], ['anywhere', 'cualquier lugar']], explain: 'Compuestos.' },
    { type: 'fix', q: "Corrige: \"I don't have some money.\"", answers: ["I don't have any money", 'I do not have any money', 'I have no money'], explain: 'Negativa → any.' },
    { type: 'translate', dir: 'es-en', q: '¿Tienes efectivo?', answers: ['Do you have any cash?', 'Do you have cash?', 'Have you got any cash?'], explain: 'any en pregunta.' },
    { type: 'speak', say: "There are some eggs, but there isn't any milk. Would you like some tea?", es: 'Hay unos huevos, pero no hay leche. ¿Quieres té?' }
  ],
  test: [
    { type: 'mc', q: 'We need ___ bread.', options: ['some', 'any', 'a'], answer: 0, explain: 'Afirmativa.' },
    { type: 'mc', q: 'There isn\'t ___ sugar.', options: ['some', 'any'], answer: 1, explain: 'Negativa.' },
    { type: 'mc', q: 'Can I have ___ water, please?', options: ['some', 'any'], answer: 0, explain: 'Petición → some.' },
    { type: 'mc', q: '"Any day is fine" significa…', options: ['Ningún día está bien.', 'Cualquier día está bien.', 'Algún día está bien.'], answer: 1, explain: 'any = cualquier.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I don't need nothing.", "I don't need anything.", 'I need anything.'], answer: 1, explain: "not + anything." },
    { type: 'fill', q: "There's ___ in the fridge. It's empty. (nada)", answers: ['nothing'], explain: 'nothing.' },
    { type: 'fill', q: 'Is ___ here? (alguien)', answers: ['anyone', 'anybody'], explain: 'Pregunta → anyone.' },
    { type: 'fix', q: 'Corrige: "There are any good restaurants here."', answers: ['There are some good restaurants here'], explain: 'Afirmativa → some.' },
    { type: 'translate', dir: 'es-en', q: 'Quiero algo de tomar.', answers: ['I want something to drink', "I'd like something to drink", 'I would like something to drink'], explain: 'something to drink.' },
    { type: 'translate', dir: 'es-en', q: 'No necesito nada.', answers: ["I don't need anything", 'I need nothing', 'I do not need anything'], explain: "don't need anything / need nothing." }
  ],
  summary: {
    rules: ['some: afirmativas, ofrecimientos y peticiones.', 'any: negativas y preguntas; en afirmativa = cualquier.', 'Singular contable → a/an.', 'something/anything/nothing; someone/anyone/no one.'],
    avoid: ['"I don\'t have some…".', '"I don\'t need nothing".', '"some apple" (singular).'],
    remember: '¿Esperas un sí? some. ¿Negativa o duda? any.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Some and any', url: 'https://dictionary.cambridge.org/grammar/british-grammar/some-and-any' },
    { name: 'British Council LearnEnglish — Some and any', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/some-any' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
