export default {
  id: 'A0-088',
  objective: 'Expresar gustos con I like / I don\'t like / I love / I hate, entendiendo que la estructura es al revés que "me gusta".',
  learn: ['I like + sustantivo (I like pizza).', 'I don\'t like… (negativo con don\'t).', 'Escala: love > like > don\'t mind > don\'t like > hate.', 'Plural general: I like dogs (no "the dogs").', 'Do you like…? — Yes, I do. / No, I don\'t.'],
  realLife: 'Hablar de gustos es la forma más rápida de conectar con alguien: comida, música, deportes, series.',
  prereq: ['A0-087 First Action Verbs'],
  sections: [
    { type: 'grammar', title: '1. Al revés que el español', html: `
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td><b>Me</b> gusta la pizza.</td><td><b>I</b> like pizza.</td></tr>
<tr><td><b>Me</b> gustan los perros.</td><td><b>I</b> like dogs.</td></tr>
<tr><td><b>No me</b> gusta el café.</td><td><b>I don't</b> like coffee.</td></tr></table>
<p>En inglés, <b>la persona es el sujeto</b> (I) y lo que gusta es el objeto. El verbo no cambia si la cosa es plural: <i>I like dogs</i> (no "I likes"). Y en sentido general, <b>sin the</b>: <i>I like music</i>.</p>` },
    { type: 'grammar', title: '2. Escala y preguntas', html: `
<p>❤️ <b>love</b> → 🙂 <b>like</b> → 😐 <b>don't mind</b> (no me molesta) → 🙁 <b>don't like</b> → 😖 <b>hate</b> (odio)</p>
<ul><li><b>Do you like</b> cats? — <b>Yes, I do.</b> / <b>No, I don't.</b></li>
<li>Con verbos: <i>I like <b>reading</b>. I love <b>dancing</b>.</i> (verbo + -ing)</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'like', es: 'gustar (I like = me gusta)', sounds: 'láik', ipa: 'laɪk', ex: 'I like chocolate.', exEs: 'Me gusta el chocolate.', notes: '' },
      { en: 'love', es: 'encantar, amar', sounds: 'lav', ipa: 'lʌv', ex: 'I love music!', exEs: '¡Me encanta la música!', notes: '' },
      { en: 'hate', es: 'odiar', sounds: 'jéit', ipa: 'heɪt', ex: 'I hate Mondays.', exEs: 'Odio los lunes.', notes: 'Es fuerte; a veces mejor: I really don\'t like…' },
      { en: "don't mind", es: 'no me molesta, me da igual', sounds: 'dount MÁIND', ipa: 'ˌdoʊnt ˈmaɪnd', ex: "I don't mind rain.", exEs: 'No me molesta la lluvia.', notes: '' },
      { en: 'music', es: 'música', sounds: 'MIÚ-zik', ipa: 'ˈmjuzɪk', ex: 'I like pop music.', exEs: 'Me gusta la música pop.', notes: '' },
      { en: 'movies', es: 'películas', sounds: 'MÚU-viz', ipa: 'ˈmuviz', ex: 'I love movies.', exEs: 'Me encantan las películas.', notes: 'Reino Unido: films.' },
      { en: 'sports', es: 'deportes', sounds: 'sports', ipa: 'spɔrts', ex: "I don't like sports.", exEs: 'No me gustan los deportes.', notes: '' },
      { en: 'reading', es: 'leer (la lectura)', sounds: 'RÍI-ding', ipa: 'ˈridɪŋ', ex: 'I like reading.', exEs: 'Me gusta leer.', notes: 'like + -ing.' },
      { en: 'dancing', es: 'bailar', sounds: 'DÆN-sing', ipa: 'ˈdænsɪŋ', ex: 'I love dancing.', exEs: 'Me encanta bailar.', notes: '' },
      { en: 'cooking', es: 'cocinar', sounds: 'KÚ-king', ipa: 'ˈkʊkɪŋ', ex: "I don't like cooking.", exEs: 'No me gusta cocinar.', notes: '' }
    ] },
    { type: 'pron', title: '4. don\'t', html: `<p><b>don't</b> /doʊnt/ tiene el diptongo "ou"; la t final a menudo casi no se oye: <i>I don't like</i> ≈ "ai-doun-LAIK".</p>`,
      items: [{ en: "I don't like coffee.", ipa: 'aɪ ˌdoʊnt ˈlaɪk ˈkɔfi' }, { en: 'Do you like dogs?', ipa: 'də jə ˈlaɪk ˈdɔɡz' }, { en: 'Yes, I do.', ipa: 'ˈjɛs aɪ ˈdu' }] },
    { type: 'secrets', items: [
      { t: 'I like it', d: 'like necesita objeto: "Do you like the movie?" — "Yes, I like it." (no "Yes, I like.")' },
      { t: 'I\'d like ≠ I like', d: "I'd like = quisiera (pedir). I like = me gusta (en general)." }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: conociéndose', lines: [
      { who: 'Ken', en: 'Do you like sports?', es: '¿Te gustan los deportes?' },
      { who: 'Jordan', en: "Not really. I don't like soccer, but I love dancing.", es: 'No mucho. No me gusta el fútbol, pero me encanta bailar.' },
      { who: 'Ken', en: 'Me too! Do you like salsa?', es: '¡A mí también! ¿Te gusta la salsa?' },
      { who: 'Jordan', en: 'Yes, I do! I love it.', es: '¡Sí! Me encanta.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Me gusta la música" →', options: ['Me like music.', 'I like music.', 'I like the music.'], answer: 1, explain: 'I like music.' },
    { type: 'mc', q: '"No me gusta el café" →', options: ["I don't like coffee.", 'I no like coffee.', "I'm not like coffee."], answer: 0, explain: "don't like." },
    { type: 'mc', q: '"Me gustan los gatos" →', options: ['I like cats.', 'I likes cats.', 'I like the cats.'], answer: 0, explain: 'like no cambia; general sin the.' },
    { type: 'match', pairs: [['love', 'encantar'], ['hate', 'odiar'], ["don't mind", 'me da igual'], ['like', 'gustar']], explain: 'Escala.' },
    { type: 'listen', say: "I don't like cooking", options: ["I don't like cooking", 'I like cooking', "I don't like cookies"], answer: 0, explain: "don't like." },
    { type: 'fill', q: 'Do you like dogs? — Yes, I ___.', answers: ['do'], explain: 'Yes, I do.' },
    { type: 'write', q: 'Escribe 2 cosas que te encantan, 2 que te gustan y 2 que no te gustan.', model: "I love music and dancing. I like movies and coffee. I don't like sports or Mondays.", checklist: ['¿Sujeto I en todas?', '¿Sin the en sentido general?', "¿don't en negativo?"] }
  ],
  test: [
    { type: 'mc', q: '"Me encanta bailar" →', options: ['I love dancing.', 'I love dance me.', 'Me love dancing.'], answer: 0, explain: 'love + -ing.' },
    { type: 'mc', q: 'Do you like pizza? — No:', options: ["No, I don't.", "No, I'm not.", 'No, I like not.'], answer: 0, explain: "No, I don't." },
    { type: 'mc', q: '"Do you like the song?" — Sí:', options: ['Yes, I like.', 'Yes, I like it.'], answer: 1, explain: 'like + it.' },
    { type: 'mc', q: '"I\'d like a coffee" significa…', options: ['me gusta el café', 'quisiera un café'], answer: 1, explain: 'Pedir.' },
    { type: 'mc', q: 'De más a menos:', options: ["love, like, don't mind, don't like, hate", "like, love, hate, don't like"], answer: 0, explain: 'Escala.' },
    { type: 'listen', say: 'I hate Mondays', options: ['I hate Mondays', 'I hate money', 'I ate Mondays'], answer: 0, explain: 'hate.' },
    { type: 'listen', say: 'Do you like movies?', options: ['Do you like movies?', 'Do you like music?', 'You like movies.'], answer: 0, explain: 'movies.' },
    { type: 'fill', q: "I ___ like sports. (no)", answers: ["don't", 'do not'], explain: "don't." },
    { type: 'translate', dir: 'es-en', q: 'Me gustan los perros.', answers: ['I like dogs', 'I like dogs.'], explain: 'I like dogs.' },
    { type: 'translate', dir: 'es-en', q: 'No me gusta el café.', answers: ["I don't like coffee", "I don't like coffee.", 'I do not like coffee', 'I do not like coffee.'], explain: "I don't like coffee." }
  ],
  summary: { rules: ['I like + cosa (sin the en general).', "I don't like…", 'Do you like…? — Yes, I do / No, I don\'t.', 'like/love + -ing.'], avoid: ['"Me like", "I no like".', '"Yes, I like" sin it.'], remember: 'En inglés tú eres el sujeto: I like…' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
