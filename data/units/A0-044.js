export default {
  id: 'A0-044',
  objective: 'Decir y escribir los días de la semana con mayúscula y la preposición on, y hablar de hoy, mañana, ayer y el fin de semana.',
  learn: ['Los 7 días, siempre con mayúscula.', 'on Monday, on Mondays, on the weekend / at the weekend.', 'today, tomorrow, yesterday.', 'Pronunciación difícil: Wednesday, Thursday.'],
  realLife: 'Para quedar con alguien, pedir una cita o entender un horario necesitas los días: "See you on Friday!", "The store is closed on Sundays".',
  prereq: ['A0-043 Ordinal Numbers'],
  sections: [
    { type: 'grammar', title: '1. Los días', html: `
<table class="t"><tr><th>Inglés</th><th>Abrev.</th><th>Español</th></tr>
<tr><td>Monday</td><td>Mon.</td><td>lunes</td></tr>
<tr><td>Tuesday</td><td>Tue.</td><td>martes</td></tr>
<tr><td>Wednesday</td><td>Wed.</td><td>miércoles</td></tr>
<tr><td>Thursday</td><td>Thu.</td><td>jueves</td></tr>
<tr><td>Friday</td><td>Fri.</td><td>viernes</td></tr>
<tr><td>Saturday</td><td>Sat.</td><td>sábado</td></tr>
<tr><td>Sunday</td><td>Sun.</td><td>domingo</td></tr></table>
<p><b>Siempre con mayúscula</b>, también en medio de la frase: <i>See you on Monday.</i> En calendarios de EE. UU. la semana suele empezar en <b>Sunday</b>.</p>` },
    { type: 'grammar', title: '2. on + día', html: `
<ul><li><b>on</b> Monday = el lunes (ese lunes concreto). Sin artículo: no "the Monday".</li>
<li><b>on</b> Mondays = los lunes (todos, de forma habitual).</li>
<li><b>on the weekend</b> (EE. UU.) / <b>at the weekend</b> (Reino Unido) = el fin de semana.</li>
<li>Sin preposición: <b>today, tomorrow, yesterday, this Friday, next Monday, last Sunday</b>.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'Monday', es: 'lunes', sounds: 'MÁN-dei', ipa: 'ˈmʌndeɪ', ex: 'See you on Monday.', exEs: 'Nos vemos el lunes.', notes: 'También /ˈmʌndi/ en habla rápida (igual con todos los días).' },
      { en: 'Tuesday', es: 'martes', sounds: 'TÚS-dei', ipa: 'ˈtuzdeɪ', ex: 'My class is on Tuesday.', exEs: 'Mi clase es el martes.', notes: 'Británico: /ˈtjuːzdeɪ/.' },
      { en: 'Wednesday', es: 'miércoles', sounds: 'UÉNS-dei', ipa: 'ˈwɛnzdeɪ', ex: 'Wednesday is busy.', exEs: 'El miércoles es ajetreado.', notes: 'La primera d NO suena: dos sílabas.' },
      { en: 'Thursday', es: 'jueves', sounds: 'ZÉRS-dei', ipa: 'ˈθərzdeɪ', ex: 'on Thursday evening', exEs: 'el jueves por la noche', notes: 'Empieza con /θ/; no confundir con Tuesday.' },
      { en: 'Friday', es: 'viernes', sounds: 'FRÁI-dei', ipa: 'ˈfraɪdeɪ', ex: 'Thank God it\'s Friday!', exEs: '¡Gracias a Dios es viernes!', notes: '' },
      { en: 'Saturday', es: 'sábado', sounds: 'SÆ-der-dei', ipa: 'ˈsætərdeɪ', ex: 'on Saturday morning', exEs: 'el sábado por la mañana', notes: 't suave americana.' },
      { en: 'Sunday', es: 'domingo', sounds: 'SÁN-dei', ipa: 'ˈsʌndeɪ', ex: 'The store is closed on Sundays.', exEs: 'La tienda cierra los domingos.', notes: '' },
      { en: 'today', es: 'hoy', sounds: 'tu-DÉI', ipa: 'təˈdeɪ', ex: 'Today is Friday.', exEs: 'Hoy es viernes.', notes: '' },
      { en: 'tomorrow', es: 'mañana', sounds: 'tu-MÁ-rou', ipa: 'təˈmɑroʊ', ex: 'See you tomorrow!', exEs: '¡Hasta mañana!', notes: '"La mañana" (parte del día) es morning.' },
      { en: 'yesterday', es: 'ayer', sounds: 'IÉS-ter-dei', ipa: 'ˈjɛstərdeɪ', ex: 'Yesterday was Thursday.', exEs: 'Ayer fue jueves.', notes: 'was = pasado de is (A1).' },
      { en: 'weekend', es: 'fin de semana', sounds: 'UÍIK-end', ipa: 'ˈwikɛnd', ex: 'Have a nice weekend!', exEs: '¡Buen fin de semana!', notes: '' }
    ] },
    { type: 'pron', title: '4. Wednesday y Thursday', html: `<p><b>Wednesday</b> tiene letras que no suenan: se dice "WENZ-day", dos sílabas. <b>Thursday</b> empieza con /θ/ y <b>Tuesday</b> con /t/: si los confundes, puedes llegar a tu cita el día equivocado.</p>`,
      items: [{ en: 'Wednesday', ipa: 'ˈwɛnzdeɪ' }, { en: 'Tuesday', ipa: 'ˈtuzdeɪ' }, { en: 'Thursday', ipa: 'ˈθərzdeɪ' }] },
    { type: 'secrets', items: [
      { t: 'weekdays', d: 'weekdays = días laborables (Monday a Friday). Verás carteles como "Open weekdays 9–5" (abierto de lunes a viernes de 9 a 5).' },
      { t: 'mañana ≠ morning', d: 'tomorrow = el día siguiente; morning = la parte del día antes del mediodía. "Mañana por la mañana" = tomorrow morning.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: quedar con una amiga', lines: [
      { who: 'Mia', en: 'Are you free on Thursday?', es: '¿Estás libre el jueves?' },
      { who: 'Jordan', en: "No, I'm not. I'm busy on Thursdays. What about Saturday?", es: 'No. Los jueves estoy ocupada. ¿Qué tal el sábado?' },
      { who: 'Mia', en: 'Saturday is perfect. See you on Saturday!', es: 'El sábado es perfecto. ¡Nos vemos el sábado!' },
      { who: 'Jordan', en: 'Great! Have a nice week!', es: '¡Genial! ¡Que tengas buena semana!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"miércoles" →', options: ['Wednesday', 'Thursday', 'Tuesday'], answer: 0, explain: 'Wednesday.' },
    { type: 'mc', q: '"el viernes" →', options: ['the Friday', 'on Friday', 'in Friday'], answer: 1, explain: 'on Friday.' },
    { type: 'mc', q: '¿Cuál está bien escrito?', options: ['see you on monday', 'See you on Monday', 'See you on MONDAY'], answer: 1, explain: 'Mayúscula inicial.' },
    { type: 'match', pairs: [['today', 'hoy'], ['tomorrow', 'mañana'], ['yesterday', 'ayer'], ['weekend', 'fin de semana']], explain: 'Tiempo.' },
    { type: 'listen', say: 'Thursday', options: ['Tuesday', 'Thursday'], answer: 1, explain: 'Thursday /θ/.' },
    { type: 'fill', q: 'The store is closed ___ Sundays.', answers: ['on'], explain: 'on + día.' },
    { type: 'speak', say: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', es: 'Los días de la semana' }
  ],
  test: [
    { type: 'mc', q: '"jueves" →', options: ['Tuesday', 'Thursday', 'Thirsday'], answer: 1, explain: 'Thursday.' },
    { type: 'mc', q: '"los lunes" (habitual) →', options: ['on Monday', 'on Mondays', 'the Mondays'], answer: 1, explain: 'on Mondays.' },
    { type: 'mc', q: '"mañana por la mañana" →', options: ['tomorrow tomorrow', 'tomorrow morning', 'morning morning'], answer: 1, explain: 'tomorrow morning.' },
    { type: 'mc', q: 'See you ___ next Friday.', options: ['on', '— (nada)', 'in'], answer: 1, explain: 'Con next / this / last, sin preposición.' },
    { type: 'mc', q: '¿Cuántas sílabas suenan en Wednesday?', options: ['2', '3'], answer: 0, explain: 'WENZ-day.' },
    { type: 'listen', say: 'Tuesday', options: ['Tuesday', 'Thursday'], answer: 0, explain: 'Tuesday /t/.' },
    { type: 'listen', say: 'See you tomorrow', options: ['See you tomorrow', 'See you today', 'See you on Monday'], answer: 0, explain: 'tomorrow.' },
    { type: 'listen-type', say: 'Saturday', answers: ['Saturday', 'saturday'], explain: 'Saturday.' },
    { type: 'fill', q: 'Today ___ Friday. (es)', answers: ['is'], explain: 'Today is Friday.' },
    { type: 'translate', dir: 'es-en', q: 'Nos vemos el domingo.', answers: ['See you on Sunday', 'See you on Sunday.', 'See you on Sunday!', 'See you Sunday', 'See you Sunday.'], explain: 'on Sunday.' }
  ],
  summary: {
    rules: ['Días con mayúscula.', 'on + día; on + días (habitual).', 'Sin preposición: today, tomorrow, next/last/this + día.'],
    avoid: ['"the Monday", "in Monday".', 'Confundir Tuesday/Thursday.'],
    remember: 'Wednesday suena "WENZ-day".'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Vocabulario y usos estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
