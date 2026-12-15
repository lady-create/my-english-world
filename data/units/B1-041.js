export default {
  id: 'B1-041',
  objective: 'Contar lo que otra persona dijo usando el estilo indirecto básico: said (that) + oración, con los cambios de pronombres necesarios.',
  learn: [
    'Estilo directo: Ana said, "I\'m tired." · Estilo indirecto: Ana said (that) she was tired.',
    '"that" es opcional: He said (that) he liked the film.',
    'Los pronombres cambian según quién cuenta: "I love you" → He said he loved me.',
    'Con said (pasado), el verbo normalmente retrocede un tiempo: is → was, like → liked.'
  ],
  realLife: 'Para transmitir mensajes ("Your boss said she would call you"), contar conversaciones a amigos y escribir resúmenes de reuniones.',
  prereq: ['A2-005 Irregular Verbs I', 'A2-011 Past Continuous', 'B1-006 Past Perfect'],
  sections: [
    { type: 'grammar', title: '1. Directo e indirecto', html: `
<table class="t"><tr><th>Estilo directo</th><th>Estilo indirecto</th></tr>
<tr><td><i>Ana said, "I'<b>m</b> tired."</i></td><td><i>Ana said (that) she <b>was</b> tired.</i></td></tr>
<tr><td><i>Luis said, "I <b>like</b> the film."</i></td><td><i>Luis said (that) he <b>liked</b> the film.</i></td></tr>
<tr><td><i>My parents said, "We'<b>re</b> visiting Cusco."</i></td><td><i>My parents said (that) they <b>were</b> visiting Cusco.</i></td></tr>
<tr><td><i>She said, "I <b>can't</b> come."</i></td><td><i>She said (that) she <b>couldn't</b> come.</i></td></tr></table>
<p>En el estilo indirecto no hay comillas ni coma antes de <i>that</i>.</p>` },
    { type: 'grammar', title: '2. Pronombres y posesivos', html: `
<div class="card inner"><p>Cambian según la perspectiva de quien cuenta:</p>
<p><i>Carlos: "<b>I</b> lost <b>my</b> keys."</i> → <i>Carlos said <b>he</b> had lost <b>his</b> keys.</i></p>
<p><i>Rosa (a mí): "<b>I</b> like <b>your</b> dress."</i> → <i>Rosa said <b>she</b> liked <b>my</b> dress.</i></p>
<p><i>Mis amigos: "<b>We</b> miss <b>you</b>."</i> → <i>They said <b>they</b> missed <b>me</b>.</i></p></div>
<p>En español también pasa: <i>"Estoy cansada" → Dijo que estaba cansada.</i> El inglés y el español retroceden el tiempo de forma muy parecida.</p>
<p>⚠️ ✗ <i>She said me that…</i> → con <i>said</i> no va persona directa (lo verás en <i>say or tell</i>).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'say (said)', es: 'decir', sounds: 'SÉI / SÉD', ipa: 'ˈseɪ / ˈsɛd', ex: 'She said she was tired.', exEs: 'Dijo que estaba cansada.', notes: 'said se pronuncia /sɛd/.' },
      { en: 'message', es: 'mensaje', sounds: 'MÉ-sich', ipa: 'ˈmɛsɪdʒ', ex: 'Can I take a message?', exEs: '¿Le dejo un mensaje?', notes: '' },
      { en: 'pass on', es: 'transmitir (un mensaje)', sounds: 'pæs ÓN', ipa: 'ˌpæs ˈɑn', ex: "I'll pass on the message.", exEs: 'Le transmitiré el mensaje.', notes: '' },
      { en: 'mention', es: 'mencionar', sounds: 'MÉN-shon', ipa: 'ˈmɛnʃən', ex: 'She mentioned that she was moving.', exEs: 'Mencionó que se iba a mudar.', notes: '' },
      { en: 'miss (someone)', es: 'extrañar', sounds: 'MÍS', ipa: 'ˈmɪs', ex: 'They said they missed me.', exEs: 'Dijeron que me extrañaban.', notes: '' },
      { en: 'busy', es: 'ocupado', sounds: 'BÍ-zi', ipa: 'ˈbɪzi', ex: 'He said he was busy.', exEs: 'Dijo que estaba ocupado.', notes: '' },
      { en: 'quote', es: 'cita textual; citar', sounds: 'KUÓUT', ipa: 'ˈkwoʊt', ex: 'Use quotation marks for a direct quote.', exEs: 'Usa comillas para una cita textual.', notes: '' },
      { en: 'quotation marks', es: 'comillas', sounds: 'kuo-TÉI-shon MÁRKS', ipa: 'kwoʊˈteɪʃən ˌmɑrks', ex: 'Direct speech uses quotation marks.', exEs: 'El estilo directo usa comillas.', notes: '' },
      { en: 'according to', es: 'según', sounds: 'a-KÓR-ding tu', ipa: 'əˈkɔrdɪŋ tu', ex: 'According to Ana, the shop is closed.', exEs: 'Según Ana, la tienda está cerrada.', notes: '' },
      { en: 'keys', es: 'llaves', sounds: 'KÍIZ', ipa: 'ˈkiz', ex: 'He said he had lost his keys.', exEs: 'Dijo que había perdido sus llaves.', notes: '' },
      { en: 'call back', es: 'devolver la llamada', sounds: 'kol BÆK', ipa: 'ˌkɔl ˈbæk', ex: 'She said she would call back.', exEs: 'Dijo que devolvería la llamada.', notes: '' },
      { en: 'gossip', es: 'chisme; chismear', sounds: 'GÓ-sip', ipa: 'ˈɡɑsəp', ex: "Don't believe the gossip.", exEs: 'No creas los chismes.', notes: '' }
    ] },
    { type: 'pron', title: '4. said = /sɛd/', html: `<p>Aunque se escribe <i>said</i>, se pronuncia /sɛd/, como "sed". No digas "seid". <b>that</b> en estilo indirecto es débil: /ðət/.</p>`,
      items: [{ en: 'She said that she was tired.', ipa: 'ʃi ˈsɛd ðət ʃi wəz ˈtaɪərd' }, { en: 'He said he liked it.', ipa: 'hi ˈsɛd hi ˈlaɪkt ɪt' }, { en: 'said', ipa: 'ˈsɛd' }, { en: 'message', ipa: 'ˈmɛsɪdʒ' }] },
    { type: 'secrets', items: [
      { t: 'Igual que en español', d: '"Dijo que estaba", "dijo que podía", "dijo que había ido": si en español retrocedes el tiempo, en inglés también.' },
      { t: 'Omitir that', d: 'En conversación casi siempre se omite "that": "She said she was tired". En textos formales se suele mantener.' },
      { t: 'Recados', d: '"Your mom called. She said she\'d be late." Así se dejan recados en casa o en la oficina.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: dejar un recado', lines: [
      { who: 'Roommate', en: 'Hey, your sister called while you were out.', es: 'Oye, tu hermana llamó mientras no estabas.' },
      { who: 'You', en: 'Oh! What did she say?', es: '¡Ah! ¿Qué dijo?' },
      { who: 'Roommate', en: 'She said she was in Lima for the weekend.', es: 'Dijo que estaba en Lima por el fin de semana.' },
      { who: 'You', en: 'Really? Did she say where she was staying?', es: '¿En serio? ¿Dijo dónde se estaba quedando?' },
      { who: 'Roommate', en: 'She said she was at a hotel in Miraflores and that she wanted to see you.', es: 'Dijo que estaba en un hotel en Miraflores y que quería verte.' },
      { who: 'You', en: "Great! I'll call her back now. Thanks for passing on the message.", es: '¡Genial! La llamo ahora. Gracias por darme el mensaje.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Ana: "I\'m tired." → Ana said she ___ tired.', options: ['was', 'is been', 'were'], answer: 0, explain: 'is → was.' },
    { type: 'mc', q: 'Luis: "I like the film." → Luis said he ___ the film.', options: ['liked', 'likes to', 'like'], answer: 0, explain: 'like → liked.' },
    { type: 'mc', q: 'Rosa (a ti): "I like your dress." → Rosa said she liked ___ dress.', options: ['my', 'your', 'her'], answer: 0, explain: 'your → my (perspectiva).' },
    { type: 'fill', q: 'She: "I can\'t come." → She said she ___ come.', answers: ["couldn't", 'could not'], explain: "can't → couldn't." },
    { type: 'fill', q: "I'll pass ___ the message.", answers: ['on'], explain: 'pass on.' },
    { type: 'fill', q: 'They: "We miss you." → They said they missed ___ .', answers: ['me'], explain: 'you → me.' },
    { type: 'match', pairs: [['mention', 'mencionar'], ['according to', 'según'], ['quotation marks', 'comillas'], ['gossip', 'chisme']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "He said, that he is busy."', answers: ['He said that he was busy.', 'He said he was busy.', 'He said that he was busy'], explain: 'Sin coma; is → was.' },
    { type: 'translate', dir: 'es-en', q: 'Dijo que estaba cansada.', answers: ['She said she was tired', 'She said that she was tired'], explain: 'said + was.' },
    { type: 'speak', say: "My sister said she was in Lima and wanted to see me.", es: 'Cuenta lo que alguien te dijo.' }
  ],
  test: [
    { type: 'mc', q: 'My parents: "We\'re visiting Cusco." → They said they ___ visiting Cusco.', options: ['were', 'are being', 'was'], answer: 0, explain: 'are → were.' },
    { type: 'mc', q: '¿Cuál es estilo indirecto?', options: ['She said she was hungry.', 'She said, "I\'m hungry."'], answer: 0, explain: 'Sin comillas.' },
    { type: 'mc', q: '"that" en "He said (that) he was busy" es…', options: ['opcional', 'obligatorio'], answer: 0, explain: 'Se puede omitir.' },
    { type: 'mc', q: 'Carlos: "I lost my keys." → Carlos said he had lost ___ keys.', options: ['his', 'my', 'their'], answer: 0, explain: 'my → his.' },
    { type: 'listen', say: 'She said she would call back.', options: ['She said she would call back.', 'She said she will come back.', 'She says she would call back.'], answer: 0, explain: 'said / call back.' },
    { type: 'fill', q: '___ to Ana, the shop is closed. (según)', answers: ['According'], explain: 'According to.' },
    { type: 'fill', q: 'He: "I\'m busy." → He said he ___ busy.', answers: ['was'], explain: 'am → was.' },
    { type: 'fix', q: 'Corrige: "She said me that she was tired."', answers: ['She said that she was tired.', 'She said she was tired.', 'She told me that she was tired.', 'She told me she was tired.'], explain: 'said sin persona / told me.' },
    { type: 'translate', dir: 'es-en', q: 'Dijeron que me extrañaban.', answers: ['They said they missed me', 'They said that they missed me'], explain: 'miss → missed.' },
    { type: 'order', words: ['she', 'said', 'was', 'busy', 'she'], answer: 'she said she was busy', explain: 'said + oración.' }
  ],
  summary: {
    rules: ['said (that) + oración.', 'El verbo retrocede: is → was, like → liked, can → could.', 'Pronombres y posesivos cambian según quién cuenta.'],
    avoid: ['"said me".', 'Coma o comillas en estilo indirecto.'],
    remember: 'Dijo que estaba = said she was.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Wikipedia — Sequence of tenses', url: 'https://en.wikipedia.org/wiki/Sequence_of_tenses' }
  ],
  verification: 'Estructura del estilo indirecto y cambio de tiempos y pronombres revisados con las descripciones del estilo indirecto y la concordancia de tiempos. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
