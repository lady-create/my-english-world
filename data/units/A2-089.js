export default {
  id: 'A2-089',
  objective: 'Hablar de tecnología e internet: acciones con el celular y la computadora, problemas técnicos frecuentes y cómo pedir o dar ayuda paso a paso.',
  learn: [
    'Acciones: download, upload, log in, sign up, update, charge, attach, search, delete.',
    'Problemas: My phone is frozen. / The Wi-Fi is down. / I can\'t log in. / I forgot my password.',
    'Phrasal verbs: turn on / off, log in / out, sign up, plug in, back up.',
    'Instrucciones: First, click… Then, enter… After that, tap…'
  ],
  realLife: 'Para pedir ayuda técnica en el trabajo, entender menús y mensajes en inglés de tus apps, y explicar a otros cómo hacer algo en el celular.',
  prereq: ['A1-048 Imperatives', 'A2-013 First, Then, After That', 'A2-034 Just, Already, Yet'],
  sections: [
    { type: 'grammar', title: '1. Acciones digitales', html: `
<table class="t"><tr><th>Verbo</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>download / upload</b></td><td>descargar / subir</td><td>I <b>downloaded</b> the app. I <b>uploaded</b> the photos.</td></tr>
<tr><td><b>log in / log out</b></td><td>iniciar / cerrar sesión</td><td><b>Log in</b> with your email.</td></tr>
<tr><td><b>sign up (for)</b></td><td>registrarse</td><td>I <b>signed up for</b> a free course.</td></tr>
<tr><td><b>update</b></td><td>actualizar</td><td>You need to <b>update</b> the app.</td></tr>
<tr><td><b>charge</b></td><td>cargar (batería)</td><td>I need to <b>charge</b> my phone.</td></tr>
<tr><td><b>attach</b></td><td>adjuntar</td><td>I <b>attached</b> the file to the email.</td></tr>
<tr><td><b>back up</b></td><td>hacer copia de seguridad</td><td><b>Back up</b> your photos.</td></tr>
<tr><td><b>click / tap / swipe</b></td><td>hacer clic / tocar / deslizar</td><td><b>Tap</b> the icon. <b>Swipe</b> left.</td></tr></table>
<p>Con <b>Present Perfect</b> (A2-034): <i>Have you <b>already</b> updated it? — Not <b>yet</b>.</i> / <i>I've <b>just</b> sent you the link.</i></p>` },
    { type: 'grammar', title: '2. Problemas y soluciones', html: `
<table class="t"><tr><th>Problema</th><th>Significado</th></tr>
<tr><td>My phone <b>is frozen</b>.</td><td>Mi celular se congeló (no responde).</td></tr>
<tr><td>The app <b>keeps crashing</b>.</td><td>La app se cierra sola una y otra vez.</td></tr>
<tr><td>The Wi-Fi <b>is down</b>. / There's no signal.</td><td>No hay wifi. / No hay señal.</td></tr>
<tr><td>I <b>can't log in</b>. I <b>forgot my password</b>.</td><td>No puedo entrar. Olvidé mi contraseña.</td></tr>
<tr><td>My battery <b>is dead</b>.</td><td>Mi batería se agotó.</td></tr></table>
<div class="card inner"><p><b>Dar instrucciones paso a paso:</b> <i><b>First</b>, open Settings. <b>Then</b>, tap "Wi-Fi". <b>After that</b>, choose your network and enter the password. <b>Finally</b>, tap "Join".</i></p>
<p><b>Soluciones típicas:</b> <i>Have you tried <b>turning it off and on again</b>?</i> / <i><b>Restart</b> your phone.</i> / <i><b>Clear</b> the cache.</i> / <i>Click "<b>Forgot password</b>".</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'download', es: 'descargar', sounds: 'DÁUN-loud', ipa: 'ˈdaʊnˌloʊd', ex: 'Download the app for free.', exEs: 'Descarga la aplicación gratis.', notes: '' },
      { en: 'upload', es: 'subir (archivos)', sounds: 'ÁP-loud', ipa: 'ˈʌpˌloʊd', ex: 'I uploaded the photos to the cloud.', exEs: 'Subí las fotos a la nube.', notes: '' },
      { en: 'log in', es: 'iniciar sesión', sounds: 'log ÍN', ipa: 'ˌlɔɡ ˈɪn', ex: "I can't log in to my account.", exEs: 'No puedo entrar a mi cuenta.', notes: 'log out = salir.' },
      { en: 'sign up', es: 'registrarse', sounds: 'sain ÁP', ipa: 'ˌsaɪn ˈʌp', ex: 'Sign up with your email.', exEs: 'Regístrate con tu correo.', notes: '' },
      { en: 'password', es: 'contraseña', sounds: 'PÆS-uerd', ipa: 'ˈpæsˌwɜrd', ex: 'I forgot my password.', exEs: 'Olvidé mi contraseña.', notes: 'La w casi no suena.' },
      { en: 'update', es: 'actualizar; actualización', sounds: 'ap-DÉIT / ÁP-deit', ipa: 'ˌʌpˈdeɪt', ex: 'Update the app to the latest version.', exEs: 'Actualiza la app a la última versión.', notes: 'Sustantivo: ÁP-deit.' },
      { en: 'charge', es: 'cargar (batería)', sounds: 'CHÁRCH', ipa: 'ˈtʃɑrdʒ', ex: 'Can I charge my phone here?', exEs: '¿Puedo cargar mi celular aquí?', notes: 'charger = cargador.' },
      { en: 'attach', es: 'adjuntar', sounds: 'a-TÆCH', ipa: 'əˈtætʃ', ex: "I've attached the document.", exEs: 'Adjunté el documento.', notes: 'attachment = adjunto.' },
      { en: 'frozen', es: 'congelado (pantalla)', sounds: 'FRÓU-zen', ipa: 'ˈfroʊzn', ex: 'My laptop is frozen.', exEs: 'Mi laptop se congeló.', notes: '' },
      { en: 'crash', es: 'colgarse, cerrarse (app)', sounds: 'KRÆSH', ipa: 'ˈkræʃ', ex: 'The app keeps crashing.', exEs: 'La app se cierra a cada rato.', notes: '' },
      { en: 'signal', es: 'señal', sounds: 'SÍG-nol', ipa: 'ˈsɪɡnəl', ex: "There's no signal in the basement.", exEs: 'No hay señal en el sótano.', notes: '' },
      { en: 'back up', es: 'hacer copia de seguridad', sounds: 'bæk ÁP', ipa: 'ˌbæk ˈʌp', ex: 'Back up your files every week.', exEs: 'Haz copia de tus archivos cada semana.', notes: 'Sustantivo: backup.' }
    ] },
    { type: 'pron', title: '4. Acento en palabras de tecnología', html: `<p>Muchas son compuestas con acento en la primera parte: <b>DOWN</b>load, <b>UP</b>load, <b>PASS</b>word. En los phrasal verbs, el acento va en la partícula: log <b>IN</b>, sign <b>UP</b>, back <b>UP</b>.</p>`,
      items: [{ en: 'download', ipa: 'ˈdaʊnˌloʊd' }, { en: 'password', ipa: 'ˈpæsˌwɜrd' }, { en: 'log in', ipa: 'ˌlɔɡ ˈɪn' }, { en: 'My phone is frozen.', ipa: 'maɪ ˈfoʊn ɪz ˈfroʊzn' }] },
    { type: 'secrets', items: [
      { t: 'Cambia tu celular a inglés', d: 'Poner el idioma del teléfono en inglés por una semana es una forma gratis y diaria de aprender este vocabulario: Settings, Update, Storage, Battery…' },
      { t: 'La frase más famosa de soporte técnico', d: '"Have you tried turning it off and on again?" Es tan común que se volvió un chiste en series y oficinas.' },
      { t: 'Login vs. log in', d: '"Log in" (separado) es el verbo: I log in. "Login" (junto) es el sustantivo o adjetivo: your login details, the login page.' },
      { t: 'Seguridad', d: 'Nunca compartas tu password. Si una página o mensaje te pide tu contraseña de forma extraña, puede ser una estafa (scam / phishing).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: soporte técnico en la oficina', lines: [
      { who: 'You', en: "Hi, Diego. I can't log in to my email. It says my password is wrong.", es: 'Hola, Diego. No puedo entrar a mi correo. Dice que mi contraseña está mal.' },
      { who: 'Diego', en: 'Did you change it recently?', es: '¿La cambiaste hace poco?' },
      { who: 'You', en: "Yes, last week. And now I've forgotten it!", es: 'Sí, la semana pasada. ¡Y ahora la olvidé!' },
      { who: 'Diego', en: 'No problem. First, click "Forgot password". Then, enter your work email.', es: 'No hay problema. Primero, haz clic en "Forgot password". Luego, escribe tu correo del trabajo.' },
      { who: 'You', en: 'OK… done. I got a code on my phone.', es: 'Listo… Me llegó un código al celular.' },
      { who: 'Diego', en: "Great. Enter the code and create a new password. And write it somewhere safe this time!", es: 'Genial. Ingresa el código y crea una nueva contraseña. ¡Y esta vez anótala en un lugar seguro!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Descargar" una app:', options: ['upload', 'download', 'unload'], answer: 1, explain: 'download.' },
    { type: 'mc', q: '"Mi celular se congeló":', options: ['My phone is frozen.', 'My phone is cold.', 'My phone is ice.'], answer: 0, explain: 'frozen.' },
    { type: 'mc', q: '"Iniciar sesión":', options: ['log in', 'sign out', 'log off'], answer: 0, explain: 'log in.' },
    { type: 'fill', q: 'I need to ___ my phone. The battery is low. (cargar)', answers: ['charge'], explain: 'charge.' },
    { type: 'fill', q: "I've ___ the document to the email. (adjuntado)", answers: ['attached'], explain: 'attach.' },
    { type: 'fill', q: 'The app keeps ___ . (cerrarse sola)', answers: ['crashing'], explain: 'keep + -ing.' },
    { type: 'match', pairs: [['signal', 'señal'], ['sign up', 'registrarse'], ['back up', 'hacer copia de seguridad'], ['update', 'actualizar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I forgot my pass."', answers: ['I forgot my password.', 'I forgot my password'], explain: 'password.' },
    { type: 'translate', dir: 'es-en', q: 'No hay señal aquí.', answers: ["There's no signal here", 'There is no signal here', "There's no signal here."], explain: "There's no signal." },
    { type: 'write', q: 'Explica a una amiga cómo descargar una app, paso a paso (4 pasos).', model: 'First, open the App Store. Then, tap the search icon and write the name of the app. After that, tap "Get". Finally, enter your password and wait.', checklist: ['First / Then / After that / Finally', 'Imperativos (open, tap, enter)', 'Vocabulario técnico correcto'] }
  ],
  test: [
    { type: 'mc', q: '"The Wi-Fi is down" significa…', options: ['El wifi está en el piso de abajo.', 'No funciona el wifi.', 'El wifi es lento.'], answer: 1, explain: 'down = no funciona.' },
    { type: 'mc', q: '"My battery is dead" significa…', options: ['Mi batería está agotada.', 'Mi batería explotó.', 'Mi batería es nueva.'], answer: 0, explain: 'dead = sin carga.' },
    { type: 'mc', q: '¿Cuál es el verbo (separado)?', options: ['I login every day.', 'I log in every day.'], answer: 1, explain: 'log in = verbo.' },
    { type: 'mc', q: 'Solución clásica de soporte técnico:', options: ['Turn it off and on again.', 'Turn it up and down.', 'Throw it away.'], answer: 0, explain: 'Reiniciar.' },
    { type: 'listen', say: "I can't log in. I forgot my password.", options: ["I can't log in. I forgot my password.", "I can't log out. I forgot my password.", 'I can log in. I found my password.'], answer: 0, explain: 'log in.' },
    { type: 'fill', q: 'I ___ the photos to the cloud yesterday. (subí)', answers: ['uploaded'], explain: 'upload → uploaded.' },
    { type: 'fill', q: '___ up with your email. (regístrate)', answers: ['Sign', 'sign'], explain: 'Sign up.' },
    { type: 'fix', q: 'Corrige: "I need to charge the phone of me."', answers: ['I need to charge my phone.', 'I need to charge my phone'], explain: 'Adjetivo posesivo.' },
    { type: 'translate', dir: 'es-en', q: 'Haz copia de tus archivos cada semana.', answers: ['Back up your files every week', 'Back up your files every week.', 'Back your files up every week'], explain: 'back up.' },
    { type: 'order', words: ['keeps', 'The', 'crashing', 'app'], answer: 'The app keeps crashing', explain: 'keep + -ing.' }
  ],
  summary: {
    rules: ['download / upload, log in / out, sign up, update, charge, attach, back up.', "Problemas: frozen, crashing, down, can't log in, battery is dead.", 'Instrucciones: First, Then, After that, Finally + imperativo.', 'log in (verbo) / login (sustantivo).'],
    avoid: ['Confundir download y upload.', '"My phone is cold" para decir que se congeló.', 'Compartir contraseñas.'],
    remember: 'Pon tu celular en inglés y aprende sin esfuerzo.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — log in', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/log-in' },
    { name: 'Oxford Learner\'s Dictionaries — crash', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/crash_1' }
  ],
  verification: 'Vocabulario de tecnología (log in/login, crash, back up, frozen) revisado con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
