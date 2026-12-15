export default {
  id: 'A1-022',
  objective: 'Escribir correctamente la forma -ing de cualquier verbo: work → working, make → making, run → running, lie → lying.',
  learn: [
    'La regla general: verbo + -ing.',
    'La e final muda desaparece (make → making), pero ee, ye y oe se quedan (see → seeing).',
    'Cuándo se dobla la consonante final (sit → sitting, begin → beginning).',
    'El caso especial -ie → -ying (lie → lying, die → dying).'
  ],
  realLife: 'La forma -ing aparece en el Present Continuous, en los gustos (I love cooking), en go + -ing y en muchos tiempos que verás más adelante. Escribirla bien es básico.',
  prereq: ['A1-021 Present Continuous: Form'],
  sections: [
    { type: 'grammar', title: '1. Las cuatro reglas', html: `
<table class="t"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td><b>1. General:</b> + ing</td><td>work → working · eat → eating · play → playing · study → studying</td></tr>
<tr><td><b>2. e final muda:</b> quita la e + ing</td><td>make → making · write → writing · dance → dancing · have → having</td></tr>
<tr><td><b>3. CVC:</b> consonante–vocal–consonante al final de una sílaba acentuada → dobla la última consonante</td><td>sit → sitting · run → running · stop → stopping · swim → swimming · begin → beginning</td></tr>
<tr><td><b>4. -ie</b> → y + ing</td><td>lie → lying · die → dying · tie → tying</td></tr></table>` },
    { type: 'grammar', title: '2. Detalles y excepciones', html: `
<ul><li><b>No se quita la e</b> en <i>ee</i>, <i>ye</i>, <i>oe</i>: <i>see → seeing</i>, <i>agree → agreeing</i>, <i>dye → dyeing</i>. Tampoco en <i>be → being</i>.</li>
<li><b>Nunca se dobla</b> w, x ni y: <i>snow → snowing</i>, <i>fix → fixing</i>, <i>play → playing</i>.</li>
<li><b>Dos vocales antes de la consonante:</b> no se dobla: <i>eat → eating</i>, <i>rain → raining</i>, <i>cook → cooking</i>.</li>
<li><b>Dos sílabas con acento en la primera:</b> no se dobla en inglés americano: <i>visit → visiting</i>, <i>open → opening</i>, <i>listen → listening</i>. Con acento en la última sí: <i>beGIN → beginning</i>, <i>preFER → preferring</i>.</li>
<li><b>travel:</b> EE. UU. <i>traveling</i>; Reino Unido <i>travelling</i>.</li>
<li><b>y final:</b> se queda siempre: <i>study → studying</i>, <i>try → trying</i> (a diferencia de la -s: studies).</li></ul>
<p><b>¿Por qué doblar?</b> Para mantener la vocal corta. <i>hoping</i> (de hope, esperar) tiene /oʊ/; <i>hopping</i> (de hop, saltar) tiene /ɑ/. Una letra cambia la palabra.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'making', es: 'haciendo, preparando', sounds: 'MÉIking', ipa: 'ˈmeɪkɪŋ', ex: "I'm making a cake.", exEs: 'Estoy haciendo una torta.', notes: 'make → making (sin e).' },
      { en: 'writing', es: 'escribiendo', sounds: 'RÁI-ting', ipa: 'ˈraɪtɪŋ', ex: "She's writing an email.", exEs: 'Ella está escribiendo un correo.', notes: 'Una sola t: write → writing.' },
      { en: 'sitting', es: 'sentado, sentándose', sounds: 'SÍ-ting', ipa: 'ˈsɪtɪŋ', ex: "He's sitting next to me.", exEs: 'Él está sentado a mi lado.', notes: 'sit → sitting (doble t). En inglés "estar sentado" se dice be sitting.' },
      { en: 'running', es: 'corriendo', sounds: 'RÁning', ipa: 'ˈrʌnɪŋ', ex: 'The kids are running in the park.', exEs: 'Los niños están corriendo en el parque.', notes: 'run → running.' },
      { en: 'stopping', es: 'parando, deteniéndose', sounds: 'STÓping', ipa: 'ˈstɑpɪŋ', ex: 'The bus is stopping.', exEs: 'El bus está parando.', notes: 'stop → stopping.' },
      { en: 'beginning', es: 'empezando', sounds: 'bi-GUÍ-ning', ipa: 'bɪˈɡɪnɪŋ', ex: 'The movie is beginning.', exEs: 'La película está empezando.', notes: 'Acento en GIN → doble n.' },
      { en: 'lying', es: 'mintiendo; acostado', sounds: 'LÁI-ing', ipa: 'ˈlaɪɪŋ', ex: "He's lying on the sofa.", exEs: 'Él está echado en el sofá.', notes: 'lie → lying. lie = mentir o estar echado.' },
      { en: 'seeing', es: 'viendo; saliendo con', sounds: 'SÍ-ing', ipa: 'ˈsiɪŋ', ex: "I'm seeing the doctor tomorrow.", exEs: 'Voy a ver al médico mañana.', notes: 'see → seeing (ee no pierde la e).' },
      { en: 'visiting', es: 'visitando', sounds: 'VÍ-zi-ting', ipa: 'ˈvɪzɪtɪŋ', ex: "We're visiting my aunt this week.", exEs: 'Esta semana estamos visitando a mi tía.', notes: 'Acento en la primera sílaba → no se dobla.' },
      { en: 'snowing', es: 'nevando', sounds: 'SNÓU-ing', ipa: 'ˈsnoʊɪŋ', ex: "It's snowing in New York.", exEs: 'Está nevando en Nueva York.', notes: 'La w nunca se dobla.' }
    ] },
    { type: 'pron', title: '4. Pares que cambian con una letra', html: `<p>La consonante doble mantiene la vocal corta. Escucha la diferencia.</p>`,
      items: [{ en: 'hoping, hopping', ipa: 'ˈhoʊpɪŋ · ˈhɑpɪŋ' }, { en: 'writing, sitting', ipa: 'ˈraɪtɪŋ · ˈsɪtɪŋ' }, { en: 'dining, dinning', ipa: 'ˈdaɪnɪŋ · ˈdɪnɪŋ' }, { en: 'lying, dying', ipa: 'ˈlaɪɪŋ · ˈdaɪɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'Truco CVC', d: 'Lee las tres últimas letras: ¿consonante–vocal–consonante y la sílaba lleva acento? Dobla. run (r-u-n) → running. rain (a-i-n, dos vocales) → raining.' },
      { t: 'Correctores automáticos', d: 'Tu teléfono corrige muchos de estos errores, pero en exámenes escritos y formularios no tendrás ayuda. Memoriza los diez verbos más comunes: getting, putting, sitting, running, swimming, shopping, stopping, making, writing, having.' },
      { t: 'Británico vs. americano', d: 'La única diferencia frecuente es la l: traveling/travelling, canceling/cancelling. Elige una variedad y sé coherente.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: videollamada familiar', lines: [
      { who: 'Grandma', en: 'What are the kids doing?', es: '¿Qué están haciendo los niños?' },
      { who: 'You', en: "Leo is swimming in the pool and Mia is writing a story.", es: 'Leo está nadando en la piscina y Mia está escribiendo un cuento.' },
      { who: 'Grandma', en: 'And Tom?', es: '¿Y Tom?' },
      { who: 'You', en: "He's lying on the sofa. He says he's tired!", es: 'Está echado en el sofá. ¡Dice que está cansado!' },
      { who: 'Grandma', en: "Ha! And you? What are you making? It smells great!", es: '¡Ja! ¿Y tú? ¿Qué estás preparando? ¡Huele delicioso!' },
      { who: 'You', en: "I'm making a cake for your visit!", es: '¡Estoy haciendo una torta para tu visita!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'make + ing =', options: ['makeing', 'making', 'makking'], answer: 1, explain: 'e muda fuera.' },
    { type: 'mc', q: 'sit + ing =', options: ['siting', 'sitting', 'siteing'], answer: 1, explain: 'CVC → doble t.' },
    { type: 'mc', q: 'lie + ing =', options: ['lieing', 'lying', 'liing'], answer: 1, explain: '-ie → -ying.' },
    { type: 'mc', q: 'see + ing =', options: ['seing', 'seeing', 'seeeing'], answer: 1, explain: 'ee se queda.' },
    { type: 'fill', q: 'swim → ___', answers: ['swimming'], explain: 'Doble m.' },
    { type: 'fill', q: 'write → ___', answers: ['writing'], explain: 'Sin e, una t.' },
    { type: 'fill', q: 'study → ___', answers: ['studying'], explain: 'La y se queda.' },
    { type: 'fill', q: 'rain → ___', answers: ['raining'], explain: 'Dos vocales: no se dobla.' },
    { type: 'match', pairs: [['stop', 'stopping'], ['dance', 'dancing'], ['die', 'dying'], ['fix', 'fixing']], explain: 'Las cuatro reglas.' },
    { type: 'fix', q: 'Corrige: "The movie is begining."', answers: ['The movie is beginning', 'The movie is beginning.'], explain: 'beGIN → beginning.' }
  ],
  test: [
    { type: 'mc', q: 'run + ing =', options: ['runing', 'running', 'runeing'], answer: 1, explain: 'running.' },
    { type: 'mc', q: 'have + ing =', options: ['haveing', 'having', 'havving'], answer: 1, explain: 'having.' },
    { type: 'mc', q: 'play + ing =', options: ['plaing', 'playing', 'playying'], answer: 1, explain: 'y nunca se dobla.' },
    { type: 'mc', q: 'visit + ing =', options: ['visitting', 'visiting', 'visiteing'], answer: 1, explain: 'Acento en VI- → no se dobla.' },
    { type: 'mc', q: 'snow + ing =', options: ['snowwing', 'snowing', 'snoing'], answer: 1, explain: 'w no se dobla.' },
    { type: 'fill', q: 'get → ___', answers: ['getting'], explain: 'getting.' },
    { type: 'fill', q: 'tie → ___', answers: ['tying'], explain: 'tying.' },
    { type: 'fill', q: 'agree → ___', answers: ['agreeing'], explain: 'ee se queda.' },
    { type: 'fix', q: 'Corrige: "She is writting an email."', answers: ['She is writing an email', "She's writing an email"], explain: 'write → writing (una t).' },
    { type: 'fix', q: 'Corrige: "The kids are swiming."', answers: ['The kids are swimming', 'The kids are swimming.'], explain: 'swimming.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy haciendo una torta.', answers: ["I'm making a cake", 'I am making a cake'], explain: 'making.' }
  ],
  summary: {
    rules: ['General: + ing.', 'e muda → fuera (make → making); ee/ye/oe y be se quedan.', 'CVC acentuado → doble consonante (run → running).', '-ie → -ying (lie → lying). La y final se queda (study → studying).'],
    avoid: ['"writting", "makeing", "swiming".', 'Doblar w, x, y.', '"lieing".'],
    remember: 'CVC + acento = doble.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Spelling: -ing forms', url: 'https://dictionary.cambridge.org/grammar/british-grammar/spelling' },
    { name: 'British Council LearnEnglish — Present continuous (spelling)', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-continuous' }
  ],
  verification: 'Reglas ortográficas contrastadas con Cambridge (ortografía) y British Council, con la variante americana señalada. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
