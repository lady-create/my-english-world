export default {
  id: 'A0-032',
  objective: 'Usar a y an correctamente según el SONIDO inicial de la palabra siguiente, y saber cuándo el inglés lo exige aunque el español no.',
  learn: ['a antes de sonido consonante; an antes de sonido vocal.', 'Casos engañosos: an hour, a university, an umbrella, a uniform.', 'a/an con profesiones.', 'Pronunciación débil de a (/ə/).'],
  realLife: 'a/an aparece en casi todas las frases: "I am a student", "It\'s an apple", "Is there a bank near here?". Usarlo bien hace que tu inglés suene natural.',
  prereq: ['A0-031 What Is a Noun'],
  sections: [
    { type: 'grammar', title: '1. a o an: depende del sonido', html: `
<p><b>a</b> y <b>an</b> significan "un / una". Se usan con un sustantivo <b>contable en singular</b>.</p>
<ul><li><b>a</b> + sonido de consonante: <i>a book, a car, a dog</i></li>
<li><b>an</b> + sonido de vocal: <i>an apple, an egg, an orange</i></li></ul>
<p><b>Importante:</b> manda el <b>sonido</b>, no la letra.</p>
<table class="t"><tr><th>Palabra</th><th>Primer sonido</th><th>Artículo</th></tr>
<tr><td>hour</td><td>/aʊ/ (la h no suena)</td><td><b>an</b> hour</td></tr>
<tr><td>honest</td><td>/ɑ/ (h muda)</td><td><b>an</b> honest man</td></tr>
<tr><td>university</td><td>/j/ ("iu")</td><td><b>a</b> university</td></tr>
<tr><td>uniform</td><td>/j/</td><td><b>a</b> uniform</td></tr>
<tr><td>umbrella</td><td>/ʌ/</td><td><b>an</b> umbrella</td></tr>
<tr><td>house</td><td>/h/ (sí suena)</td><td><b>a</b> house</td></tr></table>` },
    { type: 'grammar', title: '2. Cuándo el inglés exige a/an', html: `
<ul><li><b>Profesiones:</b> Soy enfermera → I'm <b>a</b> nurse. Es ingeniero → He's <b>an</b> engineer.</li>
<li><b>Con adjetivo delante:</b> el artículo se adapta al adjetivo: <i>a <b>big</b> apple</i>, <i>an <b>old</b> car</i>.</li>
<li><b>No</b> se usa con plurales ni incontables: <i>books</i>, <i>water</i> (no "a books", "a water").</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'apple', es: 'manzana', sounds: 'Æ-pol', ipa: 'ˈæpəl', ex: 'I have an apple.', exEs: 'Tengo una manzana.', notes: '' },
      { en: 'egg', es: 'huevo', sounds: 'eg', ipa: 'ɛɡ', ex: 'an egg', exEs: 'un huevo', notes: '' },
      { en: 'orange', es: 'naranja', sounds: 'ÓR-inch', ipa: 'ˈɔrɪndʒ', ex: 'an orange', exEs: 'una naranja', notes: 'Variante americana frecuente /ˈɑrɪndʒ/.' },
      { en: 'hour', es: 'hora (60 minutos)', sounds: 'áuer', ipa: 'ˈaʊər', ex: 'an hour', exEs: 'una hora', notes: 'h muda, suena igual que our.' },
      { en: 'umbrella', es: 'paraguas', sounds: 'am-BRÉ-la', ipa: 'ʌmˈbrɛlə', ex: 'an umbrella', exEs: 'un paraguas', notes: '' },
      { en: 'university', es: 'universidad', sounds: 'iu-ni-VÉR-si-di', ipa: 'ˌjunɪˈvərsəti', ex: 'a university', exEs: 'una universidad', notes: 'Empieza con /j/, por eso a.' },
      { en: 'engineer', es: 'ingeniera/o', sounds: 'en-yi-NÍER', ipa: 'ˌɛndʒɪˈnɪr', ex: 'She is an engineer.', exEs: 'Es ingeniera.', notes: '' },
      { en: 'car', es: 'auto, carro, coche', sounds: 'kar', ipa: 'kɑr', ex: 'It is a new car.', exEs: 'Es un auto nuevo.', notes: '' }
    ] },
    { type: 'pron', title: '4. a suena débil: /ə/', html: `<p>En la frase, <b>a</b> casi nunca suena /eɪ/ ("ei"): suena <b>/ə/</b>, una vocal neutra y corta. <i>a book</i> ≈ "e-BÚK". <b>an</b> suena /ən/ y se une a la palabra: <i>an apple</i> ≈ "e-NÆ-pol".</p>`,
      items: [{ en: 'a book', ipa: 'ə ˈbʊk' }, { en: 'an apple', ipa: 'ən ˈæpəl' }, { en: 'an hour', ipa: 'ən ˈaʊər' }, { en: 'a university', ipa: 'ə ˌjunɪˈvərsəti' }] },
    { type: 'secrets', items: [
      { t: 'a/an viene de "one"', d: 'Históricamente an viene de una forma antigua de "one". La n se perdió delante de consonante, por eso hoy quedan a y an.' },
      { t: 'Siglas', d: 'También manda el sonido: an FBI agent (la F se dice "ef"), a UN report (la U se dice "iu").' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la mochila', lines: [
      { who: 'Mia', en: 'What is in your bag?', es: '¿Qué hay en tu mochila?' },
      { who: 'Jordan', en: 'A book, an apple and an umbrella.', es: 'Un libro, una manzana y un paraguas.' },
      { who: 'Mia', en: 'An umbrella? It is sunny!', es: '¿Un paraguas? ¡Hace sol!' },
      { who: 'Jordan', en: 'Maybe it will rain in an hour!', es: '¡Tal vez llueva en una hora!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ egg', options: ['a', 'an'], answer: 1, explain: 'Sonido vocal → an.' },
    { type: 'mc', q: '___ university', options: ['a', 'an'], answer: 0, explain: 'Suena /j/ → a.' },
    { type: 'mc', q: '___ hour', options: ['a', 'an'], answer: 1, explain: 'h muda → an.' },
    { type: 'match', pairs: [['a', 'car'], ['an', 'orange'], ['a', 'house'], ['an', 'umbrella']], explain: 'Según el primer sonido.' },
    { type: 'listen', say: 'an apple', options: ['an apple', 'a apple', 'and apple'], answer: 0, explain: 'an apple.' },
    { type: 'fix', q: 'Corrige: "She is engineer."', answers: ['She is an engineer', 'She is an engineer.', "She's an engineer", "She's an engineer."], explain: 'Profesión con an (sonido vocal).' },
    { type: 'speak', say: 'I have a book, an apple and an umbrella.', es: 'Tengo un libro, una manzana y un paraguas.' }
  ],
  test: [
    { type: 'mc', q: '___ dog', options: ['a', 'an'], answer: 0, explain: 'a dog.' },
    { type: 'mc', q: '___ orange', options: ['a', 'an'], answer: 1, explain: 'an orange.' },
    { type: 'mc', q: '___ uniform', options: ['a', 'an'], answer: 0, explain: 'Suena /j/ → a uniform.' },
    { type: 'mc', q: '___ old car', options: ['a', 'an'], answer: 1, explain: 'Manda la palabra siguiente: old → an.' },
    { type: 'mc', q: '¿Qué decide entre a y an?', options: ['la letra inicial', 'el sonido inicial', 'el género'], answer: 1, explain: 'El sonido.' },
    { type: 'listen', say: 'an hour', options: ['an hour', 'a tower', 'an our'], answer: 0, explain: 'an hour /ən ˈaʊər/.' },
    { type: 'listen', say: 'a big apple', options: ['a big apple', 'an big apple', 'a big April'], answer: 0, explain: 'big empieza con consonante → a.' },
    { type: 'fill', q: 'He is ___ teacher.', answers: ['a'], explain: 'a teacher.' },
    { type: 'fill', q: 'It is ___ umbrella.', answers: ['an'], explain: 'an umbrella.' },
    { type: 'translate', dir: 'es-en', q: 'Soy estudiante de una universidad.', answers: ['I am a student at a university', 'I am a student at a university.', "I'm a student at a university", "I'm a student at a university.", 'I am a university student', 'I am a university student.', "I'm a university student", "I'm a university student."], explain: 'a student, a university.' }
  ],
  summary: {
    rules: ['a + sonido consonante; an + sonido vocal.', 'an hour, a university, an umbrella.', 'Profesiones con a/an.', 'No con plurales ni incontables.'],
    avoid: ['"She is nurse".', '"an university", "a hour".'],
    remember: 'Escucha la palabra: si empieza con sonido de vocal, an.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Regla a/an estándar. La nota histórica (an procede de una forma antigua de "one") es la explicación habitual en diccionarios etimológicos, no consultada en esta sesión; queda pendiente de cita. Transcripciones pendientes de contraste palabra por palabra.'
};
