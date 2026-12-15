export default {
  id: 'A2-025',
  objective: 'Usar el presente continuo para hablar de citas y planes ya acordados con otras personas (arrangements), con hora o fecha concretas, y preguntar por los planes de otros.',
  learn: ['am/is/are + -ing con significado futuro.', 'Arrangement: plan confirmado con otra persona, con hora/lugar.', 'Siempre con una expresión de futuro o contexto claro.', 'Are you doing anything this weekend?'],
  realLife: 'Agendas, citas médicas, reuniones y salidas: "I\'m meeting Ana at 7", "I\'m seeing the dentist on Friday".',
  prereq: ['A2-024 Going To: Evidence'],
  sections: [
    { type: 'grammar', title: '1. Presente continuo con significado futuro', html: `
<p>Ya conoces el presente continuo para acciones de ahora (A1). También sirve para <b>planes ya organizados</b>:</p>
<ul><li>I<b>'m meeting</b> Jane at 8 o'clock on Saturday.</li>
<li>We<b>'re having</b> a party next Saturday. Would you like to come?</li>
<li>She<b>'s flying</b> to Bogotá tomorrow. (Ya tiene el pasaje.)</li></ul>
<p>Lleva casi siempre una <b>expresión de tiempo futuro</b> (tonight, tomorrow, on Friday) para que se entienda que no es "ahora".</p>` },
    { type: 'grammar', title: '2. Preguntar por planes', html: `
<p>Es la forma más natural de preguntar qué planes tiene alguien:</p>
<ul><li><b>Are you doing</b> anything interesting this weekend?</li>
<li><b>What are you doing</b> tonight?</li>
<li><b>When are you leaving</b>?</li></ul>
<p>Compara: <i>I'm going to visit my aunt</i> (intención) / <i>I'm visiting my aunt on Sunday</i> (ya quedamos).</p>` },
    { type: 'vocab', title: '3. Vocabulario de agenda', items: [
      { en: 'appointment', es: 'cita (médico, trámite)', sounds: 'a-PÓINT-ment', ipa: 'əˈpɔɪntmənt', ex: "I'm seeing the doctor — I have an appointment at 4.", exEs: 'Voy al médico: tengo cita a las 4.', notes: 'Cita romántica: date.' },
      { en: 'meet (somebody)', es: 'quedar con, reunirse', sounds: 'miit', ipa: 'mit', ex: "I'm meeting Ana for lunch.", exEs: 'Voy a almorzar con Ana.', notes: '' },
      { en: 'tonight', es: 'esta noche', sounds: 'tu-NÁIT', ipa: 'təˈnaɪt', ex: 'What are you doing tonight?', exEs: '¿Qué haces esta noche?', notes: '' },
      { en: 'this weekend', es: 'este fin de semana', sounds: 'dis UIIK-end', ipa: 'ðɪs ˈwikˌɛnd', ex: "We're going camping this weekend.", exEs: 'Este fin de semana nos vamos de campamento.', notes: '' },
      { en: 'busy', es: 'ocupado/a', sounds: 'BÍ-zi', ipa: 'ˈbɪzi', ex: "Sorry, I'm busy on Friday.", exEs: 'Lo siento, el viernes estoy ocupada.', notes: 'u suena /ɪ/.' },
      { en: 'free', es: 'libre (disponible)', sounds: 'frii', ipa: 'fri', ex: 'Are you free on Sunday?', exEs: '¿Estás libre el domingo?', notes: 'También "gratis".' }
    ] },
    { type: 'secrets', items: [
      { t: 'El español hace lo mismo', d: '"Mañana ceno con Ana" usa presente para un plan. En inglés el equivalente es el presente CONTINUO: "I\'m having dinner with Ana tomorrow" (no "I have dinner…").' },
      { t: 'Horarios fijos → presente simple', d: 'Para horarios oficiales (trenes, clases, películas) se usa el presente simple: The train leaves at 6:30. The movie starts at 9.' }
    ] },
    { type: 'dialogue', title: '4. ¿Estás libre?', lines: [
      { who: 'Mia', en: 'Are you doing anything on Friday night?', es: '¿Tienes planes el viernes en la noche?' },
      { who: 'Jordan', en: "Yes, I'm having dinner with my parents. Why?", es: 'Sí, ceno con mis padres. ¿Por qué?' },
      { who: 'Mia', en: "We're having a small party. What about Saturday?", es: 'Vamos a hacer una pequeña fiesta. ¿Y el sábado?' },
      { who: 'Jordan', en: "I'm free on Saturday! What time are you starting?", es: '¡El sábado estoy libre! ¿A qué hora empiezan?' },
      { who: 'Mia', en: 'At eight. See you there!', es: 'A las ocho. ¡Nos vemos allí!' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'I ___ (meet) my boss at 10 tomorrow.', answers: ["'m meeting", 'am meeting'], explain: 'Arrangement.' },
    { type: 'fill', q: 'What ___ you doing tonight?', answers: ['are'], explain: 'Pregunta.' },
    { type: 'mc', q: '"Mañana ceno con Ana" →', options: ["I'm having dinner with Ana tomorrow.", 'I have dinner with Ana tomorrow.'], answer: 0, explain: 'Presente continuo.' },
    { type: 'mc', q: 'Horario oficial:', options: ['The train leaves at 6.', 'The train is leaving at 6 (horario).'], answer: 0, explain: 'Presente simple.' },
    { type: 'match', pairs: [['appointment', 'cita (médico)'], ['busy', 'ocupado'], ['free', 'libre'], ['tonight', 'esta noche']], explain: 'Agenda.' },
    { type: 'translate', dir: 'es-en', q: '¿Estás libre el domingo?', answers: ['Are you free on Sunday?', 'Are you free Sunday?'], explain: 'free.' }
  ],
  test: [
    { type: 'mc', q: 'Plan acordado: "We ___ the museum on Saturday. I bought the tickets."', options: ["'re visiting", 'visit'], answer: 0, explain: 'Arrangement.' },
    { type: 'mc', q: 'Pregunta natural por planes:', options: ['Are you doing anything this weekend?', 'Do you do anything this weekend?'], answer: 0, explain: 'Presente continuo.' },
    { type: 'mc', q: 'The movie ___ at 9 p.m. (horario)', options: ['starts', 'is starting'], answer: 0, explain: 'Horario → presente simple.' },
    { type: 'mc', q: '"Tengo cita con el dentista" →', options: ['I have an appointment with the dentist.', 'I have a date with the dentist.'], answer: 0, explain: 'appointment.' },
    { type: 'fill', q: 'She ___ (fly) to Cusco tomorrow morning.', answers: ["'s flying", 'is flying'], explain: 'Arrangement.' },
    { type: 'fill', q: "Sorry, I'm ___ on Friday. (ocupada)", answers: ['busy'], explain: 'busy.' },
    { type: 'fill', q: 'When ___ you leaving?', answers: ['are'], explain: 'are.' },
    { type: 'fix', q: 'Corrige: "I see the doctor tomorrow at 5." (cita acordada)', answers: ["I'm seeing the doctor tomorrow at 5", 'I am seeing the doctor tomorrow at 5'], explain: 'Presente continuo.' },
    { type: 'order', words: ['are', 'What', 'doing', 'tonight', 'you'], answer: 'What are you doing tonight', explain: 'Wh- + are + S + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Este fin de semana voy a almorzar con mis abuelos.', answers: ["I'm having lunch with my grandparents this weekend", 'I am having lunch with my grandparents this weekend', "This weekend I'm having lunch with my grandparents", "I'm going to have lunch with my grandparents this weekend", "This weekend I'm going to have lunch with my grandparents"], explain: 'Arrangement.' }
  ],
  summary: { rules: ['Presente continuo + tiempo futuro = plan acordado.', 'Ideal para preguntar planes.', 'Horarios → presente simple.'], avoid: ['Presente simple para citas personales.'], remember: 'Agenda con nombre, hora y lugar → presente continuo.' },
  sources: [
    { name: "British Council LearnEnglish — Future forms: 'will', 'be going to' and present continuous", url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/future-forms-will-be-going-present-continuous' },
    { name: 'British Council LearnEnglish — Talking about the future', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future' }
  ],
  verification: 'Presente continuo para "an arrangement" confirmado con otra persona, los ejemplos de Jane y de la fiesta, y el presente simple para "something scheduled" contrastados con British Council. IPA según la clave de Oxford.'
};
