export default {
  id: 'A0-089',
  objective: 'Entender y practicar el encadenamiento de sonidos (linking) del inglés hablado: consonante + vocal, contracciones y formas débiles.',
  learn: ['Consonante final + vocal inicial se unen: an_apple → "a-napple".', 'Formas débiles: to /tə/, and /ən/, of /əv/, can /kən/.', 'Contracciones como parte del ritmo.', 'Por qué el inglés real "suena rápido".', 'Escuchar sin buscar cada palabra por separado.'],
  realLife: 'Muchas veces conoces todas las palabras pero no las reconoces al oírlas. El linking explica por qué, y practicarlo mejora mucho tu comprensión auditiva.',
  prereq: ['A0-088 I Like / I Don\'t Like'],
  sections: [
    { type: 'grammar', title: '1. Consonante + vocal', html: `
<p>Cuando una palabra termina en <b>consonante</b> y la siguiente empieza por <b>vocal</b>, se pronuncian unidas, como si la consonante pasara a la palabra siguiente:</p>
<ul><li>an‿apple → "a-NÆ-pol"</li><li>turn‿off → "tur-NOF"</li><li>What‿is‿it? → "wa-ti-zit"</li><li>pick‿it‿up → "pi-ki-TAP"</li></ul>` },
    { type: 'grammar', title: '2. Formas débiles', html: `
<table class="t"><tr><th>Palabra</th><th>Fuerte</th><th>Débil (en la frase)</th><th>Ejemplo</th></tr>
<tr><td>to</td><td>/tu/</td><td>/tə/</td><td>go to work</td></tr>
<tr><td>and</td><td>/ænd/</td><td>/ən/, /n/</td><td>bread and butter</td></tr>
<tr><td>of</td><td>/ʌv/</td><td>/əv/, /ə/</td><td>a cup of tea</td></tr>
<tr><td>can</td><td>/kæn/</td><td>/kən/</td><td>I can swim</td></tr>
<tr><td>a</td><td>/eɪ/</td><td>/ə/</td><td>a book</td></tr>
<tr><td>for</td><td>/fɔr/</td><td>/fər/</td><td>for you</td></tr></table>
<p>La forma fuerte aparece cuando la palabra se enfatiza o está al final: <i>Who's it <b>for</b>?</i></p>` },
    { type: 'grammar', title: '3. Consejos para escuchar', html: `
<ul><li>No busques cada palabra: escucha <b>bloques</b> ("a-cup-of-tea").</li>
<li>Fíjate en las palabras <b>acentuadas</b>: llevan la información.</li>
<li>Repite frases completas imitando el ritmo (técnica de <i>shadowing</i>).</li></ul>` },
    { type: 'vocab', title: '4. Frases para practicar', items: [
      { en: 'an apple', es: 'una manzana', sounds: 'a-NÆ-pol', ipa: 'ən ˈæpəl', ex: 'I have an apple.', exEs: 'Tengo una manzana.', notes: 'n + vocal.' },
      { en: 'a cup of tea', es: 'una taza de té', sounds: 'a-KA-pa-TII', ipa: 'ə ˈkʌp əv ˈti', ex: 'A cup of tea, please.', exEs: 'Una taza de té, por favor.', notes: 'of débil.' },
      { en: 'What is it?', es: '¿Qué es?', sounds: 'ua-di-ZIT', ipa: 'ˌwʌt ˈɪz ɪt', ex: 'What is it?', exEs: '¿Qué es?', notes: 't suave americana entre vocales.' },
      { en: 'Turn it off.', es: 'Apágalo.', sounds: 'ter-ni-DOF', ipa: 'ˌtərn ɪt ˈɔf', ex: 'Turn it off, please.', exEs: 'Apágalo, por favor.', notes: '' },
      { en: 'Come in.', es: 'Pasa.', sounds: 'ka-MIN', ipa: 'ˌkʌm ˈɪn', ex: 'Come in!', exEs: '¡Pasa!', notes: '' },
      { en: 'Look at it.', es: 'Míralo.', sounds: 'lu-ka-DIT', ipa: 'ˈlʊk ət ɪt', ex: 'Look at it!', exEs: '¡Míralo!', notes: '' },
      { en: 'go to work', es: 'ir al trabajo', sounds: 'gou-te-UERK', ipa: 'ˈɡoʊ tə ˈwərk', ex: 'I go to work by bus.', exEs: 'Voy al trabajo en bus.', notes: 'to débil.' },
      { en: 'rock and roll', es: 'rock and roll', sounds: 'ra-ken-RÓUL', ipa: 'ˌrɑk ən ˈroʊl', ex: 'I love rock and roll.', exEs: 'Me encanta el rock and roll.', notes: 'and casi desaparece.' }
    ] },
    { type: 'pron', title: '5. Escucha y repite en bloque', html: `<p>Escucha cada frase y repítela <b>sin pausas</b> entre palabras. Primero despacio, luego más rápido. Nota: la voz sintética del navegador puede encadenar menos que un hablante real; complementa con audio auténtico.</p>`,
      items: [{ en: 'an apple', ipa: 'ən ˈæpəl' }, { en: 'a cup of tea', ipa: 'ə ˈkʌp əv ˈti' }, { en: 'Turn it off.', ipa: 'ˌtərn ɪt ˈɔf' }, { en: 'Come in.', ipa: 'ˌkʌm ˈɪn' }] },
    { type: 'secrets', items: [
      { t: 'Gonna y wanna', d: 'En el habla informal oirás gonna (going to) y wanna (want to). Entiéndelos, pero no los escribas en textos formales.' },
      { t: 'El español también encadena', d: '"Los otros" se dice "lo-so-tros". El inglés hace lo mismo, ¡ya tienes el instinto!' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en casa', lines: [
      { who: 'Mia', en: 'Come in! Do you want a cup of tea?', es: '¡Pasa! ¿Quieres una taza de té?' },
      { who: 'Jordan', en: 'Yes, please. And an apple, if you have one.', es: 'Sí, por favor. Y una manzana, si tienes.' },
      { who: 'Mia', en: 'Sure. Oh, the TV is loud. Turn it off, please.', es: 'Claro. Ay, la tele está fuerte. Apágala, por favor.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'En "an apple", la n…', options: ['se une a apple', 'se pronuncia separada'], answer: 0, explain: 'a-napple.' },
    { type: 'mc', q: 'En "a cup of tea", of suena normalmente…', options: ['/ʌv/ fuerte', '/əv/ débil'], answer: 1, explain: 'Débil.' },
    { type: 'mc', q: '¿Cuándo se usa la forma fuerte de "for"?', options: ['Siempre', 'Al final o con énfasis: Who\'s it for?'], answer: 1, explain: 'Final o énfasis.' },
    { type: 'match', pairs: [['to', '/tə/'], ['and', '/ən/'], ['of', '/əv/'], ['can', '/kən/']], explain: 'Formas débiles.' },
    { type: 'listen', say: 'Turn it off', options: ['Turn it off', 'Turn it on', 'Turn off it'], answer: 0, explain: 'Turn it off.' },
    { type: 'listen-type', say: 'Come in', answers: ['Come in', 'come in'], explain: 'Come in.' },
    { type: 'speak', say: 'A cup of tea and an apple, please.', es: 'Una taza de té y una manzana, por favor.' }
  ],
  test: [
    { type: 'mc', q: '"What is it?" en habla rápida suena…', options: ['wat / is / it (separado)', 'wa-di-zit (unido)'], answer: 1, explain: 'Linking + t suave.' },
    { type: 'mc', q: 'La forma débil de "to" es…', options: ['/tu/', '/tə/'], answer: 1, explain: '/tə/.' },
    { type: 'mc', q: '"gonna" equivale a…', options: ['going to', 'got to', 'go now'], answer: 0, explain: 'going to.' },
    { type: 'mc', q: 'Para entender inglés rápido conviene…', options: ['buscar cada palabra', 'escuchar bloques y palabras acentuadas'], answer: 1, explain: 'Bloques.' },
    { type: 'listen', say: 'a cup of tea', options: ['a cup of tea', 'a cup a day', 'a cap of tea'], answer: 0, explain: 'a cup of tea.' },
    { type: 'listen', say: 'Look at it', options: ['Look at it', 'Look at me', 'Look it at'], answer: 0, explain: 'Look at it.' },
    { type: 'listen', say: 'I go to work', options: ['I go to work', 'I got a work', 'I go two work'], answer: 0, explain: 'to débil.' },
    { type: 'listen-type', say: 'an apple', answers: ['an apple'], explain: 'an apple.' },
    { type: 'listen-type', say: 'rock and roll', answers: ['rock and roll', "rock 'n' roll", 'rock n roll'], explain: 'rock and roll.' },
    { type: 'mc', q: '"Shadowing" es…', options: ['repetir imitando el ritmo de un audio', 'traducir en silencio'], answer: 0, explain: 'Imitar.' }
  ],
  summary: { rules: ['Consonante + vocal → se unen.', 'to, and, of, can, a, for → débiles.', 'Escucha bloques y palabras acentuadas.'], avoid: ['Pronunciar cada palabra separada con pausas.'], remember: 'El inglés "rápido" es inglés encadenado: imita el ritmo.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Fenómenos de habla conectada (linking, formas débiles) descritos de forma general en manuales de pronunciación; las respellings ("a-napple") son aproximaciones para hispanohablantes, no transcripciones exactas. No se consultó un manual concreto en esta sesión.'
};
