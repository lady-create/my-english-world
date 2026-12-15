export default {
  id: 'A1-016',
  objective: 'Expresar gustos y aversiones con like, love, enjoy, don\'t mind, don\'t like y hate seguidos de un verbo en -ing.',
  learn: [
    'La escala de gustos: love > like > enjoy > don\'t mind > don\'t like > hate.',
    'Que después de estos verbos la actividad va en -ing: I love cooking.',
    'Que enjoy y don\'t mind solo admiten -ing (no "enjoy to cook").',
    'Reglas básicas de ortografía de -ing (dance → dancing, swim → swimming).'
  ],
  realLife: 'Hablar de lo que te gusta y lo que no es esencial para conocer gente, elegir planes y expresar opiniones.',
  prereq: ['A1-015 Free Time'],
  sections: [
    { type: 'text', title: '1. La escala de los gustos', html: `
<table class="t"><tr><th>Expresión</th><th>Español</th><th>Ejemplo</th></tr>
<tr><td>😍 <b>love</b></td><td>encantar</td><td>I love dancing.</td></tr>
<tr><td>🙂 <b>like</b></td><td>gustar</td><td>I like reading.</td></tr>
<tr><td>😊 <b>enjoy</b></td><td>disfrutar</td><td>I enjoy cooking.</td></tr>
<tr><td>😐 <b>don't mind</b></td><td>no me importa, no me molesta</td><td>I don't mind cleaning.</td></tr>
<tr><td>🙁 <b>don't like</b></td><td>no me gusta</td><td>I don't like running.</td></tr>
<tr><td>😖 <b>hate</b></td><td>odiar, detestar</td><td>I hate waiting.</td></tr></table>
<p><b>Ojo:</b> <i>hate</i> es fuerte, pero en inglés se usa con frecuencia para cosas cotidianas (<i>I hate Mondays</i>). <i>I don't like… very much</i> es la forma más suave.</p>` },
    { type: 'grammar', title: '2. Verbo + -ing', html: `
<p>Cuando lo que te gusta es una <b>actividad</b>, el segundo verbo va en <b>-ing</b> (funciona como un sustantivo: "el cocinar"):</p>
<p><i>I love <b>cooking</b>. She hates <b>waiting</b>. We enjoy <b>traveling</b>.</i></p>
<ul><li><b>like, love, hate</b> también aceptan <i>to</i> + verbo (<i>I like to cook</i>), sobre todo en inglés americano. Las dos formas son correctas para gustos generales.</li>
<li><b>enjoy</b> y <b>don't mind</b> solo admiten -ing: ✓ <i>I enjoy swimming</i> · ✗ <i>I enjoy to swim</i>.</li>
<li>Recuerda la -s: <i>She <b>loves</b> dancing.</i> <i>He <b>doesn't</b> like cooking.</i></li></ul>
<h3>Ortografía básica de -ing</h3>
<table class="t"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>General: + ing</td><td>read → reading, cook → cooking</td></tr>
<tr><td>e final muda: quita la e</td><td>dance → dancing, ride → riding</td></tr>
<tr><td>Una vocal + una consonante (sílaba acentuada): dobla la consonante</td><td>swim → swimming, run → running, shop → shopping</td></tr></table>
<p>(Verás todas las reglas en A1-022.)</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'love', es: 'encantar; amar', sounds: 'lav', ipa: 'lʌv', ex: 'I love dancing salsa.', exEs: 'Me encanta bailar salsa.', notes: 'Con actividades = encantar. /ʌ/ como una a corta.' },
      { en: 'enjoy', es: 'disfrutar', sounds: 'en-YÓI', ipa: 'ɪnˈdʒɔɪ', ex: 'We enjoy traveling.', exEs: 'Disfrutamos viajar.', notes: 'Solo + -ing o sustantivo. Enjoy! = ¡Que lo disfrutes!' },
      { en: "don't mind", es: 'no me importa, no me molesta', sounds: 'dóunt MÁIND', ipa: 'doʊnt ˈmaɪnd', ex: "I don't mind washing the dishes.", exEs: 'No me molesta lavar los platos.', notes: 'Expresa que algo es aceptable, sin entusiasmo.' },
      { en: 'hate', es: 'odiar, detestar', sounds: 'jéit', ipa: 'heɪt', ex: 'I hate waiting in line.', exEs: 'Odio hacer cola.', notes: 'Muy usado para quejas cotidianas.' },
      { en: 'dancing', es: 'bailar (el baile)', sounds: 'DÁNsing', ipa: 'ˈdænsɪŋ', ex: 'She loves dancing.', exEs: 'A ella le encanta bailar.', notes: 'dance → dancing (sin e).' },
      { en: 'swimming', es: 'nadar (la natación)', sounds: 'SUÍming', ipa: 'ˈswɪmɪŋ', ex: 'My kids enjoy swimming.', exEs: 'Mis hijos disfrutan nadar.', notes: 'swim → swimming (doble m).' },
      { en: 'traveling', es: 'viajar (el viajar)', sounds: 'TRÁveling', ipa: 'ˈtrævəlɪŋ', ex: 'We love traveling.', exEs: 'Nos encanta viajar.', notes: 'EE. UU.: traveling (una l). Reino Unido: travelling (dos l).' },
      { en: 'waiting', es: 'esperar (el esperar)', sounds: 'UÉIting', ipa: 'ˈweɪtɪŋ', ex: 'He hates waiting.', exEs: 'Él odia esperar.', notes: 'En EE. UU. la t suena casi como r suave: "wei-ring".' },
      { en: 'getting up early', es: 'levantarse temprano', sounds: 'GUÉting ap ÉRli', ipa: 'ˈɡɛtɪŋ ʌp ˈɜrli', ex: "I don't like getting up early.", exEs: 'No me gusta levantarme temprano.', notes: 'get → getting (doble t).' },
      { en: 'singing', es: 'cantar (el canto)', sounds: 'SÍNGing', ipa: 'ˈsɪŋɪŋ', ex: 'I love singing in the shower.', exEs: 'Me encanta cantar en la ducha.', notes: 'ng = /ŋ/, sin g fuerte al final.' }
    ] },
    { type: 'pron', title: '4. La terminación -ing: /ɪŋ/', html: `<p>La terminación -ing suena /ɪŋ/: una i corta y una n que se forma atrás, en la garganta, <b>sin</b> pronunciar una g fuerte al final. Repite: "sing-ing", no "sin-guin".</p>`,
      items: [{ en: 'singing', ipa: 'ˈsɪŋɪŋ' }, { en: 'dancing', ipa: 'ˈdænsɪŋ' }, { en: 'I love cooking.', ipa: 'aɪ ˈlʌv ˈkʊkɪŋ' }, { en: 'He hates waiting.', ipa: 'hi ˈheɪts ˈweɪtɪŋ' }] },
    { type: 'secrets', items: [
      { t: '"Me gusta bailar" no es "I like dance"', d: 'Sin -ing, dance es el sustantivo "el baile" o el verbo base. Para la actividad di I like dancing o I like to dance.' },
      { t: 'Would like ≠ like', d: 'I like coffee = me gusta el café (en general). I\'d like a coffee = quisiera un café (ahora). Lo verás en A1-058.' },
      { t: 'I don\'t mind: la respuesta diplomática', d: 'Cuando te preguntan qué prefieres y te da igual: I don\'t mind. Es educado y muy frecuente.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planeando un fin de semana', lines: [
      { who: 'Lucy', en: "Let's do something this weekend! Do you like hiking?", es: '¡Hagamos algo este fin de semana! ¿Te gusta caminar por el campo?' },
      { who: 'You', en: "Not really. I don't like getting up early.", es: 'No mucho. No me gusta levantarme temprano.' },
      { who: 'Lucy', en: 'OK. What about dancing? There is a salsa class on Saturday.', es: 'Bueno. ¿Y bailar? Hay una clase de salsa el sábado.' },
      { who: 'You', en: 'I love dancing! And I enjoy meeting new people.', es: '¡Me encanta bailar! Y disfruto conocer gente nueva.' },
      { who: 'Lucy', en: 'Great. Can you drive? I hate taking the bus at night.', es: 'Genial. ¿Puedes manejar? Odio tomar el bus de noche.' },
      { who: 'You', en: "Sure, I don't mind driving.", es: 'Claro, no me molesta manejar.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I enjoy ___.', options: ['to swim', 'swimming', 'swim'], answer: 1, explain: 'enjoy + -ing.' },
    { type: 'mc', q: 'She loves ___.', options: ['danceing', 'dancing', 'dances'], answer: 1, explain: 'dance → dancing.' },
    { type: 'mc', q: '😐 "No me molesta" =', options: ["I don't like", "I don't mind", 'I hate'], answer: 1, explain: "don't mind." },
    { type: 'fill', q: 'I hate ___ (wait) in line.', answers: ['waiting'], explain: 'hate + waiting.' },
    { type: 'fill', q: 'My kids love ___ (swim).', answers: ['swimming', 'to swim'], explain: 'swim → swimming.' },
    { type: 'fill', q: 'He ___ (not / like) getting up early.', answers: ["doesn't like", 'does not like'], explain: "doesn't like." },
    { type: 'match', pairs: [['love', 'encantar'], ['enjoy', 'disfrutar'], ["don't mind", 'no molestar'], ['hate', 'odiar']], explain: 'Escala de gustos.' },
    { type: 'fix', q: 'Corrige: "We enjoy to travel."', answers: ['We enjoy traveling', 'We enjoy travelling'], explain: 'enjoy + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Me encanta cantar.', answers: ['I love singing', 'I love to sing'], explain: 'love + singing / to sing.' },
    { type: 'speak', say: "I love dancing. I enjoy cooking. I don't mind cleaning, but I hate waiting.", es: 'Me encanta bailar. Disfruto cocinar. No me molesta limpiar, pero odio esperar.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I like read.', 'I like reading.', 'I like to reading.'], answer: 1, explain: 'like + -ing (o like to read).' },
    { type: 'mc', q: '¿Cuál NO es correcta?', options: ['I love to cook.', 'I enjoy to cook.', 'I enjoy cooking.'], answer: 1, explain: 'enjoy no admite to.' },
    { type: 'mc', q: 'run + ing =', options: ['runing', 'running', 'runeing'], answer: 1, explain: 'Doble n: running.' },
    { type: 'mc', q: 'Ordena de más a menos: ', options: ["love, like, don't mind, hate", "like, love, hate, don't mind", "hate, love, like, don't mind"], answer: 0, explain: "love > like > don't mind > hate." },
    { type: 'fill', q: 'She ___ (love) singing.', answers: ['loves'], explain: 'she loves.' },
    { type: 'fill', q: "I don't mind ___ (drive).", answers: ['driving'], explain: 'drive → driving.' },
    { type: 'fix', q: 'Corrige: "He hate getting up early."', answers: ['He hates getting up early', 'He hates getting up early.'], explain: 'he hates.' },
    { type: 'listen', say: 'singing', options: ['sinking', 'singing', 'signing'], answer: 1, explain: 'singing /ˈsɪŋɪŋ/.' },
    { type: 'translate', dir: 'es-en', q: 'Odio esperar.', answers: ['I hate waiting', 'I hate to wait'], explain: 'hate + waiting.' },
    { type: 'translate', dir: 'en-es', q: 'We enjoy traveling.', answers: ['Disfrutamos viajar', 'Disfrutamos de viajar', 'Nos gusta viajar', 'Disfrutamos los viajes'], explain: 'enjoy + -ing.' }
  ],
  summary: {
    rules: ['love > like > enjoy > don\'t mind > don\'t like > hate.', 'Verbo de gusto + -ing: I love cooking.', 'like/love/hate también + to; enjoy/don\'t mind solo + -ing.', 'dance → dancing; swim → swimming.'],
    avoid: ['"I like dance" (es dancing).', '"I enjoy to swim".', '"danceing", "runing".'],
    remember: 'Actividad que te gusta = verbo en -ing.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Verb patterns: like, love, hate', url: 'https://dictionary.cambridge.org/grammar/british-grammar/like' },
    { name: 'British Council LearnEnglish — Verbs followed by -ing or infinitive', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/verbs-followed-ing-or-infinitive' }
  ],
  verification: 'Patrones verbales contrastados con Cambridge y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
