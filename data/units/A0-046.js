export default {
  id: 'A0-046',
  objective: 'Leer, escribir y decir fechas completas en inglés, y no confundir el formato de EE. UU. (mes/día) con el británico (día/mes).',
  learn: ['Formato EE. UU.: March 5, 2026 → 3/5/2026.', 'Formato Reino Unido: 5 March 2026 → 5/3/2026.', 'Cómo se DICEN: "March fifth" / "the fifth of March".', 'Preguntar la fecha: What\'s the date today?', 'on + fecha.'],
  realLife: 'Una fecha mal leída puede hacerte perder un vuelo o una cita médica: 4/5 es 5 de abril en EE. UU. y 4 de mayo en el Reino Unido (y en Perú).',
  prereq: ['A0-045 Months and Seasons'],
  sections: [
    { type: 'grammar', title: '1. Dos formatos', html: `
<table class="t"><tr><th></th><th>EE. UU.</th><th>Reino Unido</th></tr>
<tr><td>Escrito largo</td><td>March 5, 2026</td><td>5 March 2026</td></tr>
<tr><td>Escrito corto</td><td><b>3/5/2026</b> (mes/día/año)</td><td><b>5/3/2026</b> (día/mes/año)</td></tr>
<tr><td>Dicho</td><td>"March fifth, twenty twenty-six"</td><td>"the fifth of March, twenty twenty-six"</td></tr></table>
<p><b>¡Peligro!</b> <b>4/5</b> = April 5 en EE. UU., pero 4 May en el Reino Unido. Si dudas, escribe el mes con letras. El formato internacional ISO (2026-03-05) evita la confusión.</p>` },
    { type: 'grammar', title: '2. Decir la fecha', html: `
<ul><li>Aunque se escriba "March 5", se <b>dice</b> con ordinal: <i>March fifth</i>.</li>
<li>Preposición: <b>on</b> + fecha: <i>on March 5th</i>, <i>on the 5th of March</i>, <i>on my birthday</i>.</li>
<li>Preguntar: <b>What's the date today?</b> — <i>It's March fifth.</i> / <b>What day is it today?</b> — <i>It's Thursday.</i></li>
<li>Cumpleaños: <b>When is your birthday?</b> — <i>It's on July 28th.</i> / <i>It's in July.</i></li></ul>
<p>Resumen de preposiciones: <b>in</b> + mes/año/estación · <b>on</b> + día/fecha · (verás <b>at</b> + hora en A0-047).</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'date', es: 'fecha; cita (romántica)', sounds: 'déit', ipa: 'deɪt', ex: "What's the date today?", exEs: '¿Qué fecha es hoy?', notes: 'También significa "dátil".' },
      { en: 'when', es: 'cuándo', sounds: 'uén', ipa: 'wɛn', ex: 'When is your birthday?', exEs: '¿Cuándo es tu cumpleaños?', notes: '' },
      { en: 'calendar', es: 'calendario', sounds: 'KÆ-len-der', ipa: 'ˈkæləndər', ex: 'Check the calendar.', exEs: 'Mira el calendario.', notes: '' },
      { en: 'appointment', es: 'cita (médica, de trabajo)', sounds: 'a-PÓINT-ment', ipa: 'əˈpɔɪntmənt', ex: 'My appointment is on May 4th.', exEs: 'Mi cita es el 4 de mayo.', notes: 'Cita romántica = date.' },
      { en: 'holiday', es: 'feriado; (UK) vacaciones', sounds: 'JÁ-li-dei', ipa: 'ˈhɑləˌdeɪ', ex: 'July 4th is a holiday in the US.', exEs: 'El 4 de julio es feriado en EE. UU.', notes: 'EE. UU.: vacaciones = vacation.' },
      { en: 'Independence Day', es: 'Día de la Independencia', sounds: 'in-di-PÉN-dens dei', ipa: 'ˌɪndɪˈpɛndəns ˌdeɪ', ex: 'Independence Day in Peru is July 28th.', exEs: 'El Día de la Independencia en Perú es el 28 de julio.', notes: '' },
      { en: 'Christmas', es: 'Navidad', sounds: 'KRÍS-mas', ipa: 'ˈkrɪsməs', ex: 'Christmas is on December 25th.', exEs: 'La Navidad es el 25 de diciembre.', notes: 'La t no suena.' },
      { en: "New Year's Day", es: 'Año Nuevo (1 de enero)', sounds: 'nu íirs dei', ipa: 'ˌnu ˌjɪrz ˈdeɪ', ex: "New Year's Day is January 1st.", exEs: 'Año Nuevo es el 1 de enero.', notes: "Nochevieja = New Year's Eve." }
    ] },
    { type: 'pron', title: '4. Fechas en voz alta', html: `<p>Repite las fechas tal como se dicen. Fíjate en el ordinal y en el año en dos partes.</p>`,
      items: [{ en: 'March fifth', ipa: 'ˈmɑrtʃ ˈfɪfθ' }, { en: 'the twenty-eighth of July', ipa: 'ðə ˌtwɛntiˈeɪtθ əv dʒʊˈlaɪ' }, { en: 'December twenty-fifth', ipa: 'dɪˈsɛmbər ˌtwɛntiˈfɪfθ' }] },
    { type: 'secrets', items: [
      { t: '9/11', d: 'Los atentados del 11 de septiembre de 2001 se conocen en EE. UU. como "nine eleven" precisamente por el formato mes/día.' },
      { t: 'Ordinal aunque no lo veas', d: 'En EE. UU. es habitual escribir "May 4" sin "th", pero en voz alta casi siempre se dice "May fourth".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reservando una cita', lines: [
      { who: 'Receptionist', en: 'Your appointment is on 6/7.', es: 'Su cita es el 6/7.' },
      { who: 'Jordan', en: 'Sorry, is that June seventh or July sixth?', es: 'Perdón, ¿es el 7 de junio o el 6 de julio?' },
      { who: 'Receptionist', en: 'June seventh. It\'s a Monday.', es: 'El 7 de junio. Es lunes.' },
      { who: 'Jordan', en: 'Perfect. Monday, June seventh. Thank you!', es: 'Perfecto. Lunes 7 de junio. ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'En EE. UU., 4/5/2026 es…', options: ['4 de mayo', '5 de abril'], answer: 1, explain: 'Mes/día.' },
    { type: 'mc', q: 'En el Reino Unido, 4/5/2026 es…', options: ['4 de mayo', '5 de abril'], answer: 0, explain: 'Día/mes.' },
    { type: 'mc', q: '"el 10 de mayo" →', options: ['in May 10th', 'on May 10th', 'at May 10th'], answer: 1, explain: 'on + fecha.' },
    { type: 'match', pairs: [['Christmas', 'Navidad'], ['appointment', 'cita médica'], ['holiday', 'feriado'], ['calendar', 'calendario']], explain: 'Vocabulario.' },
    { type: 'listen', say: 'July fourth', options: ['July 4', 'June 4', 'July 14'], answer: 0, explain: 'July fourth.' },
    { type: 'fill', q: "What's the ___ today? (fecha)", answers: ['date'], explain: "What's the date today?" },
    { type: 'speak', say: 'My birthday is on the twenty-eighth of July.', es: 'Mi cumpleaños es el 28 de julio.' }
  ],
  test: [
    { type: 'mc', q: '"March 5, 2026" es formato de…', options: ['EE. UU.', 'Reino Unido'], answer: 0, explain: 'Mes primero.' },
    { type: 'mc', q: '"the 5th of March" se dice…', options: ['the five of March', 'the fifth of March', 'the March five'], answer: 1, explain: 'Ordinal.' },
    { type: 'mc', q: 'My birthday is ___ June.', options: ['in', 'on', 'at'], answer: 0, explain: 'Solo mes → in.' },
    { type: 'mc', q: 'My birthday is ___ June 3rd.', options: ['in', 'on', 'at'], answer: 1, explain: 'Fecha → on.' },
    { type: 'mc', q: '"Cita médica" →', options: ['date', 'appointment', 'meeting date'], answer: 1, explain: 'appointment.' },
    { type: 'listen', say: 'December twenty-fifth', options: ['Dec 25', 'Dec 21', 'Nov 25'], answer: 0, explain: 'December 25th.' },
    { type: 'listen', say: 'the first of January', options: ['January 1', 'January 3', 'June 1'], answer: 0, explain: 'January 1st.' },
    { type: 'fill', q: 'When ___ your birthday?', answers: ['is'], explain: 'When is…?' },
    { type: 'translate', dir: 'es-en', q: '¿Qué fecha es hoy?', answers: ["What's the date today?", 'What is the date today?', "What's today's date?", "What is today's date?", "What's the date today", 'What is the date today'], explain: "What's the date today?" },
    { type: 'translate', dir: 'en-es', q: 'Christmas is on December 25th.', answers: ['La Navidad es el 25 de diciembre', 'La Navidad es el 25 de diciembre.', 'Navidad es el 25 de diciembre', 'Navidad es el 25 de diciembre.'], explain: 'Christmas = Navidad.' }
  ],
  summary: {
    rules: ['EE. UU.: mes/día/año. Reino Unido: día/mes/año.', 'Se dice con ordinal: March fifth / the fifth of March.', 'on + fecha; in + mes.'],
    avoid: ['Leer 4/5 sin saber de qué país es.', '"in March 5th".'],
    remember: 'Si hay duda, escribe el mes con letras.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Convenciones de fecha EE. UU./Reino Unido estándar. Fechas de festividades (4 de julio en EE. UU., 28 de julio en Perú, 25 de diciembre) son datos generales. Transcripciones pendientes de contraste palabra por palabra.'
};
