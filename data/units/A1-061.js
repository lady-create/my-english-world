export default {
  id: 'A1-061',
  objective: "Hablar de lo que sabes y no sabes hacer con can y can't: afirmativa, negativa, preguntas y respuestas cortas.",
  learn: [
    'can + verbo base: I can swim (sé nadar / puedo nadar).',
    "Negativa: can't / cannot. Pregunta: Can you…? Respuesta: Yes, I can. / No, I can't.",
    'can es igual para todas las personas: he can (nunca ✗ he cans).',
    'Después de can no va to: ✗ I can to swim.'
  ],
  realLife: 'Para hablar de tus habilidades en una entrevista, una clase o una conversación, y preguntar a otros qué saben hacer.',
  prereq: ['A1-005 Do and Does Questions', 'A1-017 Sports and Hobbies'],
  sections: [
    { type: 'grammar', title: '1. La forma de can', html: `
<p><b>can</b> es un verbo modal: tiene reglas especiales y muy sencillas.</p>
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th><th>Respuesta corta</th></tr>
<tr><td>I can swim.</td><td>I <b>can't</b> swim.</td><td><b>Can</b> you swim?</td><td>Yes, I can. / No, I can't.</td></tr>
<tr><td>She can drive.</td><td>She can't drive.</td><td>Can she drive?</td><td>Yes, she can. / No, she can't.</td></tr>
<tr><td>They can cook.</td><td>They can't cook.</td><td>Can they cook?</td><td>Yes, they can. / No, they can't.</td></tr></table>
<ul>
<li><b>No lleva -s</b> en tercera persona: <i>he can</i>, no ✗ <i>he cans</i>.</li>
<li><b>No usa do/does</b>: <i>Can you…?</i>, no ✗ <i>Do you can…?</i></li>
<li><b>Verbo base sin to</b>: <i>I can play</i>, no ✗ <i>I can to play</i> ni ✗ <i>I can plays</i>.</li>
<li><b>cannot</b> se escribe junto; <b>can't</b> es la forma normal al hablar.</li>
</ul>` },
    { type: 'grammar', title: '2. Saber vs. poder', html: `
<p>En español distinguimos "saber" (habilidad aprendida) y "poder" (posibilidad). En inglés <b>can</b> cubre ambos:</p>
<ul>
<li><i>I can swim.</i> = Sé nadar.</li>
<li><i>I can't come tomorrow.</i> = No puedo venir mañana.</li>
<li><i>Can you speak Japanese?</i> = ¿Hablas japonés? / ¿Sabes japonés?</li>
</ul>
<p>Para idiomas y habilidades, lo natural es <i>Can you speak…?</i> o <i>Do you speak…?</i>. ✗ <i>Do you know swim?</i> no existe: "saber nadar" es <b>can swim</b>.</p>
<p>Para matizar: <i>I can swim <b>very well</b>.</i> · <i>I can <b>only</b> cook pasta.</i> · <i>I can't swim <b>at all</b>.</i> (nada de nada).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'can', es: 'poder, saber (hacer)', sounds: 'kæn / kən', ipa: 'kæn', ex: 'I can swim.', exEs: 'Sé nadar.', notes: 'Forma débil /kən/ en medio de la frase (A1-062).' },
      { en: "can't", es: 'no poder, no saber', sounds: 'KÆNT', ipa: 'kænt', ex: "I can't drive.", exEs: 'No sé manejar.', notes: 'UK: /kɑːnt/.' },
      { en: 'swim', es: 'nadar', sounds: 'SWÍM', ipa: 'swɪm', ex: 'Can you swim?', exEs: '¿Sabes nadar?', notes: 'Empieza con /s/, no "es".' },
      { en: 'drive', es: 'manejar, conducir', sounds: 'DRÁIV', ipa: 'draɪv', ex: 'She can drive a truck.', exEs: 'Ella sabe manejar un camión.', notes: 'ride = montar (bici, caballo).' },
      { en: 'ride a bike', es: 'montar bicicleta', sounds: 'ráid a BÁIK', ipa: 'ˈraɪd ə ˈbaɪk', ex: 'My son can ride a bike.', exEs: 'Mi hijo sabe montar bicicleta.', notes: 'ride, no drive, para bicis.' },
      { en: 'cook', es: 'cocinar', sounds: 'KÚK', ipa: 'kʊk', ex: 'He can cook Peruvian food.', exEs: 'Él sabe cocinar comida peruana.', notes: 'cook también = cocinero.' },
      { en: 'speak', es: 'hablar (un idioma)', sounds: 'SPÍK', ipa: 'spik', ex: 'I can speak a little English.', exEs: 'Hablo un poco de inglés.', notes: 'a little = un poco.' },
      { en: 'play the guitar', es: 'tocar la guitarra', sounds: 'pléi de gui-TÁR', ipa: 'ˈpleɪ ðə ɡɪˈtɑr', ex: 'Can you play the guitar?', exEs: '¿Sabes tocar la guitarra?', notes: 'play + the + instrumento.' },
      { en: 'dance', es: 'bailar', sounds: 'DÆNS', ipa: 'dæns', ex: "I can't dance salsa.", exEs: 'No sé bailar salsa.', notes: 'UK: /dɑːns/.' },
      { en: 'type', es: 'escribir a máquina / teclear', sounds: 'TÁIP', ipa: 'taɪp', ex: 'She can type very fast.', exEs: 'Ella teclea muy rápido.', notes: 'type = tipo también.' },
      { en: 'at all', es: 'para nada, en absoluto', sounds: 'a-RÓL', ipa: 'ət ˈɔl', ex: "I can't sing at all.", exEs: 'No sé cantar para nada.', notes: 'Con negativas.' },
      { en: 'a little', es: 'un poco', sounds: 'a LÍ-rol', ipa: 'ə ˈlɪtəl', ex: 'I can cook a little.', exEs: 'Sé cocinar un poco.', notes: 't americana: "lírol".' }
    ] },
    { type: 'pron', title: "4. Respuestas cortas: can y can't fuertes", html: `<p>En las respuestas cortas, <i>can</i> va al final y se dice <b>fuerte</b>: /kæn/. Practica con la /æ/ abierta (boca como para decir "a" y sonreír).</p>`,
      items: [{ en: 'Yes, I can.', ipa: 'ˈjɛs aɪ ˈkæn' }, { en: "No, I can't.", ipa: 'ˈnoʊ aɪ ˈkænt' }, { en: 'Can you swim?', ipa: 'kən ju ˈswɪm' }, { en: "I can't dance at all.", ipa: 'aɪ ˈkænt ˈdæns ət ˈɔl' }] },
    { type: 'secrets', items: [
      { t: 'No digas "Do you can…?"', d: 'Es el error más típico de hispanohablantes. can hace la pregunta solo: Can you…?' },
      { t: 'Sé nadar ≠ I know swim', d: '"Saber + verbo" se traduce con can. know se usa con información: I know the answer, I know Lima.' },
      { t: 'can = lata', d: 'can también es sustantivo: a can of soda (A1-055). El contexto lo aclara siempre.' },
      { t: 'Modestia natural', d: 'En inglés es normal decir "I can cook a bit" o "I\'m not bad at it" en vez de "I cook perfectly". Matizar suena simpático.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: nuevo compañero de piso', lines: [
      { who: 'Sam', en: 'So, can you cook?', es: 'Entonces, ¿sabes cocinar?' },
      { who: 'You', en: 'Yes, I can! I can cook rice, pasta and ceviche.', es: '¡Sí! Sé cocinar arroz, pasta y ceviche.' },
      { who: 'Sam', en: "Great! I can't cook at all.", es: '¡Genial! Yo no sé cocinar para nada.' },
      { who: 'You', en: 'Can you drive?', es: '¿Sabes manejar?' },
      { who: 'Sam', en: "Yes, I can. And I can fix bikes.", es: 'Sí. Y sé arreglar bicicletas.' },
      { who: 'You', en: "Perfect. I can't ride a bike, but I can learn!", es: 'Perfecto. Yo no sé montar bici, ¡pero puedo aprender!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ speak French.', options: ['cans', 'can', 'can to'], answer: 1, explain: 'can no cambia y no lleva to.' },
    { type: 'mc', q: '¿Pregunta correcta?', options: ['Do you can swim?', 'Can you swim?', 'Can you to swim?'], answer: 1, explain: 'Can + sujeto + verbo.' },
    { type: 'mc', q: '"Can you dance?" — No.', options: ["No, I can't.", "No, I don't.", 'No, I cannot dance it.'], answer: 0, explain: "No, I can't." },
    { type: 'fill', q: 'I ___ drive. I never learned. (negativa contraída)', answers: ["can't", 'cant'], explain: "can't." },
    { type: 'fill', q: 'My daughter can ___ a bike. (montar)', answers: ['ride'], explain: 'ride a bike.' },
    { type: 'fix', q: 'Corrige: "He can plays the piano."', answers: ['He can play the piano', 'He can play the piano.'], explain: 'can + verbo base.' },
    { type: 'order', words: ['you', 'Can', 'guitar', 'play', 'the'], answer: 'Can you play the guitar', explain: 'Can + you + verbo…' },
    { type: 'match', pairs: [['swim', 'nadar'], ['drive', 'manejar'], ['cook', 'cocinar'], ['dance', 'bailar']], explain: 'Habilidades.' },
    { type: 'translate', dir: 'es-en', q: 'No sé cantar para nada.', answers: ["I can't sing at all", 'I cannot sing at all'], explain: "can't … at all." },
    { type: 'speak', say: "I can speak Spanish, but I can't speak Chinese.", es: 'Hablo español, pero no hablo chino.' }
  ],
  test: [
    { type: 'mc', q: '"Sé nadar":', options: ['I know swim.', 'I can swim.', 'I can to swim.'], answer: 1, explain: 'saber + verbo = can.' },
    { type: 'mc', q: 'Forma escrita completa de can\'t:', options: ['can not', 'cannot', 'cant not'], answer: 1, explain: 'cannot, en una palabra.' },
    { type: 'mc', q: '"Can he cook?" — Sí.', options: ['Yes, he can.', 'Yes, he cans.', 'Yes, he does.'], answer: 0, explain: 'Yes, he can.' },
    { type: 'mc', q: '___ they speak English?', options: ['Do', 'Can', 'Are'], answer: 1, explain: 'Can they…?' },
    { type: 'listen', say: "No, I can't.", options: ["No, I can't.", 'No, I can.', 'No, I could.'], answer: 0, explain: "can't con t final." },
    { type: 'fill', q: 'I can cook ___ little. (un poco)', answers: ['a'], explain: 'a little.' },
    { type: 'fill', q: 'We ___ swim. We take lessons every week. (afirmativa)', answers: ['can'], explain: 'can.' },
    { type: 'fix', q: 'Corrige: "Do you can help me?"', answers: ['Can you help me?', 'Can you help me'], explain: 'Sin do.' },
    { type: 'translate', dir: 'es-en', q: '¿Sabes manejar?', answers: ['Can you drive?', 'Can you drive'], explain: 'Can you drive?' },
    { type: 'translate', dir: 'en-es', q: 'She can play the piano.', answers: ['Ella sabe tocar el piano', 'Ella puede tocar el piano', 'Ella toca el piano'], explain: 'can = sabe / puede.' }
  ],
  summary: {
    rules: ['can + verbo base, igual para todas las personas.', "Negativa: can't / cannot.", "Pregunta: Can you…? → Yes, I can. / No, I can't.", 'Sin do, sin to, sin -s.'],
    avoid: ['"Do you can…?"', '"He cans" / "can to".', '"I know swim".'],
    remember: 'can lo hace todo solo: afirma, niega y pregunta.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Can', url: 'https://dictionary.cambridge.org/grammar/british-grammar/can' },
    { name: 'Oxford Learner\'s Dictionaries — can (modal verb)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/can_1' }
  ],
  verification: 'Forma y usos de can contrastados con Cambridge Grammar y Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
