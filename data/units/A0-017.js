export default {
  id: 'A0-017',
  objective: 'Producir y distinguir cuatro consonantes que no existen (o casi no existen) en el español estándar: /v/, /z/, /ʃ/ y /ʒ/.',
  learn: ['/v/ frente a /b/.', '/z/ frente a /s/, y la vibración de la voz.', '/ʃ/ frente a /s/ y /tʃ/.', '/ʒ/, el sonido de vision y usually.'],
  realLife: 'Estos sonidos distinguen palabras: very / berry, zoo / Sue, ship / sip. Además, la /z/ aparece en los plurales y en is, was, has: está en casi todas las frases.',
  prereq: ['A0-016 Classroom English'],
  sections: [
    { type: 'text', title: '1. Sonidos sordos y sonoros', html: `
<p>Pon los dedos en tu garganta y di "sssss". No vibra: es un sonido <b>sordo</b>. Ahora haz un zumbido de abeja, "zzzzz": vibra. Es un sonido <b>sonoro</b>. En inglés esa diferencia separa palabras:</p>
<table class="t"><tr><th>Sordo</th><th>Sonoro</th><th>Posición de la boca</th></tr>
<tr><td>/f/ fan</td><td>/v/ van</td><td>Dientes de arriba sobre el labio inferior</td></tr>
<tr><td>/s/ sue</td><td>/z/ zoo</td><td>Lengua detrás de los dientes</td></tr>
<tr><td>/ʃ/ she</td><td>/ʒ/ vision</td><td>Lengua más atrás, labios redondeados</td></tr></table>` },
    { type: 'text', title: '2. Cada sonido', html: `
<p><b>/v/</b>: como una /f/ con voz. Los labios <b>no se juntan</b> (eso sería /b/). <i>very, voice, love, have</i>.</p>
<p><b>/z/</b>: como una /s/ con voz. Se escribe muchas veces con <b>s</b>: <i>is, was, has, music, easy, rose</i>, y en plurales como <i>dogs</i>. También con z: <i>zoo, zero</i>.</p>
<p><b>/ʃ/</b>: el "sh" de pedir silencio. Se escribe <b>sh</b> (she), <b>ti</b> (nation), <b>ci</b> (special), <b>ss</b> (mission).</p>
<p><b>/ʒ/</b>: la versión sonora de /ʃ/, parecida a la "ll/y" rioplatense ("yo"). Es poco frecuente y casi nunca va al principio: <i>vision, usually, measure, television, garage</i> (en una de sus pronunciaciones).</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'very', es: 'muy', sounds: 'VÉ-ri (v con dientes)', ipa: 'ˈvɛri', ex: 'Thank you very much.', exEs: 'Muchas gracias.', notes: 'Contrasta con berry /ˈbɛri/ (baya).' },
      { en: 'love', es: 'amor; amar, encantar', sounds: 'lav (v final suave)', ipa: 'lʌv', ex: 'I love music.', exEs: 'Me encanta la música.', notes: 'I love… se usa mucho para "me encanta" con cosas.' },
      { en: 'zero', es: 'cero', sounds: 'ZÍ-rou (z sonora)', ipa: 'ˈzɪroʊ', ex: 'My number has two zeros.', exEs: 'Mi número tiene dos ceros.', notes: '' },
      { en: 'music', es: 'música', sounds: 'MIÚ-zik', ipa: 'ˈmjuzɪk', ex: 'I love music.', exEs: 'Me encanta la música.', notes: 'La s suena /z/.' },
      { en: 'easy', es: 'fácil', sounds: 'ÍI-zi', ipa: 'ˈizi', ex: 'This is easy!', exEs: '¡Esto es fácil!', notes: 'La s suena /z/.' },
      { en: 'shop', es: 'tienda; comprar', sounds: 'shap', ipa: 'ʃɑp', ex: 'The shop is open.', exEs: 'La tienda está abierta.', notes: 'En EE. UU. también store. Británico: /ʃɒp/.' },
      { en: 'usually', es: 'normalmente, por lo general', sounds: 'IÚ-yu-e-li', ipa: 'ˈjuʒuəli', ex: 'I usually walk to work.', exEs: 'Normalmente camino al trabajo.', notes: 'Tiene /ʒ/. En habla rápida: /ˈjuʒəli/.' },
      { en: 'television', es: 'televisión', sounds: 'TÉ-le-vi-yen', ipa: 'ˈtɛləˌvɪʒən', ex: 'The television is on.', exEs: 'La televisión está encendida.', notes: 'Informal: TV /ˌtiˈvi/. Acento en la primera sílaba.' }
    ] },
    { type: 'pron', title: '4. Pares para entrenar', html: `<p>Escucha cada par y repite. Toca tu garganta para comprobar la vibración en /v/ y /z/.</p>`,
      items: [{ en: 'berry, very', ipa: 'ˈbɛri · ˈvɛri' }, { en: 'Sue, zoo', ipa: 'su · zu' }, { en: 'sip, ship', ipa: 'sɪp · ʃɪp' }, { en: 'chair, share', ipa: 'tʃɛr · ʃɛr' }] },
    { type: 'secrets', items: [
      { t: 'La s de "is" es una z', d: 'is, was, has, his, as: todas terminan en /z/. Practicar la /z/ mejora casi todas tus frases.' },
      { t: 'B y V: la prueba del espejo', d: 'Mírate al espejo: en /b/ los labios se juntan; en /v/ ves los dientes de arriba tocando el labio de abajo.' },
      { t: 'El sonido /ʒ/ en el español', d: 'Si conoces el español de Argentina o Uruguay, su "y/ll" en "yo" o "calle" se parece mucho a /ʒ/.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una tienda de música', lines: [
      { who: 'You', en: 'Excuse me. Is this shop open?', es: 'Disculpe. ¿Está abierta esta tienda?' },
      { who: 'Clerk', en: 'Yes! Do you like music?', es: '¡Sí! ¿Te gusta la música?' },
      { who: 'You', en: 'I love music. I usually listen to jazz.', es: 'Me encanta la música. Normalmente escucho jazz.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'very', options: ['berry', 'very'], answer: 1, explain: 'very /ˈvɛri/.' },
    { type: 'listen', say: 'zoo', options: ['Sue', 'zoo'], answer: 1, explain: 'zoo /zu/.' },
    { type: 'listen', say: 'ship', options: ['sip', 'ship'], answer: 1, explain: 'ship /ʃɪp/.' },
    { type: 'mc', q: '¿Cómo suena la s de "music"?', options: ['/s/', '/z/', '/ʃ/'], answer: 1, explain: '/ˈmjuzɪk/.' },
    { type: 'mc', q: 'Para hacer /v/…', options: ['juntas los labios', 'apoyas los dientes de arriba en el labio inferior y haces vibrar la voz', 'pones la lengua entre los dientes'], answer: 1, explain: '/v/ es labiodental sonora.' },
    { type: 'match', pairs: [['/v/', 'very'], ['/z/', 'zero'], ['/ʃ/', 'shop'], ['/ʒ/', 'vision']], explain: 'Los cuatro sonidos de la unidad.' },
    { type: 'speak', say: 'I usually love very easy music.', es: 'Normalmente me encanta la música muy fácil.' }
  ],
  test: [
    { type: 'listen', say: 'van', options: ['ban', 'van', 'fan'], answer: 1, explain: 'van /væn/.' },
    { type: 'listen', say: 'sip', options: ['sip', 'ship', 'chip'], answer: 0, explain: 'sip /sɪp/.' },
    { type: 'listen', say: 'share', options: ['chair', 'share'], answer: 1, explain: 'share /ʃɛr/.' },
    { type: 'mc', q: '¿Qué palabra tiene /ʒ/?', options: ['usually', 'sure', 'busy'], answer: 0, explain: 'usually /ˈjuʒuəli/. sure tiene /ʃ/; busy tiene /z/.' },
    { type: 'mc', q: '¿Con qué sonido termina "is"?', options: ['/s/', '/z/'], answer: 1, explain: 'is /ɪz/.' },
    { type: 'mc', q: '¿Qué diferencia hay entre /s/ y /z/?', options: ['La /z/ hace vibrar la voz', 'La /s/ es más larga', 'Ninguna'], answer: 0, explain: '/z/ es sonora.' },
    { type: 'mc', q: '"ti" en "nation" suena…', options: ['/ti/', '/ʃ/', '/s/'], answer: 1, explain: 'nation /ˈneɪʃən/.' },
    { type: 'translate', dir: 'es-en', q: 'Me encanta la música.', answers: ['I love music', 'I love music.', 'I really like music'], explain: 'I love… = me encanta.' },
    { type: 'translate', dir: 'en-es', q: 'This is easy!', answers: ['¡Esto es fácil!', 'Esto es fácil', '¡Es fácil!', 'Es fácil'], explain: 'easy = fácil.' },
    { type: 'fill', q: 'Thank you ___ much. (muy)', answers: ['very'], explain: 'very = muy.' }
  ],
  summary: {
    rules: ['/v/: dientes en el labio + voz.', '/z/: zumbido sonoro; aparece en is, was, has y en muchos plurales.', '/ʃ/: sh; /ʒ/: su versión sonora (vision, usually).'],
    avoid: ['Pronunciar very como "beri".', 'Pronunciar is como "is" con s sorda.'],
    remember: 'Toca tu garganta: si vibra, es sonoro.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key (/v/ voice, /z/ zoo, /ʃ/ she, /ʒ/ vision)', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Símbolos y palabras clave según Oxford (consultado). Resto de transcripciones: convención americana estándar.'
};
