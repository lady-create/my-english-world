export default {
  id: 'A1-027',
  objective: 'Mantener una conversación telefónica o por mensajes sobre lo que estás haciendo: saludar, preguntar What are you doing?, explicar que estás ocupada y quedar para después.',
  learn: [
    'Frases para empezar y terminar una llamada informal.',
    'Cómo decir que no puedes hablar ahora con cortesía.',
    'Usar el Present Continuous para planes de hoy: I\'m meeting Ana at six.',
    'Abreviaturas comunes de mensajes de texto.'
  ],
  realLife: 'Llamadas y mensajes con amigos, familia o compañeros: "¿Qué haces?", "Estoy manejando, te llamo luego", "Estoy llegando".',
  prereq: ['A1-023 Negative and Questions', 'A1-024 Present Simple vs. Present Continuous'],
  sections: [
    { type: 'text', title: '1. Frases de la llamada informal', html: `
<table class="t"><tr><th>Momento</th><th>Inglés</th><th>Español</th></tr>
<tr><td>Contestar</td><td>Hello? / Hi, Ana!</td><td>¿Aló? / ¡Hola, Ana!</td></tr>
<tr><td>Preguntar</td><td>What are you up to? / What are you doing?</td><td>¿Qué haces? / ¿Qué estás haciendo?</td></tr>
<tr><td>Estar ocupada</td><td>I'm a bit busy right now.</td><td>Estoy un poco ocupada ahora.</td></tr>
<tr><td>Proponer después</td><td>Can I call you back later?</td><td>¿Te llamo después?</td></tr>
<tr><td>No se escucha</td><td>Sorry, you're breaking up.</td><td>Perdón, se corta.</td></tr>
<tr><td>Despedirse</td><td>Talk to you later! / Bye!</td><td>¡Hablamos luego! / ¡Chau!</td></tr></table>
<p><i>What are you up to?</i> es muy común entre amigos en EE. UU. Significa "¿Qué haces?/¿En qué andas?". Respuesta típica: <i>Not much.</i> (Nada en especial.)</p>` },
    { type: 'grammar', title: '2. Present Continuous para planes de hoy', html: `
<p>Además de "ahora mismo", el Present Continuous se usa para <b>planes ya organizados</b> en un futuro cercano, sobre todo con hora o lugar:</p>
<ul><li><i>I'm meeting Ana at six.</i> (Me voy a ver con Ana a las seis.)</li>
<li><i>We're having dinner at my mom's tonight.</i> (Esta noche cenamos donde mi mamá.)</li>
<li><i>What are you doing tomorrow?</i> (¿Qué vas a hacer mañana?)</li></ul>
<p>Lo profundizarás en el nivel A2 (futuro). Por ahora, reconócelo en las llamadas.</p>
<h3>Mensajes de texto</h3>
<p><i>omw</i> = on my way (voy en camino) · <i>brb</i> = be right back (ya vuelvo) · <i>ttyl</i> = talk to you later · <i>u</i> = you · <i>thx</i> = thanks · <i>np</i> = no problem. Úsalas solo en mensajes informales con gente de confianza.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'What are you up to?', es: '¿Qué haces? ¿En qué andas?', sounds: 'uát ar iu ÁP tu', ipa: 'ˈwʌt ər jə ˈʌp tu', ex: 'Hey! What are you up to?', exEs: '¡Hola! ¿En qué andas?', notes: 'Informal. Respuesta: Not much.' },
      { en: 'Not much.', es: 'Nada en especial.', sounds: 'not MÁCH', ipa: 'nɑt ˈmʌtʃ', ex: "Not much. I'm just watching TV.", exEs: 'Nada en especial. Solo estoy viendo tele.', notes: 'just = solo, nada más.' },
      { en: 'busy', es: 'ocupado, ocupada', sounds: 'BÍzi', ipa: 'ˈbɪzi', ex: "I'm a bit busy right now.", exEs: 'Ahora estoy un poco ocupada.', notes: 'a bit = un poco.' },
      { en: 'call back', es: 'devolver la llamada', sounds: 'kól BÁK', ipa: 'kɔl ˈbæk', ex: "I'll call you back in ten minutes.", exEs: 'Te llamo en diez minutos.', notes: "I'll = I will (futuro)." },
      { en: 'on my way', es: 'en camino', sounds: 'on mai UÉI', ipa: 'ɑn maɪ ˈweɪ', ex: "I'm on my way!", exEs: '¡Voy en camino!', notes: 'En mensajes: omw.' },
      { en: "be breaking up", es: 'cortarse (la señal)', sounds: 'BRÉI-king ap', ipa: 'ˈbreɪkɪŋ ˈʌp', ex: "Sorry, you're breaking up.", exEs: 'Perdón, se corta la llamada.', notes: 'break up también es "terminar una relación".' },
      { en: 'meet', es: 'quedar, encontrarse con', sounds: 'mít', ipa: 'mit', ex: "I'm meeting Ana at six.", exEs: 'Me voy a ver con Ana a las seis.', notes: 'meet = conocer por primera vez o reunirse.' },
      { en: 'tonight', es: 'esta noche', sounds: 'tu-NÁIT', ipa: 'təˈnaɪt', ex: 'What are you doing tonight?', exEs: '¿Qué vas a hacer esta noche?', notes: 'Sin preposición.' },
      { en: 'Talk to you later!', es: '¡Hablamos luego!', sounds: 'tók tu iu LÉI-ter', ipa: 'ˈtɔk tə jə ˈleɪtər', ex: 'OK, talk to you later!', exEs: '¡Bueno, hablamos luego!', notes: 'En mensajes: ttyl.' },
      { en: 'driving', es: 'manejando', sounds: 'DRÁI-ving', ipa: 'ˈdraɪvɪŋ', ex: "I can't talk, I'm driving.", exEs: 'No puedo hablar, estoy manejando.', notes: "can't = no puedo." }
    ] },
    { type: 'pron', title: '4. Frases de llamada', html: `<p>Repite con tono amable. En <i>What are you up to?</i> las palabras se unen: "wha-ra-ya-UP-tu".</p>`,
      items: [{ en: 'What are you up to?', ipa: 'ˈwʌt ər jə ˈʌp tu' }, { en: "I'm a bit busy right now.", ipa: 'aɪm ə ˈbɪt ˈbɪzi ˈraɪt ˈnaʊ' }, { en: 'Can I call you back later?', ipa: 'kən aɪ ˈkɔl jə ˈbæk ˈleɪtər' }, { en: 'Talk to you later!', ipa: 'ˈtɔk tə jə ˈleɪtər' }] },
    { type: 'secrets', items: [
      { t: 'Hello? con subida', d: 'Al contestar el teléfono, Hello? se dice con entonación de pregunta. Es el equivalente de "¿Aló?" o "¿Diga?".' },
      { t: 'El teléfono es más difícil', d: 'Sin ver la cara ni los labios, entender cuesta más. Es normal. Usa sin vergüenza: Sorry, can you say that again? o Can you speak more slowly, please?' },
      { t: 'Mensajes de voz', d: 'Para un mensaje de voz: Hi, it\'s [nombre]. Call me back when you can. Thanks! En inglés se dice "It\'s Ana", no "I am Ana", al identificarte por teléfono.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llamada entre amigas', lines: [
      { who: 'Jess', en: 'Hi! What are you up to?', es: '¡Hola! ¿En qué andas?' },
      { who: 'You', en: "Hi, Jess! I'm cooking dinner. What about you?", es: '¡Hola, Jess! Estoy cocinando la cena. ¿Y tú?' },
      { who: 'Jess', en: "I'm walking home. Are you doing anything tonight?", es: 'Estoy caminando a casa. ¿Vas a hacer algo esta noche?' },
      { who: 'You', en: "Yes, I'm meeting my sister at eight. Sorry, you're breaking up!", es: 'Sí, voy a ver a mi hermana a las ocho. ¡Perdón, se corta!' },
      { who: 'Jess', en: "OK, I'm sending you a message. Talk to you later!", es: 'Bueno, te mando un mensaje. ¡Hablamos luego!' },
      { who: 'You', en: 'Bye!', es: '¡Chau!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"What are you up to?" significa…', options: ['¿Adónde subes?', '¿Qué haces?', '¿Cuántos años tienes?'], answer: 1, explain: '¿En qué andas?' },
    { type: 'mc', q: 'Respuesta natural a "What are you up to?"', options: ['Not much.', 'Yes, I do.', 'Up to ten.'], answer: 0, explain: 'Not much = nada en especial.' },
    { type: 'mc', q: '"Voy en camino" =', options: ["I'm on my way.", "I'm in my way.", "I'm on the road way."], answer: 0, explain: 'on my way (omw).' },
    { type: 'mc', q: '"I\'m meeting Ana at six" se refiere a…', options: ['algo que pasa ahora', 'un plan para hoy', 'un hábito'], answer: 1, explain: 'Plan organizado.' },
    { type: 'fill', q: "Sorry, I can't talk. I'm ___ (drive).", answers: ['driving'], explain: 'driving.' },
    { type: 'fill', q: 'Can I call you ___ later?', answers: ['back'], explain: 'call back.' },
    { type: 'match', pairs: [['omw', 'on my way'], ['brb', 'be right back'], ['ttyl', 'talk to you later'], ['thx', 'thanks']], explain: 'Abreviaturas de mensajes.' },
    { type: 'translate', dir: 'es-en', q: 'Perdón, se corta.', answers: ["Sorry, you're breaking up", 'Sorry, you are breaking up', "Sorry you're breaking up"], explain: "you're breaking up." },
    { type: 'speak', say: "Hi! What are you up to? I'm a bit busy right now. Can I call you back later?", es: '¡Hola! ¿En qué andas? Ahora estoy un poco ocupada. ¿Te llamo luego?' }
  ],
  test: [
    { type: 'mc', q: 'Al identificarte por teléfono dices…', options: ["Hi, I'm Ana.", "Hi, it's Ana.", 'Hi, here Ana.'], answer: 1, explain: "It's Ana." },
    { type: 'mc', q: '"What are you doing tonight?" pregunta por…', options: ['lo que haces ahora', 'tus planes de esta noche', 'tu trabajo'], answer: 1, explain: 'Plan → Continuous.' },
    { type: 'mc', q: '"ttyl" =', options: ['thank you', 'talk to you later', 'take your time'], answer: 1, explain: 'talk to you later.' },
    { type: 'mc', q: '"Estoy un poco ocupada" =', options: ["I'm a bit busy.", "I'm a little bit occupied of.", 'I busy a bit.'], answer: 0, explain: "I'm a bit busy." },
    { type: 'mc', q: '¿Qué frase pide que repitan algo?', options: ['Can you say that again?', 'Can you call me back?', "I'm on my way."], answer: 0, explain: 'say that again.' },
    { type: 'fill', q: "I ___ (meet) my sister at eight.", answers: ["'m meeting", 'am meeting', "i'm meeting"], explain: 'Plan → am meeting.' },
    { type: 'fill', q: 'Talk to you ___!', answers: ['later'], explain: 'later.' },
    { type: 'fix', q: 'Corrige: "Sorry, I can\'t talk, I drive."', answers: ["Sorry, I can't talk, I'm driving", "Sorry, I can't talk. I'm driving", "Sorry, I can't talk, I am driving"], explain: 'Ahora → Continuous.' },
    { type: 'translate', dir: 'es-en', q: '¡Voy en camino!', answers: ["I'm on my way!", 'I am on my way!', "I'm on my way"], explain: 'on my way.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué vas a hacer esta noche?', answers: ['What are you doing tonight?', 'What are you going to do tonight?'], explain: 'What are you doing tonight?' }
  ],
  summary: {
    rules: ['Hello? / What are you up to? / I\'m a bit busy / Can I call you back? / Talk to you later!', 'Present Continuous también para planes de hoy: I\'m meeting Ana at six.', "Por teléfono: It's Ana (no I am Ana).", 'omw, brb, ttyl solo en mensajes informales.'],
    avoid: ['"I drive" para "estoy manejando".', '"Here Ana" al presentarte por teléfono.', 'Usar abreviaturas en correos formales.'],
    remember: 'Si no entiendes, pide que repitan: es normal y educado.'
  },
  sources: [
    { name: 'Cambridge Dictionary — be up to something', url: 'https://dictionary.cambridge.org/dictionary/english/be-up-to-something' },
    { name: 'Cambridge Dictionary — Present continuous for future arrangements', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-continuous-i-am-working' }
  ],
  verification: 'Expresiones contrastadas con Cambridge. Abreviaturas de uso informal frecuente. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
