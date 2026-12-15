export default {
  id: 'A1-009',
  objective: 'Usar correctamente in, on y at con expresiones de tiempo: at 7 o\'clock, on Monday, in July, in the morning, at night.',
  learn: [
    'La regla de la pirámide: at para momentos exactos, on para días y fechas, in para periodos largos.',
    'Las partes del día: in the morning / afternoon / evening, pero at night.',
    'Casos especiales: at the weekend (UK) / on the weekend (US), at Christmas, on my birthday.',
    'Cuándo NO se usa preposición: every day, next week, this morning, today, tomorrow.'
  ],
  realLife: 'Las preposiciones de tiempo aparecen en casi cada frase sobre horarios, citas, cumpleaños y planes. Usarlas bien te hace sonar preciso.',
  prereq: ['A1-007 Daily Routines', 'A0 Días, meses y fechas'],
  sections: [
    { type: 'text', title: '1. La pirámide: de lo más pequeño a lo más grande', html: `
<p>En español usamos "a", "el", "en" según el caso ("a las 7", "el lunes", "en julio"). En inglés se usan tres preposiciones, ordenadas por el tamaño del tiempo:</p>
<table class="t"><tr><th>Preposición</th><th>Se usa con</th><th>Ejemplos</th></tr>
<tr><td><b>AT</b> (punto exacto)</td><td>horas, momentos concretos</td><td>at 7 o'clock, at 9:30, at noon, at midnight, at lunchtime</td></tr>
<tr><td><b>ON</b> (días)</td><td>días de la semana, fechas, días especiales</td><td>on Monday, on May 5th, on my birthday, on Christmas Day</td></tr>
<tr><td><b>IN</b> (periodos largos)</td><td>meses, años, estaciones, siglos, partes del día</td><td>in July, in 2027, in (the) summer, in the 1990s, in the morning</td></tr></table>
<p>Truco visual: <b>AT</b> es la punta de la pirámide (un punto), <b>ON</b> el medio (un día) e <b>IN</b> la base (un periodo grande).</p>` },
    { type: 'grammar', title: '2. Las partes del día y los casos especiales', html: `
<ul><li><b>in the morning, in the afternoon, in the evening</b>, pero <b>at night</b> (sin artículo).</li>
<li>Si nombras el día, manda <b>on</b>: <i><b>on</b> Monday morning</i>, <i><b>on</b> Friday night</i>.</li>
<li><b>Fin de semana:</b> EE. UU. <i>on the weekend</i> · Reino Unido <i>at the weekend</i>. Ambas son correctas en su variedad.</li>
<li><b>Fiestas:</b> <i>at Christmas</i> (la temporada), pero <i>on Christmas Day</i> (el día 25).</li>
<li><b>Fechas en EE. UU.:</b> se escribe <i>on May 5</i> y se dice "on May fifth".</li></ul>
<p><b>Sin preposición:</b> cuando la expresión empieza con <i>every, next, last, this, each</i>, o con <i>today, tomorrow, yesterday, tonight</i>:</p>
<p><i>I study <b>every</b> day.</i> · <i>See you <b>next</b> Monday.</i> · <i>I'm busy <b>this</b> morning.</i> · <i>The exam is <b>tomorrow</b>.</i><br>"on next Monday", "in this morning" o "at tomorrow" son errores.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "at seven o'clock", es: 'a las siete en punto', sounds: 'at SÉven o-KLÓK', ipa: 'ət ˈsɛvən əˈklɑk', ex: "The class starts at seven o'clock.", exEs: 'La clase empieza a las siete en punto.', notes: "o'clock solo con horas en punto." },
      { en: 'at noon', es: 'al mediodía', sounds: 'at NÚN', ipa: 'ət ˈnun', ex: 'We have lunch at noon.', exEs: 'Almorzamos al mediodía.', notes: 'noon = 12:00 del día. midnight = 12:00 de la noche.' },
      { en: 'at night', es: 'de noche, por la noche', sounds: 'at NÁIT', ipa: 'ət ˈnaɪt', ex: 'I study at night.', exEs: 'Estudio de noche.', notes: 'Sin artículo: at night.' },
      { en: 'on Monday', es: 'el lunes', sounds: 'on MÁNdei', ipa: 'ɑn ˈmʌndeɪ', ex: 'I have a meeting on Monday.', exEs: 'Tengo una reunión el lunes.', notes: 'Los días van con mayúscula. on Mondays (con -s) = los lunes, cada lunes.' },
      { en: 'on my birthday', es: 'en mi cumpleaños', sounds: 'on mai BÉRZdei', ipa: 'ɑn maɪ ˈbɜrθˌdeɪ', ex: 'I eat cake on my birthday.', exEs: 'Como torta en mi cumpleaños.', notes: 'Es un día → on.' },
      { en: 'on the weekend', es: 'el fin de semana', sounds: 'on de UÍKend', ipa: 'ɑn ðə ˈwikɛnd', ex: 'We visit my grandma on the weekend.', exEs: 'Visitamos a mi abuela el fin de semana.', notes: 'Británico: at the weekend.' },
      { en: 'in the morning', es: 'en la mañana, por la mañana', sounds: 'in de MÓRning', ipa: 'ɪn ðə ˈmɔrnɪŋ', ex: 'I drink coffee in the morning.', exEs: 'Tomo café en la mañana.', notes: 'Igual: in the afternoon, in the evening.' },
      { en: 'in July', es: 'en julio', sounds: 'in yu-LÁI', ipa: 'ɪn dʒuˈlaɪ', ex: 'My vacation is in July.', exEs: 'Mis vacaciones son en julio.', notes: 'Acento en la segunda sílaba: ju-LY.' },
      { en: 'in summer', es: 'en verano', sounds: 'in SÁmer', ipa: 'ɪn ˈsʌmər', ex: 'It is hot in summer.', exEs: 'Hace calor en verano.', notes: 'También in the summer. Las estaciones van en minúscula.' },
      { en: 'every day', es: 'todos los días', sounds: 'ÉVri déi', ipa: 'ˈɛvri ˈdeɪ', ex: 'I practice English every day.', exEs: 'Practico inglés todos los días.', notes: 'Sin preposición: "on every day" es incorrecto.' }
    ] },
    { type: 'pron', title: '4. Pronunciación: las preposiciones son débiles', html: `<p>En la frase, <i>at</i>, <i>on</i> e <i>in</i> casi no se acentúan: suenan rápidas y suaves. El acento va en la palabra de tiempo. <i>at</i> suele sonar /ət/.</p>`,
      items: [{ en: 'at seven', ipa: 'ət ˈsɛvən' }, { en: 'on Monday', ipa: 'ɑn ˈmʌndeɪ' }, { en: 'in July', ipa: 'ɪn dʒuˈlaɪ' }, { en: 'in the morning', ipa: 'ɪn ðə ˈmɔrnɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'La prueba del "cada"', d: 'Si la frase empieza con every, next, last o this, borra la preposición. Funciona siempre: every Monday, next July, this evening.' },
      { t: 'Mañana, tarde y noche', d: 'En inglés hay cuatro partes del día: morning (hasta las 12), afternoon (12 a 5-6), evening (de 6 a la hora de dormir) y night (cuando duermes o es muy tarde). "Buenas tardes" a las 7 p. m. es Good evening.' },
      { t: 'Fechas habladas', d: 'En EE. UU. se dice May fifth o May the fifth; en el Reino Unido, the fifth of May. Siempre con número ordinal al hablar.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: agendando una cita', lines: [
      { who: 'Receptionist', en: 'Can you come on Thursday?', es: '¿Puede venir el jueves?' },
      { who: 'You', en: 'On Thursday I work in the morning. Is the afternoon OK?', es: 'El jueves trabajo en la mañana. ¿Está bien en la tarde?' },
      { who: 'Receptionist', en: 'Sure. At three thirty?', es: 'Claro. ¿A las tres y media?' },
      { who: 'You', en: 'Perfect. And the clinic is open on the weekend?', es: 'Perfecto. ¿Y la clínica abre el fin de semana?' },
      { who: 'Receptionist', en: 'Only on Saturdays, from nine to one.', es: 'Solo los sábados, de nueve a una.' },
      { who: 'You', en: 'Great. See you on Thursday at three thirty.', es: 'Genial. Nos vemos el jueves a las tres y media.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The meeting is ___ 10:30.', options: ['in', 'on', 'at'], answer: 2, explain: 'Hora exacta → at.' },
    { type: 'mc', q: 'My birthday is ___ June.', options: ['in', 'on', 'at'], answer: 0, explain: 'Mes → in.' },
    { type: 'mc', q: 'I go to the gym ___ Tuesdays.', options: ['in', 'on', 'at'], answer: 1, explain: 'Días → on.' },
    { type: 'mc', q: 'I study ___ night.', options: ['in the', 'on', 'at'], answer: 2, explain: 'at night (sin artículo).' },
    { type: 'fill', q: 'I drink coffee ___ the morning.', answers: ['in'], explain: 'in the morning.' },
    { type: 'fill', q: 'We have class ___ Friday evening.', answers: ['on'], explain: 'Con el día nombrado → on.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['See you on next Monday.', 'See you next Monday.', 'See you in next Monday.'], answer: 1, explain: 'next → sin preposición.' },
    { type: 'match', pairs: [['at', '5 p.m. / noon / night'], ['on', 'Sunday / May 3rd / my birthday'], ['in', 'August / 2027 / the evening']], explain: 'La pirámide AT–ON–IN.' },
    { type: 'translate', dir: 'es-en', q: 'Mis vacaciones son en julio.', answers: ['My vacation is in July', 'My vacations are in July', 'My holiday is in July'], explain: 'in July.' },
    { type: 'speak', say: 'I study at night. I go to the gym on Mondays. My vacation is in July.', es: 'Estudio de noche. Voy al gimnasio los lunes. Mis vacaciones son en julio.' }
  ],
  test: [
    { type: 'mc', q: 'The store opens ___ nine.', options: ['at', 'on', 'in'], answer: 0, explain: 'at + hora.' },
    { type: 'mc', q: 'I was born ___ 1995.', options: ['at', 'on', 'in'], answer: 2, explain: 'in + año.' },
    { type: 'mc', q: 'We have a party ___ December 31st.', options: ['at', 'on', 'in'], answer: 1, explain: 'on + fecha.' },
    { type: 'mc', q: 'It is cold ___ winter.', options: ['at', 'on', 'in'], answer: 2, explain: 'in + estación.' },
    { type: 'mc', q: 'I see my family ___ Christmas. (la temporada)', options: ['at', 'on', 'in'], answer: 0, explain: 'at Christmas (temporada). on Christmas Day (el 25).' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I work on every Saturday.', 'I work every Saturday.', 'I work at every Saturday.'], answer: 1, explain: 'every → sin preposición.' },
    { type: 'fill', q: 'She takes a nap ___ the afternoon.', answers: ['in'], explain: 'in the afternoon.' },
    { type: 'fill', q: 'The exam is ___ Monday morning.', answers: ['on'], explain: 'Día nombrado → on.' },
    { type: 'fix', q: 'Corrige: "I am busy in this morning."', answers: ['I am busy this morning', "I'm busy this morning"], explain: 'this → sin preposición.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo una reunión el lunes a las diez.', answers: ['I have a meeting on Monday at ten', 'I have a meeting on Monday at 10', "I have a meeting on Monday at ten o'clock", 'I have a meeting at ten on Monday'], explain: 'on Monday + at ten.' },
    { type: 'translate', dir: 'es-en', q: 'Estudio de noche.', answers: ['I study at night'], explain: 'at night.' }
  ],
  summary: {
    rules: ['AT: horas y momentos exactos (at 7, at noon, at night).', 'ON: días y fechas (on Monday, on May 5).', 'IN: meses, años, estaciones y partes del día (in July, in the morning).', 'Sin preposición con every, next, last, this, today, tomorrow.'],
    avoid: ['"in the night" para hábitos (es at night).', '"on next Monday".', '"in Monday".'],
    remember: 'Pirámide: AT punta, ON medio, IN base.'
  },
  sources: [
    { name: 'Cambridge Dictionary — at, on and in (time)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-time' },
    { name: 'British Council LearnEnglish — Prepositions of time', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/prepositions-time-at-in-on' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Reglas contrastadas con Cambridge Grammar y British Council, con la variante americana (on the weekend) señalada. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
