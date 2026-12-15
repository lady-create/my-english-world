export default {
  id: 'A2-097',
  objective: 'Mejorar la pronunciación de los puntos difíciles del nivel A2: las terminaciones -ed, vocales que el español no distingue (/ɪ/–/i/, /æ/–/ʌ/), letras mudas, acento de palabra y formas débiles en la frase.',
  learn: [
    '-ed: /t/ (worked), /d/ (played), /ɪd/ solo tras t o d (wanted, needed).',
    'Pares de vocales: live /ɪ/ – leave /i/; hat /æ/ – hut /ʌ/.',
    'Letras mudas: receipt, aisle, although, Wednesday, knife, listen, island.',
    'Formas débiles: was /wəz/, can /kən/, to /tə/, of /əv/, and /ən/ en la frase; fuertes al final o con énfasis.'
  ],
  realLife: 'Una pronunciación clara evita malentendidos (leave/live, can/can\'t, worked/work) y te da confianza para hablar por teléfono, en entrevistas y en viajes.',
  prereq: ['A1-097 Pronunciation Clinic A1', 'A2-003 How -ed Sounds: /t/, /d/, /ɪd/', 'A2-029 \'ll, Gonna, Wanna: Spoken English'],
  sections: [
    { type: 'pron', title: '1. -ed: tres sonidos', html: `<p>Regla de oro: la sílaba extra /ɪd/ aparece <b>solo</b> después de <b>t</b> o <b>d</b>. En los demás casos, -ed se pega al verbo: <i>worked</i> = "workt" (una sílaba), <i>played</i> = "pleid".</p>
<table class="t"><tr><th>/t/ (tras sonidos sordos)</th><th>/d/ (tras sonidos sonoros)</th><th>/ɪd/ (tras t, d)</th></tr>
<tr><td>worked, stopped, watched, laughed</td><td>played, lived, cleaned, called</td><td>wanted, needed, visited, decided</td></tr></table>`,
      items: [{ en: 'worked', ipa: 'ˈwɜrkt' }, { en: 'played', ipa: 'ˈpleɪd' }, { en: 'wanted', ipa: 'ˈwɑntəd' }, { en: 'I watched a movie and decided to stay.', ipa: 'aɪ ˈwɑtʃt ə ˈmuvi ən dɪˈsaɪdəd tə ˈsteɪ' }] },
    { type: 'pron', title: '2. Vocales que el español junta', html: `<p><b>/ɪ/ corta y relajada</b> vs. <b>/i/ larga y tensa</b> (sonrisa): <i>live – leave, ship – sheep, fill – feel, sit – seat</i>.</p>
<p><b>/æ/</b> (boca muy abierta, entre a y e) vs. <b>/ʌ/</b> (una "a" corta y neutra): <i>hat – hut, cap – cup, bag – bug, ran – run</i>.</p>`,
      items: [{ en: 'live / leave', ipa: 'ˈlɪv / ˈliv' }, { en: 'ship / sheep', ipa: 'ˈʃɪp / ˈʃip' }, { en: 'cap / cup', ipa: 'ˈkæp / ˈkʌp' }, { en: 'I live here, but I leave at six.', ipa: 'aɪ ˈlɪv ˈhɪr bət aɪ ˈliv ət ˈsɪks' }] },
    { type: 'pron', title: '3. Letras mudas del nivel A2', html: `<table class="t"><tr><th>Palabra</th><th>Letra muda</th><th>Suena</th></tr>
<tr><td>receipt</td><td>p</td><td>/rɪˈsit/</td></tr>
<tr><td>aisle</td><td>s</td><td>/aɪl/</td></tr>
<tr><td>although</td><td>gh</td><td>/ɔlˈðoʊ/</td></tr>
<tr><td>Wednesday</td><td>primera d</td><td>/ˈwɛnzˌdeɪ/</td></tr>
<tr><td>knife, know</td><td>k</td><td>/naɪf/, /noʊ/</td></tr>
<tr><td>listen, castle</td><td>t</td><td>/ˈlɪsn/, /ˈkæsl/</td></tr>
<tr><td>island</td><td>s</td><td>/ˈaɪlənd/</td></tr></table>`,
      items: [{ en: 'receipt', ipa: 'rɪˈsit' }, { en: 'Wednesday', ipa: 'ˈwɛnzˌdeɪ' }, { en: 'island', ipa: 'ˈaɪlənd' }, { en: 'listen', ipa: 'ˈlɪsn' }] },
    { type: 'pron', title: '4. Acento de palabra y formas débiles', html: `<p><b>Acento de palabra:</b> <i>ho-TEL, a-BROAD, VEG-e-ta-ble, COM-for-ta-ble, PHO-to-graph / pho-TOG-ra-pher, EN-gi-neer → en-gi-NEER</i>. Equivocar el acento confunde más que una vocal imperfecta.</p>
<p><b>Formas débiles:</b> las palabras gramaticales se reducen dentro de la frase: <i>I <b>was</b> /wəz/ tired. I <b>can</b> /kən/ swim. A cup <b>of</b> /əv/ tea. Bread <b>and</b> /ən/ butter.</i> Pero al final o con énfasis suenan fuertes: <i>Yes, I <b>was</b> /wʌz/! Yes, I <b>can</b> /kæn/!</i></p>`,
      items: [{ en: 'vegetable', ipa: 'ˈvɛdʒtəbl' }, { en: 'comfortable', ipa: 'ˈkʌmftərbl' }, { en: 'engineer', ipa: 'ˌɛndʒəˈnɪr' }, { en: 'I was tired, but I can help.', ipa: 'aɪ wəz ˈtaɪərd bət aɪ kən ˈhɛlp' }] },
    { type: 'vocab', title: '5. Palabras para practicar', items: [
      { en: 'decided', es: 'decidió', sounds: 'di-SÁI-did', ipa: 'dɪˈsaɪdəd', ex: 'She decided to stay.', exEs: 'Decidió quedarse.', notes: '/ɪd/ tras d.' },
      { en: 'stopped', es: 'paró, dejó de', sounds: 'STAPT', ipa: 'ˈstɑpt', ex: 'It stopped raining.', exEs: 'Dejó de llover.', notes: '/t/, una sílaba.' },
      { en: 'leave', es: 'salir, irse', sounds: 'LÍIV', ipa: 'ˈliv', ex: 'I leave at six.', exEs: 'Salgo a las seis.', notes: '/i/ larga.' },
      { en: 'live', es: 'vivir', sounds: 'LÍV', ipa: 'ˈlɪv', ex: 'I live in Lima.', exEs: 'Vivo en Lima.', notes: '/ɪ/ corta.' },
      { en: 'cup', es: 'taza', sounds: 'KAP', ipa: 'ˈkʌp', ex: 'A cup of coffee, please.', exEs: 'Una taza de café, por favor.', notes: '/ʌ/.' },
      { en: 'cap', es: 'gorra', sounds: 'KÆP', ipa: 'ˈkæp', ex: 'He\'s wearing a red cap.', exEs: 'Lleva una gorra roja.', notes: '/æ/.' },
      { en: 'Wednesday', es: 'miércoles', sounds: 'UÉNZ-dei', ipa: 'ˈwɛnzˌdeɪ', ex: 'See you on Wednesday.', exEs: 'Nos vemos el miércoles.', notes: 'Dos sílabas.' },
      { en: 'island', es: 'isla', sounds: 'ÁI-land', ipa: 'ˈaɪlənd', ex: 'We visited an island.', exEs: 'Visitamos una isla.', notes: 's muda.' },
      { en: 'knife', es: 'cuchillo', sounds: 'NÁIF', ipa: 'ˈnaɪf', ex: 'Pass me the knife, please.', exEs: 'Pásame el cuchillo, por favor.', notes: 'k muda.' },
      { en: 'vegetable', es: 'verdura', sounds: 'VÉCH-ta-bol', ipa: 'ˈvɛdʒtəbl', ex: 'Eat more vegetables.', exEs: 'Come más verduras.', notes: 'Tres sílabas.' },
      { en: 'comfortable', es: 'cómodo', sounds: 'KÁMF-ter-bol', ipa: 'ˈkʌmftərbl', ex: 'This chair is comfortable.', exEs: 'Esta silla es cómoda.', notes: 'Acento en COM.' },
      { en: 'photographer', es: 'fotógrafo', sounds: 'fo-TÁ-gra-fer', ipa: 'fəˈtɑɡrəfər', ex: 'She is a photographer.', exEs: 'Ella es fotógrafa.', notes: 'Acento en TOG.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Graba y compara', d: 'Graba una frase con la app de notas de voz, escucha el audio del curso y vuelve a grabarte. Comparar tu voz con el modelo es el ejercicio más útil (y gratis) de pronunciación.' },
      { t: 'Sonríe para /i/', d: 'Para "leave", "sheep" o "seat", estira los labios como en una sonrisa. Para "live", "ship" o "sit", relaja la boca.' },
      { t: 'Shadowing', d: 'Repite un audio corto al mismo tiempo que lo escuchas, como una sombra. Copias el ritmo, las uniones y la entonación, no solo los sonidos.' },
      { t: 'El ritmo del inglés', d: 'El inglés acentúa las palabras importantes y "aplasta" las pequeñas. Si pronuncias todas igual de fuerte, suenas robótica aunque cada sonido sea correcto.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: un malentendido de pronunciación', lines: [
      { who: 'Coworker', en: 'When do you live?', es: '(Quiso decir: ¿Cuándo te vas?)' },
      { who: 'You', en: 'Sorry? Do you mean "where do I live" or "when do I leave"?', es: '¿Perdón? ¿Quieres decir "dónde vivo" o "cuándo me voy"?' },
      { who: 'Coworker', en: 'Ha, sorry! When do you leave? Leave, with a long "ee".', es: '¡Ja, perdón! ¿Cuándo te vas? Leave, con una "i" larga.' },
      { who: 'You', en: 'I leave on Wednesday. I worked a lot this week, so I need a break!', es: 'Me voy el miércoles. Trabajé mucho esta semana, ¡así que necesito un descanso!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuántas sílabas tiene "worked"?', options: ['una', 'dos'], answer: 0, explain: '/wɜrkt/.' },
    { type: 'mc', q: '¿Cuál termina en /ɪd/ (sílaba extra)?', options: ['played', 'needed', 'watched'], answer: 1, explain: 'Tras d.' },
    { type: 'mc', q: 'La letra muda de "receipt" es…', options: ['la p', 'la c', 'la t'], answer: 0, explain: '/rɪˈsit/.' },
    { type: 'listen', say: 'leave', options: ['live', 'leave'], answer: 1, explain: '/i/ larga.' },
    { type: 'listen', say: 'cup', options: ['cap', 'cup'], answer: 1, explain: '/ʌ/.' },
    { type: 'listen', say: 'ship', options: ['ship', 'sheep'], answer: 0, explain: '/ɪ/ corta.' },
    { type: 'mc', q: '¿Dónde va el acento en "comfortable"?', options: ['COM-for-ta-ble', 'com-FOR-ta-ble', 'com-for-TA-ble'], answer: 0, explain: 'COM.' },
    { type: 'match', pairs: [['knife', 'k muda'], ['island', 's muda'], ['listen', 't muda'], ['Wednesday', 'primera d muda']], explain: 'Letras mudas.' },
    { type: 'speak', say: 'I live in Lima, but I leave for Cusco on Wednesday.', es: 'Contrasta live /ɪ/ y leave /i/, y Wednesday en dos sílabas.' },
    { type: 'speak', say: 'I wanted a cup of coffee, so I stopped at a café.', es: 'wanted /ɪd/, stopped /t/, cup /ʌ/, of débil.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál NO tiene sílaba extra en -ed?', options: ['visited', 'decided', 'cleaned'], answer: 2, explain: 'cleaned = /klind/.' },
    { type: 'mc', q: '"Wednesday" tiene…', options: ['dos sílabas', 'tres sílabas'], answer: 0, explain: 'WENZ-day.' },
    { type: 'mc', q: 'En "I was tired", was suena…', options: ['débil /wəz/', 'fuerte /wʌz/'], answer: 0, explain: 'Forma débil.' },
    { type: 'mc', q: 'Acento de "photographer":', options: ['PHO-to-gra-pher', 'pho-TOG-ra-pher'], answer: 1, explain: 'pho-TOG.' },
    { type: 'listen', say: 'live', options: ['live', 'leave'], answer: 0, explain: '/ɪ/.' },
    { type: 'listen', say: 'cap', options: ['cap', 'cup'], answer: 0, explain: '/æ/.' },
    { type: 'listen', say: 'sheep', options: ['ship', 'sheep'], answer: 1, explain: '/i/.' },
    { type: 'listen', say: 'I stopped at the bank.', options: ['I stopped at the bank.', 'I stop at the bank.'], answer: 0, explain: 'Escucha la /t/ final.' },
    { type: 'mc', q: 'La letra muda de "island" es…', options: ['la s', 'la l', 'la d'], answer: 0, explain: '/ˈaɪlənd/.' },
    { type: 'mc', q: '¿Cuántas sílabas suenan en "vegetable" (pronunciación habitual)?', options: ['tres', 'cuatro'], answer: 0, explain: 'VEJ-tə-bl.' }
  ],
  summary: {
    rules: ['-ed: /t/, /d/; /ɪd/ solo tras t o d.', '/ɪ/ corta vs. /i/ larga; /æ/ abierta vs. /ʌ/ neutra.', 'Letras mudas: receipt, aisle, although, Wednesday, knife, listen, island.', 'Palabras pequeñas débiles dentro de la frase.'],
    avoid: ['"work-ED" con sílaba extra.', 'Pronunciar todas las letras.', 'Acentuar mal: com-FOR-ta-ble.'],
    remember: 'Ritmo + acento > sonido perfecto.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — comfortable', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/comfortable' },
    { name: 'Oxford Learner\'s Dictionaries — Wednesday', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/wednesday' }
  ],
  verification: 'Transcripciones según la clave americana de Oxford (vegetable y comfortable en su forma habitual reducida). Reglas de -ed coherentes con A2-003. Pares mínimos escuchados con la voz del navegador; la calidad depende del dispositivo.'
};
