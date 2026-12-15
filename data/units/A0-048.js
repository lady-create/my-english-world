export default {
  id: 'A0-048',
  objective: 'Preguntar y decir la edad correctamente con TO BE (I\'m 25 / I\'m 25 years old), y hablar de cumpleaños con cortesía.',
  learn: ['How old are you? — I\'m 25.', 'years old: cuándo se puede usar y cuándo no.', 'Edades de otras personas y de cosas.', 'Felicitar: Happy birthday!', 'Cuándo preguntar la edad puede ser descortés.'],
  realLife: 'La edad es un dato que aparece en presentaciones, formularios y conversaciones con niños. Y el error "I have 25 years" es de los más notorios para un hablante nativo.',
  prereq: ['A0-047 Telling the Time'],
  sections: [
    { type: 'grammar', title: '1. Preguntar y responder', html: `
<table class="t"><tr><th>Pregunta</th><th>Respuesta</th></tr>
<tr><td>How old <b>are</b> you?</td><td>I'm 25. / I'm 25 years old.</td></tr>
<tr><td>How old <b>is</b> your sister?</td><td>She's 12.</td></tr>
<tr><td>How old <b>is</b> this house?</td><td>It's 100 years old.</td></tr></table>
<p>La edad <b>siempre</b> con TO BE. No: "I have 25 years". No: "I am 25 years" (si dices years, añade <b>old</b>).</p>` },
    { type: 'grammar', title: '2. Bebés y edades aproximadas', html: `
<ul><li>Bebés: <i>He's six months old.</i> (tiene seis meses)</li>
<li>Aproximadas: <i>She's about 40.</i> (unos 40) / <i>He's in his thirties.</i> (tiene treinta y tantos)</li>
<li>Como adjetivo antes del sustantivo, con guiones y sin s: <i>a <b>ten-year-old</b> girl</i> (una niña de diez años).</li></ul>` },
    { type: 'grammar', title: '3. Cortesía', html: `
<p>En muchos países de habla inglesa, preguntar la edad a un adulto que acabas de conocer puede parecer <b>indiscreto</b>, sobre todo en contextos formales. Con niños o entre amigos es normal. En entrevistas de trabajo en EE. UU. la edad no suele preguntarse.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'how old', es: 'cuántos años (edad)', sounds: 'jáu óuld', ipa: 'ˌhaʊ ˈoʊld', ex: 'How old are you?', exEs: '¿Cuántos años tienes?', notes: '' },
      { en: 'years old', es: 'años (de edad)', sounds: 'iírz óuld', ipa: 'ˈjɪrz ˈoʊld', ex: 'I am 30 years old.', exEs: 'Tengo 30 años.', notes: 'Opcional: I am 30.' },
      { en: 'old', es: 'viejo/a; mayor', sounds: 'óuld', ipa: 'oʊld', ex: 'My grandfather is old.', exEs: 'Mi abuelo es mayor.', notes: 'Más cortés: elderly / older.' },
      { en: 'young', es: 'joven', sounds: 'iang', ipa: 'jʌŋ', ex: 'You are young!', exEs: '¡Eres joven!', notes: 'La g final no suena aparte: /ŋ/.' },
      { en: 'birthday', es: 'cumpleaños', sounds: 'BERZ-dei', ipa: 'ˈbərθˌdeɪ', ex: 'Happy birthday!', exEs: '¡Feliz cumpleaños!', notes: '' },
      { en: 'baby', es: 'bebé', sounds: 'BÉI-bi', ipa: 'ˈbeɪbi', ex: 'The baby is six months old.', exEs: 'El bebé tiene seis meses.', notes: '' },
      { en: 'about', es: 'aproximadamente, unos', sounds: 'a-BÁUT', ipa: 'əˈbaʊt', ex: "She's about 50.", exEs: 'Tiene unos 50.', notes: '' },
      { en: 'teenager', es: 'adolescente', sounds: 'TÍIN-ei-yer', ipa: 'ˈtinˌeɪdʒər', ex: 'My son is a teenager.', exEs: 'Mi hijo es adolescente.', notes: 'De 13 a 19 años: las edades que terminan en -teen.' }
    ] },
    { type: 'pron', title: '5. How old are you?', html: `<p>Las palabras se unen: <i>How_old_are_you?</i> ≈ "jau-OUL-dar-iu". El acento principal cae en <b>old</b>, y la entonación baja al final porque es una pregunta con <i>How</i>.</p>`,
      items: [{ en: 'How old are you?', ipa: 'ˌhaʊ ˈoʊld ər ju' }, { en: "I'm twenty-five.", ipa: 'aɪm ˌtwɛntiˈfaɪv' }, { en: 'Happy birthday!', ipa: 'ˈhæpi ˈbərθˌdeɪ' }] },
    { type: 'secrets', items: [
      { t: 'teenager viene de -teen', d: 'Las edades de 13 a 19 terminan todas en -teen (thirteen… nineteen); por eso a esas personas se les llama teenagers o teens.' },
      { t: 'older / elder', d: 'Para hermanos: my older sister (EE. UU. y general) o my elder sister (más formal/británico).' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: una fiesta infantil', lines: [
      { who: 'Jordan', en: 'Hi! How old are you today?', es: '¡Hola! ¿Cuántos años cumples hoy?' },
      { who: 'Child', en: "I'm seven!", es: '¡Tengo siete!' },
      { who: 'Jordan', en: 'Happy birthday! And how old is your brother?', es: '¡Feliz cumpleaños! ¿Y cuántos años tiene tu hermano?' },
      { who: 'Child', en: "He's a baby. He's ten months old.", es: 'Es un bebé. Tiene diez meses.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Cuántos años tienes?" →', options: ['How many years do you have?', 'How old are you?', 'How old do you have?'], answer: 1, explain: 'How old are you?' },
    { type: 'mc', q: '"Tengo 25 años" →', options: ['I have 25 years.', 'I am 25 years.', "I'm 25 years old."], answer: 2, explain: 'to be + (years old).' },
    { type: 'mc', q: '"una niña de diez años" →', options: ['a ten years old girl', 'a ten-year-old girl', 'a girl of ten years old'], answer: 1, explain: 'Adjetivo con guiones y sin s.' },
    { type: 'match', pairs: [['young', 'joven'], ['old', 'viejo / mayor'], ['teenager', 'adolescente'], ['about', 'aproximadamente']], explain: 'Vocabulario.' },
    { type: 'listen', say: "She's thirty-two years old", options: ['32', '23', '30'], answer: 0, explain: 'thirty-two.' },
    { type: 'fix', q: 'Corrige: "My mother has 50 years."', answers: ['My mother is 50', 'My mother is 50.', 'My mother is 50 years old', 'My mother is 50 years old.', "My mother's 50."], explain: 'Edad con to be.' },
    { type: 'speak', say: "How old are you? I'm twenty-five years old.", es: '¿Cuántos años tienes? Tengo veinticinco años.' }
  ],
  test: [
    { type: 'mc', q: 'How old ___ your parents?', options: ['is', 'are', 'have'], answer: 1, explain: 'Plural → are.' },
    { type: 'mc', q: 'How old ___ your brother?', options: ['is', 'are', 'has'], answer: 0, explain: 'Singular → is.' },
    { type: 'mc', q: '¿Cuál es INCORRECTA?', options: ["I'm 40.", "I'm 40 years old.", "I'm 40 years."], answer: 2, explain: 'Con years debe ir old.' },
    { type: 'mc', q: '"Tiene unos 60" →', options: ["He's about 60.", 'He has about 60.', "He's 60 about."], answer: 0, explain: 'about = aproximadamente.' },
    { type: 'mc', q: 'El bebé tiene 8 meses →', options: ['The baby is eight months old.', 'The baby has eight months.', 'The baby is eight month.'], answer: 0, explain: 'is + months old.' },
    { type: 'listen', say: 'How old are you?', options: ['How old are you?', 'How are you?', 'Who are you?'], answer: 0, explain: 'How old are you?' },
    { type: 'listen', say: "He's nineteen", options: ['19', '90', '9'], answer: 0, explain: 'nine-TEEN.' },
    { type: 'fill', q: 'I ___ 18 years old.', answers: ['am'], explain: 'I am.' },
    { type: 'translate', dir: 'es-en', q: 'Mi hermana tiene 12 años.', answers: ['My sister is 12', 'My sister is 12.', 'My sister is 12 years old', 'My sister is 12 years old.', 'My sister is twelve', 'My sister is twelve years old.', "My sister's 12."], explain: 'to be + edad.' },
    { type: 'translate', dir: 'en-es', q: 'Happy birthday!', answers: ['¡Feliz cumpleaños!', 'Feliz cumpleaños', 'Feliz cumpleaños!', '¡Feliz cumpleaños'], explain: 'Happy birthday!' }
  ],
  summary: {
    rules: ['How old are you? — I\'m 25 (years old).', 'Edad = to be, nunca have.', 'a ten-year-old girl (adjetivo, sin s).'],
    avoid: ['"I have 25 years".', '"I am 25 years" sin old.'],
    remember: 'En inglés no "tienes" años: los "eres".'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Estructuras estándar. La nota cultural sobre preguntar la edad es una generalización frecuente en materiales de inglés, no una regla universal. Transcripciones pendientes de contraste palabra por palabra.'
};
