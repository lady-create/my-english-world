export default {
  id: 'A0-059',
  objective: 'Entender qué es el acento de palabra (word stress) en inglés, marcarlo y pronunciarlo en palabras de 2 y 3 sílabas, con la vocal débil /ə/.',
  learn: ['Qué es una sílaba acentuada en inglés: más larga, más fuerte, tono más alto.', 'Cómo el diccionario marca el acento: ˈ antes de la sílaba.', 'La vocal débil schwa /ə/ en sílabas sin acento.', 'Tendencias: sustantivos y adjetivos de 2 sílabas suelen acentuar la 1.ª.', 'Palabras parecidas al español con acento distinto.'],
  realLife: 'Un nativo entiende mejor una palabra con sonidos imperfectos pero con el acento bien puesto que al revés. El acento es la "forma" de la palabra.',
  prereq: ['A0-058 Describing People'],
  sections: [
    { type: 'grammar', title: '1. ¿Qué es el word stress?', html: `
<p>En toda palabra de más de una sílaba, una sílaba se pronuncia con <b>más fuerza</b>, es <b>más larga</b> y su tono suele ser <b>más alto</b>. Las demás se reducen.</p>
<ul><li><b>TA</b>-ble (table), <b>HAP</b>-py (happy), ho-<b>TEL</b> (hotel), <b>BEAU</b>-ti-ful.</li></ul>
<p>En el diccionario se marca con <b>ˈ</b> justo antes de la sílaba acentuada: /ˈteɪbəl/, /hoʊˈtɛl/. Por eso cada palabra de esta app trae su IPA.</p>` },
    { type: 'grammar', title: '2. La schwa /ə/', html: `
<p>Las sílabas <b>sin acento</b> a menudo reducen su vocal a <b>/ə/</b>, un sonido corto y relajado, como una "e" muy débil. Es el sonido más frecuente del inglés.</p>
<ul><li>a<b>bout</b> /əˈbaʊt/ · <b>ba</b>nan<b>a</b>: ba-<b>NA</b>-na /bəˈnænə/ · <b>doc</b>tor /ˈdɑktər/</li></ul>
<p>El español pronuncia todas las vocales claras; en inglés, reducir las sílabas débiles es parte del ritmo natural.</p>` },
    { type: 'grammar', title: '3. Tendencias (no reglas absolutas)', html: `
<ul><li>Muchos <b>sustantivos y adjetivos</b> de 2 sílabas: acento en la <b>1.ª</b>: <b>TA</b>ble, <b>HAP</b>py, <b>MO</b>ney, <b>STU</b>dent.</li>
<li>Muchos <b>verbos</b> de 2 sílabas: acento en la <b>2.ª</b>: be<b>GIN</b>, re<b>LAX</b>, for<b>GET</b>.</li>
<li>Palabras terminadas en <b>-tion</b>: acento justo antes: infor<b>MA</b>tion, edu<b>CA</b>tion.</li></ul>
<p>Hay excepciones: ante la duda, mira la IPA.</p>` },
    { type: 'vocab', title: '4. Palabras con acento distinto al español', items: [
      { en: 'hotel', es: 'hotel', sounds: 'jou-TÉL', ipa: 'hoʊˈtɛl', ex: 'a nice hotel', exEs: 'un hotel lindo', notes: 'Igual que en español: 2.ª sílaba.' },
      { en: 'chocolate', es: 'chocolate', sounds: 'CHÁK-let', ipa: 'ˈtʃɑklət', ex: 'I love chocolate.', exEs: 'Me encanta el chocolate.', notes: 'Acento en la 1.ª; normalmente 2 sílabas.' },
      { en: 'vegetable', es: 'verdura', sounds: 'VÉCH-ta-bol', ipa: 'ˈvɛdʒtəbəl', ex: 'Eat your vegetables.', exEs: 'Come tus verduras.', notes: 'Normalmente 3 sílabas, acento en la 1.ª.' },
      { en: 'camera', es: 'cámara', sounds: 'KÆM-ra', ipa: 'ˈkæmrə', ex: 'a new camera', exEs: 'una cámara nueva', notes: '' },
      { en: 'banana', es: 'plátano, banana', sounds: 'ba-NÆ-na', ipa: 'bəˈnænə', ex: 'a banana', exEs: 'un plátano', notes: 'Británico: /bəˈnɑːnə/.' },
      { en: 'police', es: 'policía', sounds: 'po-LÍIS', ipa: 'pəˈlis', ex: 'Call the police!', exEs: '¡Llama a la policía!', notes: '' },
      { en: 'photograph', es: 'fotografía', sounds: 'FÓU-to-græf', ipa: 'ˈfoʊtəˌɡræf', ex: 'an old photograph', exEs: 'una foto antigua', notes: 'Compara photographer: pho-TOG-ra-pher.' },
      { en: 'computer', es: 'computadora', sounds: 'kom-PIÚ-der', ipa: 'kəmˈpjutər', ex: 'My computer is slow.', exEs: 'Mi computadora está lenta.', notes: '' },
      { en: 'Canada', es: 'Canadá', sounds: 'KÆ-na-da', ipa: 'ˈkænədə', ex: 'She is from Canada.', exEs: 'Es de Canadá.', notes: 'En español acento al final; en inglés al principio.' },
      { en: 'Japan', es: 'Japón', sounds: 'ya-PÆN', ipa: 'dʒəˈpæn', ex: 'Tokyo is in Japan.', exEs: 'Tokio está en Japón.', notes: 'Pero Japanese: ja-pa-NESE.' }
    ] },
    { type: 'pron', title: '5. Escucha y marca', html: `<p>Escucha cada palabra, golpea la mesa en la sílaba fuerte y repite. Compara <b>PHO</b>tograph / pho<b>TOG</b>rapher: el acento se mueve.</p>`,
      items: [{ en: 'photograph', ipa: 'ˈfoʊtəˌɡræf' }, { en: 'photographer', ipa: 'fəˈtɑɡrəfər' }, { en: 'Canada', ipa: 'ˈkænədə' }, { en: 'about', ipa: 'əˈbaʊt' }, { en: 'information', ipa: 'ˌɪnfərˈmeɪʃən' }] },
    { type: 'secrets', items: [
      { t: 'Mismas letras, distinto acento', d: 'Algunas palabras cambian de categoría según el acento: a PREsent (un regalo) / to preSENT (presentar); a REcord (un registro) / to reCORD (grabar).' },
      { t: 'La schwa no tiene letra propia', d: 'Puede escribirse con a, e, i, o, u: about, taken, pencil, today, supply. Por eso la ortografía inglesa engaña.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: un malentendido', lines: [
      { who: 'Jordan', en: 'I am from Peru. And you?', es: 'Soy de Perú. ¿Y tú?' },
      { who: 'Ken', en: "I'm from Ja-PAN.", es: 'Soy de Japón.' },
      { who: 'Jordan', en: 'Oh! I love Japanese food. And CHOC-late from Canada!', es: '¡Ah! Me encanta la comida japonesa. ¡Y el chocolate de Canadá!' },
      { who: 'Ken', en: 'Ha ha! Me too.', es: '¡Ja, ja! A mí también.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Acento de "happy":', options: ['HAP-py', 'hap-PY'], answer: 0, explain: 'HAP-py.' },
    { type: 'mc', q: 'Acento de "hotel":', options: ['HO-tel', 'ho-TEL'], answer: 1, explain: 'ho-TEL.' },
    { type: 'mc', q: 'Acento de "Canada":', options: ['CA-na-da', 'ca-na-DA'], answer: 0, explain: 'CA-na-da.' },
    { type: 'mc', q: 'El símbolo ˈ en la IPA indica…', options: ['una pausa', 'la sílaba acentuada que sigue', 'una vocal larga'], answer: 1, explain: 'Acento.' },
    { type: 'listen', say: 'computer', options: ['COM-pu-ter', 'com-PU-ter', 'com-pu-TER'], answer: 1, explain: 'com-PU-ter.' },
    { type: 'match', pairs: [['banana', 'ba-NA-na'], ['police', 'po-LICE'], ['camera', 'CAM-era'], ['vegetable', 'VEG-ta-ble']], explain: 'Acentos.' },
    { type: 'speak', say: 'photograph, photographer, Canada, Japan, chocolate', es: 'Practica el acento' }
  ],
  test: [
    { type: 'mc', q: 'Acento de "chocolate":', options: ['CHOC-late', 'cho-co-LA-te'], answer: 0, explain: 'CHOC-late.' },
    { type: 'mc', q: 'Acento de "information":', options: ['IN-for-ma-tion', 'in-for-MA-tion'], answer: 1, explain: 'Antes de -tion.' },
    { type: 'mc', q: 'Acento de "Japan":', options: ['JA-pan', 'ja-PAN'], answer: 1, explain: 'ja-PAN.' },
    { type: 'mc', q: 'La schwa /ə/ aparece normalmente en…', options: ['sílabas acentuadas', 'sílabas sin acento'], answer: 1, explain: 'Sílabas débiles.' },
    { type: 'mc', q: 'Tendencia en sustantivos de 2 sílabas:', options: ['acento en la 1.ª', 'acento en la 2.ª'], answer: 0, explain: 'TA-ble, MO-ney.' },
    { type: 'listen', say: 'photographer', options: ['PHO-to-gra-pher', 'pho-TO-gra-pher', 'pho-to-GRA-pher'], answer: 1, explain: 'pho-TOG-ra-pher.' },
    { type: 'listen', say: 'banana', options: ['BA-na-na', 'ba-NA-na', 'ba-na-NA'], answer: 1, explain: 'ba-NA-na.' },
    { type: 'listen', say: 'vegetable', options: ['VEG-ta-ble', 've-ge-TA-ble'], answer: 0, explain: 'VEG-ta-ble.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene normalmente "chocolate" en inglés?', options: ['2', '4'], answer: 0, explain: 'CHOC-late.' },
    { type: 'mc', q: '"to reCORD" es…', options: ['un sustantivo (registro)', 'un verbo (grabar)'], answer: 1, explain: 'Acento en la 2.ª → verbo.' }
  ],
  summary: { rules: ['Cada palabra tiene una sílaba fuerte.', 'ˈ en la IPA marca el acento.', 'Sílabas débiles → schwa /ə/.', 'Tendencias: sustantivos 1.ª, verbos 2.ª, -tion antes.'], avoid: ['Copiar el acento del español (cho-co-LA-te, ca-na-DÁ).', 'Pronunciar todas las vocales igual de claras.'], remember: 'Si dudas, mira la ˈ en la IPA.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Conceptos de acento léxico y schwa estándar; las "tendencias" se presentan como tales, con excepciones. Pronunciaciones reducidas (chocolate, vegetable, camera) son las formas americanas habituales; transcripciones pendientes de contraste palabra por palabra.'
};
