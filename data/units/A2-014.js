export default {
  id: 'A2-014',
  objective: 'Contar una anécdota completa en pasado con estructura (inicio, escena, problema, desenlace, reacción), combinando Past Simple, Past Continuous y secuenciadores, y reaccionar al relato de otra persona.',
  learn: ['Estructura de una anécdota.', 'Abrir: "You won\'t believe what happened…"', 'Escena con Past Continuous, hechos con Past Simple.', 'Reacciones del oyente: Really? / Oh no! / What did you do?'],
  realLife: 'Las anécdotas son la base de la conversación social: en una reunión, con compañeros o en una cita.',
  prereq: ['A2-013 First, Then, After That'],
  sections: [
    { type: 'text', title: '1. La estructura de una anécdota', html: `
<ol><li><b>Gancho:</b> You won't believe what happened to me yesterday! / Something funny happened last week.</li>
<li><b>Escena</b> (Past Continuous): I was waiting for the bus. It was raining.</li>
<li><b>El problema</b> (Past Simple + suddenly / when): Suddenly, a car went through a puddle…</li>
<li><b>Lo que pasó después</b> (secuenciadores): Then… After that…</li>
<li><b>Final y sentimiento:</b> In the end… I felt so embarrassed! / It was really funny.</li></ol>` },
    { type: 'text', title: '2. Anécdota modelo', html: `<div class="card inner"><p>You won't believe what happened to me last Monday! I was standing at the bus stop and it was raining a lot. I was wearing my new white pants. Suddenly, a big truck went through a puddle and splashed me. I was completely wet! Then the bus arrived and everybody looked at me. After that, I went back home and changed my clothes. In the end, I arrived late to work, but my boss laughed when I told her the story.</p></div>` },
    { type: 'vocab', title: '3. Para contar y para reaccionar', items: [
      { en: "You won't believe…", es: 'No vas a creer…', sounds: 'yu UOUNT bi-LÍIV', ipa: 'ju ˈwoʊnt bɪˈliv', ex: "You won't believe what happened!", exEs: '¡No vas a creer lo que pasó!', notes: 'Gancho para empezar.' },
      { en: 'puddle', es: 'charco', sounds: 'PÁ-del', ipa: 'ˈpʌdəl', ex: 'a big puddle', exEs: 'un charco grande', notes: '' },
      { en: 'embarrassed', es: 'avergonzado/a', sounds: 'im-BÉ-rest', ipa: 'ɪmˈbɛrəst', ex: 'I felt so embarrassed.', exEs: 'Me sentí tan avergonzada.', notes: '¡Falso amigo! (A0-095).' },
      { en: 'What did you do?', es: '¿Y qué hiciste?', sounds: 'uat did yu DU', ipa: 'ˌwʌt dɪd jə ˈdu', ex: 'Oh no! What did you do?', exEs: '¡Oh, no! ¿Y qué hiciste?', notes: 'Reacción del oyente.' },
      { en: 'No way!', es: '¡No puede ser!', sounds: 'nou UÉI', ipa: 'ˌnoʊ ˈweɪ', ex: 'No way! Really?', exEs: '¡No puede ser! ¿En serio?', notes: 'Informal.' },
      { en: 'That\'s so funny!', es: '¡Qué gracioso!', sounds: 'dæts sou FÁ-ni', ipa: 'ˌðæts ˌsoʊ ˈfʌni', ex: "That's so funny!", exEs: '¡Qué gracioso!', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'El oyente también trabaja', d: 'En inglés es normal interrumpir con pequeñas reacciones (Really? Oh no! And then?). Muestran interés y animan a seguir.' },
      { t: 'Graba tu anécdota', d: 'Cuenta la misma historia tres veces en días distintos. Cada vez saldrá más fluida.' }
    ] },
    { type: 'dialogue', title: '4. Contando y reaccionando', lines: [
      { who: 'Jordan', en: "You won't believe what happened on Monday!", es: '¡No vas a creer lo que pasó el lunes!' },
      { who: 'Sam', en: 'What happened?', es: '¿Qué pasó?' },
      { who: 'Jordan', en: 'I was waiting for the bus when a truck splashed me.', es: 'Estaba esperando el bus cuando un camión me salpicó.' },
      { who: 'Sam', en: 'Oh no! What did you do?', es: '¡Oh, no! ¿Y qué hiciste?' },
      { who: 'Jordan', en: 'I went home and changed my clothes. I was late for work!', es: 'Fui a casa y me cambié de ropa. ¡Llegué tarde al trabajo!' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Anécdota modelo: ¿Qué tiempo hacía?', options: ['Hacía sol.', 'Llovía mucho.', 'Hacía frío.'], answer: 1, explain: 'it was raining a lot.' },
    { type: 'mc', local: true, q: 'Anécdota modelo: ¿Qué la salpicó?', options: ['un bus', 'un camión', 'un taxi'], answer: 1, explain: 'a big truck.' },
    { type: 'mc', local: true, q: 'Anécdota modelo: ¿Cómo reaccionó la jefa?', options: ['Se enojó.', 'Se rio.'], answer: 1, explain: 'my boss laughed.' },
    { type: 'mc', q: 'Para la escena usas…', options: ['Past Continuous', 'Present Simple'], answer: 0, explain: 'I was standing…' },
    { type: 'mc', q: 'Una reacción del oyente:', options: ['No way!', 'First of all,', 'You won\'t believe…'], answer: 0, explain: 'No way!' },
    { type: 'speak', say: "You won't believe what happened! I was waiting for the bus when it started to rain.", es: '¡No vas a creer lo que pasó! Estaba esperando el bus cuando empezó a llover.' },
    { type: 'write', q: 'Escribe una anécdota real o inventada (6–8 oraciones) con gancho, escena, problema, lo que pasó después y final.', model: "You won't believe what happened last week! I was walking in the park and I was listening to music. Suddenly, a dog ran to me and took my sandwich. Then the owner came and said sorry. After that, she bought me a new sandwich. In the end, we became friends!", checklist: ['¿Tiene gancho?', '¿Escena con Past Continuous?', '¿Hechos con Past Simple?', '¿Secuenciadores?', '¿Final o sentimiento?'] }
  ],
  test: [
    { type: 'mc', local: true, q: 'Anécdota modelo: ¿Qué ropa llevaba?', options: ['un pantalón blanco nuevo', 'un vestido rojo'], answer: 0, explain: 'new white pants.' },
    { type: 'mc', local: true, q: 'Anécdota modelo: ¿Qué hizo después?', options: ['Fue a casa a cambiarse.', 'Tomó un taxi al trabajo.'], answer: 0, explain: 'went back home and changed.' },
    { type: 'mc', q: '¿Cuál es un buen gancho?', options: ['Something funny happened last week.', 'In the end, I went home.'], answer: 0, explain: 'Gancho.' },
    { type: 'mc', q: 'I ___ at the bus stop when it started to rain.', options: ['stood', 'was standing'], answer: 1, explain: 'Escena.' },
    { type: 'mc', q: 'Suddenly, a truck ___ me.', options: ['was splashing', 'splashed'], answer: 1, explain: 'Hecho puntual.' },
    { type: 'mc', q: '"Me sentí avergonzado" →', options: ['I felt embarrassed.', 'I felt pregnant.'], answer: 0, explain: 'embarrassed.' },
    { type: 'fill', q: "You won't ___ what happened!", answers: ['believe'], explain: "You won't believe…" },
    { type: 'fill', q: 'Oh no! What ___ you do?', answers: ['did'], explain: 'What did you do?' },
    { type: 'fix', q: 'Corrige: "I was walking when I was seeing my friend."', answers: ['I was walking when I saw my friend'], explain: 'Acción corta en Past Simple.' },
    { type: 'translate', dir: 'es-en', q: '¡No puede ser!', answers: ['No way!', 'No way'], explain: 'No way!' }
  ],
  summary: { rules: ['Gancho → escena → problema → después → final.', 'Escena: Past Continuous; hechos: Past Simple.'], avoid: ['Contar todo en presente.', 'Olvidar los secuenciadores.'], remember: 'Reacciona cuando otros cuentan: Really? Oh no! What did you do?' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Anécdota y estructura narrativa escritas para esta unidad con gramática de A2-001–A2-013. Las expresiones de reacción son de uso coloquial frecuente; no se contrastaron en una fuente concreta. IPA según la clave de Oxford.'
};
