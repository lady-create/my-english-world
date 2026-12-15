export default {
  id: 'B1-097',
  objective: 'Mejorar la pronunciación B1: acento de palabra en familias (photograph / photography), acento de oración y formas débiles, enlace entre palabras, entonación y los sonidos que más cuestan a los hispanohablantes.',
  learn: [
    'Acento de palabra: cambia en las familias de palabras: PHO-to-graph, pho-TO-gra-phy, pho-to-GRA-phic. Las palabras en -tion/-sion llevan el acento en la sílaba anterior.',
    'Acento de oración: las palabras de contenido (sustantivos, verbos, adjetivos) son fuertes; las gramaticales (a, the, of, to, was, can) suelen ser débiles con /ə/.',
    'Enlace: consonante + vocal se unen (turn it off → "tur-ni-TOF"); t y d entre consonantes casi desaparecen (next week → "nex week").',
    'Entonación: baja ↘ en afirmaciones y preguntas con wh-; sube ↗ en preguntas de sí/no y en listas hasta el último elemento.'
  ],
  realLife: 'Una pronunciación clara (no perfecta) hace que te entiendan a la primera en llamadas, reuniones y viajes, y te da más confianza al hablar.',
  prereq: ['A2-097 Pronunciation Clinic A2', 'B1-029 How \'d Sounds', 'B1-092 Listening B1'],
  sections: [
    { type: 'pron', title: '1. Acento de palabra en familias', html: `
<table class="t"><tr><th>Palabra</th><th>Acento</th><th>IPA</th></tr>
<tr><td>photograph</td><td><b>PHO</b>-to-graph</td><td>/ˈfoʊtəˌgræf/</td></tr>
<tr><td>photography</td><td>pho-<b>TO</b>-gra-phy</td><td>/fəˈtɑgrəfi/</td></tr>
<tr><td>photographic</td><td>pho-to-<b>GRA</b>-phic</td><td>/ˌfoʊtəˈgræfɪk/</td></tr>
<tr><td>economy / economic</td><td>e-<b>CO</b>-no-my / e-co-<b>NO</b>-mic</td><td>/ɪˈkɑnəmi/ · /ˌɛkəˈnɑmɪk/</td></tr>
<tr><td>educate / education</td><td><b>E</b>-du-cate / e-du-<b>CA</b>-tion</td><td>/ˈɛdʒəˌkeɪt/ · /ˌɛdʒəˈkeɪʃən/</td></tr></table>
<p><b>Sustantivo vs verbo:</b> <i>a <b>RE</b>cord</i> / <i>to re<b>CORD</b></i>; <i>a <b>PRE</b>sent</i> / <i>to pre<b>SENT</b></i>.</p>`,
      items: [{ en: 'photograph', ipa: 'ˈfoʊtəˌgræf' }, { en: 'photography', ipa: 'fəˈtɑgrəfi' }, { en: 'economic', ipa: 'ˌɛkəˈnɑmɪk' }, { en: 'education', ipa: 'ˌɛdʒəˈkeɪʃən' }] },
    { type: 'pron', title: '2. Acento de oración y formas débiles', html: `
<p>En <i>I <b>WANT</b> to <b>GO</b> to the <b>BEACH</b></i>, solo 3 palabras son fuertes. <i>to</i> → /tə/, <i>the</i> → /ðə/. Otras formas débiles: <i>was</i> /wəz/, <i>can</i> /kən/, <i>for</i> /fər/, <i>and</i> /ən/, <i>of</i> /əv/.</p>
<p><b>Forma fuerte</b> cuando la palabra va al final o se enfatiza: <i>Yes, I <b>can</b>. /kæn/</i> · <i>Where are you <b>from</b>? /frʌm/</i></p>`,
      items: [{ en: 'I want to go to the beach.', ipa: 'aɪ ˈwɑnt tə ˈgoʊ tə ðə ˈbitʃ' }, { en: 'She was at home.', ipa: 'ʃi wəz ət ˈhoʊm' }, { en: 'Yes, I can.', ipa: 'ˈjɛs aɪ ˈkæn' }, { en: 'a cup of coffee', ipa: 'ə ˈkʌp əv ˈkɔfi' }] },
    { type: 'pron', title: '3. Enlace y elisión', html: `
<table class="t"><tr><th>Fenómeno</th><th>Ejemplo</th><th>Suena</th></tr>
<tr><td>Consonante + vocal</td><td><i>turn it off</i></td><td>"tur-ni-TOF"</td></tr>
<tr><td>t/d entre consonantes</td><td><i>next week, last night</i></td><td>"nex week", "las night"</td></tr>
<tr><td>d + you</td><td><i>did you, would you</i></td><td>"di-ya", "wu-ya" /dʒ/</td></tr>
<tr><td>t + you</td><td><i>don't you, what you</i></td><td>"doun-chu", "wa-chu" /tʃ/</td></tr></table>`,
      items: [{ en: 'Turn it off.', ipa: 'ˈtərn ɪt ˈɔf' }, { en: 'next week', ipa: 'ˈnɛks ˈwik' }, { en: 'Would you like some tea?', ipa: 'ˈwʊdʒə ˈlaɪk səm ˈti' }, { en: "Don't you know?", ipa: 'ˈdoʊntʃə ˈnoʊ' }] },
    { type: 'pron', title: '4. Entonación y sonidos difíciles', html: `
<p><b>Entonación:</b> <i>Where do you live? ↘</i> · <i>Do you live here? ↗</i> · <i>I bought apples ↗, bread ↗ and milk ↘.</i> · Sorpresa: <i>Really? ↗</i></p>
<p><b>Sonidos clave:</b> /ɪ/ vs /i/ (<i>live</i> / <i>leave</i>), /æ/ vs /ʌ/ (<i>cap</i> / <i>cup</i>), /θ/ (<i>think</i>), /ð/ (<i>this</i>), /v/ vs /b/ (<i>very</i> / <i>berry</i>), /ʃ/ (<i>she</i>), /dʒ/ (<i>job</i>), la h aspirada (<i>hotel</i>) y no añadir "e" antes de s + consonante (<i>Spain</i>, no "Espain").</p>`,
      items: [{ en: 'Where do you live?', ipa: 'ˈwɛr də ju ˈlɪv' }, { en: 'Do you live here?', ipa: 'də ju ˈlɪv ˈhɪr' }, { en: 'I think this is very good.', ipa: 'aɪ ˈθɪŋk ˈðɪs ɪz ˈvɛri ˈgʊd' }, { en: 'I study in Spain.', ipa: 'aɪ ˈstʌdi ɪn ˈspeɪn' }] },
    { type: 'vocab', title: '5. Palabras para practicar', items: [
      { en: 'vegetable', es: 'verdura', sounds: 'VÉCH-ta-bel', ipa: 'ˈvɛdʒtəbəl', ex: 'Eat more vegetables.', exEs: 'Come más verduras.', notes: '3 sílabas.' },
      { en: 'comfortable', es: 'cómodo', sounds: 'KÁMF-ta-bel', ipa: 'ˈkʌmftərbəl', ex: 'This chair is comfortable.', exEs: 'Esta silla es cómoda.', notes: '3 sílabas.' },
      { en: 'chocolate', es: 'chocolate', sounds: 'CHÓK-let', ipa: 'ˈtʃɑklət', ex: 'I love chocolate.', exEs: 'Me encanta el chocolate.', notes: '2 sílabas.' },
      { en: 'Wednesday', es: 'miércoles', sounds: 'UÉNZ-dei', ipa: 'ˈwɛnzˌdeɪ', ex: 'See you on Wednesday.', exEs: 'Nos vemos el miércoles.', notes: 'd muda.' },
      { en: 'island', es: 'isla', sounds: 'ÁI-land', ipa: 'ˈaɪlənd', ex: 'a small island', exEs: 'una isla pequeña', notes: 's muda.' },
      { en: 'receipt', es: 'recibo', sounds: 'ri-SÍIT', ipa: 'rɪˈsit', ex: 'Keep the receipt.', exEs: 'Guarda el recibo.', notes: 'p muda.' },
      { en: 'clothes', es: 'ropa', sounds: 'KLÓUZ', ipa: 'ˈkloʊz', ex: 'I bought new clothes.', exEs: 'Compré ropa nueva.', notes: 'Casi como close.' },
      { en: 'world', es: 'mundo', sounds: 'UÉRLD', ipa: 'ˈwərld', ex: 'around the world', exEs: 'alrededor del mundo', notes: '' },
      { en: 'thirty', es: 'treinta', sounds: 'ZÉR-ti', ipa: 'ˈθərti', ex: 'thirty minutes', exEs: 'treinta minutos', notes: '' },
      { en: 'hotel', es: 'hotel', sounds: 'jou-TÉL', ipa: 'hoʊˈtɛl', ex: 'The hotel is near.', exEs: 'El hotel está cerca.', notes: 'h aspirada, acento al final.' },
      { en: 'specific', es: 'específico', sounds: 'spe-SÍ-fik', ipa: 'spəˈsɪfɪk', ex: 'Be specific.', exEs: 'Sé específico.', notes: 'Sin "e" inicial.' },
      { en: 'record (n./v.)', es: 'récord, registro / grabar', sounds: 'RÉ-kord / ri-KÓRD', ipa: 'ˈrɛkərd / rɪˈkɔrd', ex: 'Let me record a video.', exEs: 'Déjame grabar un video.', notes: 'Acento cambia.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Shadowing', d: 'Escucha una frase corta y repítela inmediatamente imitando ritmo y entonación, como una sombra. 5 minutos al día mejoran mucho la fluidez.' },
      { t: 'Grábate', d: 'Grábate leyendo un párrafo, escúchalo al día siguiente y compáralo con un audio nativo. Es la forma más rápida de notar tus errores.' },
      { t: 'Claridad > acento', d: 'El objetivo no es sonar nativo, sino ser fácil de entender. Prioriza el acento de palabra y los sonidos que cambian el significado (live/leave).' }
    ] },
    { type: 'dialogue', title: '6. En la clínica de pronunciación', lines: [
      { who: 'Teacher', en: 'Say "photography".', es: 'Di "photography".' },
      { who: 'You', en: '"PHO-to-gra-phy"?', es: '"PHO-to-gra-phy"?' },
      { who: 'Teacher', en: 'Almost. The stress moves: pho-TO-gra-phy. But PHO-to-graph.', es: 'Casi. El acento se mueve: pho-TO-gra-phy. Pero PHO-to-graph.' },
      { who: 'You', en: 'Pho-TO-gra-phy. I love photography.', es: 'Pho-TO-gra-phy. Me encanta la fotografía.' },
      { who: 'Teacher', en: 'Perfect. Now: "I want to go to the beach."', es: 'Perfecto. Ahora: "I want to go to the beach."' },
      { who: 'You', en: 'I WANT to GO to the BEACH. With weak "to" and "the".', es: 'I WANT to GO to the BEACH. Con "to" y "the" débiles.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"photography" lleva el acento en…', options: ['TO', 'PHO', 'PHY'], answer: 0, explain: 'pho-TO-gra-phy.' },
    { type: 'mc', q: '"education" lleva el acento en…', options: ['CA', 'E', 'TION'], answer: 0, explain: 'Antes de -tion.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene "vegetable" al hablar?', options: ['3', '4', '2'], answer: 0, explain: 'VEG-ta-ble.' },
    { type: 'mc', q: 'En "Do you live here?", la entonación…', options: ['sube al final ↗', 'baja al final ↘'], answer: 0, explain: 'Pregunta sí/no.' },
    { type: 'mc', q: '"to record" (verbo) lleva el acento en…', options: ['CORD', 'RE'], answer: 0, explain: 'Verbo → segunda.' },
    { type: 'listen', say: 'I want to go to the beach.', options: ['I want to go to the beach.', 'I went to the beach.', 'I want to go to the park.'], answer: 0, explain: 'want to go / beach.' },
    { type: 'listen', say: 'Would you like some tea?', options: ['Would you like some tea?', 'Would you like some cake?', 'Do you like tea?'], answer: 0, explain: '"wu-ya" = would you.' },
    { type: 'listen', say: "Turn it off, please.", options: ['Turn it off, please.', 'Turn it on, please.', 'Take it off, please.'], answer: 0, explain: 'turn it off.' },
    { type: 'match', pairs: [['Wednesday', 'd muda'], ['island', 's muda'], ['receipt', 'p muda'], ['comfortable', '3 sílabas']], explain: 'Letras mudas y sílabas.' },
    { type: 'speak', say: "I love photography. I want to go to the beach next week.", es: 'Acento de palabra y oración.' },
    { type: 'speak', say: "I bought apples, bread and milk.", es: 'Entonación de lista.' }
  ],
  test: [
    { type: 'mc', q: '"economic" lleva el acento en…', options: ['NO', 'E', 'CO'], answer: 0, explain: 'e-co-NO-mic.' },
    { type: 'mc', q: '"photograph" lleva el acento en…', options: ['PHO', 'TO', 'GRAPH'], answer: 0, explain: 'PHO-to-graph.' },
    { type: 'mc', q: 'En "She was at home", "was" suena…', options: ['débil /wəz/', 'fuerte /wʌz/'], answer: 0, explain: 'Forma débil.' },
    { type: 'mc', q: 'En "Where do you live?", la entonación…', options: ['baja ↘', 'sube ↗'], answer: 0, explain: 'Pregunta wh-.' },
    { type: 'mc', q: '"next week" suena como…', options: ['"nex week"', '"nexte week"'], answer: 0, explain: 't elidida.' },
    { type: 'mc', q: 'Error típico hispanohablante:', options: ['"Espain" en vez de Spain', 'decir la h de hotel'], answer: 0, explain: 'No añadir e.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene "chocolate" en inglés?', options: ['2', '3', '4'], answer: 0, explain: 'CHOC-late.' },
    { type: 'listen', say: "I think this is very good.", options: ['I think this is very good.', 'I think this is very bad.', 'I thought this was good.'], answer: 0, explain: '/θ/ /ð/ /v/.' },
    { type: 'listen', say: "Don't you know the answer?", options: ["Don't you know the answer?", "Can you tell me the answer?", "Don't you want the answer?"], answer: 0, explain: '"doun-chu".' },
    { type: 'listen', say: 'See you on Wednesday at the hotel.', options: ['See you on Wednesday at the hotel.', 'See you on Thursday at the hotel.', 'See you on Wednesday at the station.'], answer: 0, explain: 'Wednesday / hotel.' }
  ],
  summary: {
    rules: ['El acento se mueve en las familias de palabras; -tion → sílaba anterior.', 'Palabras de contenido fuertes; gramaticales débiles (/ə/).', 'Enlaza consonante + vocal; entonación ↘ wh- / ↗ sí-no.'],
    avoid: ['"Espain", "estudy".', 'Pronunciar todas las palabras con la misma fuerza.', 'Leer letras mudas (Wednesday, island, receipt).'],
    remember: 'Claridad antes que acento nativo.'
  },
  sources: [
    { name: 'Wikipedia — Stress in English (word stress)', url: 'https://en.wikipedia.org/wiki/Stress_(linguistics)' },
    { name: 'Wikipedia — Weak and strong forms in English', url: 'https://en.wikipedia.org/wiki/Weak_and_strong_forms_in_English' },
    { name: 'Wikipedia — Connected speech', url: 'https://en.wikipedia.org/wiki/Connected_speech' }
  ],
  verification: 'Transcripciones según la clave NAmE de Oxford (photograph, photography, economic, education, vegetable, comfortable, Wednesday); formas débiles y habla conectada revisadas con los artículos citados. Pendiente contraste entrada por entrada de algunas transcripciones de oraciones completas.'
};
