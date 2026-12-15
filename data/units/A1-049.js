export default {
  id: 'A1-049',
  objective: 'Dar direcciones claras paso a paso con el imperativo: go straight, turn left, take the second right, it\'s on your left.',
  learn: [
    'Los verbos de direcciones: go, turn, take, cross, walk.',
    'Expresiones clave: go straight (ahead), turn left/right, take the first/second street.',
    'Cómo indicar el final: It\'s on your left / You can\'t miss it.',
    'Ordenar los pasos con first, then, after that.'
  ],
  realLife: 'Para ayudar a un turista, explicar cómo llegar a tu casa o a tu trabajo, o entender las indicaciones del GPS en inglés.',
  prereq: ['A1-047 Asking for Directions', 'A1-048 Imperatives', 'A1-008 Telling Someone About Your Day'],
  sections: [
    { type: 'grammar', title: '1. Las instrucciones básicas', html: `
<table class="t"><tr><th>Inglés</th><th>Español</th></tr>
<tr><td><b>Go straight</b> (ahead) / Go down this street</td><td>Sigue recto / Sigue por esta calle</td></tr>
<tr><td><b>Turn left / Turn right</b></td><td>Gira (dobla) a la izquierda / derecha</td></tr>
<tr><td><b>Take the first / second</b> (street) <b>on the left</b></td><td>Toma la primera / segunda (calle) a la izquierda</td></tr>
<tr><td><b>Cross</b> the street / the bridge</td><td>Cruza la calle / el puente</td></tr>
<tr><td><b>Go past</b> the bank</td><td>Pasa el banco (sigue de largo)</td></tr>
<tr><td><b>Walk for</b> two blocks / five minutes</td><td>Camina dos cuadras / cinco minutos</td></tr>
<tr><td><b>At the traffic lights</b>, turn right</td><td>En el semáforo, gira a la derecha</td></tr>
<tr><td>It's <b>on your left / right</b></td><td>Está a tu izquierda / derecha</td></tr></table>
<p><b>straight</b> /streɪt/ = recto (no "derecho", que en inglés es <i>right</i> y puede confundir). <i>Go straight</i> = sigue derecho/recto.</p>` },
    { type: 'text', title: '2. Un ejemplo completo', html: `
<p><i>"Go straight down this street for two blocks. At the traffic lights, turn left. Then take the second street on the right. Go past the church, and the museum is on your left, across from the park. You can't miss it!"</i></p>
<p><b>You can't miss it</b> = No tiene pierde (es imposible no verlo).</p>
<p><b>Estructura recomendada:</b> 1) dirección inicial → 2) giros con referencias (landmarks) → 3) dónde está exactamente. Usa <i>then</i> y <i>after that</i> para separar pasos.</p>
<p><b>Un error típico:</b> "Turn to the left" se entiende, pero lo natural es <i>turn left</i>. Y "the second street at the right" → <i>on the right</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'go straight', es: 'seguir recto', sounds: 'góu STRÉIT', ipa: 'ɡoʊ ˈstreɪt', ex: 'Go straight for two blocks.', exEs: 'Sigue recto dos cuadras.', notes: 'También go straight ahead.' },
      { en: 'turn left', es: 'girar a la izquierda', sounds: 'tern LÉFT', ipa: 'tɜrn ˈlɛft', ex: 'Turn left at the bank.', exEs: 'Gira a la izquierda en el banco.', notes: 'Sin "to the".' },
      { en: 'turn right', es: 'girar a la derecha', sounds: 'tern RÁIT', ipa: 'tɜrn ˈraɪt', ex: 'Turn right at the traffic lights.', exEs: 'Gira a la derecha en el semáforo.', notes: 'right también = correcto.' },
      { en: 'take the second right', es: 'tomar la segunda a la derecha', sounds: 'teik de SÉ-kond RÁIT', ipa: 'teɪk ðə ˈsɛkənd ˈraɪt', ex: 'Take the second right.', exEs: 'Toma la segunda a la derecha.', notes: 'Forma corta de "second street on the right".' },
      { en: 'cross', es: 'cruzar', sounds: 'kros', ipa: 'krɔs', ex: 'Cross the street at the corner.', exEs: 'Cruza la calle en la esquina.', notes: 'crosswalk = paso de cebra (US).' },
      { en: 'go past', es: 'pasar (de largo)', sounds: 'góu PAST', ipa: 'ɡoʊ ˈpæst', ex: 'Go past the church.', exEs: 'Pasa la iglesia.', notes: 'Sigues sin detenerte.' },
      { en: 'traffic lights', es: 'semáforo', sounds: 'TRÁ-fik laits', ipa: 'ˈtræfɪk ˌlaɪts', ex: 'At the traffic lights, turn left.', exEs: 'En el semáforo, gira a la izquierda.', notes: 'Normalmente en plural. US también stoplight.' },
      { en: 'on your left', es: 'a tu izquierda', sounds: 'on ior LÉFT', ipa: 'ɑn jər ˈlɛft', ex: "The museum is on your left.", exEs: 'El museo está a tu izquierda.', notes: 'on your right = a tu derecha.' },
      { en: "You can't miss it.", es: 'No tiene pierde.', sounds: 'iu KANT MÍS it', ipa: 'ju ˈkænt ˈmɪs ɪt', ex: "It's a big red building. You can't miss it.", exEs: 'Es un edificio rojo grande. No tiene pierde.', notes: 'miss = no ver, perder.' },
      { en: 'bridge', es: 'puente', sounds: 'brich', ipa: 'brɪdʒ', ex: 'Cross the bridge and turn right.', exEs: 'Cruza el puente y gira a la derecha.', notes: '/dʒ/ final.' }
    ] },
    { type: 'pron', title: '4. Instrucciones claras', html: `<p>Al dar direcciones, haz una pausa después de cada paso y acentúa las palabras clave (left, right, second, straight).</p>`,
      items: [{ en: 'Go straight for two blocks.', ipa: 'ɡoʊ ˈstreɪt fər ˈtu ˈblɑks' }, { en: 'At the traffic lights, turn left.', ipa: 'ət ðə ˈtræfɪk ˌlaɪts | tɜrn ˈlɛft' }, { en: 'Take the second right.', ipa: 'teɪk ðə ˈsɛkənd ˈraɪt' }, { en: "It's on your left. You can't miss it.", ipa: 'ɪts ɑn jər ˈlɛft · ju ˈkænt ˈmɪs ɪt' }] },
    { type: 'secrets', items: [
      { t: '"Derecho" peligroso', d: 'En español "sigue derecho" = recto. Si lo traduces como "go right", la persona girará a la derecha. Recto = straight.' },
      { t: 'Usa landmarks', d: 'Las referencias visuales (la iglesia, el banco, el semáforo) son más útiles que los nombres de calles. Los nativos las usan mucho.' },
      { t: 'GPS en inglés', d: 'Las apps de navegación dicen: In 200 meters, turn right. / Make a U-turn (da la vuelta en U). / Your destination is on the left. Ahora ya las entiendes.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: ayudando a un turista', lines: [
      { who: 'Tourist', en: 'Excuse me, how do I get to the cathedral?', es: 'Disculpe, ¿cómo llego a la catedral?' },
      { who: 'You', en: 'Sure! Go straight down this street for two blocks.', es: '¡Claro! Siga recto por esta calle dos cuadras.' },
      { who: 'You', en: 'At the traffic lights, turn left. Then take the second right.', es: 'En el semáforo, gire a la izquierda. Luego tome la segunda a la derecha.' },
      { who: 'Tourist', en: 'Left at the lights, then the second right?', es: '¿A la izquierda en el semáforo y luego la segunda a la derecha?' },
      { who: 'You', en: "Exactly. The cathedral is on your left, across from the main square. You can't miss it!", es: 'Exacto. La catedral está a su izquierda, frente a la plaza principal. ¡No tiene pierde!' },
      { who: 'Tourist', en: 'Thank you so much!', es: '¡Muchas gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Sigue recto" =', options: ['Go right.', 'Go straight.', 'Go direct.'], answer: 1, explain: 'straight.' },
    { type: 'mc', q: '"Gira a la izquierda" =', options: ['Turn left.', 'Turn to left side.', 'Return left.'], answer: 0, explain: 'turn left.' },
    { type: 'mc', q: '"Toma la segunda a la derecha" =', options: ['Take the second right.', 'Take the two right.', 'Take second at right.'], answer: 0, explain: 'the second right.' },
    { type: 'mc', q: '"semáforo" =', options: ['traffic lights', 'street lamp', 'stop signal'], answer: 0, explain: 'traffic lights.' },
    { type: 'fill', q: 'The museum is ___ your left.', answers: ['on'], explain: 'on your left.' },
    { type: 'fill', q: '___ the street at the corner. (cruza)', answers: ['Cross'], explain: 'Cross.' },
    { type: 'order', words: ['the', 'Go', 'church', 'past'], answer: 'Go past the church', explain: 'go past + lugar.' },
    { type: 'match', pairs: [['go straight', 'seguir recto'], ['cross', 'cruzar'], ['go past', 'pasar de largo'], ['bridge', 'puente']], explain: 'Direcciones.' },
    { type: 'translate', dir: 'es-en', q: 'No tiene pierde.', answers: ["You can't miss it", 'You cannot miss it'], explain: "You can't miss it." },
    { type: 'speak', say: "Go straight for two blocks. At the traffic lights, turn left. It's on your right.", es: 'Sigue recto dos cuadras. En el semáforo, gira a la izquierda. Está a tu derecha.' }
  ],
  test: [
    { type: 'mc', q: '"Sigue derecho" (en español) se traduce como…', options: ['Go right.', 'Go straight.', 'Turn right.'], answer: 1, explain: 'Recto = straight.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Take the first street at the left.', 'Take the first street on the left.', 'Take the first street in left.'], answer: 1, explain: 'on the left.' },
    { type: 'mc', q: '"Pasa el banco" (sin detenerte) =', options: ['Pass by bank.', 'Go past the bank.', 'Go passing the bank.'], answer: 1, explain: 'go past.' },
    { type: 'mc', q: 'GPS: "Make a U-turn" significa…', options: ['Gira a la derecha', 'Da la vuelta en U', 'Detente'], answer: 1, explain: 'U-turn.' },
    { type: 'fill', q: 'At the traffic ___, turn right.', answers: ['lights'], explain: 'traffic lights.' },
    { type: 'fill', q: 'Go straight ___ two blocks.', answers: ['for'], explain: 'for two blocks.' },
    { type: 'fix', q: 'Corrige: "Turn to the right in the bank."', answers: ['Turn right at the bank', 'Turn right at the bank.'], explain: 'turn right at.' },
    { type: 'order', words: ['the', 'right', 'Take', 'second'], answer: 'Take the second right', explain: 'Take the second right.' },
    { type: 'translate', dir: 'es-en', q: 'Está a tu izquierda.', answers: ["It's on your left", 'It is on your left'], explain: 'on your left.' },
    { type: 'write', q: 'Escribe las indicaciones para llegar desde el paradero más cercano hasta tu casa (4–6 frases).', model: "Get off the bus at the stop in front of the park. Cross the street and walk straight for one block. At the traffic lights, turn right. Take the first street on the left. My building is on your right, next to a bakery. It's white. You can't miss it!", checklist: ['¿Usaste imperativos (go, turn, take, cross)?', '¿Incluiste al menos una referencia (landmark)?', '¿Terminaste con It\'s on your left/right?', '¿Usaste on the left/right correctamente?'] },
    { type: 'mc', q: '"puente" =', options: ['bridge', 'brick', 'board'], answer: 0, explain: 'bridge.' }
  ],
  summary: {
    rules: ['Go straight / Turn left-right / Take the first-second (street) on the left-right.', 'Cross, go past, walk for…', "It's on your left/right. You can't miss it.", 'Ordena con first, then, after that.'],
    avoid: ['"Go right" para "seguir derecho".', '"at the left".', '"Turn to the left" (mejor turn left).'],
    remember: 'Recto = straight; derecha = right.'
  },
  sources: [
    { name: 'Cambridge Dictionary — straight (adverb)', url: 'https://dictionary.cambridge.org/dictionary/english/straight' },
    { name: 'British Council LearnEnglish — Imperatives', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/imperatives' }
  ],
  verification: 'Expresiones contrastadas con Cambridge y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
