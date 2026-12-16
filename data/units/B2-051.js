export default {
  id: 'B2-051',
  objective: 'Usar la inversión negativa con never, rarely, seldom, at no time, under no circumstances y only (Never have I seen…, Only then did I…) para dar énfasis formal o dramático.',
  learn: [
    'Expresión negativa al principio + auxiliar + sujeto + verbo: Never have I seen such a beautiful place.',
    'Sin auxiliar en la oración normal, se añade do/does/did: Rarely does she complain.',
    'Otras expresiones: seldom, at no time, under no circumstances, in no way, nowhere.',
    'Con only: Only then did I understand. Only after the meeting did she call. (la inversión va en la oración principal)'
  ],
  realLife: 'Para escritos formales, discursos, narraciones y frases de impacto ("¡Nunca había visto algo así!").',
  prereq: ['B2-006 Had I Known...', 'B1-001 Present Perfect vs. Past Simple', 'B2-039 Emphasis Through Structure'],
  sections: [
    { type: 'grammar', title: '1. Cómo se forma', html: `
<table class="t"><tr><th>Normal</th><th>Con inversión</th></tr>
<tr><td><i>I have never seen such a view.</i></td><td><i><b>Never have I seen</b> such a view.</i></td></tr>
<tr><td><i>She rarely complains.</i></td><td><i><b>Rarely does she complain</b>.</i></td></tr>
<tr><td><i>You must not open this door under any circumstances.</i></td><td><i><b>Under no circumstances must you</b> open this door.</i></td></tr>
<tr><td><i>I didn't realize the truth until then.</i></td><td><i><b>Only then did I realize</b> the truth.</i></td></tr></table>
<div class="card inner"><p>Es como una pregunta: auxiliar antes del sujeto. Si no hay auxiliar, usa <b>do / does / did</b> + verbo base: ✗ <i>Rarely she complains.</i> ✗ <i>Rarely complains she.</i> ✓ <i>Rarely <b>does</b> she <b>complain</b>.</i></p></div>` },
    { type: 'grammar', title: '2. Expresiones que provocan inversión', html: `
<table class="t"><tr><th>Expresión</th><th>Ejemplo</th></tr>
<tr><td>Never (before)</td><td><i>Never before <b>had</b> the city <b>seen</b> so many tourists.</i></td></tr>
<tr><td>Rarely / Seldom</td><td><i>Seldom <b>do</b> we <b>get</b> such good weather.</i></td></tr>
<tr><td>At no time</td><td><i>At no time <b>was</b> the public in danger.</i></td></tr>
<tr><td>Under no circumstances</td><td><i>Under no circumstances <b>should</b> you share your password.</i></td></tr>
<tr><td>In no way</td><td><i>In no way <b>is</b> this your fault.</i></td></tr>
<tr><td>Only when / Only after / Only then</td><td><i>Only when I moved abroad <b>did I appreciate</b> my family.</i></td></tr></table>
<div class="card inner"><p>Con <i>Only when / Only after + oración</i>, la inversión va en la <b>segunda</b> oración: <i>Only after he left <b>did I notice</b> his phone.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'seldom', es: 'rara vez', sounds: 'SÉL-dom', ipa: 'ˈsɛldəm', ex: 'Seldom do we see such talent.', exEs: 'Rara vez vemos tanto talento.', notes: 'Formal.' },
      { en: 'rarely', es: 'rara vez', sounds: 'RÉR-li', ipa: 'ˈrɛrli', ex: 'Rarely does it snow here.', exEs: 'Rara vez nieva aquí.', notes: '' },
      { en: 'under no circumstances', es: 'bajo ninguna circunstancia', sounds: 'AN-der nou SÉR-kom-stan-siz', ipa: 'ˈʌndər ˈnoʊ ˈsərkəmˌstænsəz', ex: 'Under no circumstances should you leave.', exEs: 'Bajo ninguna circunstancia debes irte.', notes: '' },
      { en: 'at no time', es: 'en ningún momento', sounds: 'at NÓU taim', ipa: 'ət ˈnoʊ ˈtaɪm', ex: 'At no time did I lie.', exEs: 'En ningún momento mentí.', notes: '' },
      { en: 'in no way', es: 'de ninguna manera', sounds: 'in NÓU uei', ipa: 'ɪn ˈnoʊ ˈweɪ', ex: 'In no way is this acceptable.', exEs: 'De ninguna manera es aceptable.', notes: '' },
      { en: 'breathtaking', es: 'impresionante, que quita el aliento', sounds: 'BRÉZ-tei-king', ipa: 'ˈbrɛθˌteɪkɪŋ', ex: 'Never have I seen such a breathtaking view.', exEs: 'Nunca he visto una vista tan impresionante.', notes: '' },
      { en: 'appreciate', es: 'valorar', sounds: 'a-PRÍI-shi-eit', ipa: 'əˈpriʃiˌeɪt', ex: 'Only then did I appreciate it.', exEs: 'Solo entonces lo valoré.', notes: '' },
      { en: 'password', es: 'contraseña', sounds: 'PÁS-uerd', ipa: 'ˈpæsˌwərd', ex: 'Never share your password.', exEs: 'Nunca compartas tu contraseña.', notes: '' },
      { en: 'in danger', es: 'en peligro', sounds: 'in DÉIN-yer', ipa: 'ɪn ˈdeɪndʒər', ex: 'At no time were the passengers in danger.', exEs: 'En ningún momento los pasajeros estuvieron en peligro.', notes: '' },
      { en: 'realize', es: 'darse cuenta', sounds: 'RÍI-a-laiz', ipa: 'ˈriəˌlaɪz', ex: 'Only later did I realize my mistake.', exEs: 'Solo después me di cuenta de mi error.', notes: '' },
      { en: 'talent', es: 'talento', sounds: 'TÁ-lent', ipa: 'ˈtælənt', ex: 'Rarely do you see such talent.', exEs: 'Rara vez se ve tanto talento.', notes: '' },
      { en: 'nowhere', es: 'en ningún lugar', sounds: 'NÓU-uer', ipa: 'ˈnoʊˌwɛr', ex: 'Nowhere else will you find such food.', exEs: 'En ningún otro lugar encontrarás esa comida.', notes: '' }
    ] },
    { type: 'pron', title: '4. Ritmo dramático', html: `<p>La inversión suena enfática: la expresión negativa inicial lleva mucha fuerza y a menudo una mínima pausa: <i><b>NE</b>ver have I seen such a view.</i> <i>seldom</i> /ˈsɛldəm/ y <i>breathtaking</i> /ˈbrɛθˌteɪkɪŋ/ llevan la fuerza en la primera sílaba.</p>`,
      items: [{ en: 'Never have I seen such a view.', ipa: 'ˈnɛvər həv aɪ ˈsin ˈsʌtʃ ə ˈvju' }, { en: 'Only then did I understand.', ipa: 'ˈoʊnli ˈðɛn dɪd aɪ ˌʌndərˈstænd' }, { en: 'seldom', ipa: 'ˈsɛldəm' }, { en: 'Under no circumstances should you leave.', ipa: 'ˈʌndər ˈnoʊ ˈsərkəmˌstænsəz ʃəd ju ˈliv' }] },
    { type: 'secrets', items: [
      { t: 'Formal y literario', d: 'En una conversación normal, "I\'ve never seen anything like it" es lo natural. "Never have I seen…" suena a discurso, novela o a alguien que exagera con humor.' },
      { t: 'Avisos oficiales', d: '"Under no circumstances should passengers leave their luggage unattended" es típico de avisos y normas. Ahora sabrás leerlos.' },
      { t: 'Un clásico de exámenes', d: 'Los exámenes B2–C1 piden transformar oraciones con inversión. Practica la regla: negativo al inicio + auxiliar + sujeto.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un discurso en la boda', lines: [
      { who: 'Best man', en: "Good evening, everyone. I've known Daniel for twenty years.", es: 'Buenas noches a todos. Conozco a Daniel desde hace veinte años.' },
      { who: 'Best man', en: "Never have I seen him as happy as he is today.", es: 'Nunca lo he visto tan feliz como hoy.' },
      { who: 'Best man', en: "Rarely does he arrive on time, but today he was here an hour early!", es: 'Rara vez llega a tiempo, ¡pero hoy estuvo aquí una hora antes!' },
      { who: 'Guest', en: "(laughing) That's true!", es: '(riendo) ¡Es verdad!' },
      { who: 'Best man', en: "Only when he met Marta did he start using a calendar.", es: 'Solo cuando conoció a Marta empezó a usar una agenda.' },
      { who: 'Best man', en: "Under no circumstances should you let him plan the honeymoon, Marta. Cheers!", es: 'Bajo ninguna circunstancia lo dejes planear la luna de miel, Marta. ¡Salud!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Never ___ such a beautiful place.', options: ['have I seen', 'I have seen', 'I saw'], answer: 0, explain: 'Auxiliar + sujeto.' },
    { type: 'mc', q: 'Rarely ___ .', options: ['does she complain', 'she complains', 'complains she'], answer: 0, explain: 'do-support.' },
    { type: 'mc', q: 'Only after he left ___ his phone.', options: ['did I notice', 'I noticed', 'noticed I'], answer: 0, explain: 'Inversión en la oración principal.' },
    { type: 'fill', q: 'Under no ___ should you share your password.', answers: ['circumstances'], explain: 'Under no circumstances.' },
    { type: 'fill', q: 'At no time ___ the passengers in danger. (be, pasado)', answers: ['were'], explain: 'At no time were…' },
    { type: 'fill', q: '___ do we get such good weather. (rara vez, formal)', answers: ['Seldom', 'Rarely'], explain: 'Seldom/Rarely.' },
    { type: 'match', pairs: [['seldom', 'rara vez'], ['at no time', 'en ningún momento'], ['in no way', 'de ninguna manera'], ['breathtaking', 'impresionante']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Reescribe con inversión: "I have never felt so tired."', answers: ['Never have I felt so tired.'], explain: 'Never + have + I.' },
    { type: 'translate', dir: 'es-en', q: 'Solo entonces me di cuenta de la verdad.', answers: ['Only then did I realize the truth', 'Only then did I realise the truth'], explain: 'Only then did I…' },
    { type: 'speak', say: 'Never have I seen such a breathtaking view.', es: 'Fuerza en NEVER.' },
    { type: 'write', q: 'Escribe 4 oraciones con inversión negativa sobre una experiencia memorable (un viaje, un concierto, un logro). Usa Never, Rarely/Seldom, Only when/then y Under no circumstances / At no time.', model: "Never have I eaten such delicious food as in Arequipa. Rarely do you find such friendly people. Only when I came back home did I realize how much I missed it. At no time did I feel unsafe.", checklist: ['Never + auxiliar + sujeto', 'Rarely/Seldom + do/does/did', 'Only when/then + inversión', 'Under no circumstances / At no time'] }
  ],
  test: [
    { type: 'mc', q: 'In no way ___ your fault.', options: ['is this', 'this is', 'does this'], answer: 0, explain: 'be invierte directamente.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Seldom do we see such talent.', 'Seldom we see such talent.', 'Seldom see we such talent.'], answer: 0, explain: 'do + sujeto + verbo.' },
    { type: 'mc', q: '"Never have I seen…" en una charla casual suena…', options: ['formal o dramático', 'muy normal', 'incorrecto'], answer: 0, explain: 'Registro formal.' },
    { type: 'mc', q: 'Only when I moved abroad ___ my family.', options: ['did I appreciate', 'I appreciated', 'appreciated I'], answer: 0, explain: 'Inversión en la principal.' },
    { type: 'listen', say: 'Only then did I understand.', options: ['Only then did I understand.', 'Only then I understood.', 'Only them did I understand.'], answer: 0, explain: 'did I understand.' },
    { type: 'fill', q: 'Nowhere else ___ you find such food. (will)', answers: ['will'], explain: 'Nowhere else will you…' },
    { type: 'fill', q: 'Never before ___ the city seen so many tourists. (had)', answers: ['had'], explain: 'had + sujeto.' },
    { type: 'fix', q: 'Corrige: "Rarely it snows in Lima."', answers: ['Rarely does it snow in Lima.', 'It rarely snows in Lima.'], explain: 'Rarely + does + it + snow.' },
    { type: 'translate', dir: 'es-en', q: 'En ningún momento mentí.', answers: ['At no time did I lie', 'I never lied', 'At no point did I lie', 'At no time have I lied'], explain: 'At no time did I…' },
    { type: 'order', words: ['have', 'Never', 'I', 'felt', 'better'], answer: 'Never have I felt better', explain: 'Inversión negativa.' }
  ],
  summary: {
    rules: ['Negativo al inicio + auxiliar + sujeto + verbo.', 'Sin auxiliar → do/does/did.', 'Only when/after + oración → inversión en la principal.'],
    avoid: ['Rarely she complains (sin inversión).', 'Rarely complains she (sin do).', 'Usarla en charlas casuales sin intención.'],
    remember: 'Never have I… = estilo formal y enfático.'
  },
  sources: [
    { name: 'Wikipedia — Negative inversion', url: 'https://en.wikipedia.org/wiki/Negative_inversion' },
    { name: 'Wikipedia — Subject–auxiliary inversion', url: 'https://en.wikipedia.org/wiki/Subject%E2%80%93auxiliary_inversion' }
  ],
  verification: 'Inversión tras negación o palabras de sentido negativo (never, only, hardly, scarcely) revisada con el artículo Negative inversion; necesidad de auxiliar (do-support) y ejemplos como "At no time will…" y "Only on Mondays will…", con el artículo Subject–auxiliary inversion. seldom, rarely y under no circumstances siguen gramáticas de aprendizaje. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
