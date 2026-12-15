export default {
  id: 'A2-087',
  objective: 'Describir ciudades, barrios y lugares turísticos: ubicación, ambiente, qué hay y qué hacer, comparando y recomendando: What\'s it like? — It\'s lively and colorful.',
  learn: [
    'Preguntar: What\'s it like? (¿Cómo es?) — no ✗ How is it like?',
    'Ubicación: It\'s in the north of… / It\'s near… / It\'s on the coast.',
    'Ambiente: lively, quiet, crowded, peaceful, historic, modern, polluted.',
    'Famoso por y recomendar: It\'s famous for… / You should visit… / It\'s worth visiting.'
  ],
  realLife: 'Para hablar de tu ciudad con extranjeros, recomendar lugares, escribir reseñas de viajes y entender guías turísticas.',
  prereq: ['A1-077 Comparing Cities', 'A1-041 There Is / There Are', 'A2-043 Should for Advice'],
  sections: [
    { type: 'grammar', title: "1. What's it like? Ubicación y ambiente", html: `
<p><b>What's … like?</b> pide una <b>descripción</b> (no si te gusta):</p>
<p><i>What's Arequipa <b>like</b>? — It's beautiful and sunny. The buildings are white.</i></p>
<p>⚠️ <i>Do you like Arequipa?</i> = ¿Te gusta? &nbsp; <i>What's Arequipa like?</i> = ¿Cómo es?</p>
<table class="t"><tr><th>Ubicación</th><th>Ejemplo</th></tr>
<tr><td>in the north / south / east / west of</td><td>Piura is <b>in the north of</b> Peru.</td></tr>
<tr><td>on the coast / near the mountains</td><td>Paracas is <b>on the coast</b>.</td></tr>
<tr><td>… hours from</td><td>It's <b>about three hours from</b> Lima.</td></tr></table>
<p><b>Lo que hay</b> (A1-041): <i><b>There are</b> lots of cafés. <b>There isn't</b> much traffic.</i></p>` },
    { type: 'grammar', title: '2. Comparar y recomendar', html: `
<p><b>Comparar</b> (repaso A1-071 a A1-077): <i>Cusco is <b>smaller than</b> Lima, but it's <b>more touristy</b>. It's <b>the most beautiful</b> city I know.</i></p>
<p><b>Famoso por:</b> <i>It's famous <b>for</b> its food / its beaches / its old churches.</i></p>
<div class="card inner"><p><b>Recomendar:</b></p>
<ul><li>You <b>should</b> visit the old town.</li>
<li>It's <b>worth visiting</b>. / It's <b>worth it</b>. (Vale la pena.)</li>
<li><b>Don't miss</b> the night market!</li>
<li>The best time to go is <b>in</b> May.</li></ul></div>
<p><b>Para lo negativo</b>, suaviza (A2-072): <i>It's <b>a bit</b> crowded on weekends. The air is <b>quite</b> polluted.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "What's it like?", es: '¿Cómo es?', sounds: 'uáts it LÁIK', ipa: 'ˈwʌts ɪt ˈlaɪk', ex: "What's your hometown like?", exEs: '¿Cómo es tu ciudad natal?', notes: 'No "How is it like".' },
      { en: 'lively', es: 'animado, con vida', sounds: 'LÁIV-li', ipa: 'ˈlaɪvli', ex: 'Barranco is lively at night.', exEs: 'Barranco es animado de noche.', notes: 'Adjetivo.' },
      { en: 'peaceful', es: 'tranquilo, apacible', sounds: 'PÍIS-fol', ipa: 'ˈpisfəl', ex: 'The village is very peaceful.', exEs: 'El pueblo es muy tranquilo.', notes: '' },
      { en: 'crowded', es: 'lleno de gente', sounds: 'KRÁU-did', ipa: 'ˈkraʊdəd', ex: 'The beach is crowded in summer.', exEs: 'La playa está llena en verano.', notes: '' },
      { en: 'historic', es: 'histórico', sounds: 'jis-TÓ-rik', ipa: 'hɪˈstɔrɪk', ex: 'The historic center is beautiful.', exEs: 'El centro histórico es hermoso.', notes: '' },
      { en: 'polluted', es: 'contaminado', sounds: 'po-LÚ-tid', ipa: 'pəˈlutəd', ex: 'The air is polluted.', exEs: 'El aire está contaminado.', notes: '' },
      { en: 'touristy', es: 'turístico (con muchos turistas)', sounds: 'TÚ-ris-ti', ipa: 'ˈtʊrɪsti', ex: 'It\'s a bit touristy, but nice.', exEs: 'Es un poco turístico, pero bonito.', notes: 'Algo negativo.' },
      { en: 'on the coast', es: 'en la costa', sounds: 'on de KÓUST', ipa: 'ɑn ðə ˈkoʊst', ex: 'Máncora is on the coast.', exEs: 'Máncora está en la costa.', notes: '' },
      { en: 'famous for', es: 'famoso por', sounds: 'FÉI-mos for', ipa: 'ˈfeɪməs fər', ex: 'Lima is famous for its food.', exEs: 'Lima es famosa por su comida.', notes: '' },
      { en: 'worth visiting', es: 'vale la pena visitarlo', sounds: 'UÉRZ VÍ-zi-ting', ipa: 'ˈwɜrθ ˈvɪzətɪŋ', ex: 'The museum is worth visiting.', exEs: 'Vale la pena visitar el museo.', notes: 'worth + -ing.' },
      { en: 'square', es: 'plaza', sounds: 'SKUÉR', ipa: 'ˈskwɛr', ex: 'The main square is full of flowers.', exEs: 'La plaza principal está llena de flores.', notes: '' },
      { en: 'hometown', es: 'ciudad natal', sounds: 'JÓUM-taun', ipa: 'ˈhoʊmˌtaʊn', ex: 'My hometown is small and quiet.', exEs: 'Mi ciudad natal es pequeña y tranquila.', notes: '' }
    ] },
    { type: 'pron', title: '4. Adjetivos de lugar', html: `<p>Ojo con el acento: <i>his-TO-ric</i>, <i>po-LLU-ted</i>, <i>PEACE-ful</i>. <b>-ed</b> en <i>crowded</i> y <i>polluted</i> suena /ɪd/ (después de d o t).</p>`,
      items: [{ en: 'historic', ipa: 'hɪˈstɔrɪk' }, { en: 'polluted', ipa: 'pəˈlutəd' }, { en: 'crowded', ipa: 'ˈkraʊdəd' }, { en: "What's it like?", ipa: 'ˈwʌts ɪt ˈlaɪk' }] },
    { type: 'secrets', items: [
      { t: 'Like que no es gustar', d: 'En "What\'s it like?", like significa "como". Por eso la respuesta es una descripción: "It\'s big and noisy", no "Yes, I like it".' },
      { t: 'Tu ciudad en 30 segundos', d: 'Prepara una mini-presentación: dónde está, cómo es, por qué es famosa y qué recomiendas. ¡Te lo preguntarán en cada conversación con extranjeros!' },
      { t: 'Worth + -ing', d: '"It\'s worth visiting", "It\'s worth trying the ceviche". Después de worth, el verbo va con -ing (preposición-like).' },
      { t: 'Touristy vs. tourist', d: '"A tourist area" es neutro. "Touristy" suele ser un poco negativo: demasiado lleno de turistas y tiendas de recuerdos.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: recomendar una ciudad', lines: [
      { who: 'Emma', en: "I'm going to Peru next month. What's Arequipa like?", es: 'Voy a Perú el próximo mes. ¿Cómo es Arequipa?' },
      { who: 'You', en: "It's beautiful! It's in the south, near three volcanoes. The historic center is made of white stone.", es: '¡Es hermosa! Está en el sur, cerca de tres volcanes. El centro histórico es de piedra blanca.' },
      { who: 'Emma', en: 'Is it crowded?', es: '¿Hay mucha gente?' },
      { who: 'You', en: "Not really. It's quieter than Lima and the weather is sunny almost every day.", es: 'No mucho. Es más tranquila que Lima y hace sol casi todos los días.' },
      { who: 'Emma', en: 'What is it famous for?', es: '¿Por qué es famosa?' },
      { who: 'You', en: "Its food! You should try rocoto relleno. And the Santa Catalina Monastery is worth visiting.", es: '¡Por su comida! Deberías probar el rocoto relleno. Y vale la pena visitar el Monasterio de Santa Catalina.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Cómo es tu ciudad?":', options: ["How's your city like?", "What's your city like?", 'Do you like your city?'], answer: 1, explain: "What's … like?" },
    { type: 'mc', q: 'Un lugar con mucha vida y gente divirtiéndose es…', options: ['peaceful', 'lively', 'polluted'], answer: 1, explain: 'lively.' },
    { type: 'mc', q: 'Lima is famous ___ its food.', options: ['of', 'for', 'by'], answer: 1, explain: 'famous for.' },
    { type: 'fill', q: 'Piura is in the ___ of Peru. (norte)', answers: ['north'], explain: 'in the north of.' },
    { type: 'fill', q: 'The museum is worth ___ . (visit)', answers: ['visiting'], explain: 'worth + -ing.' },
    { type: 'fill', q: 'Paracas is on the ___ . (costa)', answers: ['coast'], explain: 'on the coast.' },
    { type: 'match', pairs: [['crowded', 'lleno de gente'], ['peaceful', 'tranquilo'], ['square', 'plaza'], ['hometown', 'ciudad natal']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "How is Cusco like?"', answers: ["What's Cusco like?", 'What is Cusco like?', "What's Cusco like"], explain: "What's … like?" },
    { type: 'translate', dir: 'es-en', q: 'La playa está llena de gente en verano.', answers: ['The beach is crowded in summer', 'The beach is crowded in the summer', 'The beach is very crowded in summer'], explain: 'crowded.' },
    { type: 'write', q: 'Describe tu ciudad o barrio (4–5 oraciones): ubicación, cómo es, por qué es famosa y una recomendación.', model: "I live in Trujillo. It's in the north of Peru, on the coast. It's sunny and quite lively. It's famous for its marinera dance and old adobe city, Chan Chan. You should visit it in spring, during the Spring Festival.", checklist: ['Ubicación con in / on / near', 'Al menos 3 adjetivos de lugar', 'famous for', 'Una recomendación con should o worth'] }
  ],
  test: [
    { type: 'mc', q: '"What\'s it like?" — Respuesta adecuada:', options: ["Yes, I like it.", "It's small and quiet.", 'I like.'], answer: 1, explain: 'Descripción.' },
    { type: 'mc', q: 'El aire de una ciudad con mucho humo de carros está…', options: ['peaceful', 'polluted', 'historic'], answer: 1, explain: 'polluted.' },
    { type: 'mc', q: '"It\'s a bit touristy" suele ser…', options: ['un elogio total', 'una crítica suave', 'una dirección'], answer: 1, explain: 'touristy.' },
    { type: 'mc', q: 'Cusco is ___ than Lima.', options: ['smaller', 'more small', 'the smallest'], answer: 0, explain: 'Comparativo.' },
    { type: 'listen', say: "It's about three hours from Lima.", options: ["It's about three hours from Lima.", "It's about three hours to Lima.", "It's about two hours from Lima."], answer: 0, explain: 'Distancia.' },
    { type: 'fill', q: "Don't ___ the night market! (no te pierdas)", answers: ['miss'], explain: "Don't miss." },
    { type: 'fill', q: 'The historic center is ___ visiting. (vale la pena)', answers: ['worth'], explain: 'worth.' },
    { type: 'fix', q: 'Corrige: "Arequipa is famous of its food."', answers: ['Arequipa is famous for its food.', 'Arequipa is famous for its food'], explain: 'famous for.' },
    { type: 'translate', dir: 'es-en', q: 'Deberías visitar el centro histórico.', answers: ['You should visit the historic center', 'You should visit the historic centre', 'You should visit the old town'], explain: 'should.' },
    { type: 'order', words: ['is', 'The', 'very', 'village', 'peaceful'], answer: 'The village is very peaceful', explain: 'Adjetivo de lugar.' }
  ],
  summary: {
    rules: ["What's … like? = ¿Cómo es…?", 'Ubicación: in the north of / on the coast / near / … hours from.', 'Ambiente: lively, quiet, peaceful, crowded, historic, polluted.', 'famous for; You should visit; worth visiting.'],
    avoid: ['"How is it like?".', '"famous of".', 'Confundir What\'s it like? con Do you like it?'],
    remember: 'Dónde, cómo es, por qué es famosa, qué recomiendas.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — like (preposition)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/like_2' },
    { name: 'Wikipedia — Arequipa', url: 'https://en.wikipedia.org/wiki/Arequipa' }
  ],
  verification: 'Estructura What\'s it like? y adjetivos revisados con el diccionario Oxford. Datos de Arequipa (sur del Perú, volcanes cercanos, centro histórico de sillar blanco, Monasterio de Santa Catalina) contrastables en la entrada de Wikipedia citada; los de Trujillo (marinera, Chan Chan, Festival de la Primavera) son de conocimiento general. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
