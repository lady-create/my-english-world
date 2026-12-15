export default {
  id: 'B1-014',
  objective: 'Usar el Present Simple para horarios y programas fijos en el futuro (transporte, clases, eventos) y distinguirlo del Present Continuous para citas personales.',
  learn: [
    'Present Simple para horarios oficiales: The train leaves at 7:40 tomorrow. The course starts on Monday.',
    'Verbos típicos: leave, arrive, start, begin, finish, end, open, close, depart.',
    'Present Continuous para planes personales acordados: I\'m meeting Ana at 8.',
    'Comparación: My flight leaves at 6 (horario de la aerolínea). I\'m flying to Lima on Friday (mi plan).'
  ],
  realLife: 'Para leer y comentar horarios de buses, vuelos, cines y clases ("What time does the museum open?") y para organizar viajes con otras personas.',
  prereq: ['A2-025 Present Continuous for Arrangements', 'A2-027 Future Time Expressions', 'B1-013 Be About To'],
  sections: [
    { type: 'grammar', title: '1. Horarios = Present Simple', html: `
<table class="t"><tr><th>Situación</th><th>Ejemplo</th></tr>
<tr><td>Transporte</td><td><i>The bus <b>leaves</b> at 6:30 tomorrow morning.</i></td></tr>
<tr><td>Clases y cursos</td><td><i>Classes <b>start</b> on March 3rd.</i></td></tr>
<tr><td>Eventos</td><td><i>The concert <b>begins</b> at 9 p.m. on Saturday.</i></td></tr>
<tr><td>Comercios</td><td><i>The pharmacy <b>closes</b> at 10 tonight.</i></td></tr>
<tr><td>Preguntas</td><td><i>What time <b>does</b> the flight <b>arrive</b>? When <b>does</b> the term <b>end</b>?</i></td></tr></table>
<p>Aunque hablas del futuro, usas presente porque el horario es fijo y no depende de ti.</p>` },
    { type: 'grammar', title: '2. Horario vs. plan personal', html: `
<div class="card inner"><p><b>Present Simple</b>: lo decide un horario, una empresa, una institución.</p>
<p><i>My flight <b>leaves</b> at 6 a.m.</i></p>
<p><b>Present Continuous</b>: lo decidiste tú y está organizado (con otra persona, con boleto, etc.).</p>
<p><i>I'<b>m flying</b> to Lima on Friday. I'<b>m meeting</b> my cousin at the airport.</i></p></div>
<p>Muchas veces se combinan: <i>I'<b>m going</b> to the cinema tonight. The film <b>starts</b> at 8:15.</i></p>
<p>⚠️ No uses Present Simple para planes personales: ✗ <i>I meet Ana tomorrow</i> → ✓ <i>I'm meeting Ana tomorrow.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'timetable / schedule', es: 'horario', sounds: 'TÁIM-tei-bol / SKÉ-yul', ipa: 'ˈtaɪmˌteɪbəl / ˈskɛdʒul', ex: 'Check the bus schedule.', exEs: 'Revisa el horario del bus.', notes: 'En EE. UU. se prefiere schedule.' },
      { en: 'depart', es: 'salir, partir', sounds: 'di-PÁRT', ipa: 'dɪˈpɑrt', ex: 'The flight departs at 6:05.', exEs: 'El vuelo sale a las 6:05.', notes: 'Más formal que leave.' },
      { en: 'arrive', es: 'llegar', sounds: 'a-RÁIV', ipa: 'əˈraɪv', ex: 'What time does it arrive?', exEs: '¿A qué hora llega?', notes: '' },
      { en: 'term / semester', es: 'trimestre, semestre (escolar)', sounds: 'TÉRM / se-MÉS-ter', ipa: 'ˈtərm / səˈmɛstər', ex: 'The semester starts in March.', exEs: 'El semestre empieza en marzo.', notes: '' },
      { en: 'open', es: 'abrir', sounds: 'ÓU-pen', ipa: 'ˈoʊpən', ex: 'The museum opens at nine.', exEs: 'El museo abre a las nueve.', notes: '' },
      { en: 'close', es: 'cerrar', sounds: 'KLÓUZ', ipa: 'ˈkloʊz', ex: 'The pharmacy closes at ten.', exEs: 'La farmacia cierra a las diez.', notes: '' },
      { en: 'gate', es: 'puerta de embarque', sounds: 'GUÉIT', ipa: 'ˈɡeɪt', ex: 'Boarding starts at gate 12.', exEs: 'El embarque empieza en la puerta 12.', notes: '' },
      { en: 'boarding', es: 'embarque', sounds: 'BÓR-ding', ipa: 'ˈbɔrdɪŋ', ex: 'Boarding begins at 5:30.', exEs: 'El embarque comienza a las 5:30.', notes: '' },
      { en: 'connection', es: 'conexión, escala', sounds: 'ko-NÉK-shon', ipa: 'kəˈnɛkʃən', ex: 'My connection leaves at noon.', exEs: 'Mi conexión sale al mediodía.', notes: '' },
      { en: 'opening hours', es: 'horario de atención', sounds: 'ÓUP-ning ÁU-erz', ipa: 'ˈoʊpənɪŋ ˈaʊərz', ex: 'What are the opening hours?', exEs: '¿Cuál es el horario de atención?', notes: '' },
      { en: 'get in (train, plane)', es: 'llegar (tren, avión)', sounds: 'get ÍN', ipa: 'ˌɡɛt ˈɪn', ex: 'What time does the train get in?', exEs: '¿A qué hora llega el tren?', notes: 'Informal.' },
      { en: 'sharp', es: 'en punto', sounds: 'SHÁRP', ipa: 'ˈʃɑrp', ex: 'The tour starts at 9 sharp.', exEs: 'El tour empieza a las 9 en punto.', notes: '' }
    ] },
    { type: 'pron', title: '4. La -s de tercera persona', html: `<p>En horarios casi siempre hay sujeto en tercera persona: <i>the train leave<b>s</b>, the shop close<b>s</b></i>. Recuerda los tres sonidos: /s/ <i>starts</i>, /z/ <i>leaves, opens</i>, /ɪz/ <i>closes</i>.</p>`,
      items: [{ en: 'The train leaves at seven.', ipa: 'ðə ˈtreɪn ˈlivz ət ˈsɛvən' }, { en: 'The shop closes at ten.', ipa: 'ðə ˈʃɑp ˈkloʊzəz ət ˈtɛn' }, { en: 'The class starts on Monday.', ipa: 'ðə ˈklæs ˈstɑrts ɑn ˈmʌnˌdeɪ' }, { en: 'schedule', ipa: 'ˈskɛdʒul' }] },
    { type: 'secrets', items: [
      { t: 'Si está impreso, es Present Simple', d: 'Si la información aparece en un horario, una web o un boleto, usa Present Simple: "It leaves at 7:40".' },
      { t: 'Schedule en dos acentos', d: 'En EE. UU. se dice /ˈskɛdʒul/ ("skéyul"); en el Reino Unido también se oye /ˈʃɛdjuːl/ ("shédyul"). Las dos son correctas.' },
      { t: 'Combina para sonar natural', d: '"We\'re taking the night bus. It leaves at 10 and gets in at 7." Plan personal + horario en la misma idea.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: organizar un viaje', lines: [
      { who: 'Friend', en: 'So, are we still going to Paracas on Saturday?', es: 'Entonces, ¿seguimos yendo a Paracas el sábado?' },
      { who: 'You', en: "Yes! I've checked the schedule. The bus leaves at 6:30 a.m.", es: '¡Sí! Revisé el horario. El bus sale a las 6:30 a. m.' },
      { who: 'Friend', en: 'That early? What time does it get in?', es: '¿Tan temprano? ¿A qué hora llega?' },
      { who: 'You', en: 'It arrives at 10. And the boat tour starts at 11 sharp.', es: 'Llega a las 10. Y el paseo en bote empieza a las 11 en punto.' },
      { who: 'Friend', en: "Perfect. I'm meeting my sister on Friday night, but I'll go to bed early.", es: 'Perfecto. El viernes en la noche me reúno con mi hermana, pero me acostaré temprano.' },
      { who: 'You', en: "Good idea. I'm picking you up at 6.", es: 'Buena idea. Te recojo a las 6.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The bus ___ at 6:30 tomorrow morning.', options: ['leaves', 'is leaving to', 'will leaving'], answer: 0, explain: 'Horario.' },
    { type: 'mc', q: 'I ___ my cousin at the airport on Friday.', options: ["'m meeting", 'meet'], answer: 0, explain: 'Plan personal acordado.' },
    { type: 'mc', q: 'What time ___ the museum open?', options: ['does', 'is', 'do'], answer: 0, explain: 'Pregunta en Present Simple.' },
    { type: 'fill', q: 'The pharmacy ___ (close) at ten tonight.', answers: ['closes'], explain: 'Tercera persona.' },
    { type: 'fill', q: 'The tour starts at 9 ___ . (en punto)', answers: ['sharp'], explain: 'sharp.' },
    { type: 'fill', q: 'Boarding begins at ___ 12. (puerta)', answers: ['gate'], explain: 'gate.' },
    { type: 'match', pairs: [['depart', 'salir, partir'], ['schedule', 'horario'], ['boarding', 'embarque'], ['connection', 'conexión']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The semester is starting in March every year."', answers: ['The semester starts in March every year.', 'The semester starts in March every year'], explain: 'Horario fijo → Present Simple.' },
    { type: 'translate', dir: 'es-en', q: '¿A qué hora llega el vuelo?', answers: ['What time does the flight arrive', 'What time does the flight get in', 'When does the flight arrive'], explain: 'does + arrive.' },
    { type: 'speak', say: "My flight leaves at six, and I'm meeting my friend at the airport.", es: 'Combina horario y plan personal.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál expresa un horario oficial?', options: ['The concert begins at 9.', "I'm going to the concert."], answer: 0, explain: 'Present Simple = horario.' },
    { type: 'mc', q: 'The film ___ at 8:15, so let\'s meet at 8.', options: ['starts', 'is starting at last'], answer: 0, explain: 'Horario del cine.' },
    { type: 'mc', q: '¿Cuál es incorrecta?', options: ['I meet Ana tomorrow at 8.', "I'm meeting Ana tomorrow at 8."], answer: 0, explain: 'Plan personal → continuous.' },
    { type: 'mc', q: 'When ___ the term end?', options: ['does', 'is', 'will'], answer: 0, explain: 'Pregunta de horario.' },
    { type: 'listen', say: 'The train gets in at seven forty.', options: ['The train gets in at seven forty.', 'The train gets in at seven fourteen.', 'The train got in at seven forty.'], answer: 0, explain: 'forty / gets.' },
    { type: 'fill', q: 'What are the opening ___ ?', answers: ['hours'], explain: 'opening hours.' },
    { type: 'fill', q: 'The flight ___ (depart) at 6:05.', answers: ['departs'], explain: 'Tercera persona.' },
    { type: 'fix', q: 'Corrige: "What time the bus leaves?"', answers: ['What time does the bus leave?', 'What time does the bus leave'], explain: 'does + verbo base.' },
    { type: 'translate', dir: 'es-en', q: 'El museo abre a las nueve mañana.', answers: ['The museum opens at nine tomorrow', 'The museum opens at 9 tomorrow', 'Tomorrow the museum opens at nine'], explain: 'Horario → Present Simple.' },
    { type: 'order', words: ['leaves', 'the', 'at', 'bus', 'six'], answer: 'the bus leaves at six', explain: 'Present Simple.' }
  ],
  summary: {
    rules: ['Horarios y programas fijos → Present Simple.', 'Planes personales acordados → Present Continuous.', 'Preguntas: What time does… leave/arrive?'],
    avoid: ['Present Simple para citas personales.', 'Olvidar la -s.'],
    remember: 'Si está en el horario, va en presente simple.'
  },
  sources: [
    { name: 'Wikipedia — Uses of English verb forms (expressing the future)', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Oxford Learner\'s Dictionaries — schedule', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/schedule_1' }
  ],
  verification: 'Uso del Present Simple para horarios y del Present Continuous para planes personales revisados con la descripción de usos verbales del inglés. Pronunciaciones de schedule según Oxford. Transcripciones pendientes de contraste entrada por entrada.'
};
