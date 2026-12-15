export default {
  id: 'A2-012',
  objective: 'Combinar Past Continuous y Past Simple con when y while para contar una acción larga interrumpida por otra corta.',
  learn: ['Acción larga (Past Continuous) + acción corta (Past Simple).', 'while + acción larga; when + acción corta (lo más habitual).', 'La coma cuando la cláusula de tiempo va primero.', 'Diferencia de significado: "When they arrived, she was cooking / she cooked".'],
  realLife: 'Es la estructura clásica de las anécdotas: "I was walking home when I saw an accident."',
  prereq: ['A2-011 Past Continuous'],
  sections: [
    { type: 'grammar', title: '1. Acción larga + acción corta', html: `
<p>La acción corta (<b>Past Simple</b>) ocurre en medio de la acción larga (<b>Past Continuous</b>):</p>
<p>I <b>was taking</b> a shower <b>when</b> the phone <b>rang</b>.</p>
<p>━━━━━━━━ (was taking a shower) ━━━━━━━━<br>　　　　　　　↑ rang</p>
<ul><li><b>while</b> suele introducir la acción larga: <b>While</b> I was cooking, the lights went out.</li>
<li><b>when</b> suele introducir la acción corta: I was cooking <b>when</b> the lights went out.</li></ul>
<p>Si la cláusula con when/while va <b>primero</b>, pon coma: <i>While I was cooking<b>,</b> …</i></p>` },
    { type: 'grammar', title: '2. Cuidado: el significado cambia', html: `
<ul><li>When the guests arrived, Jane <b>was cooking</b> dinner. → Ya estaba cocinando antes de que llegaran.</li>
<li>When the guests arrived, Jane <b>cooked</b> dinner. → Primero llegaron, luego ella cocinó.</li></ul>
<p>Dos acciones largas a la vez: <i>While I <b>was studying</b>, my brother <b>was playing</b> video games.</i></p>` },
    { type: 'vocab', title: '3. Verbos para anécdotas', items: [
      { en: 'ring → rang', es: 'sonar (teléfono, timbre) → sonó', sounds: 'ræng', ipa: 'ræŋ', ex: 'The phone rang.', exEs: 'Sonó el teléfono.', notes: 'Irregular.' },
      { en: 'fall → fell', es: 'caer → cayó', sounds: 'fel', ipa: 'fɛl', ex: 'I fell while I was running.', exEs: 'Me caí mientras corría.', notes: 'No confundir con felt.' },
      { en: 'break → broke', es: 'romper → rompió', sounds: 'brouk', ipa: 'broʊk', ex: 'She broke a glass.', exEs: 'Rompió un vaso.', notes: '' },
      { en: 'start to rain', es: 'empezar a llover', sounds: 'start tu RÉIN', ipa: 'ˌstɑrt tə ˈreɪn', ex: 'It started to rain while we were walking.', exEs: 'Empezó a llover mientras caminábamos.', notes: '' },
      { en: 'while', es: 'mientras', sounds: 'uail', ipa: 'waɪl', ex: 'While I was sleeping…', exEs: 'Mientras dormía…', notes: '' },
      { en: 'suddenly', es: 'de repente', sounds: 'SÁ-den-li', ipa: 'ˈsʌdənli', ex: 'Suddenly, the lights went out.', exEs: 'De repente, se fue la luz.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'El imperfecto español ayuda', d: '"Yo cocinaba cuando sonó el teléfono": cocinaba → was cooking; sonó → rang. Si en español usas imperfecto para la escena y pretérito para el evento, en inglés suele ser Past Continuous + Past Simple.' },
      { t: 'when también puede ir con la acción larga', d: 'Es posible decir "When I was cooking, the phone rang", pero while es más claro para la acción larga.' }
    ] },
    { type: 'dialogue', title: '4. Una anécdota', lines: [
      { who: 'Jordan', en: 'You won\'t believe what happened yesterday!', es: '¡No vas a creer lo que pasó ayer!' },
      { who: 'Sam', en: 'What happened?', es: '¿Qué pasó?' },
      { who: 'Jordan', en: 'I was walking to the market when I saw my old teacher.', es: 'Iba caminando al mercado cuando vi a mi antigua profesora.' },
      { who: 'Jordan', en: 'While we were talking, it started to rain!', es: '¡Mientras hablábamos, empezó a llover!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ dinner when you called.', options: ['was making', 'made'], answer: 0, explain: 'Acción larga.' },
    { type: 'mc', q: 'She was driving when she ___ the accident.', options: ['was seeing', 'saw'], answer: 1, explain: 'Acción corta.' },
    { type: 'fill', q: '___ I was studying, my phone rang. (mientras)', answers: ['While'], explain: 'while + acción larga.' },
    { type: 'fill', q: 'We were sleeping ___ the alarm went off. (cuando)', answers: ['when'], explain: 'when + acción corta.' },
    { type: 'fill', q: 'He ___ (fall) while he was running.', answers: ['fell'], explain: 'fall → fell.' },
    { type: 'translate', dir: 'es-en', q: 'Estaba lloviendo cuando salí.', answers: ['It was raining when I left', 'It was raining when I went out'], explain: 'larga + corta.' }
  ],
  test: [
    { type: 'mc', q: 'While I ___, the lights went out.', options: ['read', 'was reading'], answer: 1, explain: 'while + larga.' },
    { type: 'mc', q: 'They were watching TV when the doorbell ___.', options: ['rang', 'was ringing'], answer: 0, explain: 'Corta.' },
    { type: 'mc', q: '"When we arrived, they were eating." →', options: ['Ya estaban comiendo cuando llegamos.', 'Empezaron a comer después de que llegamos.'], answer: 0, explain: 'Past Continuous = ya en progreso.' },
    { type: 'mc', q: '"When we arrived, they ate." →', options: ['Ya estaban comiendo.', 'Comieron después de que llegamos.'], answer: 1, explain: 'Secuencia.' },
    { type: 'mc', q: '¿Dónde va la coma?', options: ['While I was cooking, the phone rang.', 'While, I was cooking the phone rang.'], answer: 0, explain: 'Tras la cláusula de tiempo.' },
    { type: 'fill', q: 'I ___ (walk) home when I met Ana.', answers: ['was walking'], explain: 'Larga.' },
    { type: 'fill', q: 'She ___ (break) her phone while she was dancing.', answers: ['broke'], explain: 'Corta.' },
    { type: 'fix', q: 'Corrige: "I was cooking when the phone was ringing."', answers: ['I was cooking when the phone rang'], explain: 'Acción corta en Past Simple.' },
    { type: 'order', words: ['while', 'I', 'fell', 'was', 'I', 'running'], answer: 'I fell while I was running', explain: 'corta + while + larga.' },
    { type: 'translate', dir: 'es-en', q: 'Mientras yo estudiaba, mi hermano jugaba.', answers: ['While I was studying, my brother was playing', 'While I was studying my brother was playing'], explain: 'Dos acciones largas.' }
  ],
  summary: { rules: ['Larga: Past Continuous. Corta: Past Simple.', 'while + larga; when + corta.', 'Coma si la cláusula va primero.'], avoid: ['Poner la acción corta en Past Continuous.'], remember: 'I was … when …' },
  sources: [{ name: 'British Council LearnEnglish — Past continuous and past simple', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/past-continuous-past-simple' }, { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Relación entre Past Continuous y Past Simple y el ejemplo de Jane contrastados con British Council. La tendencia while + acción larga / when + acción corta se presenta como uso habitual, no como regla absoluta (el propio British Council indica que when/while no siempre son necesarios). IPA según la clave de Oxford.'
};
