export default {
  id: 'A1-024',
  objective: 'Elegir correctamente entre Present Simple (hábitos, hechos) y Present Continuous (ahora, temporal), incluso cuando aparecen en la misma frase.',
  learn: [
    'El contraste básico: I work vs. I\'m working.',
    'Permanente vs. temporal: I live in Lima vs. I\'m living with my parents this year.',
    'Las expresiones de tiempo que suelen acompañar a cada tiempo.',
    'La pregunta clave: What do you do? vs. What are you doing?'
  ],
  realLife: 'Este contraste es uno de los más evaluados en el nivel A1–A2 y uno de los más útiles: cambia completamente el significado de lo que dices.',
  prereq: ['A1-009 In, On, At for Time', 'A1-023 Negative and Questions'],
  sections: [
    { type: 'grammar', title: '1. El contraste', html: `
<table class="t"><tr><th></th><th>Present Simple</th><th>Present Continuous</th></tr>
<tr><td>Uso</td><td>hábitos, rutinas, hechos, cosas permanentes</td><td>ahora mismo, situaciones temporales</td></tr>
<tr><td>Ejemplo</td><td><i>I <b>work</b> in a bank.</i> (es mi trabajo)</td><td><i>I'm <b>working</b> from home today.</i> (solo hoy)</td></tr>
<tr><td>Ejemplo</td><td><i>She <b>drinks</b> coffee every morning.</i></td><td><i>She's <b>drinking</b> tea now.</i></td></tr>
<tr><td>Ejemplo</td><td><i>They <b>live</b> in Lima.</i></td><td><i>They're <b>living</b> in Madrid this year.</i></td></tr>
<tr><td>Expresiones</td><td>always, usually, every day, on Mondays, never</td><td>now, right now, at the moment, today, this week, Look!</td></tr></table>
<p><b>Las dos en una frase:</b> <i>I usually <b>take</b> the bus, but today I'm <b>walking</b>.</i> (Normalmente tomo el bus, pero hoy estoy caminando.)</p>` },
    { type: 'text', title: '2. Dos preguntas que no son iguales', html: `
<ul><li><b>What do you do?</b> = ¿A qué te dedicas? (trabajo, profesión). Respuesta: <i>I'm a nurse.</i> / <i>I work in marketing.</i></li>
<li><b>What are you doing?</b> = ¿Qué estás haciendo (ahora)? Respuesta: <i>I'm cooking.</i></li></ul>
<p>Si confundes estas dos preguntas, la conversación se vuelve muy extraña: "What are you doing? — I'm an engineer."</p>
<p><b>Pista de las señales:</b> en los ejercicios, busca la expresión de tiempo. <i>every</i>, <i>usually</i>, <i>on Sundays</i> → Present Simple. <i>now</i>, <i>today</i>, <i>this week</i>, <i>Look!</i>, <i>Listen!</i> → Present Continuous.</p>
<p><b>Advertencia:</b> <i>always</i> con Continuous (<i>You're always losing your keys!</i>) expresa queja o molestia. Por ahora, úsalo con el Present Simple.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'usually… but today', es: 'normalmente… pero hoy', sounds: 'IÚyuali… bat tu-DÉI', ipa: 'ˈjuʒuəli bət təˈdeɪ', ex: "I usually drive, but today I'm taking the bus.", exEs: 'Normalmente manejo, pero hoy voy en bus.', notes: 'Estructura perfecta para el contraste.' },
      { en: 'this week', es: 'esta semana', sounds: 'dis UÍK', ipa: 'ðɪs ˈwik', ex: "I'm working nights this week.", exEs: 'Esta semana estoy trabajando de noche.', notes: 'Sin preposición.' },
      { en: 'temporary', es: 'temporal', sounds: 'TÉMpo-reri', ipa: 'ˈtɛmpəˌrɛri', ex: "It's a temporary job.", exEs: 'Es un trabajo temporal.', notes: 'Acento en la primera sílaba.' },
      { en: 'stay with', es: 'quedarse con, alojarse en casa de', sounds: 'stéi uiz', ipa: 'ˈsteɪ wɪð', ex: "I'm staying with my aunt this month.", exEs: 'Este mes me estoy quedando con mi tía.', notes: 'Situación temporal → Continuous.' },
      { en: 'engineer', es: 'ingeniero, ingeniera', sounds: 'en-yi-NÍR', ipa: 'ˌɛndʒəˈnɪr', ex: "What do you do? — I'm an engineer.", exEs: '¿A qué te dedicas? —Soy ingeniera.', notes: 'Acento en la última sílaba. an engineer (vocal).' },
      { en: 'wear', es: 'llevar puesto, usar (ropa)', sounds: 'uér', ipa: 'wɛr', ex: "She usually wears jeans, but today she's wearing a dress.", exEs: 'Normalmente usa jeans, pero hoy lleva un vestido.', notes: 'Suena igual que where.' },
      { en: 'Listen!', es: '¡Escucha!', sounds: 'LÍsen', ipa: 'ˈlɪsən', ex: 'Listen! Someone is singing.', exEs: '¡Escucha! Alguien está cantando.', notes: 'Señal de Present Continuous.' },
      { en: 'Look!', es: '¡Mira!', sounds: 'LÚK', ipa: 'ˈlʊk', ex: 'Look! The kids are dancing.', exEs: '¡Mira! Los niños están bailando.', notes: 'Señal de Present Continuous.' },
      { en: 'for now', es: 'por ahora', sounds: 'for NÁU', ipa: 'fər ˈnaʊ', ex: "I'm living with my parents for now.", exEs: 'Por ahora vivo con mis padres.', notes: 'Indica algo temporal.' },
      { en: 'take a course', es: 'hacer un curso', sounds: 'téik a KÓRS', ipa: 'teɪk ə ˈkɔrs', ex: "I'm taking an English course this year.", exEs: 'Este año estoy haciendo un curso de inglés.', notes: 'take a course / take a class.' }
    ] },
    { type: 'pron', title: '4. Escucha el contraste', html: `<p>Repite las parejas, marcando la diferencia entre el verbo simple y la forma -ing.</p>`,
      items: [{ en: "I work in a bank. I'm working from home today.", ipa: 'aɪ ˈwɜrk ɪn ə ˈbæŋk · aɪm ˈwɜrkɪŋ frəm ˈhoʊm təˈdeɪ' }, { en: 'What do you do?', ipa: 'ˈwʌt də jə ˈdu' }, { en: 'What are you doing?', ipa: 'ˈwʌt ər jə ˈduɪŋ' }, { en: "She usually wears jeans, but today she's wearing a dress.", ipa: 'ʃi ˈjuʒuəli ˈwɛrz ˈdʒinz bət təˈdeɪ ʃiz ˈwɛrɪŋ ə ˈdrɛs' }] },
    { type: 'secrets', items: [
      { t: 'La foto y la película', d: 'Present Simple es como un álbum de tu vida: lo que siempre o normalmente pasa. Present Continuous es un vídeo en directo: lo que se está moviendo ahora.' },
      { t: 'Trabajo temporal, tiempo temporal', d: 'Si una situación tiene fecha de caducidad (este mes, por ahora, mientras…), el Continuous suele ser la mejor opción: I\'m staying at a hotel.' },
      { t: 'Una señal no basta siempre', d: '"Today" puede ir con Simple si hablas de un horario: The store opens at 9 today. Las señales ayudan, pero piensa en el significado.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un día distinto', lines: [
      { who: 'Coworker', en: "Hey! You're not at your desk. What are you doing?", es: '¡Hola! No estás en tu escritorio. ¿Qué estás haciendo?' },
      { who: 'You', en: "I'm working from home today. My son is sick.", es: 'Hoy estoy trabajando desde casa. Mi hijo está enfermo.' },
      { who: 'Coworker', en: 'Oh, sorry. Do you usually work from home on Fridays?', es: 'Ay, lo siento. ¿Normalmente trabajas desde casa los viernes?' },
      { who: 'You', en: "No, I always come to the office. But this week is different.", es: 'No, siempre voy a la oficina. Pero esta semana es diferente.' },
      { who: 'Coworker', en: "No problem. We're having the meeting online, then.", es: 'No hay problema. Entonces haremos la reunión en línea.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ in a bank. It\'s my job.', options: ['work', "'m working"], answer: 0, explain: 'Trabajo permanente → Simple.' },
    { type: 'mc', q: 'Shh! The baby ___.', options: ['sleeps', 'is sleeping'], answer: 1, explain: 'Ahora mismo → Continuous.' },
    { type: 'mc', q: 'She ___ coffee every morning.', options: ['drinks', 'is drinking'], answer: 0, explain: 'every morning → Simple.' },
    { type: 'mc', q: '"What do you do?" significa…', options: ['¿Qué estás haciendo?', '¿A qué te dedicas?', '¿Qué hiciste?'], answer: 1, explain: 'Profesión.' },
    { type: 'fill', q: 'I usually take the bus, but today I ___ (walk).', answers: ["'m walking", 'am walking', "i'm walking"], explain: 'today → Continuous.' },
    { type: 'fill', q: 'They ___ (live) in Lima. They were born there.', answers: ['live'], explain: 'Permanente → Simple.' },
    { type: 'fill', q: 'Look! It ___ (snow).', answers: ["'s snowing", 'is snowing', "it's snowing"], explain: 'Look! → Continuous.' },
    { type: 'match', pairs: [['every day', 'Present Simple'], ['right now', 'Present Continuous'], ['on Sundays', 'Present Simple'], ['this week', 'Present Continuous']], explain: 'Señales de tiempo.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué estás haciendo?', answers: ['What are you doing?', 'What are you doing'], explain: 'Continuous.' },
    { type: 'speak', say: "I usually take the bus, but today I'm walking.", es: 'Normalmente tomo el bus, pero hoy estoy caminando.' }
  ],
  test: [
    { type: 'mc', q: 'My dad ___ the newspaper every Sunday.', options: ['reads', 'is reading'], answer: 0, explain: 'Hábito.' },
    { type: 'mc', q: 'Listen! Someone ___ the piano.', options: ['plays', 'is playing'], answer: 1, explain: 'Listen! → ahora.' },
    { type: 'mc', q: "I ___ with my aunt this month. My apartment is under repair.", options: ['stay', "'m staying"], answer: 1, explain: 'Temporal.' },
    { type: 'mc', q: '"What are you doing?" — Respuesta lógica:', options: ["I'm a teacher.", "I'm watching TV.", 'I work every day.'], answer: 1, explain: 'Qué haces ahora.' },
    { type: 'mc', q: 'Water ___ at 100 °C.', options: ['boils', 'is boiling'], answer: 0, explain: 'Verdad general.' },
    { type: 'fill', q: 'She usually ___ (wear) jeans.', answers: ['wears'], explain: 'usually → Simple.' },
    { type: 'fill', q: 'We ___ (have) dinner right now. Can I call you back?', answers: ["'re having", 'are having', "we're having"], explain: 'right now → Continuous.' },
    { type: 'fix', q: 'Corrige: "I\'m going to the gym every Monday."', answers: ['I go to the gym every Monday'], explain: 'Hábito → Simple.' },
    { type: 'fix', q: 'Corrige: "Look! The kids dance."', answers: ['Look! The kids are dancing', "Look! The kids're dancing", 'Look, the kids are dancing'], explain: 'Look! → Continuous.' },
    { type: 'translate', dir: 'es-en', q: 'Normalmente manejo, pero hoy voy en bus.', answers: ["I usually drive, but today I'm taking the bus", 'I usually drive, but today I am taking the bus', "I usually drive but today I'm taking the bus", "I usually drive, but today I'm going by bus"], explain: 'usually + Simple / today + Continuous.' }
  ],
  summary: {
    rules: ['Simple: hábitos, hechos, permanente.', 'Continuous: ahora y temporal.', 'Señales: every/usually/on Mondays vs. now/today/this week/Look!', 'What do you do? (profesión) ≠ What are you doing? (ahora).'],
    avoid: ['"I\'m going to the gym every day".', '"Look! He runs."', 'Responder a What are you doing? con tu profesión.'],
    remember: 'Álbum (Simple) vs. vídeo en directo (Continuous).'
  },
  sources: [
    { name: 'Cambridge Dictionary — Present simple or present continuous?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-continuous-i-am-working' },
    { name: 'British Council LearnEnglish — Present simple and present continuous', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-simple-present-continuous' }
  ],
  verification: 'Contraste contrastado con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
