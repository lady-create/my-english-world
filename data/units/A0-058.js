export default {
  id: 'A0-058',
  objective: 'Describir el aspecto físico y la personalidad de una persona con TO BE y con have/has (pelo y ojos).',
  learn: ['Altura, cuerpo y edad con to be: She\'s tall and young.', 'Pelo y ojos con have / has: He has short black hair.', 'Orden de adjetivos del pelo: long straight brown hair.', 'Adjetivos de personalidad básicos.', 'Cómo describir con tacto.'],
  realLife: 'Describir a alguien sirve para encontrar a una persona en el aeropuerto, hablar de tu familia o contar cómo es tu nueva compañera de trabajo.',
  prereq: ['A0-057 Very, Really, Quite'],
  sections: [
    { type: 'grammar', title: '1. to be o have', html: `
<table class="t"><tr><th>to be + adjetivo</th><th>have / has + adjetivo + sustantivo</th></tr>
<tr><td>She <b>is</b> tall.</td><td>She <b>has</b> long hair.</td></tr>
<tr><td>He <b>is</b> young.</td><td>He <b>has</b> blue eyes.</td></tr>
<tr><td>They <b>are</b> friendly.</td><td>They <b>have</b> brown eyes.</td></tr></table>
<p><b>has</b> con he / she / it; <b>have</b> con I / you / we / they. (El verbo have completo lo verás en A1.)</p>
<p><b>hair</b> es incontable: <i>She has long hair</i> (no "a long hair", no "long hairs").</p>` },
    { type: 'grammar', title: '2. El pelo: orden', html: `
<p>Largo → forma → color + hair: <i>long <b>straight</b> brown hair</i> (pelo castaño largo y lacio), <i>short <b>curly</b> black hair</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario: aspecto', items: [
      { en: 'hair', es: 'pelo, cabello', sounds: 'jer', ipa: 'hɛr', ex: 'She has long hair.', exEs: 'Tiene el pelo largo.', notes: 'Incontable.' },
      { en: 'eyes', es: 'ojos', sounds: 'áiz', ipa: 'aɪz', ex: 'He has green eyes.', exEs: 'Tiene ojos verdes.', notes: '' },
      { en: 'straight', es: 'lacio; recto', sounds: 'stréit', ipa: 'streɪt', ex: 'straight hair', exEs: 'pelo lacio', notes: 'gh no suena.' },
      { en: 'curly', es: 'rizado, crespo', sounds: 'KÉR-li', ipa: 'ˈkərli', ex: 'curly hair', exEs: 'pelo rizado', notes: 'Ondulado = wavy.' },
      { en: 'blond', es: 'rubio/a', sounds: 'bland', ipa: 'blɑnd', ex: 'blond hair', exEs: 'pelo rubio', notes: 'Para mujeres a veces blonde.' },
      { en: 'slim', es: 'delgado/a', sounds: 'slim', ipa: 'slɪm', ex: "She's tall and slim.", exEs: 'Es alta y delgada.', notes: 'Más amable que thin; skinny puede sonar negativo.' },
      { en: 'beard', es: 'barba', sounds: 'bierd', ipa: 'bɪrd', ex: 'He has a beard.', exEs: 'Tiene barba.', notes: 'Contable: a beard.' },
      { en: 'glasses', es: 'lentes', sounds: 'GLÆ-sis', ipa: 'ˈɡlæsɪz', ex: 'She wears glasses.', exEs: 'Usa lentes.', notes: '' }
    ] },
    { type: 'vocab', title: '4. Vocabulario: personalidad', items: [
      { en: 'kind', es: 'amable, bondadoso/a', sounds: 'káind', ipa: 'kaɪnd', ex: 'My grandma is very kind.', exEs: 'Mi abuela es muy buena.', notes: '' },
      { en: 'funny', es: 'gracioso/a, divertido/a', sounds: 'FÁ-ni', ipa: 'ˈfʌni', ex: 'He is so funny!', exEs: '¡Es tan gracioso!', notes: '' },
      { en: 'shy', es: 'tímido/a', sounds: 'shái', ipa: 'ʃaɪ', ex: "She's a bit shy.", exEs: 'Es un poco tímida.', notes: '' },
      { en: 'smart', es: 'inteligente', sounds: 'smart', ipa: 'smɑrt', ex: 'a smart student', exEs: 'una estudiante inteligente', notes: 'En el Reino Unido también "elegante".' },
      { en: 'lazy', es: 'perezoso/a, flojo/a', sounds: 'LÉI-zi', ipa: 'ˈleɪzi', ex: 'My cat is lazy.', exEs: 'Mi gato es flojo.', notes: '' },
      { en: 'hardworking', es: 'trabajador/a', sounds: 'jard-UÉR-king', ipa: 'ˌhɑrdˈwərkɪŋ', ex: "She's very hardworking.", exEs: 'Es muy trabajadora.', notes: '' }
    ] },
    { type: 'pron', title: '5. hair / here / her', html: `<p>Escucha la diferencia: <b>hair</b> /hɛr/, <b>here</b> /hɪr/, <b>her</b> /hər/.</p>`,
      items: [{ en: 'hair', ipa: 'hɛr' }, { en: 'here', ipa: 'hɪr' }, { en: 'her', ipa: 'hər' }, { en: 'beard', ipa: 'bɪrd' }] },
    { type: 'secrets', items: [
      { t: 'Con tacto', d: 'En inglés se evita fat (gordo) al describir a alguien: suena ofensivo. Se prefieren expresiones neutras o simplemente no mencionarlo.' },
      { t: 'What does she look like?', d: 'Para preguntar por el aspecto: What does she look like? Para la personalidad: What is she like? Lo verás en A1.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en el aeropuerto', lines: [
      { who: 'Jordan', en: "My friend Mia is here, but I don't see her.", es: 'Mi amiga Mia está aquí, pero no la veo.' },
      { who: 'Guard', en: 'What does she look like?', es: '¿Cómo es físicamente?' },
      { who: 'Jordan', en: "She's tall and slim. She has long curly black hair.", es: 'Es alta y delgada. Tiene el pelo largo, rizado y negro.' },
      { who: 'Guard', en: 'Does she have glasses?', es: '¿Tiene lentes?' },
      { who: 'Jordan', en: 'Yes! Oh, there she is!', es: '¡Sí! ¡Ah, ahí está!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ blue eyes.', options: ['is', 'has', 'have'], answer: 1, explain: 'she + has.' },
    { type: 'mc', q: 'He ___ tall.', options: ['is', 'has'], answer: 0, explain: 'Altura con to be.' },
    { type: 'mc', q: '"Tiene el pelo largo" →', options: ['She has a long hair.', 'She has long hair.', 'She has long hairs.'], answer: 1, explain: 'hair incontable.' },
    { type: 'match', pairs: [['shy', 'tímido'], ['funny', 'gracioso'], ['lazy', 'flojo'], ['kind', 'amable']], explain: 'Personalidad.' },
    { type: 'listen', say: 'She has straight hair', options: ['She has straight hair', 'She has street hair', 'She is straight here'], answer: 0, explain: 'straight hair.' },
    { type: 'order', words: ['hair', 'long', 'He', 'has', 'black'], answer: 'He has long black hair', explain: 'largo + color + hair.' },
    { type: 'write', q: 'Describe a una persona de tu familia (3 frases: aspecto y personalidad).', model: 'My sister is young and slim. She has short curly brown hair. She is very funny and kind.', checklist: ['¿to be para altura/personalidad?', '¿has para pelo/ojos?', '¿hair sin a ni s?'] }
  ],
  test: [
    { type: 'mc', q: 'They ___ brown eyes.', options: ['has', 'have', 'are'], answer: 1, explain: 'they + have.' },
    { type: 'mc', q: '"pelo rizado" →', options: ['straight hair', 'curly hair', 'curvy hair'], answer: 1, explain: 'curly.' },
    { type: 'mc', q: '"Es tímido" →', options: ["He's shy.", 'He has shy.', "He's shame."], answer: 0, explain: "He's shy." },
    { type: 'mc', q: 'Orden natural:', options: ['brown long straight hair', 'long straight brown hair', 'straight brown long hair'], answer: 1, explain: 'largo → forma → color.' },
    { type: 'mc', q: '"smart" en EE. UU. significa…', options: ['elegante', 'inteligente', 'pequeño'], answer: 1, explain: 'inteligente.' },
    { type: 'listen', say: 'He has a beard', options: ['He has a beard', 'He has a bird', 'He has a bead'], answer: 0, explain: 'beard /bɪrd/.' },
    { type: 'listen', say: "She's very hardworking", options: ["She's very hardworking", "She's very hard", "She's barely working"], answer: 0, explain: 'hardworking.' },
    { type: 'fill', q: 'My dad ___ glasses. (tiene)', answers: ['has'], explain: 'he → has.' },
    { type: 'translate', dir: 'es-en', q: 'Es alta y delgada.', answers: ["She's tall and slim", "She's tall and slim.", 'She is tall and slim', 'She is tall and slim.', "She's tall and thin.", 'She is tall and thin.'], explain: 'tall and slim.' },
    { type: 'translate', dir: 'es-en', q: 'Tiene ojos verdes.', answers: ['She has green eyes', 'She has green eyes.', 'He has green eyes', 'He has green eyes.', "She's got green eyes.", "He's got green eyes."], explain: 'has green eyes.' }
  ],
  summary: { rules: ['Altura, cuerpo, edad, carácter: to be.', 'Pelo, ojos, barba: have/has.', 'hair incontable.'], avoid: ['"She is long hair".', '"a long hair".'], remember: 'he/she/it has; I/you/we/they have.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras y vocabulario estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
