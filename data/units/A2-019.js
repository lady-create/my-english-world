export default {
  id: 'A2-019',
  objective: 'Escribir un relato breve (80–120 palabras) en pasado con título, escena, problema y final, usando Past Simple, Past Continuous, used to, secuenciadores y conectores.',
  learn: ['Planificar antes de escribir (5 preguntas: quién, dónde, cuándo, qué pasó, cómo terminó).', 'Empezar con una escena atractiva.', 'Variar conectores y secuenciadores.', 'Revisar con una lista de control.'],
  realLife: 'Escribir una historia corta es una tarea típica de exámenes A2 y un excelente ejercicio para consolidar los tiempos pasados.',
  prereq: ['A2-018 Describing a Trip'],
  sections: [
    { type: 'text', title: '1. Planifica en 5 preguntas', html: `
<ol><li><b>Who?</b> ¿Quién es el protagonista?</li>
<li><b>Where and when?</b> ¿Dónde y cuándo pasó?</li>
<li><b>What was happening?</b> La escena (Past Continuous).</li>
<li><b>What happened?</b> El problema o la sorpresa (Past Simple).</li>
<li><b>How did it end?</b> El final y cómo se sintió.</li></ol>` },
    { type: 'text', title: '2. Relato modelo', html: `
<div class="card inner"><p><b>The Lost Wallet</b></p>
<p>Last summer, I was traveling by bus from Lima to Arequipa. It was late at night and most people were sleeping. When we stopped at a small town, I got off to buy a coffee. A few minutes later, I realized that my wallet wasn't in my pocket! I was very worried because my money and my ID were in it. I looked everywhere, but I didn't find it. Then an old man came to me with a smile. He had my wallet in his hand! It was on the floor of the café. In the end, I bought him a coffee to say thank you.</p></div>
<p class="muted">110 palabras. Fíjate en la escena (was traveling, were sleeping), los hechos (stopped, got off, realized), los conectores (when, because, but) y los secuenciadores (A few minutes later, Then, In the end).</p>` },
    { type: 'vocab', title: '3. Frases útiles para relatos', items: [
      { en: 'a few minutes later', es: 'unos minutos después', sounds: 'a fiu MÍ-nets LÉI-ter', ipa: 'ə ˈfju ˈmɪnəts ˈleɪt̬ər', ex: 'A few minutes later, the bus left.', exEs: 'Unos minutos después, el bus se fue.', notes: '' },
      { en: 'realize', es: 'darse cuenta', sounds: 'RÍ-a-laiz', ipa: 'ˈriəˌlaɪz', ex: 'I realized I was lost.', exEs: 'Me di cuenta de que estaba perdida.', notes: 'Falso amigo: no es "realizar". RU: realise.' },
      { en: 'get off (the bus)', es: 'bajarse (del bus)', sounds: 'get OF', ipa: 'ˌɡɛt ˈɔf', ex: 'I got off at the next stop.', exEs: 'Me bajé en la siguiente parada.', notes: 'Subirse: get on.' },
      { en: 'worried', es: 'preocupado/a', sounds: 'UÉ-rid', ipa: 'ˈwərid', ex: 'I was very worried.', exEs: 'Estaba muy preocupada.', notes: '' },
      { en: 'to say thank you', es: 'para dar las gracias', sounds: 'tu sei ZÆNK yu', ipa: 'tə ˈseɪ ˈθæŋk ju', ex: 'I bought him a coffee to say thank you.', exEs: 'Le invité un café para darle las gracias.', notes: 'to + verbo = para.' }
    ] },
    { type: 'secrets', items: [
      { t: '"Para" + verbo = to', d: 'Error frecuente: "for say thank you". Para expresar finalidad con un verbo usa to: to say, to buy, to learn.' },
      { t: 'Escribe, descansa, revisa', d: 'Después de escribir, espera unos minutos y lee tu texto en voz alta. Los errores se notan más al oído.' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Relato modelo: ¿A dónde viajaba?', options: ['a Arequipa', 'a Cusco', 'a Lima'], answer: 0, explain: 'from Lima to Arequipa.' },
    { type: 'mc', local: true, q: 'Relato modelo: ¿Dónde estaba la billetera?', options: ['en el bus', 'en el piso del café', 'en su bolsillo'], answer: 1, explain: 'on the floor of the café.' },
    { type: 'mc', q: '"realize" significa…', options: ['realizar', 'darse cuenta'], answer: 1, explain: 'Falso amigo.' },
    { type: 'fill', q: 'I went to the store ___ buy milk. (para)', answers: ['to'], explain: 'to + verbo.' },
    { type: 'fill', q: 'I got ___ the bus at the last stop. (bajarse)', answers: ['off'], explain: 'get off.' },
    { type: 'write', q: 'Escribe un relato breve (80–120 palabras) con título. Usa al menos: 2 verbos en Past Continuous, 5 en Past Simple, 3 secuenciadores y 2 conectores (because, so, but, when).', model: "The Lost Wallet. Last summer, I was traveling by bus from Lima to Arequipa. It was late at night and most people were sleeping. When we stopped at a small town, I got off to buy a coffee. A few minutes later, I realized that my wallet wasn't in my pocket! I was very worried because my money and my ID were in it. Then an old man came to me with my wallet in his hand. In the end, I bought him a coffee to say thank you.", checklist: ['¿Título?', '¿Escena con Past Continuous?', '¿Al menos 5 verbos en Past Simple (revisa los irregulares)?', '¿3 secuenciadores?', '¿because / so / but / when?', '¿Final con sentimiento?', '¿80–120 palabras?'] }
  ],
  test: [
    { type: 'mc', local: true, q: 'Relato modelo: ¿Qué hacía la mayoría de pasajeros?', options: ['Dormía.', 'Comía.'], answer: 0, explain: 'were sleeping.' },
    { type: 'mc', local: true, q: 'Relato modelo: ¿Cómo agradeció al señor?', options: ['Le dio dinero.', 'Le invitó un café.'], answer: 1, explain: 'bought him a coffee.' },
    { type: 'mc', q: 'Para la escena de un relato usas…', options: ['Past Continuous', 'used to', 'Present Simple'], answer: 0, explain: 'Escena.' },
    { type: 'mc', q: '"Me di cuenta de que…" →', options: ['I realized that…', 'I made real that…'], answer: 0, explain: 'realize.' },
    { type: 'mc', q: '"Subirse al bus" →', options: ['get on the bus', 'get off the bus'], answer: 0, explain: 'get on.' },
    { type: 'fill', q: 'I was ___ because I couldn\'t find my keys. (preocupado)', answers: ['worried'], explain: 'worried.' },
    { type: 'fill', q: 'A few minutes ___, the police arrived.', answers: ['later'], explain: 'later.' },
    { type: 'fix', q: 'Corrige: "I called her for say sorry."', answers: ['I called her to say sorry'], explain: 'to + verbo.' },
    { type: 'fix', q: 'Corrige: "While I walked home, I was seeing a cat."', answers: ['While I was walking home, I saw a cat', 'While I was walking home I saw a cat'], explain: 'Larga: Past Continuous; corta: Past Simple.' },
    { type: 'translate', dir: 'es-en', q: 'Al final, todo salió bien.', answers: ['In the end, everything was fine', 'In the end everything was fine', 'In the end, everything was OK', 'In the end, everything went well', 'In the end everything went well'], explain: 'In the end.' }
  ],
  summary: { rules: ['Planifica: quién, dónde, cuándo, qué pasó, final.', 'Escena (Past Continuous) + hechos (Past Simple).', 'Secuenciadores y conectores.'], avoid: ['for + verbo (para).', 'Todo en presente.'], remember: 'Lee tu relato en voz alta antes de terminar.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Relato original escrito para esta unidad. "realize" como falso amigo y "get on/off" son usos estándar no contrastados con una entrada concreta en esta sesión. IPA según la clave de Oxford.'
};
