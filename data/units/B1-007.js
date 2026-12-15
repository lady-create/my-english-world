export default {
  id: 'B1-007',
  objective: 'Decidir cuándo usar Past Perfect y cuándo Past Simple, según el orden de las acciones y lo que quieres destacar.',
  learn: [
    'Acciones en orden, una tras otra → Past Simple: I got up, had a shower and left.',
    'Volver atrás en el tiempo → Past Perfect: I left. I had already had breakfast.',
    'When + Past Simple / Past Simple: "When she arrived, we left" (ella llegó y luego nos fuimos). When + Past Perfect: "When she arrived, we had left" (ya no estábamos).',
    'Con before/after el orden es claro: el Past Perfect es opcional.'
  ],
  realLife: 'Para no confundir a quien te escucha cuando cuentas qué pasó primero: en una reclamación, en un relato del fin de semana o en un correo explicando un problema.',
  prereq: ['B1-006 Past Perfect', 'A2-005 Irregular Verbs I', 'A2-017 Linking Events in the Past'],
  sections: [
    { type: 'grammar', title: '1. Dos frases, dos historias', html: `
<table class="t"><tr><th>Frase</th><th>Qué pasó</th></tr>
<tr><td><i>When I got home, my husband <b>cooked</b> dinner.</i></td><td>Llegué → <b>después</b> él cocinó.</td></tr>
<tr><td><i>When I got home, my husband <b>had cooked</b> dinner.</i></td><td>Él cocinó → <b>después</b> llegué (la cena ya estaba lista).</td></tr>
<tr><td><i>When the police arrived, the thief <b>ran away</b>.</i></td><td>Llegó la policía → el ladrón huyó.</td></tr>
<tr><td><i>When the police arrived, the thief <b>had run away</b>.</i></td><td>El ladrón ya no estaba.</td></tr></table>
<p>Un solo cambio de tiempo verbal cambia toda la historia.</p>` },
    { type: 'grammar', title: '2. Cuándo NO hace falta', html: `
<div class="card inner"><p><b>Acciones en orden cronológico</b> → solo Past Simple:</p>
<p><i>I <b>woke up</b>, <b>made</b> coffee and <b>checked</b> my phone.</i></p></div>
<div class="card inner"><p><b>Con before / after</b> el orden ya se entiende; las dos formas son correctas:</p>
<p><i>After she <b>finished</b> / <b>had finished</b> work, she went to the gym.</i></p></div>
<div class="card inner"><p><b>Saltar atrás</b> en el relato → Past Perfect:</p>
<p><i>I <b>met</b> Sara at the party. I <b>hadn't seen</b> her since university.</i></p></div>
<p>Regla práctica: usa Past Perfect cuando <b>rompes el orden</b> y quieres que el oyente sepa que algo pasó antes.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'run away', es: 'huir, escaparse', sounds: 'ran a-UÉI', ipa: 'ˌrʌn əˈweɪ', ex: 'The thief had run away.', exEs: 'El ladrón había huido.', notes: 'run, ran, run.' },
      { en: 'thief', es: 'ladrón', sounds: 'ZÍIF', ipa: 'ˈθif', ex: 'A thief stole my bag.', exEs: 'Un ladrón me robó la cartera.', notes: 'Plural: thieves.' },
      { en: 'steal (stole, stolen)', es: 'robar (algo)', sounds: 'STÍIL', ipa: 'ˈstil', ex: 'Someone had stolen my bike.', exEs: 'Alguien había robado mi bicicleta.', notes: '' },
      { en: 'break into', es: 'entrar a robar', sounds: 'breik ÍN-tu', ipa: 'ˌbreɪk ˈɪntu', ex: 'Someone had broken into the car.', exEs: 'Alguien había forzado el carro.', notes: '' },
      { en: 'notice', es: 'notar, darse cuenta', sounds: 'NÓU-tis', ipa: 'ˈnoʊt̬əs', ex: 'I noticed that the window was open.', exEs: 'Noté que la ventana estaba abierta.', notes: '' },
      { en: 'mess', es: 'desorden', sounds: 'MÉS', ipa: 'ˈmɛs', ex: 'The kitchen was a mess.', exEs: 'La cocina era un desastre.', notes: '' },
      { en: 'grow up', es: 'crecer, criarse', sounds: 'grou ÁP', ipa: 'ˌɡroʊ ˈʌp', ex: 'He had grown up in a small town.', exEs: 'Había crecido en un pueblo pequeño.', notes: '' },
      { en: 'recognize', es: 'reconocer', sounds: 'RÉ-kog-naiz', ipa: 'ˈrɛkəɡˌnaɪz', ex: "I didn't recognize her. She had changed a lot.", exEs: 'No la reconocí. Había cambiado mucho.', notes: '' },
      { en: 'change', es: 'cambiar', sounds: 'CHÉINCH', ipa: 'ˈtʃeɪndʒ', ex: 'The town had changed completely.', exEs: 'El pueblo había cambiado por completo.', notes: '' },
      { en: 'go off (alarm)', es: 'sonar (una alarma)', sounds: 'gou ÓF', ipa: 'ˌɡoʊ ˈɔf', ex: 'When the alarm went off, I got up.', exEs: 'Cuando sonó la alarma, me levanté.', notes: '' },
      { en: 'leave (left, left)', es: 'irse, salir', sounds: 'LÍIV', ipa: 'ˈliv', ex: 'When I arrived, they had left.', exEs: 'Cuando llegué, se habían ido.', notes: '' },
      { en: 'afterwards', es: 'después', sounds: 'ÆF-ter-uerdz', ipa: 'ˈæftərwərdz', ex: 'We had dinner and went for a walk afterwards.', exEs: 'Cenamos y después fuimos a pasear.', notes: '' }
    ] },
    { type: 'pron', title: '4. Oír la diferencia', html: `<p>La diferencia entre <i>they left</i> y <i>they'd left</i> es un sonido /d/ muy corto antes del verbo. Escucha con atención la palabra que sigue al sujeto.</p>`,
      items: [{ en: 'When I arrived, they left.', ipa: 'wɛn aɪ əˈraɪvd ðeɪ ˈlɛft' }, { en: "When I arrived, they'd left.", ipa: 'wɛn aɪ əˈraɪvd ðeɪd ˈlɛft' }, { en: 'thief', ipa: 'ˈθif' }, { en: 'recognize', ipa: 'ˈrɛkəɡˌnaɪz' }] },
    { type: 'secrets', items: [
      { t: 'La pregunta clave', d: 'Pregúntate: ¿estoy contando en orden o estoy volviendo atrás? Si vuelves atrás, Past Perfect.' },
      { t: 'No lo uses en todo', d: 'Un error común en B1 es poner Past Perfect en cada frase del relato. Úsalo solo en el salto atrás; luego vuelve al Past Simple.' },
      { t: 'Contexto que se oye', d: 'En el habla rápida el \'d casi no se oye. El contexto ("already", "by then") ayuda al oyente a entender.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reportar un robo', lines: [
      { who: 'Officer', en: 'Can you tell me what happened?', es: '¿Puede contarme qué pasó?' },
      { who: 'You', en: 'I got home at six and noticed that the door was open.', es: 'Llegué a casa a las seis y noté que la puerta estaba abierta.' },
      { who: 'Officer', en: 'Was anyone inside?', es: '¿Había alguien adentro?' },
      { who: 'You', en: 'No. The thief had already run away.', es: 'No. El ladrón ya había huido.' },
      { who: 'Officer', en: 'Had you locked the door that morning?', es: '¿Había cerrado la puerta con llave esa mañana?' },
      { who: 'You', en: "Yes, I had. Someone had broken the lock. The living room was a mess.", es: 'Sí. Alguien había roto la cerradura. La sala era un desastre.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"When I got home, he had cooked dinner." ¿La cena…?', options: ['ya estaba lista', 'se cocinó después'], answer: 0, explain: 'had cooked = antes.' },
    { type: 'mc', q: 'I woke up, ___ coffee and checked my phone.', options: ['made', 'had made'], answer: 0, explain: 'Secuencia en orden.' },
    { type: 'mc', q: "I didn't recognize her. She ___ a lot.", options: ['changed', 'had changed'], answer: 1, explain: 'Salto atrás.' },
    { type: 'fill', q: 'When the police arrived, the thief had ___ away. (run)', answers: ['run'], explain: 'run, ran, run.' },
    { type: 'fill', q: 'Someone had ___ (break) into the car.', answers: ['broken'], explain: 'break, broke, broken.' },
    { type: 'fill', q: 'When the alarm ___ off, I got up. (go)', answers: ['went'], explain: 'Orden normal → Past Simple.' },
    { type: 'match', pairs: [['thief', 'ladrón'], ['mess', 'desorden'], ['notice', 'notar'], ['afterwards', 'después']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I met Sara yesterday. I didn\'t see her since university."', answers: ["I met Sara yesterday. I hadn't seen her since university.", 'I met Sara yesterday. I had not seen her since university.', "I met Sara yesterday. I hadn't seen her since university"], explain: 'Salto atrás + since → Past Perfect.' },
    { type: 'translate', dir: 'es-en', q: 'Cuando llegué, se habían ido.', answers: ['When I arrived, they had left', "When I arrived, they'd left", 'When I arrived they had left', 'When I got there, they had left'], explain: 'had left.' },
    { type: 'speak', say: "When I got home, my sister had cooked dinner, so we ate together.", es: 'Cuenta qué ya había pasado al llegar.' }
  ],
  test: [
    { type: 'mc', q: '"When she arrived, we left." ¿Qué pasó?', options: ['Ella llegó y luego nos fuimos.', 'Ya nos habíamos ido.'], answer: 0, explain: 'Dos pasados simples = orden.' },
    { type: 'mc', q: 'After she ___ work, she went to the gym.', options: ['finished', 'had finished', 'Las dos son correctas'], answer: 2, explain: 'Con after el orden es claro.' },
    { type: 'mc', q: 'He ___ in a small town before he moved to Lima.', options: ['had grown up', 'has grown up'], answer: 0, explain: 'Antes de otro pasado.' },
    { type: 'mc', q: '¿Cuál suena mejor en un relato?', options: ['I got up, had a shower and left.', 'I had got up, had had a shower and had left.'], answer: 0, explain: 'Secuencia → Past Simple.' },
    { type: 'listen', say: "When I arrived, they'd left.", options: ["When I arrived, they'd left.", "When I arrived, they'd lost.", "When I arrive, they've left."], answer: 0, explain: "they'd." },
    { type: 'fill', q: 'Someone had ___ (steal) my bike.', answers: ['stolen'], explain: 'steal, stole, stolen.' },
    { type: 'fill', q: 'We had dinner and went for a walk ___ . (después)', answers: ['afterwards', 'afterward'], explain: 'afterwards.' },
    { type: 'fix', q: 'Corrige: "When I got to the party, Ana has gone home."', answers: ['When I got to the party, Ana had gone home.', 'When I got to the party Ana had gone home.', 'When I got to the party, Ana had gone home'], explain: 'had gone.' },
    { type: 'translate', dir: 'es-en', q: 'El pueblo había cambiado por completo.', answers: ['The town had changed completely', 'The town had completely changed', 'The village had changed completely'], explain: 'had changed.' },
    { type: 'order', words: ['thief', 'had', 'the', 'away', 'run'], answer: 'the thief had run away', explain: 'had + participio.' }
  ],
  summary: {
    rules: ['Orden normal → Past Simple.', 'Salto atrás → Past Perfect.', 'Con before/after, el Past Perfect es opcional.'],
    avoid: ['Past Perfect en todas las frases.', '"has" en relatos del pasado.'],
    remember: '¿Vuelves atrás en la historia? Had + participio.'
  },
  sources: [
    { name: 'Wikipedia — Pluperfect (English past perfect)', url: 'https://en.wikipedia.org/wiki/Pluperfect' },
    { name: 'Wikipedia — Uses of English verb forms', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Oxford Learner\'s Dictionaries — recognize', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/recognize' }
  ],
  verification: 'Contraste Past Perfect / Past Simple (secuencia, salto atrás, uso opcional con before/after) revisado con descripciones de los usos verbales del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
