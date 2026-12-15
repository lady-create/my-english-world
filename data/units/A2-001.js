export default {
  id: 'A2-001',
  objective: 'Hablar del pasado con el verbo to be: was y were en afirmativa, negativa (wasn\'t, weren\'t), preguntas y respuestas cortas.',
  learn: ['was con I, he, she, it; were con you, we, they.', 'Negativas: wasn\'t / weren\'t.', 'Preguntas: Was she…? Were you…?', 'Pronunciación fuerte y débil de was y were.'],
  realLife: 'Es lo primero que necesitas para contar cómo estuvo tu día, dónde estabas o cómo fue un viaje: "It was great!", "We were in Cusco".',
  prereq: ['Nivel A1 completo (presente simple y continuo, can, there is/are)'],
  sections: [
    { type: 'text', title: '1. Del presente al pasado', html: `
<p>En A0 y A1 aprendiste <b>am / is / are</b>. En pasado solo hay <b>dos formas</b>:</p>
<table><tr><th>Presente</th><th>Pasado</th><th>Español</th></tr>
<tr><td>I am</td><td>I <b>was</b></td><td>yo era / estaba / fui / estuve</td></tr>
<tr><td>he / she / it is</td><td>he / she / it <b>was</b></td><td>él / ella era / estaba…</td></tr>
<tr><td>you / we / they are</td><td>you / we / they <b>were</b></td><td>tú / ustedes / nosotros / ellos eran / estaban…</td></tr></table>
<p>Una sola forma inglesa cubre <b>ser y estar</b>, y también lo que en español distinguimos como imperfecto (era/estaba) y pretérito (fue/estuvo).</p>` },
    { type: 'grammar', title: '2. Negativas, preguntas y respuestas cortas', html: `
<table><tr><th>Negativa</th><th>Pregunta</th><th>Respuesta corta</th></tr>
<tr><td>I <b>wasn't</b> (was not) at home.</td><td><b>Was</b> she tired?</td><td>Yes, she was. / No, she wasn't.</td></tr>
<tr><td>They <b>weren't</b> (were not) late.</td><td><b>Were</b> you at work?</td><td>Yes, I was. / No, I wasn't.</td></tr></table>
<p>Con palabra interrogativa: <b>Where were</b> you yesterday? <b>How was</b> the party?</p>
<p>Ojo: a "Were <b>you</b>…?" se responde con <b>I was</b> si es una persona.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'was', es: 'era / estaba / fue / estuvo (I, he, she, it)', sounds: 'uas (débil: uəs)', ipa: 'wʌz', ex: 'It was a great day.', exEs: 'Fue un gran día.', notes: 'Forma débil /wəz/ cuando no lleva énfasis.' },
      { en: 'were', es: 'eras / estábamos / fueron… (you, we, they)', sounds: 'uer', ipa: 'wər', ex: 'We were at the beach.', exEs: 'Estábamos en la playa.', notes: 'Una sola sílaba.' },
      { en: "wasn't", es: 'no era / no estaba', sounds: 'UÁ-sent', ipa: 'ˈwʌzənt', ex: "The food wasn't bad.", exEs: 'La comida no estaba mal.', notes: '' },
      { en: "weren't", es: 'no eran / no estaban', sounds: 'uernt', ipa: 'wərnt', ex: "They weren't at home.", exEs: 'No estaban en casa.', notes: 'Una sola sílaba en inglés americano.' },
      { en: 'yesterday', es: 'ayer', sounds: 'YÉS-ter-dei', ipa: 'ˈjɛstərˌdeɪ', ex: 'I was tired yesterday.', exEs: 'Ayer estaba cansada.', notes: '' },
      { en: 'last night', es: 'anoche', sounds: 'læst NAIT', ipa: 'ˌlæst ˈnaɪt', ex: 'Where were you last night?', exEs: '¿Dónde estabas anoche?', notes: 'Sin "the".' }
    ] },
    { type: 'pron', title: '4. Forma fuerte y débil', html: `<p>En medio de la frase, <b>was</b> suele sonar débil /wəz/. Al final o con énfasis suena fuerte /wʌz/: <i>Yes, it was.</i></p>`,
      items: [{ en: 'It was cold.', ipa: 'ɪt wəz ˈkoʊld' }, { en: 'Yes, it was.', ipa: 'ˈjɛs ɪt ˈwʌz' }, { en: 'We were late.', ipa: 'wi wər ˈleɪt' }, { en: 'How was it?', ipa: 'ˈhaʊ wəz ɪt' }] },
    { type: 'secrets', items: [
      { t: 'Ser y estar en una palabra', d: 'Como en presente, was/were traducen ser y estar. El contexto decide: "She was a doctor" (era médica) / "She was tired" (estaba cansada).' },
      { t: 'Nacer = to be born', d: 'En inglés "nacer" se dice con to be: I was born in 1995 (nací en 1995). Nunca "I born".' }
    ] },
    { type: 'dialogue', title: '5. ¿Qué tal el fin de semana?', lines: [
      { who: 'Mia', en: 'How was your weekend?', es: '¿Qué tal tu fin de semana?' },
      { who: 'Jordan', en: 'It was great! I was in Paracas with my cousins.', es: '¡Estuvo genial! Estuve en Paracas con mis primos.' },
      { who: 'Mia', en: 'Was the weather nice?', es: '¿Hizo buen tiempo?' },
      { who: 'Jordan', en: "Yes, it was. But the hotel wasn't very clean.", es: 'Sí. Pero el hotel no estaba muy limpio.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'They ___ at the party.', options: ['was', 'were'], answer: 1, explain: 'they → were.' },
    { type: 'mc', q: 'My mother ___ a teacher.', options: ['was', 'were'], answer: 0, explain: 'she → was.' },
    { type: 'fill', q: 'I ___ at home yesterday. (negativa, contracción)', answers: ["wasn't"], explain: "I wasn't." },
    { type: 'fill', q: '___ you tired last night?', answers: ['Were'], explain: 'Were you…?' },
    { type: 'fill', q: 'Was the movie good? — Yes, it ___.', answers: ['was'], explain: 'Respuesta corta.' },
    { type: 'translate', dir: 'es-en', q: 'Nací en Lima.', answers: ['I was born in Lima'], explain: 'to be born.' },
    { type: 'listen', say: 'We were late.', options: ['We were late.', 'We are late.', 'We was late.'], answer: 0, explain: 'were.' }
  ],
  test: [
    { type: 'mc', q: 'It ___ very hot yesterday.', options: ['was', 'were', 'is'], answer: 0, explain: 'it → was.' },
    { type: 'mc', q: 'We ___ in Cusco last year.', options: ['was', 'were'], answer: 1, explain: 'we → were.' },
    { type: 'mc', q: 'Negativa de "You were right":', options: ["You wasn't right.", "You weren't right.", "You didn't right."], answer: 1, explain: "weren't." },
    { type: 'mc', q: '"Were you at school?" — respuesta afirmativa:', options: ['Yes, I was.', 'Yes, I were.', 'Yes, you were.'], answer: 0, explain: 'I was.' },
    { type: 'mc', q: '"Nací en 2001" →', options: ['I born in 2001.', 'I was born in 2001.', 'I am born in 2001.'], answer: 1, explain: 'was born.' },
    { type: 'fill', q: 'Where ___ your parents last week?', answers: ['were'], explain: 'parents → were.' },
    { type: 'fill', q: 'How ___ the exam? — Easy!', answers: ['was'], explain: 'the exam → was.' },
    { type: 'fix', q: 'Corrige: "The children was happy."', answers: ['The children were happy'], explain: 'children es plural.' },
    { type: 'order', words: ['you', 'Where', 'were', 'yesterday'], answer: 'Where were you yesterday', explain: 'Wh- + were + you.' },
    { type: 'translate', dir: 'es-en', q: 'El hotel no estaba limpio.', answers: ["The hotel wasn't clean", 'The hotel was not clean'], explain: "wasn't." }
  ],
  summary: { rules: ['I/he/she/it → was; you/we/they → were.', "Negativa: wasn't / weren't.", 'Pregunta: Was/Were + sujeto.', 'Nacer = to be born.'], avoid: ['They was…', 'I born…'], remember: 'Dos formas para todo el pasado de to be.' },
  sources: [
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' },
    { name: 'British Council LearnEnglish — Irregular verbs (be: was/were/been)', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/irregular-verbs' }
  ],
  verification: 'Formas was/were contrastadas con la lista de verbos irregulares del British Council. Formas fuertes y débiles y demás IPA según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
