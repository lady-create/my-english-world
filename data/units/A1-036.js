export default {
  id: 'A1-036',
  objective: 'Describir el aspecto físico de una persona: altura, complexión, pelo, ojos y rasgos, con be y have.',
  learn: [
    'Cuándo usar be (She is tall) y cuándo have (She has long hair).',
    'El orden de los adjetivos del pelo: long straight black hair.',
    'Que hair es incontable: She has brown hair (no "hairs").',
    'Cómo describir con tacto (a little overweight, slim).'
  ],
  realLife: 'Para describir a alguien que no conoce tu interlocutor, reconocer a una persona en el aeropuerto, describir a tu pareja o a un familiar, o en un informe de objetos perdidos.',
  prereq: ['A1-031 Have and Has', 'A0 Adjetivos y colores'],
  sections: [
    { type: 'grammar', title: '1. Be o have', html: `
<table class="t"><tr><th>Con BE (cómo es la persona)</th><th>Con HAVE (qué tiene)</th></tr>
<tr><td>She <b>is</b> tall / short / medium height.</td><td>She <b>has</b> long hair.</td></tr>
<tr><td>He <b>is</b> slim / thin / heavy / well-built.</td><td>He <b>has</b> blue eyes.</td></tr>
<tr><td>They <b>are</b> young / old / middle-aged.</td><td>He <b>has</b> a beard / a mustache.</td></tr>
<tr><td>She <b>is</b> pretty / beautiful / good-looking.</td><td>She <b>has</b> freckles / a nice smile.</td></tr></table>
<p><b>Truco:</b> si es un adjetivo solo → be. Si es una parte del cuerpo (pelo, ojos, barba) → have.</p>
<p>✗ <i>She has tall.</i> ✗ <i>He is blue eyes.</i></p>
<p><b>Preguntas:</b> <i>What does she look like?</i> = ¿Cómo es (físicamente)? · <i>What is she like?</i> = ¿Cómo es (de carácter)? · <i>How tall is he?</i> = ¿Cuánto mide?</p>` },
    { type: 'grammar', title: '2. El pelo y el orden de los adjetivos', html: `
<p><b>hair</b> (pelo de la cabeza) es <b>incontable</b>: sin <i>a</i> y sin -s. ✓ <i>She has long hair.</i> ✗ <i>She has a long hair / long hairs.</i> (<i>a hair</i> = un solo pelo.)</p>
<p><b>Orden:</b> longitud → estilo → color + hair</p>
<p><i>She has <b>long straight black</b> hair.</i> (pelo largo, lacio y negro)<br><i>He has <b>short curly brown</b> hair.</i> (pelo corto, rizado y castaño)</p>
<p><b>Colores del pelo:</b> black, brown (castaño), blond(e) (rubio), red (pelirrojo), gray (canoso; UK grey).<br><b>Estilos:</b> straight (lacio), wavy (ondulado), curly (rizado). <b>Sin pelo:</b> He is bald (calvo).</p>
<p><b>Con tacto:</b> <i>fat</i> puede sonar ofensivo. Prefiere <i>a little overweight</i>, <i>heavy</i> o <i>big</i>. <i>slim</i> (delgada) es más elogioso que <i>thin</i> o <i>skinny</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'tall', es: 'alto, alta', sounds: 'tól', ipa: 'tɔl', ex: 'My brother is very tall.', exEs: 'Mi hermano es muy alto.', notes: 'Para personas. high = alto para cosas (montañas, precios).' },
      { en: 'short', es: 'bajo, baja; corto', sounds: 'short', ipa: 'ʃɔrt', ex: "She's short and she has short hair.", exEs: 'Es baja y tiene el pelo corto.', notes: 'Dos significados: estatura y longitud.' },
      { en: 'slim', es: 'delgado, delgada (elogioso)', sounds: 'slim', ipa: 'slɪm', ex: 'Her mom is slim and elegant.', exEs: 'Su mamá es delgada y elegante.', notes: 'thin es neutro; skinny puede ser negativo.' },
      { en: 'long hair', es: 'pelo largo', sounds: 'long JÉR', ipa: 'ˈlɔŋ ˈhɛr', ex: 'She has long hair.', exEs: 'Tiene el pelo largo.', notes: 'hair incontable.' },
      { en: 'straight', es: 'lacio; recto', sounds: 'stréit', ipa: 'streɪt', ex: 'I have straight black hair.', exEs: 'Tengo el pelo lacio y negro.', notes: 'gh mudo.' },
      { en: 'curly', es: 'rizado, crespo', sounds: 'KÉR-li', ipa: 'ˈkɜrli', ex: 'My daughter has curly hair.', exEs: 'Mi hija tiene el pelo rizado.', notes: 'wavy = ondulado.' },
      { en: 'blond', es: 'rubio, rubia', sounds: 'blond', ipa: 'blɑnd', ex: 'He has blond hair.', exEs: 'Tiene el pelo rubio.', notes: 'blonde (con e) se usa a veces para mujeres.' },
      { en: 'eyes', es: 'ojos', sounds: 'áiz', ipa: 'aɪz', ex: 'She has big brown eyes.', exEs: 'Tiene ojos grandes y marrones.', notes: 'eye /aɪ/ suena como I.' },
      { en: 'beard', es: 'barba', sounds: 'bírd', ipa: 'bɪrd', ex: 'My dad has a gray beard.', exEs: 'Mi papá tiene barba canosa.', notes: 'mustache = bigote.' },
      { en: 'glasses', es: 'lentes', sounds: 'GLÁ-siz', ipa: 'ˈɡlæsɪz', ex: 'He wears glasses.', exEs: 'Usa lentes.', notes: 'wear glasses (no "use").' },
      { en: 'What does she look like?', es: '¿Cómo es ella (físicamente)?', sounds: 'uát daz shi LÚK laik', ipa: 'ˈwʌt dəz ʃi ˈlʊk ˌlaɪk', ex: 'What does your boyfriend look like?', exEs: '¿Cómo es tu novio físicamente?', notes: '≠ What is she like? (personalidad).' },
      { en: 'good-looking', es: 'guapo, atractivo', sounds: 'gud-LÚ-king', ipa: 'ˌɡʊdˈlʊkɪŋ', ex: 'He is very good-looking.', exEs: 'Es muy guapo.', notes: 'Para hombres y mujeres. handsome (hombres), pretty/beautiful (mujeres).' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p>Cuidado con <i>straight</i> /streɪt/ (sin "g") y <i>beard</i> /bɪrd/ (no "bird", que es /bɜrd/).</p>`,
      items: [{ en: 'She has long straight hair.', ipa: 'ʃi hæz ˈlɔŋ ˈstreɪt ˈhɛr' }, { en: "He's tall and slim.", ipa: 'hiz ˈtɔl ən ˈslɪm' }, { en: 'beard, bird', ipa: 'bɪrd · bɜrd' }, { en: 'What does she look like?', ipa: 'ˈwʌt dəz ʃi ˈlʊk ˌlaɪk' }] },
    { type: 'secrets', items: [
      { t: 'Pelo = hair, siempre en singular', d: '"Tiene el pelo largo" → She has long hair. Ni artículo ni -s. Si dices "hairs", el oyente imagina pelos sueltos.' },
      { t: 'Use glasses no', d: 'Con ropa, lentes y accesorios se usa wear: She wears glasses, he wears a hat.' },
      { t: 'Describir con amabilidad', d: 'En la cultura anglosajona se evita comentar el peso. Para describir a alguien neutralmente, céntrate en el pelo, los ojos, la altura y la ropa.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: recogiendo a alguien en el aeropuerto', lines: [
      { who: 'Friend', en: 'Can you pick up my cousin at the airport? I\'m working.', es: '¿Puedes recoger a mi primo en el aeropuerto? Estoy trabajando.' },
      { who: 'You', en: 'Sure! What does he look like?', es: '¡Claro! ¿Cómo es físicamente?' },
      { who: 'Friend', en: "He's tall and slim. He has short curly hair and a beard.", es: 'Es alto y delgado. Tiene el pelo corto y rizado, y barba.' },
      { who: 'You', en: 'Does he wear glasses?', es: '¿Usa lentes?' },
      { who: 'Friend', en: "Yes, he does. And he's wearing a red jacket today.", es: 'Sí. Y hoy lleva una casaca roja.' },
      { who: 'You', en: 'Perfect. I can find him!', es: 'Perfecto. ¡Lo puedo encontrar!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ tall.', options: ['has', 'is', 'have'], answer: 1, explain: 'Adjetivo solo → be.' },
    { type: 'mc', q: 'He ___ blue eyes.', options: ['is', 'has', 'are'], answer: 1, explain: 'Parte del cuerpo → have.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['She has long hairs.', 'She has a long hair.', 'She has long hair.'], answer: 2, explain: 'hair incontable.' },
    { type: 'mc', q: 'Orden correcto:', options: ['black long straight hair', 'long straight black hair', 'straight black long hair'], answer: 1, explain: 'longitud → estilo → color.' },
    { type: 'fill', q: 'My dad has a gray ___. (barba)', answers: ['beard'], explain: 'beard.' },
    { type: 'fill', q: 'He ___ glasses. (usa)', answers: ['wears'], explain: 'wear glasses.' },
    { type: 'match', pairs: [['straight', 'lacio'], ['curly', 'rizado'], ['bald', 'calvo'], ['slim', 'delgado']], explain: 'Rasgos físicos.' },
    { type: 'mc', q: '"What does she look like?" pregunta por…', options: ['su personalidad', 'su aspecto físico', 'sus gustos'], answer: 1, explain: 'look like = aspecto.' },
    { type: 'translate', dir: 'es-en', q: 'Tiene el pelo corto y rizado.', answers: ['She has short curly hair', 'He has short curly hair', 'She has short, curly hair', 'He has short, curly hair'], explain: 'short curly hair.' },
    { type: 'speak', say: "My sister is short and slim. She has long straight black hair and brown eyes.", es: 'Mi hermana es baja y delgada. Tiene el pelo largo, lacio y negro, y ojos marrones.' }
  ],
  test: [
    { type: 'mc', q: 'They ___ middle-aged.', options: ['have', 'are', 'has'], answer: 1, explain: 'be + adjetivo.' },
    { type: 'mc', q: 'My grandma ___ gray hair.', options: ['is', 'has', 'have'], answer: 1, explain: 'has + hair.' },
    { type: 'mc', q: '"What is he like?" pregunta por…', options: ['su aspecto físico', 'su personalidad', 'lo que le gusta'], answer: 1, explain: 'like = carácter.' },
    { type: 'mc', q: '"Es guapo" =', options: ["He's good-looking.", "He's good-look.", 'He has good-looking.'], answer: 0, explain: 'good-looking.' },
    { type: 'mc', q: '¿Qué adjetivo es más amable?', options: ['skinny', 'slim', 'fat'], answer: 1, explain: 'slim es elogioso.' },
    { type: 'fill', q: 'How ___ is your brother? — 1.80 m.', answers: ['tall'], explain: 'How tall…?' },
    { type: 'fill', q: 'She has big brown ___. (ojos)', answers: ['eyes'], explain: 'eyes.' },
    { type: 'fix', q: 'Corrige: "He is green eyes."', answers: ['He has green eyes'], explain: 'have + eyes.' },
    { type: 'fix', q: 'Corrige: "She has brown long hair."', answers: ['She has long brown hair'], explain: 'longitud antes que color.' },
    { type: 'translate', dir: 'es-en', q: 'Mi papá usa lentes.', answers: ['My dad wears glasses', 'My father wears glasses'], explain: 'wear glasses.' }
  ],
  summary: {
    rules: ['be + tall/short/slim/young…', 'have + hair/eyes/beard…', 'hair incontable; orden: longitud → estilo → color.', 'What does she look like? (aspecto) / What is she like? (carácter).'],
    avoid: ['"She has tall".', '"long hairs".', '"use glasses".'],
    remember: 'Adjetivo solo → be. Parte del cuerpo → have.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Adjectives: order', url: 'https://dictionary.cambridge.org/grammar/british-grammar/adjectives-order' },
    { name: 'British Council LearnEnglish — Describing people', url: 'https://learnenglish.britishcouncil.org/vocabulary/a1-a2-vocabulary/describing-people' }
  ],
  verification: 'Vocabulario y orden de adjetivos contrastados con Cambridge y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
