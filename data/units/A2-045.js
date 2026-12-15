export default {
  id: 'A2-045',
  objective: "Hablar de habilidades en el pasado con could / couldn't, y de logros concretos con was able to / managed to.",
  learn: ["could / couldn't + verbo base = podía, sabía (habilidad general en el pasado).", 'was/were able to = pude (en una ocasión concreta).', "couldn't vale para ambos casos en negativa.", 'could para peticiones corteses (Could you…?).'],
  realLife: '"When I was five, I could swim", "I couldn\'t sleep last night", "Could you help me, please?"',
  prereq: ['A2-044 May and Might'],
  sections: [
    { type: 'grammar', title: '1. could = can en pasado', html: `
<table><tr><th>Presente</th><th>Pasado</th></tr>
<tr><td>I <b>can</b> swim.</td><td>When I was six, I <b>could</b> swim.</td></tr>
<tr><td>She <b>can't</b> drive.</td><td>She <b>couldn't</b> drive until she was 30.</td></tr>
<tr><td><b>Can</b> you speak French?</td><td><b>Could</b> you speak French as a child?</td></tr></table>
<p>could expresa una <b>habilidad general</b> en el pasado (algo que sabías hacer).</p>` },
    { type: 'grammar', title: '2. Una ocasión concreta: was able to / managed to', html: `
<p>Para decir que <b>lograste</b> algo en una ocasión concreta (afirmativa), lo habitual es <b>was able to</b> o <b>managed to</b>:</p>
<ul><li>The exam was hard, but I <b>was able to</b> finish it. / I <b>managed to</b> finish it.</li>
<li>En negativa, <b>couldn't</b> sirve para todo: I <b>couldn't</b> sleep last night.</li></ul>
<p><b>Otro uso:</b> <i>Could you</i> + verbo? = petición cortés: <i>Could you open the window, please?</i> (no es pasado).</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'could', es: 'podía, sabía; podrías (petición)', sounds: 'kud', ipa: 'kʊd', ex: 'I could read when I was four.', exEs: 'Sabía leer cuando tenía cuatro años.', notes: 'l muda.' },
      { en: "couldn't", es: 'no podía, no pude', sounds: 'KU-dent', ipa: 'ˈkʊdnt', ex: "I couldn't find my keys.", exEs: 'No pude encontrar mis llaves.', notes: '' },
      { en: 'be able to', es: 'poder, ser capaz de', sounds: 'bi ÉI-bel tu', ipa: 'bi ˈeɪbəl tə', ex: 'I was able to fix it.', exEs: 'Pude arreglarlo.', notes: '' },
      { en: 'manage to', es: 'lograr, conseguir', sounds: 'MÆ-nich tu', ipa: 'ˈmænɪdʒ tə', ex: 'We managed to catch the bus.', exEs: 'Logramos alcanzar el bus.', notes: 'Implica esfuerzo.' },
      { en: 'ride a bike', es: 'andar en bicicleta', sounds: 'raid a BAIK', ipa: 'ˌraɪd ə ˈbaɪk', ex: 'I could ride a bike at five.', exEs: 'A los cinco sabía andar en bici.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"Pude" no siempre es could', d: '"Ayer pude terminar el informe" (logro concreto) → "I was able to / managed to finish the report yesterday". "I could finish" en este sentido suena raro.' },
      { t: 'could, should, would riman', d: 'Las tres tienen la l muda y la misma vocal /ʊ/: /kʊd/, /ʃʊd/, /wʊd/.' }
    ] },
    { type: 'dialogue', title: '4. Cuando éramos niños', lines: [
      { who: 'Sam', en: 'Could you swim when you were a kid?', es: '¿Sabías nadar cuando eras niña?' },
      { who: 'Jordan', en: "No, I couldn't. I learned when I was twenty!", es: 'No. ¡Aprendí a los veinte!' },
      { who: 'Sam', en: 'Really? Was it difficult?', es: '¿En serio? ¿Fue difícil?' },
      { who: 'Jordan', en: 'Yes, but after a month I was able to swim fifty meters.', es: 'Sí, pero después de un mes pude nadar cincuenta metros.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'When I was ten, I ___ speak two languages. (podía)', answers: ['could'], explain: 'could.' },
    { type: 'fill', q: "I ___ sleep last night. (no pude)", answers: ["couldn't", 'could not'], explain: "couldn't." },
    { type: 'mc', q: 'Logro concreto: "The test was hard, but I ___ pass it."', options: ['was able to', 'could'], answer: 0, explain: 'Ocasión concreta.' },
    { type: 'mc', q: '"Could you help me?" es…', options: ['una petición cortés', 'una pregunta sobre el pasado'], answer: 0, explain: 'Petición.' },
    { type: 'listen', say: "I couldn't find it.", options: ["I couldn't find it.", 'I could find it.'], answer: 0, explain: "couldn't." },
    { type: 'translate', dir: 'es-en', q: 'A los cinco años sabía andar en bicicleta.', answers: ['I could ride a bike when I was five', 'When I was five, I could ride a bike', 'When I was five I could ride a bike', 'I could ride a bike at five', 'I could ride a bicycle when I was five'], explain: 'could.' }
  ],
  test: [
    { type: 'mc', q: 'Pasado de "I can swim":', options: ['I could swim.', 'I canned swim.', 'I could swam.'], answer: 0, explain: 'could + base.' },
    { type: 'mc', q: '"We managed to catch the bus" significa…', options: ['Logramos alcanzar el bus.', 'Manejamos el bus.'], answer: 0, explain: 'manage to.' },
    { type: 'mc', q: 'Negativa de una ocasión concreta:', options: ["I couldn't open the door.", "I wasn't able open the door."], answer: 0, explain: "couldn't." },
    { type: 'mc', q: '"could" se pronuncia…', options: ['/kʊd/', '/kuld/'], answer: 0, explain: 'l muda.' },
    { type: 'fill', q: '___ you play an instrument when you were young?', answers: ['Could'], explain: 'Could you…?' },
    { type: 'fill', q: 'After two hours, we were ___ to fix the car. (capaces)', answers: ['able'], explain: 'able to.' },
    { type: 'fill', q: '___ you pass me the salt, please? (petición)', answers: ['Could', 'Can', 'Would'], explain: 'Could you…?' },
    { type: 'fix', q: 'Corrige: "When I was a child, I can run fast."', answers: ['When I was a child, I could run fast', 'When I was a child I could run fast'], explain: 'could.' },
    { type: 'fix', q: 'Corrige: "She couldn\'t to come."', answers: ["She couldn't come", 'She could not come'], explain: 'Sin to.' },
    { type: 'translate', dir: 'es-en', q: 'No pude encontrar mis llaves.', answers: ["I couldn't find my keys", 'I could not find my keys', "I wasn't able to find my keys"], explain: "couldn't." }
  ],
  summary: { rules: ['could = habilidad general en el pasado.', 'was able to / managed to = logro en una ocasión.', "couldn't en negativa para ambos casos.", 'Could you…? = petición cortés.'], avoid: ['could + verbo en pasado.', 'could para un logro concreto afirmativo.'], remember: 'could, should, would: l muda.' },
  sources: [
    { name: 'British Council LearnEnglish — Modal verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/modal-verbs' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Peticiones con could ("Could I have some tea, please?") contrastadas con British Council; esa página no trata la habilidad pasada. La distinción could / was able to para ocasiones concretas es la descrita habitualmente en gramáticas de referencia, pero no se contrastó con una fuente concreta en esta sesión.'
};
