export default {
  id: 'A2-088',
  objective: 'Hablar del clima y las estaciones: describir el tiempo de hoy, el clima típico de un lugar y entender un pronóstico con will, going to y might.',
  learn: [
    'Preguntar: What\'s the weather like (today)? / What\'s the temperature?',
    'Sustantivo → adjetivo: sun → sunny, cloud → cloudy, rain → rainy, wind → windy, fog → foggy.',
    'Ahora vs. en general: It\'s raining (ahora). / It rains a lot in January (en general).',
    'Pronóstico: It will be sunny. / It\'s going to rain (lo veo venir). / It might snow.'
  ],
  realLife: 'Para conversar (el clima es el tema favorito de la charla casual), planear viajes, leer pronósticos en apps y describir el clima de tu ciudad a extranjeros.',
  prereq: ['A2-021 Will: Predictions', 'A2-024 Going To: Evidence', 'A2-044 May and Might'],
  sections: [
    { type: 'grammar', title: '1. Describir el tiempo', html: `
<table class="t"><tr><th>Sustantivo</th><th>Adjetivo</th><th>Verbo / frase</th></tr>
<tr><td>sun</td><td>It's <b>sunny</b>.</td><td>The sun is shining.</td></tr>
<tr><td>cloud</td><td>It's <b>cloudy</b>.</td><td>—</td></tr>
<tr><td>rain</td><td>It's <b>rainy</b>.</td><td>It's <b>raining</b>.</td></tr>
<tr><td>wind</td><td>It's <b>windy</b>.</td><td>—</td></tr>
<tr><td>fog</td><td>It's <b>foggy</b>.</td><td>—</td></tr>
<tr><td>snow</td><td>It's <b>snowy</b>.</td><td>It's <b>snowing</b>.</td></tr>
<tr><td>storm</td><td>It's <b>stormy</b>.</td><td>There's a storm.</td></tr></table>
<p><b>Temperatura:</b> <i>It's hot / warm / cool / cold / freezing.</i> — <i>It's 25 degrees.</i> (<i>degrees Celsius</i>; EE. UU. usa <i>Fahrenheit</i>.)</p>
<p><b>Humedad:</b> <i>It's humid</i> (húmedo, bochornoso). Para personas: <i>I'm hot / cold.</i> (no ✗ <i>I have cold</i>).</p>` },
    { type: 'grammar', title: '2. Clima típico y pronóstico', html: `
<p><b>Ahora</b> → presente continuo: <i>Look! It's <b>raining</b>.</i></p>
<p><b>En general</b> → presente simple: <i>It <b>rains</b> a lot in the Amazon. It <b>doesn't</b> rain much in Lima.</i></p>
<p><b>Estaciones:</b> <i><b>in</b> summer, <b>in</b> winter, <b>in</b> spring, <b>in</b> fall</i> (R. U.: autumn). <i>The <b>rainy season</b> / the <b>dry season</b>.</i></p>
<div class="card inner"><p><b>Pronóstico</b> (A2-021, A2-024, A2-044):</p>
<ul><li><i>Tomorrow <b>will be</b> sunny, with a high of 28 degrees.</i> (predicción)</li>
<li><i>Look at those clouds. It's <b>going to rain</b>.</i> (evidencia)</li>
<li><i>It <b>might</b> rain in the afternoon. Take an umbrella.</i> (posibilidad)</li></ul></div>
<p>En las apps verás: <i>high / low</i> (máxima / mínima), <i>chance of rain 60%</i> (probabilidad de lluvia).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "What's the weather like?", es: '¿Qué tiempo hace?', sounds: 'uáts de UÉ-der laik', ipa: 'ˈwʌts ðə ˈwɛðər ˌlaɪk', ex: "What's the weather like in Cusco today?", exEs: '¿Qué tiempo hace hoy en Cusco?', notes: '' },
      { en: 'sunny', es: 'soleado', sounds: 'SÁ-ni', ipa: 'ˈsʌni', ex: "It's sunny and warm.", exEs: 'Está soleado y templado.', notes: '' },
      { en: 'cloudy', es: 'nublado', sounds: 'KLÁU-di', ipa: 'ˈklaʊdi', ex: 'Lima is cloudy in winter.', exEs: 'Lima está nublada en invierno.', notes: '' },
      { en: 'foggy', es: 'con neblina', sounds: 'FÓ-gui', ipa: 'ˈfɔɡi', ex: "It's foggy this morning.", exEs: 'Hay neblina esta mañana.', notes: '' },
      { en: 'humid', es: 'húmedo', sounds: 'JIÚ-mid', ipa: 'ˈhjuməd', ex: "Lima is very humid.", exEs: 'Lima es muy húmeda.', notes: '' },
      { en: 'freezing', es: 'helado, muy frío', sounds: 'FRÍI-zing', ipa: 'ˈfrizɪŋ', ex: "It's freezing in Puno at night.", exEs: 'En Puno hace un frío helado de noche.', notes: '' },
      { en: 'degrees', es: 'grados', sounds: 'di-GRÍIZ', ipa: 'dɪˈɡriz', ex: "It's 18 degrees.", exEs: 'Hace 18 grados.', notes: '' },
      { en: 'forecast', es: 'pronóstico', sounds: 'FÓR-kæst', ipa: 'ˈfɔrˌkæst', ex: 'The forecast says it will rain.', exEs: 'El pronóstico dice que lloverá.', notes: '' },
      { en: 'umbrella', es: 'paraguas', sounds: 'am-BRÉ-la', ipa: 'ʌmˈbrɛlə', ex: 'Take an umbrella. It might rain.', exEs: 'Lleva paraguas. Podría llover.', notes: '' },
      { en: 'rainy season', es: 'temporada de lluvias', sounds: 'RÉI-ni SÍI-zon', ipa: 'ˈreɪni ˈsizn', ex: 'The rainy season in Cusco is from November to March.', exEs: 'La temporada de lluvias en Cusco va de noviembre a marzo.', notes: '' },
      { en: 'fall / autumn', es: 'otoño', sounds: 'FÓL / Ó-tom', ipa: 'ˈfɔl / ˈɔtəm', ex: 'I love the colors in fall.', exEs: 'Me encantan los colores en otoño.', notes: 'fall (EE. UU.).' },
      { en: 'chance of rain', es: 'probabilidad de lluvia', sounds: 'CHÆNS ov RÉIN', ipa: 'ˈtʃæns əv ˈreɪn', ex: "There's a 70% chance of rain.", exEs: 'Hay 70 % de probabilidad de lluvia.', notes: '' }
    ] },
    { type: 'pron', title: '4. weather / whether', html: `<p><b>weather</b> (clima) y <b>whether</b> (si) suenan igual: /ˈwɛðər/. La <b>th</b> es sonora /ð/. <b>humid</b> empieza con /hj/: "JIÚ-mid".</p>`,
      items: [{ en: 'weather', ipa: 'ˈwɛðər' }, { en: 'humid', ipa: 'ˈhjuməd' }, { en: 'forecast', ipa: 'ˈfɔrˌkæst' }, { en: "It's going to rain.", ipa: 'ɪts ˈɡoʊɪŋ tə ˈreɪn' }] },
    { type: 'secrets', items: [
      { t: 'Small talk', d: '"Lovely day, isn\'t it?" o "Cold today, huh?" son formas típicas de empezar a conversar con desconocidos en países de habla inglesa.' },
      { t: 'Tengo frío', d: '"I\'m cold" (no ✗ I have cold). "I have a cold" significa "tengo un resfriado". ¡Una sola palabra cambia todo!' },
      { t: 'Estaciones al revés', d: 'Si hablas con alguien del hemisferio norte, recuerda que su verano es tu invierno. Di el mes para evitar confusiones: "in July, our winter".' },
      { t: 'Lima sin lluvia', d: 'Para explicar el clima de Lima: "It almost never rains, but it\'s very humid and cloudy in winter. We call the light drizzle garúa."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planear una excursión', lines: [
      { who: 'Tom', en: "What's the weather going to be like in Cusco this weekend?", es: '¿Qué tiempo va a hacer en Cusco este fin de semana?' },
      { who: 'You', en: 'The forecast says it will be sunny in the morning, with a high of 19 degrees.', es: 'El pronóstico dice que estará soleado en la mañana, con una máxima de 19 grados.' },
      { who: 'Tom', en: 'And in the afternoon?', es: '¿Y en la tarde?' },
      { who: 'You', en: "There's a 60% chance of rain. It might rain after 3.", es: 'Hay 60 % de probabilidad de lluvia. Podría llover después de las 3.' },
      { who: 'Tom', en: "OK, so let's start the hike early.", es: 'Bueno, entonces empecemos la caminata temprano.' },
      { who: 'You', en: "Good idea. And bring a jacket. It's freezing at night!", es: 'Buena idea. Y lleva una chaqueta. ¡De noche hace un frío helado!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Qué tiempo hace?":', options: ["What's the weather like?", 'How is the weather like?', 'What weather does it do?'], answer: 0, explain: "What's the weather like?" },
    { type: 'mc', q: 'Mira por la ventana: ahora mismo llueve.', options: ['It rains.', "It's raining."], answer: 1, explain: 'Ahora: continuo.' },
    { type: 'mc', q: '"Tengo frío":', options: ['I have cold.', "I'm cold.", 'I have a cold.'], answer: 1, explain: "I'm cold." },
    { type: 'fill', q: 'cloud → It\'s ___ .', answers: ['cloudy'], explain: '-y.' },
    { type: 'fill', q: 'fog → It\'s ___ .', answers: ['foggy'], explain: 'Doble g.' },
    { type: 'fill', q: "It doesn't rain much ___ Lima.", answers: ['in'], explain: 'in + ciudad.' },
    { type: 'match', pairs: [['forecast', 'pronóstico'], ['humid', 'húmedo'], ['umbrella', 'paraguas'], ['freezing', 'helado']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Look! It rains."', answers: ["Look! It's raining.", 'Look! It is raining.', "Look! It's raining"], explain: 'Ahora mismo: presente continuo.' },
    { type: 'translate', dir: 'es-en', q: 'Podría llover en la tarde.', answers: ['It might rain in the afternoon', 'It may rain in the afternoon', 'It could rain in the afternoon', 'It might rain this afternoon'], explain: 'might.' },
    { type: 'write', q: 'Describe el clima de tu ciudad: en verano, en invierno y el pronóstico de mañana (4 oraciones).', model: "In Lima, it's hot and sunny in summer. In winter, it's cloudy and humid, but it almost never rains. Tomorrow will be cloudy, with a high of 18 degrees. It might be foggy in the morning.", checklist: ['Presente simple para el clima general', 'in summer / in winter', 'will o might para el pronóstico'] }
  ],
  test: [
    { type: 'mc', q: 'Ves nubes negras: "It\'s ___ rain."', options: ['going to', 'might'], answer: 0, explain: 'Evidencia: going to.' },
    { type: 'mc', q: '"There\'s a 70% chance of rain" significa…', options: ['Llueve el 70 % del día.', 'Hay 70 % de probabilidad de lluvia.', 'Llovió 70 mm.'], answer: 1, explain: 'chance of rain.' },
    { type: 'mc', q: '"I have a cold" significa…', options: ['Tengo frío.', 'Tengo un resfriado.'], answer: 1, explain: 'cold = resfriado.' },
    { type: 'mc', q: 'Otoño en inglés americano:', options: ['fall', 'spring', 'season'], answer: 0, explain: 'fall.' },
    { type: 'listen', say: "Tomorrow will be sunny, with a high of twenty-eight degrees.", options: ['Tomorrow will be sunny, with a high of twenty-eight degrees.', 'Tomorrow will be sunny, with a low of twenty-eight degrees.', 'Tomorrow will be cloudy, with a high of twenty-eight degrees.'], answer: 0, explain: 'high = máxima.' },
    { type: 'fill', q: "It's very ___ today. Hold your hat! (wind)", answers: ['windy'], explain: 'windy.' },
    { type: 'fill', q: "Take an ___ . It might rain.", answers: ['umbrella'], explain: 'umbrella.' },
    { type: 'fix', q: 'Corrige: "In the summer it is very sun."', answers: ["In the summer it's very sunny.", 'In the summer it is very sunny.', 'In summer it is very sunny.', "In summer it's very sunny."], explain: 'Adjetivo: sunny.' },
    { type: 'translate', dir: 'es-en', q: 'Hace 18 grados.', answers: ["It's 18 degrees", 'It is 18 degrees', "It's eighteen degrees", 'It is eighteen degrees'], explain: "It's + degrees." },
    { type: 'order', words: ['the', 'like', "What's", 'weather', 'today'], answer: "What's the weather like today", explain: 'Pregunta.' }
  ],
  summary: {
    rules: ["What's the weather like? — It's sunny / cloudy / windy…", "Ahora: It's raining. En general: It rains a lot in…", 'Pronóstico: will (predicción), going to (evidencia), might (posibilidad).', 'in summer / in winter / in the rainy season.'],
    avoid: ['"I have cold".', '"It is sun".', '"How is the weather like?".'],
    remember: 'Sustantivo + -y = adjetivo del clima.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — weather', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/weather_1' },
    { name: 'Wikipedia — Climate of Lima', url: 'https://en.wikipedia.org/wiki/Climate_of_Lima' }
  ],
  verification: 'Vocabulario del clima revisado con el diccionario Oxford. Clima de Lima (muy poca lluvia, humedad alta, invierno nublado con garúa) y temporada de lluvias de Cusco (aprox. noviembre a marzo) son datos de conocimiento general; ver la fuente sobre Lima. Temperaturas de los diálogos son ejemplos. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
