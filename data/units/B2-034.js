export default {
  id: 'B2-034',
  objective: 'Acortar oraciones relativas con participios (-ing y -ed) y con infinitivos: the man sitting there, a book written in 1900, the first person to arrive.',
  learn: [
    'Activa → -ing: The woman who is talking to Ana → The woman talking to Ana.',
    'Pasiva → participio: The car that was stolen yesterday → The car stolen yesterday.',
    'Tras first, last, only, next y superlativos → to + verbo: She was the first person to arrive.',
    'Solo se reducen cláusulas cuyo relativo es sujeto: ✗ The book I reading. (el relativo es objeto: no se reduce así).'
  ],
  realLife: 'Para escribir y hablar de forma más compacta y natural, y entender textos periodísticos y académicos.',
  prereq: ['B1-053 Defining Relative Clauses', 'B1-055 Leaving Out the Relative Pronoun', 'B2-012 Passive Infinitives and Gerunds'],
  sections: [
    { type: 'grammar', title: '1. Reducir con participios', html: `
<table class="t"><tr><th>Completa</th><th>Reducida</th><th>Tipo</th></tr>
<tr><td><i>The man <b>who is sitting</b> by the window…</i></td><td><i>The man <b>sitting</b> by the window…</i></td><td>activa → -ing</td></tr>
<tr><td><i>Students <b>who want</b> to join…</i></td><td><i>Students <b>wanting</b> to join…</i></td><td>activa → -ing</td></tr>
<tr><td><i>A house <b>that was built</b> in 1920…</i></td><td><i>A house <b>built</b> in 1920…</i></td><td>pasiva → participio</td></tr>
<tr><td><i>The products <b>which are sold</b> here…</i></td><td><i>The products <b>sold</b> here…</i></td><td>pasiva → participio</td></tr></table>
<div class="card inner"><p>Se quita el relativo y el verbo <i>be</i> (o se convierte el verbo en -ing). Funciona también con no definitorias: <i>The castle, <b>built</b> in 1500, is now a museum.</i></p></div>` },
    { type: 'grammar', title: '2. Reducir con infinitivo', html: `
<table class="t"><tr><th>Completa</th><th>Reducida</th></tr>
<tr><td><i>She was the first woman <b>who flew</b> across the ocean.</i></td><td><i>She was the first woman <b>to fly</b> across the ocean.</i></td></tr>
<tr><td><i>He's the only one <b>who knows</b> the password.</i></td><td><i>He's the only one <b>to know</b> the password.</i></td></tr>
<tr><td><i>the last person <b>who leaves</b></i></td><td><i>the last person <b>to leave</b></i></td></tr></table>
<div class="card inner"><p>También: <i>There's a lot of work <b>to do</b>. I need something <b>to read</b>.</i> (= que hacer, que leer).</p>
<p><b>Cuidado:</b> no reduzcas si cambia el sentido o el tiempo no queda claro: <i>The man who <b>called</b> yesterday</i> ✓ (no "the man calling yesterday").</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'founded', es: 'fundado', sounds: 'FÁUN-ded', ipa: 'ˈfaʊndəd', ex: 'A company founded in 1990.', exEs: 'Una empresa fundada en 1990.', notes: '' },
      { en: 'located', es: 'ubicado', sounds: 'LÓU-kei-ted', ipa: 'ˈloʊˌkeɪtəd', ex: 'A hotel located near the beach.', exEs: 'Un hotel ubicado cerca de la playa.', notes: '' },
      { en: 'handmade', es: 'hecho a mano', sounds: 'jand-MÉID', ipa: 'ˌhændˈmeɪd', ex: 'These bags are handmade.', exEs: 'Estos bolsos están hechos a mano.', notes: '' },
      { en: 'passenger', es: 'pasajero', sounds: 'PÁ-sen-yer', ipa: 'ˈpæsəndʒər', ex: 'Passengers traveling to Cusco…', exEs: 'Los pasajeros que viajan a Cusco…', notes: '' },
      { en: 'apply', es: 'postular', sounds: 'a-PLÁI', ipa: 'əˈplaɪ', ex: 'Students applying for the grant…', exEs: 'Los estudiantes que postulan a la beca…', notes: '' },
      { en: 'grant', es: 'beca, subvención', sounds: 'GRÁNT', ipa: 'ˈɡrænt', ex: 'She got a research grant.', exEs: 'Obtuvo una beca de investigación.', notes: '' },
      { en: 'artisan', es: 'artesano', sounds: 'ÁR-ti-zan', ipa: 'ˈɑrtəzən', ex: 'Products made by artisans.', exEs: 'Productos hechos por artesanos.', notes: '' },
      { en: 'damaged', es: 'dañado', sounds: 'DÁ-micht', ipa: 'ˈdæmɪdʒd', ex: 'Buildings damaged by the earthquake…', exEs: 'Los edificios dañados por el terremoto…', notes: '' },
      { en: 'the first to', es: 'el primero en', sounds: 'da FÉRST tu', ipa: 'ðə ˈfərst tu', ex: 'She was the first to arrive.', exEs: 'Fue la primera en llegar.', notes: '' },
      { en: 'the only one to', es: 'el único en/que', sounds: 'di ÓUN-li uan tu', ipa: 'ði ˈoʊnli ˈwʌn tu', ex: 'He was the only one to pass.', exEs: 'Fue el único que aprobó.', notes: '' },
      { en: 'take part in', es: 'participar en', sounds: 'teik PÁRT in', ipa: 'ˌteɪk ˈpɑrt ɪn', ex: 'People taking part in the race…', exEs: 'Las personas que participan en la carrera…', notes: '' },
      { en: 'sign', es: 'letrero', sounds: 'SÁIN', ipa: 'ˈsaɪn', ex: 'A sign saying "No entry".', exEs: 'Un letrero que dice "Prohibido el paso".', notes: '' }
    ] },
    { type: 'pron', title: '4. Participios en -ed', html: `<p>Repasa: <i>founded</i> /ˈfaʊndəd/ y <i>located</i> /ˈloʊˌkeɪtəd/ suman una sílaba (/əd/ tras t/d); <i>damaged</i> /ˈdæmɪdʒd/ y <i>called</i> /ˈkɔld/ terminan en /d/; <i>stopped</i> /ˈstɑpt/ termina en /t/.</p>`,
      items: [{ en: 'a company founded in 1990', ipa: 'ə ˈkʌmpəni ˈfaʊndəd ɪn ˌnaɪnˈtin ˈnaɪnti' }, { en: 'a hotel located near the beach', ipa: 'ə hoʊˈtɛl ˈloʊˌkeɪtəd ˈnɪr ðə ˈbitʃ' }, { en: 'damaged', ipa: 'ˈdæmɪdʒd' }, { en: 'the first to arrive', ipa: 'ðə ˈfərst tu əˈraɪv' }] },
    { type: 'secrets', items: [
      { t: 'El estilo de los letreros y anuncios', d: '"Passengers traveling to Cusco, please go to gate 5" o "Items left unattended will be removed" son reducciones típicas de aeropuertos y estaciones.' },
      { t: 'Ahorra palabras en el examen', d: 'En el writing de B2, reducir relativas hace tu texto más fluido y muestra dominio: "The report published last week shows…".' },
      { t: 'No todos los -ing son reducciones', d: 'En "I saw a man crossing the street", crossing describe lo que hacía. Funciona igual, pero no siempre hay un "who was" escondido claro. No te preocupes: el sentido es el mismo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en el aeropuerto', lines: [
      { who: 'Speaker', en: "Passengers traveling to Cusco, please proceed to gate 5.", es: 'Pasajeros que viajan a Cusco, diríjanse a la puerta 5.' },
      { who: 'Marta', en: "That's us! Do you have the bag bought at the market?", es: '¡Somos nosotros! ¿Tienes la bolsa comprada en el mercado?' },
      { who: 'Rafa', en: "Yes, the one made by that artisan from Puno.", es: 'Sí, la hecha por ese artesano de Puno.' },
      { who: 'Speaker', en: "Bags left unattended will be removed.", es: 'Las maletas que se dejen sin vigilancia serán retiradas.' },
      { who: 'Marta', en: "Look, that man standing by the gate is waving at us.", es: 'Mira, ese hombre parado junto a la puerta nos está saludando.' },
      { who: 'Rafa', en: "It's our guide! He's always the first to arrive.", es: '¡Es nuestro guía! Siempre es el primero en llegar.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The woman ___ to Ana is my boss.', options: ['talking', 'talked', 'to talk'], answer: 0, explain: 'Activa → -ing.' },
    { type: 'mc', q: 'A house ___ in 1920 was sold yesterday.', options: ['built', 'building', 'to build'], answer: 0, explain: 'Pasiva → participio.' },
    { type: 'mc', q: 'She was the first person ___ .', options: ['to arrive', 'arriving', 'arrived'], answer: 0, explain: 'first + to.' },
    { type: 'fill', q: 'A hotel ___ near the beach. (ubicado: locate)', answers: ['located'], explain: 'located.' },
    { type: 'fill', q: 'Passengers ___ to Cusco, go to gate 5. (travel)', answers: ['traveling', 'travelling'], explain: 'traveling.' },
    { type: 'fill', q: 'He was the only one ___ pass the exam.', answers: ['to'], explain: 'the only one to.' },
    { type: 'match', pairs: [['founded', 'fundado'], ['damaged', 'dañado'], ['artisan', 'artesano'], ['grant', 'beca']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Reduce: "The products which are sold here are organic."', answers: ['The products sold here are organic.'], explain: 'Pasiva → participio.' },
    { type: 'translate', dir: 'es-en', q: 'Fue la primera en llegar.', answers: ['She was the first to arrive', 'She was the first one to arrive', 'She was the first person to arrive', 'He was the first to arrive', 'He was the first one to arrive', 'He was the first person to arrive'], explain: 'first + to.' },
    { type: 'speak', say: 'Passengers traveling to Cusco, please go to gate five.', es: 'Estilo de anuncio.' },
    { type: 'write', q: 'Describe tu ciudad o barrio en 4 oraciones usando relativas reducidas: dos con -ing, una con participio y una con first/only + to.', model: "My city has a beautiful cathedral built in the 17th century. The people living in the old town are very friendly. There are many restaurants serving traditional food. Our neighborhood was the first in the city to have a public library.", checklist: ['Dos reducciones con -ing', 'Una con participio pasado', 'Una con first/only/last + to'] }
  ],
  test: [
    { type: 'mc', q: 'Buildings ___ by the earthquake are being repaired.', options: ['damaged', 'damaging', 'to damage'], answer: 0, explain: 'Pasiva → participio.' },
    { type: 'mc', q: 'Students ___ to join the club should email me.', options: ['wanting', 'wanted', 'to want'], answer: 0, explain: 'Activa → -ing.' },
    { type: 'mc', q: '¿Cuál NO es una reducción correcta de "The man who called yesterday"?', options: ['The man calling yesterday', 'The man who called yesterday', 'The man that called yesterday'], answer: 0, explain: 'Con un pasado concreto, mejor no reducir.' },
    { type: 'mc', q: '"The castle, built in 1500, is now a museum." built = …', options: ['which was built', 'who built', 'which builds'], answer: 0, explain: 'Pasiva reducida.' },
    { type: 'listen', say: 'That man standing by the gate is our guide.', options: ['That man standing by the gate is our guide.', 'That man stood by the gate as our guide.', 'That man standing by the gate is our guy.'], answer: 0, explain: 'standing … guide.' },
    { type: 'fill', q: 'People ___ part in the race must register. (take)', answers: ['taking'], explain: 'taking part.' },
    { type: 'fill', q: 'There\'s a lot of work ___ do.', answers: ['to'], explain: 'work to do.' },
    { type: 'fix', q: 'Reduce: "The girl who is wearing a red hat is my sister."', answers: ['The girl wearing a red hat is my sister.'], explain: 'Activa → -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Una empresa fundada en 1990.', answers: ['A company founded in 1990', 'A company established in 1990'], explain: 'Participio.' },
    { type: 'order', words: ['the', 'He', 'last', 'was', 'leave', 'to'], answer: 'He was the last to leave', explain: 'last + to.' }
  ],
  summary: {
    rules: ['who/which + be + -ing → -ing; activa → -ing.', 'which was + participio → participio.', 'first/last/only/superlativo + to + verbo.'],
    avoid: ['Reducir cuando el relativo es objeto.', 'Reducir un pasado concreto (calling yesterday).', 'Olvidar el participio irregular (built, made).'],
    remember: 'Menos palabras, mismo significado.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (non-finite relatives)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Participle', url: 'https://en.wikipedia.org/wiki/Participle' }
  ],
  verification: 'Relativas no finitas con participio ("The man sitting on the bank was fishing") revisadas con el artículo sobre oraciones relativas en inglés; formas de participio con el artículo Participle. El uso de first/only + to + verbo sigue gramáticas de aprendizaje (no verificado con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
