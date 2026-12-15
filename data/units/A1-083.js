export default {
  id: 'A1-083',
  objective: 'Hacer preguntas más precisas con What + sustantivo (What color…?, What time…?) y What kind of…? / What type of…?, y responderlas.',
  learn: [
    'What + sustantivo + auxiliar + sujeto…?: What color is your car? / What size do you need?',
    'What kind of + sustantivo…? = ¿Qué tipo de…?: What kind of music do you like?',
    'Responder: I like all kinds of… / Mostly… / Any kind.',
    'What vs. Which + sustantivo: opciones abiertas o limitadas.'
  ],
  realLife: 'Para conversar sobre gustos (música, películas, comida), pedir en tiendas y restaurantes, y conocer mejor a las personas.',
  prereq: ['A1-081 Question Word Order', 'A1-018 Talking About Preferences'],
  sections: [
    { type: 'grammar', title: '1. What + sustantivo', html: `
<p>Puedes poner un sustantivo justo después de <b>what</b> para precisar la pregunta:</p>
<table class="t"><tr><th>Pregunta</th><th>Significado</th></tr>
<tr><td><b>What color</b> is your bag?</td><td>¿De qué color es tu bolso?</td></tr>
<tr><td><b>What time</b> do you get up?</td><td>¿A qué hora te levantas?</td></tr>
<tr><td><b>What size</b> are you?</td><td>¿Qué talla eres?</td></tr>
<tr><td><b>What day</b> is the party?</td><td>¿Qué día es la fiesta?</td></tr>
<tr><td><b>What languages</b> do you speak?</td><td>¿Qué idiomas hablas?</td></tr></table>
<p>Después del sustantivo sigue el orden normal de pregunta (QASI). ✗ <i>What color your bag is?</i></p>` },
    { type: 'grammar', title: '2. What kind of…?', html: `
<p><b>What kind of</b> + sustantivo = ¿Qué tipo de…? (también <b>What type of</b>, un poco más formal; y <b>What sort of</b>, británico).</p>
<ul>
<li><i>What kind of music do you like?</i> — I like pop and salsa.</li>
<li><i>What kind of food is it?</i> — It's Thai food.</li>
<li><i>What kind of job do you have?</i> — I work in sales.</li>
</ul>
<p><b>Respuestas útiles:</b> <i>All kinds of music.</i> (todo tipo) · <i>Mostly rock.</i> (sobre todo) · <i>I'm not sure. Any kind.</i> · <i>It's a kind of soup.</i> (es una especie de sopa).</p>
<p><b>Which + sustantivo</b> cuando las opciones son pocas y conocidas: <i>Which bus goes to the airport, the 5 or the 7?</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'What kind of…?', es: '¿Qué tipo de…?', sounds: 'wat KÁIN-dov', ipa: 'ˈwʌt ˈkaɪnd əv', ex: 'What kind of movies do you like?', exEs: '¿Qué tipo de películas te gustan?', notes: 'of débil: "káin-dov".' },
      { en: 'What color…?', es: '¿De qué color…?', sounds: 'wat KÓ-ler', ipa: 'ˈwʌt ˈkʌlər', ex: 'What color are your eyes?', exEs: '¿De qué color son tus ojos?', notes: 'UK: colour.' },
      { en: 'What size…?', es: '¿Qué talla/tamaño…?', sounds: 'wat SÁIZ', ipa: 'ˈwʌt ˈsaɪz', ex: 'What size pizza do you want?', exEs: '¿De qué tamaño quieres la pizza?', notes: '' },
      { en: 'What time…?', es: '¿A qué hora…?', sounds: 'wat TÁIM', ipa: 'ˈwʌt ˈtaɪm', ex: 'What time is it?', exEs: '¿Qué hora es?', notes: '' },
      { en: 'What languages…?', es: '¿Qué idiomas…?', sounds: 'wat LÆN-gui-chez', ipa: 'ˈwʌt ˈlæŋɡwɪdʒəz', ex: 'What languages do you speak?', exEs: '¿Qué idiomas hablas?', notes: '' },
      { en: 'all kinds of', es: 'todo tipo de', sounds: 'ol KÁINZ ov', ipa: 'ˈɔl ˈkaɪndz əv', ex: 'I like all kinds of music.', exEs: 'Me gusta todo tipo de música.', notes: '' },
      { en: 'mostly', es: 'sobre todo, mayormente', sounds: 'MÓUST-li', ipa: 'ˈmoʊstli', ex: 'Mostly jazz and pop.', exEs: 'Sobre todo jazz y pop.', notes: '' },
      { en: 'genre', es: 'género (música, cine)', sounds: 'YÁN-ra', ipa: 'ˈʒɑnrə', ex: "What's your favorite movie genre?", exEs: '¿Cuál es tu género de película favorito?', notes: 'Palabra francesa: /ʒ/.' },
      { en: 'comedy', es: 'comedia', sounds: 'KÁ-me-di', ipa: 'ˈkɑmədi', ex: 'I love comedies.', exEs: 'Me encantan las comedias.', notes: 'horror, drama, action, romance…' },
      { en: 'spicy food', es: 'comida picante', sounds: 'SPÁI-si FÚD', ipa: 'ˈspaɪsi ˈfud', ex: 'What kind of food do you like? — Spicy food!', exEs: '¿Qué comida te gusta? — ¡Comida picante!', notes: '' },
      { en: 'brand', es: 'marca', sounds: 'BRÆND', ipa: 'brænd', ex: 'What brand is your phone?', exEs: '¿De qué marca es tu celular?', notes: '' },
      { en: 'a kind of', es: 'una especie de', sounds: 'a KÁIN-dov', ipa: 'ə ˈkaɪnd əv', ex: "Ceviche is a kind of raw fish dish.", exEs: 'El ceviche es una especie de plato de pescado crudo.', notes: 'Para explicar cosas de tu cultura.' }
    ] },
    { type: 'pron', title: '4. kind of: se unen', html: `<p><i>kind of</i> se pronuncia de corrido: "KÁIN-dəv". En conversación informal incluso "KÁIN-də" (escrito <i>kinda</i>, A1-059).</p>`,
      items: [{ en: 'What kind of music do you like?', ipa: 'ˈwʌt ˈkaɪnd əv ˈmjuzɪk də ju ˈlaɪk' }, { en: 'What color is it?', ipa: 'ˈwʌt ˈkʌlər ɪz ɪt' }, { en: 'all kinds of', ipa: 'ˈɔl ˈkaɪndz əv' }, { en: 'genre', ipa: 'ˈʒɑnrə' }] },
    { type: 'secrets', items: [
      { t: 'Explica tu cultura', d: '"It\'s a kind of…" te salva cuando no hay traducción: "Chicha morada is a kind of purple corn drink."' },
      { t: 'What kind of = interés real', d: 'Preguntar "What kind of…?" muestra interés y abre conversación. Es mucho mejor que un simple "Do you like music?".' },
      { t: 'kind = amable', d: 'kind también es adjetivo: "She\'s very kind" (es muy amable). Contexto distinto, misma palabra.' },
      { t: 'What … like? vs. What kind of…?', d: '"What\'s the food like?" = ¿Cómo es la comida (buena, mala)? "What kind of food is it?" = ¿Qué tipo de comida es (china, italiana)?' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: chat en una app de intercambio', lines: [
      { who: 'Kim', en: 'Hi! What kind of music do you like?', es: '¡Hola! ¿Qué tipo de música te gusta?' },
      { who: 'You', en: 'All kinds, but mostly Latin pop and rock. What about you?', es: 'De todo tipo, pero sobre todo pop latino y rock. ¿Y tú?' },
      { who: 'Kim', en: 'K-pop, of course! What kind of food do you eat in Peru?', es: '¡K-pop, por supuesto! ¿Qué tipo de comida comen en el Perú?' },
      { who: 'You', en: "A lot of seafood. Ceviche is a kind of raw fish with lemon. It's delicious!", es: 'Muchos mariscos. El ceviche es una especie de pescado crudo con limón. ¡Es delicioso!' },
      { who: 'Kim', en: 'Wow! What languages do you speak?', es: '¡Guau! ¿Qué idiomas hablas?' },
      { who: 'You', en: 'Spanish and a little English. What time is it in Seoul now?', es: 'Español y un poco de inglés. ¿Qué hora es en Seúl ahora?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Qué tipo de películas te gustan?"', options: ['What kind of movies do you like?', 'What kind movies you like?', 'Which type movies like you?'], answer: 0, explain: 'What kind of + sustantivo + do you…' },
    { type: 'mc', q: '"¿De qué color es tu carro?"', options: ['What color your car is?', 'What color is your car?', 'Which is color your car?'], answer: 1, explain: 'What color + is + sujeto.' },
    { type: 'mc', q: '"Mostly rock" significa…', options: ['Sobre todo rock', 'Mucho rock', 'Solo rock'], answer: 0, explain: 'mostly = mayormente.' },
    { type: 'fill', q: 'What ___ of food do you like?', answers: ['kind', 'type', 'sort'], explain: 'What kind of…?' },
    { type: 'fill', q: 'I like all ___ of music. (tipos)', answers: ['kinds', 'types', 'sorts'], explain: 'all kinds of.' },
    { type: 'fill', q: 'What ___ is your phone? (marca)', answers: ['brand'], explain: 'brand.' },
    { type: 'match', pairs: [['What size…?', '¿Qué talla…?'], ['What time…?', '¿A qué hora…?'], ['genre', 'género'], ['a kind of', 'una especie de']], explain: 'Vocabulario.' },
    { type: 'order', words: ['do', 'What', 'you', 'speak', 'languages'], answer: 'What languages do you speak', explain: 'What + sustantivo + do you…' },
    { type: 'translate', dir: 'es-en', q: 'El ceviche es una especie de plato de pescado.', answers: ['Ceviche is a kind of fish dish', 'Ceviche is a type of fish dish', 'Ceviche is a kind of fish dish.'], explain: 'a kind of.' },
    { type: 'speak', say: 'What kind of music do you like?', es: '¿Qué tipo de música te gusta?' }
  ],
  test: [
    { type: 'mc', q: 'Pregunta por el tipo de comida (no la calidad):', options: ["What's the food like?", 'What kind of food is it?', 'Do you like the food?'], answer: 1, explain: 'What kind of = tipo.' },
    { type: 'mc', q: 'Dos opciones conocidas (bus 5 o 7):', options: ['What bus…?', 'Which bus…?', 'Who bus…?'], answer: 1, explain: 'Which = opciones limitadas.' },
    { type: 'mc', q: '"She\'s very kind" significa…', options: ['Es muy amable.', 'Es de un tipo.', 'Es muy rara.'], answer: 0, explain: 'kind = amable (adjetivo).' },
    { type: 'mc', q: 'Pronunciación de "genre":', options: ['/ˈdʒɛnrə/', '/ˈʒɑnrə/', '/ˈɡɛnər/'], answer: 1, explain: '/ʒ/ inicial.' },
    { type: 'listen', say: 'What kind of job do you have?', options: ['What kind of job do you have?', 'What kind of jam do you have?', 'What time is your job?'], answer: 0, explain: 'job.' },
    { type: 'fill', q: 'What ___ do you need? Small, medium or large? (talla)', answers: ['size'], explain: 'What size.' },
    { type: 'fill', q: 'What ___ do you get up? (hora)', answers: ['time'], explain: 'What time.' },
    { type: 'fix', q: 'Corrige: "What kind of music you like?"', answers: ['What kind of music do you like?', 'What kind of music do you like'], explain: 'Falta do.' },
    { type: 'translate', dir: 'es-en', q: '¿De qué color son tus ojos?', answers: ['What color are your eyes?', 'What colour are your eyes?', 'What color are your eyes'], explain: 'What color + are.' },
    { type: 'translate', dir: 'es-en', q: 'Me gusta todo tipo de comida.', answers: ['I like all kinds of food', 'I like all types of food', 'I like every kind of food', 'I like all kinds of food.'], explain: 'all kinds of.' }
  ],
  summary: {
    rules: ['What + sustantivo + orden de pregunta: What color is…? / What time do…?', 'What kind/type of + sustantivo…?', 'Respuestas: all kinds of / mostly / a kind of.', 'Which + sustantivo: opciones limitadas.'],
    avoid: ['"What kind music…" (falta of).', '"What color your car is?"', 'Confundir What kind of con What … like?'],
    remember: 'What kind of…? abre cualquier conversación.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Kind of, sort of, type of', url: 'https://dictionary.cambridge.org/grammar/british-grammar/kind-of-sort-of-type-of' },
    { name: 'Oxford Learner\'s Dictionaries — genre', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/genre' }
  ],
  verification: 'Uso de kind of / type of contrastado con Cambridge Grammar; pronunciación de genre según Oxford (clave americana). Resto de transcripciones pendientes de contraste entrada por entrada.'
};
