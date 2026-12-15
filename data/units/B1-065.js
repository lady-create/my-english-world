export default {
  id: 'B1-065',
  objective: 'Hablar de permisos y prohibiciones con be allowed to, en presente, pasado y futuro, y compararlo con can, may y let.',
  learn: [
    'be allowed to + verbo = tener permiso (una norma o una persona lo permite): We are allowed to wear jeans on Fridays.',
    "Negativa = está prohibido: You aren't allowed to take photos.",
    "Funciona en todos los tiempos: I wasn't allowed to go out. Will we be allowed to bring food?",
    'let + persona + verbo base = dejar: My parents let me travel alone. (la persona que da permiso es el sujeto).'
  ],
  realLife: 'Preguntar qué está permitido en un hotel, museo, trabajo o aeropuerto, y contar las normas que tenías de niña o niño.',
  prereq: ['A1-063 Can for Permission and Requests', "B1-061 Must or Have To?", 'A2-065 Want Someone To'],
  sections: [
    { type: 'grammar', title: '1. be allowed to en todos los tiempos', html: `
<table class="t"><tr><th>Tiempo</th><th>Ejemplo</th></tr>
<tr><td>Presente</td><td><i>Students <b>are allowed to</b> use dictionaries.</i></td></tr>
<tr><td>Negativa</td><td><i>You <b>aren't allowed to</b> smoke here.</i></td></tr>
<tr><td>Pregunta</td><td><i><b>Are</b> we <b>allowed to</b> bring pets?</i></td></tr>
<tr><td>Pasado</td><td><i>I <b>wasn't allowed to</b> watch TV on school nights.</i></td></tr>
<tr><td>Futuro</td><td><i>Next year you'<b>ll be allowed to</b> drive.</i></td></tr>
<tr><td>Present perfect</td><td><i>Visitors <b>have</b> never <b>been allowed to</b> enter this room.</i></td></tr></table>` },
    { type: 'grammar', title: '2. can, may, be allowed to y let', html: `
<table class="t"><tr><th>Forma</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td>can / can't</td><td>Permiso informal, muy común</td><td><i>You <b>can</b> park here.</i></td></tr>
<tr><td>may / may not</td><td>Formal, carteles, pedir permiso educado</td><td><i><b>May</b> I come in?</i></td></tr>
<tr><td>be allowed to</td><td>Normas; necesario para pasado/futuro</td><td><i>We <b>weren't allowed to</b> leave.</i></td></tr>
<tr><td>let + persona + verbo</td><td>Quien da el permiso es el sujeto</td><td><i>My boss <b>let me</b> leave early.</i></td></tr></table>
<div class="card inner"><p><b>Errores típicos:</b></p>
<p>✗ <i>My parents allowed me go.</i> ✓ <i>My parents <b>allowed me to</b> go.</i> / ✓ <i>My parents <b>let me</b> go.</i></p>
<p>✗ <i>My parents let me to go.</i> (let va <b>sin to</b>)</p>
<p>✗ <i>I am allow to…</i> ✓ <i>I am allow<b>ed</b> to…</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'allow', es: 'permitir', sounds: 'a-LÁU', ipa: 'əˈlaʊ', ex: 'They allow pets in the hotel.', exEs: 'Permiten mascotas en el hotel.', notes: 'Rima con how, no con low.' },
      { en: 'let', es: 'dejar, permitir', sounds: 'LÉT', ipa: 'ˈlɛt', ex: 'My boss let me leave early.', exEs: 'Mi jefe me dejó salir temprano.', notes: 'Irregular: let-let-let.' },
      { en: 'permission', es: 'permiso', sounds: 'per-MÍ-shon', ipa: 'pərˈmɪʃən', ex: 'You need permission to film here.', exEs: 'Necesitas permiso para grabar aquí.', notes: '' },
      { en: 'ban', es: 'prohibir; prohibición', sounds: 'BÁN', ipa: 'ˈbæn', ex: 'Phones are banned in exams.', exEs: 'Los celulares están prohibidos en los exámenes.', notes: '' },
      { en: 'pet', es: 'mascota', sounds: 'PÉT', ipa: 'ˈpɛt', ex: 'Are we allowed to bring pets?', exEs: '¿Se puede traer mascotas?', notes: '' },
      { en: 'curfew', es: 'hora límite para volver', sounds: 'KÉR-fiu', ipa: 'ˈkərˌfju', ex: 'My curfew was 10 p.m.', exEs: 'Mi hora límite era las 10 p. m.', notes: '' },
      { en: 'hand luggage', es: 'equipaje de mano', sounds: 'HÁND la-gich', ipa: 'ˈhænd ˌlʌgɪdʒ', ex: "You aren't allowed to carry liquids in your hand luggage.", exEs: 'No se permiten líquidos en el equipaje de mano.', notes: 'EE. UU.: carry-on.' },
      { en: 'liquid', es: 'líquido', sounds: 'LÍ-kuid', ipa: 'ˈlɪkwɪd', ex: 'Liquids over 100 ml are not allowed.', exEs: 'No se permiten líquidos de más de 100 ml.', notes: '' },
      { en: 'flash', es: 'flash', sounds: 'FLÁSH', ipa: 'ˈflæʃ', ex: "You can take photos, but you aren't allowed to use flash.", exEs: 'Puedes tomar fotos, pero no usar flash.', notes: '' },
      { en: 'school night', es: 'noche antes de un día de colegio', sounds: 'SKÚUL nait', ipa: 'ˈskul ˌnaɪt', ex: "I wasn't allowed to go out on school nights.", exEs: 'No me dejaban salir las noches entre semana.', notes: '' },
      { en: 'entrance', es: 'entrada', sounds: 'ÉN-trans', ipa: 'ˈɛntrəns', ex: 'Leave your bags at the entrance.', exEs: 'Deja tus bolsos en la entrada.', notes: '' },
      { en: 'strict', es: 'estricto', sounds: 'STRÍKT', ipa: 'ˈstrɪkt', ex: 'My parents were very strict.', exEs: 'Mis padres eran muy estrictos.', notes: '' }
    ] },
    { type: 'pron', title: '4. allowed suena como aloud', html: `<p><i>allowed</i> /əˈlaʊd/ suena exactamente igual que <i>aloud</i> (en voz alta). La ow es como en <b>how</b>, no como en <i>low</i>. En <i>aren't allowed to</i> se unen: /ˈɑrnt əˈlaʊd tə/.</p>`,
      items: [{ en: 'allow', ipa: 'əˈlaʊ' }, { en: 'allowed', ipa: 'əˈlaʊd' }, { en: "You aren't allowed to smoke here.", ipa: 'ju ˈɑrnt əˈlaʊd tə ˈsmoʊk ˈhɪr' }, { en: 'permission', ipa: 'pərˈmɪʃən' }] },
    { type: 'secrets', items: [
      { t: 'Preguntar sin miedo', d: '"Is it OK if I…?" y "Am I allowed to…?" son formas educadas de preguntar normas cuando no estás seguro, por ejemplo en un museo o una oficina.' },
      { t: 'let o allow', d: 'let es más informal y va sin to: "Let me help." allow es más formal y lleva to: "Allow me to explain."' },
      { t: 'Recuerdos de infancia', d: '"I wasn\'t allowed to…" es la estructura perfecta para hablar de las normas de tu infancia, un tema muy común en conversaciones y exámenes orales.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un museo', lines: [
      { who: 'You', en: 'Excuse me, are we allowed to take photos?', es: 'Disculpe, ¿se pueden tomar fotos?' },
      { who: 'Guard', en: "Yes, you can take photos, but you aren't allowed to use flash.", es: 'Sí, puede tomar fotos, pero no está permitido usar flash.' },
      { who: 'You', en: 'OK. And can I bring my backpack inside?', es: 'Vale. ¿Y puedo entrar con mi mochila?' },
      { who: 'Guard', en: "Sorry, big bags aren't allowed. Please leave it at the entrance.", es: 'Lo siento, no se permiten bolsos grandes. Por favor, déjela en la entrada.' },
      { who: 'You', en: 'No problem. Last year they let us keep our bags.', es: 'No hay problema. El año pasado nos dejaron quedarnos con los bolsos.' },
      { who: 'Guard', en: 'Yes, the rules changed in March.', es: 'Sí, las normas cambiaron en marzo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['My parents let me go.', 'My parents let me to go.', 'My parents let me going.'], answer: 0, explain: 'let + verbo base.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['My parents allowed me to go.', 'My parents allowed me go.', 'My parents allowed to me go.'], answer: 0, explain: 'allow + persona + to.' },
    { type: 'mc', q: 'Pasado de "can\'t" (prohibición):', options: ["wasn't allowed to", "didn't can", "can'ted"], answer: 0, explain: "wasn't allowed to." },
    { type: 'fill', q: '___ we allowed to bring pets? (verbo be)', answers: ['Are'], explain: 'Are we allowed to…?' },
    { type: 'fill', q: "You need ___ to film here. (permiso)", answers: ['permission'], explain: 'permission.' },
    { type: 'fill', q: 'Phones are ___ in exams. (prohibidos)', answers: ['banned', 'not allowed'], explain: 'banned.' },
    { type: 'match', pairs: [['curfew', 'hora límite'], ['strict', 'estricto'], ['entrance', 'entrada'], ['pet', 'mascota']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "We are not allow to use phones."', answers: ['We are not allowed to use phones.', "We aren't allowed to use phones.", 'We are not allowed to use phones'], explain: 'allowed con -ed.' },
    { type: 'translate', dir: 'es-en', q: 'No me dejaban salir entre semana.', answers: ["I wasn't allowed to go out on school nights", "I wasn't allowed to go out during the week", "My parents didn't let me go out during the week", "I wasn't allowed to go out on weeknights"], explain: "wasn't allowed to." },
    { type: 'speak', say: "Excuse me, are we allowed to take photos?", es: 'Pregunta la norma.' },
    { type: 'write', q: 'Escribe sobre las normas de tu infancia (3–4 oraciones): qué te dejaban hacer y qué no, y una norma que tendrás o tienes en tu casa ahora.', model: "When I was a kid, I wasn't allowed to watch TV on school nights. My parents let me play outside until seven. I was allowed to have a pet. In my house now, phones aren't allowed at the dinner table.", checklist: ["Usé wasn't/was allowed to", 'Usé let + persona + verbo sin to', 'Hablé del presente o futuro'] }
  ],
  test: [
    { type: 'mc', q: 'Futuro:', options: ["You'll be allowed to drive next year.", 'You will allowed to drive next year.', 'You can will drive next year.'], answer: 0, explain: 'will be allowed to.' },
    { type: 'mc', q: 'Forma más formal para pedir permiso:', options: ['May I come in?', 'Let I come in?'], answer: 0, explain: 'May I…?' },
    { type: 'mc', q: '"allowed" suena igual que…', options: ['aloud', 'a load', 'allow'], answer: 0, explain: '/əˈlaʊd/.' },
    { type: 'mc', q: 'En "My boss let me leave early", quien da el permiso es…', options: ['my boss', 'me'], answer: 0, explain: 'El sujeto de let.' },
    { type: 'listen', say: "You can take photos, but you aren't allowed to use flash.", options: ["You can take photos, but you aren't allowed to use flash.", "You can't take photos, and you aren't allowed to use flash.", "You can take photos, and you're allowed to use flash."], answer: 0, explain: "can / aren't allowed." },
    { type: 'fill', q: "Liquids over 100 ml aren't allowed in your hand ___ . (equipaje)", answers: ['luggage'], explain: 'hand luggage.' },
    { type: 'fill', q: 'My ___ was 10 p.m. (hora límite)', answers: ['curfew'], explain: 'curfew.' },
    { type: 'fix', q: 'Corrige: "They didn\'t let us to enter."', answers: ["They didn't let us enter.", "They didn't let us enter", "They didn't allow us to enter."], explain: 'let sin to.' },
    { type: 'translate', dir: 'es-en', q: 'Los estudiantes pueden usar diccionarios. (norma)', answers: ['Students are allowed to use dictionaries', 'Students can use dictionaries'], explain: 'are allowed to.' },
    { type: 'order', words: ['allowed', 'Are', 'to', 'pets', 'we', 'bring'], answer: 'Are we allowed to bring pets', explain: 'Pregunta.' }
  ],
  summary: {
    rules: ['be allowed to + verbo: permiso por norma, en todos los tiempos.', 'allow + persona + to; let + persona + verbo sin to.', 'can (informal), may (formal).'],
    avoid: ['let me to…', 'allowed me go.', 'am allow to (sin -ed).'],
    remember: '"Am I allowed to…?" para preguntar normas sin miedo.'
  },
  sources: [
    { name: 'Wikipedia — English modal verbs (can, may: permission)', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' },
    { name: 'Wikipedia — Hand luggage (100 ml liquids rule)', url: 'https://en.wikipedia.org/wiki/Hand_luggage' }
  ],
  verification: 'Expresión del permiso con can, may y be allowed to revisada con el artículo sobre verbos modales; let + infinitivo sin to y allow + objeto + to son patrones estándar. Norma de 100 ml para líquidos según el artículo sobre equipaje de mano. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
