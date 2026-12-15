export default {
  id: 'A2-021',
  objective: 'Usar will / won\'t para hacer predicciones y expresar creencias sobre el futuro, a menudo con I think, I\'m sure, probably y maybe.',
  learn: ['will + verbo base para todas las personas.', "won't = will not.", 'I think … will / I don\'t think … will.', 'probably y definitely: posición con will y won\'t.'],
  realLife: 'Opinar sobre el futuro: "I think it will be a great year", "Prices will probably go up", "Don\'t worry, you\'ll pass".',
  prereq: ['A2-020 Telling Stories review'],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<p><b>will + verbo base</b> (igual para todas las personas). Contracción: <b>'ll</b>. Negativa: <b>won't</b> (will not).</p>
<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>It <b>will rain</b>. / It<b>'ll</b> rain.</td><td>It <b>won't rain</b>.</td><td><b>Will</b> it rain?</td></tr>
<tr><td>You<b>'ll</b> love it.</td><td>You <b>won't</b> like it.</td><td><b>Will</b> you be there? — Yes, I will. / No, I won't.</td></tr></table>
<p>Nunca "will to" ni "will + -s": <i>She will come</i> (no "she will comes").</p>` },
    { type: 'grammar', title: '2. Predicciones y creencias', html: `
<p>Usamos <b>will</b> para lo que <b>creemos</b> que pasará:</p>
<ul><li><b>I think</b> Peru <b>will</b> win.</li>
<li><b>I don't think</b> it <b>will</b> be expensive. (más natural que "I think it won't be")</li>
<li><b>I'm sure</b> you<b>'ll</b> pass the exam.</li></ul>
<p><b>probably / definitely</b>: después de will, pero <b>antes</b> de won't: <i>It will probably rain. / It probably won't rain.</i></p>
<p><b>maybe / perhaps</b> van al principio: <i>Maybe I'll stay home.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'will', es: '(verbo auxiliar de futuro)', sounds: 'uil', ipa: 'wɪl', ex: 'It will be fine.', exEs: 'Todo saldrá bien.', notes: 'Contracción \'ll.' },
      { en: "won't", es: 'no + futuro', sounds: 'uount', ipa: 'woʊnt', ex: "It won't take long.", exEs: 'No tardará mucho.', notes: 'Diferente de want /wɑnt/.' },
      { en: 'probably', es: 'probablemente', sounds: 'PRÁ-ba-bli', ipa: 'ˈprɑbəbli', ex: "I'll probably be late.", exEs: 'Probablemente llegaré tarde.', notes: '' },
      { en: 'definitely', es: 'definitivamente, seguro', sounds: 'DÉ-fi-net-li', ipa: 'ˈdɛfənətli', ex: "You'll definitely like it.", exEs: 'Seguro que te gustará.', notes: '' },
      { en: "I'm sure", es: 'estoy seguro/a', sounds: 'aim SHUR', ipa: 'aɪm ˈʃʊr', ex: "I'm sure she'll call.", exEs: 'Seguro que llama.', notes: '' },
      { en: 'in the future', es: 'en el futuro', sounds: 'in de FIÚ-cher', ipa: 'ɪn ðə ˈfjutʃər', ex: 'In the future, cars will drive themselves.', exEs: 'En el futuro, los autos se manejarán solos.', notes: '' }
    ] },
    { type: 'pron', title: "4. won't vs want", html: "<p>Cuidado: <b>won't</b> /woʊnt/ (con \"ou\") y <b>want</b> /wɑnt/ (con \"a\") cambian el significado.</p>", items: [{ en: "I won't go.", ipa: 'aɪ ˈwoʊnt ˈɡoʊ' }, { en: 'I want to go.', ipa: 'aɪ ˈwɑnt tə ˈɡoʊ' }, { en: "It'll be fine.", ipa: 'ˈɪt̬əl bi ˈfaɪn' }] },
    { type: 'secrets', items: [
      { t: 'Futuro simple español ≠ siempre will', d: 'En español usamos mucho "voy a…". En inglés, will es para predicciones y decisiones del momento; para planes ya decididos verás going to (A2-023).' },
      { t: 'I don\'t think … will', d: 'Para una predicción negativa, el inglés prefiere negar think: "I don\'t think it\'ll rain" suena más natural que "I think it won\'t rain".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ the job.', options: ['will gets', 'will get', 'wills get'], answer: 1, explain: 'will + base.' },
    { type: 'fill', q: 'Negativa: It ___ be easy. (contracción)', answers: ["won't"], explain: "won't." },
    { type: 'mc', q: '¿Cuál suena más natural?', options: ["I don't think it'll rain.", "I think it won't rain."], answer: 0, explain: 'Se niega think.' },
    { type: 'mc', q: 'Posición correcta:', options: ['It probably will rain.', 'It will probably rain.'], answer: 1, explain: 'will + probably.' },
    { type: 'listen', say: "I won't go.", options: ["I won't go.", 'I want to go.'], answer: 0, explain: '/woʊnt/.' },
    { type: 'translate', dir: 'es-en', q: 'Seguro que te gustará.', answers: ["I'm sure you'll like it", 'I am sure you will like it', "You'll definitely like it", 'You will definitely like it'], explain: "I'm sure + will." }
  ],
  test: [
    { type: 'mc', q: 'Will you be at home tonight? — Yes, I ___.', options: ['will', "'ll", 'do'], answer: 0, explain: "No se contrae al final: Yes, I will." },
    { type: 'mc', q: 'Posición con won\'t:', options: ["She probably won't come.", "She won't probably come."], answer: 0, explain: "probably antes de won't." },
    { type: 'mc', q: '"No creo que llueva" →', options: ["I don't think it'll rain.", "I no think it will rain."], answer: 0, explain: "I don't think…" },
    { type: 'mc', q: '¿Cuál es una predicción?', options: ['I think robots will do many jobs.', 'I am meeting Ana at 5.'], answer: 0, explain: 'Creencia sobre el futuro.' },
    { type: 'fill', q: "Don't worry. You ___ pass the exam. (futuro)", answers: ['will', "'ll"], explain: 'will.' },
    { type: 'fill', q: 'Maybe I ___ stay home tonight.', answers: ['will', "'ll"], explain: 'Maybe + will.' },
    { type: 'fix', q: 'Corrige: "She will to call you."', answers: ['She will call you', "She'll call you"], explain: 'Sin to.' },
    { type: 'fix', q: 'Corrige: "It will rains tomorrow."', answers: ['It will rain tomorrow', "It'll rain tomorrow"], explain: 'Forma base.' },
    { type: 'order', words: ['will', 'It', 'be', 'probably', 'sunny'], answer: 'It will probably be sunny', explain: 'will + probably + V.' },
    { type: 'translate', dir: 'es-en', q: 'Probablemente llegaré tarde.', answers: ["I'll probably be late", 'I will probably be late', "I'll probably arrive late", 'I will probably arrive late'], explain: 'will probably.' }
  ],
  summary: { rules: ['will + verbo base.', "won't = will not.", "probably: will probably / probably won't.", "I don't think … will."], avoid: ['will to', 'will + -s'], remember: "won't /woʊnt/ ≠ want /wɑnt/." },
  sources: [
    { name: 'British Council LearnEnglish — Talking about the future', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Uso de will "when we express beliefs about the future" contrastado con British Council. La posición de probably y la preferencia por "I don\'t think … will" son usos estándar no contrastados con una fuente concreta en esta sesión. IPA según la clave de Oxford.'
};
