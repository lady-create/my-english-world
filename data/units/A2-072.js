export default {
  id: 'A2-072',
  objective: 'Graduar la intensidad con adverbios de grado: very, really, so, extremely, quite, pretty, a bit, not very y (very) much.',
  learn: [
    'Escala: extremely > very / really / so > quite / pretty > a bit > not very.',
    'Van antes del adjetivo o adverbio: It\'s really cold. She drives quite fast.',
    'A bit / a little suelen ir con ideas negativas: It\'s a bit expensive.',
    'Con verbos: I like it very much / a lot (al final, nunca ✗ I very like).'
  ],
  realLife: 'Para dar opiniones con matices, suavizar críticas ("It\'s a bit small") y sonar más natural en reseñas, compras y conversaciones.',
  prereq: ['A2-071 Adverbs of Manner (-ly)', 'A2-054 Too and Enough'],
  sections: [
    { type: 'grammar', title: '1. La escala de intensidad', html: `
<table class="t"><tr><th>Intensidad</th><th>Adverbio</th><th>Ejemplo</th></tr>
<tr><td>🔥🔥🔥🔥</td><td><b>extremely</b></td><td>The exam was <b>extremely</b> difficult.</td></tr>
<tr><td>🔥🔥🔥</td><td><b>very / really / so</b></td><td>I'm <b>really</b> tired. You're <b>so</b> kind!</td></tr>
<tr><td>🔥🔥</td><td><b>quite / pretty</b></td><td>The movie was <b>pretty</b> good.</td></tr>
<tr><td>🔥</td><td><b>a bit / a little</b></td><td>It's <b>a bit</b> expensive.</td></tr>
<tr><td>❄️</td><td><b>not very</b></td><td>The hotel was<b>n't very</b> clean.</td></tr></table>
<p>Se colocan <b>antes del adjetivo</b> (o del adverbio): <i>really cold</i>, <i>quite fast</i>, <i>extremely carefully</i>.</p>
<p><b>Not very</b> es la forma amable de decir algo negativo: <i>He isn't very friendly</i> suena más suave que <i>He's unfriendly</i>.</p>` },
    { type: 'grammar', title: '2. Detalles importantes', html: `
<ul>
<li><b>Quite</b> en inglés americano suele significar "bastante" (positivo, ≈ pretty). En inglés británico puede sonar más moderado.</li>
<li><b>Pretty</b> como adverbio (= bastante) es muy común e informal: <i>pretty good, pretty busy</i>. ¡No es "bonita" aquí!</li>
<li><b>So</b> es muy expresivo y emocional: <i>I'm so happy for you!</i></li>
<li><b>A bit / a little</b> + adjetivo, casi siempre con ideas negativas: <i>a bit cold, a little late</i>. Para positivas, usa <i>quite</i> o <i>pretty</i>.</li>
</ul>
<div class="card inner"><p><b>Con verbos:</b> el grado va <b>al final</b>.</p>
<p>✓ <i>I like it <b>very much</b>.</i> ✓ <i>I like it <b>a lot</b>.</i> ✓ <i>I <b>really</b> like it.</i></p>
<p>❌ <i>I very like it.</i> ❌ <i>I like very much it.</i></p></div>
<p><b>Too ≠ very</b> (repaso de A2-054): <i>It's <b>very</b> expensive, but I can buy it.</i> / <i>It's <b>too</b> expensive. I can't buy it.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'extremely', es: 'extremadamente', sounds: 'ek-STRÍIM-li', ipa: 'ɪkˈstrimli', ex: 'It was extremely hot.', exEs: 'Hacía un calor extremo.', notes: '' },
      { en: 'really', es: 'realmente, muy', sounds: 'RÍ-li', ipa: 'ˈrili', ex: "I'm really hungry.", exEs: 'Tengo muchísima hambre.', notes: '' },
      { en: 'so', es: 'tan, muy', sounds: 'SÓU', ipa: 'ˈsoʊ', ex: "You're so kind!", exEs: '¡Eres tan amable!', notes: 'Emocional.' },
      { en: 'quite', es: 'bastante', sounds: 'KUÁIT', ipa: 'ˈkwaɪt', ex: 'The test was quite easy.', exEs: 'El examen fue bastante fácil.', notes: 'No confundir con quiet.' },
      { en: 'pretty', es: 'bastante (informal)', sounds: 'PRÍ-ri', ipa: 'ˈprɪti', ex: "I'm pretty busy this week.", exEs: 'Estoy bastante ocupada esta semana.', notes: 'La t suena como r suave.' },
      { en: 'a bit', es: 'un poco', sounds: 'a BÍT', ipa: 'ə ˈbɪt', ex: "It's a bit cold today.", exEs: 'Hace un poco de frío hoy.', notes: 'Ideas negativas.' },
      { en: 'a little', es: 'un poco', sounds: 'a LÍ-rol', ipa: 'ə ˈlɪtl', ex: "I'm a little nervous.", exEs: 'Estoy un poco nerviosa.', notes: '' },
      { en: 'not very', es: 'no muy, poco', sounds: 'nat VÉ-ri', ipa: 'ˈnɑt ˈvɛri', ex: "The food wasn't very good.", exEs: 'La comida no estuvo muy buena.', notes: 'Suaviza críticas.' },
      { en: 'a lot', es: 'mucho', sounds: 'a LÁT', ipa: 'ə ˈlɑt', ex: 'I like this song a lot.', exEs: 'Me gusta mucho esta canción.', notes: 'Al final.' },
      { en: 'very much', es: 'muchísimo', sounds: 'VÉ-ri MÁCH', ipa: 'ˈvɛri ˈmʌtʃ', ex: 'Thank you very much.', exEs: 'Muchísimas gracias.', notes: '' },
      { en: 'nervous', es: 'nervioso', sounds: 'NÉR-vos', ipa: 'ˈnɜrvəs', ex: "I'm a bit nervous about the interview.", exEs: 'Estoy un poco nerviosa por la entrevista.', notes: '' },
      { en: 'crowded', es: 'lleno de gente', sounds: 'KRÁU-did', ipa: 'ˈkraʊdəd', ex: 'The bus was extremely crowded.', exEs: 'El bus estaba repleto.', notes: '' }
    ] },
    { type: 'pron', title: '4. Énfasis con really y so', html: `<p>Para sonar natural, alarga y acentúa el adverbio de grado: <i>I'm <b>sooo</b> happy!</i>, <i>It's <b>REAL</b>-ly good.</i> Con <i>a bit</i>, la voz es más plana.</p>`,
      items: [{ en: "I'm so happy for you!", ipa: 'aɪm ˈsoʊ ˈhæpi fər ju' }, { en: "It's really good.", ipa: 'ɪts ˈrili ˈɡʊd' }, { en: "It's a bit expensive.", ipa: 'ɪts ə ˈbɪt ɪkˈspɛnsɪv' }, { en: 'quite / quiet', ipa: 'ˈkwaɪt / ˈkwaɪət' }] },
    { type: 'secrets', items: [
      { t: 'Criticar con elegancia', d: 'En inglés es más cortés suavizar: "It\'s not very big" o "It\'s a bit small" en lugar de "It\'s small". Úsalo en reseñas y en el trabajo.' },
      { t: 'Pretty no es solo bonita', d: '"Pretty good" = bastante bien. Es una de las respuestas más comunes a "How was it?".' },
      { t: 'Quite / quiet', d: 'quite /kwaɪt/ (una sílaba) = bastante; quiet /ˈkwaɪət/ (dos sílabas) = silencioso. Fíjate en la ortografía: -ite vs. -iet.' },
      { t: 'Muy mucho no existe', d: 'No digas "very much tired". Con adjetivos: very tired. Con verbos: I like it very much.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reseña de un hotel', lines: [
      { who: 'Friend', en: 'How was the hotel in Paracas?', es: '¿Qué tal el hotel en Paracas?' },
      { who: 'You', en: 'Pretty good! The staff were really friendly.', es: '¡Bastante bien! El personal fue muy amable.' },
      { who: 'Friend', en: 'And the room?', es: '¿Y la habitación?' },
      { who: 'You', en: "It was a bit small and the Wi-Fi wasn't very fast.", es: 'Era un poco pequeña y el wifi no era muy rápido.' },
      { who: 'Friend', en: 'Was it expensive?', es: '¿Fue caro?' },
      { who: 'You', en: "Quite expensive, but the view was extremely beautiful. I liked it a lot.", es: 'Bastante caro, pero la vista era hermosísima. Me gustó mucho.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Ordena de más a menos intensidad:', options: ['a bit > quite > extremely', 'extremely > quite > a bit', 'quite > extremely > a bit'], answer: 1, explain: 'La escala.' },
    { type: 'mc', q: '"Me gusta mucho":', options: ['I very like it.', 'I like it very much.', 'I like very much it.'], answer: 1, explain: 'very much al final.' },
    { type: 'mc', q: 'Forma más cortés de "The room was small":', options: ['The room was a bit small.', 'The room was extremely small.'], answer: 0, explain: 'a bit suaviza.' },
    { type: 'fill', q: "The food wasn't ___ good. (muy)", answers: ['very'], explain: 'not very.' },
    { type: 'fill', q: 'I like this song a ___ . (mucho)', answers: ['lot'], explain: 'a lot.' },
    { type: 'fill', q: "You're ___ kind! (tan)", answers: ['so', 'really', 'very'], explain: 'so = tan.' },
    { type: 'match', pairs: [['quite', 'bastante'], ['a bit', 'un poco'], ['extremely', 'extremadamente'], ['crowded', 'lleno de gente']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I\'m very much tired."', answers: ["I'm very tired.", 'I am very tired.', "I'm very tired"], explain: 'very + adjetivo.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy un poco nerviosa.', answers: ["I'm a bit nervous", "I'm a little nervous", 'I am a bit nervous', 'I am a little nervous', "I'm a bit nervous."], explain: 'a bit / a little.' },
    { type: 'speak', say: 'It was pretty good, but a bit expensive.', es: 'Estuvo bastante bien, pero un poco caro. Practica opinar con matices.' }
  ],
  test: [
    { type: 'mc', q: '"Pretty good" significa…', options: ['bonito y bueno', 'bastante bien', 'muy mal'], answer: 1, explain: 'pretty = bastante.' },
    { type: 'mc', q: "It's ___ expensive. I can't buy it.", options: ['very', 'too'], answer: 1, explain: 'too = demasiado (problema).' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I really like it.', 'I like really it.', 'I very like it.'], answer: 0, explain: 'really + verbo.' },
    { type: 'mc', q: 'Palabra que significa "bastante":', options: ['quiet', 'quite'], answer: 1, explain: 'quite.' },
    { type: 'listen', say: "It's a bit cold today.", options: ["It's a bit cold today.", "It's a bit old today.", "It's very cold today."], answer: 0, explain: 'a bit.' },
    { type: 'fill', q: 'The bus was ___ crowded. (extremadamente)', answers: ['extremely'], explain: 'extremely.' },
    { type: 'fill', q: 'Thank you very ___ .', answers: ['much'], explain: 'very much.' },
    { type: 'fix', q: 'Corrige: "I like very much this city."', answers: ['I like this city very much.', 'I like this city very much'], explain: 'very much al final.' },
    { type: 'translate', dir: 'es-en', q: 'El hotel no era muy limpio.', answers: ["The hotel wasn't very clean", 'The hotel was not very clean', "The hotel wasn't very clean."], explain: 'not very.' },
    { type: 'order', words: ['busy', "I'm", 'this', 'pretty', 'week'], answer: "I'm pretty busy this week", explain: 'pretty + adjetivo.' }
  ],
  summary: {
    rules: ['extremely > very/really/so > quite/pretty > a bit > not very.', 'Antes del adjetivo o adverbio.', 'Con verbos: very much / a lot al final, o really antes.', 'a bit / not very suavizan críticas.'],
    avoid: ['"I very like it".', '"very much tired".', 'Confundir quite y quiet.'],
    remember: 'Gradúa tus opiniones: suenas más natural y más amable.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — pretty (adverb)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/pretty_2' },
    { name: 'Oxford Learner\'s Dictionaries — quite', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/quite' }
  ],
  verification: 'Valores de quite (EE. UU./Reino Unido), pretty y a bit revisados con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
