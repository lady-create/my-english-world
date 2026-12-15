export default {
  id: 'A1-012',
  objective: 'Colocar los adverbios de frecuencia en el lugar correcto de la oración: antes del verbo principal, pero después de TO BE.',
  learn: [
    'La regla principal: sujeto + adverbio + verbo (I always work).',
    'La excepción de TO BE: sujeto + be + adverbio (I am always tired).',
    'La posición en preguntas y negativas (Do you often…? / I don\'t usually…).',
    'Qué adverbios pueden ir al inicio o al final de la frase.'
  ],
  realLife: 'La posición del adverbio es uno de los detalles que más delatan a un hispanohablante ("I go always…"). Dominarla hace que tu inglés suene mucho más natural.',
  prereq: ['A1-011 Adverbs of Frequency'],
  sections: [
    { type: 'grammar', title: '1. Regla principal: antes del verbo', html: `
<p>En español podemos decir "Voy siempre" o "Siempre voy". En inglés, el adverbio de frecuencia va <b>delante del verbo principal</b>:</p>
<table class="t"><tr><th>Sujeto</th><th>Adverbio</th><th>Verbo</th><th>Resto</th></tr>
<tr><td>I</td><td>always</td><td>go</td><td>to the gym on Mondays.</td></tr>
<tr><td>She</td><td>usually</td><td>takes</td><td>the bus.</td></tr>
<tr><td>We</td><td>never</td><td>eat</td><td>meat.</td></tr></table>
<p>✗ <i>I go always to the gym.</i> ✗ <i>She takes usually the bus.</i></p>
<p>Y no lo pongas entre el verbo y su objeto: ✗ <i>I drink always coffee</i> → ✓ <i>I always drink coffee.</i></p>` },
    { type: 'grammar', title: '2. Excepción: con TO BE, después', html: `
<p>Con <b>am / is / are</b> el adverbio va <b>detrás</b> del verbo:</p>
<table class="t"><tr><th>Sujeto</th><th>TO BE</th><th>Adverbio</th><th>Resto</th></tr>
<tr><td>I</td><td>am</td><td>always</td><td>tired on Fridays.</td></tr>
<tr><td>He</td><td>is</td><td>never</td><td>late.</td></tr>
<tr><td>They</td><td>are</td><td>usually</td><td>at home.</td></tr></table>
<p><b>Truco:</b> verbos "normales" → adverbio delante. TO BE → adverbio detrás. Repite: <i>I always <u>work</u></i> / <i>I <u>am</u> always busy.</i></p>
<h3>Preguntas y negativas</h3>
<ul><li>Pregunta: el adverbio va después del sujeto: <i>Do you <b>often</b> eat out?</i> · <i>Is she <b>always</b> late?</i></li>
<li>Negativa: después de don't/doesn't: <i>I don't <b>usually</b> work on Saturdays.</i></li></ul>
<h3>¿Y al principio o al final?</h3>
<p><i>sometimes</i> y <i>usually</i> también pueden ir al <b>inicio</b> (para dar énfasis): <i>Sometimes I work from home.</i> <i>Sometimes</i> puede ir incluso al final. <b>always</b> y <b>never</b> no van al principio en frases normales: ✗ <i>Always I…</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'tired', es: 'cansado, cansada', sounds: 'TÁIerd', ipa: 'ˈtaɪərd', ex: "I'm always tired on Fridays.", exEs: 'Siempre estoy cansada los viernes.', notes: 'Adjetivo → con TO BE → adverbio detrás de am.' },
      { en: 'late', es: 'tarde, con retraso', sounds: 'léit', ipa: 'leɪt', ex: 'He is never late.', exEs: 'Él nunca llega tarde.', notes: 'be late = llegar tarde. Por eso el adverbio va detrás de is.' },
      { en: 'early', es: 'temprano', sounds: 'ÉRli', ipa: 'ˈɜrli', ex: 'She usually gets up early.', exEs: 'Ella normalmente se levanta temprano.', notes: 'Vocal /ɜr/ como en work.' },
      { en: 'at home', es: 'en casa', sounds: 'at JÓUM', ipa: 'ət ˈhoʊm', ex: 'We are usually at home on Sundays.', exEs: 'Normalmente estamos en casa los domingos.', notes: 'at home = en casa; go home = ir a casa.' },
      { en: 'work from home', es: 'trabajar desde casa', sounds: 'uérk from JÓUM', ipa: 'wɜrk frəm ˈhoʊm', ex: 'Sometimes I work from home.', exEs: 'A veces trabajo desde casa.', notes: 'También se abrevia WFH en mensajes.' },
      { en: 'happy', es: 'feliz, contento', sounds: 'JÁpi', ipa: 'ˈhæpi', ex: 'My kids are always happy on vacation.', exEs: 'Mis hijos siempre están felices de vacaciones.', notes: '/æ/ abierta.' },
      { en: 'in a hurry', es: 'apurado, con prisa', sounds: 'in a JÉri', ipa: 'ɪn ə ˈhɜri', ex: "I'm often in a hurry in the morning.", exEs: 'A menudo estoy apurada en la mañana.', notes: 'be in a hurry = tener prisa.' },
      { en: 'forget', es: 'olvidar', sounds: 'for-GUÉT', ipa: 'fərˈɡɛt', ex: 'I sometimes forget my keys.', exEs: 'A veces olvido mis llaves.', notes: 'Acento en la segunda sílaba.' },
      { en: 'answer the phone', es: 'contestar el teléfono', sounds: 'ÁNser de FÓUN', ipa: 'ˈænsər ðə ˈfoʊn', ex: "He doesn't usually answer the phone.", exEs: 'Él no suele contestar el teléfono.', notes: 'La w de answer es muda.' },
      { en: 'traffic', es: 'tráfico', sounds: 'TRÁfik', ipa: 'ˈtræfɪk', ex: 'The traffic is always terrible at six.', exEs: 'El tráfico siempre es terrible a las seis.', notes: 'Incontable: no lleva -s ni a.' }
    ] },
    { type: 'pron', title: '4. Pronuncia las frases completas', html: `<p>El adverbio suele llevar un acento secundario. Repite estas frases fijándote en la posición.</p>`,
      items: [{ en: 'I always go to the gym.', ipa: 'aɪ ˈɔlweɪz ˈɡoʊ tə ðə ˈdʒɪm' }, { en: "I'm always tired.", ipa: 'aɪm ˈɔlweɪz ˈtaɪərd' }, { en: 'He is never late.', ipa: 'hi ɪz ˈnɛvər ˈleɪt' }, { en: 'Do you often eat out?', ipa: 'də jə ˈɔfən it ˈaʊt' }] },
    { type: 'secrets', items: [
      { t: 'El sándwich', d: 'Con verbos normales, el adverbio es el relleno entre sujeto y verbo: I [always] work. Con TO BE, el relleno va entre be y lo que sigue: I am [always] tired.' },
      { t: 'Con auxiliares y modales, también detrás', d: 'La regla de TO BE se extiende a can, will y otros auxiliares: I can never remember his name. Lo verás en niveles siguientes.' },
      { t: 'Truco para revisar', d: 'Busca en tu texto cada always/usually/never: si está justo detrás de un verbo que no sea be, muévelo delante.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: compañeros de trabajo', lines: [
      { who: 'Ben', en: 'Are you always this early?', es: '¿Siempre llegas tan temprano?' },
      { who: 'You', en: 'Yes, I usually get here at eight. The traffic is terrible after that.', es: 'Sí, normalmente llego a las ocho. El tráfico es terrible después.' },
      { who: 'Ben', en: "I'm always late on Mondays!", es: '¡Yo siempre llego tarde los lunes!' },
      { who: 'You', en: 'Do you often work from home?', es: '¿Trabajas desde casa a menudo?' },
      { who: 'Ben', en: "Sometimes. I don't usually come on Fridays.", es: 'A veces. No suelo venir los viernes.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I go always to the gym.', 'I always go to the gym.', 'Always I go to the gym.'], answer: 1, explain: 'Adverbio delante del verbo.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['He never is late.', 'He is never late.', 'Never he is late.'], answer: 1, explain: 'Con TO BE, detrás.' },
    { type: 'order', words: ['usually', 'She', 'takes', 'bus', 'the'], answer: 'She usually takes the bus', explain: 'Sujeto + adverbio + verbo.' },
    { type: 'order', words: ['always', "I'm", 'Fridays', 'tired', 'on'], answer: "I'm always tired on Fridays", explain: 'be + adverbio + adjetivo.' },
    { type: 'order', words: ['often', 'you', 'out', 'Do', 'eat'], answer: 'Do you often eat out', explain: 'Do + sujeto + adverbio + verbo.' },
    { type: 'fix', q: 'Corrige: "I drink always coffee."', answers: ['I always drink coffee', 'I always drink coffee.'], explain: 'Delante del verbo.' },
    { type: 'fix', q: 'Corrige: "They usually are at home."', answers: ['They are usually at home', "They're usually at home"], explain: 'Con TO BE, detrás.' },
    { type: 'mc', q: 'I don\'t ___ work on Saturdays.', options: ['usually', 'never', 'always not'], answer: 0, explain: "don't usually = no suelo." },
    { type: 'translate', dir: 'es-en', q: 'A veces olvido mis llaves.', answers: ['I sometimes forget my keys', 'Sometimes I forget my keys', 'Sometimes, I forget my keys'], explain: 'sometimes antes del verbo o al inicio.' },
    { type: 'speak', say: "I always get up early, but I'm always tired on Fridays.", es: 'Siempre me levanto temprano, pero siempre estoy cansada los viernes.' }
  ],
  test: [
    { type: 'mc', q: 'Con TO BE, el adverbio de frecuencia va…', options: ['antes de be', 'después de be', 'al final siempre'], answer: 1, explain: 'I am always…' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['She answers never the phone.', 'She never answers the phone.', 'She never answer the phone.'], answer: 1, explain: 'never + answers (con -s).' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Is he often late?', 'Is often he late?', 'Often is he late?'], answer: 0, explain: 'Be + sujeto + adverbio.' },
    { type: 'mc', q: '¿Cuál NO es correcta?', options: ['Sometimes I work from home.', 'I sometimes work from home.', 'Always I work from home.'], answer: 2, explain: 'always no va al inicio.' },
    { type: 'order', words: ['never', 'is', 'He', 'late'], answer: 'He is never late', explain: 'be + never.' },
    { type: 'order', words: ['gets', 'early', 'up', 'usually', 'She'], answer: 'She usually gets up early', explain: 'Adverbio delante del verbo.' },
    { type: 'fix', q: 'Corrige: "We go usually to the beach in summer."', answers: ['We usually go to the beach in summer', 'We usually go to the beach in the summer'], explain: 'usually go.' },
    { type: 'fix', q: 'Corrige: "I always am happy."', answers: ['I am always happy', "I'm always happy"], explain: 'am always.' },
    { type: 'translate', dir: 'es-en', q: 'Ella nunca llega tarde.', answers: ['She is never late', "She's never late", 'She never arrives late', 'She never comes late'], explain: 'be never late (o never arrives late).' },
    { type: 'translate', dir: 'es-en', q: 'Normalmente estamos en casa los domingos.', answers: ['We are usually at home on Sundays', "We're usually at home on Sundays", 'We are usually home on Sundays', "We're usually home on Sundays"], explain: 'are usually at home.' }
  ],
  summary: {
    rules: ['Sujeto + adverbio + verbo: I always work.', 'Sujeto + be + adverbio: I am always busy.', 'Pregunta: Do you often…? / Is she always…?', 'Negativa: I don\'t usually…'],
    avoid: ['"I go always".', '"I drink always coffee".', '"He never is late".', '"Always I…".'],
    remember: 'Verbo normal: adverbio delante. TO BE: adverbio detrás.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Adverbs: position', url: 'https://dictionary.cambridge.org/grammar/british-grammar/adverbs-and-adverb-phrases-position' },
    { name: 'British Council LearnEnglish — Adverbs of frequency', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/adverbs-frequency' }
  ],
  verification: 'Reglas de posición contrastadas con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
