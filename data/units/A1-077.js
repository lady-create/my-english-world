export default {
  id: 'A1-077',
  objective: 'Describir y comparar ciudades (clima, tamaño, transporte, costo de vida, comida, gente) usando comparativos, superlativos y as … as.',
  learn: [
    'Vocabulario para hablar de ciudades: population, cost of living, public transportation, nightlife…',
    'Comparar dos ciudades con -er / more / less / as … as.',
    'Elegir "la mejor" de varias con superlativos.',
    'Dar tu opinión: I think… / In my opinion… / For me…'
  ],
  realLife: 'Para hablar de dónde vives, recomendar destinos, decidir dónde estudiar o trabajar, y responder a la típica pregunta "What\'s your city like?".',
  prereq: ['A1-074 Than and As...As', 'A1-076 Superlatives with Most', 'A1-046 My Neighborhood'],
  sections: [
    { type: 'text', title: '1. What\'s … like?', html: `
<p><b>What's Lima like?</b> = ¿Cómo es Lima? (pide una descripción). No confundir con <i>Do you like Lima?</i> (¿Te gusta Lima?).</p>
<p>Respuesta típica: <i>It's big and busy. The food is amazing, but the traffic is terrible.</i></p>
<table class="t"><tr><th>Tema</th><th>Adjetivos</th></tr>
<tr><td>Tamaño</td><td>big, small, huge (enorme)</td></tr>
<tr><td>Ambiente</td><td>busy (ajetreada), quiet, lively (animada), safe, dangerous</td></tr>
<tr><td>Clima</td><td>hot, cold, humid (húmedo), dry, sunny, rainy</td></tr>
<tr><td>Precio</td><td>expensive, cheap, affordable (asequible)</td></tr>
<tr><td>Aspecto</td><td>modern, old, historic, clean, dirty, green (con áreas verdes)</td></tr></table>` },
    { type: 'grammar', title: '2. Cómo organizar una comparación', html: `
<ol>
<li><b>Una frase general:</b> <i>Lima and Arequipa are very different.</i></li>
<li><b>Tamaño y gente:</b> <i>Lima is much bigger than Arequipa. It has more people.</i></li>
<li><b>Clima:</b> <i>Arequipa is sunnier and drier than Lima.</i></li>
<li><b>Precio:</b> <i>Arequipa isn't as expensive as Lima.</i></li>
<li><b>Tu opinión:</b> <i>For me, Arequipa is the most beautiful city in Peru.</i></li>
</ol>
<p>Conectores útiles: <b>but</b> (pero), <b>and</b>, <b>also</b> (también), <b>however</b> (sin embargo, más formal).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "What's … like?", es: '¿Cómo es…?', sounds: 'wats … LÁIK', ipa: 'ˈwʌts … ˈlaɪk', ex: "What's your city like?", exEs: '¿Cómo es tu ciudad?', notes: 'Pide descripción.' },
      { en: 'population', es: 'población', sounds: 'pa-piu-LÉI-shon', ipa: 'ˌpɑpjəˈleɪʃən', ex: 'Lima has a population of about ten million.', exEs: 'Lima tiene una población de unos diez millones.', notes: 'about = aproximadamente.' },
      { en: 'cost of living', es: 'costo de vida', sounds: 'KÓST ov LÍ-ving', ipa: 'ˈkɔst əv ˈlɪvɪŋ', ex: 'The cost of living is higher in the capital.', exEs: 'El costo de vida es más alto en la capital.', notes: 'higher, no "more high".' },
      { en: 'public transportation', es: 'transporte público', sounds: 'PÓ-blik trans-por-TÉI-shon', ipa: 'ˈpʌblɪk ˌtrænspərˈteɪʃən', ex: 'Public transportation is better in Santiago.', exEs: 'El transporte público es mejor en Santiago.', notes: 'UK: public transport.' },
      { en: 'busy', es: 'ajetreado, con mucho movimiento', sounds: 'BÍ-zi', ipa: 'ˈbɪzi', ex: 'Downtown is busier than my neighborhood.', exEs: 'El centro tiene más movimiento que mi barrio.', notes: 'Se pronuncia "bízi".' },
      { en: 'lively', es: 'animado, con vida', sounds: 'LÁIV-li', ipa: 'ˈlaɪvli', ex: 'Barranco is the liveliest area at night.', exEs: 'Barranco es la zona más animada de noche.', notes: 'lively → livelier → liveliest.' },
      { en: 'safe', es: 'seguro', sounds: 'SÉIF', ipa: 'seɪf', ex: 'Is it safer than the capital?', exEs: '¿Es más seguro que la capital?', notes: 'safe → safer → safest.' },
      { en: 'humid', es: 'húmedo', sounds: 'JIÚ-mid', ipa: 'ˈhjumɪd', ex: 'Lima is more humid than Arequipa.', exEs: 'Lima es más húmeda que Arequipa.', notes: 'h aspirada suave.' },
      { en: 'affordable', es: 'asequible, de precio razonable', sounds: 'a-FÓR-da-bol', ipa: 'əˈfɔrdəbəl', ex: 'Housing is more affordable outside the city.', exEs: 'La vivienda es más asequible fuera de la ciudad.', notes: 'Más elegante que cheap.' },
      { en: 'nightlife', es: 'vida nocturna', sounds: 'NÁIT-laif', ipa: 'ˈnaɪtˌlaɪf', ex: 'The nightlife in Lima is great.', exEs: 'La vida nocturna en Lima es genial.', notes: 'Incontable.' },
      { en: 'capital', es: 'capital', sounds: 'KÆ-pi-rol', ipa: 'ˈkæpətəl', ex: 'Lima is the capital of Peru.', exEs: 'Lima es la capital del Perú.', notes: 'capital of (aquí sí of).' },
      { en: 'In my opinion', es: 'En mi opinión', sounds: 'in mai o-PÍN-yon', ipa: 'ɪn ˈmaɪ əˈpɪnjən', ex: "In my opinion, it's the best city to live in.", exEs: 'En mi opinión, es la mejor ciudad para vivir.', notes: 'También For me… / I think…' }
    ] },
    { type: 'pron', title: '4. Frases largas con ritmo', html: `<p>En frases comparativas el acento cae en los adjetivos y en las ciudades. Lo demás va rápido y débil.</p>`,
      items: [{ en: "What's your city like?", ipa: 'ˈwʌts jər ˈsɪti ˈlaɪk' }, { en: 'Lima is much bigger than Arequipa.', ipa: 'ˈlimə ɪz ˈmʌtʃ ˈbɪɡər ðən ˌærəˈkipə' }, { en: "It isn't as expensive as the capital.", ipa: 'ɪt ˈɪzənt əz ɪkˈspɛnsɪv əz ðə ˈkæpətəl' }, { en: 'busy', ipa: 'ˈbɪzi' }] },
    { type: 'secrets', items: [
      { t: "What's it like? ≠ Do you like it?", d: '"What\'s Cusco like?" = ¿Cómo es Cusco? "Do you like Cusco?" = ¿Te gusta Cusco? Responder "Yes, I do" a la primera es un error clásico.' },
      { t: 'Matiza tus comparaciones', d: 'Para no sonar exagerado: a bit bigger (un poco más grande), much bigger (mucho más), a lot cheaper (muchísimo más barato).' },
      { t: 'A city to live in', d: '"The best city to live in" — la preposición in va al final. Igual: a good place to work in, a nice park to walk in.' },
      { t: 'downtown / city center', d: 'Centro de la ciudad: downtown (US) / city centre (UK). "Let\'s go downtown" = vamos al centro.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: dos amigas comparan', lines: [
      { who: 'Emma', en: "So, what's Arequipa like? Is it like Lima?", es: 'Entonces, ¿cómo es Arequipa? ¿Es como Lima?' },
      { who: 'You', en: "Not really. It's smaller and quieter than Lima, and it's much sunnier.", es: 'No mucho. Es más pequeña y tranquila que Lima, y hay mucho más sol.' },
      { who: 'Emma', en: 'Is it cheaper?', es: '¿Es más barata?' },
      { who: 'You', en: "Yes, the cost of living isn't as high as in Lima. But Lima has better nightlife.", es: 'Sí, el costo de vida no es tan alto como en Lima. Pero Lima tiene mejor vida nocturna.' },
      { who: 'Emma', en: 'Which city is the most beautiful in Peru, in your opinion?', es: 'En tu opinión, ¿cuál es la ciudad más bonita del Perú?' },
      { who: 'You', en: "For me, Cusco is the most beautiful. But Arequipa is the best city to live in.", es: 'Para mí, Cusco es la más bonita. Pero Arequipa es la mejor ciudad para vivir.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"What\'s Trujillo like?" pregunta…', options: ['si te gusta Trujillo', 'cómo es Trujillo', 'dónde está Trujillo'], answer: 1, explain: "What's … like? = descripción." },
    { type: 'mc', q: '"lively" significa…', options: ['animado', 'vivo (no muerto)', 'lejano'], answer: 0, explain: 'lively = con vida, animado.' },
    { type: 'mc', q: 'Comparativo de "busy":', options: ['more busy', 'busier', 'busyer'], answer: 1, explain: 'y → ier.' },
    { type: 'fill', q: 'The cost of ___ is high in the capital. (vida)', answers: ['living'], explain: 'cost of living.' },
    { type: 'fill', q: 'Lima is the capital ___ Peru.', answers: ['of'], explain: 'capital of.' },
    { type: 'fill', q: "It's the best city to live ___.", answers: ['in'], explain: 'to live in.' },
    { type: 'match', pairs: [['humid', 'húmedo'], ['affordable', 'asequible'], ['nightlife', 'vida nocturna'], ['population', 'población']], explain: 'Vocabulario de ciudades.' },
    { type: 'order', words: ['your', "What's", 'like', 'city'], answer: "What's your city like", explain: "What's your city like?" },
    { type: 'translate', dir: 'es-en', q: 'Arequipa es más soleada que Lima.', answers: ['Arequipa is sunnier than Lima', 'Arequipa is sunnier than Lima.'], explain: 'sunny → sunnier.' },
    { type: 'write', q: 'Compara tu ciudad con otra (4–5 oraciones): tamaño, clima, precio y tu opinión.', model: "Lima and Cusco are very different. Lima is much bigger than Cusco, but Cusco is more beautiful. Lima isn't as cold as Cusco. In my opinion, Cusco is the most interesting city in Peru.", checklist: ['Usaste un comparativo con -er o more', 'Usaste as … as o not as … as', 'Usaste un superlativo', 'Diste tu opinión (In my opinion / For me / I think)'] }
  ],
  test: [
    { type: 'mc', q: '"What\'s Cusco like?" — Respuesta correcta:', options: ['Yes, I like it.', "It's beautiful and historic, but cold.", "It's in Peru."], answer: 1, explain: 'Descripción.' },
    { type: 'mc', q: 'Superlativo de "lively":', options: ['the most lively', 'the liveliest', 'the livelyest'], answer: 1, explain: 'y → iest.' },
    { type: 'mc', q: '"Downtown" significa…', options: ['las afueras', 'el centro de la ciudad', 'abajo'], answer: 1, explain: 'downtown = centro.' },
    { type: 'mc', q: '"a bit bigger" significa…', options: ['un poco más grande', 'mucho más grande', 'el más grande'], answer: 0, explain: 'a bit = un poco.' },
    { type: 'listen', say: "What's your city like?", options: ["What's your city like?", 'Do you like your city?', "What's your city's light?"], answer: 0, explain: "What's … like?" },
    { type: 'fill', q: 'Public ___ is better in Santiago. (transporte)', answers: ['transportation', 'transport'], explain: 'public transportation (US) / transport (UK).' },
    { type: 'fill', q: 'Is it ___ than the capital? (safe)', answers: ['safer'], explain: 'safer.' },
    { type: 'translate', dir: 'es-en', q: 'El costo de vida no es tan alto como en Lima.', answers: ["The cost of living isn't as high as in Lima", 'The cost of living is not as high as in Lima'], explain: 'not as high as.' },
    { type: 'translate', dir: 'es-en', q: 'En mi opinión, es la mejor ciudad para vivir.', answers: ["In my opinion, it's the best city to live in", 'In my opinion it is the best city to live in', "In my opinion it's the best city to live in", 'In my opinion, it is the best city to live in'], explain: 'the best city to live in.' },
    { type: 'translate', dir: 'en-es', q: 'Lima is more humid than Arequipa.', answers: ['Lima es más húmeda que Arequipa', 'Lima es más húmedo que Arequipa'], explain: 'more humid than.' }
  ],
  summary: {
    rules: ["What's … like? = ¿Cómo es…?", 'Comparativos y as … as para dos ciudades.', 'Superlativos para la mejor de un grupo.', 'In my opinion / For me / I think para opinar.'],
    avoid: ["Responder \"Yes, I do\" a What's … like?", '"more high" (es higher).', '"the best city to live" sin in.'],
    remember: "What's your city like? — ahora puedes responder con todo."
  },
  sources: [
    { name: "Cambridge Dictionary — Like (What's it like?)", url: 'https://dictionary.cambridge.org/grammar/british-grammar/like' },
    { name: 'Oxford Learner\'s Dictionaries — affordable', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/affordable' }
  ],
  verification: "Estructura What's … like? contrastada con Cambridge Grammar. Datos de ciudades son descripciones generales de ejemplo, no estadísticas oficiales. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada."
};
