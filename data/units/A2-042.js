export default {
  id: 'A2-042',
  objective: "Usar have to / has to para obligaciones externas, don't have to para ausencia de obligación, had to para el pasado, y preguntar con Do I have to…?",
  learn: ['have to / has to + verbo base.', "don't / doesn't have to = no es necesario.", 'had to = tuve que.', "Do you have to…? (con do, porque no es modal puro)."],
  realLife: 'Hablar de normas del trabajo, trámites y responsabilidades: "I have to wear a uniform", "You don\'t have to pay, it\'s free".',
  prereq: ["A2-041 Must and Mustn't"],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th><th>Pasado</th></tr>
<tr><td>I <b>have to</b> work.</td><td>I <b>don't have to</b> work.</td><td><b>Do</b> I <b>have to</b> pay?</td><td>I <b>had to</b> work.</td></tr>
<tr><td>She <b>has to</b> work.</td><td>She <b>doesn't have to</b> work.</td><td><b>Does</b> she <b>have to</b> go?</td><td>She <b>had to</b> go.</td></tr></table>
<p>A diferencia de must, <b>have to</b> usa <b>do/does/did</b> en negativas y preguntas.</p>` },
    { type: 'grammar', title: '2. have to vs must · mustn\'t vs don\'t have to', html: `
<ul><li><b>have to</b>: obligación que viene <b>de fuera</b> (norma, jefe, ley): We <b>have to</b> wear a uniform at work.</li>
<li><b>must</b>: obligación fuerte, a menudo <b>propia</b>: I <b>must</b> phone my dad.</li></ul>
<table><tr><th>mustn't</th><th>don't have to</th></tr>
<tr><td>Prohibido.</td><td>No es necesario (puedes si quieres).</td></tr>
<tr><td>You <b>mustn't</b> use your phone in the exam.</td><td>You <b>don't have to</b> come with me, honestly.</td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'have to', es: 'tener que', sounds: 'JÆF-ta', ipa: 'ˈhæf tə', ex: 'I have to get up early.', exEs: 'Tengo que levantarme temprano.', notes: 'La v suena /f/.' },
      { en: 'has to', es: 'tiene que', sounds: 'JÆS-ta', ipa: 'ˈhæs tə', ex: 'He has to study.', exEs: 'Él tiene que estudiar.', notes: 'La s suena /s/.' },
      { en: 'had to', es: 'tuve que / tuvo que', sounds: 'JÆD-ta', ipa: 'ˈhæd tə', ex: 'We had to wait two hours.', exEs: 'Tuvimos que esperar dos horas.', notes: '' },
      { en: 'uniform', es: 'uniforme', sounds: 'IÚ-ni-form', ipa: 'ˈjunəˌfɔrm', ex: 'I have to wear a uniform.', exEs: 'Tengo que usar uniforme.', notes: 'Empieza con /j/.' },
      { en: 'free (of charge)', es: 'gratis', sounds: 'frii', ipa: 'fri', ex: "You don't have to pay. It's free.", exEs: 'No tienes que pagar. Es gratis.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Suena "hafta"', d: 'En el habla, have to suele sonar /ˈhæftə/ y has to /ˈhæstə/. Ayuda a no confundirlo con "have" de posesión.' },
      { t: 'have got to', d: 'En inglés informal (sobre todo británico) verás también I\'ve got to go = I have to go. En EE. UU. es muy común "I gotta go" (A2-029).' }
    ] },
    { type: 'dialogue', title: '4. Un trabajo nuevo', lines: [
      { who: 'Mia', en: 'How is your new job?', es: '¿Qué tal tu nuevo trabajo?' },
      { who: 'Jordan', en: 'Good! I have to start at eight, but I don\'t have to work on weekends.', es: '¡Bien! Tengo que empezar a las ocho, pero no tengo que trabajar los fines de semana.' },
      { who: 'Mia', en: 'Do you have to wear a uniform?', es: '¿Tienes que usar uniforme?' },
      { who: 'Jordan', en: 'Yes, I do. Yesterday I had to buy black shoes!', es: 'Sí. ¡Ayer tuve que comprar zapatos negros!' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'She ___ to work on Saturdays. (have/has)', answers: ['has'], explain: 'she has to.' },
    { type: 'fill', q: "You ___ have to pay. It's free. (no es necesario)", answers: ["don't", 'do not'], explain: "don't have to." },
    { type: 'fill', q: 'Yesterday I ___ to wait for an hour.', answers: ['had'], explain: 'had to.' },
    { type: 'mc', q: '___ I have to bring my passport?', options: ['Do', 'Have', 'Must'], answer: 0, explain: 'Do I have to…?' },
    { type: 'mc', q: '"You don\'t have to come" significa…', options: ['No es necesario que vengas.', 'No debes venir.'], answer: 0, explain: 'Sin obligación.' },
    { type: 'translate', dir: 'es-en', q: 'Tuvimos que esperar dos horas.', answers: ['We had to wait two hours', 'We had to wait for two hours'], explain: 'had to.' }
  ],
  test: [
    { type: 'mc', q: 'Prohibido usar el celular en el examen:', options: ["You mustn't use your phone.", "You don't have to use your phone."], answer: 0, explain: "mustn't." },
    { type: 'mc', q: 'No es obligatorio llevar corbata:', options: ["You mustn't wear a tie.", "You don't have to wear a tie."], answer: 1, explain: "don't have to." },
    { type: 'mc', q: 'He ___ get up at 5 every day.', options: ['have to', 'has to', 'must to'], answer: 1, explain: 'he has to.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Does she have to go?', 'Has she to go?', 'Does she has to go?'], answer: 0, explain: 'Does + have to.' },
    { type: 'fill', q: "He ___ have to work tomorrow. (negativa)", answers: ["doesn't", 'does not'], explain: "doesn't have to." },
    { type: 'fill', q: 'Last week I ___ to go to the doctor.', answers: ['had'], explain: 'had to.' },
    { type: 'fix', q: 'Corrige: "I musted work late yesterday."', answers: ['I had to work late yesterday'], explain: 'had to.' },
    { type: 'fix', q: 'Corrige: "She don\'t have to wear a uniform."', answers: ["She doesn't have to wear a uniform", 'She does not have to wear a uniform'], explain: "doesn't." },
    { type: 'order', words: ['have', 'Do', 'pay', 'I', 'to'], answer: 'Do I have to pay', explain: 'Do + S + have to + V.' },
    { type: 'translate', dir: 'es-en', q: 'No tienes que venir.', answers: ["You don't have to come", 'You do not have to come'], explain: "don't have to." }
  ],
  summary: { rules: ['have/has to + verbo base (obligación externa).', "don't have to = no es necesario.", 'had to = pasado de must y have to.', 'Preguntas con do/does/did.'], avoid: ["Confundir mustn't y don't have to.", 'musted'], remember: 'have to suena /ˈhæftə/.' },
  sources: [{ name: 'British Council LearnEnglish — Modals: permission and obligation', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-permission-obligation' }, { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: "have to como obligación externa (ejemplo del uniforme), mustn't vs don't have to (\"You don't have to come with me, honestly\") y had to para el pasado contrastados con British Council. Las pronunciaciones /ˈhæftə/ y /ˈhæstə/ siguen la clave de Oxford; no se contrastaron con una entrada concreta."
};
