export default {
  id: 'A1-064',
  objective: 'Hacer peticiones más corteses con Could you…? y Could I…?, y elegir el nivel de cortesía adecuado según la situación.',
  learn: [
    'Could you + verbo…? = ¿Podría usted…? / ¿Podrías…? (más cortés que Can you).',
    'Could I + verbo…? = ¿Podría…? para pedir permiso con delicadeza.',
    'La escala de cortesía: Can you… → Could you… → Could you possibly…?',
    'Responder: Sure / Of course / Certainly — y decir que no con tacto.'
  ],
  realLife: 'Para hablar con desconocidos, en hoteles, oficinas, aeropuertos o con tu jefe, donde un tono demasiado directo puede sonar rudo.',
  prereq: ['A1-063 Can for Permission and Requests', "A1-058 I'd Like..."],
  sections: [
    { type: 'grammar', title: '1. Could you…? / Could I…?', html: `
<p><b>could</b> funciona igual que can (sin do, sin to, sin -s), pero en peticiones suena <b>más suave y respetuoso</b>.</p>
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>Could you + verbo (+ please)?</td><td>Could you help me, please?</td></tr>
<tr><td>Could I + verbo (+ please)?</td><td>Could I ask you something?</td></tr>
<tr><td>Could I have + cosa?</td><td>Could I have a receipt, please?</td></tr></table>
<p>¡Ojo! Aquí <i>could</i> <b>no es pasado</b>. Es simplemente una forma más amable de pedir en presente.</p>
<p>Respuestas: <i>Sure.</i> · <i>Of course.</i> · <b>Certainly.</b> (formal, típico en servicios) · <i>I'm sorry, I can't right now.</i> (fíjate: se responde con <b>can</b>, no con could).</p>` },
    { type: 'grammar', title: '2. La escala de cortesía', html: `
<table class="t"><tr><th>Nivel</th><th>Ejemplo</th><th>Cuándo</th></tr>
<tr><td>Directo</td><td>Open the window.</td><td>Instrucciones claras, familia, emergencias.</td></tr>
<tr><td>Amable</td><td>Can you open the window, please?</td><td>Amigos, compañeros.</td></tr>
<tr><td>Cortés</td><td>Could you open the window, please?</td><td>Desconocidos, trabajo, servicios.</td></tr>
<tr><td>Muy cortés</td><td>Could you possibly open the window?</td><td>Pedidos que molestan un poco, personas de autoridad.</td></tr></table>
<p>En inglés la cortesía se nota mucho: es mejor pasarse de amable que quedarse corto.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Could you…?', es: '¿Podría(s)…?', sounds: 'KÚ-yu / KÚ-dʒu', ipa: 'ˈkʊd ju', ex: 'Could you help me with my bags?', exEs: '¿Podría ayudarme con mis maletas?', notes: 'La l es muda. could you se une: "kújiu".' },
      { en: 'Could I…?', es: '¿Podría (yo)…?', sounds: 'KÚ-dai', ipa: 'ˈkʊd aɪ', ex: 'Could I see the room?', exEs: '¿Podría ver la habitación?', notes: 'Permiso cortés.' },
      { en: 'Certainly.', es: 'Por supuesto. / Desde luego.', sounds: 'SÉR-ten-li', ipa: 'ˈsɜrtənli', ex: 'Could I have some water? — Certainly.', exEs: '¿Me podría dar agua? — Por supuesto.', notes: 'Muy usado por recepcionistas.' },
      { en: 'possibly', es: 'por casualidad (cortesía)', sounds: 'PÁ-si-bli', ipa: 'ˈpɑsəbli', ex: 'Could you possibly call me later?', exEs: '¿Podrías llamarme más tarde, si es posible?', notes: 'Suaviza la petición.' },
      { en: 'speak more slowly', es: 'hablar más despacio', sounds: 'spík mor SLÓU-li', ipa: 'ˈspik mɔr ˈsloʊli', ex: 'Could you speak more slowly, please?', exEs: '¿Podría hablar más despacio, por favor?', notes: '¡Imprescindible!' },
      { en: 'spell', es: 'deletrear', sounds: 'SPÉL', ipa: 'spɛl', ex: 'Could you spell that, please?', exEs: '¿Podría deletrearlo, por favor?', notes: 'Visto en A0.' },
      { en: 'write it down', es: 'anotarlo', sounds: 'ráit it DÁUN', ipa: 'ˈraɪt ɪt ˈdaʊn', ex: 'Could you write it down for me?', exEs: '¿Me lo podría anotar?', notes: 'Útil con direcciones y números.' },
      { en: 'call back', es: 'volver a llamar', sounds: 'kol BÆK', ipa: 'ˈkɔl ˈbæk', ex: 'Could you call me back later?', exEs: '¿Podrías llamarme más tarde?', notes: 'call me back.' },
      { en: 'wait a moment', es: 'esperar un momento', sounds: 'wéit a MÓU-ment', ipa: 'ˈweɪt ə ˈmoʊmənt', ex: 'Could you wait a moment, please?', exEs: '¿Podría esperar un momento?', notes: 'También Just a moment.' },
      { en: 'show', es: 'mostrar, enseñar', sounds: 'SHÓU', ipa: 'ʃoʊ', ex: 'Could you show me on the map?', exEs: '¿Me podría mostrar en el mapa?', notes: 'show me = muéstrame.' },
      { en: 'pass', es: 'pasar (algo a alguien)', sounds: 'PÆS', ipa: 'pæs', ex: 'Could you pass the salt?', exEs: '¿Me pasas la sal?', notes: 'En la mesa.' },
      { en: 'right now', es: 'ahora mismo', sounds: 'ráit NÁU', ipa: 'ˈraɪt ˈnaʊ', ex: "I'm sorry, I can't right now.", exEs: 'Lo siento, ahora mismo no puedo.', notes: 'Para decir que no con tacto.' }
    ] },
    { type: 'pron', title: '4. could: la l muda y la unión', html: `<p><b>could</b> rima con <i>good</i> y <i>wood</i>: /kʊd/. La <b>l</b> no se pronuncia. Con <i>you</i>, la d y la y se funden en /dʒ/: "kú-ju".</p>`,
      items: [{ en: 'could', ipa: 'kʊd' }, { en: 'Could you help me?', ipa: 'ˈkʊdʒu ˈhɛlp mi' }, { en: 'Could I have the bill?', ipa: 'ˈkʊd aɪ ˈhæv ðə ˈbɪl' }, { en: 'Could you speak more slowly, please?', ipa: 'ˈkʊdʒu ˈspik mɔr ˈsloʊli ˈpliz' }] },
    { type: 'secrets', items: [
      { t: 'Tu frase salvavidas', d: '"Could you speak more slowly, please?" y "Could you repeat that, please?" son las dos frases más útiles de todo el nivel A1. Úsalas sin vergüenza.' },
      { t: 'No respondas con could', d: '"Could you help me?" → "Yes, I can" o simplemente "Sure!". Responder "Yes, I could" suena raro.' },
      { t: 'Would you…? también vale', d: '"Would you close the door, please?" es igual de cortés. Could pregunta por la posibilidad; would, por la voluntad. A tu nivel, son intercambiables.' },
      { t: 'Thank you so much', d: 'Después de una petición cortés, cierra igual: "Thank you so much!" o "I really appreciate it." (te lo agradezco mucho).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la recepción del hotel', lines: [
      { who: 'Receptionist', en: 'Good afternoon. How can I help you?', es: 'Buenas tardes. ¿En qué le puedo ayudar?' },
      { who: 'You', en: "Hi. I have a reservation. Could you speak more slowly, please? My English isn't very good.", es: 'Hola. Tengo una reserva. ¿Podría hablar más despacio, por favor? Mi inglés no es muy bueno.' },
      { who: 'Receptionist', en: "Of course. Could I see your passport, please?", es: 'Por supuesto. ¿Podría ver su pasaporte, por favor?' },
      { who: 'You', en: 'Here you are. Could I have a room on a high floor?', es: 'Aquí tiene. ¿Podría tener una habitación en un piso alto?' },
      { who: 'Receptionist', en: "Certainly. Room 905. The Wi-Fi password is on this card.", es: 'Desde luego. Habitación 905. La contraseña del wifi está en esta tarjeta.' },
      { who: 'You', en: 'Thank you so much. Could you call a taxi for me at seven?', es: 'Muchísimas gracias. ¿Podría pedirme un taxi para las siete?' },
      { who: 'Receptionist', en: 'No problem.', es: 'No hay problema.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'La forma más cortés:', options: ['Help me.', 'Can you help me?', 'Could you help me, please?'], answer: 2, explain: 'Could + please.' },
    { type: 'mc', q: 'En "Could you…?" el verbo could es…', options: ['pasado', 'presente cortés', 'futuro'], answer: 1, explain: 'No es pasado aquí.' },
    { type: 'mc', q: '"Could you pass the salt?" — Respondes:', options: ['Yes, I could.', 'Sure, here you are.', 'Yes, I pass.'], answer: 1, explain: 'Sure + Here you are.' },
    { type: 'listen', say: 'Could you speak more slowly, please?', options: ['Could you speak more slowly, please?', 'Can you speak more loudly, please?', 'Could you sleep more slowly, please?'], answer: 0, explain: 'speak more slowly.' },
    { type: 'fill', q: 'Could you ___ that, please? (deletrear)', answers: ['spell'], explain: 'spell.' },
    { type: 'fill', q: 'Could I ___ a receipt, please? (pedir algo)', answers: ['have', 'get'], explain: 'Could I have…?' },
    { type: 'order', words: ['you', 'down', 'Could', 'it', 'write'], answer: 'Could you write it down', explain: 'Could you write it down?' },
    { type: 'match', pairs: [['Certainly.', 'Por supuesto.'], ['wait a moment', 'esperar un momento'], ['call back', 'volver a llamar'], ['show me', 'muéstrame']], explain: 'Vocabulario.' },
    { type: 'translate', dir: 'es-en', q: '¿Podría repetir eso, por favor?', answers: ['Could you repeat that, please?', 'Could you repeat that please?', 'Could you repeat that please'], explain: 'Could you repeat that?' },
    { type: 'speak', say: 'Could you speak more slowly, please?', es: '¿Podría hablar más despacio, por favor?' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál suena más educado con un desconocido?', options: ['Give me directions.', 'Could you show me on the map, please?', 'You show me map.'], answer: 1, explain: 'Could you…, please?' },
    { type: 'mc', q: 'Pronunciación de could:', options: ['/kuld/ con l', '/kʊd/, l muda', '/kaʊld/'], answer: 1, explain: 'Rima con good.' },
    { type: 'mc', q: '"Could I see your passport?" Lo dice…', options: ['alguien que pide permiso cortésmente', 'alguien que habla del pasado', 'alguien que da una orden'], answer: 0, explain: 'Could I = permiso cortés.' },
    { type: 'mc', q: 'No puedes ayudar ahora. Dices:', options: ["I'm sorry, I can't right now.", "No, I couldn't.", 'Never.'], answer: 0, explain: "I can't right now." },
    { type: 'listen', say: 'Could you call me back later?', options: ['Could you call me back later?', 'Could you come back later?', 'Can you call me black later?'], answer: 0, explain: 'call me back.' },
    { type: 'fill', q: 'Could I ___ you something? (preguntar)', answers: ['ask'], explain: 'Could I ask you something?' },
    { type: 'fill', q: 'Could you ___ a moment, please? (esperar)', answers: ['wait'], explain: 'wait a moment.' },
    { type: 'fix', q: 'Corrige: "Could you to help me?"', answers: ['Could you help me?', 'Could you help me'], explain: 'Sin to.' },
    { type: 'translate', dir: 'es-en', q: '¿Me lo podría anotar?', answers: ['Could you write it down?', 'Could you write it down for me?', 'Could you write it down please?', 'Could you write it down for me please?'], explain: 'write it down.' },
    { type: 'translate', dir: 'es-en', q: '¿Podría ver la habitación?', answers: ['Could I see the room?', 'Could I see the room, please?', 'Could I see the room please?'], explain: 'Could I + verbo.' }
  ],
  summary: {
    rules: ['Could you + verbo? = petición cortés.', 'Could I + verbo? / Could I have…? = permiso o pedido cortés.', 'could aquí NO es pasado.', 'Responder con Sure / Of course / Certainly, o I\'m sorry, I can\'t.'],
    avoid: ['Pronunciar la l de could.', '"Could you to…".', 'Responder "Yes, I could".'],
    remember: 'Could you speak more slowly, please? — tu frase salvavidas.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Could', url: 'https://dictionary.cambridge.org/grammar/british-grammar/could' },
    { name: 'Oxford Learner\'s Dictionaries — could', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/could' }
  ],
  verification: 'Usos de could para peticiones y permiso contrastados con Cambridge Grammar; pronunciación /kʊd/ según Oxford (clave americana). Resto de transcripciones pendientes de contraste entrada por entrada.'
};
