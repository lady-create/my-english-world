export default {
  id: 'A2-048',
  objective: "Dar consejos con distintas estructuras (You should…, Why don't you…?, If I were you, I'd…, Try + -ing) y responder a un consejo aceptándolo o explicando por qué no funciona.",
  learn: ['Cinco formas de aconsejar.', "If I were you, I'd… (bloque fijo).", "Responder: That's a good idea! / I've tried that, but…", 'Leer un consultorio sentimental o de vida.'],
  realLife: 'Ayudar a amigos y compañeros con problemas cotidianos: estudios, trabajo, dinero, salud, relaciones.',
  prereq: ['A2-047 Rules at Work and School'],
  sections: [
    { type: 'grammar', title: '1. Cinco formas de aconsejar', html: `
<table><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>You should / shouldn't + verbo</td><td>You <b>should</b> talk to your boss.</td></tr>
<tr><td>Why don't you + verbo?</td><td><b>Why don't you</b> join a gym?</td></tr>
<tr><td>If I were you, I'd + verbo</td><td><b>If I were you, I'd</b> save some money.</td></tr>
<tr><td>Try + -ing</td><td><b>Try</b> drink<b>ing</b> more water.</td></tr>
<tr><td>Maybe you could + verbo</td><td><b>Maybe you could</b> ask a friend.</td></tr></table>
<p><i>If I were you</i> es una expresión fija: usa <b>were</b> (no "was") en el estilo cuidado. La estructura completa (condicionales) se estudia en B1.</p>` },
    { type: 'grammar', title: '2. Responder a un consejo', html: `
<ul><li><b>Aceptar:</b> That's a good idea! / Thanks, I'll try that. / You're right.</li>
<li><b>Explicar que no funciona:</b> I've tried that, but it didn't work. / That's a good idea, but I can't because…</li></ul>` },
    { type: 'text', title: '3. Consultorio: "Ask Emma"', html: `
<p class="muted">Textos ficticios creados para esta lección.</p>
<div class="card inner"><p><b>Dear Emma,</b> I moved to a new city three months ago and I don't have any friends here. I work from home, so I don't meet many people. I feel lonely. What should I do? — <i>Lonely in Lima</i></p>
<p><b>Dear Lonely,</b> Moving is hard! First, why don't you take a class? You could try a dance or cooking class — it's a great way to meet people. If I were you, I'd also work in a café one or two days a week. And you should say yes when people invite you, even when you're tired. Good luck! — <i>Emma</i></p></div>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'lonely', es: 'solo/a (que se siente solo)', sounds: 'LÓUN-li', ipa: 'ˈloʊnli', ex: 'I feel lonely.', exEs: 'Me siento sola.', notes: 'alone = solo (sin compañía), sin sentimiento negativo.' },
      { en: "If I were you, I'd…", es: 'Yo que tú… / Si fuera tú…', sounds: 'if ai uer YU aid', ipa: 'ɪf aɪ ˌwər ˈju aɪd', ex: "If I were you, I'd call her.", exEs: 'Yo que tú, la llamaría.', notes: 'Bloque fijo.' },
      { en: "Why don't you…?", es: '¿Por qué no…?', sounds: 'uai DOUNT yu', ipa: 'ˌwaɪ ˈdoʊnt ju', ex: "Why don't you take a break?", exEs: '¿Por qué no te tomas un descanso?', notes: 'Sugerencia, no pregunta real.' },
      { en: 'join', es: 'unirse a, inscribirse en', sounds: 'yoin', ipa: 'dʒɔɪn', ex: 'Why don\'t you join a club?', exEs: '¿Por qué no te unes a un club?', notes: '' },
      { en: 'invite', es: 'invitar', sounds: 'in-VÁIT', ipa: 'ɪnˈvaɪt', ex: 'They invited me to a party.', exEs: 'Me invitaron a una fiesta.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'lonely ≠ alone', d: '"I live alone" (vivo solo, dato). "I feel lonely" (me siento solo, emoción). Se puede estar alone y feliz.' },
      { t: '"Yo que tú" = If I were you', d: 'Es la traducción perfecta de "yo que tú" o "yo en tu lugar". Apréndela como bloque.' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Consultorio: ¿Cuál es el problema de "Lonely"?', options: ['No tiene amigos en la nueva ciudad.', 'No tiene trabajo.'], answer: 0, explain: "I don't have any friends here." },
    { type: 'mc', local: true, q: 'Consultorio: ¿Qué clases sugiere Emma?', options: ['de baile o cocina', 'de inglés'], answer: 0, explain: 'dance or cooking class.' },
    { type: 'mc', q: 'Try ___ more vegetables.', options: ['eat', 'eating', 'to eating'], answer: 1, explain: 'Try + -ing (consejo).' },
    { type: 'fill', q: "If I ___ you, I'd talk to her.", answers: ['were'], explain: 'If I were you.' },
    { type: 'fill', q: "Why ___ you join a gym?", answers: ["don't"], explain: "Why don't you…?" },
    { type: 'speak', say: "If I were you, I'd take a class. Why don't you try cooking?", es: 'Yo que tú, tomaría una clase. ¿Por qué no pruebas cocina?' },
    { type: 'write', q: 'Un amigo te escribe: "I\'m always stressed at work." Responde con 4 consejos usando 4 estructuras distintas.', model: "You should take short breaks every hour. Why don't you go for a walk after lunch? If I were you, I'd talk to my boss about the workload. Try doing some exercise in the morning.", checklist: ['¿should?', "¿Why don't you…?", "¿If I were you, I'd…?", '¿Try + -ing?'] }
  ],
  test: [
    { type: 'mc', local: true, q: 'Consultorio: ¿Por qué "Lonely" no conoce gente?', options: ['Trabaja desde casa.', 'Trabaja de noche.'], answer: 0, explain: 'I work from home.' },
    { type: 'mc', local: true, q: 'Consultorio: ¿Dónde sugiere trabajar algunos días?', options: ['en un café', 'en una biblioteca'], answer: 0, explain: 'in a café.' },
    { type: 'mc', q: '"Yo que tú, ahorraría dinero" →', options: ["If I were you, I'd save money.", 'If I am you, I save money.'], answer: 0, explain: 'Bloque fijo.' },
    { type: 'mc', q: 'Aceptar un consejo:', options: ["That's a good idea!", "I've tried that, but it didn't work."], answer: 0, explain: 'Aceptar.' },
    { type: 'mc', q: '"I feel lonely" significa…', options: ['Me siento solo.', 'Estoy solo en casa.'], answer: 0, explain: 'Emoción.' },
    { type: 'fill', q: 'Maybe you ___ ask your teacher for help. (podrías)', answers: ['could', 'should'], explain: 'Maybe you could.' },
    { type: 'fill', q: 'Why don\'t you ___ a club? (unirte)', answers: ['join'], explain: 'join.' },
    { type: 'fix', q: 'Corrige: "If I were you, I would to call him."', answers: ['If I were you, I would call him', "If I were you, I'd call him", "If I were you I'd call him"], explain: 'would + base.' },
    { type: 'fix', q: 'Corrige: "Why you don\'t rest?"', answers: ["Why don't you rest?", "Why don't you rest"], explain: "Why don't you…?" },
    { type: 'translate', dir: 'es-en', q: '¿Por qué no te tomas un descanso?', answers: ["Why don't you take a break?", "Why don't you have a rest?", "Why don't you take a rest?"], explain: "Why don't you…?" }
  ],
  summary: { rules: ["should / Why don't you / If I were you, I'd / Try + -ing / Maybe you could."], avoid: ['would to', 'Why you don\'t…?'], remember: 'Yo que tú = If I were you.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras de consejo estándar; no se contrastaron con una gramática concreta en esta sesión. Textos del consultorio ficticios. "If I were you" se presenta como bloque; la forma "If I was you" existe en el habla informal, pero no se trata aquí.'
};
