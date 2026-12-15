export default {
  id: 'A2-044',
  objective: "Expresar posibilidad presente y futura con may y might (y might not), y diferenciarla de la certeza (will) y de la probabilidad (probably).",
  learn: ['may / might + verbo base = puede que, quizás.', 'might not / may not = puede que no.', 'Escala: will > probably will > may/might > probably won\'t > won\'t.', 'May I…? = permiso formal (otro uso de may).'],
  realLife: '"It might rain later", "I may be late", "She might not come": para hablar de lo que no es seguro.',
  prereq: ['A2-043 Should for Advice'],
  sections: [
    { type: 'grammar', title: '1. La forma y el significado', html: `
<p><b>may / might + verbo base</b> = es posible que, puede que, quizás.</p>
<ul><li>It <b>might</b> rain tomorrow. (Puede que llueva mañana.)</li>
<li>I <b>may</b> be late tonight. (Puede que llegue tarde.)</li>
<li>She <b>might not</b> come. (Puede que no venga.)</li></ul>
<p>Para posibilidad, may y might son muy parecidos; might es algo más frecuente en conversación y puede sonar un poco menos seguro.</p>
<p>Evita la contracción <i>mayn't</i>; <i>mightn't</i> existe pero es poco común (sobre todo británica). Usa <b>may not / might not</b>.</p>` },
    { type: 'grammar', title: '2. La escala de certeza', html: `
<table><tr><th>Certeza</th><th>Ejemplo</th></tr>
<tr><td>100 %</td><td>It <b>will</b> rain.</td></tr>
<tr><td>Muy probable</td><td>It will <b>probably</b> rain.</td></tr>
<tr><td>Posible</td><td>It <b>may / might</b> rain.</td></tr>
<tr><td>Poco probable</td><td>It <b>probably won't</b> rain.</td></tr>
<tr><td>0 %</td><td>It <b>won't</b> rain.</td></tr></table>
<p><b>Otro uso:</b> <i>May I come in?</i> = ¿Puedo pasar? (permiso, muy formal).</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'might', es: 'puede que, podría', sounds: 'mait', ipa: 'maɪt', ex: 'It might be expensive.', exEs: 'Puede que sea caro.', notes: 'gh muda.' },
      { en: 'may', es: 'puede que; poder (permiso formal)', sounds: 'mei', ipa: 'meɪ', ex: 'I may change my mind.', exEs: 'Puede que cambie de opinión.', notes: '' },
      { en: 'maybe', es: 'quizás, tal vez', sounds: 'MÉI-bi', ipa: 'ˈmeɪbi', ex: "Maybe I'll go.", exEs: 'Quizás vaya.', notes: 'Adverbio; va al inicio. ≠ may be (verbo).' },
      { en: 'change my mind', es: 'cambiar de opinión', sounds: 'cheinch mai MAIND', ipa: 'ˌtʃeɪndʒ maɪ ˈmaɪnd', ex: 'I might change my mind.', exEs: 'Puede que cambie de opinión.', notes: '' },
      { en: "I'm not sure", es: 'no estoy seguro/a', sounds: 'aim nat SHUR', ipa: 'aɪm ˌnɑt ˈʃʊr', ex: "I'm not sure. I might stay home.", exEs: 'No estoy segura. Puede que me quede en casa.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'maybe vs may be', d: '"Maybe it\'s true" (adverbio: quizás). "It may be true" (modal + be). Las dos significan lo mismo, pero se escriben y colocan distinto.' },
      { t: 'Subjuntivo español → modal', d: '"Puede que llueva" usa subjuntivo; en inglés es "It might rain": modal + verbo base, sin cambios.' }
    ] },
    { type: 'dialogue', title: '4. Planes inciertos', lines: [
      { who: 'Sam', en: 'Are you coming to the party on Saturday?', es: '¿Vienes a la fiesta el sábado?' },
      { who: 'Jordan', en: "I'm not sure. I might visit my grandmother.", es: 'No estoy segura. Puede que visite a mi abuela.' },
      { who: 'Sam', en: 'Oh, OK. Maybe you can come later?', es: 'Ah, ok. ¿Quizás puedes venir más tarde?' },
      { who: 'Jordan', en: "Maybe. But I might be very tired, so I may not come.", es: 'Quizás. Pero puede que esté muy cansada, así que puede que no vaya.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'It ___ rain later. Take an umbrella.', options: ['might', 'might to', 'mights'], answer: 0, explain: 'might + base.' },
    { type: 'fill', q: 'She ___ not come tonight. (puede que no)', answers: ['might', 'may'], explain: 'might not.' },
    { type: 'mc', q: '"Quizás vaya" →', options: ["Maybe I'll go.", "May be I'll go."], answer: 0, explain: 'maybe junto.' },
    { type: 'mc', q: 'Más seguro:', options: ['It will probably rain.', 'It might rain.'], answer: 0, explain: 'probably > might.' },
    { type: 'listen', say: 'It might be expensive.', options: ['It might be expensive.', 'It must be expensive.'], answer: 0, explain: 'might.' },
    { type: 'translate', dir: 'es-en', q: 'Puede que cambie de opinión.', answers: ['I might change my mind', 'I may change my mind'], explain: 'might change.' }
  ],
  test: [
    { type: 'mc', q: '"Puede que llueva" →', options: ['It might rain.', 'It might rains.', 'It might to rain.'], answer: 0, explain: 'Base.' },
    { type: 'mc', q: 'Negativa de "He might come":', options: ["He might not come.", "He doesn't might come."], answer: 0, explain: 'might not.' },
    { type: 'mc', q: '"May I come in?" expresa…', options: ['permiso (formal)', 'posibilidad'], answer: 0, explain: 'Permiso.' },
    { type: 'mc', q: '¿Cuál es MENOS probable?', options: ['It might rain.', "It probably won't rain.", 'It will rain.'], answer: 1, explain: "probably won't." },
    { type: 'fill', q: "I'm not ___. I might stay home. (seguro)", answers: ['sure'], explain: "I'm not sure." },
    { type: 'fill', q: 'We ___ go to the beach if it\'s sunny. (puede que)', answers: ['might', 'may'], explain: 'might.' },
    { type: 'fix', q: 'Corrige: "She mights be at home."', answers: ['She might be at home', 'She may be at home'], explain: 'Sin -s.' },
    { type: 'fix', q: 'Corrige: "May be she is sick." (quizás)', answers: ['Maybe she is sick', "Maybe she's sick", 'She may be sick', 'She might be sick'], explain: 'Maybe junto o may be después del sujeto.' },
    { type: 'order', words: ['might', 'I', 'late', 'be'], answer: 'I might be late', explain: 'S + might + V.' },
    { type: 'translate', dir: 'es-en', q: 'Puede que no venga.', answers: ['She might not come', 'He might not come', 'She may not come', 'He may not come', "She might not come.", 'Maybe she won\'t come'], explain: 'might not.' }
  ],
  summary: { rules: ['may/might + verbo base = posibilidad.', 'might not / may not.', 'maybe (adverbio) ≠ may be (modal + be).'], avoid: ['might to', 'mights'], remember: 'Escala: will > probably > might > probably won\'t > won\'t.' },
  sources: [
    { name: 'British Council LearnEnglish — Modal verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/modal-verbs' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Ejemplo "It might rain tomorrow" y el uso de may para permiso formal ("May I ask a question?") contrastados con British Council. Los matices may/might, la escala de certeza y las notas sobre contracciones son generales y no se contrastaron con una fuente concreta en esta sesión.'
};
