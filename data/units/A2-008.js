export default {
  id: 'A2-008',
  objective: 'Hacer y responder preguntas en Past Simple con did (sí/no y con palabras interrogativas), y preguntas con was/were.',
  learn: ['Did + sujeto + verbo base?', 'Respuestas cortas: Yes, I did. / No, I didn\'t.', 'Wh- + did + sujeto + verbo base?', 'Preguntas de sujeto sin did: Who called you?'],
  realLife: 'Preguntar a alguien por su fin de semana, un viaje o su día: "Did you have a good time? Where did you go?"',
  prereq: ["A2-007 Didn't: Negative"],
  sections: [
    { type: 'grammar', title: '1. Preguntas de sí/no', html: `
<p><b>Did + sujeto + verbo base…?</b></p>
<table><tr><th>Pregunta</th><th>Respuesta corta</th></tr>
<tr><td><b>Did</b> you <b>see</b> the game?</td><td>Yes, I <b>did</b>. / No, I <b>didn't</b>.</td></tr>
<tr><td><b>Did</b> she <b>call</b> you?</td><td>Yes, she <b>did</b>. / No, she <b>didn't</b>.</td></tr></table>
<p>Con to be: <b>Was</b> it expensive? — Yes, it was. / <b>Were</b> they there? — No, they weren't.</p>` },
    { type: 'grammar', title: '2. Preguntas con palabra interrogativa', html: `
<p><b>Wh- + did + sujeto + verbo base…?</b></p>
<ul><li><b>Where did</b> you <b>go</b>? — I went to Arequipa.</li>
<li><b>What did</b> you <b>eat</b>? — We ate rocoto relleno.</li>
<li><b>When did</b> she <b>arrive</b>? — She arrived on Monday.</li>
<li><b>How did</b> you <b>get</b> there? — By bus.</li></ul>
<p><b>Preguntas de sujeto:</b> si <i>who</i> o <i>what</i> es el sujeto, <b>no se usa did</b> y el verbo va en pasado: <b>Who called</b> you? (¿Quién te llamó?) / <b>What happened</b>? (¿Qué pasó?)</p>` },
    { type: 'vocab', title: '3. Preguntas útiles', items: [
      { en: 'What did you do?', es: '¿Qué hiciste?', sounds: 'uat did-yu DU', ipa: 'ˌwʌt dɪd jə ˈdu', ex: 'What did you do on the weekend?', exEs: '¿Qué hiciste el fin de semana?', notes: 'did you se une: /dɪdʒə/ en habla rápida.' },
      { en: 'Did you have a good time?', es: '¿Lo pasaste bien?', sounds: 'did yu jæv a gud TAIM', ipa: 'dɪd jə ˌhæv ə ˌɡʊd ˈtaɪm', ex: 'Did you have a good time at the party?', exEs: '¿Lo pasaste bien en la fiesta?', notes: '' },
      { en: 'What happened?', es: '¿Qué pasó?', sounds: 'uat JÆ-pend', ipa: 'ˌwʌt ˈhæpənd', ex: 'What happened to your phone?', exEs: '¿Qué le pasó a tu teléfono?', notes: 'Pregunta de sujeto: sin did.' },
      { en: 'How was it?', es: '¿Qué tal estuvo?', sounds: 'jau UAS it', ipa: 'ˈhaʊ wəz ɪt', ex: 'You went to Cusco? How was it?', exEs: '¿Fuiste a Cusco? ¿Qué tal estuvo?', notes: 'Con to be: sin did.' },
      { en: 'Who did you go with?', es: '¿Con quién fuiste?', sounds: 'ju did-yu GOU uiz', ipa: 'ˈhu dɪd jə ˈɡoʊ wɪð', ex: 'Who did you go with? — With my sister.', exEs: '¿Con quién fuiste? — Con mi hermana.', notes: 'La preposición va al final.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Did you → "didja"', d: 'En conversación rápida, "did you" suele sonar /dɪdʒə/. No hace falta que lo digas así, pero reconócelo al escuchar.' },
      { t: 'Preposición al final', d: 'En español "¿Con quién fuiste?" empieza con la preposición. En inglés lo natural es dejarla al final: Who did you go with?' }
    ] },
    { type: 'dialogue', title: '4. Lunes por la mañana', lines: [
      { who: 'Mia', en: 'Did you have a good weekend?', es: '¿Tuviste un buen fin de semana?' },
      { who: 'Jordan', en: 'Yes, I did! I went to a concert.', es: '¡Sí! Fui a un concierto.' },
      { who: 'Mia', en: 'Cool! Who did you go with?', es: '¡Genial! ¿Con quién fuiste?' },
      { who: 'Jordan', en: 'With my cousin. What did you do?', es: 'Con mi prima. ¿Qué hiciste tú?' },
      { who: 'Mia', en: "Nothing special. I stayed at home and studied.", es: 'Nada especial. Me quedé en casa y estudié.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: '___ you see the news?', answers: ['Did'], explain: 'Did + you.' },
    { type: 'fill', q: 'Did she call you? — No, she ___.', answers: ["didn't", 'did not'], explain: 'Respuesta corta.' },
    { type: 'fill', q: 'Where ___ you go on vacation?', answers: ['did'], explain: 'Where did…?' },
    { type: 'mc', q: '___ the hotel nice?', options: ['Did', 'Was'], answer: 1, explain: 'to be → Was.' },
    { type: 'mc', q: '¿Qué pasó? →', options: ['What did happen?', 'What happened?'], answer: 1, explain: 'Pregunta de sujeto.' },
    { type: 'order', words: ['did', 'What', 'eat', 'you'], answer: 'What did you eat', explain: 'Wh- + did + S + V.' },
    { type: 'speak', say: 'Did you have a good time? Where did you go?', es: '¿Lo pasaste bien? ¿A dónde fuiste?' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Did you went there?', 'Did you go there?', 'You went there?'], answer: 1, explain: 'Did + verbo base.' },
    { type: 'mc', q: '"Did they win?" — respuesta afirmativa:', options: ['Yes, they did.', 'Yes, they won.', 'Yes, they were.'], answer: 0, explain: 'Yes, they did.' },
    { type: 'mc', q: '¿Quién te ayudó? →', options: ['Who did help you?', 'Who helped you?'], answer: 1, explain: 'Pregunta de sujeto.' },
    { type: 'mc', q: '___ you tired?', options: ['Did', 'Were'], answer: 1, explain: 'to be.' },
    { type: 'fill', q: 'What time ___ the movie start?', answers: ['did'], explain: 'did + start.' },
    { type: 'fill', q: 'How ___ you get to the airport?', answers: ['did'], explain: 'How did…?' },
    { type: 'fix', q: 'Corrige: "Where you went?"', answers: ['Where did you go?', 'Where did you go'], explain: 'Where did + go.' },
    { type: 'fix', q: 'Corrige: "Did she bought a car?"', answers: ['Did she buy a car?', 'Did she buy a car'], explain: 'Forma base.' },
    { type: 'order', words: ['go', 'Who', 'with', 'you', 'did'], answer: 'Who did you go with', explain: 'Preposición al final.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué hiciste ayer?', answers: ['What did you do yesterday?', 'What did you do yesterday'], explain: 'What did you do…?' }
  ],
  summary: { rules: ['Did + S + verbo base?', 'Wh- + did + S + verbo base?', 'Preguntas de sujeto: sin did.', 'to be: Was/Were + S?'], avoid: ['Did you went…?', 'Where you went?'], remember: 'Responde corto: Yes, I did / No, I didn\'t.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras interrogativas estándar; no se consultó una gramática concreta en esta sesión. La reducción /dɪdʒə/ se presenta como fenómeno del habla rápida (palatalización), sin fuente citada. IPA según la clave de Oxford; pendiente de contraste.'
};
