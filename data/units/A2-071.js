export default {
  id: 'A2-071',
  objective: 'Formar y usar adverbios de modo con -ly para decir cómo se hace algo: She speaks slowly, Drive carefully.',
  learn: [
    'Adjetivo + -ly = adverbio: quick → quickly, careful → carefully.',
    'Ortografía: happy → happily, gentle → gently, terrible → terribly.',
    'El adverbio va después del verbo o del objeto: She speaks English fluently.',
    'Con look, feel, sound, smell, taste va un adjetivo: You look tired (no ✗ tiredly).'
  ],
  realLife: 'Para describir cómo trabaja, habla o maneja alguien, dar instrucciones ("Speak slowly, please") y escribir reseñas o informes.',
  prereq: ['A1-066 Well, Fast, Hard', 'A2-002 Regular Verbs: -ed'],
  sections: [
    { type: 'grammar', title: '1. Adjetivo → adverbio con -ly', html: `
<p>El <b>adjetivo</b> describe a una persona o cosa; el <b>adverbio de modo</b> describe <b>cómo</b> se hace una acción. En español solemos añadir <i>-mente</i>; en inglés, <b>-ly</b>.</p>
<table class="t"><tr><th>Adjetivo</th><th>Adverbio</th><th>Ejemplo</th></tr>
<tr><td>slow (lento)</td><td><b>slowly</b></td><td>Please speak <b>slowly</b>.</td></tr>
<tr><td>careful (cuidadoso)</td><td><b>carefully</b></td><td>Drive <b>carefully</b>!</td></tr>
<tr><td>quiet (silencioso)</td><td><b>quietly</b></td><td>The baby is sleeping. Talk <b>quietly</b>.</td></tr>
<tr><td>clear (claro)</td><td><b>clearly</b></td><td>She explains things <b>clearly</b>.</td></tr>
<tr><td>fluent (fluido)</td><td><b>fluently</b></td><td>He speaks French <b>fluently</b>.</td></tr></table>
<p><b>Compara:</b> <i>She's a <b>careful</b> driver.</i> (adjetivo + sustantivo) = <i>She drives <b>carefully</b>.</i> (verbo + adverbio)</p>
<p><b>Irregulares (de A1-066):</b> good → <b>well</b>, fast → <b>fast</b>, hard → <b>hard</b>, late → <b>late</b>, early → <b>early</b>.</p>` },
    { type: 'grammar', title: '2. Ortografía y posición', html: `
<table class="t"><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td>-y → <b>-ily</b></td><td>happy → happily, easy → easily, angry → angrily</td></tr>
<tr><td>-le → <b>-ly</b></td><td>gentle → gently, terrible → terribly, comfortable → comfortably</td></tr>
<tr><td>-ic → <b>-ically</b></td><td>automatic → automatically, dramatic → dramatically</td></tr>
<tr><td>-l → <b>-lly</b></td><td>careful → carefully, beautiful → beautifully, real → really</td></tr></table>
<p><b>Posición:</b> después del verbo, o después del objeto si lo hay — nunca entre verbo y objeto:</p>
<p>✓ <i>She speaks English <b>fluently</b>.</i> ❌ <i>She speaks fluently English.</i></p>
<div class="card inner"><p>⚠️ <b>Look, feel, sound, smell, taste, seem, be</b> describen un <b>estado</b>, así que llevan <b>adjetivo</b>: <i>You look <b>tired</b>. This soup tastes <b>good</b>. That sounds <b>great</b>.</i></p>
<p>⚠️ <b>friendly, lovely, lonely, ugly</b> terminan en -ly pero son <b>adjetivos</b>: <i>She's very friendly.</i> Para el adverbio: <i>in a friendly way</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'slowly', es: 'lentamente, despacio', sounds: 'SLÓU-li', ipa: 'ˈsloʊli', ex: 'Could you speak more slowly, please?', exEs: '¿Podría hablar más despacio, por favor?', notes: '' },
      { en: 'carefully', es: 'con cuidado', sounds: 'KÉR-fo-li', ipa: 'ˈkɛrfəli', ex: 'Read the instructions carefully.', exEs: 'Lee las instrucciones con cuidado.', notes: '' },
      { en: 'quietly', es: 'en silencio, bajito', sounds: 'KUÁI-et-li', ipa: 'ˈkwaɪətli', ex: 'Please talk quietly.', exEs: 'Por favor habla bajito.', notes: 'No confundir con quickly.' },
      { en: 'quickly', es: 'rápidamente', sounds: 'KUÍK-li', ipa: 'ˈkwɪkli', ex: 'She answered quickly.', exEs: 'Ella respondió rápidamente.', notes: '' },
      { en: 'clearly', es: 'claramente', sounds: 'KLÍR-li', ipa: 'ˈklɪrli', ex: 'The teacher explains clearly.', exEs: 'La profesora explica claramente.', notes: '' },
      { en: 'fluently', es: 'con fluidez', sounds: 'FLÚ-ent-li', ipa: 'ˈfluəntli', ex: 'I want to speak English fluently.', exEs: 'Quiero hablar inglés con fluidez.', notes: '' },
      { en: 'easily', es: 'fácilmente', sounds: 'ÍI-zi-li', ipa: 'ˈizəli', ex: 'He makes friends easily.', exEs: 'Él hace amigos fácilmente.', notes: 'easy → easily.' },
      { en: 'happily', es: 'felizmente', sounds: 'JÆ-pi-li', ipa: 'ˈhæpəli', ex: 'The kids played happily.', exEs: 'Los niños jugaron felices.', notes: '' },
      { en: 'gently', es: 'suavemente, con delicadeza', sounds: 'YÉNT-li', ipa: 'ˈdʒɛntli', ex: 'Hold the baby gently.', exEs: 'Carga al bebé con delicadeza.', notes: 'gentle → gently.' },
      { en: 'badly', es: 'mal', sounds: 'BÆD-li', ipa: 'ˈbædli', ex: 'I slept badly last night.', exEs: 'Dormí mal anoche.', notes: '' },
      { en: 'politely', es: 'con educación', sounds: 'po-LÁIT-li', ipa: 'pəˈlaɪtli', ex: 'She asked politely.', exEs: 'Ella preguntó con educación.', notes: '' },
      { en: 'friendly', es: 'amable, simpático (adjetivo)', sounds: 'FRÉND-li', ipa: 'ˈfrɛndli', ex: 'The staff are very friendly.', exEs: 'El personal es muy amable.', notes: '¡Es adjetivo, no adverbio!' }
    ] },
    { type: 'pron', title: '4. La terminación -ly', html: `<p><b>-ly</b> suena /li/, corta y suave. En palabras como <i>carefully</i> /ˈkɛrfəli/ la sílaba del medio casi desaparece: "KÉR-fli".</p>`,
      items: [{ en: 'carefully', ipa: 'ˈkɛrfəli' }, { en: 'quietly', ipa: 'ˈkwaɪətli' }, { en: 'fluently', ipa: 'ˈfluəntli' }, { en: 'Could you speak more slowly, please?', ipa: 'kʊd ju ˈspik mɔr ˈsloʊli ˈpliz' }] },
    { type: 'secrets', items: [
      { t: '-mente = -ly', d: 'Muchos adverbios se forman igual que en español: rápida-mente → quick-ly, clara-mente → clear-ly. Si existe en español con -mente, prueba con -ly.' },
      { t: 'La frase más útil del viajero', d: '"Could you speak more slowly, please?" te salva en cualquier conversación difícil. ¡Apréndela de memoria!' },
      { t: '¿Cómo te ves?', d: 'Nunca digas "You look beautifully". Con look, feel y sound va un adjetivo: You look beautiful. I feel bad. It sounds good.' },
      { t: 'Well vs. good', d: '"I\'m good" o "I\'m well" (estoy bien) son correctas. Pero para una acción: "She sings well" (no ✗ sings good, aunque lo oirás en conversación informal).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: una nueva compañera', lines: [
      { who: 'Manager', en: "How's the new assistant doing?", es: '¿Cómo le va a la nueva asistente?' },
      { who: 'You', en: 'Very well. She works quickly and carefully.', es: 'Muy bien. Trabaja rápido y con cuidado.' },
      { who: 'Manager', en: 'And with the clients?', es: '¿Y con los clientes?' },
      { who: 'You', en: "She's very friendly. She speaks politely and explains everything clearly.", es: 'Es muy amable. Habla con educación y explica todo claramente.' },
      { who: 'Manager', en: 'Great. Does she speak English?', es: 'Excelente. ¿Habla inglés?' },
      { who: 'You', en: "Yes, fluently! She learned it easily, she says.", es: '¡Sí, con fluidez! Dice que lo aprendió fácilmente.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Please speak ___ .', options: ['slow', 'slowly'], answer: 1, explain: 'Cómo habla: adverbio.' },
    { type: 'mc', q: "She's a ___ driver.", options: ['careful', 'carefully'], answer: 0, explain: 'Adjetivo + sustantivo.' },
    { type: 'mc', q: 'You look ___ .', options: ['tired', 'tiredly'], answer: 0, explain: 'look + adjetivo.' },
    { type: 'fill', q: 'happy → ___', answers: ['happily'], explain: '-y → -ily.' },
    { type: 'fill', q: 'gentle → ___', answers: ['gently'], explain: '-le → -ly.' },
    { type: 'fill', q: 'beautiful → ___', answers: ['beautifully'], explain: '-l → -lly.' },
    { type: 'match', pairs: [['quietly', 'bajito, en silencio'], ['badly', 'mal'], ['fluently', 'con fluidez'], ['politely', 'con educación']], explain: 'Adverbios.' },
    { type: 'fix', q: 'Corrige: "She speaks fluently English."', answers: ['She speaks English fluently.', 'She speaks English fluently'], explain: 'Adverbio después del objeto.' },
    { type: 'translate', dir: 'es-en', q: 'Lee las instrucciones con cuidado.', answers: ['Read the instructions carefully', 'Read the instructions carefully.'], explain: 'carefully al final.' },
    { type: 'write', q: 'Describe a 2 personas de tu familia o trabajo: cómo hablan, trabajan o manejan.', model: 'My dad drives very carefully. My sister talks quickly and laughs loudly. My boss explains things clearly.', checklist: ['Adverbios con -ly bien escritos', 'Adverbio después del verbo u objeto', 'Al menos un irregular (well, fast, hard)'] }
  ],
  test: [
    { type: 'mc', q: 'He makes friends ___ .', options: ['easy', 'easily', 'easyly'], answer: 1, explain: 'easy → easily.' },
    { type: 'mc', q: 'The soup tastes ___ .', options: ['well', 'good', 'goodly'], answer: 1, explain: 'taste + adjetivo.' },
    { type: 'mc', q: '¿Cuál de estas palabras es un ADJETIVO aunque termina en -ly?', options: ['quickly', 'friendly', 'slowly'], answer: 1, explain: 'friendly = amable.' },
    { type: 'mc', q: 'She sings ___ .', options: ['beautiful', 'beautifully'], answer: 1, explain: 'Cómo canta: adverbio.' },
    { type: 'listen', say: 'Could you speak more slowly, please?', options: ['Could you speak more slowly, please?', 'Could you speak more quickly, please?', 'Could you speak more slow, please?'], answer: 0, explain: 'slowly.' },
    { type: 'fill', q: 'terrible → ___', answers: ['terribly'], explain: '-le → -ly.' },
    { type: 'fill', q: 'I slept ___ last night. (bad)', answers: ['badly'], explain: 'bad → badly.' },
    { type: 'fix', q: 'Corrige: "You look beautifully today."', answers: ['You look beautiful today.', 'You look beautiful today'], explain: 'look + adjetivo.' },
    { type: 'translate', dir: 'es-en', q: 'Ella explica claramente.', answers: ['She explains clearly', 'She explains clearly.', 'She explains things clearly'], explain: 'clearly.' },
    { type: 'order', words: ['plays', 'He', 'guitar', 'the', 'well'], answer: 'He plays the guitar well', explain: 'Verbo + objeto + adverbio.' }
  ],
  summary: {
    rules: ['Adjetivo + -ly = adverbio de modo.', '-y → -ily; -le → -ly; -ic → -ically.', 'Adverbio después del verbo o del objeto.', 'look / feel / sound / taste + adjetivo.'],
    avoid: ['"She speaks fluently English".', '"You look beautifully".', 'Usar friendly como adverbio.'],
    remember: '-mente → -ly; cómo se hace algo.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — carefully', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/carefully' },
    { name: 'Wikipedia — English adverbs', url: 'https://en.wikipedia.org/wiki/English_adverbs' }
  ],
  verification: 'Formación y ortografía de adverbios en -ly y verbos copulativos + adjetivo revisados con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
