export default {
  id: 'A2-035',
  objective: 'Elegir entre Present Perfect y Past Simple: tiempo no especificado o no terminado (Present Perfect) frente a tiempo terminado y concreto (Past Simple).',
  learn: ['Past Simple: con yesterday, last…, ago, in 2019, when I was a child.', 'Present Perfect: sin tiempo concreto, o con today / this week / ever / never / just / yet.', 'Patrón de conversación: abrir con Present Perfect, detallar con Past Simple.', 'When…? siempre con Past Simple.'],
  realLife: 'Es el contraste más importante de A2: "I\'ve been to Cusco" (experiencia) vs. "I went to Cusco last year" (cuándo).',
  prereq: ['A2-034 Just, Already, Yet'],
  sections: [
    { type: 'grammar', title: '1. La regla clave', html: `
<table><tr><th>Past Simple</th><th>Present Perfect</th></tr>
<tr><td>Tiempo <b>terminado y concreto</b></td><td>Tiempo <b>no dicho</b> o <b>no terminado</b></td></tr>
<tr><td>I <b>saw</b> Ana <b>yesterday</b>.</td><td>I<b>'ve seen</b> Ana <b>this week</b>.</td></tr>
<tr><td>She <b>went</b> to Spain <b>in 2019</b>.</td><td>She<b>'s been</b> to Spain. (¿cuándo? no importa)</td></tr>
<tr><td>I <b>lost</b> my keys <b>last night</b>.</td><td>I<b>'ve lost</b> my keys. (resultado: ahora no las tengo)</td></tr></table>
<p><b>Nunca</b> Present Perfect con <i>yesterday, last week, ago, in 2017, when I was young</i>: ✗ <i>I've seen him yesterday</i>.</p>` },
    { type: 'grammar', title: '2. Preguntas con When', html: `
<p><b>When…?</b> pide un momento concreto → Past Simple: <i>When <b>did</b> you <b>arrive</b>?</i> (✗ When have you arrived?)</p>
<p>Patrón natural: <i>Have you ever been to Cusco? — Yes, I have. — When <b>did</b> you <b>go</b>? — I <b>went</b> in March.</i></p>` },
    { type: 'vocab', title: '3. Marcadores de tiempo', items: [
      { en: 'today', es: 'hoy (no terminado)', sounds: 'tu-DÉI', ipa: 'təˈdeɪ', ex: "I've had three coffees today.", exEs: 'Hoy he tomado tres cafés.', notes: 'Present Perfect si el día no ha terminado.' },
      { en: 'this week', es: 'esta semana', sounds: 'dis UIIK', ipa: 'ðɪs ˈwik', ex: "I've worked a lot this week.", exEs: 'He trabajado mucho esta semana.', notes: '' },
      { en: 'so far', es: 'hasta ahora', sounds: 'sou FAR', ipa: 'ˌsoʊ ˈfɑr', ex: "So far, I've read two chapters.", exEs: 'Hasta ahora, he leído dos capítulos.', notes: '' },
      { en: 'recently', es: 'recientemente', sounds: 'RÍI-sent-li', ipa: 'ˈrisəntli', ex: "Have you seen any good movies recently?", exEs: '¿Has visto alguna buena película recientemente?', notes: '' },
      { en: 'ago', es: 'hace (pasado terminado)', sounds: 'a-GÓU', ipa: 'əˈɡoʊ', ex: 'I saw it two days ago.', exEs: 'Lo vi hace dos días.', notes: 'Siempre Past Simple.' }
    ] },
    { type: 'secrets', items: [
      { t: 'La prueba del "¿cuándo?"', d: 'Si la oración dice o pregunta CUÁNDO exactamente, usa Past Simple. Si no importa cuándo, Present Perfect.' },
      { t: 'El español peruano y el inglés', d: 'En Perú decimos a menudo "Hoy almorcé tarde" donde el inglés diría "I\'ve had lunch late today" (día no terminado). No traduzcas tu tiempo verbal: mira el marcador de tiempo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ him yesterday.', options: ['saw', "'ve seen"], answer: 0, explain: 'yesterday → Past Simple.' },
    { type: 'mc', q: 'I ___ him this week.', options: ['see', "'ve seen"], answer: 1, explain: 'Semana no terminada.' },
    { type: 'mc', q: 'When ___ you arrive?', options: ['did', 'have'], answer: 0, explain: 'When → Past Simple.' },
    { type: 'mc', q: 'She ___ to Paris three times.', options: ['has been', 'went'], answer: 0, explain: 'Experiencia sin fecha.' },
    { type: 'fill', q: 'We ___ (move) here two years ago.', answers: ['moved'], explain: 'ago → Past Simple.' },
    { type: 'fill', q: "I ___ (not / see) that movie. Is it good?", answers: ["haven't seen", 'have not seen'], explain: 'Experiencia.' }
  ],
  test: [
    { type: 'mc', q: 'They ___ married in 2015.', options: ['got', 'have got'], answer: 0, explain: 'in 2015.' },
    { type: 'mc', q: '___ you ever eaten cuy?', options: ['Did', 'Have'], answer: 1, explain: 'ever.' },
    { type: 'mc', q: 'I ___ my phone. Can you call it?', options: ["'ve lost", 'lost last week'], answer: 0, explain: 'Resultado ahora.' },
    { type: 'mc', q: '¿Cuál es incorrecta?', options: ["I've seen her yesterday.", 'I saw her yesterday.'], answer: 0, explain: 'yesterday no va con Present Perfect.' },
    { type: 'mc', q: '"Have you been to Cusco?" — "Yes. I ___ there last year."', options: ['went', "'ve gone"], answer: 0, explain: 'last year.' },
    { type: 'fill', q: 'When ___ she start her new job?', answers: ['did'], explain: 'When + did.' },
    { type: 'fill', q: "I ___ (have) three coffees today.", answers: ["'ve had", 'have had'], explain: 'today (no terminado).' },
    { type: 'fix', q: 'Corrige: "I have visited Cusco in 2021."', answers: ['I visited Cusco in 2021'], explain: 'in 2021 → Past Simple.' },
    { type: 'fix', q: 'Corrige: "When have you finished?"', answers: ['When did you finish?', 'When did you finish'], explain: 'When + Past Simple.' },
    { type: 'translate', dir: 'es-en', q: 'Lo vi hace dos días.', answers: ['I saw it two days ago', 'I saw him two days ago', 'I saw her two days ago'], explain: 'ago.' }
  ],
  summary: { rules: ['Tiempo terminado y concreto → Past Simple.', 'Sin tiempo / tiempo no terminado → Present Perfect.', 'When…? → Past Simple.'], avoid: ['Present Perfect + yesterday / ago / last / in 2019.'], remember: 'Abre con Present Perfect; detalla con Past Simple.' },
  sources: [{ name: 'British Council LearnEnglish — Present perfect', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect' }],
  verification: 'Regla de tiempos terminados (yesterday, last week, in 2017, when I was young) vs. no terminados (today, this week) contrastada con British Council. La comparación con el español peruano es una observación didáctica general.'
};
