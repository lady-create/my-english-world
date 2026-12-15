export default {
  id: 'A0-027',
  objective: 'Formar la negativa de TO BE (I am not, he isn\'t, they aren\'t) en forma completa y contraída.',
  learn: ['Dónde va not: después de am / is / are.', "Las dos contracciones posibles: he's not / he isn't.", "Que no existe \"amn't\": se dice I'm not.", 'Cómo corregir información: "I\'m not from Spain. I\'m from Peru."'],
  realLife: 'Decir lo que no eres o no estás es tan útil como lo contrario: "I\'m not ready", "It isn\'t expensive", "They aren\'t here".',
  prereq: ['A0-026 Contractions'],
  sections: [
    { type: 'grammar', title: '1. Forma: sujeto + to be + not', html: `
<p>En español el "no" va <b>antes</b> del verbo (<i>no soy</i>). En inglés, con to be, <b>not</b> va <b>después</b>:</p>
<table class="t"><tr><th>Completa</th><th>Contracción 1</th><th>Contracción 2</th></tr>
<tr><td>I am not</td><td>I'm not</td><td>— (no existe "amn't")</td></tr>
<tr><td>you are not</td><td>you're not</td><td>you aren't</td></tr>
<tr><td>he / she / it is not</td><td>he's not</td><td>he isn't</td></tr>
<tr><td>we are not</td><td>we're not</td><td>we aren't</td></tr>
<tr><td>they are not</td><td>they're not</td><td>they aren't</td></tr></table>
<p>Las dos contracciones son correctas y comunes. Para I solo existe <b>I'm not</b>.</p>` },
    { type: 'grammar', title: '2. Corregir información', html: `
<p>Patrón muy útil: negativa + afirmativa.</p>
<ul><li>I'm not from Spain. I'm from Peru.</li>
<li>It isn't Monday. It's Tuesday.</li>
<li>They aren't brothers. They're friends.</li></ul>
<p><b>Error típico:</b> "I no am" o "I don't am". Con to be nunca se usa do/don't.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'not', es: 'no', sounds: 'nat', ipa: 'nɑt', ex: "I'm not tired.", exEs: 'No estoy cansada/o.', notes: 'Británico: /nɒt/.' },
      { en: "isn't", es: 'no es / no está', sounds: 'Í-sent', ipa: 'ˈɪzənt', ex: "It isn't expensive.", exEs: 'No es caro.', notes: 'La segunda sílaba es muy débil: casi "ízn-t".' },
      { en: "aren't", es: 'no son / no están / no eres', sounds: 'arnt', ipa: 'ɑrnt', ex: "They aren't here.", exEs: 'No están aquí.', notes: 'Una sola sílaba.' },
      { en: 'ready', es: 'lista/o (preparada/o)', sounds: 'RÉ-di', ipa: 'ˈrɛdi', ex: "I'm not ready.", exEs: 'No estoy lista.', notes: '' },
      { en: 'busy', es: 'ocupada/o', sounds: 'BÍ-si (con z)', ipa: 'ˈbɪzi', ex: "She isn't busy.", exEs: 'No está ocupada.', notes: 'Se escribe con u pero suena /ɪ/.' },
      { en: 'open', es: 'abierto/a', sounds: 'ÓU-pen', ipa: 'ˈoʊpən', ex: "The store isn't open.", exEs: 'La tienda no está abierta.', notes: '' },
      { en: 'closed', es: 'cerrado/a', sounds: 'klóuzd', ipa: 'kloʊzd', ex: 'The bank is closed.', exEs: 'El banco está cerrado.', notes: 'Termina en /zd/.' },
      { en: 'wrong', es: 'equivocado/a, incorrecto', sounds: 'rong', ipa: 'rɔŋ', ex: "You aren't wrong.", exEs: 'No estás equivocada/o.', notes: 'La w no suena. Variante americana /rɑŋ/.' }
    ] },
    { type: 'pron', title: "4. isn't y aren't", html: `<p>En <i>isn't</i> la s suena /z/ y la t final a menudo se oye muy débil. En la frase, <b>not</b> suele llevar el acento: <i>I'm NOT tired.</i></p>`,
      items: [{ en: "isn't", ipa: 'ˈɪzənt' }, { en: "aren't", ipa: 'ɑrnt' }, { en: "I'm not", ipa: 'aɪm ˈnɑt' }, { en: 'busy', ipa: 'ˈbɪzi' }] },
    { type: 'secrets', items: [
      { t: "Aren't I?", d: "Aunque \"I aren't\" no existe, en preguntas de confirmación sí se dice \"I'm right, aren't I?\". Lo verás en niveles superiores." },
      { t: 'Dos formas, un significado', d: "He's not y he isn't significan lo mismo. Muchos hablantes usan he's not para enfatizar el NOT." }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un malentendido', lines: [
      { who: 'Man', en: 'You are from Spain, right?', es: 'Eres de España, ¿verdad?' },
      { who: 'Jordan', en: "No, I'm not from Spain. I'm from Peru.", es: 'No, no soy de España. Soy de Perú.' },
      { who: 'Man', en: 'Oh, sorry! And your friend?', es: '¡Ah, perdón! ¿Y tu amiga?' },
      { who: 'Jordan', en: "She isn't Peruvian. She's Chilean.", es: 'No es peruana. Es chilena.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ tired.', options: ["amn't", 'am not', 'not am'], answer: 1, explain: "I am not / I'm not." },
    { type: 'mc', q: 'She ___ at home.', options: ["isn't", "aren't", "don't"], answer: 0, explain: "She isn't." },
    { type: 'mc', q: 'They ___ ready.', options: ["isn't", "aren't", 'not are'], answer: 1, explain: "They aren't." },
    { type: 'match', pairs: [['he is not', "he isn't"], ['we are not', "we aren't"], ['I am not', "I'm not"], ['it is not', "it's not"]], explain: 'Contracciones negativas.' },
    { type: 'listen', say: "It isn't open", options: ["It isn't open", 'It is open', "It's an open"], answer: 0, explain: "isn't = no está." },
    { type: 'fix', q: 'Corrige: "I no am ready."', answers: ['I am not ready', 'I am not ready.', "I'm not ready", "I'm not ready."], explain: 'not después de am.' },
    { type: 'speak', say: "I'm not from Spain. I'm from Peru.", es: 'No soy de España. Soy de Perú.' }
  ],
  test: [
    { type: 'mc', q: 'We ___ busy.', options: ["isn't", "aren't", "amn't"], answer: 1, explain: "We aren't." },
    { type: 'mc', q: 'The bank ___ open.', options: ["isn't", "aren't", "don't"], answer: 0, explain: "Singular → isn't." },
    { type: 'mc', q: '¿Cuál NO existe?', options: ["I'm not", "I amn't", 'I am not'], answer: 1, explain: '"amn\'t" no se usa.' },
    { type: 'mc', q: '"No eres equivocada" →', options: ["You don't wrong.", "You aren't wrong.", "You isn't wrong."], answer: 1, explain: "You aren't wrong." },
    { type: 'mc', q: 'Con to be, la negación se forma con…', options: ['do not', 'not después del verbo', 'no antes del verbo'], answer: 1, explain: 'am/is/are + not.' },
    { type: 'listen', say: "They aren't here", options: ["They aren't here", 'They are here', "There aren't here"], answer: 0, explain: "aren't = no están." },
    { type: 'listen', say: "She's not busy", options: ["She's not busy", "She's busy", "She's not dizzy"], answer: 0, explain: "She's not busy." },
    { type: 'fill', q: "It ___ Monday. It's Tuesday. (contracción con n't)", answers: ["isn't"], explain: "It isn't Monday." },
    { type: 'translate', dir: 'es-en', q: 'No estoy lista.', answers: ["I'm not ready", "I'm not ready.", 'I am not ready', 'I am not ready.'], explain: "I'm not ready." },
    { type: 'order', words: ['not', 'are', 'They', 'brothers'], answer: 'They are not brothers', explain: 'Sujeto + are + not + resto.' }
  ],
  summary: {
    rules: ['am / is / are + not.', "isn't / aren't o 's not / 're not.", "I'm not (nunca \"amn't\").", 'Con to be no se usa don\'t.'],
    avoid: ['"I no am", "I don\'t am".', '"He aren\'t".'],
    remember: 'Con to be, not va después del verbo.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: "Formas negativas estándar. Transcripciones según la convención americana estándar (wrong con variante /rɑŋ/); pendientes de contraste palabra por palabra."
};
