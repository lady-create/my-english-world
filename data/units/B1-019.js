export default {
  id: 'B1-019',
  objective: 'Integrar todas las formas de futuro del módulo para planificar un evento: proponer, decidir, confirmar horarios, repartir tareas y escribir una invitación.',
  learn: [
    'Proponer: Shall we…? / How about…? / Why don\'t we…?',
    'Decidir y ofrecerse: I\'ll book the venue. Planes: We\'re having the party on the 20th.',
    'Horarios: The party starts at 7. Tareas terminadas: By Friday, I\'ll have sent the invitations.',
    'Certeza: It\'ll probably rain, so we\'re going to rent a tent.'
  ],
  realLife: 'Para organizar un cumpleaños, una reunión de trabajo o un viaje en grupo en inglés: desde la primera idea hasta la invitación escrita.',
  prereq: ['B1-015 Future Forms Review', 'B1-017 When, As Soon As (Future Time Clauses)', 'B1-018 Likely, Probably, Definitely', 'A2-028 Making Plans with Friends'],
  sections: [
    { type: 'grammar', title: '1. Lenguaje para planificar', html: `
<table class="t"><tr><th>Función</th><th>Expresiones</th></tr>
<tr><td>Proponer</td><td><i><b>Shall we</b> have it on Saturday? <b>How about</b> having it outside? <b>Why don't we</b> ask Lucía?</i></td></tr>
<tr><td>Ofrecerse / decidir</td><td><i>I'<b>ll</b> take care of the music. OK, I'<b>ll</b> call the restaurant.</i></td></tr>
<tr><td>Confirmar el plan</td><td><i>We'<b>re having</b> it at Rosa's place. Twenty people <b>are coming</b>.</i></td></tr>
<tr><td>Horarios</td><td><i>Doors <b>open</b> at 7. The food <b>arrives</b> at 8.</i></td></tr>
<tr><td>Plazos</td><td><i><b>By</b> Wednesday, I'<b>ll have ordered</b> the cake.</i></td></tr>
<tr><td>Probabilidad</td><td><i>Most people <b>will probably</b> come after work.</i></td></tr>
<tr><td>Condiciones de tiempo</td><td><i><b>As soon as</b> I <b>get</b> the list, I'<b>ll</b> send the invitations.</i></td></tr></table>` },
    { type: 'text', title: '2. Lectura: una invitación', html: `
<div class="card inner"><p><b>Subject: Surprise party for Carmen – Saturday 20th!</b></p>
<p>Hi everyone,</p>
<p>As you know, Carmen is retiring next month after 30 years at the school, so we're having a surprise party for her on Saturday the 20th. It starts at 7 p.m. at the Garden Café on Avenida Larco. Please don't arrive late – Carmen's daughter is bringing her at 7:30!</p>
<p>Diego will take care of the music, and I'm going to order the cake. By Thursday, I'll have collected the money for the present, so please send me 20 soles as soon as you can.</p>
<p>The café is partly outdoors, and it will probably be cold, so bring a jacket.</p>
<p>Please reply by Wednesday so I can confirm numbers with the café.</p>
<p>I'm really looking forward to seeing you all there!</p>
<p>Best,<br>Paola</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'venue', es: 'local, lugar del evento', sounds: 'VÉ-nyu', ipa: 'ˈvɛnju', ex: "I'll book the venue.", exEs: 'Yo reservo el local.', notes: '' },
      { en: 'Shall we…?', es: '¿… (nosotros)?, ¿qué tal si…?', sounds: 'shæl UÍ', ipa: 'ʃəl ˈwi', ex: 'Shall we meet at seven?', exEs: '¿Nos vemos a las siete?', notes: 'Algo formal en EE. UU.' },
      { en: 'How about…?', es: '¿Qué tal si…?', sounds: 'jau a-BÁUT', ipa: 'ˌhaʊ əˈbaʊt', ex: 'How about having it outside?', exEs: '¿Qué tal si la hacemos afuera?', notes: '+ -ing o sustantivo.' },
      { en: 'take care of', es: 'encargarse de', sounds: 'teik KÉR ov', ipa: 'ˌteɪk ˈkɛr əv', ex: "Diego will take care of the music.", exEs: 'Diego se encargará de la música.', notes: '' },
      { en: 'surprise party', es: 'fiesta sorpresa', sounds: 'ser-PRÁIZ PÁR-ti', ipa: 'sərˈpraɪz ˌpɑrt̬i', ex: "We're having a surprise party.", exEs: 'Vamos a hacer una fiesta sorpresa.', notes: '' },
      { en: 'retire', es: 'jubilarse', sounds: 'ri-TÁI-er', ipa: 'rɪˈtaɪər', ex: 'She is retiring next month.', exEs: 'Se jubila el mes que viene.', notes: '' },
      { en: 'collect money', es: 'juntar dinero', sounds: 'ko-LÉKT MÁ-ni', ipa: 'kəˈlɛkt ˈmʌni', ex: "I'll collect the money for the present.", exEs: 'Yo junto el dinero para el regalo.', notes: '' },
      { en: 'RSVP / reply', es: 'confirmar asistencia', sounds: 'ar-es-vi-PÍ', ipa: 'ˌɑrˌɛsviˈpi', ex: 'Please RSVP by Wednesday.', exEs: 'Por favor confirma tu asistencia antes del miércoles.', notes: 'Muy usado en invitaciones.' },
      { en: 'guest list', es: 'lista de invitados', sounds: 'GUÉST list', ipa: 'ˈɡɛst ˌlɪst', ex: "As soon as I get the guest list, I'll send the invitations.", exEs: 'En cuanto tenga la lista de invitados, mando las invitaciones.', notes: '' },
      { en: 'decorations', es: 'decoración', sounds: 'de-ko-RÉI-shonz', ipa: 'ˌdɛkəˈreɪʃənz', ex: "I'll bring the decorations.", exEs: 'Yo llevo la decoración.', notes: '' },
      { en: 'confirm numbers', es: 'confirmar el número de personas', sounds: 'kon-FÉRM NÁM-berz', ipa: 'kənˈfərm ˈnʌmbərz', ex: 'I need to confirm numbers with the café.', exEs: 'Necesito confirmar el número de personas con el café.', notes: '' },
      { en: 'outdoors', es: 'al aire libre', sounds: 'aut-DÓRZ', ipa: 'ˌaʊtˈdɔrz', ex: 'The party is partly outdoors.', exEs: 'La fiesta es en parte al aire libre.', notes: '' }
    ] },
    { type: 'pron', title: '4. Sonar entusiasta', html: `<p>Al proponer, la entonación <b>sube</b> en las preguntas de sí/no (<i>Shall we have it on Saturday? ↗</i>) y <b>baja</b> en las de "wh-" (<i>How about Saturday? ↘</i>). Un tono más alto y variado suena más entusiasta.</p>`,
      items: [{ en: 'Shall we have it on Saturday?', ipa: 'ʃəl wi ˈhæv ɪt ɑn ˈsæt̬ərˌdeɪ' }, { en: 'How about having it outside?', ipa: 'ˌhaʊ əˈbaʊt ˈhævɪŋ ɪt ˌaʊtˈsaɪd' }, { en: "I'll take care of the music.", ipa: 'aɪl ˌteɪk ˈkɛr əv ðə ˈmjuzɪk' }, { en: 'venue', ipa: 'ˈvɛnju' }] },
    { type: 'secrets', items: [
      { t: 'Reparte tareas con will', d: 'En reuniones de planificación, cada persona se ofrece con "I\'ll…": I\'ll bring drinks, I\'ll handle the music. Así queda claro quién hace qué.' },
      { t: 'Fecha límite clara', d: '"Please reply by Wednesday" es más eficaz que "reply soon". By + día marca el plazo.' },
      { t: 'RSVP', d: 'Viene de una frase francesa que significa "responda, por favor". En inglés se usa como verbo: "Please RSVP".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reunión de planificación', lines: [
      { who: 'Paola', en: "So, Carmen's party. Shall we have it on Saturday the 20th?", es: 'Bueno, la fiesta de Carmen. ¿La hacemos el sábado 20?' },
      { who: 'Diego', en: "Good idea. How about the Garden Café? It's her favorite.", es: 'Buena idea. ¿Qué tal el Garden Café? Es su favorito.' },
      { who: 'Paola', en: "Perfect. I'll call them today. The café closes at eleven, so we'll start at seven.", es: 'Perfecto. Los llamo hoy. El café cierra a las once, así que empezamos a las siete.' },
      { who: 'Diego', en: "I'll take care of the music. Who's ordering the cake?", es: 'Yo me encargo de la música. ¿Quién pide la torta?' },
      { who: 'You', en: "I am. By Thursday, I'll have ordered it.", es: 'Yo. Para el jueves la habré pedido.' },
      { who: 'Paola', en: "Great. As soon as I have the guest list, I'll send the invitations.", es: 'Genial. En cuanto tenga la lista de invitados, mando las invitaciones.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ we meet at seven?', options: ['Shall', 'Will be', 'Do'], answer: 0, explain: 'Proponer: Shall we…?' },
    { type: 'mc', q: 'How about ___ it outside?', options: ['having', 'have', 'to have'], answer: 0, explain: 'How about + -ing.' },
    { type: 'mc', q: 'A: Who can bring drinks? B: I ___ !', options: ["'ll do it", "'m going to doing", 'do it'], answer: 0, explain: 'Oferta espontánea.' },
    { type: 'fill', q: 'Diego will take ___ of the music.', answers: ['care'], explain: 'take care of.' },
    { type: 'fill', q: "As soon as I ___ the list, I'll send the invitations. (get)", answers: ['get'], explain: 'Presente después de as soon as.' },
    { type: 'fill', q: 'By Thursday, I\'ll have ___ the cake. (order)', answers: ['ordered'], explain: 'Future Perfect.' },
    { type: 'match', pairs: [['venue', 'local'], ['retire', 'jubilarse'], ['outdoors', 'al aire libre'], ['guest list', 'lista de invitados']], explain: 'Vocabulario.' },
    { type: 'mc', local: true, q: 'Lectura: ¿Por qué hacen la fiesta?', options: ['Carmen se jubila.', 'Es el cumpleaños de Carmen.', 'Carmen se muda.'], answer: 0, explain: '"Carmen is retiring next month".' },
    { type: 'mc', local: true, q: 'Lectura: ¿A qué hora llegará Carmen?', options: ['A las 7:30', 'A las 7:00', 'A las 8:00'], answer: 0, explain: '"bringing her at 7:30".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué deben enviar a Paola lo antes posible?', options: ['20 soles', 'La lista de canciones', 'Una foto'], answer: 0, explain: '"send me 20 soles as soon as you can".' },
    { type: 'speak', say: "Shall we have the party on Saturday? I'll take care of the music.", es: 'Propón una fecha y ofrécete para una tarea.' },
    { type: 'write', q: 'Escribe una invitación breve (60–80 palabras) a un evento: motivo, fecha, hora, lugar, quién hace qué y fecha para responder.', model: "Hi everyone,\nWe're having a picnic for Ana's birthday on Sunday the 14th. It starts at 11 a.m. at Parque Kennedy. I'll bring the cake and Luis will take care of the drinks. It will probably be sunny, so bring a hat! Please reply by Friday so I can buy enough food. I'm really looking forward to seeing you!\nBest,\nSofía", checklist: ['Present Continuous para el plan', 'Present Simple para la hora', 'will para tareas', 'by + fecha para responder', 'Cierre: looking forward to'] }
  ],
  test: [
    { type: 'mc', q: "We ___ the party at Rosa's place. It's all arranged.", options: ["'re having", 'have', "'ll have had"], answer: 0, explain: 'Plan acordado.' },
    { type: 'mc', q: 'Doors ___ at 7 p.m.', options: ['open', 'will be opening by', 'are opened at'], answer: 0, explain: 'Horario.' },
    { type: 'mc', q: 'It ___ be cold, so bring a jacket.', options: ['will probably', 'probably will to', 'is likely'], answer: 0, explain: 'will probably + verbo.' },
    { type: 'mc', q: 'Please reply ___ Wednesday.', options: ['by', 'until', 'since'], answer: 0, explain: 'Plazo.' },
    { type: 'listen', say: "I'll take care of the music.", options: ["I'll take care of the music.", 'I take care of the music.', "I'll take a picture of the music."], answer: 0, explain: "I'll take care of." },
    { type: 'fill', q: 'Please ___ by Wednesday. (confirmar asistencia, sigla)', answers: ['RSVP', 'rsvp'], explain: 'RSVP.' },
    { type: 'fill', q: "I'll bring the ___ . (decoración)", answers: ['decorations'], explain: 'decorations.' },
    { type: 'fix', q: 'Corrige: "When I will get the money, I\'ll buy the present."', answers: ["When I get the money, I'll buy the present.", 'When I get the money, I will buy the present.', "When I get the money I'll buy the present.", "When I get the money, I'll buy the present"], explain: 'Presente después de when.' },
    { type: 'translate', dir: 'es-en', q: 'Yo me encargo de la música.', answers: ["I'll take care of the music", 'I will take care of the music', "I'll handle the music"], explain: 'Oferta con will.' },
    { type: 'order', words: ['we', 'have', 'shall', 'Saturday', 'it', 'on'], answer: 'shall we have it on Saturday', explain: 'Shall we…?' }
  ],
  summary: {
    rules: ['Proponer: Shall we / How about + -ing / Why don\'t we.', 'Ofrecerse: I\'ll…', 'Plan: Present Continuous; horario: Present Simple.', 'Plazos: by + will have + participio.'],
    avoid: ['will después de when / as soon as.', '"How about to have".'],
    remember: 'Cada forma de futuro tiene su lugar en la planificación.'
  },
  sources: [
    { name: 'Wikipedia — Uses of English verb forms (expressing the future)', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Oxford Learner\'s Dictionaries — venue', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/venue' },
    { name: 'Oxford Learner\'s Dictionaries — RSVP', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/rsvp' }
  ],
  verification: 'Unidad integradora: las formas de futuro siguen las unidades B1-011 a B1-018. La invitación y sus personas son ficticias. Origen francés de RSVP ("répondez s\'il vous plaît") consignado en el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
