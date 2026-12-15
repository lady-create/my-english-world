export default {
  id: 'A1-007',
  objective: 'Describir tu rutina diaria con el Present Simple usando los verbos y expresiones más frecuentes: get up, take a shower, have breakfast, go to bed…',
  learn: [
    'Unos 12 verbos y expresiones de rutina (muchos son de dos o tres palabras).',
    'La diferencia entre get up y wake up.',
    'El uso de have para comidas: have breakfast, have lunch, have dinner.',
    'Expresiones fijas sin artículo: go to work, go to bed, go home.'
  ],
  realLife: 'Describir tu día es una tarea típica de los exámenes A1 y de cualquier conversación inicial: "¿Cómo es un día normal para ti?"',
  prereq: ['A1-001 Present Simple: Affirmative', 'A0 La hora'],
  sections: [
    { type: 'text', title: '1. Verbos de rutina: muchos son "verbo + palabra"', html: `
<p>En inglés, muchas acciones diarias se expresan con un verbo corto + una partícula o un sustantivo. Apréndelos como bloques completos:</p>
<table class="t"><tr><th>Inglés</th><th>Español</th></tr>
<tr><td>wake up</td><td>despertarse</td></tr>
<tr><td>get up</td><td>levantarse (salir de la cama)</td></tr>
<tr><td>take a shower</td><td>ducharse, bañarse (EE. UU.; en el Reino Unido también <i>have a shower</i>)</td></tr>
<tr><td>get dressed</td><td>vestirse</td></tr>
<tr><td>have breakfast / lunch / dinner</td><td>desayunar / almorzar / cenar</td></tr>
<tr><td>go to work / school</td><td>ir al trabajo / al colegio</td></tr>
<tr><td>get home</td><td>llegar a casa</td></tr>
<tr><td>go to bed</td><td>acostarse, irse a dormir</td></tr></table>
<p><b>wake up vs. get up:</b> <i>wake up</i> es abrir los ojos; <i>get up</i> es salir de la cama. <i>I wake up at 6, but I get up at 6:15.</i> (Me despierto a las 6, pero me levanto a las 6:15.)</p>` },
    { type: 'grammar', title: '2. Detalles que marcan la diferencia', html: `
<ul><li><b>Sin artículo:</b> <i>go to work</i>, <i>go to bed</i>, <i>go to school</i>, <i>go home</i>. No digas "go to the bed" ni "go to home". <i>Home</i> nunca lleva <i>to</i> después de <i>go</i> o <i>get</i>: <i>I get home at 7.</i></li>
<li><b>Comidas con have:</b> <i>have breakfast</i> (sin artículo). "Take breakfast" no es natural.</li>
<li><b>Verbos reflexivos del español:</b> en inglés normalmente no llevan pronombre. "Me levanto" = <i>I get up</i>; "me ducho" = <i>I take a shower</i>; "me visto" = <i>I get dressed</i>. "I get up me" es un error.</li>
<li><b>Tercera persona:</b> la -s va en el primer verbo del bloque: <i>She <b>gets</b> up, she <b>takes</b> a shower, she <b>has</b> breakfast, she <b>goes</b> to bed.</i></li>
<li><b>Secuencia:</b> para ordenar tus acciones usa <i>first</i> (primero), <i>then</i> (luego), <i>after that</i> (después de eso). Lo practicarás más en A1-008.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'wake up', es: 'despertarse', sounds: 'uéik ÁP', ipa: 'weɪk ˈʌp', ex: 'I wake up at six.', exEs: 'Me despierto a las seis.', notes: 'Se pronuncia unido: "wei-kap".' },
      { en: 'get up', es: 'levantarse', sounds: 'ge-TÁP', ipa: 'ɡɛt ˈʌp', ex: 'She gets up at six thirty.', exEs: 'Ella se levanta a las seis y media.', notes: 'En inglés americano la t entre vocales suena como una r suave: "ge-rap".' },
      { en: 'take a shower', es: 'ducharse', sounds: 'téik a SHÁUer', ipa: 'teɪk ə ˈʃaʊər', ex: 'I take a shower in the morning.', exEs: 'Me ducho en la mañana.', notes: 'shower rima con flower.' },
      { en: 'get dressed', es: 'vestirse', sounds: 'get DRÉST', ipa: 'ɡɛt ˈdrɛst', ex: 'He gets dressed quickly.', exEs: 'Él se viste rápido.', notes: 'dressed termina en /st/.' },
      { en: 'have breakfast', es: 'desayunar', sounds: 'jav BRÉKfast', ipa: 'hæv ˈbrɛkfəst', ex: 'We have breakfast at seven.', exEs: 'Desayunamos a las siete.', notes: 'breakfast: la "ea" suena /ɛ/, como en bread.' },
      { en: 'have lunch', es: 'almorzar', sounds: 'jav LÁNCH', ipa: 'hæv ˈlʌntʃ', ex: 'I have lunch at one.', exEs: 'Almuerzo a la una.', notes: 'En Perú el almuerzo es la comida fuerte; en EE. UU. lunch suele ser ligero.' },
      { en: 'have dinner', es: 'cenar', sounds: 'jav DÍner', ipa: 'hæv ˈdɪnər', ex: 'They have dinner at eight.', exEs: 'Cenan a las ocho.', notes: 'En EE. UU. dinner es la comida principal del día, por la noche.' },
      { en: 'go to work', es: 'ir al trabajo', sounds: 'góu tu UÉRK', ipa: 'ɡoʊ tə ˈwɜrk', ex: 'I go to work by bus.', exEs: 'Voy al trabajo en bus.', notes: 'Sin artículo. by + transporte: by bus, by car.' },
      { en: 'get home', es: 'llegar a casa', sounds: 'get JÓUM', ipa: 'ɡɛt ˈhoʊm', ex: 'She gets home at seven.', exEs: 'Ella llega a casa a las siete.', notes: 'Sin to: "get to home" es incorrecto.' },
      { en: 'go to bed', es: 'acostarse', sounds: 'góu tu BÉD', ipa: 'ɡoʊ tə ˈbɛd', ex: 'I go to bed at eleven.', exEs: 'Me acuesto a las once.', notes: 'Sin artículo: go to bed.' },
      { en: 'brush my teeth', es: 'lavarme los dientes', sounds: 'brash mai TÍZ', ipa: 'brʌʃ maɪ ˈtiθ', ex: 'I brush my teeth after breakfast.', exEs: 'Me lavo los dientes después del desayuno.', notes: 'Se usa posesivo: my teeth, her teeth (no "the teeth"). teeth termina en /θ/.' },
      { en: 'take a nap', es: 'tomar una siesta', sounds: 'téik a NAP', ipa: 'teɪk ə ˈnæp', ex: 'My grandfather takes a nap after lunch.', exEs: 'Mi abuelo toma una siesta después del almuerzo.', notes: '/æ/ abierta, entre a y e.' }
    ] },
    { type: 'pron', title: '4. Pronunciación: palabras que se unen', html: `<p>Cuando una palabra termina en consonante y la siguiente empieza con vocal, se unen: <i>get up</i> → "ge-rap", <i>wake up</i> → "wei-kap". Repite estas frases sin pausas.</p>`,
      items: [{ en: 'I wake up at six.', ipa: 'aɪ ˈweɪk ˈʌp ət ˈsɪks' }, { en: 'She gets up early.', ipa: 'ʃi ˈɡɛts ˈʌp ˈɜrli' }, { en: 'We have breakfast at seven.', ipa: 'wi ˈhæv ˈbrɛkfəst ət ˈsɛvən' }, { en: 'I go to bed at eleven.', ipa: 'aɪ ˈɡoʊ tə ˈbɛd ət ɪˈlɛvən' }] },
    { type: 'secrets', items: [
      { t: 'Adiós a los reflexivos', d: 'Cuando quieras decir "me levanto, me ducho, me visto", olvida el "me". En inglés: I get up, I take a shower, I get dressed. Solo se usa myself para dar énfasis o en casos especiales.' },
      { t: 'Home es especial', d: 'home funciona como un adverbio de dirección: go home, get home, come home. Pero sí lleva preposición para "en casa": at home.' },
      { t: 'Breakfast = romper el ayuno', d: 'break + fast: el "ayuno" (fast) de la noche se "rompe" (break) con la primera comida. Por eso la pronunciación es BREK-fəst.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un día normal', lines: [
      { who: 'Tom', en: "What's a normal day like for you?", es: '¿Cómo es un día normal para ti?' },
      { who: 'You', en: 'I wake up at six, but I get up at six fifteen.', es: 'Me despierto a las seis, pero me levanto a las seis y cuarto.' },
      { who: 'You', en: 'I take a shower, get dressed and have breakfast.', es: 'Me ducho, me visto y desayuno.' },
      { who: 'Tom', en: 'What time do you go to work?', es: '¿A qué hora vas al trabajo?' },
      { who: 'You', en: 'At seven thirty. I get home at six and I go to bed at eleven.', es: 'A las siete y media. Llego a casa a las seis y me acuesto a las once.' },
      { who: 'Tom', en: "That's a long day!", es: '¡Qué día tan largo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Me levanto a las 7" =', options: ['I get up at 7.', 'I get up me at 7.', 'I wake at 7 up.'], answer: 0, explain: 'Sin pronombre reflexivo: I get up.' },
    { type: 'mc', q: 'I ___ breakfast at seven.', options: ['take', 'have', 'do'], answer: 1, explain: 'Comidas con have: have breakfast.' },
    { type: 'mc', q: 'She gets ___ at six.', options: ['home', 'to home', 'at home'], answer: 0, explain: 'get home, sin to.' },
    { type: 'fill', q: 'I go to ___ at eleven. (cama)', answers: ['bed'], explain: 'go to bed, sin artículo.' },
    { type: 'fill', q: 'He ___ (take) a shower in the morning.', answers: ['takes'], explain: 'he takes.' },
    { type: 'match', pairs: [['wake up', 'despertarse'], ['get up', 'levantarse'], ['get dressed', 'vestirse'], ['take a nap', 'tomar una siesta']], explain: 'Bloques de rutina.' },
    { type: 'order', words: ['teeth', 'brush', 'I', 'my'], answer: 'I brush my teeth', explain: 'Con posesivo: my teeth.' },
    { type: 'fix', q: 'Corrige: "I go to the bed at 10."', answers: ['I go to bed at 10', 'I go to bed at ten'], explain: 'go to bed sin artículo.' },
    { type: 'listen', say: 'breakfast', options: ['breakfast', 'break', 'breakfasts'], answer: 0, explain: 'breakfast /ˈbrɛkfəst/.' },
    { type: 'speak', say: 'I wake up at six. I take a shower and I have breakfast. I go to bed at eleven.', es: 'Me despierto a las seis. Me ducho y desayuno. Me acuesto a las once.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es la diferencia entre "wake up" y "get up"?', options: ['Son iguales.', 'wake up = despertarse; get up = levantarse.', 'wake up = levantarse; get up = despertarse.'], answer: 1, explain: 'Abrir los ojos vs. salir de la cama.' },
    { type: 'mc', q: 'They ___ dinner at eight.', options: ['have', 'take', 'eat a'], answer: 0, explain: 'have dinner.' },
    { type: 'mc', q: 'My mom ___ to work by car.', options: ['go', 'goes', 'gos'], answer: 1, explain: 'my mom = she → goes.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I go to home at 6.', 'I go home at 6.', 'I go at home at 6.'], answer: 1, explain: 'go home.' },
    { type: 'fill', q: 'She ___ (get) dressed quickly.', answers: ['gets'], explain: 'La -s va en el primer verbo: gets dressed.' },
    { type: 'fill', q: 'I take a ___ in the morning. (ducha)', answers: ['shower'], explain: 'take a shower.' },
    { type: 'fix', q: 'Corrige: "I brush the teeth after lunch."', answers: ['I brush my teeth after lunch', 'I brush my teeth after lunch.'], explain: 'Con posesivo: my teeth.' },
    { type: 'order', words: ['gets', 'He', 'at', 'up', 'seven'], answer: 'He gets up at seven', explain: 'Sujeto + verbo + hora.' },
    { type: 'translate', dir: 'es-en', q: 'Almuerzo a la una.', answers: ['I have lunch at one', 'I have lunch at 1', "I have lunch at one o'clock"], explain: 'have lunch at one.' },
    { type: 'translate', dir: 'es-en', q: 'Ella llega a casa a las siete.', answers: ['She gets home at seven', 'She gets home at 7', 'She arrives home at seven', 'She arrives home at 7'], explain: 'get home (o arrive home), sin to.' }
  ],
  summary: {
    rules: ['Rutina = Present Simple.', 'Sin reflexivos: I get up, I get dressed.', 'have + comida: have breakfast/lunch/dinner.', 'go to work, go to bed, go home, get home (sin artículo; home sin to).'],
    avoid: ['"I get up me".', '"go to the bed", "go to home".', '"take breakfast".', '"brush the teeth".'],
    remember: 'Aprende las rutinas como bloques: wake up, get up, take a shower, get dressed, have breakfast.'
  },
  sources: [
    { name: 'Cambridge Dictionary — get up, wake up, have breakfast', url: 'https://dictionary.cambridge.org/dictionary/english/get-up' },
    { name: 'Oxford Learner\'s Dictionaries — home (adverb)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/home_2' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Colocaciones y uso de home contrastados con Cambridge y Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
