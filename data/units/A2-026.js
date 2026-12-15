export default {
  id: 'A2-026',
  objective: 'Elegir entre will, be going to y el presente continuo según la situación: decisión espontánea, plan previo, cita acordada, predicción con opinión o con evidencia.',
  learn: ['Tabla de decisión de los tres futuros.', 'Las preguntas clave: ¿decido ahora? ¿ya lo planeé? ¿ya lo acordé con alguien? ¿hay evidencia?', 'Casos donde dos formas son posibles.'],
  realLife: 'Elegir bien el futuro hace que suenes natural: "I\'ll get it!" (suena el timbre), "I\'m going to quit" (lo pensé), "I\'m meeting him at 5" (ya quedamos).',
  prereq: ['A2-025 Present Continuous for Arrangements'],
  sections: [
    { type: 'grammar', title: '1. La tabla de decisión', html: `
<table><tr><th>Situación</th><th>Forma</th><th>Ejemplo</th></tr>
<tr><td>Decido <b>ahora</b> / ofrezco / prometo</td><td><b>will</b></td><td>The phone's ringing. I<b>'ll</b> get it.</td></tr>
<tr><td>Opinión o creencia sobre el futuro</td><td><b>will</b></td><td>I think you<b>'ll</b> love Cusco.</td></tr>
<tr><td>Plan o intención <b>decidido antes</b></td><td><b>going to</b></td><td>I<b>'m going to</b> paint my room this weekend.</td></tr>
<tr><td>Predicción con <b>evidencia</b> presente</td><td><b>going to</b></td><td>Look at the time! We<b>'re going to</b> be late.</td></tr>
<tr><td>Cita <b>acordada</b> con otra persona, con hora/lugar</td><td><b>presente continuo</b></td><td>I<b>'m having</b> lunch with Ana at 1.</td></tr>
<tr><td>Horario oficial</td><td><b>presente simple</b></td><td>The bus <b>leaves</b> at 7:15.</td></tr></table>` },
    { type: 'text', title: '2. Las preguntas clave', html: `
<ol><li>¿Lo decido <b>en este momento</b>? → will</li>
<li>¿Ya lo tenía <b>pensado</b>? → going to</li>
<li>¿Ya lo <b>acordé</b> con alguien (hora, lugar)? → presente continuo (going to también es posible)</li>
<li>¿Es una <b>predicción</b>? Con pista visible → going to; opinión → will</li></ol>
<p class="muted">A menudo going to y el presente continuo son intercambiables para planes; will no lo es para planes ya decididos.</p>` },
    { type: 'secrets', items: [
      { t: 'El error más común', d: 'Usar will para planes ya decididos: "Next summer I will travel to Spain" suena a decisión de ahora o a predicción. Si ya lo tienes planeado: "I\'m going to travel" o "I\'m traveling" (si ya compraste el pasaje).' },
      { t: 'Escucha a los nativos', d: 'En series y podcasts, fíjate qué futuro usan. Verás muchísimo going to (gonna) y presente continuo, y will en ofrecimientos y promesas.' }
    ] },
    { type: 'dialogue', title: '3. Los tres futuros en una conversación', lines: [
      { who: 'Sam', en: 'What are you doing tomorrow?', es: '¿Qué haces mañana?' },
      { who: 'Jordan', en: "I'm meeting my friends at the mall at 4.", es: 'Quedé con mis amigas en el centro comercial a las 4.' },
      { who: 'Sam', en: 'Nice! Are you going to buy anything?', es: '¡Qué bien! ¿Vas a comprar algo?' },
      { who: 'Jordan', en: "Yes, I'm going to buy a gift for my mom. It's her birthday on Sunday.", es: 'Sí, voy a comprar un regalo para mi mamá. Su cumpleaños es el domingo.' },
      { who: 'Sam', en: "Oh! I'll come with you. I need a gift too.", es: '¡Ah! Te acompaño. Yo también necesito un regalo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Someone is at the door." — "I ___ open it."', options: ["'ll", "'m going to", "'m opening"], answer: 0, explain: 'Decisión ahora.' },
    { type: 'mc', q: '"I\'ve decided. I ___ learn Portuguese."', options: ["'ll", "'m going to"], answer: 1, explain: 'Plan previo.' },
    { type: 'mc', q: '"I ___ the dentist at 3 tomorrow." (cita)', options: ["'m seeing", "'ll see"], answer: 0, explain: 'Arrangement.' },
    { type: 'mc', q: '"Look at him! He ___ fall off his bike!"', options: ["'s going to", "'ll"], answer: 0, explain: 'Evidencia.' },
    { type: 'mc', q: '"The concert ___ at 9." (horario)', options: ['starts', "'ll start"], answer: 0, explain: 'Horario.' },
    { type: 'mc', q: '"I think robots ___ do our homework one day."', options: ['will', 'are doing'], answer: 0, explain: 'Opinión.' }
  ],
  test: [
    { type: 'mc', q: '"I\'m cold." — "I ___ close the window."', options: ["'ll", "'m going to", "'m closing"], answer: 0, explain: 'Ofrecimiento.' },
    { type: 'mc', q: 'Ya compraste los pasajes: "We ___ to Mexico in May."', options: ["'re flying", "'ll fly"], answer: 0, explain: 'Arrangement.' },
    { type: 'mc', q: '"My sister ___ have a baby in March." (embarazo)', options: ['is going to', 'will probably'], answer: 0, explain: 'Evidencia.' },
    { type: 'mc', q: 'Pregunta natural sobre planes:', options: ['What are you doing on Saturday?', 'What will you do on Saturday? (más natural)'], answer: 0, explain: 'Presente continuo.' },
    { type: 'mc', q: '"I promise I ___ be late again."', options: ["won't", "'m not going to"], answer: 0, explain: 'Promesa → will.' },
    { type: 'mc', q: '"The train ___ at 6:30 a.m."', options: ['leaves', 'is going to leave'], answer: 0, explain: 'Horario.' },
    { type: 'fill', q: 'I bought paint yesterday. I ___ going to paint the kitchen.', answers: ['am', "'m"], explain: 'Plan previo.' },
    { type: 'fill', q: '"Tea or coffee?" — "I ___ have coffee, please."', answers: ["'ll", 'will'], explain: 'Decisión ahora.' },
    { type: 'fix', q: 'Corrige (plan decidido hace meses): "Next year I will study in Canada. I applied in March."', answers: ["Next year I'm going to study in Canada. I applied in March", 'Next year I am going to study in Canada. I applied in March', "Next year I'm studying in Canada. I applied in March"], explain: 'Plan previo.' },
    { type: 'translate', dir: 'es-en', q: 'Suena el teléfono. — ¡Yo contesto!', answers: ["The phone's ringing. — I'll get it!", "The phone is ringing. I'll answer it!", "The phone is ringing. I'll get it!", "The phone's ringing. I'll answer it!"], explain: "I'll…" }
  ],
  summary: { rules: ['will: decisión ahora, ofrecimiento, promesa, opinión.', 'going to: plan previo, evidencia.', 'Presente continuo: cita acordada.', 'Presente simple: horarios.'], avoid: ['will para planes ya decididos.'], remember: 'Hazte las preguntas clave antes de elegir.' },
  sources: [
    { name: "British Council LearnEnglish — Future forms: 'will', 'be going to' and present continuous", url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous' },
    { name: 'British Council LearnEnglish — Talking about the future', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future' }
  ],
  verification: 'Criterios contrastados con las dos páginas del British Council citadas. Las observaciones sobre intercambiabilidad going to / presente continuo y sobre el uso en series son generales, no contrastadas con una fuente concreta en esta sesión.'
};
