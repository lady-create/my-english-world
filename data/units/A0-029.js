export default {
  id: 'A0-029',
  objective: 'Responder preguntas de TO BE con respuestas cortas (Yes, I am. / No, she isn\'t.) y cerrar el módulo con la tabla completa de to be.',
  learn: ['Respuestas cortas afirmativas y negativas.', 'Por qué "Yes" solo suena seco y "Yes, I am" suena natural.', "Que en la afirmativa corta no se contrae (Yes, it is).", 'Repaso: afirmativa, negativa y pregunta de to be.'],
  realLife: 'En inglés es muy común responder con el pronombre y el verbo, no solo con yes o no: "Are you tired?" — "Yes, I am." Suena más completo y cortés.',
  prereq: ['A0-028 TO BE: Questions'],
  sections: [
    { type: 'grammar', title: '1. Respuestas cortas', html: `
<table class="t"><tr><th>Pregunta</th><th>Sí</th><th>No</th></tr>
<tr><td>Are you…?</td><td>Yes, I am.</td><td>No, I'm not.</td></tr>
<tr><td>Is he…?</td><td>Yes, he is.</td><td>No, he isn't. / No, he's not.</td></tr>
<tr><td>Is she…?</td><td>Yes, she is.</td><td>No, she isn't.</td></tr>
<tr><td>Is it…?</td><td>Yes, it is.</td><td>No, it isn't.</td></tr>
<tr><td>Are they…?</td><td>Yes, they are.</td><td>No, they aren't.</td></tr>
<tr><td>Are you (plural)…?</td><td>Yes, we are.</td><td>No, we aren't.</td></tr></table>
<p><b>Fíjate:</b> si te preguntan con <b>you</b>, respondes con <b>I</b> (o <b>we</b> si hablas por un grupo).</p>` },
    { type: 'grammar', title: '2. Reglas de oro', html: `
<ul><li>En la afirmativa corta <b>no se contrae</b>: <i>Yes, I am.</i> (no "Yes, I'm"), <i>Yes, it is.</i> (no "Yes, it's").</li>
<li>En la negativa sí se contrae: <i>No, it isn't.</i></li>
<li>Se usa el <b>pronombre</b>, no el nombre: "Is Tom here?" — "Yes, <b>he</b> is."</li>
<li>Responder solo "Yes." o "No." es correcto pero puede sonar seco. Con la respuesta corta suenas más natural.</li></ul>` },
    { type: 'grammar', title: '3. Repaso del módulo: to be en presente', html: `
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I'm happy.</td><td>I'm not happy.</td><td>Am I happy?</td></tr>
<tr><td>You're right.</td><td>You aren't right.</td><td>Are you right?</td></tr>
<tr><td>She's at home.</td><td>She isn't at home.</td><td>Is she at home?</td></tr>
<tr><td>It's cold.</td><td>It isn't cold.</td><td>Is it cold?</td></tr>
<tr><td>We're ready.</td><td>We aren't ready.</td><td>Are we ready?</td></tr>
<tr><td>They're here.</td><td>They aren't here.</td><td>Are they here?</td></tr></table>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'yes', es: 'sí', sounds: 'ies', ipa: 'jɛs', ex: 'Yes, I am.', exEs: 'Sí (lo soy / lo estoy).', notes: 'Informal: yeah /jɛə/ o /jæ/.' },
      { en: 'no', es: 'no', sounds: 'nóu', ipa: 'noʊ', ex: "No, I'm not.", exEs: 'No.', notes: 'Diptongo /oʊ/, no una o española pura.' },
      { en: 'of course', es: 'por supuesto, claro', sounds: 'ov KÓRS', ipa: 'əv ˈkɔrs', ex: 'Are you ready? — Of course!', exEs: '¿Estás lista? — ¡Claro!', notes: '' },
      { en: 'maybe', es: 'quizás, tal vez', sounds: 'MÉI-bi', ipa: 'ˈmeɪbi', ex: 'Is it far? — Maybe.', exEs: '¿Está lejos? — Tal vez.', notes: '' },
      { en: 'I think so', es: 'creo que sí', sounds: 'ai zink sou (z española)', ipa: 'aɪ ˈθɪŋk soʊ', ex: 'Is the store open? — I think so.', exEs: '¿Está abierta la tienda? — Creo que sí.', notes: '' },
      { en: "I don't think so", es: 'creo que no', sounds: 'ai dount zink sou', ipa: 'aɪ ˈdoʊnt ˈθɪŋk soʊ', ex: "Is he at home? — I don't think so.", exEs: '¿Está en casa? — Creo que no.', notes: 'Se dice así, no "I think no".' },
      { en: "I don't know", es: 'no sé', sounds: 'ai dount NÓU', ipa: 'aɪ ˌdoʊnt ˈnoʊ', ex: "Is she married? — I don't know.", exEs: '¿Está casada? — No sé.', notes: 'La k de know no suena.' }
    ] },
    { type: 'pron', title: '5. Acento en la respuesta corta', html: `<p>En la respuesta corta afirmativa, el verbo final va <b>acentuado y completo</b>: <i>Yes, I AM.</i> /æm/ (no la forma débil /əm/). En la negativa, el acento cae en la negación: <i>No, it ISN'T.</i></p>`,
      items: [{ en: 'Yes, I am.', ipa: 'jɛs aɪ ˈæm' }, { en: "No, I'm not.", ipa: 'noʊ aɪm ˈnɑt' }, { en: 'Yes, it is.', ipa: 'jɛs ɪt ˈɪz' }, { en: "No, they aren't.", ipa: 'noʊ ðeɪ ˈɑrnt' }] },
    { type: 'secrets', items: [
      { t: '"I think no" no existe', d: "Para decir \"creo que no\" se usa I don't think so. Y para \"espero que sí / que no\": I hope so / I hope not." },
      { t: 'Yes, I am: énfasis', d: 'Como el verbo final va acentuado, la respuesta corta es una forma natural de afirmar con convicción.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en la recepción', lines: [
      { who: 'Receptionist', en: 'Are you Jordan?', es: '¿Es usted Jordan?' },
      { who: 'Jordan', en: 'Yes, I am.', es: 'Sí, soy yo.' },
      { who: 'Receptionist', en: 'Is this your first visit?', es: '¿Es su primera visita?' },
      { who: 'Jordan', en: "No, it isn't. It's my second.", es: 'No. Es la segunda.' },
      { who: 'Receptionist', en: 'Is Dr. Lee your doctor?', es: '¿El Dr. Lee es su médico?' },
      { who: 'Jordan', en: 'Yes, he is.', es: 'Sí.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Are you tired?" — Sí:', options: ["Yes, I'm.", 'Yes, I am.', 'Yes, you are.'], answer: 1, explain: 'Yes, I am (sin contraer).' },
    { type: 'mc', q: '"Is Tom here?" — No:', options: ["No, Tom isn't.", "No, he isn't.", "No, he aren't."], answer: 1, explain: 'Pronombre: he.' },
    { type: 'mc', q: '"Are they students?" — Sí:', options: ['Yes, they are.', "Yes, they're.", 'Yes, are they.'], answer: 0, explain: 'Yes, they are.' },
    { type: 'match', pairs: [['Is it cold?', "No, it isn't."], ['Are you ready?', 'Yes, I am.'], ['Is she busy?', 'Yes, she is.'], ['Are we late?', "No, we aren't."]], explain: 'Respuestas cortas.' },
    { type: 'listen', say: "No, I don't think so", options: ["No, I don't think so", "No, I don't think", 'No, I think no'], answer: 0, explain: "I don't think so = creo que no." },
    { type: 'fill', q: '"Is your mother a teacher?" — "Yes, she ___."', answers: ['is'], explain: 'Yes, she is.' },
    { type: 'speak', say: "Are you a student? Yes, I am. Are you tired? No, I'm not.", es: '¿Eres estudiante? Sí. ¿Estás cansada? No.' }
  ],
  test: [
    { type: 'mc', q: '"Is it far?" — Sí:', options: ["Yes, it's.", 'Yes, it is.', 'Yes, is it.'], answer: 1, explain: 'Sin contraer.' },
    { type: 'mc', q: '"Are you and Ana sisters?" — No:', options: ["No, we aren't.", "No, you aren't.", "No, they aren't."], answer: 0, explain: 'you (plural, incluyéndote) → we.' },
    { type: 'mc', q: '"Is the bank open?" — No:', options: ["No, it isn't.", "No, the bank isn't.", "No, it aren't."], answer: 0, explain: 'Pronombre it.' },
    { type: 'mc', q: '"Creo que no" →', options: ['I think no.', "I don't think so.", 'I no think.'], answer: 1, explain: "I don't think so." },
    { type: 'mc', q: '"Am I late?" — No:', options: ["No, you aren't.", "No, I'm not.", "No, you isn't."], answer: 0, explain: 'Te preguntan por I → respondes con you.' },
    { type: 'listen', say: 'Yes, she is', options: ['Yes, she is', 'Yes, he is', "Yes, she's"], answer: 0, explain: 'Yes, she is.' },
    { type: 'listen', say: "No, they aren't", options: ["No, they aren't", 'No, they are', "No, there aren't"], answer: 0, explain: "No, they aren't." },
    { type: 'fill', q: '"Are you from Peru?" — "Yes, I ___."', answers: ['am'], explain: 'Yes, I am.' },
    { type: 'fill', q: '"Is Ana married?" — "No, she ___." (forma con n\'t)', answers: ["isn't"], explain: "No, she isn't." },
    { type: 'translate', dir: 'en-es', q: "I don't know.", answers: ['No sé', 'No sé.', 'No lo sé', 'No lo sé.', 'No se', 'No lo se'], explain: "I don't know = no sé." }
  ],
  summary: {
    rules: ['Yes, + pronombre + am/is/are.', "No, + pronombre + 'm not / isn't / aren't.", 'Afirmativa corta sin contracción.', 'you en la pregunta → I/we en la respuesta.'],
    avoid: ["\"Yes, I'm\" / \"Yes, it's\".", 'Repetir el nombre en vez del pronombre.', '"I think no".'],
    remember: 'Pregunta con to be → respuesta con el mismo verbo: Are you…? — Yes, I am.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Respuestas cortas y restricción de contracción final estándar. Transcripciones según la convención americana estándar; pendientes de contraste palabra por palabra.'
};
