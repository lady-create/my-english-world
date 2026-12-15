export default {
  id: 'A0-075',
  objective: 'Reconocer y producir la entonación básica del inglés: descendente en afirmaciones y preguntas Wh-, ascendente en preguntas de sí/no, y la de listas y opciones.',
  learn: ['↘ Afirmaciones y órdenes.', '↘ Preguntas Wh- (What, Where…).', '↗ Preguntas de sí/no.', 'Listas: ↗ ↗ ↘.', 'Elecciones: A↗ or B↘?', 'Que son tendencias, no reglas fijas.'],
  realLife: 'La entonación transmite si preguntas, afirmas o terminaste de hablar. Una entonación plana puede sonar aburrida o brusca aunque las palabras sean correctas.',
  prereq: ['A0-074 Which and Whose'],
  sections: [
    { type: 'grammar', title: '1. Los patrones básicos', html: `
<table class="t"><tr><th>Tipo</th><th>Patrón</th><th>Ejemplo</th></tr>
<tr><td>Afirmación</td><td>↘ baja</td><td>I'm from Peru.↘</td></tr>
<tr><td>Pregunta Wh-</td><td>↘ baja (normalmente)</td><td>Where are you from?↘</td></tr>
<tr><td>Pregunta sí/no</td><td>↗ sube</td><td>Are you from Peru?↗</td></tr>
<tr><td>Lista</td><td>↗ ↗ ↘</td><td>I like tea↗, coffee↗, and juice.↘</td></tr>
<tr><td>Elección cerrada</td><td>↗ … ↘</td><td>Tea↗ or coffee?↘</td></tr></table>` },
    { type: 'grammar', title: '2. Excepciones útiles', html: `
<ul><li>Una pregunta Wh- con <b>↗</b> puede sonar más amable o pedir repetición: <i>What's your name?↗</i> (= ¿perdón, cómo dijiste?).</li>
<li>Una afirmación con <b>↗</b> suena a pregunta o duda: <i>You're from Peru?↗</i> (sorpresa).</li></ul>
<p>Estas son <b>tendencias</b> del inglés general americano y británico; hay variación entre hablantes y regiones.</p>` },
    { type: 'vocab', title: '3. Frases para practicar', items: [
      { en: "I'm from Peru.", es: 'Soy de Perú.', sounds: '↘', ipa: 'aɪm frəm pəˈru', ex: "I'm from Peru.", exEs: 'Afirmación ↘', notes: '' },
      { en: 'Are you a student?', es: '¿Eres estudiante?', sounds: '↗', ipa: 'ɑr ju ə ˈstudənt', ex: 'Are you a student?', exEs: 'Sí/no ↗', notes: '' },
      { en: 'What time is it?', es: '¿Qué hora es?', sounds: '↘', ipa: 'ˌwʌt ˈtaɪm ɪz ɪt', ex: 'What time is it?', exEs: 'Wh- ↘', notes: '' },
      { en: 'Red, blue, and green.', es: 'Rojo, azul y verde.', sounds: '↗ ↗ ↘', ipa: 'ˈrɛd ˈblu ən ˈɡrin', ex: 'Red, blue, and green.', exEs: 'Lista', notes: '' },
      { en: 'Tea or coffee?', es: '¿Té o café?', sounds: '↗ ↘', ipa: 'ˈti ɔr ˈkɔfi', ex: 'Tea or coffee?', exEs: 'Elección', notes: '' },
      { en: 'Sit down, please.', es: 'Siéntate, por favor.', sounds: '↘', ipa: 'ˌsɪt ˈdaʊn pliz', ex: 'Sit down, please.', exEs: 'Orden ↘', notes: '' }
    ] },
    { type: 'pron', title: '4. Escucha y dibuja la flecha', html: `<p>Escucha cada frase. Dibuja con la mano una flecha hacia arriba o abajo al final. Luego repite exagerando el movimiento. Ojo: las voces sintéticas del navegador no siempre reproducen bien la entonación; si puedes, compáralo con audio de hablantes reales (series, podcasts).</p>`,
      items: [{ en: 'Are you OK?', ipa: 'ɑr ju ˌoʊˈkeɪ' }, { en: 'Where are you?', ipa: 'ˌwɛr ər ˈju' }, { en: 'Tea or coffee?', ipa: 'ˈti ɔr ˈkɔfi' }] },
    { type: 'secrets', items: [
      { t: 'Uptalk', d: 'Algunos hablantes jóvenes suben la voz al final de afirmaciones ("uptalk"). No es incorrecto, pero en contextos formales puede sonar inseguro.' },
      { t: 'Español vs inglés', d: 'En español también subimos en preguntas de sí/no, pero el inglés tiene un rango de tono más amplio: exagera un poco más de lo que te parece natural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una cafetería', lines: [
      { who: 'Barista', en: 'Hi! What can I get you?↘', es: '¡Hola! ¿Qué te sirvo?' },
      { who: 'Jordan', en: 'A coffee, please.↘', es: 'Un café, por favor.' },
      { who: 'Barista', en: 'Hot↗ or iced?↘', es: '¿Caliente o helado?' },
      { who: 'Jordan', en: 'Hot. Is it big?↗', es: 'Caliente. ¿Es grande?' },
      { who: 'Barista', en: 'Small↗, medium↗, or large?↘', es: '¿Pequeño, mediano o grande?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Are you tired?" termina normalmente…', options: ['↗ subiendo', '↘ bajando'], answer: 0, explain: 'Sí/no ↗.' },
    { type: 'mc', q: '"Where do you live?" termina normalmente…', options: ['↗', '↘'], answer: 1, explain: 'Wh- ↘.' },
    { type: 'mc', q: '"I\'m a teacher." termina…', options: ['↗', '↘'], answer: 1, explain: 'Afirmación ↘.' },
    { type: 'mc', q: 'En "Tea or coffee?", la voz baja en…', options: ['tea', 'coffee'], answer: 1, explain: 'La última opción ↘.' },
    { type: 'mc', q: '"You\'re from Peru?↗" expresa…', options: ['una afirmación neutra', 'sorpresa o duda'], answer: 1, explain: 'Afirmación con ↗.' },
    { type: 'listen', say: 'Are you a student?', options: ['Pregunta sí/no', 'Pregunta Wh-', 'Afirmación'], answer: 0, explain: 'Are you…? sí/no.' },
    { type: 'speak', say: 'I like tea, coffee, and juice.', es: 'Me gustan el té, el café y el jugo. (↗ ↗ ↘)' }
  ],
  test: [
    { type: 'mc', q: '"Is it far?" →', options: ['↗', '↘'], answer: 0, explain: 'Sí/no.' },
    { type: 'mc', q: '"What\'s your name?" (pregunta normal) →', options: ['↗', '↘'], answer: 1, explain: 'Wh-.' },
    { type: 'mc', q: 'En una lista "red, blue, and green", la voz baja en…', options: ['red', 'blue', 'green'], answer: 2, explain: 'Último elemento.' },
    { type: 'mc', q: '"Sit down, please." →', options: ['↗', '↘'], answer: 1, explain: 'Orden ↘.' },
    { type: 'mc', q: 'Una pregunta Wh- con ↗ puede sonar…', options: ['más amable o como "¿perdón?"', 'agresiva siempre'], answer: 0, explain: 'Más amable / pedir repetición.' },
    { type: 'mc', q: 'Los patrones de entonación son…', options: ['reglas sin excepción', 'tendencias generales'], answer: 1, explain: 'Tendencias.' },
    { type: 'listen', say: 'Where are you from?', options: ['Pregunta sí/no', 'Pregunta Wh-', 'Afirmación'], answer: 1, explain: 'Where…' },
    { type: 'listen', say: "I'm from Peru.", options: ['Pregunta sí/no', 'Pregunta Wh-', 'Afirmación'], answer: 2, explain: 'Afirmación.' },
    { type: 'listen', say: 'Hot or iced?', options: ['Elección', 'Lista', 'Afirmación'], answer: 0, explain: 'Elección.' },
    { type: 'mc', q: '"Small, medium, or large?" es…', options: ['una lista-elección: ↗ ↗ ↘', 'todo ↗'], answer: 0, explain: '↗ ↗ ↘.' }
  ],
  summary: { rules: ['Afirmaciones y Wh-: ↘.', 'Sí/no: ↗.', 'Listas y elecciones: ↗ … ↘.'], avoid: ['Hablar con tono totalmente plano.'], remember: 'Exagera un poco: el inglés usa más rango de tono que el español.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Patrones de entonación presentados como tendencias generales, según la descripción habitual en manuales de pronunciación; no se consultó un manual concreto en esta sesión. Las voces sintéticas pueden no reproducir la entonación con fidelidad.'
};
