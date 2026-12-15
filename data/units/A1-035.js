export default {
  id: 'A1-035',
  objective: 'Preguntar de quién es algo con Whose…? y expresar posesión con \'s y s\': Ana\'s car, my parents\' house.',
  learn: [
    'La pregunta Whose + sustantivo? y Whose is this?',
    'El genitivo sajón: persona + \'s + cosa (Ana\'s phone).',
    'Plurales terminados en -s: solo apóstrofo (my parents\' house).',
    'La diferencia entre whose y who\'s.'
  ],
  realLife: 'En inglés se dice "Ana\'s car" y no "the car of Ana". Es una de las estructuras más frecuentes del idioma y aparece en nombres de tiendas (McDonald\'s), en la familia y en la oficina.',
  prereq: ['A1-034 Possessive Pronouns', 'A1-003 Third Person -s: Pronunciation'],
  sections: [
    { type: 'grammar', title: '1. El posesivo \'s', html: `
<p>En español: "el carro <b>de</b> Ana". En inglés, el dueño va <b>primero</b> con <b>'s</b>, y la cosa después, sin artículo:</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>el carro de Ana</td><td><b>Ana's</b> car</td></tr>
<tr><td>la casa de mi hermano</td><td><b>my brother's</b> house</td></tr>
<tr><td>el cumpleaños de Sofía</td><td><b>Sofía's</b> birthday</td></tr>
<tr><td>la oficina del jefe</td><td><b>the boss's</b> office</td></tr></table>
<p><b>Plural con -s:</b> solo apóstrofo: <i>my parents<b>'</b> house</i> (la casa de mis padres), <i>the students<b>'</b> books</i>.<br>
<b>Plural irregular:</b> 's normal: <i>the children<b>'s</b> room</i>, <i>women<b>'s</b> clothes</i>.<br>
<b>Dos dueños juntos:</b> 's solo al final: <i>Ana and Luis's wedding</i>.</p>
<p><b>Con cosas</b> (no personas) se usa normalmente <i>of</i>: <i>the door <b>of</b> the car</i>, <i>the end <b>of</b> the movie</i> (no "the movie's end" en lenguaje básico).</p>
<p><b>Sin repetir:</b> <i>Is this your phone? — No, it's <b>Ana's</b>.</i> (Es de Ana.) <i>I'm at <b>my mom's</b>.</i> (Estoy en casa de mi mamá.)</p>` },
    { type: 'grammar', title: '2. Whose…?', html: `
<p><b>Whose</b> pregunta por el dueño (¿de quién?):</p>
<ul><li><i><b>Whose</b> phone is this?</i> (¿De quién es este teléfono?)</li>
<li><i><b>Whose</b> is this?</i> (¿De quién es esto?)</li>
<li><i><b>Whose</b> keys are these?</i> (¿De quién son estas llaves?)</li></ul>
<p>Respuestas: <i>It's mine.</i> · <i>It's Ana's.</i> · <i>They're my sister's.</i></p>
<p><b>whose ≠ who's:</b> suenan igual /huz/, pero <i>who's</i> = who is / who has: <i>Who's that?</i> (¿Quién es esa persona?)</p>
<p><b>Atención con 's:</b> puede ser posesivo, <i>is</i> o <i>has</i>. <i>Ana's car</i> (posesivo) · <i>Ana's tired</i> (is) · <i>Ana's got a car</i> (has). El contexto lo aclara.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'whose', es: '¿de quién?', sounds: 'júz', ipa: 'huz', ex: 'Whose phone is this?', exEs: '¿De quién es este teléfono?', notes: "Suena igual que who's." },
      { en: "Ana's", es: 'de Ana', sounds: 'Á-naz', ipa: 'ˈænəz', ex: "It's Ana's car.", exEs: 'Es el carro de Ana.', notes: "'s después de vocal → /z/." },
      { en: "my parents'", es: 'de mis padres', sounds: 'mai PÉ-rents', ipa: 'maɪ ˈpɛrənts', ex: "We're at my parents' house.", exEs: 'Estamos en casa de mis padres.', notes: 'Suena igual que parents.' },
      { en: "the children's", es: 'de los niños', sounds: 'de CHÍL-drenz', ipa: 'ðə ˈtʃɪldrənz', ex: "This is the children's room.", exEs: 'Este es el cuarto de los niños.', notes: "Plural irregular → 's." },
      { en: 'keys', es: 'llaves', sounds: 'kíz', ipa: 'kiz', ex: 'Whose keys are these?', exEs: '¿De quién son estas llaves?', notes: 'key /ki/.' },
      { en: 'wedding', es: 'boda', sounds: 'UÉ-ding', ipa: 'ˈwɛdɪŋ', ex: "It's my best friend's wedding.", exEs: 'Es la boda de mi mejor amiga.', notes: 'best friend = mejor amigo/a.' },
      { en: 'boss', es: 'jefe, jefa', sounds: 'bos', ipa: 'bɔs', ex: "This is the boss's office.", exEs: 'Esta es la oficina del jefe.', notes: "boss's /ˈbɔsɪz/: sílaba extra." },
      { en: 'glasses', es: 'lentes, anteojos', sounds: 'GLÁ-siz', ipa: 'ˈɡlæsɪz', ex: 'Whose glasses are these?', exEs: '¿De quién son estos lentes?', notes: 'Siempre plural.' },
      { en: 'wallet', es: 'billetera', sounds: 'UÁ-let', ipa: 'ˈwɑlɪt', ex: "I think it's Tom's wallet.", exEs: 'Creo que es la billetera de Tom.', notes: 'purse = cartera de mujer (US).' },
      { en: "at my mom's", es: 'en casa de mi mamá', sounds: 'at mai MÓMZ', ipa: 'ət maɪ ˈmɑmz', ex: "I'm at my mom's.", exEs: 'Estoy en casa de mi mamá.', notes: 'Se omite "house".' }
    ] },
    { type: 'pron', title: '4. La \'s suena como la -s de los verbos', html: `<p>/s/ después de sonido sordo (Mark's), /z/ después de sonoro (Ana's), /ɪz/ después de silbante (Rose's, the boss's). Es la misma regla de A1-003.</p>`,
      items: [{ en: "Mark's car", ipa: 'ˈmɑrks ˈkɑr' }, { en: "Ana's phone", ipa: 'ˈænəz ˈfoʊn' }, { en: "the boss's office", ipa: 'ðə ˈbɔsɪz ˈɔfɪs' }, { en: 'Whose keys are these?', ipa: 'ˈhuz ˈkiz ər ˈðiz' }] },
    { type: 'secrets', items: [
      { t: 'Del revés que el español', d: 'Español: cosa + de + dueño. Inglés: dueño + \'s + cosa. "La mamá de mi amiga" = my friend\'s mom.' },
      { t: 'McDonald\'s, Macy\'s, Domino\'s', d: 'Muchos nombres de tiendas llevan \'s porque originalmente eran "la tienda de McDonald". Por eso se dice "I\'m going to McDonald\'s".' },
      { t: 'El apóstrofo no hace plurales', d: '"Apple\'s for sale" es un error muy común incluso entre nativos. Los plurales normales nunca llevan apóstrofo: apples.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: después de la reunión', lines: [
      { who: 'Coworker', en: 'Whose glasses are these?', es: '¿De quién son estos lentes?' },
      { who: 'You', en: "I think they're Laura's. She always forgets them!", es: 'Creo que son de Laura. ¡Siempre los olvida!' },
      { who: 'Coworker', en: 'And this wallet? Is it yours?', es: '¿Y esta billetera? ¿Es tuya?' },
      { who: 'You', en: "No, it's Tom's. It's got his ID inside.", es: 'No, es de Tom. Tiene su DNI adentro.' },
      { who: 'Coworker', en: "OK. I'm leaving them in the boss's office.", es: 'Bueno. Los dejo en la oficina del jefe.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"el carro de Ana" =', options: ['the car of Ana', "Ana's car", "Ana car's"], answer: 1, explain: "Ana's car." },
    { type: 'mc', q: '"la casa de mis padres" =', options: ["my parents's house", "my parents' house", "my parent's houses"], answer: 1, explain: "Plural en -s → solo apóstrofo." },
    { type: 'mc', q: '"el cuarto de los niños" =', options: ["the childrens' room", "the children's room", 'the room children'], answer: 1, explain: "Plural irregular → 's." },
    { type: 'mc', q: '___ phone is this?', options: ["Who's", 'Whose', 'Who'], answer: 1, explain: 'Whose = de quién.' },
    { type: 'fill', q: "Is this your pen? — No, it's ___ . (de Luis)", answers: ["Luis's", "Luis'"], explain: "Luis's (también Luis')." },
    { type: 'fill', q: "It's my best ___ wedding. (de mi mejor amiga)", answers: ["friend's"], explain: "friend's." },
    { type: 'order', words: ['keys', 'these', 'Whose', 'are'], answer: 'Whose keys are these', explain: 'Whose + sustantivo + be + these.' },
    { type: 'fix', q: 'Corrige: "This is the house of my sister."', answers: ["This is my sister's house", "This is my sister's house."], explain: "my sister's house." },
    { type: 'translate', dir: 'es-en', q: 'Estoy en casa de mi mamá.', answers: ["I'm at my mom's", "I am at my mom's", "I'm at my mom's house", "I am at my mom's house", "I'm at my mother's", "I'm at my mother's house"], explain: "at my mom's (house)." },
    { type: 'speak', say: "Whose phone is this? It's Ana's. And these are my parents' keys.", es: '¿De quién es este teléfono? Es de Ana. Y estas son las llaves de mis padres.' }
  ],
  test: [
    { type: 'mc', q: '"la mamá de mi amiga" =', options: ["my friend's mom", 'the mom of my friend', "my friend mom's"], answer: 0, explain: "my friend's mom." },
    { type: 'mc', q: "\"Who's\" significa…", options: ['de quién', 'quién es', 'quiénes'], answer: 1, explain: "who's = who is." },
    { type: 'mc', q: '"the students\' books" =', options: ['los libros del estudiante', 'los libros de los estudiantes', 'los estudiantes de los libros'], answer: 1, explain: "students' = plural." },
    { type: 'mc', q: '"Ana\'s tired" — aquí \'s =', options: ['posesivo', 'is', 'has'], answer: 1, explain: 'Ana is tired.' },
    { type: 'mc', q: '"the boss\'s" se pronuncia…', options: ['/bɔs/', '/bɔsɪz/', '/bɔz/'], answer: 1, explain: 'Silbante → /ɪz/.' },
    { type: 'fill', q: '___ glasses are these? (de quién)', answers: ['Whose'], explain: 'Whose.' },
    { type: 'fill', q: "This is Ana and Luis___ wedding.", answers: ["'s"], explain: "'s al final del segundo nombre." },
    { type: 'fix', q: 'Corrige: "Whose is this bag? It\'s of Maria."', answers: ["It's Maria's", "It is Maria's", "It's Maria's bag"], explain: "It's Maria's." },
    { type: 'translate', dir: 'es-en', q: '¿De quién es esta billetera?', answers: ['Whose wallet is this?', 'Whose is this wallet?'], explain: 'Whose wallet is this?' },
    { type: 'translate', dir: 'es-en', q: 'Es la oficina del jefe.', answers: ["It's the boss's office", "It is the boss's office", "It's the boss' office"], explain: "the boss's office." }
  ],
  summary: {
    rules: ["Dueño + 's + cosa: Ana's car.", "Plural en -s: solo apóstrofo (my parents' house).", "Plural irregular: 's (children's).", "Whose…? = ¿de quién? (≠ who's)."],
    avoid: ['"the car of Ana".', '"my parents\'s house".', 'Apóstrofo en plurales normales.'],
    remember: 'En inglés el dueño va primero.'
  },
  sources: [
    { name: "Cambridge Dictionary — Possession ('s)", url: 'https://dictionary.cambridge.org/grammar/british-grammar/possession-john-s-car-a-friend-of-mine' },
    { name: "British Council LearnEnglish — Possessive 's", url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/possessives-nouns' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
