export default {
  id: 'A2-067',
  objective: 'Distinguir like / love / hate / prefer + -ing (gustos generales) de would like / would love / would prefer + to (deseos concretos e invitaciones).',
  learn: [
    'Gusto general: I like dancing. (Me gusta bailar, siempre.)',
    'Deseo concreto: I\'d like to dance. (Me gustaría bailar, ahora o en una ocasión.)',
    'Would + like / love / hate / prefer va con to + verbo.',
    'Invitar: Would you like to…? — I\'d love to! / I\'d love to, but…'
  ],
  realLife: 'Para aceptar o rechazar invitaciones con cortesía y para hablar de tus gustos frente a tus deseos: "I love traveling, and I\'d love to visit Japan one day".',
  prereq: ['A2-046 Would Like vs. Like', 'A2-062 Verbs + -ing'],
  sections: [
    { type: 'grammar', title: '1. Gusto general vs. deseo concreto', html: `
<table class="t"><tr><th></th><th>Gusto general (siempre)</th><th>Deseo concreto (ahora / futuro)</th></tr>
<tr><td>like</td><td>I <b>like swimming</b>.<br><small>Me gusta nadar.</small></td><td>I'<b>d like to swim</b> now.<br><small>Me gustaría nadar ahora.</small></td></tr>
<tr><td>love</td><td>She <b>loves cooking</b>.<br><small>Le encanta cocinar.</small></td><td>She'<b>d love to cook</b> for you.<br><small>Le encantaría cocinarte.</small></td></tr>
<tr><td>hate</td><td>I <b>hate waiting</b>.<br><small>Odio esperar.</small></td><td>I'<b>d hate to miss</b> the show.<br><small>Odiaría perderme el show.</small></td></tr>
<tr><td>prefer</td><td>I <b>prefer walking</b>.<br><small>Prefiero caminar (en general).</small></td><td>I'<b>d prefer to stay</b> home tonight.<br><small>Preferiría quedarme en casa esta noche.</small></td></tr></table>
<p><b>Clave:</b> si hay <b>would ('d)</b>, el siguiente verbo va con <b>to</b>. Sin would, lo normal es <b>-ing</b> (en inglés americano también se oye <i>I like to swim</i> con el mismo sentido general).</p>` },
    { type: 'grammar', title: '2. Invitar, aceptar y rechazar', html: `
<p><b>Invitar:</b> <i>Would you like to come to my birthday party?</i> (¿Te gustaría venir a mi cumpleaños?)</p>
<div class="card inner">
<p>✓ <b>Aceptar:</b> <i>I'd love to!</i> / <i>Yes, I'd like that.</i> / <i>Sounds great!</i></p>
<p>✗ <b>Rechazar con cortesía:</b> <i>I'd love to, but I can't. I have to work.</i> / <i>Sorry, I'm busy that day.</i></p></div>
<p>⚠️ <i>Do you like dancing?</i> pregunta por un gusto general (¿te gusta bailar?). <i>Would you like to dance?</i> es una invitación (¿quieres bailar?). Responder "Yes, I do" a una invitación suena raro: di <i>Yes, I'd love to.</i></p>
<p>En la respuesta corta, <b>to</b> se queda solo: <i>I'd love <b>to</b>.</i> (no ✗ <i>I'd love.</i>)</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "I'd love to!", es: '¡Me encantaría!', sounds: 'aid LÁV tu', ipa: 'aɪd ˈlʌv tu', ex: "Dinner on Friday? I'd love to!", exEs: '¿Cena el viernes? ¡Me encantaría!', notes: 'to se queda solo al final.' },
      { en: 'Would you like to…?', es: '¿Te gustaría…?', sounds: 'UÚD-yu láik tu', ipa: 'ˈwʊdʒu ˈlaɪk tə', ex: 'Would you like to dance?', exEs: '¿Te gustaría bailar?', notes: 'Invitación.' },
      { en: "I'd prefer to", es: 'preferiría', sounds: 'aid pri-FÉR tu', ipa: 'aɪd prɪˈfɜr tə', ex: "I'd prefer to stay home tonight.", exEs: 'Preferiría quedarme en casa esta noche.', notes: '' },
      { en: 'prefer', es: 'preferir', sounds: 'pri-FÉR', ipa: 'prɪˈfɜr', ex: 'I prefer walking to driving.', exEs: 'Prefiero caminar a manejar.', notes: 'prefer A to B.' },
      { en: "I'd hate to", es: 'odiaría', sounds: 'aid JÉIT tu', ipa: 'aɪd ˈheɪt tə', ex: "I'd hate to be late.", exEs: 'Odiaría llegar tarde.', notes: '' },
      { en: 'Sounds great!', es: '¡Suena genial!', sounds: 'SÁUNDZ GRÉIT', ipa: 'ˈsaʊndz ˈɡreɪt', ex: "A picnic? Sounds great!", exEs: '¿Un pícnic? ¡Suena genial!', notes: '' },
      { en: "I'm busy", es: 'estoy ocupada', sounds: 'aim BÍ-zi', ipa: 'aɪm ˈbɪzi', ex: "Sorry, I'm busy that day.", exEs: 'Lo siento, estoy ocupada ese día.', notes: 'busy suena "bízi".' },
      { en: 'one day', es: 'algún día', sounds: 'UÁN DÉI', ipa: 'ˈwʌn ˈdeɪ', ex: "I'd love to visit Japan one day.", exEs: 'Me encantaría visitar Japón algún día.', notes: '' },
      { en: 'birthday party', es: 'fiesta de cumpleaños', sounds: 'BÉRZ-dei PÁR-ti', ipa: 'ˈbɜrθˌdeɪ ˈpɑrti', ex: 'Would you like to come to my birthday party?', exEs: '¿Te gustaría venir a mi fiesta de cumpleaños?', notes: '' },
      { en: 'go for a walk', es: 'salir a caminar', sounds: 'gou for a UÓK', ipa: 'ˌɡoʊ fər ə ˈwɔk', ex: 'Would you like to go for a walk?', exEs: '¿Te gustaría salir a caminar?', notes: '' },
      { en: 'miss', es: 'perderse (algo)', sounds: 'MÍS', ipa: 'ˈmɪs', ex: "I'd hate to miss the concert.", exEs: 'Odiaría perderme el concierto.', notes: '' },
      { en: "I'd like that.", es: 'Me gustaría (eso).', sounds: 'aid LÁIK dæt', ipa: 'aɪd ˈlaɪk ˈðæt', ex: "Coffee tomorrow? Yes, I'd like that.", exEs: '¿Café mañana? Sí, me gustaría.', notes: '' }
    ] },
    { type: 'pron', title: "4. La 'd casi invisible", html: `<p><b>I'd</b> /aɪd/ se oye muy poco: "I'd like" puede sonar casi como "I like". Fíjate en el contexto y en el <b>to</b> que viene después.</p>`,
      items: [{ en: 'I like dancing.', ipa: 'aɪ ˈlaɪk ˈdænsɪŋ' }, { en: "I'd like to dance.", ipa: 'aɪd ˈlaɪk tə ˈdæns' }, { en: "I'd love to!", ipa: 'aɪd ˈlʌv tu' }, { en: 'Would you like to come?', ipa: 'ˈwʊdʒu ˈlaɪk tə ˈkʌm' }] },
    { type: 'secrets', items: [
      { t: 'El "to" al final', d: 'En "I\'d love to" el to va con su vocal completa /tu/ porque está al final de la frase. Es una de las pocas veces en que to suena fuerte.' },
      { t: 'Rechazar sin ofender', d: 'La fórmula "I\'d love to, but…" + una razón breve es la forma más amable de decir que no. Muy usada en el trabajo.' },
      { t: 'Like to en EE. UU.', d: 'En inglés americano es común oír "I like to read" con sentido general. Es correcto. Lo que nunca cambia es: would like + to.' },
      { t: 'Pista de oído', d: 'Si no oyes bien la \'d, escucha lo que sigue: "like dancing" = gusto general; "like to dance" con una situación concreta = deseo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: una invitación', lines: [
      { who: 'Diego', en: 'Do you like dancing?', es: '¿Te gusta bailar?' },
      { who: 'You', en: "I love dancing! Why?", es: '¡Me encanta bailar! ¿Por qué?' },
      { who: 'Diego', en: "There's a salsa night on Saturday. Would you like to come?", es: 'Hay una noche de salsa el sábado. ¿Te gustaría venir?' },
      { who: 'You', en: "I'd love to, but I have a family lunch on Saturday.", es: 'Me encantaría, pero tengo un almuerzo familiar el sábado.' },
      { who: 'Diego', en: "No problem. How about next Friday?", es: 'No hay problema. ¿Qué tal el próximo viernes?' },
      { who: 'You', en: "Friday sounds great. I'd hate to miss it!", es: 'El viernes suena genial. ¡Odiaría perdérmelo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I like ___ . (gusto general)', options: ['swimming', 'to swimming', "I'd swim"], answer: 0, explain: 'like + -ing.' },
    { type: 'mc', q: "I'd like ___ a coffee now.", options: ['having', 'to have', 'have'], answer: 1, explain: 'would like + to.' },
    { type: 'mc', q: '"Would you like to come to my party?" — Respuesta natural:', options: ['Yes, I do.', "Yes, I'd love to!", 'Yes, I like.'], answer: 1, explain: "I'd love to." },
    { type: 'fill', q: "I'd prefer ___ home tonight. (stay)", answers: ['to stay'], explain: "I'd prefer + to." },
    { type: 'fill', q: 'She loves ___ for her friends. (cook)', answers: ['cooking'], explain: 'love + -ing (general).' },
    { type: 'fill', q: "I'd love ___ Japan one day. (visit)", answers: ['to visit'], explain: "I'd love + to." },
    { type: 'match', pairs: [["I'd love to!", '¡Me encantaría!'], ["I'm busy", 'estoy ocupada'], ['one day', 'algún día'], ['Sounds great!', '¡Suena genial!']], explain: 'Expresiones.' },
    { type: 'fix', q: 'Corrige: "I\'d like going to the beach tomorrow."', answers: ["I'd like to go to the beach tomorrow.", "I'd like to go to the beach tomorrow", 'I would like to go to the beach tomorrow.'], explain: 'would like + to.' },
    { type: 'translate', dir: 'es-en', q: 'Me encantaría, pero no puedo.', answers: ["I'd love to, but I can't", "I'd love to but I can't", "I would love to, but I can't", "I'd love to, but I can't."], explain: "I'd love to, but…" },
    { type: 'speak', say: "I'd love to, but I have to work on Saturday.", es: 'Me encantaría, pero tengo que trabajar el sábado. Practica rechazar con cortesía.' }
  ],
  test: [
    { type: 'mc', q: '"Do you like dancing?" pregunta…', options: ['por un gusto general', 'si quieres bailar ahora'], answer: 0, explain: 'like + -ing.' },
    { type: 'mc', q: "I'd hate ___ the concert.", options: ['missing', 'to miss', 'miss'], answer: 1, explain: "I'd hate + to." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["Yes, I'd love.", "Yes, I'd love to.", 'Yes, I love to it.'], answer: 1, explain: 'to se queda al final.' },
    { type: 'mc', q: 'I prefer walking ___ driving.', options: ['than', 'to', 'that'], answer: 1, explain: 'prefer A to B.' },
    { type: 'listen', say: "I'd like to dance.", options: ["I'd like to dance.", 'I like dancing.', "I'd like a drink."], answer: 0, explain: "would like + to + verbo." },
    { type: 'fill', q: 'Would you like ___ for a walk? (go)', answers: ['to go'], explain: 'Would you like + to.' },
    { type: 'fill', q: 'I hate ___ in line. (wait)', answers: ['waiting'], explain: 'hate + -ing (general).' },
    { type: 'fix', q: 'Corrige: "Would you like dancing with me now?"', answers: ['Would you like to dance with me now?', 'Would you like to dance with me now'], explain: 'Invitación: would like + to.' },
    { type: 'translate', dir: 'es-en', q: '¿Te gustaría venir a mi fiesta?', answers: ['Would you like to come to my party?', 'Would you like to come to my party'], explain: 'Would you like to…?' },
    { type: 'translate', dir: 'en-es', q: 'I love traveling.', answers: ['Me encanta viajar', 'Amo viajar', 'Me encanta viajar.'], explain: 'Gusto general.' }
  ],
  summary: {
    rules: ['like / love / hate / prefer + -ing = gusto general.', "would ('d) like / love / hate / prefer + to = deseo concreto.", "Invitación: Would you like to…? → I'd love to!", 'prefer A to B.'],
    avoid: ['"I\'d like going…".', '"Yes, I do" a una invitación.', '"I\'d love." sin to.'],
    remember: "Si hay 'd, viene to."
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — like', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/like_1' },
    { name: 'Oxford Learner\'s Dictionaries — prefer', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/prefer' }
  ],
  verification: 'Patrones like doing / would like to do y prefer A to B verificados con las entradas del diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
