export default {
  id: 'A0-084',
  objective: 'Hablar del clima con It\'s + adjetivo (It\'s sunny) e It\'s + -ing (It\'s raining), y preguntar "What\'s the weather like?".',
  learn: ['It\'s sunny / cloudy / windy / rainy / snowy.', 'It\'s raining / It\'s snowing (ahora).', 'Temperatura: hot, warm, cool, cold.', 'Grados Celsius y Fahrenheit.', 'What\'s the weather like?'],
  realLife: 'El clima es el tema de conversación social por excelencia en países de habla inglesa, especialmente en el Reino Unido.',
  prereq: ['A0-083 The Body'],
  sections: [
    { type: 'grammar', title: '1. It\'s + clima', html: `
<table class="t"><tr><th>Sustantivo</th><th>Adjetivo (It's…)</th><th>Ahora mismo (It's…ing)</th></tr>
<tr><td>sun</td><td>sunny</td><td>—</td></tr>
<tr><td>cloud</td><td>cloudy</td><td>—</td></tr>
<tr><td>wind</td><td>windy</td><td>—</td></tr>
<tr><td>rain</td><td>rainy</td><td>It's raining.</td></tr>
<tr><td>snow</td><td>snowy</td><td>It's snowing.</td></tr>
<tr><td>fog</td><td>foggy</td><td>—</td></tr></table>
<p>Recuerda el <b>it</b> impersonal (A0-022): <i>It's cold</i> (hace frío), no "Is cold" ni "Makes cold".</p>` },
    { type: 'grammar', title: '2. Temperatura y pregunta', html: `
<ul><li>Escala: <b>hot</b> (caluroso) → <b>warm</b> (templado, cálido) → <b>cool</b> (fresco) → <b>cold</b> (frío) → <b>freezing</b> (helado).</li>
<li><b>What's the weather like?</b> (¿Qué tal el clima?) — It's sunny and warm.</li>
<li>EE. UU. usa <b>Fahrenheit</b>: 32 °F = 0 °C; 68 °F ≈ 20 °C; 86 °F = 30 °C. "It's 25 degrees" en Perú = Celsius.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'weather', es: 'clima, tiempo (atmosférico)', sounds: 'UÉ-der (d suave)', ipa: 'ˈwɛðər', ex: "What's the weather like?", exEs: '¿Qué tal el clima?', notes: 'Suena igual que whether (si).' },
      { en: 'sunny', es: 'soleado', sounds: 'SÁ-ni', ipa: 'ˈsʌni', ex: "It's sunny today.", exEs: 'Hoy está soleado.', notes: '' },
      { en: 'cloudy', es: 'nublado', sounds: 'KLÁU-di', ipa: 'ˈklaʊdi', ex: "It's cloudy in Lima.", exEs: 'Está nublado en Lima.', notes: '' },
      { en: 'windy', es: 'ventoso, hace viento', sounds: 'UÍN-di', ipa: 'ˈwɪndi', ex: "It's very windy.", exEs: 'Hace mucho viento.', notes: '' },
      { en: 'rain', es: 'lluvia; llover', sounds: 'réin', ipa: 'reɪn', ex: "It's raining.", exEs: 'Está lloviendo.', notes: '' },
      { en: 'snow', es: 'nieve; nevar', sounds: 'snóu', ipa: 'snoʊ', ex: "It's snowing!", exEs: '¡Está nevando!', notes: '' },
      { en: 'warm', es: 'templado, cálido', sounds: 'uorm', ipa: 'wɔrm', ex: "It's warm today.", exEs: 'Hoy está templado.', notes: 'Suena parecido a worm /wərm/ (gusano), ¡cuidado!' },
      { en: 'cool', es: 'fresco; genial (informal)', sounds: 'kuul', ipa: 'kul', ex: "It's cool in the evening.", exEs: 'Hace fresco por la noche.', notes: '' },
      { en: 'freezing', es: 'helado, muy frío', sounds: 'FRÍI-zing', ipa: 'ˈfrizɪŋ', ex: "It's freezing!", exEs: '¡Hace un frío terrible!', notes: '' },
      { en: 'degrees', es: 'grados', sounds: 'di-GRÍIZ', ipa: 'dɪˈɡriz', ex: "It's 20 degrees.", exEs: 'Hace 20 grados.', notes: '' },
      { en: 'umbrella', es: 'paraguas', sounds: 'am-BRÉ-la', ipa: 'ʌmˈbrɛlə', ex: 'Take an umbrella.', exEs: 'Lleva paraguas.', notes: '' }
    ] },
    { type: 'pron', title: '4. weather', html: `<p><b>weather</b> tiene /ð/: "UÉ-der" con la lengua entre los dientes. <b>warm</b> /wɔrm/ vs <b>worm</b> /wərm/.</p>`,
      items: [{ en: 'weather', ipa: 'ˈwɛðər' }, { en: 'warm', ipa: 'wɔrm' }, { en: 'cloudy', ipa: 'ˈklaʊdi' }, { en: 'freezing', ipa: 'ˈfrizɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'It\'s raining cats and dogs', d: 'Expresión informal: llueve a cántaros.' },
      { t: 'Small talk', d: '"Nice weather today, isn\'t it?" es una forma típica de empezar conversación con desconocidos, sobre todo en el Reino Unido.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: videollamada', lines: [
      { who: 'Emma', en: "What's the weather like in Lima?", es: '¿Qué tal el clima en Lima?' },
      { who: 'Jordan', en: "It's cloudy but warm. About 22 degrees. And in Toronto?", es: 'Está nublado pero templado. Unos 22 grados. ¿Y en Toronto?' },
      { who: 'Emma', en: "It's snowing! It's freezing here.", es: '¡Está nevando! Aquí hace un frío terrible.' },
      { who: 'Jordan', en: 'Wow! Stay warm!', es: '¡Guau! ¡Abrígate!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Hace sol" →', options: ["It's sun.", "It's sunny.", 'Makes sun.'], answer: 1, explain: 'sunny.' },
    { type: 'mc', q: '"Está lloviendo" →', options: ["It's raining.", "It's rainy now.", 'Is rain.'], answer: 0, explain: "It's raining." },
    { type: 'mc', q: '"Hace fresco" →', options: ["It's cool.", "It's hot.", "It's freezing."], answer: 0, explain: 'cool.' },
    { type: 'match', pairs: [['cloudy', 'nublado'], ['windy', 'ventoso'], ['snow', 'nieve'], ['weather', 'clima']], explain: 'Clima.' },
    { type: 'listen', say: "It's windy today", options: ["It's windy today", "It's Wendy today", "It's rainy today"], answer: 0, explain: 'windy.' },
    { type: 'fill', q: "What's the ___ like? (clima)", answers: ['weather'], explain: 'weather.' },
    { type: 'speak', say: "It's sunny and warm today.", es: 'Hoy está soleado y templado.' }
  ],
  test: [
    { type: 'mc', q: '"Hace frío" →', options: ['Makes cold.', "It's cold.", 'Is cold.'], answer: 1, explain: "It's cold." },
    { type: 'mc', q: '32 °F equivale a…', options: ['0 °C', '32 °C', '10 °C'], answer: 0, explain: '0 °C.' },
    { type: 'mc', q: 'Escala de más calor a más frío:', options: ['hot, warm, cool, cold', 'warm, hot, cold, cool'], answer: 0, explain: 'hot → warm → cool → cold.' },
    { type: 'mc', q: '"It\'s raining cats and dogs" significa…', options: ['llueve a cántaros', 'hay animales en la calle'], answer: 0, explain: 'Expresión.' },
    { type: 'mc', q: '"Está nevando" →', options: ["It's snowy.", "It's snowing."], answer: 1, explain: 'Ahora mismo → -ing.' },
    { type: 'listen', say: "It's freezing", options: ["It's freezing", "It's free", "It's sneezing"], answer: 0, explain: 'freezing.' },
    { type: 'listen', say: "What's the weather like?", options: ["What's the weather like?", "What's the water like?", "Where's the weather like?"], answer: 0, explain: 'weather.' },
    { type: 'listen-type', say: 'cloudy', answers: ['cloudy'], explain: 'cloudy.' },
    { type: 'fill', q: "It's 25 ___. (grados)", answers: ['degrees'], explain: 'degrees.' },
    { type: 'translate', dir: 'es-en', q: 'Está nublado y hace viento.', answers: ["It's cloudy and windy", "It's cloudy and windy.", 'It is cloudy and windy', 'It is cloudy and windy.'], explain: 'cloudy and windy.' }
  ],
  summary: { rules: ["It's + sunny/cloudy/windy…", "It's raining / snowing (ahora).", "What's the weather like?"], avoid: ['"Makes cold", "Is hot".'], remember: 'EE. UU. usa Fahrenheit: 32 °F = 0 °C.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar. Conversiones F/C: 32 °F = 0 °C y 86 °F = 30 °C son exactas; 68 °F = 20 °C exacto. Transcripciones pendientes de contraste palabra por palabra.'
};
