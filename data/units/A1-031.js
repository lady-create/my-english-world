export default {
  id: 'A1-031',
  objective: 'Usar have y has para hablar de posesión, familia, características y experiencias cotidianas, en afirmativa, negativa y pregunta.',
  learn: [
    'have con I/you/we/they y has con he/she/it.',
    'Negativa y pregunta con do/does: I don\'t have, Does she have…?',
    'Los usos de have: posesión, relaciones, rasgos, enfermedades y comidas.',
    'Por qué "I have 30 years" es un error.'
  ],
  realLife: 'Para decir cuántos hermanos tienes, si tienes carro o mascota, describir a alguien ("tiene ojos verdes") o decir que tienes dolor de cabeza.',
  prereq: ['A1-004 Don\'t and Doesn\'t', 'A1-005 Do and Does Questions'],
  sections: [
    { type: 'grammar', title: '1. Have y has', html: `
<table class="t"><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>Afirmativa</td><td>I <b>have</b> a car.</td><td>She <b>has</b> a car.</td></tr>
<tr><td>Negativa</td><td>I <b>don't have</b> a car.</td><td>She <b>doesn't have</b> a car.</td></tr>
<tr><td>Pregunta</td><td><b>Do</b> you <b>have</b> a car?</td><td><b>Does</b> she <b>have</b> a car?</td></tr>
<tr><td>Respuesta corta</td><td>Yes, I do. / No, I don't.</td><td>Yes, she does. / No, she doesn't.</td></tr></table>
<p><b>has solo aparece en la afirmativa.</b> Con doesn't y does vuelve <i>have</i>: ✗ <i>She doesn't has</i> · ✗ <i>Does she has…?</i></p>
<p>En inglés americano, <i>have</i> funciona como cualquier otro verbo (con do/does). El británico tiene además <i>have got</i>, que verás en A1-032.</p>` },
    { type: 'text', title: '2. Usos de have', html: `
<ul><li><b>Posesión:</b> <i>I have two phones.</i></li>
<li><b>Familia y relaciones:</b> <i>She has three brothers.</i> <i>Do you have a boyfriend?</i></li>
<li><b>Rasgos físicos:</b> <i>He has brown eyes.</i> (lo verás en A1-036)</li>
<li><b>Malestares:</b> <i>I have a headache.</i> (Tengo dolor de cabeza.) <i>She has a cold.</i> (Está resfriada.)</li>
<li><b>Comidas y actividades:</b> <i>have breakfast, have a shower, have a party, have fun</i> (aquí have = tomar, hacer, pasar).</li></ul>
<h3>Lo que NO se dice con have</h3>
<p>En español "tener" se usa para la edad, el hambre, el frío… En inglés esos se dicen con <b>TO BE</b>:</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>Tengo 30 años.</td><td>I <b>am</b> 30 (years old).</td></tr>
<tr><td>Tengo hambre / sed.</td><td>I <b>am</b> hungry / thirsty.</td></tr>
<tr><td>Tengo frío / calor.</td><td>I <b>am</b> cold / hot.</td></tr>
<tr><td>Tengo miedo.</td><td>I <b>am</b> afraid / scared.</td></tr>
<tr><td>Tengo razón.</td><td>I <b>am</b> right.</td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'have', es: 'tener', sounds: 'jav', ipa: 'hæv', ex: 'We have a dog and two cats.', exEs: 'Tenemos un perro y dos gatos.', notes: '/æ/ abierta.' },
      { en: 'has', es: 'tiene (él/ella)', sounds: 'jaz', ipa: 'hæz', ex: 'My sister has a new job.', exEs: 'Mi hermana tiene un trabajo nuevo.', notes: 'Termina en /z/.' },
      { en: 'headache', es: 'dolor de cabeza', sounds: 'JÉ-deik', ipa: 'ˈhɛˌdeɪk', ex: 'I have a headache.', exEs: 'Tengo dolor de cabeza.', notes: 'ache = dolor, se pronuncia /eɪk/. También stomachache, toothache.' },
      { en: 'a cold', es: 'un resfriado', sounds: 'a KÓULD', ipa: 'ə ˈkoʊld', ex: 'She has a cold.', exEs: 'Está resfriada.', notes: 'I\'m cold = tengo frío. I have a cold = estoy resfriada.' },
      { en: 'hungry', es: 'hambriento (tener hambre)', sounds: 'JÁN-gri', ipa: 'ˈhʌŋɡri', ex: "I'm hungry. Let's eat!", exEs: 'Tengo hambre. ¡Comamos!', notes: 'Con TO BE, no con have.' },
      { en: 'thirsty', es: 'sediento (tener sed)', sounds: 'ZÉRS-ti', ipa: 'ˈθɜrsti', ex: 'Are you thirsty?', exEs: '¿Tienes sed?', notes: '/θ/ al inicio.' },
      { en: 'years old', es: 'años (de edad)', sounds: 'yírz ÓULD', ipa: 'ˈjɪrz ˈoʊld', ex: "I'm thirty-two years old.", exEs: 'Tengo treinta y dos años.', notes: 'Se puede decir solo I\'m 32.' },
      { en: 'brother', es: 'hermano', sounds: 'BRÁ-der', ipa: 'ˈbrʌðər', ex: 'Do you have any brothers or sisters?', exEs: '¿Tienes hermanos?', notes: '"Hermanos" (mixto) = brothers and sisters o siblings.' },
      { en: 'any', es: 'algún, alguno (en preguntas y negativas)', sounds: 'É-ni', ipa: 'ˈɛni', ex: "I don't have any pets.", exEs: 'No tengo mascotas.', notes: 'Lo verás a fondo en A1-043.' },
      { en: 'have fun', es: 'divertirse', sounds: 'jav FÁN', ipa: 'hæv ˈfʌn', ex: 'Have fun at the party!', exEs: '¡Diviértete en la fiesta!', notes: 'Frase muy usada al despedirse.' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p><i>have</i> /hæv/ y <i>has</i> /hæz/ llevan una /æ/ abierta. La h es una aspiración suave, más débil que la j española.</p>`,
      items: [{ en: 'I have a headache.', ipa: 'aɪ ˈhæv ə ˈhɛˌdeɪk' }, { en: 'She has a cold.', ipa: 'ʃi ˈhæz ə ˈkoʊld' }, { en: 'Do you have any brothers or sisters?', ipa: 'də jə ˈhæv ˈɛni ˈbrʌðərz ər ˈsɪstərz' }, { en: "I'm hungry.", ipa: 'aɪm ˈhʌŋɡri' }] },
    { type: 'secrets', items: [
      { t: 'Edad con BE', d: '"I have 30 years" es probablemente el error más reconocible de los hispanohablantes. Repite cada día: I am 30.' },
      { t: 'Cold: dos significados', d: 'I\'m cold = tengo frío (ahora). I have a cold = tengo un resfriado. Confundirlos en el médico puede ser gracioso.' },
      { t: 'Have = muchas cosas', d: 'have breakfast, have a shower, have a baby (tener un bebé), have a good time, have a look (echar un vistazo). Es uno de los verbos más versátiles del inglés.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la consulta', lines: [
      { who: 'Doctor', en: 'Good morning. How can I help you?', es: 'Buenos días. ¿En qué le puedo ayudar?' },
      { who: 'You', en: "I have a headache and I'm very tired.", es: 'Tengo dolor de cabeza y estoy muy cansada.' },
      { who: 'Doctor', en: 'Do you have a fever?', es: '¿Tiene fiebre?' },
      { who: 'You', en: "No, I don't. But my son has a cold.", es: 'No. Pero mi hijo está resfriado.' },
      { who: 'Doctor', en: 'How old are you?', es: '¿Cuántos años tiene?' },
      { who: 'You', en: "I'm thirty-four.", es: 'Tengo treinta y cuatro.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ two brothers.', options: ['have', 'has', 'is'], answer: 1, explain: 'she has.' },
    { type: 'mc', q: '___ you have a car?', options: ['Have', 'Do', 'Are'], answer: 1, explain: 'Do you have…?' },
    { type: 'mc', q: 'He doesn\'t ___ a dog.', options: ['has', 'have', 'having'], answer: 1, explain: "doesn't + have." },
    { type: 'mc', q: '"Tengo 25 años" =', options: ['I have 25 years.', "I'm 25.", 'I have 25 years old.'], answer: 1, explain: 'Edad con TO BE.' },
    { type: 'mc', q: '"Tengo hambre" =', options: ['I have hungry.', "I'm hungry.", 'I have hunger.'], answer: 1, explain: "I'm hungry." },
    { type: 'fill', q: 'Does your sister ___ (have) children?', answers: ['have'], explain: 'Does… have.' },
    { type: 'fill', q: 'I have a ___. (dolor de cabeza)', answers: ['headache'], explain: 'headache.' },
    { type: 'fix', q: 'Corrige: "My mom don\'t have a car."', answers: ["My mom doesn't have a car", 'My mom does not have a car'], explain: "doesn't have." },
    { type: 'translate', dir: 'es-en', q: '¿Tienes hermanos?', answers: ['Do you have any brothers or sisters?', 'Do you have brothers or sisters?', 'Do you have any siblings?', 'Do you have siblings?', 'Do you have any brothers and sisters?'], explain: 'brothers or sisters / siblings.' },
    { type: 'speak', say: "I have two sisters. I don't have a car. I'm thirty years old.", es: 'Tengo dos hermanas. No tengo carro. Tengo treinta años.' }
  ],
  test: [
    { type: 'mc', q: 'My parents ___ a small house.', options: ['has', 'have', 'are have'], answer: 1, explain: 'they have.' },
    { type: 'mc', q: '___ he have a girlfriend?', options: ['Do', 'Does', 'Has'], answer: 1, explain: 'Does he have…?' },
    { type: 'mc', q: 'Does she have a cat? — Yes, ___.', options: ['she has', 'she does', 'she have'], answer: 1, explain: 'Yes, she does.' },
    { type: 'mc', q: '"Está resfriada" =', options: ["She's cold.", 'She has a cold.', 'She has cold.'], answer: 1, explain: 'have a cold.' },
    { type: 'mc', q: '"Tengo razón" =', options: ['I have reason.', "I'm right.", 'I have right.'], answer: 1, explain: "I'm right." },
    { type: 'fill', q: 'We ___ (not / have) any pets.', answers: ["don't have", 'do not have'], explain: "don't have." },
    { type: 'fill', q: 'My brother ___ (have) a new phone.', answers: ['has'], explain: 'has.' },
    { type: 'fix', q: 'Corrige: "Does she has a car?"', answers: ['Does she have a car?', 'Does she have a car'], explain: 'Does + have.' },
    { type: 'fix', q: 'Corrige: "I have 40 years."', answers: ["I'm 40", 'I am 40', "I'm 40 years old", 'I am 40 years old', "I'm forty", 'I am forty', "I'm forty years old", 'I am forty years old'], explain: 'Edad con TO BE.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo sed.', answers: ["I'm thirsty", 'I am thirsty'], explain: 'thirsty con TO BE.' }
  ],
  summary: {
    rules: ['I/you/we/they have; he/she/it has.', "Negativa: don't/doesn't have. Pregunta: Do/Does… have?", 'have: posesión, familia, rasgos, malestares, comidas.', 'Edad, hambre, sed, frío, miedo, razón → TO BE.'],
    avoid: ['"She doesn\'t has", "Does she has".', '"I have 30 years".', '"I have hungry".'],
    remember: 'has solo en afirmativa; edad con am/is/are.'
  },
  sources: [
    { name: 'Cambridge Dictionary — have', url: 'https://dictionary.cambridge.org/grammar/british-grammar/have' },
    { name: 'British Council LearnEnglish — have and have got', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/have-got' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
