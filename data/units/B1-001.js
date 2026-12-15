export default {
  id: 'B1-001',
  objective: 'Elegir con seguridad entre Present Perfect y Past Simple según si el tiempo está terminado o no, si importa el cuándo y si hay conexión con el presente.',
  learn: [
    'Past Simple: momento terminado y concreto (yesterday, in 2019, last week, when I was a child, ago).',
    'Present Perfect: periodo no terminado (today, this week, so far, ever, never, recently) o resultado presente.',
    'Una conversación suele empezar con Present Perfect (experiencia/noticia) y seguir con Past Simple (detalles).',
    'Error típico: ✗ I have seen him yesterday → ✓ I saw him yesterday.'
  ],
  realLife: 'Para hablar de tu experiencia laboral en entrevistas ("I\'ve worked in sales for five years… In 2021 I moved to…"), dar noticias ("I\'ve lost my keys!") y contar anécdotas con detalle.',
  prereq: ['A2-031 Have + Past Participle', 'A2-035 Present Perfect or Past Simple? (Intro)', 'A2-034 Just, Already, Yet'],
  sections: [
    { type: 'grammar', title: '1. ¿Terminado o no?', html: `
<table class="t"><tr><th>Past Simple</th><th>Present Perfect</th></tr>
<tr><td>Tiempo <b>terminado</b> y conocido.<br><i>I <b>called</b> her <b>yesterday</b>.</i><br><i>She <b>lived</b> in Chile <b>in 2018</b>.</i></td><td>Tiempo <b>sin terminar</b> o no especificado.<br><i>I'<b>ve called</b> her twice <b>today</b>.</i><br><i>She'<b>s lived</b> in three countries.</i></td></tr>
<tr><td>La persona/situación ya no existe o el periodo cerró.<br><i>My grandfather <b>wrote</b> two books.</i> (ya murió)</td><td>La persona puede seguir haciéndolo.<br><i>My aunt <b>has written</b> two books.</i> (puede escribir más)</td></tr>
<tr><td>Preguntas con <b>When…?</b><br><i>When <b>did</b> you <b>arrive</b>?</i></td><td>Preguntas con <b>ever / How many times / yet</b><br><i><b>Have</b> you ever <b>been</b> to Brazil?</i></td></tr></table>
<p><b>Marcadores:</b> Past Simple → <i>yesterday, last…, … ago, in 2015, when…, at 3 o'clock</i>. Present Perfect → <i>ever, never, just, already, yet, so far, recently, this week/month/year, today</i> (si aún no termina).</p>` },
    { type: 'grammar', title: '2. Noticia + detalles', html: `
<p>En la vida real los dos tiempos van juntos: <b>Present Perfect</b> para presentar la noticia o experiencia, <b>Past Simple</b> para los detalles (cuándo, dónde, cómo).</p>
<div class="card inner"><p><i>"I'<b>ve broken</b> my phone!" — "Oh no! How <b>did</b> you <b>do</b> that?" — "I <b>dropped</b> it in the bathroom this morning."</i></p>
<p><i>"<b>Have</b> you ever <b>been</b> to Mexico?" — "Yes, I <b>went</b> there in 2022. I <b>loved</b> it."</i></p></div>
<p><b>This morning / today:</b> si la mañana ya terminó, usa Past Simple: <i>I <b>drank</b> three coffees this morning</i> (dicho a las 4 p.m.). Si aún es de mañana: <i>I'<b>ve drunk</b> three coffees this morning.</i></p>
<p>⚠️ En inglés americano informal se oye <i>Did you eat yet?</i> o <i>I just saw him</i>. Es aceptado en conversación, pero en exámenes y textos cuidados usa Present Perfect: <i>Have you eaten yet? / I've just seen him.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'so far', es: 'hasta ahora', sounds: 'sou FÁR', ipa: 'ˌsoʊ ˈfɑr', ex: "I've read three chapters so far.", exEs: 'Hasta ahora he leído tres capítulos.', notes: 'Present Perfect.' },
      { en: 'recently', es: 'recientemente', sounds: 'RÍI-sent-li', ipa: 'ˈrisntli', ex: "Have you seen any good movies recently?", exEs: '¿Has visto buenas películas últimamente?', notes: '' },
      { en: 'lately', es: 'últimamente', sounds: 'LÉIT-li', ipa: 'ˈleɪtli', ex: "I've been very busy lately.", exEs: 'He estado muy ocupada últimamente.', notes: '' },
      { en: 'once / twice', es: 'una vez / dos veces', sounds: 'UÁNS / TUÁIS', ipa: 'ˈwʌns / ˈtwaɪs', ex: "I've been to Cusco twice.", exEs: 'He ido a Cusco dos veces.', notes: '' },
      { en: 'experience', es: 'experiencia', sounds: 'ek-SPÍ-riens', ipa: 'ɪkˈspɪriəns', ex: "I've had a lot of experience in sales.", exEs: 'He tenido mucha experiencia en ventas.', notes: '' },
      { en: 'drop', es: 'dejar caer', sounds: 'DRÁP', ipa: 'ˈdrɑp', ex: 'I dropped my phone.', exEs: 'Se me cayó el celular.', notes: 'dropped.' },
      { en: 'break (broke, broken)', es: 'romper', sounds: 'BRÉIK', ipa: 'ˈbreɪk', ex: "I've broken my glasses.", exEs: 'Se me rompieron los lentes.', notes: '' },
      { en: 'achieve', es: 'lograr', sounds: 'a-CHÍIV', ipa: 'əˈtʃiv', ex: "She's achieved a lot this year.", exEs: 'Ella ha logrado mucho este año.', notes: '' },
      { en: 'move (to)', es: 'mudarse (a)', sounds: 'MÚUV', ipa: 'ˈmuv', ex: 'We moved to Lima in 2020.', exEs: 'Nos mudamos a Lima en 2020.', notes: '' },
      { en: 'up to now', es: 'hasta ahora', sounds: 'ap tu NÁU', ipa: 'ˌʌp tə ˈnaʊ', ex: "Up to now, everything has gone well.", exEs: 'Hasta ahora, todo ha salido bien.', notes: '' },
      { en: 'in my life', es: 'en mi vida', sounds: 'in mai LÁIF', ipa: 'ɪn maɪ ˈlaɪf', ex: "I've never seen snow in my life.", exEs: 'Nunca he visto nieve en mi vida.', notes: '' },
      { en: 'the other day', es: 'el otro día', sounds: 'di Á-der DÉI', ipa: 'ði ˈʌðər ˈdeɪ', ex: 'I saw Ana the other day.', exEs: 'Vi a Ana el otro día.', notes: 'Past Simple.' }
    ] },
    { type: 'pron', title: "4. 've y 's casi invisibles", html: `<p>En la conversación, <i>I've, you've, she's</i> se reducen mucho: /aɪv/, /ʃiz/. A veces solo oirás la <b>v</b> o la <b>z</b>. El participio (seen, been, done) te ayuda a reconocer el tiempo.</p>`,
      items: [{ en: "I've seen it.", ipa: 'aɪv ˈsin ɪt' }, { en: "She's been there twice.", ipa: 'ʃiz ˈbɪn ðɛr ˈtwaɪs' }, { en: 'I saw it yesterday.', ipa: 'aɪ ˈsɔ ɪt ˈjɛstərˌdeɪ' }, { en: 'Have you ever been to Mexico?', ipa: 'həv ju ˈɛvər ˈbɪn tə ˈmɛksɪˌkoʊ' }] },
    { type: 'secrets', items: [
      { t: 'La pregunta clave: ¿cuándo?', d: 'Si dices o preguntas CUÁNDO pasó algo (fecha, hora, ago, last), usa Past Simple. Si el cuándo no importa o el periodo sigue abierto, Present Perfect.' },
      { t: 'El español de Perú vs. de España', d: 'En Perú decimos "Hoy fui al banco"; en España, "Hoy he ido al banco". El inglés se parece más al uso de España para periodos abiertos: "I\'ve been to the bank today."' },
      { t: 'Entrevistas', d: '"I\'ve worked as a teacher for six years" (sigo siendo profesora). "I worked as a waitress when I was a student" (ya terminó). Este contraste es clave en un CV oral.' },
      { t: 'Noticias en inglés', d: 'Los titulares y primeras líneas usan Present Perfect ("The president has announced…") y luego pasan al Past Simple con los detalles ("He said…").' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: entrevista de trabajo', lines: [
      { who: 'Interviewer', en: 'Have you ever worked in customer service?', es: '¿Ha trabajado alguna vez en atención al cliente?' },
      { who: 'You', en: "Yes, I have. I worked at a call center for two years.", es: 'Sí. Trabajé en un call center durante dos años.' },
      { who: 'Interviewer', en: 'When did you leave?', es: '¿Cuándo lo dejó?' },
      { who: 'You', en: "I left in 2023. Since then, I've worked as a receptionist at a hotel.", es: 'Lo dejé en 2023. Desde entonces, he trabajado como recepcionista en un hotel.' },
      { who: 'Interviewer', en: "And what have you learned in that job?", es: '¿Y qué ha aprendido en ese trabajo?' },
      { who: 'You', en: "I've learned to solve problems quickly. Last month I organized a conference for 200 guests.", es: 'He aprendido a resolver problemas rápido. El mes pasado organicé una conferencia para 200 invitados.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ him yesterday.', options: ['have seen', 'saw'], answer: 1, explain: 'yesterday → Past Simple.' },
    { type: 'mc', q: '___ you ever ___ sushi?', options: ['Did / eat', 'Have / eaten'], answer: 1, explain: 'ever → Present Perfect.' },
    { type: 'mc', q: 'My grandmother (ya fallecida) ___ five children.', options: ['has had', 'had'], answer: 1, explain: 'Persona que ya no vive → Past Simple.' },
    { type: 'fill', q: 'When ___ you arrive? (did / have)', answers: ['did'], explain: 'When → Past Simple.' },
    { type: 'fill', q: "I've read three chapters so ___ .", answers: ['far'], explain: 'so far.' },
    { type: 'fill', q: 'We ___ to Lima in 2020. (move)', answers: ['moved'], explain: 'in 2020 → Past Simple.' },
    { type: 'match', pairs: [['so far', 'hasta ahora'], ['lately', 'últimamente'], ['the other day', 'el otro día'], ['achieve', 'lograr']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I have visited Cusco last year."', answers: ['I visited Cusco last year.', 'I visited Cusco last year'], explain: 'last year → Past Simple.' },
    { type: 'translate', dir: 'es-en', q: 'He ido a Cusco dos veces.', answers: ["I've been to Cusco twice", 'I have been to Cusco twice', "I've been to Cusco two times", "I've gone to Cusco twice"], explain: 'Experiencia.' },
    { type: 'write', q: 'Escribe un mini-CV oral (4 oraciones): tu experiencia con Present Perfect y dos datos concretos con Past Simple.', model: "I've worked in marketing for five years. I've managed several social media campaigns. In 2021 I studied digital design at a local institute. Last year I won a prize for a campaign.", checklist: ['Present Perfect para experiencia sin fecha', 'Past Simple con fechas concretas', 'Participios correctos'] }
  ],
  test: [
    { type: 'mc', q: '"I\'ve lost my keys!" — "Where ___ them last?"', options: ['have you seen', 'did you see'], answer: 1, explain: 'Detalle concreto → Past Simple.' },
    { type: 'mc', q: 'She ___ in three different countries. (y sigue viajando)', options: ['lived', "'s lived"], answer: 1, explain: 'Experiencia abierta.' },
    { type: 'mc', q: 'Son las 4 p.m.: "I ___ three coffees this morning."', options: ['have drunk', 'drank'], answer: 1, explain: 'La mañana ya terminó.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I have finished it two days ago.', 'I finished it two days ago.'], answer: 1, explain: 'ago → Past Simple.' },
    { type: 'listen', say: "She's been to Japan twice.", options: ["She's been to Japan twice.", 'She went to Japan twice.', "She's going to Japan twice."], answer: 0, explain: "'s been." },
    { type: 'fill', q: "Have you seen any good movies ___ ? (recientemente)", answers: ['recently', 'lately'], explain: 'recently.' },
    { type: 'fill', q: "I've never ___ snow in my life. (see)", answers: ['seen'], explain: 'Participio.' },
    { type: 'fix', q: 'Corrige: "When have you started your job?"', answers: ['When did you start your job?', 'When did you start your job'], explain: 'When → Past Simple.' },
    { type: 'translate', dir: 'es-en', q: 'Vi a Ana el otro día.', answers: ['I saw Ana the other day', 'I saw Ana the other day.'], explain: 'Past Simple.' },
    { type: 'translate', dir: 'en-es', q: "I've worked here for five years.", answers: ['He trabajado aquí durante cinco años', 'Trabajo aquí desde hace cinco años', 'Llevo cinco años trabajando aquí', 'He trabajado aquí por cinco años'], explain: 'Sigue trabajando.' }
  ],
  summary: {
    rules: ['Past Simple: tiempo terminado y concreto (ago, last, in 2019, When…?).', 'Present Perfect: experiencia, periodo abierto, resultado presente (ever, never, so far, today).', 'Noticia en Present Perfect → detalles en Past Simple.', 'Persona fallecida o etapa cerrada → Past Simple.'],
    avoid: ['"I have seen him yesterday".', '"When have you…?".', '"…two days ago" con Present Perfect.'],
    remember: '¿Dices cuándo? → Past Simple.'
  },
  sources: [
    { name: 'British Council LearnEnglish — Present perfect', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/present-perfect' },
    { name: 'Wikipedia — Uses of English verb forms', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' }
  ],
  verification: 'Contraste Present Perfect/Past Simple revisado con la descripción de usos verbales del inglés (periodo terminado vs. no terminado; uso americano informal con just/yet). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
