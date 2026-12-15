export default {
  id: 'A2-007',
  objective: "Formar oraciones negativas en Past Simple con didn't + verbo en forma base, tanto con verbos regulares como irregulares (excepto to be).",
  learn: ["Estructura: sujeto + didn't + verbo base.", 'El verbo vuelve a la forma base: no "didn\'t went".', "did not (formal/escrito) y didn't (habla).", "Con to be no se usa didn't: wasn't / weren't."],
  realLife: '"I didn\'t sleep well", "We didn\'t go to the party": imprescindible para explicar qué no pasó.',
  prereq: ['A2-006 Irregular Verbs II'],
  sections: [
    { type: 'grammar', title: '1. La estructura', html: `
<p><b>Sujeto + didn't (did not) + verbo en forma base</b></p>
<table><tr><th>Afirmativa</th><th>Negativa</th></tr>
<tr><td>I worked.</td><td>I <b>didn't work</b>.</td></tr>
<tr><td>She went home.</td><td>She <b>didn't go</b> home.</td></tr>
<tr><td>They ate fish.</td><td>They <b>didn't eat</b> fish.</td></tr></table>
<p>El pasado ya está en <b>didn't</b>; por eso el verbo principal va en forma base. Igual que con <i>don't / doesn't</i> en presente.</p>` },
    { type: 'grammar', title: '2. Atención con to be', html: `
<p>El verbo <b>to be</b> no usa didn't: su negativa es <b>wasn't / weren't</b>.</p>
<ul><li>✓ I <b>wasn't</b> tired. — ✗ I didn't be tired.</li>
<li>✓ They <b>weren't</b> at home. — ✗ They didn't were at home.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: "didn't", es: 'no (en pasado)', sounds: 'DÍ-dent', ipa: 'ˈdɪdənt', ex: "I didn't see you.", exEs: 'No te vi.', notes: 'A veces la t final apenas se oye.' },
      { en: 'did not', es: 'no (forma completa)', sounds: 'did NAT', ipa: 'dɪd ˈnɑt', ex: 'We did not agree.', exEs: 'No estuvimos de acuerdo.', notes: 'Más formal o enfático.' },
      { en: 'sleep well', es: 'dormir bien', sounds: 'sliip UEL', ipa: 'ˌslip ˈwɛl', ex: "I didn't sleep well.", exEs: 'No dormí bien.', notes: '' },
      { en: 'on time', es: 'a tiempo, puntual', sounds: 'an TAIM', ipa: 'ɑn ˈtaɪm', ex: "The bus didn't arrive on time.", exEs: 'El bus no llegó a tiempo.', notes: '' },
      { en: 'at all', es: 'para nada, en absoluto', sounds: 'a-TOL', ipa: 'ət ˈɔl', ex: "I didn't like it at all.", exEs: 'No me gustó para nada.', notes: 'Refuerza la negación.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Una sola marca de pasado', d: 'En inglés el pasado se marca una sola vez: o en el verbo (went) o en did/didn\'t. Nunca en los dos: "didn\'t went" es un error clásico.' },
      { t: "didn't = no + pasado", d: 'Piensa en didn\'t como la palabra "no" con el pasado incluido: no fui = didn\'t go.' }
    ] },
    { type: 'dialogue', title: '4. Un mal día', lines: [
      { who: 'Sam', en: 'You look tired.', es: 'Te ves cansada.' },
      { who: 'Jordan', en: "I didn't sleep well. And I didn't have breakfast.", es: 'No dormí bien. Y no desayuné.' },
      { who: 'Sam', en: 'Oh no! Did you finish your report?', es: '¡Oh, no! ¿Terminaste tu informe?' },
      { who: 'Jordan', en: "No, I didn't. My computer didn't work!", es: 'No. ¡Mi computadora no funcionó!' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'I ___ (not / go) to work yesterday.', answers: ["didn't go", 'did not go'], explain: "didn't + go." },
    { type: 'fill', q: 'She ___ (not / like) the movie.', answers: ["didn't like", 'did not like'], explain: "didn't + like." },
    { type: 'mc', q: 'They ___ at home.', options: ["didn't be", "weren't"], answer: 1, explain: "to be → weren't." },
    { type: 'fix', q: 'Corrige: "He didn\'t came."', answers: ["He didn't come", 'He did not come'], explain: 'Forma base.' },
    { type: 'translate', dir: 'es-en', q: 'No comimos carne.', answers: ["We didn't eat meat", 'We did not eat meat'], explain: "didn't eat." },
    { type: 'listen', say: "I didn't see you.", options: ["I didn't see you.", "I don't see you.", 'I did see you.'], answer: 0, explain: "didn't." }
  ],
  test: [
    { type: 'mc', q: 'Negativa de "I bought it":', options: ["I didn't bought it.", "I didn't buy it.", "I not bought it."], answer: 1, explain: 'Forma base.' },
    { type: 'mc', q: 'Negativa de "She was happy":', options: ["She didn't be happy.", "She wasn't happy."], answer: 1, explain: "wasn't." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["We didn't went.", "We didn't go.", "We don't went."], answer: 1, explain: "didn't go." },
    { type: 'fill', q: 'He ___ (not / call) me.', answers: ["didn't call", 'did not call'], explain: "didn't call." },
    { type: 'fill', q: 'They ___ (not / have) time.', answers: ["didn't have", 'did not have'], explain: "didn't have." },
    { type: 'fill', q: 'I ___ (not / be) late. (to be)', answers: ["wasn't", 'was not'], explain: "wasn't." },
    { type: 'fix', q: 'Corrige: "I no studied for the test."', answers: ["I didn't study for the test", 'I did not study for the test'], explain: "didn't study." },
    { type: 'fix', q: 'Corrige: "She didn\'t ate breakfast."', answers: ["She didn't eat breakfast", 'She did not eat breakfast'], explain: "didn't eat." },
    { type: 'order', words: ["didn't", 'I', 'well', 'sleep'], answer: "I didn't sleep well", explain: "S + didn't + V." },
    { type: 'translate', dir: 'es-en', q: 'No me gustó para nada.', answers: ["I didn't like it at all", 'I did not like it at all'], explain: 'at all.' }
  ],
  summary: { rules: ["Sujeto + didn't + verbo base.", "to be: wasn't / weren't."], avoid: ["didn't went / didn't ate.", 'I no studied.'], remember: 'El pasado se marca una sola vez.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructura estándar del Past Simple negativo; no se consultó una gramática concreta en esta sesión. IPA según la clave de Oxford; pendiente de contraste entrada por entrada.'
};
