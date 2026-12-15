export default {
  id: 'A2-002',
  objective: 'Formar el Past Simple afirmativo de los verbos regulares añadiendo -ed y usarlo para acciones terminadas en el pasado.',
  learn: ['Verbo + -ed = pasado de verbos regulares.', 'La misma forma para todas las personas.', 'Cuándo se usa: acciones terminadas en un momento pasado.', '20 verbos regulares frecuentes.'],
  realLife: 'Contar qué hiciste ayer, el fin de semana o en tus vacaciones: "I cooked dinner and watched a movie."',
  prereq: ['A2-001 Was and Were'],
  sections: [
    { type: 'grammar', title: '1. La regla', html: `
<p>Para los verbos <b>regulares</b>: <b>verbo + -ed</b>.</p>
<table><tr><th>Presente</th><th>Pasado</th></tr>
<tr><td>I work</td><td>I work<b>ed</b></td></tr>
<tr><td>she plays</td><td>she play<b>ed</b></td></tr>
<tr><td>they watch</td><td>they watch<b>ed</b></td></tr></table>
<p><b>Buena noticia:</b> la forma es la misma para todas las personas (I, you, he, she, it, we, they). En pasado no hay -s de tercera persona: <i>She worked</i>, no "she workeds".</p>` },
    { type: 'grammar', title: '2. ¿Cuándo se usa?', html: `
<p>Para acciones <b>terminadas</b> en un momento del pasado, a menudo con una expresión de tiempo:</p>
<ul><li>I <b>visited</b> my grandmother <b>yesterday</b>.</li>
<li>We <b>watched</b> a movie <b>last night</b>.</li>
<li>She <b>lived</b> in Chile <b>in 2020</b>.</li></ul>
<p>En español suele corresponder al pretérito (visité, vimos) y a veces al imperfecto (vivía). Más adelante verás <i>used to</i> y el Past Continuous para matizar.</p>` },
    { type: 'vocab', title: '3. Verbos regulares frecuentes', items: [
      { en: 'work → worked', es: 'trabajar → trabajé', sounds: 'uerkt', ipa: 'wərkt', ex: 'I worked from home yesterday.', exEs: 'Ayer trabajé desde casa.', notes: '-ed suena /t/.' },
      { en: 'play → played', es: 'jugar, tocar → jugué', sounds: 'pleid', ipa: 'pleɪd', ex: 'We played soccer.', exEs: 'Jugamos fútbol.', notes: '-ed suena /d/.' },
      { en: 'watch → watched', es: 'ver, mirar → vi', sounds: 'uacht', ipa: 'wɑtʃt', ex: 'They watched TV.', exEs: 'Vieron televisión.', notes: '' },
      { en: 'visit → visited', es: 'visitar → visité', sounds: 'VÍ-si-ted', ipa: 'ˈvɪzətəd', ex: 'I visited Cusco.', exEs: 'Visité Cusco.', notes: '-ed añade una sílaba.' },
      { en: 'cook → cooked', es: 'cocinar → cociné', sounds: 'kukt', ipa: 'kʊkt', ex: 'She cooked pasta.', exEs: 'Ella cocinó pasta.', notes: '' },
      { en: 'call → called', es: 'llamar → llamé', sounds: 'kold', ipa: 'kɔld', ex: 'I called my mom.', exEs: 'Llamé a mi mamá.', notes: '' },
      { en: 'listen → listened', es: 'escuchar → escuché', sounds: 'LÍ-send', ipa: 'ˈlɪsənd', ex: 'We listened to music.', exEs: 'Escuchamos música.', notes: 'La t no suena.' },
      { en: 'walk → walked', es: 'caminar → caminé', sounds: 'uokt', ipa: 'wɔkt', ex: 'I walked to work.', exEs: 'Caminé al trabajo.', notes: 'La l no suena.' },
      { en: 'start → started', es: 'empezar → empecé', sounds: 'STÁR-ted', ipa: 'ˈstɑrtəd', ex: 'The class started at nine.', exEs: 'La clase empezó a las nueve.', notes: '' },
      { en: 'clean → cleaned', es: 'limpiar → limpié', sounds: 'kliind', ipa: 'klind', ex: 'I cleaned my room.', exEs: 'Limpié mi cuarto.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'La -e escrita no siempre suena', d: '"worked" tiene una sola sílaba: no digas "wor-ked". En A2-003 verás exactamente cuándo -ed suena /t/, /d/ o /ɪd/.' },
      { t: 'Regular o irregular', d: 'Muchos verbos muy comunes son irregulares (go → went, eat → ate). Los verás en A2-005 y A2-006. Los diccionarios marcan las formas irregulares.' }
    ] },
    { type: 'dialogue', title: '4. Mi sábado', lines: [
      { who: 'Sam', en: 'What did you do on Saturday?', es: '¿Qué hiciste el sábado?' },
      { who: 'Jordan', en: 'I cleaned my apartment and cooked lunch for my family.', es: 'Limpié mi departamento y cociné el almuerzo para mi familia.' },
      { who: 'Sam', en: 'Nice! I played tennis and watched a movie.', es: '¡Qué bien! Yo jugué tenis y vi una película.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'I ___ (work) late yesterday.', answers: ['worked'], explain: 'work + ed.' },
    { type: 'fill', q: 'She ___ (call) me last night.', answers: ['called'], explain: 'call + ed.' },
    { type: 'fill', q: 'We ___ (watch) a great movie.', answers: ['watched'], explain: 'watch + ed.' },
    { type: 'mc', q: 'He ___ to music.', options: ['listeneds', 'listened', 'listen'], answer: 1, explain: 'Sin -s en pasado.' },
    { type: 'match', pairs: [['visited', 'visité'], ['cooked', 'cociné'], ['walked', 'caminé'], ['cleaned', 'limpié']], explain: 'Pasados.' },
    { type: 'translate', dir: 'es-en', q: 'Ayer jugamos fútbol.', answers: ['We played soccer yesterday', 'Yesterday we played soccer', 'We played football yesterday', 'Yesterday we played football'], explain: 'soccer (EE. UU.) / football (RU).' }
  ],
  test: [
    { type: 'mc', q: 'They ___ in Lima in 2019.', options: ['live', 'lived', 'liveds'], answer: 1, explain: 'live + d.' },
    { type: 'mc', q: '¿Qué oración está en pasado?', options: ['I work at a bank.', 'I worked at a bank.', 'I am working at a bank.'], answer: 1, explain: 'worked.' },
    { type: 'mc', q: 'En pasado, "she" lleva…', options: ['-eds', '-ed (como todos)', '-s'], answer: 1, explain: 'Misma forma para todos.' },
    { type: 'fill', q: 'The class ___ (start) at 8 a.m.', answers: ['started'], explain: 'started.' },
    { type: 'fill', q: 'I ___ (visit) my grandparents on Sunday.', answers: ['visited'], explain: 'visited.' },
    { type: 'fill', q: 'He ___ (clean) the kitchen.', answers: ['cleaned'], explain: 'cleaned.' },
    { type: 'fix', q: 'Corrige: "She cookeds dinner yesterday."', answers: ['She cooked dinner yesterday'], explain: 'Sin -s.' },
    { type: 'fix', q: 'Corrige: "Yesterday I walk to school."', answers: ['Yesterday I walked to school', 'I walked to school yesterday'], explain: 'yesterday → pasado.' },
    { type: 'order', words: ['watched', 'a', 'We', 'movie'], answer: 'We watched a movie', explain: 'S + V + O.' },
    { type: 'listen', say: 'I called my mom.', options: ['I called my mom.', 'I call my mom.', 'I cooked my mom.'], answer: 0, explain: 'called.' }
  ],
  summary: { rules: ['Regulares: verbo + -ed.', 'Igual para todas las personas.', 'Acciones terminadas en el pasado.'], avoid: ['Añadir -s en pasado.', 'Usar presente con yesterday.'], remember: 'yesterday, last…, in 2020 → pasado.' },
  sources: [
    { name: "Oxford Learner's Dictionaries — -ed suffix", url: 'https://www.oxfordlearnersdictionaries.com/definition/english/ed_3' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Regla de -ed y su pronunciación contrastadas con la entrada "-ed" de Oxford (/d/, /t/, /ɪd/). En las transcripciones se usa /əd/ en sílaba átona, frecuente en inglés americano; pendiente de contraste entrada por entrada.'
};
