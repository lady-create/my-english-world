export default {
  id: 'A1-017',
  objective: 'Hablar de deportes y pasatiempos usando correctamente play, go y do.',
  learn: [
    'PLAY: deportes con pelota y de competencia, juegos e instrumentos.',
    'GO: actividades terminadas en -ing (go swimming, go running).',
    'DO: actividades individuales, artes marciales y "ejercicio" (do yoga, do karate).',
    'Que con instrumentos se usa the: play the guitar.'
  ],
  realLife: 'Para decir qué deporte practicas, apuntarte a una clase o conversar sobre fútbol, gimnasio o yoga sin errores de colocación.',
  prereq: ['A1-016 Like, Love, Hate + -ing'],
  sections: [
    { type: 'grammar', title: '1. Play, go o do', html: `
<p>En español decimos "jugar fútbol", "hacer yoga", "ir a nadar", "practicar natación". En inglés hay tres verbos según el tipo de actividad:</p>
<table class="t"><tr><th>Verbo</th><th>Con qué se usa</th><th>Ejemplos</th></tr>
<tr><td><b>PLAY</b></td><td>deportes con pelota o de competencia contra alguien; juegos</td><td>play soccer, play tennis, play volleyball, play chess, play cards</td></tr>
<tr><td><b>GO</b></td><td>actividades en <b>-ing</b> (suelen implicar ir a un lugar)</td><td>go swimming, go running, go cycling, go hiking, go dancing, go shopping</td></tr>
<tr><td><b>DO</b></td><td>actividades individuales, artes marciales, actividades en general</td><td>do yoga, do karate, do Pilates, do exercise, do gymnastics</td></tr></table>
<p><b>Truco:</b> ¿termina en -ing? → <b>go</b>. ¿Hay pelota o un rival? → <b>play</b>. ¿Ninguna de las dos? → <b>do</b>.</p>` },
    { type: 'grammar', title: '2. Instrumentos y otros detalles', html: `
<ul><li><b>Instrumentos:</b> <i>play <b>the</b> guitar, play <b>the</b> piano, play <b>the</b> drums</i>. En inglés americano a veces se omite <i>the</i> al hablar de estilos (<i>play guitar in a band</i>), pero con <i>the</i> nunca te equivocas.</li>
<li><b>Deportes sin artículo:</b> <i>play soccer</i> (no "play the soccer").</li>
<li><b>soccer / football:</b> en EE. UU. <i>soccer</i> es el fútbol y <i>football</i> es el fútbol americano. En el Reino Unido <i>football</i> es el fútbol.</li>
<li><b>work out</b> = hacer ejercicio en el gimnasio: <i>I work out three times a week.</i></li>
<li><b>Sin "practice" para todo:</b> "practicar un deporte" se dice <i>play</i> o <i>do</i>. <i>Practice</i> en inglés es "entrenar, ensayar para mejorar": <i>I practice the piano every day.</i></li></ul>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'play soccer', es: 'jugar fútbol', sounds: 'pléi SÓker', ipa: 'pleɪ ˈsɑkər', ex: 'My son plays soccer on Saturdays.', exEs: 'Mi hijo juega fútbol los sábados.', notes: 'EE. UU.: soccer. Reino Unido: football.' },
      { en: 'play volleyball', es: 'jugar vóley', sounds: 'pléi VÓlibol', ipa: 'pleɪ ˈvɑliˌbɔl', ex: 'We play volleyball at the beach.', exEs: 'Jugamos vóley en la playa.', notes: 'Acento en la primera sílaba.' },
      { en: 'play the guitar', es: 'tocar la guitarra', sounds: 'pléi de gui-TÁR', ipa: 'pleɪ ðə ɡɪˈtɑr', ex: 'She plays the guitar very well.', exEs: 'Ella toca muy bien la guitarra.', notes: 'Acento en la segunda sílaba: gi-TAR.' },
      { en: 'play chess', es: 'jugar ajedrez', sounds: 'pléi CHÉS', ipa: 'pleɪ ˈtʃɛs', ex: 'My grandpa plays chess with me.', exEs: 'Mi abuelo juega ajedrez conmigo.', notes: 'Sin artículo.' },
      { en: 'go running', es: 'salir a correr', sounds: 'góu RÁning', ipa: 'ɡoʊ ˈrʌnɪŋ', ex: 'I go running in the park.', exEs: 'Salgo a correr en el parque.', notes: 'También: go jogging.' },
      { en: 'go cycling', es: 'montar bicicleta (salir en bici)', sounds: 'góu SÁIkling', ipa: 'ɡoʊ ˈsaɪklɪŋ', ex: 'They go cycling on Sundays.', exEs: 'Montan bicicleta los domingos.', notes: 'También: go biking, ride a bike.' },
      { en: 'go hiking', es: 'hacer caminata, senderismo', sounds: 'góu JÁIking', ipa: 'ɡoʊ ˈhaɪkɪŋ', ex: 'We go hiking in the mountains.', exEs: 'Hacemos caminata en las montañas.', notes: 'hike = caminata larga en la naturaleza.' },
      { en: 'do yoga', es: 'hacer yoga', sounds: 'du YÓUga', ipa: 'du ˈjoʊɡə', ex: 'I do yoga before work.', exEs: 'Hago yoga antes del trabajo.', notes: 'yoga: "YÓU-ga".' },
      { en: 'do karate', es: 'practicar karate', sounds: 'du ka-RÁ-ri', ipa: 'du kəˈrɑti', ex: 'My daughter does karate.', exEs: 'Mi hija practica karate.', notes: 'Pronunciación americana: "ka-RÁ-ri" (t suave).' },
      { en: 'work out', es: 'hacer ejercicio, entrenar (gimnasio)', sounds: 'uérk ÁUT', ipa: 'wɜrk ˈaʊt', ex: 'He works out at the gym.', exEs: 'Él entrena en el gimnasio.', notes: 'Sustantivo: a workout (una sesión de ejercicio).' },
      { en: 'team', es: 'equipo', sounds: 'tím', ipa: 'tim', ex: 'What is your favorite team?', exEs: '¿Cuál es tu equipo favorito?', notes: 'Vocal larga /i/.' },
      { en: 'practice', es: 'entrenar, practicar (para mejorar)', sounds: 'PRÁKtis', ipa: 'ˈpræktɪs', ex: 'I practice the piano every day.', exEs: 'Practico el piano todos los días.', notes: 'Reino Unido: el verbo se escribe practise.' }
    ] },
    { type: 'pron', title: '4. Escucha y repite', html: `<p>Fíjate en los acentos: <i>gui-TAR</i>, <i>SOC-cer</i>, <i>VOL-ley-ball</i>, <i>YO-ga</i>.</p>`,
      items: [{ en: 'I play soccer.', ipa: 'aɪ ˈpleɪ ˈsɑkər' }, { en: 'She plays the guitar.', ipa: 'ʃi ˈpleɪz ðə ɡɪˈtɑr' }, { en: 'We go running.', ipa: 'wi ˈɡoʊ ˈrʌnɪŋ' }, { en: 'I do yoga.', ipa: 'aɪ ˈdu ˈjoʊɡə' }] },
    { type: 'secrets', items: [
      { t: 'Practicar ≠ practice', d: '"¿Practicas algún deporte?" = Do you play any sports? (no "Do you practice any sport?"). Es uno de los falsos amigos más frecuentes.' },
      { t: 'Sports, en plural', d: 'En inglés americano se dice I like sports, play sports (plural). En británico es frecuente sport en singular.' },
      { t: 'Fan', d: 'Para decir que eres fanática de un equipo: I\'m a big fan of Alianza Lima / I support Universitario (UK). En EE. UU. también: I root for…' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: inscripción en un club', lines: [
      { who: 'Staff', en: 'Do you play any sports?', es: '¿Practicas algún deporte?' },
      { who: 'You', en: 'I play volleyball, and I go running twice a week.', es: 'Juego vóley y salgo a correr dos veces por semana.' },
      { who: 'Staff', en: 'Great. We have yoga classes too. Do you do yoga?', es: 'Genial. También tenemos clases de yoga. ¿Haces yoga?' },
      { who: 'You', en: 'Not yet, but I want to try!', es: 'Todavía no, ¡pero quiero probar!' },
      { who: 'Staff', en: 'Perfect. And your kids?', es: 'Perfecto. ¿Y tus hijos?' },
      { who: 'You', en: 'My son plays soccer and my daughter does karate.', es: 'Mi hijo juega fútbol y mi hija practica karate.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ tennis on Saturdays.', options: ['play', 'go', 'do'], answer: 0, explain: 'Pelota + rival → play.' },
    { type: 'mc', q: 'We ___ swimming every Sunday.', options: ['play', 'go', 'do'], answer: 1, explain: '-ing → go.' },
    { type: 'mc', q: 'She ___ yoga before work.', options: ['plays', 'goes', 'does'], answer: 2, explain: 'Actividad individual → do.' },
    { type: 'mc', q: 'He plays ___ piano.', options: ['—', 'the', 'a'], answer: 1, explain: 'Instrumentos con the.' },
    { type: 'fill', q: 'My daughter ___ karate. (practica)', answers: ['does'], explain: 'do karate → does.' },
    { type: 'fill', q: 'They ___ hiking in the mountains.', answers: ['go'], explain: 'go hiking.' },
    { type: 'match', pairs: [['play', 'chess'], ['go', 'cycling'], ['do', 'Pilates'], ['play the', 'drums']], explain: 'Colocaciones de deportes.' },
    { type: 'fix', q: 'Corrige: "I practice soccer."  (= juego fútbol)', answers: ['I play soccer', 'I play football'], explain: 'Deporte con pelota → play.' },
    { type: 'translate', dir: 'es-en', q: 'Mi hijo juega fútbol.', answers: ['My son plays soccer', 'My son plays football'], explain: 'plays soccer.' },
    { type: 'speak', say: 'I play volleyball, I go running, and I do yoga.', es: 'Juego vóley, salgo a correr y hago yoga.' }
  ],
  test: [
    { type: 'mc', q: 'I ___ cycling with my friends.', options: ['play', 'go', 'do'], answer: 1, explain: 'go cycling.' },
    { type: 'mc', q: 'They ___ basketball after school.', options: ['play', 'go', 'do'], answer: 0, explain: 'play basketball.' },
    { type: 'mc', q: 'He ___ gymnastics.', options: ['plays', 'goes', 'does'], answer: 2, explain: 'do gymnastics.' },
    { type: 'mc', q: '"¿Practicas algún deporte?" =', options: ['Do you practice any sport?', 'Do you play any sports?', 'Do you make sports?'], answer: 1, explain: 'play sports.' },
    { type: 'mc', q: 'En EE. UU., "soccer" es…', options: ['el fútbol', 'el fútbol americano', 'el rugby'], answer: 0, explain: 'football = fútbol americano en EE. UU.' },
    { type: 'fill', q: 'She plays ___ guitar in a band.', answers: ['the'], explain: 'play the guitar.' },
    { type: 'fill', q: 'He works ___ at the gym. (entrena)', answers: ['out'], explain: 'work out.' },
    { type: 'fix', q: 'Corrige: "I play yoga."', answers: ['I do yoga'], explain: 'do yoga.' },
    { type: 'translate', dir: 'es-en', q: 'Salgo a correr en el parque.', answers: ['I go running in the park', 'I go jogging in the park', 'I run in the park'], explain: 'go running.' },
    { type: 'translate', dir: 'es-en', q: 'Ella toca el piano.', answers: ['She plays the piano', 'She plays piano'], explain: 'play the piano.' }
  ],
  summary: {
    rules: ['PLAY: pelota, rival, juegos e instrumentos (play the guitar).', 'GO + -ing: go swimming, go running.', 'DO: yoga, karate, Pilates, exercise.', 'work out = entrenar en el gimnasio.'],
    avoid: ['"practice soccer" para "jugar fútbol".', '"play yoga", "do swimming".', '"play the soccer".'],
    remember: '¿-ing? go. ¿Pelota? play. ¿Si no? do.'
  },
  sources: [
    { name: 'Cambridge Dictionary — play, go, do with sports', url: 'https://dictionary.cambridge.org/dictionary/english/play' },
    { name: 'British Council LearnEnglish — Sports vocabulary', url: 'https://learnenglish.britishcouncil.org/vocabulary/a1-a2-vocabulary/sports' }
  ],
  verification: 'Colocaciones contrastadas con Cambridge y British Council; la regla es una tendencia general con algunas excepciones (por ejemplo, do athletics). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
