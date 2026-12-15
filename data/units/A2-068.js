export default {
  id: 'A2-068',
  objective: 'Usar adjetivo + to + verbo: It\'s easy to learn, It\'s important to sleep well, I\'m happy to help, Nice to meet you.',
  learn: [
    'It\'s + adjetivo + to + verbo: It\'s hard to find a taxi.',
    'Con persona: It\'s difficult for me to wake up early.',
    'Sentimientos: I\'m happy / glad / sorry / surprised + to + verbo.',
    'Error típico: ✗ Is easy learn → ✓ It\'s easy to learn.'
  ],
  realLife: 'Para opinar ("It\'s important to save money"), ser amable ("I\'m happy to help", "Nice to see you") y explicar dificultades ("It\'s hard for me to understand fast speakers").',
  prereq: ['A2-061 The -ing Form as Subject', 'A2-054 Too and Enough'],
  sections: [
    { type: 'grammar', title: '1. It\'s + adjetivo + to', html: `
<p>Para opinar sobre una actividad, el inglés empieza con <b>It</b> (el español no lo necesita):</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>Es fácil aprender.</td><td><b>It's easy to learn</b>.</td></tr>
<tr><td>Es importante dormir bien.</td><td><b>It's important to sleep</b> well.</td></tr>
<tr><td>Es difícil encontrar un taxi aquí.</td><td><b>It's hard to find</b> a taxi here.</td></tr>
<tr><td>Fue lindo verte.</td><td><b>It was nice to see</b> you.</td></tr></table>
<p>❌ <i>Is easy learn.</i> — En inglés el sujeto <b>it</b> es obligatorio y el verbo lleva <b>to</b>.</p>
<p><b>Con una persona:</b> <i>It's difficult <b>for me to</b> wake up early.</i> (Me cuesta levantarme temprano.) — <i>It's easy <b>for kids to</b> learn languages.</i></p>
<p>Compara con A2-061: <i>Learning English is fun.</i> = <i>It's fun to learn English.</i> Las dos son naturales.</p>` },
    { type: 'grammar', title: '2. Sentimientos + to', html: `
<p>Para explicar <b>por qué</b> te sientes así, usa <b>adjetivo de sentimiento + to</b>:</p>
<ul>
<li><i>I'm <b>happy to help</b>.</i> (Con gusto ayudo.)</li>
<li><i>I'm <b>glad to hear</b> that.</i> (Me alegra oír eso.)</li>
<li><i>I'm <b>sorry to hear</b> that.</i> (Siento oír eso / Lamento escucharlo.)</li>
<li><i>She was <b>surprised to see</b> me.</i> (Se sorprendió al verme.)</li>
<li><i><b>Nice to meet</b> you.</i> = <i>It's nice to meet you.</i></li>
</ul>
<div class="card inner"><p>💡 <b>Ready, able, lucky</b> también: <i>Are you <b>ready to order</b>?</i> (¿Lista para pedir?) — <i>We were <b>lucky to find</b> a seat.</i> (Tuvimos suerte de encontrar asiento.)</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "It's easy to…", es: 'es fácil…', sounds: 'its ÍI-zi tu', ipa: 'ɪts ˈizi tə', ex: "It's easy to use this app.", exEs: 'Es fácil usar esta aplicación.', notes: '' },
      { en: "It's hard to…", es: 'es difícil…', sounds: 'its JÁRD tu', ipa: 'ɪts ˈhɑrd tə', ex: "It's hard to find parking here.", exEs: 'Es difícil encontrar estacionamiento aquí.', notes: 'hard = difficult (más informal).' },
      { en: 'important', es: 'importante', sounds: 'im-PÓR-tant', ipa: 'ɪmˈpɔrtnt', ex: "It's important to drink water.", exEs: 'Es importante tomar agua.', notes: '' },
      { en: 'dangerous', es: 'peligroso', sounds: 'DÉIN-ye-ros', ipa: 'ˈdeɪndʒərəs', ex: "It's dangerous to drive fast.", exEs: 'Es peligroso manejar rápido.', notes: '' },
      { en: "I'm happy to help.", es: 'Con gusto ayudo.', sounds: 'aim JÆ-pi tu JÉLP', ipa: 'aɪm ˈhæpi tə ˈhɛlp', ex: "Any questions? I'm happy to help.", exEs: '¿Alguna pregunta? Con gusto ayudo.', notes: 'Atención al cliente.' },
      { en: 'glad', es: 'contento, alegre', sounds: 'GLÆD', ipa: 'ˈɡlæd', ex: "I'm glad to hear you're better.", exEs: 'Me alegra saber que estás mejor.', notes: '' },
      { en: "I'm sorry to hear that.", es: 'Lamento oír eso.', sounds: 'aim SÁ-ri tu JÍR dæt', ipa: 'aɪm ˈsɑri tə ˈhɪr ˈðæt', ex: "You lost your phone? I'm sorry to hear that.", exEs: '¿Perdiste tu celular? Lamento oír eso.', notes: 'Empatía.' },
      { en: 'surprised', es: 'sorprendido', sounds: 'ser-PRÁIZD', ipa: 'sərˈpraɪzd', ex: 'She was surprised to see me.', exEs: 'Se sorprendió al verme.', notes: '' },
      { en: 'ready to', es: 'listo para', sounds: 'RÉ-di tu', ipa: 'ˈrɛdi tə', ex: 'Are you ready to order?', exEs: '¿Están listos para pedir?', notes: 'En restaurantes.' },
      { en: 'lucky', es: 'afortunado, con suerte', sounds: 'LÁ-ki', ipa: 'ˈlʌki', ex: 'We were lucky to get tickets.', exEs: 'Tuvimos suerte de conseguir entradas.', notes: '' },
      { en: 'Nice to see you.', es: 'Qué gusto verte.', sounds: 'NÁIS tu SÍI yu', ipa: 'ˈnaɪs tə ˈsi ju', ex: 'Hi, Ana! Nice to see you again.', exEs: '¡Hola, Ana! Qué gusto verte de nuevo.', notes: 'meet = conocer por primera vez.' },
      { en: 'for me to', es: 'para mí…', sounds: 'for MI tu', ipa: 'fər ˈmi tə', ex: "It's difficult for me to speak fast.", exEs: 'Me cuesta hablar rápido.', notes: '' }
    ] },
    { type: 'pron', title: '4. Ritmo: adjetivo fuerte, to débil', html: `<p>En <i>It's EA-sy to LEARN</i> se acentúan el adjetivo y el verbo; <i>it's</i> y <i>to</i> van rápidos y débiles.</p>`,
      items: [{ en: "It's easy to learn.", ipa: 'ɪts ˈizi tə ˈlɜrn' }, { en: "I'm happy to help.", ipa: 'aɪm ˈhæpi tə ˈhɛlp' }, { en: "I'm sorry to hear that.", ipa: 'aɪm ˈsɑri tə ˈhɪr ˈðæt' }, { en: 'Are you ready to order?', ipa: 'ər ju ˈrɛdi tə ˈɔrdər' }] },
    { type: 'secrets', items: [
      { t: 'El "it" fantasma', d: 'El español dice "Es fácil"; el inglés necesita sujeto: "It\'s easy". Olvidar el it es uno de los errores más típicos de hispanohablantes.' },
      { t: 'Me cuesta…', d: '"Me cuesta levantarme" no se traduce con cost. Di "It\'s hard for me to get up" o "Getting up is hard for me".' },
      { t: 'Frases de empatía', d: '"I\'m sorry to hear that" y "I\'m glad to hear that" son respuestas perfectas cuando alguien te cuenta una mala o buena noticia.' },
      { t: 'Meet vs. see', d: '"Nice to meet you" se dice la primera vez. Si ya conoces a la persona: "Nice to see you (again)".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reencuentro', lines: [
      { who: 'Lucía', en: 'Hi! Nice to see you again!', es: '¡Hola! ¡Qué gusto verte de nuevo!' },
      { who: 'You', en: "You too! I was surprised to get your message. How's your new job?", es: '¡Igualmente! Me sorprendió recibir tu mensaje. ¿Qué tal tu nuevo trabajo?' },
      { who: 'Lucía', en: "It's great, but it's hard to wake up at six every day.", es: 'Es genial, pero es difícil despertarme a las seis todos los días.' },
      { who: 'You', en: "I know! It's important to go to bed early.", es: '¡Lo sé! Es importante acostarse temprano.' },
      { who: 'Lucía', en: 'And my cat is sick.', es: 'Y mi gato está enfermo.' },
      { who: 'You', en: "Oh, I'm sorry to hear that. If you need anything, I'm happy to help.", es: 'Ay, lo siento mucho. Si necesitas algo, con gusto te ayudo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Es fácil aprender":', options: ['Is easy learn.', "It's easy to learn.", "It's easy learning to."], answer: 1, explain: "It's + adjetivo + to." },
    { type: 'mc', q: '"Me cuesta levantarme temprano":', options: ["It's hard for me to get up early.", 'It costs me get up early.', "I'm hard to get up early."], answer: 0, explain: 'It\'s hard for me to…' },
    { type: 'mc', q: 'Primera vez que conoces a alguien:', options: ['Nice to see you.', 'Nice to meet you.'], answer: 1, explain: 'meet = conocer.' },
    { type: 'fill', q: "It's important ___ water. (drink)", answers: ['to drink'], explain: 'adjetivo + to.' },
    { type: 'fill', q: "I'm sorry ___ that. (hear)", answers: ['to hear'], explain: 'sorry + to.' },
    { type: 'fill', q: 'Are you ready ___ ? (order)', answers: ['to order'], explain: 'ready + to.' },
    { type: 'match', pairs: [['lucky', 'con suerte'], ['dangerous', 'peligroso'], ['glad', 'contento'], ['surprised', 'sorprendido']], explain: 'Adjetivos.' },
    { type: 'fix', q: 'Corrige: "Is dangerous drive fast."', answers: ["It's dangerous to drive fast.", 'It is dangerous to drive fast.', "It's dangerous to drive fast"], explain: 'It + to.' },
    { type: 'translate', dir: 'es-en', q: 'Con gusto ayudo.', answers: ["I'm happy to help", 'I am happy to help', "I'm glad to help", "I'm happy to help."], explain: 'happy to help.' },
    { type: 'write', q: 'Escribe 3 opiniones con It\'s + adjetivo + to sobre aprender inglés.', model: "It's fun to learn new words. It's hard for me to understand movies without subtitles. It's important to practice every day.", checklist: ['Empiezas con It\'s', 'adjetivo + to + verbo base', 'Una oración con for me to'] }
  ],
  test: [
    { type: 'mc', q: '"Fue lindo verte":', options: ['It was nice to see you.', 'Was nice see you.', 'It was nice seeing to you.'], answer: 0, explain: 'It was + adjetivo + to.' },
    { type: 'mc', q: 'She was surprised ___ me.', options: ['to see', 'seeing', 'see'], answer: 0, explain: 'surprised + to.' },
    { type: 'mc', q: 'Alguien te dice "I lost my job." Respuesta adecuada:', options: ["I'm glad to hear that.", "I'm sorry to hear that.", 'Nice to meet you.'], answer: 1, explain: 'Empatía.' },
    { type: 'mc', q: '¿Cuál tiene el mismo significado que "Learning English is fun"?', options: ["It's fun to learn English.", 'Is fun learn English.', "It's fun learn English."], answer: 0, explain: 'Gerundio sujeto = It\'s + to.' },
    { type: 'listen', say: "It's hard to find a taxi here.", options: ["It's hard to find a taxi here.", "It's hard to find a table here.", "It's easy to find a taxi here."], answer: 0, explain: "It's hard to…" },
    { type: 'fill', q: 'We were lucky ___ tickets. (get)', answers: ['to get'], explain: 'lucky + to.' },
    { type: 'fill', q: "It's difficult ___ me to speak fast.", answers: ['for'], explain: 'for + persona + to.' },
    { type: 'fix', q: 'Corrige: "Is important sleep well."', answers: ["It's important to sleep well.", 'It is important to sleep well.', "It's important to sleep well"], explain: 'It + to.' },
    { type: 'translate', dir: 'es-en', q: 'Me alegra oír eso.', answers: ["I'm glad to hear that", 'I am glad to hear that', "I'm happy to hear that", "I'm glad to hear that."], explain: 'glad to hear.' },
    { type: 'order', words: ["It's", 'use', 'easy', 'app', 'this', 'to'], answer: "It's easy to use this app", explain: "It's + adjetivo + to." }
  ],
  summary: {
    rules: ["It's + adjetivo + to + verbo.", "It's + adjetivo + for + persona + to.", 'happy / glad / sorry / surprised / ready / lucky + to.', 'Nice to meet you (1.ª vez) / Nice to see you.'],
    avoid: ['Olvidar it: "Is easy…".', 'Olvidar to: "It\'s easy learn".', '"It costs me…" para "me cuesta".'],
    remember: 'Es fácil… = It\'s easy to…'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — easy', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/easy_1' },
    { name: 'Wikipedia — Dummy pronoun', url: 'https://en.wikipedia.org/wiki/Dummy_pronoun' }
  ],
  verification: 'Patrones it + adjetivo + to-infinitivo y adjetivos de sentimiento + to verificados con el diccionario Oxford (easy to do). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
