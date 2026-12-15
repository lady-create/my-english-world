export default {
  id: 'A1-095',
  objective: 'Traducir del español al inglés (y al revés) frases de nivel A1 evitando los calcos más frecuentes, entendiendo por qué el inglés dice las cosas de otra manera.',
  learn: [
    'Traducir ideas, no palabras: "Tengo hambre" = I\'m hungry (no ✗ I have hunger).',
    'Estructuras que cambian: edad, gustos, clima, "hay", "se".',
    'Falsos amigos frecuentes del nivel A1.',
    'Comprobar tu traducción: ¿suena natural? ¿tiene sujeto? ¿el orden es inglés?'
  ],
  realLife: 'Todos traducimos mentalmente al empezar. Conocer los calcos típicos te ahorra los errores que más delatan a un hispanohablante.',
  prereq: ['A1-081 Question Word Order', 'A1-093 Writing A1'],
  sections: [
    { type: 'grammar', title: '1. Estructuras que no se traducen palabra por palabra', html: `
<table class="t"><tr><th>Español</th><th>✗ Calco</th><th>✓ Inglés natural</th></tr>
<tr><td>Tengo 25 años.</td><td>I have 25 years.</td><td>I'm 25 (years old).</td></tr>
<tr><td>Tengo hambre / sed / frío / sueño.</td><td>I have hunger…</td><td>I'm hungry / thirsty / cold / sleepy.</td></tr>
<tr><td>Hace calor.</td><td>Makes heat.</td><td>It's hot.</td></tr>
<tr><td>Hay dos bancos.</td><td>Has two banks.</td><td>There are two banks.</td></tr>
<tr><td>Me gusta el café.</td><td>Me like the coffee.</td><td>I like coffee.</td></tr>
<tr><td>Me duele la cabeza.</td><td>Me hurts the head.</td><td>I have a headache. / My head hurts.</td></tr>
<tr><td>Es importante.</td><td>Is important.</td><td>It's important.</td></tr>
<tr><td>Se habla inglés.</td><td>Is spoken English (calco).</td><td>People speak English here. / English is spoken here.</td></tr>
<tr><td>Mi hermano es doctor.</td><td>My brother is doctor.</td><td>My brother is a doctor.</td></tr>
<tr><td>Llegué a casa.</td><td>I arrived to home.</td><td>I got home. / I arrived home. <i>(pasado: A2)</i></td></tr></table>` },
    { type: 'grammar', title: '2. Generalizaciones y artículos', html: `
<p>En español decimos <i>"<b>El</b> café es caro"</i> o <i>"Me gusta<b>n los</b> perros"</i>. En inglés, cuando hablamos <b>en general</b>, no se usa <i>the</i>:</p>
<ul>
<li><i>Coffee is expensive.</i> (el café en general) — <i>The coffee here is expensive.</i> (este café concreto)</li>
<li><i>I love dogs.</i> — ✗ I love the dogs (= esos perros concretos).</li>
<li><i>Life is beautiful.</i> — ✗ The life is beautiful.</li>
</ul>
<p>Y al revés: el inglés usa posesivo donde el español usa artículo: <i>Me lavo <b>las</b> manos</i> → <i>I wash <b>my</b> hands</i>.</p>` },
    { type: 'text', title: '3. Falsos amigos del nivel A1', html: `
<table class="t"><tr><th>Inglés</th><th>Significa</th><th>No significa</th><th>"…" en inglés</th></tr>
<tr><td>actually</td><td>en realidad</td><td>actualmente</td><td>currently / now</td></tr>
<tr><td>library</td><td>biblioteca</td><td>librería</td><td>bookstore</td></tr>
<tr><td>embarrassed</td><td>avergonzado</td><td>embarazada</td><td>pregnant</td></tr>
<tr><td>assist</td><td>ayudar</td><td>asistir (ir)</td><td>attend</td></tr>
<tr><td>carpet</td><td>alfombra</td><td>carpeta</td><td>folder</td></tr>
<tr><td>sensible</td><td>sensato</td><td>sensible</td><td>sensitive</td></tr>
<tr><td>exit</td><td>salida</td><td>éxito</td><td>success</td></tr>
<tr><td>realize</td><td>darse cuenta</td><td>realizar</td><td>carry out / do</td></tr></table>` },
    { type: 'vocab', title: '4. Expresiones clave bien traducidas', items: [
      { en: "I'm hungry.", es: 'Tengo hambre.', sounds: 'aim JÁN-gri', ipa: 'aɪm ˈhʌŋɡri', ex: "I'm hungry. Let's eat!", exEs: 'Tengo hambre. ¡Comamos!', notes: 'be + adjetivo.' },
      { en: "I'm thirsty.", es: 'Tengo sed.', sounds: 'aim ZÉRS-ti', ipa: 'aɪm ˈθɜrsti', ex: "I'm thirsty. Can I have some water?", exEs: 'Tengo sed. ¿Me das agua?', notes: '' },
      { en: "I'm cold.", es: 'Tengo frío.', sounds: 'aim KÓULD', ipa: 'aɪm ˈkoʊld', ex: "I'm cold. Can you close the window?", exEs: 'Tengo frío. ¿Puedes cerrar la ventana?', notes: "It's cold = hace frío." },
      { en: "I'm sleepy.", es: 'Tengo sueño.', sounds: 'aim SLÍ-pi', ipa: 'aɪm ˈslipi', ex: "I'm sleepy. Good night!", exEs: 'Tengo sueño. ¡Buenas noches!', notes: '' },
      { en: "I'm right / wrong.", es: 'Tengo razón / No tengo razón.', sounds: 'aim RÁIT / RÓNG', ipa: 'aɪm ˈraɪt / ˈrɔŋ', ex: "You're right!", exEs: '¡Tienes razón!', notes: 'be right.' },
      { en: "I'm in a hurry.", es: 'Tengo prisa.', sounds: 'aim in a JÉ-ri', ipa: 'aɪm ɪn ə ˈhɜri', ex: "Sorry, I'm in a hurry.", exEs: 'Perdón, tengo prisa.', notes: '' },
      { en: "I'm afraid of…", es: 'Tengo miedo de / a…', sounds: 'aim a-FRÉID ov', ipa: 'aɪm əˈfreɪd əv', ex: "I'm afraid of spiders.", exEs: 'Les tengo miedo a las arañas.', notes: '' },
      { en: 'It takes…', es: 'Se demora / tarda…', sounds: 'it TÉIKS', ipa: 'ɪt ˈteɪks', ex: 'It takes an hour.', exEs: 'Se demora una hora.', notes: 'A1-084.' },
      { en: 'bookstore', es: 'librería', sounds: 'BÚK-stor', ipa: 'ˈbʊkˌstɔr', ex: "There's a bookstore downtown.", exEs: 'Hay una librería en el centro.', notes: 'library = biblioteca.' },
      { en: 'currently', es: 'actualmente', sounds: 'KÉ-rent-li', ipa: 'ˈkɜrəntli', ex: "I'm currently studying English.", exEs: 'Actualmente estudio inglés.', notes: 'actually = en realidad.' },
      { en: 'attend', es: 'asistir (a una clase, reunión)', sounds: 'a-TÉND', ipa: 'əˈtɛnd', ex: 'I attend classes on Mondays.', exEs: 'Asisto a clases los lunes.', notes: 'assist = ayudar.' },
      { en: 'pregnant', es: 'embarazada', sounds: 'PRÉG-nent', ipa: 'ˈprɛɡnənt', ex: "My sister is pregnant!", exEs: '¡Mi hermana está embarazada!', notes: 'embarrassed = avergonzado.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Prueba del sujeto', d: 'Cada oración inglesa necesita sujeto. Si tu traducción empieza con "Is…", "Rains…" o "Has…", te falta it o there.' },
      { t: 'Piensa en bloques', d: 'Aprende frases completas (I\'m hungry, It takes…, There is…) en vez de palabras sueltas. Así traduces bloques, no palabras.' },
      { t: 'Traductores automáticos', d: 'Úsalos para revisar, no para escribir. Escribe tú primero y luego compara: aprenderás de las diferencias.' },
      { t: 'Del inglés al español también', d: 'Traducir "I\'m 25" como "Soy 25" es el calco inverso. Cuida que tu español también suene natural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: corrigiendo calcos', lines: [
      { who: 'Teacher', en: 'How do you say "Tengo frío" in English?', es: '¿Cómo se dice "Tengo frío" en inglés?' },
      { who: 'You', en: '"I have cold"?', es: '¿"I have cold"?' },
      { who: 'Teacher', en: 'Close! But in English we use "be": I\'m cold. "I have a cold" means you\'re sick.', es: '¡Casi! Pero en inglés usamos "be": I\'m cold. "I have a cold" significa que estás resfriado.' },
      { who: 'You', en: 'Oh! So "Tengo un resfriado" is "I have a cold"?', es: '¡Ah! ¿Entonces "Tengo un resfriado" es "I have a cold"?' },
      { who: 'Teacher', en: "Exactly. You're right!", es: 'Exacto. ¡Tienes razón!' },
      { who: 'You', en: 'And "tengo razón" is "I\'m right". I get it!', es: 'Y "tengo razón" es "I\'m right". ¡Ya entendí!' }
    ] }
  ],
  practice: [
    { type: 'translate', dir: 'es-en', q: 'Tengo hambre.', answers: ["I'm hungry", 'I am hungry'], explain: 'be hungry.' },
    { type: 'translate', dir: 'es-en', q: 'Hace frío hoy.', answers: ["It's cold today", 'It is cold today', "Today it's cold"], explain: "It's cold." },
    { type: 'translate', dir: 'es-en', q: 'Hay un banco cerca.', answers: ["There's a bank nearby", 'There is a bank nearby', "There's a bank near here", 'There is a bank near here', 'There is a bank close by', "There's a bank close by"], explain: 'There is.' },
    { type: 'translate', dir: 'es-en', q: 'Mi hermana es enfermera.', answers: ['My sister is a nurse', "My sister's a nurse"], explain: 'a + profesión.' },
    { type: 'translate', dir: 'es-en', q: 'Me encantan los perros.', answers: ['I love dogs', 'I really like dogs'], explain: 'Generalización sin the.' },
    { type: 'mc', q: '"Library" significa…', options: ['librería', 'biblioteca', 'libro'], answer: 1, explain: 'Falso amigo.' },
    { type: 'mc', q: '"I have a cold" significa…', options: ['Tengo frío.', 'Estoy resfriado.', 'Tengo algo frío.'], answer: 1, explain: 'a cold = resfriado.' },
    { type: 'fix', q: 'Corrige: "Is very important."', answers: ["It's very important", 'It is very important', "It's very important.", 'It is very important.'], explain: 'Falta it.' },
    { type: 'match', pairs: [['actually', 'en realidad'], ['embarrassed', 'avergonzado'], ['exit', 'salida'], ['carpet', 'alfombra']], explain: 'Falsos amigos.' },
    { type: 'translate', dir: 'en-es', q: "I'm 25 years old.", answers: ['Tengo 25 años', 'Tengo veinticinco años'], explain: 'Calco inverso: no "soy 25".' }
  ],
  test: [
    { type: 'translate', dir: 'es-en', q: 'Tengo sed.', answers: ["I'm thirsty", 'I am thirsty'], explain: 'be thirsty.' },
    { type: 'translate', dir: 'es-en', q: 'Tienes razón.', answers: ["You're right", 'You are right'], explain: 'be right.' },
    { type: 'translate', dir: 'es-en', q: 'Me duele la cabeza.', answers: ['I have a headache', 'My head hurts', "I've got a headache"], explain: 'headache.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo prisa.', answers: ["I'm in a hurry", 'I am in a hurry'], explain: 'be in a hurry.' },
    { type: 'translate', dir: 'es-en', q: 'La vida es bella.', answers: ['Life is beautiful', "Life's beautiful"], explain: 'Generalización sin the.' },
    { type: 'translate', dir: 'es-en', q: 'Actualmente vivo en Lima.', answers: ['I currently live in Lima', 'Currently, I live in Lima', 'Currently I live in Lima', 'I live in Lima now', "I'm currently living in Lima", 'Now I live in Lima'], explain: 'currently (no actually).' },
    { type: 'mc', q: '"Bookstore" significa…', options: ['biblioteca', 'librería', 'cuaderno'], answer: 1, explain: 'bookstore.' },
    { type: 'mc', q: '"Me lavo las manos":', options: ['I wash the hands.', 'I wash my hands.', 'Me wash hands.'], answer: 1, explain: 'Posesivo en inglés.' },
    { type: 'fix', q: 'Corrige: "Has many people in the park."', answers: ['There are many people in the park', 'There are a lot of people in the park', 'There are many people in the park.', 'There are a lot of people in the park.'], explain: 'Hay = there are.' },
    { type: 'translate', dir: 'en-es', q: "I'm afraid of spiders.", answers: ['Tengo miedo a las arañas', 'Tengo miedo de las arañas', 'Les tengo miedo a las arañas', 'Me dan miedo las arañas'], explain: 'be afraid of.' }
  ],
  summary: {
    rules: ['Tener hambre/sed/frío/sueño/razón/prisa = be + adjetivo.', 'Hace + clima = It\'s…; Hay = There is/are.', 'Todo verbo necesita sujeto (it).', 'Generalizaciones sin the; partes del cuerpo con posesivo.'],
    avoid: ['"I have 25 years", "I have hunger".', '"Is important".', 'Falsos amigos: actually, library, embarrassed.'],
    remember: 'Traduce ideas, no palabras.'
  },
  sources: [
    { name: "Oxford Learner's Dictionaries — library", url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/library' },
    { name: 'Oxford Learner\'s Dictionaries — embarrassed', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/embarrassed' }
  ],
  verification: 'Equivalencias y falsos amigos verificados con diccionarios Oxford y Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
