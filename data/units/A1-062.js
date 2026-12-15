export default {
  id: 'A1-062',
  objective: "Distinguir can de can't al escuchar y pronunciarlos de forma que nadie los confunda, usando el acento de frase y la vocal.",
  learn: [
    'En afirmativa, can es débil: /kən/ ("kn"), y el acento cae en el verbo.',
    "En negativa, can't es fuerte: /kænt/, con acento propio, y el verbo también lleva acento.",
    'La t final de can\'t a menudo casi no se oye: el oído debe fijarse en la vocal y el ritmo.',
    'En respuestas cortas y con énfasis, can también es fuerte: /kæn/.'
  ],
  realLife: "Confundir can y can't cambia el mensaje al revés (\"sé manejar\" / \"no sé manejar\"). Es una de las confusiones más frecuentes en entrevistas y llamadas.",
  prereq: ['A1-059 Weak Forms: of, a, and', "A1-061 Can and Can't: Ability"],
  sections: [
    { type: 'text', title: '1. El truco está en la vocal y el ritmo', html: `
<table class="t"><tr><th>Frase</th><th>Cómo suena</th><th>Pista</th></tr>
<tr><td>I <b>can</b> swim.</td><td>ai kn SWÍM — /aɪ kən ˈswɪm/</td><td>can casi desaparece; solo SWIM es fuerte.</td></tr>
<tr><td>I <b>can't</b> swim.</td><td>ai KÆNT SWÍM — /aɪ ˈkænt ˈswɪm/</td><td>dos golpes fuertes: CAN'T y SWIM.</td></tr></table>
<p>Regla de oro: <b>si oyes "kn" rápido y relajado → can. Si oyes una "a" abierta y larga con fuerza → can't.</b></p>
<p>La <b>t</b> final de <i>can't</i> muchas veces no se suelta (sobre todo antes de consonante): <i>I can't go</i> suena "ai KÆN' GÓU". Por eso la t no es una pista fiable; la vocal y el acento sí.</p>` },
    { type: 'text', title: '2. Cuándo can es fuerte', html: `
<ul>
<li><b>Al final</b> (respuestas cortas): <i>Yes, I <b>can</b>.</i> /kæn/</li>
<li><b>Con énfasis</b> (contradecir): <i>You can't swim. — I <b>CAN</b> swim!</i></li>
<li><b>En preguntas</b> al inicio es normalmente débil: <i>Can you help?</i> /kən ju ˈhɛlp/</li>
</ul>
<p><b>Inglés británico:</b> can't suena /kɑːnt/ ("KAANT"), con vocal larga y diferente, así que se distingue más fácil. En inglés americano es /kænt/ y la diferencia es el acento.</p>` },
    { type: 'vocab', title: '3. Frases para practicar el contraste', items: [
      { en: 'I can come.', es: 'Puedo venir.', sounds: 'ai kn KÓM', ipa: 'aɪ kən ˈkʌm', ex: 'I can come at six.', exEs: 'Puedo venir a las seis.', notes: 'can débil.' },
      { en: "I can't come.", es: 'No puedo venir.', sounds: 'ai KÆNT KÓM', ipa: 'aɪ ˈkænt ˈkʌm', ex: "Sorry, I can't come tonight.", exEs: 'Lo siento, no puedo venir esta noche.', notes: "can't fuerte." },
      { en: 'She can drive.', es: 'Ella sabe manejar.', sounds: 'shi kn DRÁIV', ipa: 'ʃi kən ˈdraɪv', ex: 'She can drive us home.', exEs: 'Ella nos puede llevar a casa.', notes: 'Acento en DRIVE.' },
      { en: "She can't drive.", es: 'Ella no sabe manejar.', sounds: 'shi KÆNT DRÁIV', ipa: 'ʃi ˈkænt ˈdraɪv', ex: "She can't drive yet.", exEs: 'Ella todavía no sabe manejar.', notes: 'Dos acentos.' },
      { en: 'We can help.', es: 'Podemos ayudar.', sounds: 'wi kn JÉLP', ipa: 'wi kən ˈhɛlp', ex: 'We can help you.', exEs: 'Podemos ayudarte.', notes: 'can débil.' },
      { en: "We can't help.", es: 'No podemos ayudar.', sounds: 'wi KÆNT JÉLP', ipa: 'wi ˈkænt ˈhɛlp', ex: "We can't help it.", exEs: 'No lo podemos evitar.', notes: "can't help it = no poder evitarlo." },
      { en: 'Can you hear me?', es: '¿Me escuchas?', sounds: 'kn yu JÍR mi', ipa: 'kən ju ˈhɪr mi', ex: 'Can you hear me now?', exEs: '¿Me escuchas ahora?', notes: 'Clásico en videollamadas.' },
      { en: "I can't hear you.", es: 'No te escucho.', sounds: 'ai KÆNT JÍR yu', ipa: 'aɪ ˈkænt ˈhɪr ju', ex: "Sorry, I can't hear you.", exEs: 'Perdón, no te escucho.', notes: 'Muy útil por teléfono.' },
      { en: 'Yes, I can.', es: 'Sí, puedo / sí sé.', sounds: 'yes ai KÆN', ipa: 'ˈjɛs aɪ ˈkæn', ex: 'Can you swim? — Yes, I can.', exEs: '¿Sabes nadar? — Sí.', notes: 'Al final: fuerte.' },
      { en: 'I can see it.', es: 'Lo veo.', sounds: 'ai kn SÍ it', ipa: 'aɪ kən ˈsi ɪt', ex: 'I can see the ocean!', exEs: '¡Veo el mar!', notes: 'Con see/hear se usa mucho can.' },
      { en: "I can't wait!", es: '¡No puedo esperar! / ¡Qué ganas!', sounds: 'ai KÆNT WÉIT', ipa: 'aɪ ˈkænt ˈweɪt', ex: "Our trip is next week. I can't wait!", exEs: 'El viaje es la próxima semana. ¡Qué ganas!', notes: 'Expresión de entusiasmo.' },
      { en: "I can't believe it!", es: '¡No lo puedo creer!', sounds: 'ai KÆNT bi-LÍV it', ipa: 'aɪ ˈkænt bɪˈliv ɪt', ex: "You won? I can't believe it!", exEs: '¿Ganaste? ¡No lo puedo creer!', notes: 'Sorpresa.' }
    ] },
    { type: 'pron', title: '4. Pares mínimos de frase', html: `<p>Escucha cada par varias veces. Fíjate en cuántos golpes fuertes tiene cada frase: uno (can) o dos (can't).</p>`,
      items: [{ en: 'I can dance.', ipa: 'aɪ kən ˈdæns' }, { en: "I can't dance.", ipa: 'aɪ ˈkænt ˈdæns' }, { en: 'He can cook.', ipa: 'hi kən ˈkʊk' }, { en: "He can't cook.", ipa: 'hi ˈkænt ˈkʊk' }, { en: 'Yes, I can.', ipa: 'ˈjɛs aɪ ˈkæn' }] },
    { type: 'secrets', items: [
      { t: 'Cuando dudes, pregunta', d: "Si no estás seguro de lo que oíste: \"Sorry, can or can't?\" Es totalmente normal, incluso entre nativos." },
      { t: 'Al hablar tú, exagera', d: "Para que no te malinterpreten, di can't con mucha fuerza o usa cannot: \"I cannot come\". En contextos importantes, es más claro." },
      { t: 'El patrón musical', d: 'Afirmativa: ta-ta-TAM (I can SWIM). Negativa: ta-TAM-TAM (I CAN\'T SWIM). Golpea la mesa para sentir el ritmo.' },
      { t: "I can't wait / I can't believe it", d: 'Dos expresiones que los nativos usan a diario. Ahora ya sabes que el CAN\'T suena fuerte en ambas.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: videollamada', lines: [
      { who: 'Ana', en: 'Hi! Can you hear me?', es: '¡Hola! ¿Me escuchas?' },
      { who: 'You', en: "Yes, I can. But I can't see you.", es: 'Sí. Pero no te veo.' },
      { who: 'Ana', en: 'Oh, sorry. Can you see me now?', es: 'Ay, perdón. ¿Me ves ahora?' },
      { who: 'You', en: 'Yes! Now I can see you.', es: '¡Sí! Ahora te veo.' },
      { who: 'Ana', en: "Great. So, I can't come on Friday, but I can come on Saturday.", es: 'Genial. Entonces, el viernes no puedo ir, pero el sábado sí puedo.' },
      { who: 'You', en: "Sorry, can or can't on Friday?", es: 'Perdón, ¿puedes o no puedes el viernes?' },
      { who: 'Ana', en: "I CAN'T on Friday. Saturday is OK.", es: 'El viernes NO puedo. El sábado está bien.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'I can swim.', options: ['I can swim.', "I can't swim."], answer: 0, explain: 'Un solo golpe fuerte: SWIM → can.' },
    { type: 'listen', say: "She can't drive.", options: ['She can drive.', "She can't drive."], answer: 1, explain: "Dos golpes fuertes → can't." },
    { type: 'listen', say: 'We can help.', options: ['We can help.', "We can't help."], answer: 0, explain: 'can débil /kən/.' },
    { type: 'listen', say: "He can't cook.", options: ['He can cook.', "He can't cook."], answer: 1, explain: "can't fuerte /kænt/." },
    { type: 'mc', q: 'En "I can swim", ¿qué palabra lleva el acento?', options: ['I', 'can', 'swim'], answer: 2, explain: 'El verbo principal.' },
    { type: 'mc', q: 'En "Yes, I can", can suena…', options: ['débil /kən/', 'fuerte /kæn/'], answer: 1, explain: 'Al final → fuerte.' },
    { type: 'mc', q: 'La pista más fiable para reconocer can\'t es…', options: ['la t final', 'la vocal abierta y el acento fuerte', 'el sujeto'], answer: 1, explain: 'La t a menudo no se suelta.' },
    { type: 'match', pairs: [["I can't wait!", '¡Qué ganas!'], ["I can't believe it!", '¡No lo puedo creer!'], ['Can you hear me?', '¿Me escuchas?'], ["I can't hear you.", 'No te escucho.']], explain: 'Expresiones frecuentes.' },
    { type: 'listen-type', say: "I can't come tonight.", answers: ["I can't come tonight", 'I cannot come tonight'], explain: "can't fuerte." },
    { type: 'speak', say: "I can cook, but I can't dance.", es: 'Contrasta: can débil, can\'t fuerte.' }
  ],
  test: [
    { type: 'listen', say: 'I can dance.', options: ['I can dance.', "I can't dance."], answer: 0, explain: 'can débil.' },
    { type: 'listen', say: "I can't come.", options: ['I can come.', "I can't come."], answer: 1, explain: "can't fuerte." },
    { type: 'listen', say: 'They can play the piano.', options: ['They can play the piano.', "They can't play the piano."], answer: 0, explain: 'can débil.' },
    { type: 'listen', say: "You can't park here.", options: ['You can park here.', "You can't park here."], answer: 1, explain: "can't fuerte." },
    { type: 'listen', say: 'Can you hear me?', options: ['Can you hear me?', "Can't you hear me?"], answer: 0, explain: 'Can débil al inicio de la pregunta.' },
    { type: 'mc', q: 'Patrón rítmico de "I can\'t swim":', options: ['ta-ta-TAM', 'ta-TAM-TAM', 'TAM-ta-ta'], answer: 1, explain: "CAN'T y SWIM fuertes." },
    { type: 'mc', q: 'En inglés británico, can\'t suena…', options: ['/kænt/', '/kɑːnt/', '/kən/'], answer: 1, explain: 'Vocal larga /ɑː/.' },
    { type: 'mc', q: 'No entendiste si dijo can o can\'t. Dices…', options: ["Sorry, can or can't?", 'Repeat!', 'What can?'], answer: 0, explain: 'Pregunta directa y amable.' },
    { type: 'listen-type', say: 'She can speak French.', answers: ['She can speak French'], explain: 'can débil.' },
    { type: 'listen-type', say: "We can't wait!", answers: ["We can't wait", 'We cannot wait'], explain: "can't fuerte." }
  ],
  summary: {
    rules: ['can en medio = débil /kən/; el verbo lleva el acento.', "can't = fuerte /kænt/ + verbo fuerte (dos golpes).", 'Al final o con énfasis, can = /kæn/.', 'La t de can\'t a menudo no se oye.'],
    avoid: ["Fiarte solo de la t final.", 'Pronunciar can fuerte en afirmativas (suena a can\'t).', 'Quedarte con la duda: pregunta.'],
    remember: "Un golpe: can. Dos golpes: can't."
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — can (strong and weak forms)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/can_1' },
    { name: 'Cambridge Dictionary — Can', url: 'https://dictionary.cambridge.org/grammar/british-grammar/can' }
  ],
  verification: "Formas /kæn/, /kən/ y /kænt/ (NAmE) y /kɑːnt/ (BrE) según Oxford. Los ejercicios de escucha usan la voz del dispositivo, que no siempre reduce can como un hablante nativo; por eso la unidad entrena también la vocal y el número de acentos."
};
