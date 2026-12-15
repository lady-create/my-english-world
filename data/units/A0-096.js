export default {
  id: 'A0-096',
  objective: 'Identificar y corregir los errores más frecuentes de hispanohablantes en el nivel A0 (sujeto omitido, edad con have, artículo con profesiones, orden adjetivo-sustantivo, plurales de adjetivos, mayúsculas, preguntas con to be).',
  learn: ['Los 10 errores típicos de A0.', 'Por qué ocurren (transferencia del español).', 'Cómo autocorregirte con preguntas de control.'],
  realLife: 'Corregir estos errores ahora evita que se fosilicen. Son los que más notan los hablantes nativos.',
  prereq: ['A0-095 Translation Workshop: First False Friends'],
  sections: [
    { type: 'text', title: '1. Por qué cometemos estos errores', html: `<p>Casi todos vienen de <b>trasladar la estructura del español</b>. No es falta de inteligencia: tu cerebro usa el modelo que ya conoce. La solución es conocer el contraste y practicarlo hasta que la versión inglesa salga sola.</p>` },
    { type: 'grammar', title: '2. Los 10 errores típicos de A0', html: `
<table><tr><th>#</th><th>✗ Error</th><th>✓ Correcto</th><th>Regla</th></tr>
<tr><td>1</td><td>Is a good idea.</td><td><b>It</b> is a good idea.</td><td>El sujeto es obligatorio.</td></tr>
<tr><td>2</td><td>I have 30 years.</td><td>I'<b>m</b> 30.</td><td>Edad con to be.</td></tr>
<tr><td>3</td><td>She is nurse.</td><td>She is <b>a</b> nurse.</td><td>a/an con profesiones en singular.</td></tr>
<tr><td>4</td><td>a house big</td><td>a <b>big house</b></td><td>Adjetivo antes del sustantivo.</td></tr>
<tr><td>5</td><td>two reds cars</td><td>two <b>red</b> cars</td><td>Los adjetivos no tienen plural.</td></tr>
<tr><td>6</td><td>i speak spanish</td><td><b>I</b> speak <b>S</b>panish</td><td>Mayúsculas en I e idiomas.</td></tr>
<tr><td>7</td><td>You are from Peru?</td><td><b>Are you</b> from Peru?</td><td>Pregunta: verbo to be antes del sujeto.</td></tr>
<tr><td>8</td><td>I no like fish.</td><td>I <b>don't</b> like fish.</td><td>Negativa con don't.</td></tr>
<tr><td>9</td><td>My sister have a car.</td><td>My sister <b>has</b> a car.</td><td>he/she/it → has.</td></tr>
<tr><td>10</td><td>The life is beautiful.</td><td><b>Life</b> is beautiful.</td><td>Sin the para hablar en general.</td></tr></table>` },
    { type: 'secrets', items: [
      { t: 'Tres preguntas de control', d: '1) ¿Cada verbo tiene sujeto? 2) ¿Los adjetivos están antes del sustantivo y sin -s? 3) ¿La pregunta empieza con el verbo (Are/Is/Do)?' },
      { t: 'Error 10: hablar en general', d: 'En español decimos "me gusta el café" (en general). En inglés: I like coffee, sin the. Usa the cuando hablas de algo concreto: The coffee in this café is good.' }
    ] },
    { type: 'vocab', title: '3. Palabras clave de la unidad', items: [
      { en: 'mistake', es: 'error', sounds: 'mis-TÉIK', ipa: 'mɪˈsteɪk', ex: "It's a common mistake.", exEs: 'Es un error común.', notes: 'make a mistake = cometer un error.' },
      { en: 'correct', es: 'correcto; corregir', sounds: 'ko-RÉKT', ipa: 'kəˈrɛkt', ex: 'Correct the sentence.', exEs: 'Corrige la oración.', notes: 'Adjetivo y verbo.' },
      { en: 'sentence', es: 'oración (gramatical)', sounds: 'SÉN-tens', ipa: 'ˈsɛntəns', ex: 'Write a sentence.', exEs: 'Escribe una oración.', notes: 'Falso amigo parcial: no es "sentencia" en este contexto.' },
      { en: 'right', es: 'correcto', sounds: 'rait', ipa: 'raɪt', ex: "That's right!", exEs: '¡Correcto!', notes: 'También "derecha".' },
      { en: 'wrong', es: 'incorrecto', sounds: 'rong', ipa: 'rɔŋ', ex: "That's wrong.", exEs: 'Eso está mal.', notes: 'La w no suena.' }
    ] }
  ],
  practice: [
    { type: 'fix', q: 'Corrige: "Is very cold today."', answers: ['It is very cold today', "It's very cold today"], explain: 'Sujeto it.' },
    { type: 'fix', q: 'Corrige: "I have 19 years."', answers: ["I'm 19", 'I am 19', "I'm 19 years old", 'I am 19 years old'], explain: 'Edad con to be.' },
    { type: 'fix', q: 'Corrige: "He is engineer."', answers: ['He is an engineer', "He's an engineer"], explain: 'an + engineer.' },
    { type: 'fix', q: 'Corrige: "I have two blacks cats."', answers: ['I have two black cats'], explain: 'Adjetivo sin plural.' },
    { type: 'fix', q: 'Corrige: "You are a teacher?"', answers: ['Are you a teacher?', 'Are you a teacher'], explain: 'Are + you.' },
    { type: 'fix', q: 'Corrige: "My brother have a dog."', answers: ['My brother has a dog'], explain: 'he → has.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I no like rice.', "I don't like rice.", "I not like rice."], answer: 1, explain: "don't + verbo." }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Is my birthday.', "It's my birthday."], answer: 1, explain: 'Sujeto obligatorio.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['a car blue', 'a blue car'], answer: 1, explain: 'Adjetivo antes.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I like the music.', 'I like music.'], answer: 1, explain: 'En general, sin the.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['She has a big family.', 'She have a big family.'], answer: 0, explain: 'she → has.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Is he from Spain?', 'He is from Spain?'], answer: 0, explain: 'Is + he.' },
    { type: 'fix', q: 'Corrige: "She is doctor."', answers: ['She is a doctor', "She's a doctor"], explain: 'a + profesión.' },
    { type: 'fix', q: 'Corrige: "They are talls."', answers: ['They are tall', "They're tall"], explain: 'Adjetivo sin plural.' },
    { type: 'fix', q: 'Corrige: "i live in lima."', answers: ['I live in Lima'], explain: 'Mayúsculas.' },
    { type: 'fix', q: 'Corrige: "I no have a car."', answers: ["I don't have a car", 'I do not have a car'], explain: "don't + have." },
    { type: 'translate', dir: 'es-en', q: 'Tengo dos gatos negros.', answers: ['I have two black cats'], explain: 'Adjetivo antes y sin -s.' }
  ],
  summary: { rules: ['Sujeto siempre.', 'Edad con to be.', 'a/an con profesiones.', 'Adjetivo antes y sin plural.', 'Preguntas: Are/Is + sujeto.', "Negativas: don't / doesn't.", 'he/she/it → has.'], avoid: ['Traducir palabra por palabra.'], remember: 'Revisa con las tres preguntas de control.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Errores de transferencia recogidos de la experiencia docente general con hispanohablantes, no de un estudio concreto citado. Las reglas gramaticales son las ya presentadas en A0-021–A0-089. "doesn\'t" se trata con detalle en A1. IPA según la clave de Oxford; pendiente de contraste palabra por palabra.'
};
