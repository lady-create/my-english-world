export default {
  id: 'A2-033',
  objective: 'Distinguir have been (to) — fue y ya volvió / experiencia — de have gone (to) — fue y todavía está allí.',
  learn: ["She's been to Rome = fue y volvió (o: tiene esa experiencia).", "She's gone to Rome = se fue y sigue allí.", 'been to + lugar para experiencias de viaje.', 'Pronunciación de been y gone.'],
  realLife: '"Where\'s Ana?" — "She\'s gone to the bank." (No está.) / "I\'ve been to the bank." (Fui y ya volví.)',
  prereq: ['A2-032 Ever and Never'],
  sections: [
    { type: 'grammar', title: '1. La diferencia', html: `
<table><tr><th>have/has been to</th><th>have/has gone to</th></tr>
<tr><td>Fue y <b>volvió</b>.</td><td>Fue y <b>sigue allí</b> (o va de camino).</td></tr>
<tr><td>I<b>'ve been to</b> the supermarket. (Aquí están las compras.)</td><td>Mom<b>'s gone to</b> the supermarket. (No está en casa.)</td></tr>
<tr><td>She<b>'s been to</b> Rome three times. (experiencia)</td><td>She<b>'s gone to</b> Rome. (Ahora está en Roma.)</td></tr></table>
<p>Por eso no tiene sentido decir "<i>I've gone to Rome</i>" hablando contigo aquí: ¡estarías en Roma!</p>` },
    { type: 'vocab', title: '2. Vocabulario', items: [
      { en: 'been', es: 'estado, ido (y vuelto)', sounds: 'bin', ipa: 'bɪn', ex: "I've been to Cusco.", exEs: 'He estado en Cusco.', notes: 'Participio de be. RU: también /biːn/.' },
      { en: 'gone', es: 'ido (y no vuelto)', sounds: 'gon', ipa: 'ɡɔn', ex: "He's gone home.", exEs: 'Se ha ido a casa.', notes: 'Muchos americanos dicen /ɡɑn/.' },
      { en: 'go out', es: 'salir', sounds: 'gou ÁUT', ipa: 'ˌɡoʊ ˈaʊt', ex: "She's gone out.", exEs: 'Ha salido.', notes: '' },
      { en: 'go home', es: 'irse a casa', sounds: 'gou JOUM', ipa: 'ˌɡoʊ ˈhoʊm', ex: "They've gone home.", exEs: 'Se han ido a casa.', notes: 'Sin "to".' }
    ] },
    { type: 'secrets', items: [
      { t: '"Estar en" + experiencia = been to', d: '"¿Has estado en Cusco?" se dice "Have you been TO Cusco?" (no "in Cusco"), porque implica ir y volver.' },
      { t: 'En inglés americano, muy coloquial', d: 'Oirás "Where have you been?" (¿Dónde has estado?) cuando alguien llega tarde.' }
    ] },
    { type: 'dialogue', title: '3. ¿Dónde está?', lines: [
      { who: 'Sam', en: 'Hi! Is Jordan here?', es: '¡Hola! ¿Está Jordan?' },
      { who: 'Mia', en: "No, she's gone to the post office. She'll be back soon.", es: 'No, ha ido a la oficina de correos. Volverá pronto.' },
      { who: 'Jordan', en: "I'm back! I've been to the post office and the bank.", es: '¡Ya volví! He ido a correos y al banco.' },
      { who: 'Sam', en: 'Great! Have you been to the new café on Main Street?', es: '¡Genial! ¿Has ido al nuevo café de la calle principal?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Ana no está: "She\'s ___ to the gym."', options: ['been', 'gone'], answer: 1, explain: 'Sigue allí.' },
    { type: 'mc', q: 'Ya volviste: "I\'ve ___ to the store. Here\'s the milk."', options: ['been', 'gone'], answer: 0, explain: 'Volvió.' },
    { type: 'mc', q: 'Experiencia: "Have you ever ___ to Japan?"', options: ['been', 'gone'], answer: 0, explain: 'been to.' },
    { type: 'fill', q: 'Have you ___ to Arequipa? (estado)', answers: ['been'], explain: 'been.' },
    { type: 'listen', say: "He's gone home.", options: ["He's gone home.", "He's been home."], answer: 0, explain: 'gone.' },
    { type: 'translate', dir: 'es-en', q: 'He estado en Brasil dos veces.', answers: ["I've been to Brazil twice", 'I have been to Brazil twice', "I've been to Brazil two times"], explain: 'been to.' }
  ],
  test: [
    { type: 'mc', q: '"Where\'s Dad?" — "He\'s ___ to work."', options: ['been', 'gone'], answer: 1, explain: 'No está.' },
    { type: 'mc', q: '"I\'ve ___ to Mexico three times."', options: ['been', 'gone'], answer: 0, explain: 'Experiencia.' },
    { type: 'mc', q: '"She\'s been to London" significa…', options: ['Está en Londres ahora.', 'Ha estado en Londres (y volvió).'], answer: 1, explain: 'been.' },
    { type: 'mc', q: '"They\'ve gone to the beach" significa…', options: ['Están en la playa ahora.', 'Tienen experiencia de playa.'], answer: 0, explain: 'gone.' },
    { type: 'mc', q: '"¿Has estado en Cusco?"', options: ['Have you been to Cusco?', 'Have you gone to Cusco?'], answer: 0, explain: 'been to.' },
    { type: 'fill', q: "Where have you ___? I was worried! (estado)", answers: ['been'], explain: 'Where have you been?' },
    { type: 'fill', q: "Sorry, Mr. Díaz has ___ home. Call tomorrow.", answers: ['gone'], explain: 'No está.' },
    { type: 'fix', q: 'Corrige (estás en tu casa hablando): "I\'ve gone to Japan twice."', answers: ["I've been to Japan twice", 'I have been to Japan twice'], explain: 'been to.' },
    { type: 'order', words: ['been', 'Have', 'to', 'you', 'Lima'], answer: 'Have you been to Lima', explain: 'been to.' },
    { type: 'translate', dir: 'es-en', q: 'Se ha ido a casa.', answers: ["He's gone home", 'He has gone home', "She's gone home", 'She has gone home'], explain: 'gone home.' }
  ],
  summary: { rules: ['been to = fue y volvió / experiencia.', 'gone to = fue y sigue allí.'], avoid: ["I've gone to + lugar (hablando aquí)."], remember: 'go home: sin to.' },
  sources: [
    { name: 'British Council LearnEnglish — Present perfect', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Diferencia been to / gone to contrastada con British Council ("She\'s gone to Rome" = sigue allí). Las pronunciaciones /bɪn/ y /ɡɔn/ (con variante /ɡɑn/) siguen la clave americana de Oxford; la variante británica /biːn/ no se contrastó en esta sesión.'
};
