export default {
  id: 'A1-096',
  objective: 'Reconocer y corregir los 20 errores más frecuentes de los hispanohablantes en el nivel A1, entendiendo la regla detrás de cada uno.',
  learn: [
    'Errores de verbo: -s de tercera persona, do/does, be vs. have, can + to.',
    'Errores de orden: preguntas sin auxiliar, adjetivo después del sustantivo, adverbio entre verbo y objeto.',
    'Errores de palabras pequeñas: artículos, preposiciones (in/on/at), much/many.',
    'Errores de comparación y de vocabulario: more + -er, than/then, falsos amigos.'
  ],
  realLife: 'Corregir estos pocos errores repetidos mejora muchísimo cómo suenas. Son los que un profesor o un examinador detectan primero.',
  prereq: ['A1-093 Writing A1', 'A1-095 Translation Workshop A1'],
  sections: [
    { type: 'grammar', title: '1. Verbos', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th><th>Regla</th></tr>
<tr><td>She work here.</td><td>She work<b>s</b> here.</td><td>-s en 3.ª persona (A1-001)</td></tr>
<tr><td>He don't like it.</td><td>He <b>doesn't</b> like it.</td><td>doesn't con he/she/it (A1-004)</td></tr>
<tr><td>Does she works?</td><td>Does she <b>work</b>?</td><td>does + verbo base (A1-005)</td></tr>
<tr><td>I have 20 years.</td><td>I'<b>m</b> 20.</td><td>edad con be</td></tr>
<tr><td>I can to swim.</td><td>I can swim.</td><td>can + verbo base (A1-061)</td></tr>
<tr><td>I am agree.</td><td>I agree.</td><td>agree es verbo</td></tr>
<tr><td>I'm knowing him.</td><td>I know him.</td><td>verbos de estado sin -ing (A1-025)</td></tr></table>` },
    { type: 'grammar', title: '2. Orden de palabras', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th><th>Regla</th></tr>
<tr><td>Where you live?</td><td>Where <b>do</b> you live?</td><td>auxiliar en preguntas (A1-081)</td></tr>
<tr><td>a car red</td><td>a red car</td><td>adjetivo antes del sustantivo</td></tr>
<tr><td>She speaks very well English.</td><td>She speaks English very well.</td><td>verbo + objeto + adverbio (A1-066)</td></tr>
<tr><td>I always am late.</td><td>I'm always late.</td><td>frecuencia después de be (A1-012)</td></tr>
<tr><td>Is very nice.</td><td><b>It</b> is very nice.</td><td>sujeto obligatorio</td></tr></table>` },
    { type: 'grammar', title: '3. Palabras pequeñas', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th><th>Regla</th></tr>
<tr><td>I'm teacher.</td><td>I'm <b>a</b> teacher.</td><td>a/an con profesiones</td></tr>
<tr><td>The people are friendly here. (general)</td><td>People are friendly here.</td><td>generalizaciones sin the (A1-095)</td></tr>
<tr><td>in Monday / on 8 o'clock</td><td><b>on</b> Monday / <b>at</b> 8 o'clock</td><td>in/on/at (A1-009)</td></tr>
<tr><td>How much people?</td><td>How <b>many</b> people?</td><td>many + contables (A1-052)</td></tr>
<tr><td>She explained me.</td><td>She explained <b>it to</b> me.</td><td>explain something to someone</td></tr></table>` },
    { type: 'grammar', title: '4. Comparativos y vocabulario', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th><th>Regla</th></tr>
<tr><td>more bigger</td><td>bigger</td><td>-er o more, no ambos (A1-072)</td></tr>
<tr><td>taller then me</td><td>taller <b>than</b> me</td><td>than = que</td></tr>
<tr><td>the best of Lima</td><td>the best <b>in</b> Lima</td><td>in + lugar (A1-075)</td></tr>
<tr><td>I'm boring. (= me aburro)</td><td>I'm <b>bored</b>.</td><td>-ed = cómo te sientes; -ing = cómo es algo</td></tr>
<tr><td>Actually I live in Lima. (= actualmente)</td><td><b>Currently</b> I live in Lima.</td><td>falso amigo</td></tr></table>` },
    { type: 'vocab', title: '5. Pares que se confunden', items: [
      { en: 'bored / boring', es: 'aburrido (sentir) / aburrido (ser)', sounds: 'BÓRD / BÓ-ring', ipa: 'bɔrd / ˈbɔrɪŋ', ex: "I'm bored. This movie is boring.", exEs: 'Me aburro. Esta película es aburrida.', notes: '-ed = sentimiento.' },
      { en: 'interested / interesting', es: 'interesado / interesante', sounds: 'ÍN-tres-ted / ÍN-tres-ting', ipa: 'ˈɪntrəstəd / ˈɪntrəstɪŋ', ex: "I'm interested in art. Art is interesting.", exEs: 'Me interesa el arte. El arte es interesante.', notes: 'interested in.' },
      { en: 'than / then', es: 'que / luego', sounds: 'DÆN / DÉN', ipa: 'ðæn / ðɛn', ex: 'First eat, then study. Tea is better than coffee.', exEs: 'Primero come, luego estudia. El té es mejor que el café.', notes: '' },
      { en: 'much / many', es: 'mucho / muchos', sounds: 'MÁCH / MÉ-ni', ipa: 'mʌtʃ / ˈmɛni', ex: 'How much water? How many bottles?', exEs: '¿Cuánta agua? ¿Cuántas botellas?', notes: 'incontable / contable.' },
      { en: 'say / tell', es: 'decir / decir a alguien', sounds: 'SÉI / TÉL', ipa: 'seɪ / tɛl', ex: 'She says hello. She tells me a story.', exEs: 'Ella dice hola. Ella me cuenta una historia.', notes: 'tell + persona.' },
      { en: 'borrow / lend', es: 'pedir prestado / prestar', sounds: 'BÁ-rou / LÉND', ipa: 'ˈbɑroʊ / lɛnd', ex: 'Can I borrow your pen? Can you lend me your pen?', exEs: '¿Me prestas tu lapicero?', notes: 'A1-063.' },
      { en: 'make / do', es: 'hacer (crear) / hacer (tarea)', sounds: 'MÉIK / DÚ', ipa: 'meɪk / du', ex: 'I make breakfast. I do my homework.', exEs: 'Preparo el desayuno. Hago mi tarea.', notes: 'make a cake, do exercise.' },
      { en: 'look / see / watch', es: 'mirar / ver / ver (TV, partido)', sounds: 'LÚK / SÍ / UÁCH', ipa: 'lʊk / si / wɑtʃ', ex: 'Look at this! I see a bird. I watch TV.', exEs: '¡Mira esto! Veo un pájaro. Veo la tele.', notes: 'watch = con atención.' },
      { en: 'hear / listen', es: 'oír / escuchar', sounds: 'JÍR / LÍ-sen', ipa: 'hɪr / ˈlɪsən', ex: 'I hear a noise. I listen to music.', exEs: 'Oigo un ruido. Escucho música.', notes: 'listen to.' },
      { en: 'come / go', es: 'venir / ir', sounds: 'KÓM / GÓU', ipa: 'kʌm / ɡoʊ', ex: 'Come here! Go away!', exEs: '¡Ven aquí! ¡Vete!', notes: 'Hacia el hablante = come.' },
      { en: 'win / earn', es: 'ganar (premio) / ganar (dinero)', sounds: 'UÍN / ÉRN', ipa: 'wɪn / ɜrn', ex: 'We win the game. I earn $500 a week.', exEs: 'Ganamos el partido. Gano $500 a la semana.', notes: '' },
      { en: 'agree', es: 'estar de acuerdo', sounds: 'a-GRÍ', ipa: 'əˈɡri', ex: 'I agree with you.', exEs: 'Estoy de acuerdo contigo.', notes: '✗ I am agree.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Tu lista personal', d: 'Anota los 5 errores que TÚ repites más. Revísalos antes de hablar o escribir. Es más útil que estudiar 50 reglas.' },
      { t: 'Errores "fosilizados"', d: 'Si repites un error durante años, se vuelve automático. Corregirlo en el nivel A1 es mucho más fácil que en B2.' },
      { t: 'Equivocarse es aprender', d: 'Cada error que notas es una regla que estás a punto de dominar. Los errores no son fracasos, son datos.' },
      { t: 'I\'m boring vs. I\'m bored', d: '"I\'m boring" significa "Soy una persona aburrida". ¡Es probable que quieras decir "I\'m bored" (me aburro)!' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: corrigiendo a un compañero', lines: [
      { who: 'Leo', en: "I'm so boring today. Nothing to do.", es: 'Estoy tan aburrido hoy. Nada que hacer.' },
      { who: 'You', en: 'You mean "bored"! "Boring" means you\'re not fun.', es: '¡Quieres decir "bored"! "Boring" significa que no eres divertido.' },
      { who: 'Leo', en: "Ha! Thanks. I'm bored. Can you explain me the homework?", es: '¡Ja! Gracias. Me aburro. ¿Me explicas la tarea?' },
      { who: 'You', en: '"Can you explain the homework to me?" Sure!', es: '"Can you explain the homework to me?" ¡Claro!' },
      { who: 'Leo', en: "You're better then me at grammar.", es: 'Eres mejor que yo en gramática.' },
      { who: 'You', en: '"Better THAN me." But thanks!', es: '"Better THAN me". ¡Pero gracias!' }
    ] }
  ],
  practice: [
    { type: 'fix', q: 'Corrige: "My father work in a bank."', answers: ['My father works in a bank.', 'My father works in a bank'], explain: '-s de tercera persona.' },
    { type: 'fix', q: 'Corrige: "Where she lives?"', answers: ['Where does she live?', 'Where does she live'], explain: 'does + live.' },
    { type: 'fix', q: 'Corrige: "I am agree with you."', answers: ['I agree with you.', 'I agree with you'], explain: 'agree es verbo.' },
    { type: 'fix', q: 'Corrige: "I have a car red."', answers: ['I have a red car.', 'I have a red car'], explain: 'Adjetivo antes.' },
    { type: 'fix', q: 'Corrige: "The class is in Monday."', answers: ['The class is on Monday.', 'The class is on Monday'], explain: 'on + día.' },
    { type: 'mc', q: 'Te aburres en clase:', options: ["I'm boring.", "I'm bored."], answer: 1, explain: '-ed = cómo te sientes.' },
    { type: 'mc', q: '"I ___ my homework every day."', options: ['make', 'do'], answer: 1, explain: 'do homework.' },
    { type: 'mc', q: '"She ___ me a story."', options: ['says', 'tells'], answer: 1, explain: 'tell + persona.' },
    { type: 'match', pairs: [['win', 'ganar un premio'], ['earn', 'ganar dinero'], ['hear', 'oír'], ['listen', 'escuchar']], explain: 'Pares confusos.' },
    { type: 'fix', q: 'Corrige: "This book is more interesting then the movie."', answers: ['This book is more interesting than the movie.', 'This book is more interesting than the movie'], explain: 'than.' }
  ],
  test: [
    { type: 'fix', q: 'Corrige: "He don\'t have a car."', answers: ["He doesn't have a car.", 'He does not have a car.', "He doesn't have a car", 'He does not have a car'], explain: "doesn't." },
    { type: 'fix', q: 'Corrige: "Does she speaks English?"', answers: ['Does she speak English?', 'Does she speak English'], explain: 'does + verbo base.' },
    { type: 'fix', q: 'Corrige: "I always am tired."', answers: ["I'm always tired.", 'I am always tired.', "I'm always tired", 'I am always tired'], explain: 'Frecuencia después de be.' },
    { type: 'fix', q: 'Corrige: "How much brothers do you have?"', answers: ['How many brothers do you have?', 'How many brothers do you have'], explain: 'many + contables.' },
    { type: 'fix', q: 'Corrige: "She is more taller than me."', answers: ['She is taller than me.', "She's taller than me.", 'She is taller than me', "She's taller than me"], explain: 'Sin more.' },
    { type: 'fix', q: 'Corrige: "I\'m knowing the answer."', answers: ['I know the answer.', 'I know the answer'], explain: 'Verbo de estado.' },
    { type: 'mc', q: 'La película no te gusta nada. Es…', options: ['bored', 'boring'], answer: 1, explain: '-ing = cómo es algo.' },
    { type: 'mc', q: '"I ___ TV every night."', options: ['look', 'see', 'watch'], answer: 2, explain: 'watch TV.' },
    { type: 'mc', q: '"Can you ___ me $10?"', options: ['borrow', 'lend'], answer: 1, explain: 'lend me.' },
    { type: 'fix', q: 'Corrige: "I am interesting in music."', answers: ["I'm interested in music.", 'I am interested in music.', "I'm interested in music", 'I am interested in music'], explain: 'interested in = interesado.' }
  ],
  summary: {
    rules: ['-s en 3.ª persona; does/doesn\'t + verbo base.', 'Pregunta = auxiliar + sujeto.', 'Adjetivo antes; adverbio después del objeto.', 'bored/boring, than/then, much/many, make/do, say/tell.'],
    avoid: ['"I am agree".', '"more bigger".', '"I\'m boring" cuando te aburres.'],
    remember: 'Pocos errores, muy repetidos: corrígelos y tu inglés da un salto.'
  },
  sources: [
    { name: "Oxford Learner's Dictionaries — bored", url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/bored' },
    { name: 'Cambridge Dictionary — Say or tell?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/say-or-tell' },
    { name: 'Cambridge Dictionary — Make or do?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/make-or-do' }
  ],
  verification: 'Reglas contrastadas con Cambridge Grammar. Selección de errores basada en los fallos típicos de hispanohablantes descritos en manuales de enseñanza. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
