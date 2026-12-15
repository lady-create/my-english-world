export default {
  id: 'A1-046',
  objective: 'Describir tu barrio: qué lugares hay, cómo es, qué te gusta y qué falta, combinando there is/are, adjetivos y preposiciones.',
  learn: [
    'Unos 14 lugares del barrio (bakery, gym, post office…).',
    'Adjetivos para describir zonas: quiet, noisy, safe, lively, crowded.',
    'Cómo decir lo que te gusta y lo que no hay: There isn\'t a…, I wish there was…',
    'Preguntas para conocer el barrio de otra persona.'
  ],
  realLife: 'Hablar de dónde vives es tema obligado al conocer gente, buscar vivienda o mostrar tu ciudad a una visita.',
  prereq: ['A1-042 There Is / There Are: Negative and Questions', 'A1-045 Next to, Between, Opposite'],
  sections: [
    { type: 'text', title: '1. Lugares del barrio', html: `
<table class="t"><tr><th>Inglés</th><th>Español</th><th>Inglés</th><th>Español</th></tr>
<tr><td>neighborhood</td><td>barrio, vecindario</td><td>post office</td><td>oficina de correos</td></tr>
<tr><td>supermarket</td><td>supermercado</td><td>gas station</td><td>grifo, gasolinera</td></tr>
<tr><td>bakery</td><td>panadería</td><td>library</td><td>biblioteca</td></tr>
<tr><td>gym</td><td>gimnasio</td><td>church</td><td>iglesia</td></tr>
<tr><td>park</td><td>parque</td><td>bus stop</td><td>paradero</td></tr>
<tr><td>mall</td><td>centro comercial</td><td>subway station</td><td>estación de metro</td></tr></table>
<p><b>Falso amigo:</b> <i>library</i> = biblioteca. "Librería" = <i>bookstore</i>.</p>
<p><b>neighborhood</b> (US) / <b>neighbourhood</b> (UK). <b>neighbor</b> = vecino.</p>` },
    { type: 'text', title: '2. Cómo describir tu barrio', html: `
<ol><li><b>Dónde y cómo es:</b> <i>I live in Miraflores. It's a quiet and safe neighborhood.</i></li>
<li><b>Qué hay:</b> <i>There's a big park and there are a lot of cafés and restaurants.</i></li>
<li><b>Ubicación de tu casa:</b> <i>My apartment is next to a bakery, across from the park.</i></li>
<li><b>Qué te gusta / qué falta:</b> <i>I love it because everything is near. But there isn't a good gym, and the traffic is terrible.</i></li></ol>
<p><b>Adjetivos útiles:</b> quiet (tranquilo) ↔ noisy (ruidoso) · safe (seguro) ↔ dangerous (peligroso) · lively (animado) · crowded (lleno de gente) · clean ↔ dirty · green (con áreas verdes).</p>
<p><b>Expresar un deseo:</b> <i>I wish there was a library.</i> (Ojalá hubiera una biblioteca.) — estructura que verás a fondo en B1; aquí úsala como frase fija.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'neighborhood', es: 'barrio, vecindario', sounds: 'NÉI-ber-jud', ipa: 'ˈneɪbərˌhʊd', ex: 'My neighborhood is very quiet.', exEs: 'Mi barrio es muy tranquilo.', notes: 'gh mudo.' },
      { en: 'quiet', es: 'tranquilo, silencioso', sounds: 'KUÁI-et', ipa: 'ˈkwaɪət', ex: "It's a quiet street.", exEs: 'Es una calle tranquila.', notes: '≠ quite (bastante).' },
      { en: 'noisy', es: 'ruidoso', sounds: 'NÓI-zi', ipa: 'ˈnɔɪzi', ex: 'The area is noisy at night.', exEs: 'La zona es ruidosa de noche.', notes: 'noise = ruido.' },
      { en: 'safe', es: 'seguro', sounds: 'séif', ipa: 'seɪf', ex: 'Is it safe to walk at night?', exEs: '¿Es seguro caminar de noche?', notes: 'Opuesto: dangerous.' },
      { en: 'lively', es: 'animado, con vida', sounds: 'LÁIV-li', ipa: 'ˈlaɪvli', ex: 'Barranco is very lively on weekends.', exEs: 'Barranco es muy animado los fines de semana.', notes: '/aɪ/ como en live (adjetivo).' },
      { en: 'crowded', es: 'lleno de gente, abarrotado', sounds: 'KRÁU-did', ipa: 'ˈkraʊdɪd', ex: 'The mall is crowded on Saturdays.', exEs: 'El centro comercial está lleno los sábados.', notes: 'crowd = multitud.' },
      { en: 'library', es: 'biblioteca', sounds: 'LÁI-bre-ri', ipa: 'ˈlaɪˌbrɛri', ex: "There's a public library near my house.", exEs: 'Hay una biblioteca pública cerca de mi casa.', notes: 'Falso amigo: librería = bookstore.' },
      { en: 'post office', es: 'oficina de correos', sounds: 'PÓUST o-fis', ipa: 'ˈpoʊst ˌɔfɪs', ex: 'The post office is next to the bank.', exEs: 'Correos está al lado del banco.', notes: 'Acento en post.' },
      { en: 'gas station', es: 'grifo, gasolinera', sounds: 'GAS stei-shen', ipa: 'ˈɡæs ˌsteɪʃən', ex: "There's a gas station on the corner.", exEs: 'Hay un grifo en la esquina.', notes: 'UK: petrol station.' },
      { en: 'bus stop', es: 'paradero', sounds: 'BÁS stop', ipa: 'ˈbʌs ˌstɑp', ex: 'The bus stop is in front of my building.', exEs: 'El paradero está delante de mi edificio.', notes: 'Acento en bus.' },
      { en: 'mall', es: 'centro comercial', sounds: 'mol', ipa: 'mɔl', ex: "There's a big mall ten minutes away.", exEs: 'Hay un centro comercial grande a diez minutos.', notes: 'US. UK: shopping centre.' },
      { en: 'neighbor', es: 'vecino, vecina', sounds: 'NÉI-ber', ipa: 'ˈneɪbər', ex: 'My neighbors are very friendly.', exEs: 'Mis vecinos son muy amables.', notes: 'UK: neighbour.' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p>Cuidado con <i>quiet</i> /ˈkwaɪət/ (dos sílabas) vs. <i>quite</i> /kwaɪt/ (una), y con <i>library</i> /ˈlaɪˌbrɛri/.</p>`,
      items: [{ en: 'quiet, quite', ipa: 'ˈkwaɪət · kwaɪt' }, { en: 'neighborhood', ipa: 'ˈneɪbərˌhʊd' }, { en: 'library', ipa: 'ˈlaɪˌbrɛri' }, { en: "It's a quiet and safe neighborhood.", ipa: 'ɪts ə ˈkwaɪət ən ˈseɪf ˈneɪbərˌhʊd' }] },
    { type: 'secrets', items: [
      { t: 'Library ≠ librería', d: 'Si preguntas "Where can I buy books? Is there a library?" te mandarán a un lugar donde los libros se prestan, no se venden. Para comprar: bookstore.' },
      { t: 'Minutos en vez de metros', d: 'Los angloparlantes suelen dar distancias en tiempo: It\'s a five-minute walk / a ten-minute drive. Fíjate: five-minute sin -s, con guion.' },
      { t: 'Preguntas para conversar', d: 'What\'s your neighborhood like? / Is it safe? / Is there a good place to eat near you? Con estas preguntas puedes mantener una charla de cinco minutos.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: conversación con una compañera nueva', lines: [
      { who: 'Megan', en: "What's your neighborhood like?", es: '¿Cómo es tu barrio?' },
      { who: 'You', en: "It's quiet and safe. There's a big park and a lot of cafés.", es: 'Es tranquilo y seguro. Hay un parque grande y muchos cafés.' },
      { who: 'Megan', en: 'Is there a gym?', es: '¿Hay gimnasio?' },
      { who: 'You', en: "No, there isn't. I wish there was a gym! But the mall is a ten-minute walk.", es: 'No. ¡Ojalá hubiera uno! Pero el centro comercial está a diez minutos caminando.' },
      { who: 'Megan', en: 'Sounds nice. Mine is very lively, but it\'s noisy at night.', es: 'Suena bien. El mío es muy animado, pero es ruidoso de noche.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"biblioteca" =', options: ['bookstore', 'library', 'librery'], answer: 1, explain: 'library.' },
    { type: 'mc', q: '"tranquilo" =', options: ['quite', 'quiet', 'quit'], answer: 1, explain: 'quiet.' },
    { type: 'mc', q: '"centro comercial" (US) =', options: ['mall', 'market', 'center'], answer: 0, explain: 'mall.' },
    { type: 'mc', q: '"a diez minutos caminando" =', options: ['a ten minutes walk', 'a ten-minute walk', 'ten minutes walking far'], answer: 1, explain: 'ten-minute, sin -s.' },
    { type: 'fill', q: 'The mall is ___ on Saturdays. (lleno de gente)', answers: ['crowded'], explain: 'crowded.' },
    { type: 'fill', q: 'My ___ are very friendly. (vecinos)', answers: ['neighbors', 'neighbours'], explain: 'neighbors.' },
    { type: 'match', pairs: [['quiet', 'noisy'], ['safe', 'dangerous'], ['clean', 'dirty']], explain: 'Opuestos.' },
    { type: 'fix', q: 'Corrige: "There\'s a library where I buy books."', answers: ["There's a bookstore where I buy books", 'There is a bookstore where I buy books'], explain: 'Comprar → bookstore.' },
    { type: 'translate', dir: 'es-en', q: 'Mi barrio es tranquilo y seguro.', answers: ['My neighborhood is quiet and safe', 'My neighbourhood is quiet and safe'], explain: 'quiet and safe.' },
    { type: 'speak', say: "I live in a quiet neighborhood. There's a big park and a lot of cafés, but there isn't a gym.", es: 'Vivo en un barrio tranquilo. Hay un parque grande y muchos cafés, pero no hay gimnasio.' }
  ],
  test: [
    { type: 'mc', q: '"What\'s your neighborhood like?" pregunta…', options: ['si te gusta tu barrio', 'cómo es tu barrio', 'dónde está tu barrio'], answer: 1, explain: 'What… like? = ¿cómo es?' },
    { type: 'mc', q: '"grifo / gasolinera" (US) =', options: ['petrol station', 'gas station', 'gasoline store'], answer: 1, explain: 'gas station.' },
    { type: 'mc', q: '"animado" (barrio) =', options: ['lively', 'lovely', 'alive'], answer: 0, explain: 'lively.' },
    { type: 'mc', q: '"Ojalá hubiera una biblioteca" =', options: ['I wish there was a library.', 'I want there is a library.', 'I hope have a library.'], answer: 0, explain: 'Frase fija.' },
    { type: 'fill', q: 'The ___ stop is in front of my building. (paradero)', answers: ['bus'], explain: 'bus stop.' },
    { type: 'fill', q: 'Is it ___ to walk at night? (seguro)', answers: ['safe'], explain: 'safe.' },
    { type: 'fix', q: 'Corrige: "It\'s a five minutes walk."', answers: ["It's a five-minute walk", 'It is a five-minute walk', "It's a five minute walk"], explain: 'five-minute.' },
    { type: 'fix', q: 'Corrige: "My neighborhood is very quite."', answers: ['My neighborhood is very quiet', 'My neighbourhood is very quiet'], explain: 'quiet.' },
    { type: 'translate', dir: 'es-en', q: 'Hay un grifo en la esquina.', answers: ["There's a gas station on the corner", 'There is a gas station on the corner', "There's a petrol station on the corner"], explain: 'on the corner.' },
    { type: 'write', q: 'Describe tu barrio en 5–7 frases: cómo es, qué hay, dónde está tu casa, qué te gusta y qué falta.', model: "I live in Surco. It's a quiet and green neighborhood. There's a big park and there are some nice cafés. My apartment is next to a bakery, across from the park. I love it because it's safe. But there isn't a library, and the traffic is terrible in the morning.", checklist: ['¿Usaste there is/are (y una negativa)?', '¿Usaste al menos dos adjetivos?', '¿Ubicaste tu casa con next to / across from?', '¿Dijiste qué te gusta y qué falta?'] },
    { type: 'mc', q: '"librería" (donde compras libros) =', options: ['library', 'bookstore', 'bookery'], answer: 1, explain: 'bookstore.' }
  ],
  summary: {
    rules: ['Lugares: library, bakery, post office, gas station, mall, bus stop…', 'Adjetivos: quiet, noisy, safe, lively, crowded.', 'Estructura: cómo es → qué hay → dónde está tu casa → opinión.', "Distancias: It's a ten-minute walk."],
    avoid: ['library para "librería".', '"quite" por quiet.', '"a five minutes walk".'],
    remember: "What's your neighborhood like? = ¿Cómo es tu barrio?"
  },
  sources: [
    { name: 'Cambridge Dictionary — library / bookstore', url: 'https://dictionary.cambridge.org/dictionary/english/library' },
    { name: 'British Council LearnEnglish — Places in a town', url: 'https://learnenglish.britishcouncil.org/vocabulary/a1-a2-vocabulary/places-in-a-town' }
  ],
  verification: 'Vocabulario contrastado con Cambridge y British Council, con variantes US/UK señaladas. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
