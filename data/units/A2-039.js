export default {
  id: 'A2-039',
  objective: "Reconocer y pronunciar las contracciones 've y 's del Present Perfect, y distinguir 's = has de 's = is (y del posesivo 's) por el contexto.",
  learn: ["I've, you've, we've, they've: /v/ casi imperceptible.", "he's, she's, it's: 's = has o is.", "Pista: 's + participio = has; 's + -ing / adjetivo / sustantivo = is.", 'Formas débiles de have/has en preguntas.'],
  realLife: 'En el habla rápida, "I\'ve been" puede sonar casi como "I been". Reconocer la /v/ y la /z/ te ayuda a entender si hablan de presente o de experiencias.',
  prereq: ['A2-038 Travel Experiences'],
  sections: [
    { type: 'grammar', title: "1. 's: ¿is, has o posesivo?", html: `
<table><tr><th>Lo que sigue a 's</th><th>'s =</th><th>Ejemplo</th></tr>
<tr><td>participio pasado</td><td><b>has</b></td><td>She<b>'s</b> finished. / He<b>'s</b> been to Chile.</td></tr>
<tr><td>verbo -ing</td><td><b>is</b></td><td>She<b>'s</b> working.</td></tr>
<tr><td>adjetivo, sustantivo, lugar</td><td><b>is</b></td><td>He<b>'s</b> tired. / It<b>'s</b> a dog. / She<b>'s</b> at home.</td></tr>
<tr><td>después de un nombre + sustantivo</td><td><b>posesivo</b></td><td>Ana<b>'s</b> car</td></tr></table>
<p>Cuidado: <i>She's <b>got</b></i> = She has got (tiene). <i>He's <b>been</b></i> siempre es has.</p>` },
    { type: 'pron', title: "2. Escucha 've y 's", html: "<p>La /v/ de 've es muy suave; préstale atención. 's suena /z/ después de vocal: she's /ʃiz/, he's /hiz/; tras /t/ suena /s/: it's /ɪts/.</p>", items: [{ en: "I've been there.", ipa: 'aɪv ˈbɪn ˌðɛr' }, { en: "We've finished.", ipa: 'wiv ˈfɪnɪʃt' }, { en: "She's gone.", ipa: 'ʃiz ˈɡɔn' }, { en: "It's broken.", ipa: 'ɪts ˈbroʊkən' }, { en: 'Have you seen it?', ipa: 'həv jə ˈsin ɪt' }] },
    { type: 'vocab', title: '3. Contracciones', items: [
      { en: "I've", es: 'I have', sounds: 'aiv', ipa: 'aɪv', ex: "I've lost it.", exEs: 'Lo he perdido.', notes: '' },
      { en: "they've", es: 'they have', sounds: 'deiv', ipa: 'ðeɪv', ex: "They've arrived.", exEs: 'Han llegado.', notes: '' },
      { en: "she's (has)", es: 'she has', sounds: 'shiiz', ipa: 'ʃiz', ex: "She's left.", exEs: 'Se ha ido.', notes: '' },
      { en: "hasn't", es: 'has not', sounds: 'JÆ-zent', ipa: 'ˈhæzənt', ex: "He hasn't called.", exEs: 'No ha llamado.', notes: '' },
      { en: "haven't", es: 'have not', sounds: 'JÆ-vent', ipa: 'ˈhævənt', ex: "We haven't decided.", exEs: 'No hemos decidido.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: "No contraigas al final", d: "En respuestas cortas no se contrae la forma afirmativa: Yes, I have (no \"Yes, I've\"). Yes, she has (no \"Yes, she's\")." },
      { t: 'Pregunta débil', d: '"Have you…?" suele sonar /həv jə/. Si oyes algo como "ha-ya seen…", probablemente es "Have you seen…?".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "\"She's finished\": 's =", options: ['is', 'has'], answer: 1, explain: '+ participio.' },
    { type: 'mc', q: "\"She's working\": 's =", options: ['is', 'has'], answer: 0, explain: '+ -ing.' },
    { type: 'mc', q: "\"He's tired\": 's =", options: ['is', 'has'], answer: 0, explain: '+ adjetivo.' },
    { type: 'mc', q: "\"Ana's bag\": 's =", options: ['is', 'has', 'posesivo'], answer: 2, explain: 'Posesivo.' },
    { type: 'listen', say: "I've been there.", options: ["I've been there.", "I'm there."], answer: 0, explain: "I've." },
    { type: 'fill', q: 'Have you finished? — Yes, I ___. (sin contracción)', answers: ['have'], explain: 'No se contrae al final.' }
  ],
  test: [
    { type: 'mc', q: "\"It's been a long day\": 's =", options: ['is', 'has'], answer: 1, explain: 'been = participio.' },
    { type: 'mc', q: "\"It's raining\": 's =", options: ['is', 'has'], answer: 0, explain: '-ing.' },
    { type: 'mc', q: "\"He's got a cat\": 's =", options: ['is', 'has'], answer: 1, explain: 'has got.' },
    { type: 'mc', q: 'Respuesta corta correcta:', options: ["Yes, she's.", 'Yes, she has.'], answer: 1, explain: 'Sin contracción.' },
    { type: 'mc', q: "\"They've\" =", options: ['they have', 'they are'], answer: 0, explain: "'ve = have." },
    { type: 'listen', say: "She's gone.", options: ["She's gone.", 'She goes.'], answer: 0, explain: "She's gone." },
    { type: 'listen', say: "We've finished.", options: ["We've finished.", 'We finished.'], answer: 0, explain: "'ve." },
    { type: 'fill', q: "He ___ called me. (has not, contracción)", answers: ["hasn't"], explain: "hasn't." },
    { type: 'fill', q: "We ___ decided yet. (have not, contracción)", answers: ["haven't"], explain: "haven't." },
    { type: 'translate', dir: 'en-es', q: "She's left.", answers: ['Se ha ido', 'Se fue', 'Ella se ha ido', 'Ella se fue'], explain: "'s = has." }
  ],
  summary: { rules: ["'s + participio = has; 's + -ing/adjetivo/sustantivo = is.", "'ve = have, /v/ suave."], avoid: ["Contraer en respuestas cortas: Yes, I've."], remember: 'Mira lo que sigue a \'s para saber qué es.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: "Reglas de contracción estándar; no se contrastaron con una gramática concreta en esta sesión. Las formas débiles (/həv jə/) son aproximaciones del habla rápida. La voz sintética puede no reproducir la /v/ suave como un hablante real. IPA según la clave de Oxford."
};
