export default {
  id: 'A0-024',
  objective: 'Usar is con he, she, it y con cualquier sujeto singular (Tom, my mother, the book) para describir personas y cosas.',
  learn: ['he is, she is, it is.', 'Que cualquier sujeto singular usa is: Tom is, the car is.', 'Cómo describir a otra persona: nombre, origen, trabajo, edad.', 'Pronunciación de is: /ɪz/, con z sonora.'],
  realLife: 'Para hablar de otra persona o de una cosa siempre necesitas is: "My sister is a nurse", "The food is good", "Lima is big".',
  prereq: ['A0-023 TO BE: I am, You are'],
  sections: [
    { type: 'grammar', title: '1. he / she / it + is', html: `
<table class="t"><tr><th>Sujeto</th><th>TO BE</th><th>Ejemplo</th><th>Español</th></tr>
<tr><td>he</td><td><b>is</b></td><td>He is my brother.</td><td>Él es mi hermano.</td></tr>
<tr><td>she</td><td><b>is</b></td><td>She is a nurse.</td><td>Ella es enfermera.</td></tr>
<tr><td>it</td><td><b>is</b></td><td>It is a good book.</td><td>Es un buen libro.</td></tr></table>` },
    { type: 'grammar', title: '2. Todo sujeto singular usa is', html: `
<p>No solo los pronombres: cualquier nombre en singular va con <b>is</b>.</p>
<ul><li><b>Tom</b> is from London. (= He is from London.)</li>
<li><b>My mother</b> is a teacher. (= She is a teacher.)</li>
<li><b>The car</b> is red. (= It is red.)</li>
<li><b>Lima</b> is big. (= It is big.)</li></ul>
<p><b>Truco:</b> si puedes reemplazar el sujeto por he, she o it, el verbo es <b>is</b>.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'is', es: 'es / está', sounds: 'is (con s zumbando como abeja)', ipa: 'ɪz', ex: 'She is here.', exEs: 'Ella está aquí.', notes: 'Termina en /z/ sonora, no en /s/.' },
      { en: 'brother', es: 'hermano', sounds: 'BRÁ-der (d suave)', ipa: 'ˈbrʌðər', ex: 'He is my brother.', exEs: 'Es mi hermano.', notes: 'th = /ð/.' },
      { en: 'sister', es: 'hermana', sounds: 'SÍS-ter', ipa: 'ˈsɪstər', ex: 'My sister is 15.', exEs: 'Mi hermana tiene 15 años.', notes: '' },
      { en: 'nurse', es: 'enfermera/o', sounds: 'ners', ipa: 'nərs', ex: 'She is a nurse.', exEs: 'Es enfermera.', notes: 'Vocal /ər/ como en bird. Británico: /nɜːs/.' },
      { en: 'teacher', es: 'profesor/a', sounds: 'TÍ-cher', ipa: 'ˈtitʃər', ex: 'My mother is a teacher.', exEs: 'Mi mamá es profesora.', notes: '' },
      { en: 'big', es: 'grande', sounds: 'big', ipa: 'bɪɡ', ex: 'Lima is big.', exEs: 'Lima es grande.', notes: '' },
      { en: 'good', es: 'bueno/a', sounds: 'gud (u corta)', ipa: 'ɡʊd', ex: 'The food is good.', exEs: 'La comida es buena / está rica.', notes: 'Vocal corta /ʊ/.' },
      { en: 'here', es: 'aquí', sounds: 'jíer', ipa: 'hɪr', ex: 'He is here.', exEs: 'Él está aquí.', notes: 'Británico: /hɪə/.' }
    ] },
    { type: 'pron', title: '4. is suena /ɪz/', html: `<p>La <b>s</b> de <i>is</i> suena como una <b>z</b> zumbando (/z/, A0-017). Pon la mano en la garganta: debe vibrar. Compara <i>is</i> /ɪz/ con <i>this</i> /ðɪs/, que termina en /s/ sin vibración.</p>`,
      items: [{ en: 'is', ipa: 'ɪz' }, { en: 'he is', ipa: 'hi ɪz' }, { en: 'she is', ipa: 'ʃi ɪz' }, { en: 'it is', ipa: 'ɪt ɪz' }] },
    { type: 'secrets', items: [
      { t: 'is une palabras', d: 'En el habla rápida, la /z/ de is se une a la palabra siguiente si empieza por vocal: "She is_a nurse" suena "shi-i-za-NERS".' },
      { t: 'Sin artículo en español, con artículo en inglés', d: 'Ella es enfermera → She is a nurse. Con profesiones en singular, el inglés necesita a/an.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: una foto familiar', lines: [
      { who: 'Ana', en: 'Who is he?', es: '¿Quién es él?' },
      { who: 'Jordan', en: 'He is my brother, Luis. He is 20.', es: 'Es mi hermano, Luis. Tiene 20 años.' },
      { who: 'Ana', en: 'And she?', es: '¿Y ella?' },
      { who: 'Jordan', en: 'She is my mother. She is a teacher.', es: 'Es mi mamá. Es profesora.' },
      { who: 'Ana', en: 'The photo is beautiful!', es: '¡La foto es preciosa!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ my sister.', options: ['am', 'are', 'is'], answer: 2, explain: 'She is.' },
    { type: 'mc', q: 'The car ___ new.', options: ['is', 'are', 'am'], answer: 0, explain: 'The car = it → is.' },
    { type: 'mc', q: 'Tom ___ from London.', options: ['are', 'is', 'am'], answer: 1, explain: 'Tom = he → is.' },
    { type: 'match', pairs: [['He is my brother.', 'Es mi hermano.'], ['She is a nurse.', 'Es enfermera.'], ['It is big.', 'Es grande.'], ['He is here.', 'Está aquí.']], explain: 'is = es / está.' },
    { type: 'listen', say: 'She is a teacher', options: ['She is a teacher', 'She is the teacher', 'He is a teacher'], answer: 0, explain: 'She is a teacher.' },
    { type: 'fill', q: 'My mother ___ at work. (está)', answers: ['is'], explain: 'My mother = she → is.' },
    { type: 'speak', say: 'My brother is 20. He is a student.', es: 'Mi hermano tiene 20. Es estudiante.' }
  ],
  test: [
    { type: 'mc', q: 'He ___ a doctor.', options: ['are', 'is', 'am'], answer: 1, explain: 'He is.' },
    { type: 'mc', q: 'It ___ cold today.', options: ['is', 'are', 'am'], answer: 0, explain: 'It is.' },
    { type: 'mc', q: 'Lima ___ big.', options: ['are', 'am', 'is'], answer: 2, explain: 'Lima = it → is.' },
    { type: 'mc', q: '"Es enfermera" →', options: ['Is nurse.', 'She is nurse.', 'She is a nurse.'], answer: 2, explain: 'Sujeto + is + a + profesión.' },
    { type: 'mc', q: 'La s de "is" suena…', options: ['/s/', '/z/', '/ʃ/'], answer: 1, explain: '/ɪz/.' },
    { type: 'listen', say: 'He is here', options: ['He is here', 'He is hear', 'She is here'], answer: 0, explain: 'He is here.' },
    { type: 'listen', say: 'The food is good', options: ['The food is good', 'The foot is good', 'The food is gold'], answer: 0, explain: 'food /fud/, good /ɡʊd/.' },
    { type: 'fill', q: 'My sister ___ 15. (tiene 15 años)', answers: ['is'], explain: 'Edad con to be.' },
    { type: 'translate', dir: 'es-en', q: 'Él es mi hermano.', answers: ['He is my brother', 'He is my brother.', "He's my brother", "He's my brother."], explain: 'He is my brother.' },
    { type: 'order', words: ['is', 'teacher', 'a', 'She'], answer: 'She is a teacher', explain: 'Sujeto + is + a + profesión.' }
  ],
  summary: {
    rules: ['he / she / it + is.', 'Cualquier sujeto singular + is.', 'is suena /ɪz/.', 'Profesión: She is a nurse.'],
    avoid: ['"She are", "Tom are".', 'Omitir el artículo: "She is nurse".', 'Omitir el sujeto: "Is my brother".'],
    remember: 'Si puedes cambiar el sujeto por he, she o it → is.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Conjugación estándar. Transcripciones según la convención americana estándar; pendientes de contraste palabra por palabra.'
};
