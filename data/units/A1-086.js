export default {
  id: 'A1-086',
  objective: 'Invitar a alguien, aceptar con entusiasmo, rechazar con cortesía (dando una razón) y acordar día, hora y lugar.',
  learn: [
    'Invitar: Would you like to…? / Do you want to…? / Are you free on…?',
    "Aceptar: I'd love to! / Sure, sounds great! / Yes, why not?",
    "Rechazar: I'm sorry, I can't. I'm busy on… / Thanks, but… / Maybe another time?",
    "Concretar: What time? / Where should we meet? / Let's meet at…"
  ],
  realLife: 'Para hacer planes con amigos, compañeros de trabajo o personas nuevas, por mensaje o en persona, sin sonar brusco al decir que no.',
  prereq: ["A1-058 I'd Like...", "A1-068 Let's...", 'A1-009 In, On, At for Time'],
  sections: [
    { type: 'grammar', title: '1. Invitar', html: `
<table class="t"><tr><th>Fórmula</th><th>Registro</th><th>Ejemplo</th></tr>
<tr><td>Would you like to + verbo?</td><td>cortés</td><td>Would you like to have dinner on Friday?</td></tr>
<tr><td>Do you want to + verbo?</td><td>informal</td><td>Do you want to see a movie?</td></tr>
<tr><td>Are you free on / at…?</td><td>para tantear</td><td>Are you free on Saturday?</td></tr>
<tr><td>How about / Why don't we…?</td><td>sugerencia</td><td>How about lunch tomorrow?</td></tr>
<tr><td>I'm having a party. Can you come?</td><td>informal</td><td>I'm having a party on Saturday. Can you come?</td></tr></table>
<p><b>Truco:</b> preguntar primero <i>Are you free on Saturday?</i> le da a la otra persona la oportunidad de decir que no sin incomodidad.</p>` },
    { type: 'grammar', title: '2. Aceptar y rechazar', html: `
<table class="t"><tr><th>Aceptar</th><th>Rechazar (siempre con razón y agradecimiento)</th></tr>
<tr><td>I'd love to!<br>Sure! Sounds great!<br>Yes, why not?<br>Count me in! (¡Cuenta conmigo!)</td><td>Thanks for inviting me, but I can't. I'm working on Friday.<br>I'd love to, but I'm busy. Maybe another time?<br>Sorry, I have plans. How about next week?</td></tr></table>
<p>Estructura del rechazo perfecto: <b>agradecer + "but" + razón + alternativa</b>.</p>
<p><b>Concretar:</b> <i>What time?</i> · <i>Where should we meet?</i> (¿Dónde nos encontramos?) · <i>Let's meet <b>at</b> 7 <b>at</b> the café.</i> · <i>See you <b>on</b> Saturday!</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'invite', es: 'invitar', sounds: 'in-VÁIT', ipa: 'ɪnˈvaɪt', ex: 'Thanks for inviting me!', exEs: '¡Gracias por invitarme!', notes: 'for + -ing.' },
      { en: 'invitation', es: 'invitación', sounds: 'in-vi-TÉI-shon', ipa: 'ˌɪnvɪˈteɪʃən', ex: 'Thank you for the invitation.', exEs: 'Gracias por la invitación.', notes: '' },
      { en: 'Are you free…?', es: '¿Estás libre…?', sounds: 'ar yu FRÍ', ipa: 'ər ju ˈfri', ex: 'Are you free on Sunday?', exEs: '¿Estás libre el domingo?', notes: 'free = libre / gratis.' },
      { en: "I'd love to!", es: '¡Me encantaría!', sounds: 'aid LÓV tu', ipa: 'aɪd ˈlʌv tu', ex: "Dinner on Friday? I'd love to!", exEs: '¿Cena el viernes? ¡Me encantaría!', notes: 'to fuerte al final.' },
      { en: 'Count me in!', es: '¡Cuenta conmigo!', sounds: 'KÁUNT mi ÍN', ipa: 'ˈkaʊnt mi ˈɪn', ex: 'A picnic? Count me in!', exEs: '¿Un pícnic? ¡Cuenta conmigo!', notes: 'Informal.' },
      { en: "I'm busy.", es: 'Estoy ocupado/a.', sounds: 'aim BÍ-zi', ipa: 'aɪm ˈbɪzi', ex: "Sorry, I'm busy on Monday.", exEs: 'Lo siento, el lunes estoy ocupada.', notes: 'busy = "bízi".' },
      { en: 'I have plans.', es: 'Tengo planes.', sounds: 'ai jav PLÆNZ', ipa: 'aɪ hæv ˈplænz', ex: 'I have plans tonight, sorry.', exEs: 'Tengo planes esta noche, lo siento.', notes: 'Rechazo sin detalles.' },
      { en: 'Maybe another time?', es: '¿Quizás otro día?', sounds: 'MÉI-bi a-NÓ-der TÁIM', ipa: 'ˈmeɪbi əˈnʌðər ˈtaɪm', ex: "I can't today. Maybe another time?", exEs: 'Hoy no puedo. ¿Quizás otro día?', notes: 'Deja la puerta abierta.' },
      { en: 'meet', es: 'encontrarse, quedar', sounds: 'MÍT', ipa: 'mit', ex: "Let's meet at the station.", exEs: 'Encontrémonos en la estación.', notes: 'meet up = quedar (informal).' },
      { en: 'party', es: 'fiesta', sounds: 'PÁR-ri', ipa: 'ˈpɑrti', ex: "I'm having a birthday party.", exEs: 'Voy a hacer una fiesta de cumpleaños.', notes: 'have a party = hacer una fiesta.' },
      { en: 'Can you make it?', es: '¿Puedes venir? / ¿Llegas?', sounds: 'kn yu MÉI-kit', ipa: 'kən ju ˈmeɪk ɪt', ex: "The party is at eight. Can you make it?", exEs: 'La fiesta es a las ocho. ¿Puedes venir?', notes: 'make it = lograr asistir.' },
      { en: 'See you then!', es: '¡Nos vemos entonces!', sounds: 'SÍ yu DÉN', ipa: 'ˈsi ju ˈðɛn', ex: 'Saturday at 7? Great, see you then!', exEs: '¿Sábado a las 7? ¡Genial, nos vemos!', notes: 'then = entonces.' }
    ] },
    { type: 'pron', title: '4. Would you like to…?', html: `<p><i>Would you</i> se une: "wú-ju" o "wú-dʒu". <i>to</i> es débil en medio: /tə/. Pero en <i>I'd love to!</i> va al final y es fuerte: /tu/.</p>`,
      items: [{ en: 'Would you like to come?', ipa: 'ˈwʊdʒu ˈlaɪk tə ˈkʌm' }, { en: "I'd love to!", ipa: 'aɪd ˈlʌv ˈtu' }, { en: 'Are you free on Saturday?', ipa: 'ər ju ˈfri ɑn ˈsætərˌdeɪ' }, { en: 'Can you make it?', ipa: 'kən ju ˈmeɪk ɪt' }] },
    { type: 'secrets', items: [
      { t: '"I\'ll invite you" ≠ yo pago', d: 'En inglés, invite significa "invitar a un evento", no necesariamente "pagar". Para decir "yo invito (pago)": "It\'s on me!" o "My treat!".' },
      { t: 'Maybe = probablemente no', d: 'Un "maybe" sin fecha concreta suele ser un no amable. Si de verdad quieres ir otro día, propón una fecha: "How about next Friday?"' },
      { t: 'RSVP', d: 'En invitaciones formales verás RSVP (del francés: responda, por favor). Significa que debes confirmar si vas.' },
      { t: 'Puntualidad', d: 'En EE. UU. y el Reino Unido, "at 7" significa a las 7 (o 5–10 min después en fiestas). Para cenas en casa, llegar media hora tarde se considera descortés.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: mensajes de WhatsApp', lines: [
      { who: 'Anna', en: "Hi! Are you free on Saturday? I'm having a little party at my place.", es: '¡Hola! ¿Estás libre el sábado? Voy a hacer una pequeña fiesta en mi casa.' },
      { who: 'You', en: "Hi! Thanks for inviting me. I'd love to! What time?", es: '¡Hola! Gracias por invitarme. ¡Me encantaría! ¿A qué hora?' },
      { who: 'Anna', en: 'At 8. Can you bring some music?', es: 'A las 8. ¿Puedes traer algo de música?' },
      { who: 'You', en: 'Sure! Can my sister come too?', es: '¡Claro! ¿Mi hermana también puede venir?' },
      { who: 'Anna', en: 'Of course! The more, the merrier!', es: '¡Por supuesto! ¡Cuantos más, mejor!' },
      { who: 'Leo', en: "Hey Anna, thanks for the invitation, but I can't. I'm working on Saturday. Maybe next time?", es: 'Hola Anna, gracias por la invitación, pero no puedo. Trabajo el sábado. ¿Quizás la próxima?' },
      { who: 'Anna', en: 'No problem, Leo! See you soon.', es: '¡No hay problema, Leo! Nos vemos pronto.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Invitación cortés:', options: ['Would you like to have lunch with me?', 'You come lunch.', 'Do you lunch?'], answer: 0, explain: 'Would you like to…?' },
    { type: 'mc', q: 'Aceptar con entusiasmo:', options: ["I'd love to!", 'Maybe.', 'I have plans.'], answer: 0, explain: "I'd love to!" },
    { type: 'mc', q: 'El rechazo perfecto incluye…', options: ['solo "No"', 'agradecer + razón + alternativa', 'no responder'], answer: 1, explain: 'Thanks, but… + razón + alternativa.' },
    { type: 'fill', q: 'Thanks for ___ me! (invitar, -ing)', answers: ['inviting'], explain: 'for + -ing.' },
    { type: 'fill', q: 'Are you ___ on Sunday? (libre)', answers: ['free'], explain: 'free.' },
    { type: 'fill', q: "Let's meet ___ 7 at the café. (hora)", answers: ['at'], explain: 'at + hora.' },
    { type: 'match', pairs: [['Count me in!', '¡Cuenta conmigo!'], ["It's on me!", '¡Yo invito (pago)!'], ['Can you make it?', '¿Puedes venir?'], ['See you then!', '¡Nos vemos entonces!']], explain: 'Expresiones.' },
    { type: 'order', words: ['love', "I'd", 'but', "I'm", 'to', 'busy'], answer: "I'd love to but I'm busy", explain: "I'd love to, but I'm busy." },
    { type: 'translate', dir: 'es-en', q: '¿Quieres ver una película el viernes?', answers: ['Do you want to see a movie on Friday?', 'Would you like to see a movie on Friday?', 'Do you want to watch a movie on Friday?', 'Would you like to watch a movie on Friday?'], explain: 'Do you want / Would you like to…' },
    { type: 'write', q: 'Escribe un mensaje rechazando una invitación a cenar el sábado: agradece, da una razón y propone otra fecha.', model: "Hi Sam! Thanks for inviting me. I'd love to, but I'm working on Saturday. How about next Friday?", checklist: ['Agradeciste (Thanks for inviting me / for the invitation)', 'Usaste but + una razón', 'Propusiste una alternativa (How about… / Maybe another time?)'] }
  ],
  test: [
    { type: 'mc', q: '"Are you free on Saturday?" sirve para…', options: ['preguntar si es gratis', 'saber si la persona está disponible', 'pedir dinero'], answer: 1, explain: 'free = libre.' },
    { type: 'mc', q: 'Para decir "yo invito (pago)":', options: ['I invite you.', "It's on me!", 'I pay you.'], answer: 1, explain: "It's on me / My treat." },
    { type: 'mc', q: '"The more, the merrier" significa…', options: ['Cuantos más, mejor.', 'Más es menos.', 'Ya no hay espacio.'], answer: 0, explain: 'Bienvenidos todos.' },
    { type: 'mc', q: 'RSVP en una invitación significa…', options: ['confirma tu asistencia', 'trae regalo', 'ropa formal'], answer: 0, explain: 'Responda, por favor.' },
    { type: 'listen', say: "I'd love to!", options: ["I'd love to!", 'I love you!', "I'd like two!"], answer: 0, explain: "I'd love to." },
    { type: 'fill', q: "Sorry, I have ___ tonight. (planes)", answers: ['plans'], explain: 'I have plans.' },
    { type: 'fill', q: 'The party is at eight. Can you ___ it? (lograr venir)', answers: ['make'], explain: 'make it.' },
    { type: 'translate', dir: 'es-en', q: 'Gracias por la invitación, pero no puedo.', answers: ["Thanks for the invitation, but I can't", "Thank you for the invitation, but I can't", "Thanks for the invitation but I can't", 'Thank you for the invitation, but I cannot'], explain: 'Thanks for…, but…' },
    { type: 'translate', dir: 'es-en', q: '¿Dónde nos encontramos?', answers: ['Where should we meet?', 'Where do we meet?', 'Where can we meet?', 'Where shall we meet?'], explain: 'Where should we meet?' },
    { type: 'translate', dir: 'en-es', q: "I'm having a party on Saturday. Can you come?", answers: ['Voy a hacer una fiesta el sábado. ¿Puedes venir?', 'Hago una fiesta el sábado. ¿Puedes venir?', 'Tengo una fiesta el sábado. ¿Puedes venir?', 'Voy a dar una fiesta el sábado. ¿Puedes venir?'], explain: 'have a party = hacer una fiesta.' }
  ],
  summary: {
    rules: ['Invitar: Would you like to / Do you want to / Are you free…?', "Aceptar: I'd love to! / Sounds great! / Count me in!", 'Rechazar: Thanks, but + razón + alternativa.', "Concretar: What time? Where should we meet? Let's meet at…"],
    avoid: ['Decir solo "No".', 'Pensar que invite = pagar.', 'Olvidar la preposición: on Saturday, at 7.'],
    remember: "Gracias + but + razón + otra fecha = un no que no ofende."
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — invite', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/invite_1' },
    { name: 'Cambridge Dictionary — Would (invitations)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/would' },
    { name: 'Cambridge Dictionary — RSVP', url: 'https://dictionary.cambridge.org/dictionary/english/rsvp' }
  ],
  verification: 'Fórmulas de invitación con would contrastadas con Cambridge Grammar; RSVP según Cambridge Dictionary. Normas de puntualidad: generalizaciones culturales habituales. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
