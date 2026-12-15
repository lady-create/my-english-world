export default {
  id: 'A2-011',
  objective: 'Formar y usar el Past Continuous (was/were + -ing) para describir acciones en progreso en un momento del pasado y crear el fondo de una historia.',
  learn: ['Forma: was/were + verbo-ing.', 'Uso 1: acción en progreso en un momento concreto (at 8 p.m. yesterday).', 'Uso 2: describir la escena de fondo de una historia.', 'Negativa y preguntas.'],
  realLife: '"What were you doing at 8 last night?" — "I was cooking." Es la forma natural de describir qué pasaba en un momento y de ambientar un relato.',
  prereq: ['A2-010 Past Simple review'],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<p><b>was / were + verbo-ing</b></p>
<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I <b>was working</b>.</td><td>I <b>wasn't working</b>.</td><td><b>Was</b> she <b>working</b>?</td></tr>
<tr><td>They <b>were sleeping</b>.</td><td>They <b>weren't sleeping</b>.</td><td>What <b>were</b> you <b>doing</b>?</td></tr></table>
<p>Respuestas cortas: Yes, I was. / No, they weren't. La ortografía de -ing es la del presente continuo (A1): make → making, stop → stopping.</p>` },
    { type: 'grammar', title: '2. ¿Para qué sirve?', html: `
<ul><li><b>Acción en progreso en un momento pasado:</b> At 9 p.m. yesterday, I <b>was watching</b> TV. (La acción empezó antes de las 9 y siguió después.)</li>
<li><b>Actividad que duró un tiempo:</b> It <b>was raining</b> all morning.</li>
<li><b>La escena de una historia:</b> The sun <b>was shining</b> and the birds <b>were singing</b>…</li></ul>
<p>En español suele corresponder a "estaba + -ando/-iendo" o al imperfecto: <i>estaba lloviendo / llovía</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'What were you doing?', es: '¿Qué estabas haciendo?', sounds: 'uat uer yu DU-ing', ipa: 'ˌwʌt wər jə ˈduɪŋ', ex: 'What were you doing at 8 p.m.?', exEs: '¿Qué estabas haciendo a las 8?', notes: '' },
      { en: 'rain → was raining', es: 'llover → estaba lloviendo', sounds: 'uas RÉI-ning', ipa: 'wəz ˈreɪnɪŋ', ex: 'It was raining when I left.', exEs: 'Estaba lloviendo cuando salí.', notes: '' },
      { en: 'shine', es: 'brillar', sounds: 'shain', ipa: 'ʃaɪn', ex: 'The sun was shining.', exEs: 'Brillaba el sol.', notes: '' },
      { en: 'wait for', es: 'esperar (a alguien/algo)', sounds: 'UÉIT for', ipa: 'ˈweɪt fər', ex: 'I was waiting for the bus.', exEs: 'Estaba esperando el bus.', notes: 'wait + for.' },
      { en: 'all day', es: 'todo el día', sounds: 'ol DEI', ipa: 'ˌɔl ˈdeɪ', ex: 'We were working all day.', exEs: 'Estuvimos trabajando todo el día.', notes: 'Sin "the".' }
    ] },
    { type: 'pron', title: '4. Formas débiles', html: '<p>was y were suelen sonar débiles en medio de la frase: /wəz/, /wər/.</p>', items: [{ en: 'I was sleeping.', ipa: 'aɪ wəz ˈslipɪŋ' }, { en: 'They were talking.', ipa: 'ðeɪ wər ˈtɔkɪŋ' }, { en: 'What were you doing?', ipa: 'ˌwʌt wər jə ˈduɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'Verbos de estado', d: 'Verbos como know, like, want o need casi nunca van en forma continua: "I knew the answer", no "I was knowing". Lo verás con más detalle en niveles posteriores.' },
      { t: 'Una foto del pasado', d: 'El Past Continuous es como una foto: muestra lo que estaba pasando en ese instante, sin decir cuándo empezó ni terminó.' }
    ] },
    { type: 'dialogue', title: '5. ¿Dónde estabas?', lines: [
      { who: 'Mia', en: 'I called you at eight. What were you doing?', es: 'Te llamé a las ocho. ¿Qué estabas haciendo?' },
      { who: 'Jordan', en: 'Sorry! I was cooking dinner and my phone was in my bag.', es: '¡Perdón! Estaba cocinando la cena y mi teléfono estaba en mi bolso.' },
      { who: 'Mia', en: "No problem. Were you cooking for your family?", es: 'No hay problema. ¿Cocinabas para tu familia?' },
      { who: 'Jordan', en: 'Yes, I was. We were celebrating my dad\'s birthday.', es: 'Sí. Estábamos celebrando el cumpleaños de mi papá.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'At 10 p.m. I ___ (sleep).', answers: ['was sleeping'], explain: 'was + -ing.' },
    { type: 'fill', q: 'They ___ (play) soccer in the park.', answers: ['were playing'], explain: 'were + -ing.' },
    { type: 'fill', q: 'It ___ (not / rain) this morning.', answers: ["wasn't raining", 'was not raining'], explain: "wasn't + -ing." },
    { type: 'mc', q: '___ you studying at 7?', options: ['Did', 'Were', 'Was'], answer: 1, explain: 'you → were.' },
    { type: 'order', words: ['were', 'What', 'doing', 'you'], answer: 'What were you doing', explain: 'Wh- + were + S + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Estaba esperando el bus.', answers: ['I was waiting for the bus'], explain: 'wait for.' }
  ],
  test: [
    { type: 'mc', q: 'She ___ a book at 9 last night.', options: ['was reading', 'were reading', 'was read'], answer: 0, explain: 'she → was + -ing.' },
    { type: 'mc', q: 'We ___ TV.', options: ['was watching', 'were watching', 'watching'], answer: 1, explain: 'we → were.' },
    { type: 'mc', q: '"Were they working?" — negativa corta:', options: ["No, they weren't.", "No, they didn't.", "No, they wasn't."], answer: 0, explain: "weren't." },
    { type: 'mc', q: '¿Qué oración describe la escena de una historia?', options: ['The sun was shining.', 'The sun shines.'], answer: 0, explain: 'Past Continuous.' },
    { type: 'fill', q: 'What ___ you doing yesterday at noon?', answers: ['were'], explain: 'were.' },
    { type: 'fill', q: 'He ___ (run) in the park.', answers: ['was running'], explain: 'run → running.' },
    { type: 'fill', q: 'I ___ (not / listen).', answers: ["wasn't listening", 'was not listening'], explain: "wasn't listening." },
    { type: 'fix', q: 'Corrige: "They was talking."', answers: ['They were talking'], explain: 'they → were.' },
    { type: 'fix', q: 'Corrige: "I was knowing the answer."', answers: ['I knew the answer'], explain: 'know es verbo de estado.' },
    { type: 'translate', dir: 'es-en', q: 'Estaba lloviendo.', answers: ['It was raining'], explain: 'It was raining.' }
  ],
  summary: { rules: ['was/were + -ing.', 'Acción en progreso en un momento pasado.', 'Fondo de una historia.'], avoid: ['They was…', 'Verbos de estado en forma continua.'], remember: 'Es una foto de lo que estaba pasando.' },
  sources: [{ name: 'British Council LearnEnglish — Past continuous and past simple', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/past-continuous-past-simple' }, { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Forma y usos contrastados con British Council ("was or were and the -ing form"; acción "already in progress at a certain time in the past"). La nota sobre verbos de estado no figura en esa página y no se contrastó en esta sesión. IPA según la clave de Oxford.'
};
