export default {
  id: 'A1-084',
  objective: 'Preguntar por medidas, cantidades, frecuencia y duración con How + adjetivo/adverbio: How tall…?, How far…?, How long…?, How old…? y responder con números y unidades.',
  learn: [
    'How + adjetivo + be + sujeto?: How tall are you? / How far is it?',
    'How long…? para duración y longitud: How long does it take?',
    'Repaso: How much / How many / How often / How old.',
    'Respuestas con medidas: meters, kilometers, minutes, years old; feet e inches en EE. UU.'
  ],
  realLife: 'Para planear viajes (How far is it? How long does it take?), describir personas, dar datos personales y entender a quienes miden en pies y millas.',
  prereq: ['A1-081 Question Word Order', 'A1-054 How Much? How Many?', 'A1-013 How Often...?'],
  sections: [
    { type: 'grammar', title: '1. How + adjetivo', html: `
<table class="t"><tr><th>Pregunta</th><th>Pregunta por…</th><th>Respuesta modelo</th></tr>
<tr><td>How <b>old</b> are you?</td><td>edad</td><td>I'm 28 (years old).</td></tr>
<tr><td>How <b>tall</b> are you?</td><td>estatura</td><td>I'm 1.65 meters (one sixty-five).</td></tr>
<tr><td>How <b>far</b> is it?</td><td>distancia</td><td>It's 2 kilometers from here. / It's a 10-minute walk.</td></tr>
<tr><td>How <b>long</b> is the river?</td><td>longitud</td><td>It's about 6,400 km long.</td></tr>
<tr><td>How <b>big</b> is your apartment?</td><td>tamaño</td><td>It's 70 square meters.</td></tr>
<tr><td>How <b>high</b> is the mountain?</td><td>altura (cosas)</td><td>It's 6,768 meters high.</td></tr></table>
<p>Estructura: <b>How + adjetivo + be + sujeto</b>, o con otros verbos <b>How + adjetivo + do/does…</b>: <i>How <b>well</b> do you speak English?</i></p>` },
    { type: 'grammar', title: '2. How long…? (tiempo)', html: `
<ul>
<li><b>How long does it take</b> (to get there)? — ¿Cuánto (tiempo) se demora (en llegar)? → <i>It takes 20 minutes.</i></li>
<li><b>How long is</b> the movie? — ¿Cuánto dura la película? → <i>It's two hours long.</i></li>
<li><b>How long are you staying?</b> — ¿Cuánto tiempo te quedas? → <i>For a week.</i></li>
</ul>
<p><b>Repaso de la familia How:</b> How much (incontable, precio) · How many (contable) · How often (frecuencia) · How old (edad) · How about…? (sugerencia, A1-068).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'How tall…?', es: '¿Cuánto mide (de alto)…?', sounds: 'jau TÓL', ipa: 'ˈhaʊ ˈtɔl', ex: 'How tall is your brother?', exEs: '¿Cuánto mide tu hermano?', notes: 'Personas, edificios.' },
      { en: 'How far…?', es: '¿Qué tan lejos…?', sounds: 'jau FÁR', ipa: 'ˈhaʊ ˈfɑr', ex: 'How far is the airport?', exEs: '¿Qué tan lejos está el aeropuerto?', notes: '' },
      { en: 'How long…?', es: '¿Cuánto tiempo / qué largo…?', sounds: 'jau LÓNG', ipa: 'ˈhaʊ ˈlɔŋ', ex: 'How long is the flight?', exEs: '¿Cuánto dura el vuelo?', notes: 'Tiempo y longitud.' },
      { en: 'How old…?', es: '¿Cuántos años…?', sounds: 'jau ÓULD', ipa: 'ˈhaʊ ˈoʊld', ex: 'How old is your daughter?', exEs: '¿Cuántos años tiene tu hija?', notes: 'be, no have.' },
      { en: 'It takes…', es: 'Se demora… / Toma…', sounds: 'it TÉIKS', ipa: 'ɪt ˈteɪks', ex: 'It takes 15 minutes by bus.', exEs: 'Se demora 15 minutos en bus.', notes: 'Para duración de trayectos.' },
      { en: 'a 10-minute walk', es: 'a 10 minutos a pie', sounds: 'a ten MÍ-nit WÓK', ipa: 'ə ˈtɛn ˈmɪnət ˈwɔk', ex: "It's a 10-minute walk from here.", exEs: 'Está a 10 minutos caminando.', notes: 'minute sin -s (adjetivo).' },
      { en: 'meter', es: 'metro', sounds: 'MÍ-rer', ipa: 'ˈmitər', ex: "I'm one meter sixty.", exEs: 'Mido un metro sesenta.', notes: 'UK: metre.' },
      { en: 'kilometer', es: 'kilómetro', sounds: 'ki-LÁ-me-rer', ipa: 'kɪˈlɑmətər', ex: "It's five kilometers away.", exEs: 'Está a cinco kilómetros.', notes: 'También KÍ-lo-mi-rer.' },
      { en: 'feet / foot', es: 'pies / pie (≈ 30 cm)', sounds: 'FÍT / FÚT', ipa: 'fit / fʊt', ex: "He's six feet tall.", exEs: 'Mide seis pies (≈ 1,83 m).', notes: 'EE. UU. mide en pies.' },
      { en: 'mile', es: 'milla (≈ 1,6 km)', sounds: 'MÁIL', ipa: 'maɪl', ex: "It's two miles from here.", exEs: 'Está a dos millas de aquí.', notes: 'EE. UU. y Reino Unido.' },
      { en: 'away', es: 'de distancia', sounds: 'a-UÉI', ipa: 'əˈweɪ', ex: 'The beach is 3 km away.', exEs: 'La playa está a 3 km.', notes: 'número + away.' },
      { en: 'stay', es: 'quedarse', sounds: 'STÉI', ipa: 'steɪ', ex: 'How long are you staying?', exEs: '¿Cuánto tiempo te quedas?', notes: 'Pregunta típica en migraciones.' }
    ] },
    { type: 'pron', title: '4. How + acento', html: `<p>En estas preguntas el acento fuerte cae en el <b>adjetivo</b>: How <b>FAR</b> is it? How <b>LONG</b> does it take? El tono baja al final.</p>`,
      items: [{ en: 'How far is it?', ipa: 'ˈhaʊ ˈfɑr ɪz ɪt' }, { en: 'How long does it take?', ipa: 'ˈhaʊ ˈlɔŋ dəz ɪt ˈteɪk' }, { en: 'How tall are you?', ipa: 'ˈhaʊ ˈtɔl ər ju' }, { en: "It's a ten-minute walk.", ipa: 'ɪts ə ˈtɛn ˈmɪnət ˈwɔk' }] },
    { type: 'secrets', items: [
      { t: 'Edad con be', d: '"Tengo 30 años" = I\'m 30 (years old). ✗ I have 30 years. Es uno de los errores más típicos.' },
      { t: 'Estatura en EE. UU.', d: '5\'6" se lee "five feet six inches" o "five six" (≈ 1,68 m). Si te preguntan y no sabes convertir: "I\'m one sixty-eight, in meters."' },
      { t: 'a 10-minute walk', d: 'Cuando el número va delante de un sustantivo, la unidad no lleva -s y se usa guion: a two-hour flight, a five-day trip.' },
      { t: 'Migraciones', d: 'En el aeropuerto te preguntarán: "How long are you staying?" — "For two weeks." y "What\'s the purpose of your visit?" — "Tourism."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llegando a un hotel', lines: [
      { who: 'You', en: 'Excuse me, how far is the beach from here?', es: 'Disculpe, ¿qué tan lejos está la playa de aquí?' },
      { who: 'Receptionist', en: "It's about two kilometers away. It's a 25-minute walk.", es: 'Está a unos dos kilómetros. Son 25 minutos caminando.' },
      { who: 'You', en: 'And how long does it take by bus?', es: '¿Y cuánto se demora en bus?' },
      { who: 'Receptionist', en: 'About ten minutes. How long are you staying with us?', es: 'Unos diez minutos. ¿Cuánto tiempo se queda con nosotros?' },
      { who: 'You', en: 'Five nights. How often do the buses run?', es: 'Cinco noches. ¿Cada cuánto pasan los buses?' },
      { who: 'Receptionist', en: 'Every fifteen minutes. How many people are in your group?', es: 'Cada quince minutos. ¿Cuántas personas hay en su grupo?' },
      { who: 'You', en: 'Just two. Thank you!', es: 'Solo dos. ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Pregunta por la distancia:', options: ['How long is it?', 'How far is it?', 'How tall is it?'], answer: 1, explain: 'How far.' },
    { type: 'mc', q: '"Tengo 25 años":', options: ['I have 25 years.', "I'm 25 years old.", 'I am 25 years.'], answer: 1, explain: "I'm 25 (years old)." },
    { type: 'mc', q: '"How long does it take?" pregunta por…', options: ['la longitud', 'el tiempo que se demora', 'el precio'], answer: 1, explain: 'Duración.' },
    { type: 'fill', q: 'How ___ is your brother? — He\'s 1.80 m. (alto)', answers: ['tall'], explain: 'How tall.' },
    { type: 'fill', q: 'It ___ 20 minutes by bus. (se demora)', answers: ['takes'], explain: 'It takes.' },
    { type: 'fill', q: "It's a ten-___ walk. (minuto)", answers: ['minute'], explain: 'Sin -s delante del sustantivo.' },
    { type: 'match', pairs: [['How old…?', 'edad'], ['How far…?', 'distancia'], ['How often…?', 'frecuencia'], ['How many…?', 'cantidad (contable)']], explain: 'Familia How.' },
    { type: 'order', words: ['are', 'How', 'staying', 'you', 'long'], answer: 'How long are you staying', explain: 'How long + are you staying?' },
    { type: 'translate', dir: 'es-en', q: '¿Qué tan lejos está el aeropuerto?', answers: ['How far is the airport?', 'How far is the airport', 'How far away is the airport?'], explain: 'How far is…?' },
    { type: 'speak', say: 'How long does it take to get to the airport?', es: '¿Cuánto se demora en llegar al aeropuerto?' }
  ],
  test: [
    { type: 'mc', q: '"The beach is 3 km away" significa…', options: ['La playa está a 3 km.', 'La playa mide 3 km.', 'La playa se fue.'], answer: 0, explain: 'away = de distancia.' },
    { type: 'mc', q: 'Una milla es aproximadamente…', options: ['1,6 km', '30 cm', '1 km'], answer: 0, explain: '≈ 1,6 km.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['a two-hours flight', 'a two-hour flight', 'a two hour flights'], answer: 1, explain: 'Sin -s, con guion.' },
    { type: 'mc', q: '"How high is Huascarán?" pregunta por…', options: ['su altura', 'su edad', 'su distancia'], answer: 0, explain: 'high = altura.' },
    { type: 'listen', say: 'How far is it?', options: ['How far is it?', 'How fast is it?', 'How far is he?'], answer: 0, explain: 'far.' },
    { type: 'fill', q: 'How ___ is the movie? — Two hours. (duración)', answers: ['long'], explain: 'How long.' },
    { type: 'fill', q: 'How ___ is your apartment? — 70 square meters. (tamaño)', answers: ['big', 'large'], explain: 'How big.' },
    { type: 'fix', q: 'Corrige: "How old do you have?"', answers: ['How old are you?', 'How old are you'], explain: 'be, no have.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuánto tiempo te quedas?', answers: ['How long are you staying?', 'How long are you staying', 'How long will you stay?'], explain: 'How long are you staying?' },
    { type: 'translate', dir: 'en-es', q: "It's a 10-minute walk from here.", answers: ['Está a 10 minutos caminando de aquí', 'Está a diez minutos caminando de aquí', 'Está a 10 minutos a pie de aquí', 'Está a diez minutos a pie de aquí', 'Son 10 minutos caminando desde aquí'], explain: 'a 10-minute walk.' }
  ],
  summary: {
    rules: ['How + adjetivo + be + sujeto?: How tall / far / big / old…', 'How long does it take? → It takes…', "Edad con be: I'm 30.", 'a 10-minute walk (unidad sin -s).'],
    avoid: ['"I have 30 years".', '"a two-hours flight".', 'Confundir How far y How long.'],
    remember: 'How + adjetivo = ¿qué tan…?'
  },
  sources: [
    { name: 'Cambridge Dictionary — How', url: 'https://dictionary.cambridge.org/grammar/british-grammar/how' },
    { name: 'Oxford Learner\'s Dictionaries — take (time)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/take' }
  ],
  verification: 'Estructuras How + adjetivo e It takes contrastadas con Cambridge Grammar y Oxford. Altura del Huascarán (6768 m) y conversiones (milla ≈ 1,6 km; pie ≈ 30 cm) de conocimiento general. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
