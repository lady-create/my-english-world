export default {
  id: 'A0-016',
  objective: 'Usar las frases esenciales para aprender en inglés: pedir que repitan, que hablen más despacio, preguntar significados y cómo se dice algo.',
  learn: ['Can you repeat that, please?', 'Can you speak more slowly?', 'What does … mean?', 'How do you say … in English?', 'I don\'t understand / I don\'t know.'],
  realLife: 'Estas frases te permiten seguir aprendiendo dentro de una conversación real en lugar de quedarte callada cuando no entiendes.',
  prereq: ['A0-015 Please, Thank You, Sorry'],
  sections: [
    { type: 'grammar', title: '1. Las frases salvavidas', html: `
<table class="t"><tr><th>English</th><th>Español</th></tr>
<tr><td>Can you repeat that, please?</td><td>¿Puede repetir eso, por favor?</td></tr>
<tr><td>Can you speak more slowly, please?</td><td>¿Puede hablar más despacio, por favor?</td></tr>
<tr><td>What does "…" mean?</td><td>¿Qué significa "…"?</td></tr>
<tr><td>How do you say "…" in English?</td><td>¿Cómo se dice "…" en inglés?</td></tr>
<tr><td>How do you pronounce this?</td><td>¿Cómo se pronuncia esto?</td></tr>
<tr><td>I don't understand.</td><td>No entiendo.</td></tr>
<tr><td>I don't know.</td><td>No sé.</td></tr>
<tr><td>I have a question.</td><td>Tengo una pregunta.</td></tr>
<tr><td>Is this correct?</td><td>¿Esto es correcto?</td></tr></table>
<p><b>Could you…?</b> es un poco más cortés que <b>Can you…?</b>: <i>Could you repeat that, please?</i></p>` },
    { type: 'grammar', title: '2. Ojo con "What does … mean?"', html: `
<p>En la pregunta se usa <b>does</b> y el verbo <b>mean</b> va sin -s: <i>What does "tough" mean?</i> No: "What means tough?" ni "What does tough means?".</p>
<p>Respuesta: <i>It means "difícil".</i> (Aquí sí lleva -s: <b>means</b>.) Entenderás la razón en el Present Simple (A1), pero ya puedes usar la frase como un bloque fijo.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'understand', es: 'entender', sounds: 'an-der-STÉND', ipa: 'ˌʌndərˈstænd', ex: "I don't understand.", exEs: 'No entiendo.', notes: 'Acento en la última sílaba.' },
      { en: 'know', es: 'saber; conocer', sounds: 'nóu', ipa: 'noʊ', ex: "I don't know.", exEs: 'No sé.', notes: 'k muda (A0-004).' },
      { en: 'mean', es: 'significar; querer decir', sounds: 'miin', ipa: 'min', ex: 'What does this word mean?', exEs: '¿Qué significa esta palabra?', notes: 'Como adjetivo, mean = malo, cruel: Don\'t be mean.' },
      { en: 'say', es: 'decir', sounds: 'séi', ipa: 'seɪ', ex: 'How do you say "gato" in English?', exEs: '¿Cómo se dice "gato" en inglés?', notes: '' },
      { en: 'slowly', es: 'despacio, lentamente', sounds: 'SLÓU-li', ipa: 'ˈsloʊli', ex: 'Please speak slowly.', exEs: 'Por favor, habla despacio.', notes: 'slow = lento (adjetivo); slowly = despacio (adverbio).' },
      { en: 'question', es: 'pregunta', sounds: 'KUÉS-chen', ipa: 'ˈkwɛstʃən', ex: 'I have a question.', exEs: 'Tengo una pregunta.', notes: 'Falso amigo parcial: "cuestión" (asunto) se suele traducir como issue o matter.' },
      { en: 'answer', es: 'respuesta; responder', sounds: 'ÁN-ser (a abierta)', ipa: 'ˈænsər', ex: 'What is the answer?', exEs: '¿Cuál es la respuesta?', notes: 'La w es muda.' },
      { en: 'pronounce', es: 'pronunciar', sounds: 'pre-NÁUNS', ipa: 'prəˈnaʊns', ex: 'How do you pronounce this word?', exEs: '¿Cómo se pronuncia esta palabra?', notes: 'El sustantivo pronunciation se escribe con "nun", no "noun": /prəˌnʌnsiˈeɪʃən/.' }
    ] },
    { type: 'pron', title: '4. Practica las frases completas', html: `<p>Repite cada frase hasta que salga fluida. Son frases que usarás muchísimo.</p>`,
      items: [{ en: 'Can you repeat that, please?', ipa: 'kən ju rɪˈpit ðæt pliz' }, { en: "I don't understand.", ipa: 'aɪ ˌdoʊnt ˌʌndərˈstænd' }, { en: 'What does this mean?', ipa: 'ˌwʌt dʌz ðɪs ˈmin' }] },
    { type: 'secrets', items: [
      { t: 'pronounce / pronunciation', d: 'Un error típico incluso de nativos: el verbo es proNOUNce, pero el sustantivo es proNUNciation (sin la o de "noun").' },
      { t: 'No digas "I no understand"', d: 'La negación necesita don\'t: I don\'t understand. Lo estudiarás en A1, pero memoriza ya estas dos frases.' },
      { t: 'Pide ayuda sin miedo', d: 'Los angloparlantes están acostumbrados a hablar con personas que aprenden inglés. Pedir que repitan es normal y no es descortés.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en clase', lines: [
      { who: 'Teacher', en: 'Please open your books to page ten.', es: 'Por favor, abran sus libros en la página diez.' },
      { who: 'You', en: 'Sorry, can you speak more slowly, please?', es: 'Perdón, ¿puede hablar más despacio, por favor?' },
      { who: 'Teacher', en: 'Of course. Open your books. Page ten.', es: 'Claro. Abran sus libros. Página diez.' },
      { who: 'You', en: 'Thank you. And what does "page" mean?', es: 'Gracias. ¿Y qué significa "page"?' },
      { who: 'Teacher', en: 'It means "página".', es: 'Significa "página".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cómo preguntas qué significa una palabra?', options: ['What means "tough"?', 'What does "tough" mean?', 'What does "tough" means?'], answer: 1, explain: 'What does … mean?' },
    { type: 'mc', q: '"I don\'t know" significa…', options: ['No entiendo', 'No sé', 'No conozco el camino'], answer: 1, explain: 'No sé.' },
    { type: 'fill', q: 'How do you ___ "gato" in English? (decir)', answers: ['say'], explain: 'How do you say…?' },
    { type: 'order', words: ['understand', "don't", 'I'], answer: "I don't understand", explain: "I don't understand." },
    { type: 'listen', say: 'Can you speak more slowly, please?', options: ['Can you speak more slowly, please?', 'Can you speak English, please?', 'Can you sleep more, please?'], answer: 0, explain: '¿Puede hablar más despacio?' },
    { type: 'fix', q: 'Corrige: "I no understand."', answers: ["I don't understand.", "I don't understand", 'I do not understand.', 'I do not understand'], explain: 'La negación necesita don\'t.' },
    { type: 'speak', say: 'Can you repeat that, please?', es: '¿Puede repetir eso, por favor?' }
  ],
  test: [
    { type: 'mc', q: 'Forma más cortés:', options: ['Repeat!', 'Could you repeat that, please?', 'You repeat.'], answer: 1, explain: 'Could you… please?' },
    { type: 'mc', q: 'Respuesta a "What does \'page\' mean?"', options: ['It means "página".', 'It mean "página".', 'Means it "página".'], answer: 0, explain: 'It means…' },
    { type: 'mc', q: '¿Qué letra es muda en "answer"?', options: ['a', 'w', 'r'], answer: 1, explain: '/ˈænsər/.' },
    { type: 'mc', q: '"slowly" es…', options: ['lento (adjetivo)', 'despacio (adverbio)'], answer: 1, explain: 'slow + ly.' },
    { type: 'mc', q: 'El sustantivo de "pronounce" es…', options: ['pronounciation', 'pronunciation'], answer: 1, explain: 'pronunciation, sin la o.' },
    { type: 'listen', say: 'I have a question.', options: ['I have a question.', 'I have a quest.', 'I have an answer.'], answer: 0, explain: 'Tengo una pregunta.' },
    { type: 'listen', say: "I don't know.", options: ["I don't know.", "I don't go.", 'I do now.'], answer: 0, explain: 'No sé.' },
    { type: 'translate', dir: 'es-en', q: '¿Cómo se dice "gracias" en inglés?', answers: ['How do you say "gracias" in English?', 'How do you say gracias in English?', 'How do you say "gracias" in English'], explain: 'How do you say … in English?' },
    { type: 'translate', dir: 'es-en', q: 'No entiendo.', answers: ["I don't understand", "I don't understand.", 'I do not understand', 'I do not understand.'], explain: "I don't understand." },
    { type: 'translate', dir: 'en-es', q: 'Is this correct?', answers: ['¿Esto es correcto?', '¿Es correcto esto?', '¿Está bien esto?', '¿Esto está bien?', '¿Es esto correcto?'], explain: 'correct = correcto.' }
  ],
  summary: {
    rules: ['Can/Could you repeat that, please?', 'What does … mean? → It means…', 'How do you say … in English?', "I don't understand / I don't know."],
    avoid: ['"What means…?"', '"I no understand."'],
    remember: 'Pedir aclaraciones es parte normal de aprender: usa estas frases sin miedo.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Frases de aula estándar; transcripciones según la convención americana estándar, pendientes de contraste individual.'
};
