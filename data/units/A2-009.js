export default {
  id: 'A2-009',
  objective: 'Situar acciones en el pasado con expresiones de tiempo: yesterday, last + periodo, periodo + ago, in + año/mes, on + día, y su posición en la oración.',
  learn: ['yesterday, yesterday morning, the day before yesterday.', 'last night / week / month / year / Monday (sin the).', 'two days ago, a year ago (ago va después).', 'in 2019, in May, on Friday, at 6 o\'clock.'],
  realLife: 'Para contar cuándo pasó algo en una entrevista, una cita médica o una conversación: "I moved to Lima three years ago."',
  prereq: ['A2-008 Did: Questions'],
  sections: [
    { type: 'grammar', title: '1. Las expresiones', html: `
<table><tr><th>Expresión</th><th>Ejemplo</th><th>Español</th></tr>
<tr><td><b>yesterday</b> (+ morning/afternoon/evening)</td><td>I called her yesterday afternoon.</td><td>ayer (por la tarde)</td></tr>
<tr><td><b>last</b> + night/week/month/year/Monday</td><td>We met last year.</td><td>el año pasado</td></tr>
<tr><td>periodo + <b>ago</b></td><td>She left ten minutes ago.</td><td>hace diez minutos</td></tr>
<tr><td><b>in</b> + año, mes, estación</td><td>I was born in 1998.</td><td>en 1998</td></tr>
<tr><td><b>on</b> + día, fecha</td><td>They arrived on Tuesday.</td><td>el martes</td></tr>
<tr><td><b>at</b> + hora</td><td>The class ended at 9.</td><td>a las 9</td></tr></table>
<p><b>Ojo:</b> "anoche" = <b>last night</b>, pero "ayer por la noche" en el sentido de la tarde-noche puede ser <b>yesterday evening</b>. No se dice "yesterday night" en el uso más común.</p>` },
    { type: 'grammar', title: '2. Errores frecuentes', html: `
<ul><li>✗ <i>the last week</i> → ✓ <b>last week</b> (sin the, cuando significa "la semana pasada").</li>
<li>✗ <i>ago two years</i> → ✓ <b>two years ago</b> (ago va <b>después</b>).</li>
<li>✗ <i>in Monday</i> → ✓ <b>on Monday</b>.</li>
<li>Posición: normalmente al <b>final</b> (I saw her last week) o al <b>principio</b> (Last week, I saw her).</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'ago', es: 'hace (tiempo)', sounds: 'a-GÓU', ipa: 'əˈɡoʊ', ex: 'I arrived two hours ago.', exEs: 'Llegué hace dos horas.', notes: 'Siempre después del periodo.' },
      { en: 'last week', es: 'la semana pasada', sounds: 'læst UIIK', ipa: 'ˌlæst ˈwik', ex: 'I saw him last week.', exEs: 'Lo vi la semana pasada.', notes: 'Sin the.' },
      { en: 'the day before yesterday', es: 'anteayer', sounds: 'de DEI bi-for YÉS-ter-dei', ipa: 'ðə ˈdeɪ bɪˌfɔr ˈjɛstərˌdeɪ', ex: 'She called the day before yesterday.', exEs: 'Llamó anteayer.', notes: '' },
      { en: 'last night', es: 'anoche', sounds: 'læst NAIT', ipa: 'ˌlæst ˈnaɪt', ex: "I didn't sleep last night.", exEs: 'No dormí anoche.', notes: '' },
      { en: 'a long time ago', es: 'hace mucho tiempo', sounds: 'a long TAIM a-gou', ipa: 'ə ˈlɔŋ ˌtaɪm əˈɡoʊ', ex: 'That was a long time ago.', exEs: 'Eso fue hace mucho tiempo.', notes: '' },
      { en: 'when I was a child', es: 'cuando era niño/a', sounds: 'uen ai uas a CHAILD', ipa: 'wɛn aɪ wəz ə ˈtʃaɪld', ex: 'I lived in Piura when I was a child.', exEs: 'Viví en Piura cuando era niña.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"Hace" tiene dos traducciones', d: 'Hace frío = It\'s cold. Hace dos años = two years ago. No los mezcles: "makes two years" no existe.' },
      { t: 'last vs the last', d: 'last week = la semana pasada (fecha). the last week = la última semana / los últimos siete días; es otro significado.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Hace tres días →', options: ['ago three days', 'three days ago', 'three days before'], answer: 1, explain: 'ago después.' },
    { type: 'mc', q: 'La semana pasada →', options: ['the last week', 'last week', 'in last week'], answer: 1, explain: 'Sin the.' },
    { type: 'fill', q: 'I was born ___ 1999.', answers: ['in'], explain: 'in + año.' },
    { type: 'fill', q: 'We met ___ Friday.', answers: ['on'], explain: 'on + día.' },
    { type: 'fill', q: 'The meeting started ___ 10 a.m.', answers: ['at'], explain: 'at + hora.' },
    { type: 'translate', dir: 'es-en', q: 'Anoche vi una película.', answers: ['I saw a movie last night', 'I watched a movie last night', 'Last night I saw a movie', 'Last night I watched a movie'], explain: 'last night.' }
  ],
  test: [
    { type: 'mc', q: 'Anteayer →', options: ['the day before yesterday', 'before yesterday day', 'last yesterday'], answer: 0, explain: '' },
    { type: 'mc', q: 'Anoche →', options: ['last night', 'yesterday night', 'the last night'], answer: 0, explain: 'last night.' },
    { type: 'mc', q: '"I moved here five years ___."', options: ['ago', 'last', 'before'], answer: 0, explain: 'ago.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I saw her in Monday.', 'I saw her on Monday.', 'I saw her at Monday.'], answer: 1, explain: 'on + día.' },
    { type: 'fill', q: 'She called me ten minutes ___.', answers: ['ago'], explain: 'ago.' },
    { type: 'fill', q: 'We went to Cusco ___ year.', answers: ['last'], explain: 'last year.' },
    { type: 'fill', q: 'My grandparents got married ___ 1970.', answers: ['in'], explain: 'in + año.' },
    { type: 'fix', q: 'Corrige: "I visited Chile ago two years."', answers: ['I visited Chile two years ago'], explain: 'ago después.' },
    { type: 'fix', q: 'Corrige: "She started the last month."', answers: ['She started last month'], explain: 'Sin the.' },
    { type: 'translate', dir: 'es-en', q: 'Llegué hace una hora.', answers: ['I arrived an hour ago', 'I arrived one hour ago', 'I got here an hour ago'], explain: 'an hour ago.' }
  ],
  summary: { rules: ['last + periodo, sin the.', 'periodo + ago.', 'in + año/mes; on + día; at + hora.'], avoid: ['ago two years', 'the last week (= la semana pasada)', 'in Monday'], remember: '"Hace + tiempo" = … ago.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Uso estándar de expresiones de tiempo pasado; no se consultó una gramática concreta en esta sesión. La observación sobre "yesterday night" refleja el uso más común, no una regla absoluta. IPA según la clave de Oxford; pendiente de contraste.'
};
