export default {
  id: 'A2-085',
  objective: 'Pedir, confirmar, cambiar y cancelar una cita por teléfono (médico, peluquería, oficina), deletrear tu nombre y dejar un mensaje.',
  learn: [
    'Pedir cita: I\'d like to make an appointment with…, please.',
    'Proponer horarios: Is Tuesday at 3 OK? / Do you have anything on Friday morning?',
    'Cambiar o cancelar: I need to reschedule / cancel my appointment.',
    'Problemas de llamada: Sorry, could you repeat that? / Could you speak up? / You\'re breaking up.'
  ],
  realLife: 'Para llamar a una clínica, un salón, un banco o una oficina en inglés, y para entender cuando te llaman a ti para confirmar o mover una cita.',
  prereq: ['A1-087 Telephone Basics', 'A2-025 Present Continuous for Arrangements', 'A2-064 Infinitive of Purpose'],
  sections: [
    { type: 'grammar', title: '1. Pedir una cita', html: `
<table class="t"><tr><th>Paso</th><th>Frase</th></tr>
<tr><td>Saludar y decir el motivo</td><td>Hi, I'm calling <b>to make an appointment</b> with Dr. Salas.</td></tr>
<tr><td>Te preguntan</td><td>When would you like to come in? / What's it about?</td></tr>
<tr><td>Proponer</td><td><b>Do you have anything</b> on Friday morning? / Is Tuesday <b>at</b> 3 OK?</td></tr>
<tr><td>Aceptar</td><td>That <b>works for me</b>. / Perfect, <b>I'll take it</b>.</td></tr>
<tr><td>Rechazar</td><td>Sorry, I <b>can't make it</b> then. Do you have anything later?</td></tr>
<tr><td>Datos</td><td>Can I have your name, please? — It's Rosa Quispe. <b>Q-U-I-S-P-E</b>.</td></tr></table>
<p><b>Preposiciones de tiempo</b> (repaso A1-009): <i><b>on</b> Tuesday, <b>at</b> 3 p.m., <b>in</b> the morning, <b>on</b> May 12th</i>.</p>
<p><b>Planes ya acordados</b> (A2-025): <i>I'm <b>seeing</b> the dentist on Friday.</i></p>` },
    { type: 'grammar', title: '2. Confirmar, cambiar y cancelar', html: `
<ul>
<li><b>Confirmar:</b> <i>I'm calling to confirm my appointment for tomorrow at 10.</i></li>
<li><b>Cambiar:</b> <i>I need to <b>reschedule</b>. Could we <b>move</b> it to Thursday?</i></li>
<li><b>Cancelar:</b> <i>I'm sorry, I need to <b>cancel</b> my appointment.</i></li>
<li><b>Dejar mensaje:</b> <i>Can I <b>leave a message</b>? Please ask her to <b>call me back</b> at 987 654 321.</i></li>
</ul>
<div class="card inner"><p><b>Si la llamada es difícil:</b></p>
<p>Sorry, <b>could you repeat that</b>? / Could you <b>speak more slowly</b>? / Could you <b>speak up</b>? (más fuerte) / <b>You're breaking up.</b> (Se corta.) / <b>Could you spell that</b>, please?</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'make an appointment', es: 'pedir/sacar una cita', sounds: 'méik an a-PÓINT-ment', ipa: 'ˈmeɪk ən əˈpɔɪntmənt', ex: "I'd like to make an appointment.", exEs: 'Quisiera sacar una cita.', notes: '' },
      { en: 'reschedule', es: 'reprogramar', sounds: 'ri-SKÉ-yul', ipa: 'riˈskɛdʒul', ex: 'I need to reschedule my appointment.', exEs: 'Necesito reprogramar mi cita.', notes: '' },
      { en: 'cancel', es: 'cancelar', sounds: 'KÆN-sol', ipa: 'ˈkænsl', ex: 'I need to cancel my appointment.', exEs: 'Necesito cancelar mi cita.', notes: '' },
      { en: 'available', es: 'disponible', sounds: 'a-VÉI-la-bol', ipa: 'əˈveɪləbl', ex: 'Is Dr. Salas available on Monday?', exEs: '¿La Dra. Salas está disponible el lunes?', notes: '' },
      { en: 'That works for me.', es: 'Me queda bien. / Me sirve.', sounds: 'dæt UÉRKS for mi', ipa: 'ˈðæt ˈwɜrks fər mi', ex: 'Thursday at 4? That works for me.', exEs: '¿Jueves a las 4? Me queda bien.', notes: '' },
      { en: "can't make it", es: 'no poder ir/llegar', sounds: 'kænt MÉIK it', ipa: 'ˈkænt ˈmeɪk ɪt', ex: "Sorry, I can't make it on Monday.", exEs: 'Lo siento, el lunes no puedo.', notes: '' },
      { en: 'leave a message', es: 'dejar un mensaje', sounds: 'líiv a MÉ-sich', ipa: 'ˈliv ə ˈmɛsɪdʒ', ex: 'Can I leave a message?', exEs: '¿Puedo dejar un mensaje?', notes: '' },
      { en: 'call back', es: 'devolver la llamada', sounds: 'kol BÆK', ipa: 'ˌkɔl ˈbæk', ex: 'Please ask him to call me back.', exEs: 'Por favor pídale que me devuelva la llamada.', notes: '' },
      { en: 'speak up', es: 'hablar más fuerte', sounds: 'spíik ÁP', ipa: 'ˌspik ˈʌp', ex: "Could you speak up? I can't hear you.", exEs: '¿Podría hablar más fuerte? No la escucho.', notes: '' },
      { en: "You're breaking up.", es: 'Se corta (la llamada).', sounds: 'yor BRÉI-king ap', ipa: 'jər ˈbreɪkɪŋ ˈʌp', ex: "Sorry, you're breaking up.", exEs: 'Perdón, se corta.', notes: '' },
      { en: 'spell', es: 'deletrear', sounds: 'SPÉL', ipa: 'ˈspɛl', ex: 'Could you spell your last name?', exEs: '¿Podría deletrear su apellido?', notes: '' },
      { en: 'hairdresser', es: 'peluquero/a', sounds: 'JÉR-dre-ser', ipa: 'ˈhɛrˌdrɛsər', ex: "I'm calling the hairdresser.", exEs: 'Estoy llamando a la peluquería.', notes: '' }
    ] },
    { type: 'pron', title: '4. Deletrear y números de teléfono', html: `<p>Las letras más confusas para hispanohablantes: <b>A</b> /eɪ/, <b>E</b> /i/, <b>I</b> /aɪ/, <b>G</b> /dʒi/, <b>J</b> /dʒeɪ/, <b>R</b> /ɑr/, <b>Y</b> /waɪ/. Los teléfonos se dicen dígito por dígito, con pausas en grupos de tres.</p>`,
      items: [{ en: 'Q-U-I-S-P-E', ipa: 'kju ju aɪ ɛs pi i' }, { en: 'G, J', ipa: 'dʒi dʒeɪ' }, { en: 'reschedule', ipa: 'riˈskɛdʒul' }, { en: 'Could you spell that, please?', ipa: 'kʊd ju ˈspɛl ˈðæt ˈpliz' }] },
    { type: 'secrets', items: [
      { t: 'Ten tu guion', d: 'Antes de llamar, escribe 3 líneas: motivo ("I\'m calling to…"), 2 horarios que te sirven y tu nombre deletreado. ¡Llamar con guion baja mucho los nervios!' },
      { t: 'Pedir repetir no es de mala educación', d: '"Sorry, could you repeat that?" es totalmente normal, incluso entre nativos. Úsalo sin miedo.' },
      { t: 'That works for me', d: 'Frase muy natural para aceptar un horario. Lo contrario: "That doesn\'t work for me. How about…?"' },
      { t: 'Mensajes de voz', d: 'Modelo: "Hi, this is Rosa Quispe. I\'m calling to reschedule my appointment on Friday. Please call me back at 987 654 321. Thanks!"' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llamada al dentista', lines: [
      { who: 'Receptionist', en: 'Smile Dental Clinic, Carla speaking.', es: 'Clínica Dental Smile, habla Carla.' },
      { who: 'You', en: "Hi, I'm calling to make an appointment for a cleaning.", es: 'Hola, llamo para sacar una cita para una limpieza.' },
      { who: 'Receptionist', en: "Sure. We have Tuesday at 10 or Thursday at 4.", es: 'Claro. Tenemos martes a las 10 o jueves a las 4.' },
      { who: 'You', en: "I can't make it on Tuesday. Thursday at 4 works for me.", es: 'El martes no puedo. El jueves a las 4 me queda bien.' },
      { who: 'Receptionist', en: 'Great. Can I have your name, please?', es: 'Perfecto. ¿Me da su nombre, por favor?' },
      { who: 'You', en: "Rosa Quispe. That's Q-U-I-S-P-E.", es: 'Rosa Quispe. Se escribe Q-U-I-S-P-E.' },
      { who: 'Receptionist', en: "Thank you, Ms. Quispe. See you on Thursday at 4.", es: 'Gracias, señora Quispe. La esperamos el jueves a las 4.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Quisiera sacar una cita":', options: ["I'd like to make an appointment.", "I'd like to take a date.", 'I want do an appointment.'], answer: 0, explain: 'make an appointment.' },
    { type: 'mc', q: '"Reprogramar" una cita:', options: ['cancel', 'reschedule', 'confirm'], answer: 1, explain: 'reschedule.' },
    { type: 'mc', q: 'No escuchas bien. Dices:', options: ['Could you speak up?', 'Could you hang up?', 'Could you call up?'], answer: 0, explain: 'speak up = más fuerte.' },
    { type: 'fill', q: "Thursday at 4? That ___ for me. (me queda bien)", answers: ['works'], explain: 'That works for me.' },
    { type: 'fill', q: 'Please ask her to call me ___ .', answers: ['back'], explain: 'call back.' },
    { type: 'fill', q: 'Is Tuesday ___ 3 OK?', answers: ['at'], explain: 'at + hora.' },
    { type: 'match', pairs: [['available', 'disponible'], ['spell', 'deletrear'], ['leave a message', 'dejar un mensaje'], ["can't make it", 'no poder ir']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I want to cancel my appointment in Friday."', answers: ['I want to cancel my appointment on Friday.', 'I need to cancel my appointment on Friday.', 'I want to cancel my appointment on Friday'], explain: 'on + día.' },
    { type: 'translate', dir: 'es-en', q: 'Llamo para confirmar mi cita.', answers: ["I'm calling to confirm my appointment", 'I am calling to confirm my appointment', "I'm calling to confirm my appointment."], explain: "I'm calling to…" },
    { type: 'speak', say: "Hi, this is Rosa. I'm calling to reschedule my appointment on Friday. Please call me back.", es: 'Practica un mensaje de voz.' }
  ],
  test: [
    { type: 'mc', q: '"You\'re breaking up" significa…', options: ['Estás terminando la relación.', 'La llamada se corta.', 'Estás hablando muy rápido.'], answer: 1, explain: 'Llamada con mala señal.' },
    { type: 'mc', q: 'Para rechazar un horario:', options: ["Sorry, I can't make it then.", "Sorry, I don't make it.", "Sorry, I can't do it an appointment."], answer: 0, explain: "can't make it." },
    { type: 'mc', q: 'La letra "J" en inglés se dice…', options: ['/dʒeɪ/ ("yei")', '/xota/', '/dʒi/ ("yi")'], answer: 0, explain: 'G = /dʒi/, J = /dʒeɪ/.' },
    { type: 'mc', q: '"Smile Dental, Carla speaking." Carla está…', options: ['contestando el teléfono', 'pidiendo una cita', 'dejando un mensaje'], answer: 0, explain: '… speaking = habla…' },
    { type: 'listen', say: 'Do you have anything on Friday morning?', options: ['Do you have anything on Friday morning?', 'Do you have anything on Friday evening?', 'Do you have anything on Thursday morning?'], answer: 0, explain: 'Friday morning.' },
    { type: 'fill', q: 'I need to ___ my appointment. I can\'t come. (cancelar)', answers: ['cancel'], explain: 'cancel.' },
    { type: 'fill', q: 'Could you ___ your last name, please? (deletrear)', answers: ['spell'], explain: 'spell.' },
    { type: 'fix', q: 'Corrige: "Can I let a message?"', answers: ['Can I leave a message?', 'Can I leave a message'], explain: 'leave a message.' },
    { type: 'translate', dir: 'es-en', q: '¿Podría repetir eso, por favor?', answers: ['Could you repeat that, please?', 'Could you repeat that please?', 'Can you repeat that, please?', 'Could you repeat that?'], explain: 'Could you repeat that?' },
    { type: 'order', words: ['make', "I'd", 'appointment', 'to', 'an', 'like'], answer: "I'd like to make an appointment", explain: 'Pedir cita.' }
  ],
  summary: {
    rules: ["I'm calling to make / confirm / reschedule / cancel an appointment.", 'Proponer: Do you have anything on…? / Is … at … OK?', "Aceptar: That works for me. Rechazar: I can't make it.", 'Llamadas: Could you repeat / spell that? / speak up?'],
    avoid: ['"take a date" para una cita médica.', '"let a message".', 'Preposiciones de tiempo equivocadas.'],
    remember: 'Llama con guion: motivo, horarios, nombre deletreado.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — appointment', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/appointment' },
    { name: 'Oxford Learner\'s Dictionaries — reschedule', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/reschedule' }
  ],
  verification: 'Expresiones telefónicas (make an appointment, call back, break up, speak up) revisadas con el diccionario Oxford. Clínica, nombres y teléfonos son ficticios. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
