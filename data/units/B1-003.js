export default {
  id: 'B1-003',
  objective: 'Preguntar y responder sobre duración con How long…? eligiendo el tiempo correcto: How long have you lived here? / How long did you live there? / How long does it take? / How long ago…?',
  learn: [
    'Situación que continúa: How long have you + participio…? — For / Since…',
    'Situación terminada: How long did you + verbo…? — For two years.',
    'Duración de un trayecto o tarea: How long does it take (to…)? — It takes about 20 minutes.',
    'Hace cuánto: How long ago did you…? — Three years ago.'
  ],
  realLife: 'Para conversaciones de presentación ("How long have you been in Lima?"), viajes y trámites ("How long does it take to get there?") y entrevistas ("How long did you work there?").',
  prereq: ['B1-002 For and Since', 'B1-001 Present Perfect vs. Past Simple'],
  sections: [
    { type: 'grammar', title: '1. Cuatro preguntas con How long', html: `
<table class="t"><tr><th>Pregunta</th><th>Situación</th><th>Respuesta</th></tr>
<tr><td>How long <b>have</b> you <b>lived</b> here?</td><td>Sigue viviendo aquí.</td><td>(I've lived here) <b>for</b> six years / <b>since</b> 2020.</td></tr>
<tr><td>How long <b>did</b> you <b>live</b> in Chile?</td><td>Ya no vive allí.</td><td>(I lived there) <b>for</b> two years.</td></tr>
<tr><td>How long <b>does it take</b> to get to the airport?</td><td>Duración típica.</td><td><b>It takes</b> about 40 minutes.</td></tr>
<tr><td>How long <b>ago</b> did you move?</td><td>Hace cuánto (momento).</td><td>Three years <b>ago</b>.</td></tr></table>
<p><b>Futuro:</b> <i>How long <b>are</b> you <b>staying</b>? — For a week.</i> / <i>How long <b>will</b> it <b>take</b>? — About an hour.</i></p>` },
    { type: 'grammar', title: '2. It takes + tiempo', html: `
<p>Para decir cuánto tiempo <b>se necesita</b> para algo, el inglés usa <b>take</b> con sujeto <b>it</b>:</p>
<ul><li><i><b>It takes</b> 20 minutes <b>to</b> walk to work.</i> (Toma 20 minutos…)</li>
<li><i><b>It took me</b> three hours <b>to</b> finish the report.</i> (Me tomó tres horas…)</li>
<li><i>How long <b>did it take you to</b> learn to drive?</i></li></ul>
<div class="card inner"><p>❌ <i>I take 20 minutes to walk to work.</i> (posible en conversación, pero la forma estándar es con <b>it</b>)</p>
<p>❌ <i>How much time you live here?</i> → ✓ <i>How long have you lived here?</i></p></div>
<p><b>How long</b> también pregunta por longitud física: <i>How long is the river?</i> (¿Cuánto mide?)</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'How long…?', es: '¿Cuánto tiempo…?', sounds: 'jau LÓNG', ipa: 'ˈhaʊ ˈlɔŋ', ex: 'How long have you been here?', exEs: '¿Cuánto tiempo llevas aquí?', notes: '' },
      { en: 'It takes…', es: 'Toma, demora…', sounds: 'it TÉIKS', ipa: 'ɪt ˈteɪks', ex: 'It takes an hour by bus.', exEs: 'Demora una hora en bus.', notes: 'Pasado: took.' },
      { en: 'about', es: 'aproximadamente', sounds: 'a-BÁUT', ipa: 'əˈbaʊt', ex: 'About twenty minutes.', exEs: 'Unos veinte minutos.', notes: '= around.' },
      { en: 'commute', es: 'trayecto diario al trabajo', sounds: 'ko-MIÚT', ipa: 'kəˈmjut', ex: 'My commute takes an hour.', exEs: 'Mi trayecto al trabajo dura una hora.', notes: 'También verbo.' },
      { en: 'get to', es: 'llegar a', sounds: 'GUÉT tu', ipa: 'ˈɡɛt tə', ex: 'How long does it take to get to the airport?', exEs: '¿Cuánto se demora en llegar al aeropuerto?', notes: '' },
      { en: 'nearly / almost', es: 'casi', sounds: 'NÍR-li / ÓL-moust', ipa: 'ˈnɪrli / ˈɔlˌmoʊst', ex: "I've lived here for nearly ten years.", exEs: 'Vivo aquí desde hace casi diez años.', notes: '' },
      { en: 'over (a year)', es: 'más de (un año)', sounds: 'ÓU-ver', ipa: 'ˈoʊvər', ex: "We've been friends for over 20 years.", exEs: 'Somos amigas desde hace más de 20 años.', notes: '' },
      { en: 'a couple of', es: 'un par de', sounds: 'a KÁ-pol ov', ipa: 'ə ˈkʌpl əv', ex: 'For a couple of weeks.', exEs: 'Durante un par de semanas.', notes: '' },
      { en: 'stay', es: 'quedarse', sounds: 'STÉI', ipa: 'ˈsteɪ', ex: 'How long are you staying?', exEs: '¿Cuánto tiempo te quedas?', notes: '' },
      { en: 'learn to drive', es: 'aprender a manejar', sounds: 'lern tu DRÁIV', ipa: 'ˈlɜrn tə ˈdraɪv', ex: 'It took me a year to learn to drive.', exEs: 'Me tomó un año aprender a manejar.', notes: '' },
      { en: 'length', es: 'longitud, duración', sounds: 'LÉNGZ', ipa: 'ˈlɛŋθ', ex: "What's the length of the course?", exEs: '¿Cuál es la duración del curso?', notes: 'long → length.' },
      { en: 'ages', es: 'muchísimo tiempo', sounds: 'ÉI-yis', ipa: 'ˈeɪdʒəz', ex: 'It took ages!', exEs: '¡Tomó una eternidad!', notes: 'Informal.' }
    ] },
    { type: 'pron', title: '4. Entonación de How long', html: `<p>Las preguntas con <b>How long</b> bajan al final ↘ (no suben como las de sí/no). El acento cae en <b>long</b> y en el verbo principal.</p>`,
      items: [{ en: 'How long have you lived here?', ipa: 'ˈhaʊ ˈlɔŋ həv ju ˈlɪvd hɪr' }, { en: 'How long does it take?', ipa: 'ˈhaʊ ˈlɔŋ dəz ɪt ˈteɪk' }, { en: 'It took me ages.', ipa: 'ɪt ˈtʊk mi ˈeɪdʒəz' }, { en: 'length', ipa: 'ˈlɛŋθ' }] },
    { type: 'secrets', items: [
      { t: '¿Cuánto tiempo llevas…?', d: '"¿Cuánto tiempo llevas estudiando inglés?" = How long have you been studying English? (lo verás en la próxima unidad con Present Perfect Continuous).' },
      { t: 'Small talk de viaje', d: '"How long are you staying?" y "How long have you been here?" son las dos preguntas que más te harán como turista. Prepara tus respuestas.' },
      { t: 'It took me…', d: 'Para contar esfuerzos: "It took me two years to save for this trip." Suena muy natural.' },
      { t: 'How much time', d: '"How much time do we have?" (cuánto tiempo disponible) es correcto. Pero para duración de algo, usa How long.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: conociendo a una colega', lines: [
      { who: 'Nina', en: 'So, how long have you worked here?', es: 'Entonces, ¿cuánto tiempo llevas trabajando aquí?' },
      { who: 'You', en: "For about three years. Before that, I worked in a bank.", es: 'Unos tres años. Antes trabajaba en un banco.' },
      { who: 'Nina', en: 'How long did you work there?', es: '¿Cuánto tiempo trabajaste allí?' },
      { who: 'You', en: "For nearly five years. And you? How long ago did you move to Lima?", es: 'Casi cinco años. ¿Y tú? ¿Hace cuánto te mudaste a Lima?' },
      { who: 'Nina', en: 'Six months ago. My commute is terrible, though. It takes over an hour!', es: 'Hace seis meses. Aunque mi trayecto es terrible. ¡Demora más de una hora!' },
      { who: 'You', en: "Oh no! It only takes me twenty minutes. I live nearby.", es: '¡Ay no! A mí solo me toma veinte minutos. Vivo cerca.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Sigue viviendo allí: "How long ___ in Lima?"', options: ['did you live', 'have you lived'], answer: 1, explain: 'Continúa → Present Perfect.' },
    { type: 'mc', q: 'Ya no vive allí: "How long ___ in Chile?"', options: ['did you live', 'have you lived'], answer: 0, explain: 'Terminado → Past Simple.' },
    { type: 'mc', q: '"¿Cuánto se demora en llegar?":', options: ['How long does it take to get there?', 'How much time it takes?', 'How long it takes to get there?'], answer: 0, explain: 'How long does it take…?' },
    { type: 'fill', q: 'It ___ me three hours to finish. (took / takes, pasado)', answers: ['took'], explain: 'took.' },
    { type: 'fill', q: 'How long ___ did you move? — Two years ago.', answers: ['ago'], explain: 'How long ago.' },
    { type: 'fill', q: 'How long are you ___ ? — For a week. (quedarte)', answers: ['staying'], explain: 'Presente continuo con futuro.' },
    { type: 'match', pairs: [['commute', 'trayecto al trabajo'], ['nearly', 'casi'], ['a couple of', 'un par de'], ['length', 'duración']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "How much time you live here?"', answers: ['How long have you lived here?', 'How long have you been living here?', 'How long have you lived here'], explain: 'How long + Present Perfect.' },
    { type: 'translate', dir: 'es-en', q: 'Me tomó un año aprender a manejar.', answers: ['It took me a year to learn to drive', 'It took me one year to learn to drive', 'It took me a year to learn how to drive'], explain: 'It took me…' },
    { type: 'speak', say: "I've lived in Lima for six years. It takes me about thirty minutes to get to work.", es: 'Habla de ti: cuánto tiempo vives donde vives y cuánto demora tu trayecto.' }
  ],
  test: [
    { type: 'mc', q: 'How long ___ to learn to drive?', options: ['did it take you', 'did you take it', 'it took you'], answer: 0, explain: 'Estructura con it.' },
    { type: 'mc', q: '"How long ago did you graduate?" — Respuesta:', options: ['For five years.', 'Five years ago.', 'Since five years.'], answer: 1, explain: 'ago.' },
    { type: 'mc', q: '"How long have you known her?" — Respuesta:', options: ['Since we were kids.', 'When we were kids.', 'Two years ago.'], answer: 0, explain: 'Continúa → since.' },
    { type: 'mc', q: '"How long is the river?" pregunta por…', options: ['la longitud', 'la edad', 'el tiempo de viaje'], answer: 0, explain: 'Longitud física.' },
    { type: 'listen', say: 'How long does it take to get to the airport?', options: ['How long does it take to get to the airport?', 'How long did it take to get to the airport?', 'How far is it to the airport?'], answer: 0, explain: 'does it take.' },
    { type: 'fill', q: 'My commute ___ about an hour. (takes)', answers: ['takes'], explain: 'takes.' },
    { type: 'fill', q: "We've been friends for ___ 20 years. (más de)", answers: ['over', 'more than'], explain: 'over.' },
    { type: 'fix', q: 'Corrige: "How long you have been here?"', answers: ['How long have you been here?', 'How long have you been here'], explain: 'Orden: have + sujeto.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuánto tiempo te quedas?', answers: ['How long are you staying?', 'How long will you stay?', 'How long are you staying', 'How long are you going to stay?'], explain: 'Futuro.' },
    { type: 'order', words: ['did', 'there', 'How', 'you', 'long', 'work'], answer: 'How long did you work there', explain: 'Terminado → did.' }
  ],
  summary: {
    rules: ['Continúa: How long have you…? — for / since.', 'Terminado: How long did you…? — for…', 'Duración: How long does it take (to…)? — It takes…', 'Momento: How long ago…? — … ago.'],
    avoid: ['"How much time you live here?".', '"Since five years".', 'Olvidar el it: "takes me 20 minutes".'],
    remember: 'Elige el tiempo según si la situación sigue o terminó.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — take (It takes…)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/take_1' },
    { name: 'Oxford Learner\'s Dictionaries — long', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/long_1' }
  ],
  verification: 'Estructuras How long…? e It takes (someone) + tiempo + to revisadas con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
