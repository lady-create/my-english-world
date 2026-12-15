export default {
  id: 'B1-063',
  objective: 'Usar be able to para hablar de habilidad en tiempos donde can no funciona (futuro, present perfect, después de otros verbos) y distinguirlo de can/could.',
  learn: [
    'can solo tiene presente (can) y pasado (could). Para los demás tiempos usamos be able to.',
    "Futuro: I'll be able to drive next year. Present perfect: I haven't been able to sleep.",
    'Después de otros verbos o modales: I\'d like to be able to swim. You might be able to help.',
    'Pasado en una ocasión concreta: was able to (lo conseguí), no could: I was able to fix it yesterday.'
  ],
  realLife: 'Hablar de tus progresos ("I\'ve been able to understand more"), metas ("I want to be able to…") y de lo que lograste en una situación difícil.',
  prereq: ["A1-061 Can and Can't: Ability", 'A2-045 Could: Past Ability', 'A2-031 Have + Past Participle'],
  sections: [
    { type: 'grammar', title: '1. be able to en todos los tiempos', html: `
<table class="t"><tr><th>Tiempo</th><th>Forma</th><th>Ejemplo</th></tr>
<tr><td>Presente</td><td>can / am able to</td><td><i>I <b>can</b> swim.</i> (lo normal)</td></tr>
<tr><td>Pasado</td><td>could / was able to</td><td><i>I <b>could</b> read at four.</i></td></tr>
<tr><td>Futuro</td><td><b>will be able to</b></td><td><i>You'<b>ll be able to</b> speak with tourists.</i></td></tr>
<tr><td>Present perfect</td><td><b>have been able to</b></td><td><i>I <b>haven't been able to</b> call her.</i></td></tr>
<tr><td>Tras otro verbo</td><td><b>to be able to</b></td><td><i>I want <b>to be able to</b> cook.</i></td></tr>
<tr><td>Tras un modal</td><td><b>be able to</b></td><td><i>She <b>might be able to</b> help.</i></td></tr></table>
<div class="card inner"><p>✗ <i>I will can…</i> ✗ <i>I have could…</i> ✗ <i>I want to can…</i> → siempre <b>be able to</b>.</p></div>` },
    { type: 'grammar', title: '2. could o was able to en el pasado', html: `
<table class="t"><tr><th>Situación</th><th>Usa</th><th>Ejemplo</th></tr>
<tr><td>Habilidad general en el pasado</td><td>could (o was able to)</td><td><i>When I was a kid, I <b>could</b> run fast.</i></td></tr>
<tr><td>Logro en una ocasión concreta</td><td><b>was able to</b> / managed to</td><td><i>The road was closed, but we <b>were able to</b> find another way.</i></td></tr>
<tr><td>Negativa (las dos valen)</td><td>couldn't / wasn't able to</td><td><i>I <b>couldn't</b> find my keys this morning.</i></td></tr></table>
<div class="card inner"><p>✗ <i>The exam was hard, but I could pass it.</i> ✓ <i>…but I <b>was able to</b> pass it.</i> (una ocasión concreta en afirmativa).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'able', es: 'capaz', sounds: 'ÉI-bel', ipa: 'ˈeɪbəl', ex: "I'll be able to help you tomorrow.", exEs: 'Podré ayudarte mañana.', notes: '' },
      { en: 'unable', es: 'incapaz, sin poder', sounds: 'an-ÉI-bel', ipa: 'ʌnˈeɪbəl', ex: 'He was unable to come.', exEs: 'No pudo venir.', notes: 'Formal.' },
      { en: 'ability', es: 'habilidad, capacidad', sounds: 'a-BÍ-li-ti', ipa: 'əˈbɪləti', ex: 'She has the ability to learn fast.', exEs: 'Tiene capacidad para aprender rápido.', notes: '' },
      { en: 'fluently', es: 'con fluidez', sounds: 'FLÚ-ent-li', ipa: 'ˈfluəntli', ex: 'I want to be able to speak fluently.', exEs: 'Quiero poder hablar con fluidez.', notes: '' },
      { en: 'goal', es: 'meta, objetivo', sounds: 'GÓUL', ipa: 'ˈgoʊl', ex: 'My goal is to read a novel in English.', exEs: 'Mi meta es leer una novela en inglés.', notes: '' },
      { en: 'progress', es: 'progreso', sounds: 'PRÓ-gres', ipa: 'ˈprɑˌgrɛs', ex: "I've made a lot of progress.", exEs: 'He progresado mucho.', notes: 'Incontable.' },
      { en: 'closed', es: 'cerrado', sounds: 'KLÓUZD', ipa: 'ˈkloʊzd', ex: 'The road was closed.', exEs: 'La carretera estaba cerrada.', notes: '' },
      { en: 'escape', es: 'escapar', sounds: 'is-KÉIP', ipa: 'ɪˈskeɪp', ex: 'Everyone was able to escape.', exEs: 'Todos pudieron escapar.', notes: '' },
      { en: 'recover', es: 'recuperarse', sounds: 'ri-KÁ-ver', ipa: 'rɪˈkʌvər', ex: "She hasn't been able to recover yet.", exEs: 'Todavía no ha podido recuperarse.', notes: '' },
      { en: 'by the end of', es: 'para el final de', sounds: 'bai di ÉND ov', ipa: 'baɪ ði ˈɛnd əv', ex: "By the end of the course, you'll be able to write emails.", exEs: 'Al final del curso podrás escribir correos.', notes: '' },
      { en: 'sleep', es: 'dormir', sounds: 'SLÍIP', ipa: 'ˈslip', ex: "I haven't been able to sleep well.", exEs: 'No he podido dormir bien.', notes: '' },
      { en: 'get a signal', es: 'tener señal', sounds: 'guet a SÍG-nal', ipa: 'ˌgɛt ə ˈsɪgnəl', ex: "I wasn't able to get a signal.", exEs: 'No pude tener señal.', notes: '' }
    ] },
    { type: 'pron', title: '4. able, unable, ability', html: `<p><i>able</i> es /ˈeɪbəl/ ("éi-bel"), no "á-ble". En <i>ability</i> el acento se mueve: a-<b>BI</b>-li-ty /əˈbɪləti/. En <i>been able to</i> todo se une: /bɪn ˈeɪbəl tə/.</p>`,
      items: [{ en: 'able', ipa: 'ˈeɪbəl' }, { en: 'ability', ipa: 'əˈbɪləti' }, { en: "I haven't been able to sleep.", ipa: 'aɪ ˈhævənt bɪn ˈeɪbəl tə ˈslip' }, { en: "You'll be able to speak fluently.", ipa: 'jul bi ˈeɪbəl tə ˈspik ˈfluəntli' }] },
    { type: 'secrets', items: [
      { t: 'Tu meta en inglés', d: '"I want to be able to…" es la frase perfecta para hablar de tus objetivos de aprendizaje en una entrevista o presentación.' },
      { t: 'Presente: mejor can', d: '"I am able to swim" es correcto pero suena formal o enfático. En el día a día, en presente, di simplemente "I can swim".' },
      { t: 'Para justificar', d: '"I haven\'t been able to…" es una forma educada de explicar por qué algo no está hecho: "Sorry, I haven\'t been able to check it yet."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: hablar de progresos', lines: [
      { who: 'Teacher', en: 'How is your English going?', es: '¿Cómo va tu inglés?' },
      { who: 'You', en: "Much better. Since January I've been able to watch series without subtitles.", es: 'Mucho mejor. Desde enero he podido ver series sin subtítulos.' },
      { who: 'Teacher', en: "That's great progress! What's your next goal?", es: '¡Es un gran progreso! ¿Cuál es tu próxima meta?' },
      { who: 'You', en: "I want to be able to speak fluently at work. Last week I was able to lead a short meeting in English.", es: 'Quiero poder hablar con fluidez en el trabajo. La semana pasada pude dirigir una reunión corta en inglés.' },
      { who: 'Teacher', en: "Excellent. By the end of the year, you'll be able to give presentations too.", es: 'Excelente. Para fin de año también podrás dar presentaciones.' },
      { who: 'You', en: 'I hope so!', es: '¡Ojalá!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Futuro de can:', options: ['will be able to', 'will can', 'can will'], answer: 0, explain: 'will be able to.' },
    { type: 'mc', q: '"I want ___ cook Thai food."', options: ['to be able to', 'to can', 'can'], answer: 0, explain: 'Tras want → to be able to.' },
    { type: 'mc', q: 'The exam was hard, but I ___ pass it.', options: ['was able to', 'could'], answer: 0, explain: 'Logro concreto → was able to.' },
    { type: 'fill', q: "I haven't ___ able to sleep. (sido)", answers: ['been'], explain: 'have been able to.' },
    { type: 'fill', q: 'She might ___ able to help. (ser)', answers: ['be'], explain: 'modal + be able to.' },
    { type: 'fill', q: 'He was ___ to come. (incapaz, formal)', answers: ['unable'], explain: 'unable.' },
    { type: 'match', pairs: [['goal', 'meta'], ['progress', 'progreso'], ['ability', 'capacidad'], ['recover', 'recuperarse']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Next year I will can drive."', answers: ['Next year I will be able to drive.', "Next year I'll be able to drive.", 'Next year I will be able to drive'], explain: 'will be able to.' },
    { type: 'translate', dir: 'es-en', q: 'No he podido llamarla.', answers: ["I haven't been able to call her", 'I have not been able to call her'], explain: 'Present perfect.' },
    { type: 'speak', say: "I want to be able to speak fluently at work.", es: 'Di tu meta.' },
    { type: 'write', q: 'Escribe sobre tu inglés: algo que has podido hacer este año, algo que lograste en una ocasión concreta y algo que quieres poder hacer en el futuro.', model: "This year I've been able to understand podcasts. Last month I was able to help a tourist find the bus station. By next year I want to be able to read a whole novel in English.", checklist: ['Usé have been able to', 'Usé was able to para una ocasión concreta', 'Usé to be able to o will be able to'] }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I haven't been able to finish.", "I haven't could finish.", "I haven't can finish."], answer: 0, explain: 'have been able to.' },
    { type: 'mc', q: 'Habilidad general de niño:', options: ['When I was five, I could swim.', 'When I was five, I will be able to swim.'], answer: 0, explain: 'could.' },
    { type: 'mc', q: 'En presente, en la conversación normal, es mejor…', options: ['I can swim.', 'I am able to swim.'], answer: 0, explain: 'can.' },
    { type: 'mc', q: '"ability" lleva el acento en…', options: ['BI', 'A', 'TY'], answer: 0, explain: 'a-BI-li-ty.' },
    { type: 'listen', say: "By the end of the course, you'll be able to write emails.", options: ["By the end of the course, you'll be able to write emails.", "By the end of the course, you'll be able to read novels.", "At the start of the course, you'll be able to write emails."], answer: 0, explain: 'end / write emails.' },
    { type: 'fill', q: "I've made a lot of ___ . (progreso)", answers: ['progress'], explain: 'progress.' },
    { type: 'fill', q: "I wasn't able to get a ___ . (señal)", answers: ['signal'], explain: 'get a signal.' },
    { type: 'fix', q: 'Corrige: "The road was closed, but we could find another way." (logro concreto)', answers: ['The road was closed, but we were able to find another way.', 'The road was closed, but we managed to find another way.'], explain: 'were able to.' },
    { type: 'translate', dir: 'es-en', q: 'Podré ayudarte mañana.', answers: ["I'll be able to help you tomorrow", 'I will be able to help you tomorrow'], explain: 'will be able to.' },
    { type: 'order', words: ['to', 'want', 'be', 'able', 'I', 'to', 'drive'], answer: 'I want to be able to drive', explain: 'to be able to.' }
  ],
  summary: {
    rules: ['can/could solo tienen dos formas; el resto, be able to.', "will be able to · have been able to · to be able to.", 'Logro concreto en pasado: was able to.'],
    avoid: ['will can / have could / to can.', 'could para un logro concreto en afirmativa.', 'Abusar de am able to en presente.'],
    remember: '"I want to be able to…" = tu meta en inglés.'
  },
  sources: [
    { name: 'Wikipedia — English modal verbs (can, could; defective forms)', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' },
    { name: 'Wikipedia — Defective verb', url: 'https://en.wikipedia.org/wiki/Defective_verb' }
  ],
  verification: 'Uso de be able to para suplir las formas que faltan a can, y la preferencia de was able to frente a could para un logro concreto en afirmativa, revisados con los artículos sobre verbos modales y verbos defectivos. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
