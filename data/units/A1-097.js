export default {
  id: 'A1-097',
  objective: 'Repasar y corregir los problemas de pronunciación más importantes del nivel A1 para hispanohablantes: vocales cortas y largas, la -s y la -ed, th, la s inicial, la v/b, la h y el ritmo.',
  learn: [
    'Vocales: /ɪ/ vs. /i/ (ship/sheep), /æ/ vs. /ʌ/ (cat/cut).',
    'Consonantes: /θ/ y /ð/ (think, this), /v/ (very), /h/ suave (hello), /z/ (zoo, is).',
    'La "e" fantasma: no digas "espeak", "estudent".',
    'Finales: -s (/s/, /z/, /ɪz/), consonantes finales que no se deben perder (want, first, asked).'
  ],
  realLife: 'Estos pocos sonidos causan la mayoría de malentendidos: live/leave, three/tree, y vocales que, mal dichas, pueden sonar a otra palabra (incluso a una grosería). Mejorarlos te da confianza inmediata.',
  prereq: ['A1-003 Third Person -s: Pronunciation', 'A1-028 The -ng Sound /ŋ/', 'A1-089 Sentence Stress and Rhythm'],
  sections: [
    { type: 'text', title: '1. Vocales: lo más importante', html: `
<table class="t"><tr><th>Par</th><th>Cómo</th><th>Ejemplos</th></tr>
<tr><td>/ɪ/ corta vs. /i/ larga</td><td>/ɪ/: boca relajada, entre "i" y "e". /i/: sonrisa, larga.</td><td>ship / sheep · live / leave · sit / seat · fill / feel</td></tr>
<tr><td>/æ/ vs. /ʌ/</td><td>/æ/: boca muy abierta, como "a" con sonrisa. /ʌ/: "a" corta y relajada.</td><td>cat / cut · bag / bug · hat / hut</td></tr>
<tr><td>/ʊ/ vs. /u/</td><td>/ʊ/ corta y relajada; /u/ larga con labios redondos.</td><td>full / fool · look / Luke</td></tr></table>
<p>Cuidado especial con: <i>beach, sheet, piece, fork, can't</i>: una vocal mal pronunciada puede sonar a una palabra grosera. Exagera la /i/ larga de <i>beach</i> y <i>sheet</i>.</p>` },
    { type: 'text', title: '2. Consonantes problemáticas', html: `
<table class="t"><tr><th>Sonido</th><th>Truco</th><th>Ejemplos</th></tr>
<tr><td>/θ/ (sorda)</td><td>Punta de la lengua entre los dientes y sopla. Como la "z" de España.</td><td>think, three, thank you, Thursday</td></tr>
<tr><td>/ð/ (sonora)</td><td>Igual, pero con vibración en la garganta.</td><td>this, the, mother, they</td></tr>
<tr><td>/v/</td><td>Dientes de arriba sobre el labio de abajo, con vibración. No es /b/.</td><td>very, have, five, video</td></tr>
<tr><td>/h/</td><td>Solo aire, suave. No es la "j" fuerte española.</td><td>hello, house, happy</td></tr>
<tr><td>/z/</td><td>Como una abeja: "zzz", con vibración.</td><td>zoo, is, does, music</td></tr>
<tr><td>s + consonante</td><td>No añadas "e" delante: empieza directo con "sss".</td><td>Spain, student, school, speak, Steve</td></tr></table>` },
    { type: 'text', title: '3. Finales de palabra', html: `
<p>El español casi no tiene consonantes al final; el inglés sí, ¡y cambian el significado!</p>
<ul>
<li><b>-s:</b> /s/ (works), /z/ (plays), /ɪz/ (watches) — A1-003.</li>
<li><b>Grupos finales:</b> <i>want, first, desk, asked</i>: pronuncia todas, aunque sea suave.</li>
<li><b>-ng:</b> /ŋ/ sin "g" fuerte: <i>sing, thing, morning</i> — A1-028.</li>
<li><b>can't</b> vs. <b>can</b>: la diferencia está en la vocal y el acento — A1-062.</li>
</ul>` },
    { type: 'vocab', title: '4. Palabras de práctica', items: [
      { en: 'ship / sheep', es: 'barco / oveja', sounds: 'SHIP / SHÍIP', ipa: 'ʃɪp / ʃip', ex: 'The sheep is on the ship.', exEs: 'La oveja está en el barco.', notes: '/ɪ/ vs. /i/.' },
      { en: 'live / leave', es: 'vivir / irse', sounds: 'LIV / LÍIV', ipa: 'lɪv / liv', ex: 'I live here, but I leave at six.', exEs: 'Vivo aquí, pero me voy a las seis.', notes: '' },
      { en: 'beach', es: 'playa', sounds: 'BÍICH', ipa: 'bitʃ', ex: "Let's go to the beach!", exEs: '¡Vamos a la playa!', notes: '¡/i/ larga!' },
      { en: 'sheet', es: 'hoja, sábana', sounds: 'SHÍIT', ipa: 'ʃit', ex: 'A sheet of paper, please.', exEs: 'Una hoja de papel, por favor.', notes: '¡/i/ larga!' },
      { en: 'cat / cut', es: 'gato / cortar', sounds: 'KÆT / KAT', ipa: 'kæt / kʌt', ex: 'Cut the cake, not the cat!', exEs: '¡Corta la torta, no el gato!', notes: '/æ/ vs. /ʌ/.' },
      { en: 'think', es: 'pensar', sounds: 'ZINK (lengua entre dientes)', ipa: 'θɪŋk', ex: 'I think so.', exEs: 'Creo que sí.', notes: '≠ sink (/s/).' },
      { en: 'three', es: 'tres', sounds: 'ZRÍ', ipa: 'θri', ex: 'Three thousand.', exEs: 'Tres mil.', notes: '≠ tree (árbol).' },
      { en: 'very', es: 'muy', sounds: 'VÉ-ri (labio + diente)', ipa: 'ˈvɛri', ex: 'Very good!', exEs: '¡Muy bien!', notes: '≠ berry.' },
      { en: 'hello', es: 'hola', sounds: 'je-LÓU (h suave)', ipa: 'həˈloʊ', ex: 'Hello! How are you?', exEs: '¡Hola! ¿Cómo estás?', notes: 'h = aire suave.' },
      { en: 'student', es: 'estudiante', sounds: 'STÚ-dent (sin "e")', ipa: 'ˈstudənt', ex: "I'm a student.", exEs: 'Soy estudiante.', notes: '✗ "estudent".' },
      { en: 'Spanish', es: 'español', sounds: 'SPÆ-nish (sin "e")', ipa: 'ˈspænɪʃ', ex: 'I speak Spanish.', exEs: 'Hablo español.', notes: '✗ "espanish".' },
      { en: 'zoo', es: 'zoológico', sounds: 'ZÚ (zumbido)', ipa: 'zu', ex: 'The kids love the zoo.', exEs: 'A los niños les encanta el zoológico.', notes: '/z/ vibra.' }
    ] },
    { type: 'pron', title: '5. Circuito de práctica', html: `<p>Escucha y repite cada línea tres veces: lento, normal, rápido. Grábate al final y compara.</p>`,
      items: [{ en: 'The sheep is on the ship.', ipa: 'ðə ˈʃip ɪz ɑn ðə ˈʃɪp' }, { en: 'I think three things.', ipa: 'aɪ ˈθɪŋk ˈθri ˈθɪŋz' }, { en: 'Very good, Victor!', ipa: 'ˈvɛri ˈɡʊd ˈvɪktər' }, { en: 'Steve studies Spanish at school.', ipa: 'ˈstiv ˈstʌdiz ˈspænɪʃ ət ˈskul' }, { en: 'His house is happy.', ipa: 'hɪz ˈhaʊs ɪz ˈhæpi' }] },
    { type: 'secrets', items: [
      { t: 'Prioriza', d: 'No intentes arreglar todo a la vez. Elige 2 sonidos por semana. Recomendado: /i/–/ɪ/ y la "e" fantasma primero; son los que más afectan la comprensión.' },
      { t: 'Usa un espejo', d: 'Para th y v, mírate: la lengua debe asomar entre los dientes (th) y los dientes superiores tocar el labio inferior (v).' },
      { t: 'Minimal pairs', d: 'Practicar pares mínimos (ship/sheep, cat/cut) entrena tu oído y tu boca a la vez. Busca listas de "minimal pairs" en internet.' },
      { t: 'Acento ≠ error', d: 'Tener acento hispano está bien: millones de personas hablan inglés con acento. El objetivo es que te entiendan con facilidad, no sonar nativo.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: un malentendido', lines: [
      { who: 'You', en: 'Do you live near the beach?', es: '¿Vives cerca de la playa?' },
      { who: 'Friend', en: 'Sorry? Leave or live?', es: '¿Perdón? ¿Irme o vivir?' },
      { who: 'You', en: 'Live. L-I-V-E. Your house.', es: 'Vivir. L-I-V-E. Tu casa.' },
      { who: 'Friend', en: 'Oh! Yes, I live three blocks from the beach.', es: '¡Ah! Sí, vivo a tres cuadras de la playa.' },
      { who: 'You', en: "Lucky you! I think it's very nice to live there.", es: '¡Qué suerte! Creo que es muy lindo vivir allí.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'sheep', options: ['ship', 'sheep'], answer: 1, explain: '/i/ larga.' },
    { type: 'listen', say: 'live', options: ['live', 'leave'], answer: 0, explain: '/ɪ/ corta.' },
    { type: 'listen', say: 'cut', options: ['cat', 'cut'], answer: 1, explain: '/ʌ/.' },
    { type: 'listen', say: 'think', options: ['think', 'sink'], answer: 0, explain: '/θ/.' },
    { type: 'listen', say: 'very', options: ['very', 'berry'], answer: 0, explain: '/v/.' },
    { type: 'listen', say: 'three', options: ['three', 'tree'], answer: 0, explain: '/θr/.' },
    { type: 'mc', q: '¿Cómo empieza "student"?', options: ['"estudent"', '"student", directo con s'], answer: 1, explain: 'Sin "e" fantasma.' },
    { type: 'mc', q: 'Para /v/…', options: ['juntas los labios', 'dientes de arriba sobre el labio de abajo', 'lengua entre dientes'], answer: 1, explain: 'Labiodental.' },
    { type: 'match', pairs: [['ship', 'barco'], ['sheep', 'oveja'], ['live', 'vivir'], ['leave', 'irse']], explain: 'Pares mínimos.' },
    { type: 'speak', say: 'Steve studies Spanish at school.', es: 'Sin "e" fantasma: Steve, studies, Spanish, school.' }
  ],
  test: [
    { type: 'listen', say: 'ship', options: ['ship', 'sheep'], answer: 0, explain: '/ɪ/.' },
    { type: 'listen', say: 'leave', options: ['live', 'leave'], answer: 1, explain: '/i/.' },
    { type: 'listen', say: 'cat', options: ['cat', 'cut'], answer: 0, explain: '/æ/.' },
    { type: 'listen', say: 'tree', options: ['three', 'tree'], answer: 1, explain: '/t/, sin th.' },
    { type: 'listen', say: 'full', options: ['full', 'fool'], answer: 0, explain: '/ʊ/ corta.' },
    { type: 'listen', say: 'van', options: ['van', 'ban'], answer: 0, explain: '/v/: diente sobre labio.' },
    { type: 'mc', q: 'La /h/ inglesa es…', options: ['como la "j" fuerte española', 'solo aire, suave', 'muda siempre'], answer: 1, explain: 'Aire suave.' },
    { type: 'mc', q: '¿Qué sonido tiene la s de "is"?', options: ['/s/', '/z/'], answer: 1, explain: 'is = /ɪz/.' },
    { type: 'mc', q: 'El objetivo de la pronunciación A1 es…', options: ['sonar nativo', 'que te entiendan con facilidad', 'no tener acento'], answer: 1, explain: 'Inteligibilidad.' },
    { type: 'listen-type', say: 'I think so.', answers: ['I think so'], explain: 'think /θ/.' }
  ],
  summary: {
    rules: ['/ɪ/ corta vs. /i/ larga; /æ/ abierta vs. /ʌ/ relajada.', 'th: lengua entre dientes; v: diente + labio; h: aire suave.', 'Sin "e" antes de s + consonante.', 'Pronuncia las consonantes finales.'],
    avoid: ['"Espanish", "estudent".', 'Decir beach/sheet con /ɪ/ corta.', 'Confundir live y leave.'],
    remember: 'Dos sonidos por semana. Con acento, pero claro.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — sheep', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/sheep' },
    { name: 'Oxford Learner\'s Dictionaries — ship', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/ship_1' },
    { name: 'Wikipedia — Minimal pair', url: 'https://en.wikipedia.org/wiki/Minimal_pair' }
  ],
  verification: 'Transcripciones de los pares mínimos según Oxford (clave americana). Los ejercicios de escucha usan la voz del dispositivo, que puede no diferenciar los pares con la misma claridad que un hablante; repite el audio y usa la sección de pronunciación como apoyo.'
};
