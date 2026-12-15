export default {
  id: 'A1-067',
  objective: 'Hacer y responder peticiones habituales en el trabajo y en los estudios: pedir ayuda, materiales, tiempo, información y aclaraciones.',
  learn: [
    'Peticiones en clase: Can you explain…? / How do you say… in English? / What does… mean?',
    'Peticiones en el trabajo: Could you send me…? / Can I take a day off? / Could we meet at…?',
    'Responder con disponibilidad: Sure, no problem / Give me five minutes / I\'m busy right now, but…',
    'Agradecer: Thanks a lot / I appreciate it.'
  ],
  realLife: 'Para sobrevivir en una clase de inglés, una oficina, una videollamada o un chat de trabajo sin quedarte callado cuando necesitas algo.',
  prereq: ['A1-063 Can for Permission and Requests', 'A1-064 Could You...?'],
  sections: [
    { type: 'text', title: '1. En clase (classroom English)', html: `
<table class="t"><tr><th>Necesitas…</th><th>Dices…</th></tr>
<tr><td>una palabra</td><td><b>How do you say</b> "lapicero" <b>in English?</b></td></tr>
<tr><td>un significado</td><td><b>What does</b> "borrow" <b>mean?</b></td></tr>
<tr><td>la escritura</td><td><b>How do you spell</b> that?</td></tr>
<tr><td>repetición</td><td>Could you <b>repeat that</b>, please?</td></tr>
<tr><td>explicación</td><td>Can you <b>explain</b> that again?</td></tr>
<tr><td>tiempo</td><td>Can I have <b>a few more minutes</b>?</td></tr>
<tr><td>avisar que terminaste</td><td><b>I'm done.</b> / I'm finished.</td></tr></table>` },
    { type: 'text', title: '2. En el trabajo', html: `
<table class="t"><tr><th>Petición</th><th>Significado</th></tr>
<tr><td>Could you <b>send me</b> the file?</td><td>¿Me podrías enviar el archivo?</td></tr>
<tr><td>Can you <b>check</b> this for me?</td><td>¿Puedes revisarme esto?</td></tr>
<tr><td>Could we <b>meet</b> at three?</td><td>¿Podríamos reunirnos a las tres?</td></tr>
<tr><td>Can I <b>take a day off</b> on Friday?</td><td>¿Puedo tomarme el viernes libre?</td></tr>
<tr><td>Can I <b>leave early</b> today?</td><td>¿Puedo salir temprano hoy?</td></tr>
<tr><td>Could you <b>give me a hand</b>?</td><td>¿Me echas una mano?</td></tr></table>
<p><b>Respuestas útiles:</b> <i>Sure, no problem.</i> · <i>Give me five minutes.</i> · <i>I'm busy right now. Can I do it later?</i> · <i>Let me check.</i> (déjame ver).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'explain', es: 'explicar', sounds: 'ek-SPLÉIN', ipa: 'ɪkˈspleɪn', ex: 'Can you explain that again?', exEs: '¿Puedes explicarlo otra vez?', notes: 'explain it to me (no "explain me").' },
      { en: 'mean', es: 'significar', sounds: 'MÍN', ipa: 'min', ex: 'What does "hardly" mean?', exEs: '¿Qué significa "hardly"?', notes: 'What does X mean?' },
      { en: 'send', es: 'enviar', sounds: 'SÉND', ipa: 'sɛnd', ex: 'Could you send me the link?', exEs: '¿Me podrías enviar el enlace?', notes: 'send me + cosa.' },
      { en: 'check', es: 'revisar', sounds: 'CHÉK', ipa: 'tʃɛk', ex: 'Can you check my homework?', exEs: '¿Puedes revisar mi tarea?', notes: 'También comprobar.' },
      { en: 'homework', es: 'tarea', sounds: 'JÓUM-werk', ipa: 'ˈhoʊmˌwɜrk', ex: "I can't do my homework alone.", exEs: 'No puedo hacer la tarea sola.', notes: 'Incontable: ✗ homeworks.' },
      { en: 'deadline', es: 'fecha límite', sounds: 'DÉD-lain', ipa: 'ˈdɛdˌlaɪn', ex: "What's the deadline?", exEs: '¿Cuál es la fecha límite?', notes: 'Muy usado en el trabajo.' },
      { en: 'meeting', es: 'reunión', sounds: 'MÍ-ring', ipa: 'ˈmitɪŋ', ex: 'Could we move the meeting to Monday?', exEs: '¿Podríamos pasar la reunión al lunes?', notes: 'move = cambiar de fecha.' },
      { en: 'a day off', es: 'un día libre', sounds: 'a déi ÓF', ipa: 'ə ˈdeɪ ˈɔf', ex: 'Can I take a day off next week?', exEs: '¿Puedo tomarme un día libre la próxima semana?', notes: 'take a day off.' },
      { en: 'give me a hand', es: 'echarme una mano', sounds: 'giv mi a JÆND', ipa: 'ˈɡɪv mi ə ˈhænd', ex: 'Could you give me a hand with these boxes?', exEs: '¿Me echas una mano con estas cajas?', notes: 'Informal.' },
      { en: 'Let me check.', es: 'Déjame ver.', sounds: 'let mi CHÉK', ipa: 'ˈlɛt mi ˈtʃɛk', ex: 'Is Room 3 free? — Let me check.', exEs: '¿La sala 3 está libre? — Déjame ver.', notes: 'Para ganar tiempo.' },
      { en: "I'm done.", es: 'Terminé.', sounds: 'aim DÓN', ipa: 'aɪm ˈdʌn', ex: "I'm done. Can I go?", exEs: 'Terminé. ¿Me puedo ir?', notes: 'También I\'m finished.' },
      { en: 'I appreciate it.', es: 'Te lo agradezco.', sounds: 'ai a-PRÍ-shi-eit it', ipa: 'aɪ əˈpriʃiˌeɪt ɪt', ex: 'Thanks for your help. I appreciate it.', exEs: 'Gracias por tu ayuda. Te lo agradezco.', notes: 'Más profundo que thanks.' }
    ] },
    { type: 'pron', title: '4. Frases de clase', html: `<p>Repite estas frases hasta que salgan solas: te las vas a cruzar todos los días.</p>`,
      items: [{ en: 'How do you say this in English?', ipa: 'ˈhaʊ də ju ˈseɪ ˈðɪs ɪn ˈɪŋɡlɪʃ' }, { en: 'What does it mean?', ipa: 'ˈwʌt dəz ɪt ˈmin' }, { en: 'How do you spell it?', ipa: 'ˈhaʊ də ju ˈspɛl ɪt' }, { en: 'Could you explain that again?', ipa: 'ˈkʊdʒu ɪkˈspleɪn ˈðæt əˈɡɛn' }] },
    { type: 'secrets', items: [
      { t: '✗ Explain me', d: 'Error clásico. Se dice "Can you explain it to me?" o simplemente "Can you explain that?". Nunca "explain me".' },
      { t: 'Correos de trabajo', d: 'En un correo, "Could you please send me…?" es el estándar. "Please find attached…" = adjunto encontrarás…' },
      { t: 'Asking questions is normal', d: 'En las culturas anglosajonas preguntar en clase o en reuniones se ve como interés, no como ignorancia. "Sorry, quick question…" es una gran forma de empezar.' },
      { t: 'ASAP', d: 'as soon as possible = lo antes posible. Se lee "A-S-A-P" o "ei-sap". Úsalo con cuidado: puede sonar exigente.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la oficina', lines: [
      { who: 'You', en: 'Hi, Tom. Sorry, quick question. Could you send me the report?', es: 'Hola, Tom. Perdón, una pregunta rápida. ¿Me podrías enviar el informe?' },
      { who: 'Tom', en: 'Sure. Give me five minutes.', es: 'Claro. Dame cinco minutos.' },
      { who: 'You', en: "Thanks. And what's the deadline for the presentation?", es: 'Gracias. ¿Y cuál es la fecha límite de la presentación?' },
      { who: 'Tom', en: 'Let me check… Friday at noon.', es: 'Déjame ver… El viernes al mediodía.' },
      { who: 'You', en: "OK. Can you check my slides on Thursday? English isn't my first language.", es: 'Ok. ¿Puedes revisar mis diapositivas el jueves? El inglés no es mi lengua materna.' },
      { who: 'Tom', en: 'Of course, no problem.', es: 'Por supuesto, no hay problema.' },
      { who: 'You', en: 'Thanks a lot, I really appreciate it.', es: 'Muchas gracias, de verdad te lo agradezco.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'No sabes cómo se dice "tiza" en inglés:', options: ['How do you say "tiza" in English?', 'How is "tiza" English?', 'What is say "tiza"?'], answer: 0, explain: 'How do you say… in English?' },
    { type: 'mc', q: 'Quieres saber qué significa "deadline":', options: ['What means deadline?', 'What does "deadline" mean?', 'What is mean deadline?'], answer: 1, explain: 'What does X mean?' },
    { type: 'mc', q: '"Let me check" significa…', options: ['Déjame ver.', 'Revísame.', 'Págame.'], answer: 0, explain: 'Para ganar tiempo.' },
    { type: 'fill', q: 'Could you ___ me the file? (enviar)', answers: ['send'], explain: 'send me.' },
    { type: 'fill', q: 'Can I take a day ___ on Friday?', answers: ['off'], explain: 'a day off.' },
    { type: 'match', pairs: [['deadline', 'fecha límite'], ['meeting', 'reunión'], ['homework', 'tarea'], ["I'm done.", 'Terminé.']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Can you explain me this?"', answers: ['Can you explain this to me?', 'Can you explain this?', 'Can you explain this to me', 'Can you explain this'], explain: 'explain this to me.' },
    { type: 'order', words: ['you', 'How', 'spell', 'do', 'it'], answer: 'How do you spell it', explain: 'How do you spell it?' },
    { type: 'translate', dir: 'es-en', q: '¿Me echas una mano?', answers: ['Could you give me a hand?', 'Can you give me a hand?'], explain: 'give me a hand.' },
    { type: 'speak', say: 'Sorry, how do you say this in English?', es: 'Perdón, ¿cómo se dice esto en inglés?' }
  ],
  test: [
    { type: 'mc', q: 'Tu jefe pide algo y estás ocupado. Respondes con tacto:', options: ["No. I'm busy.", "I'm busy right now. Can I do it later?", 'Later!'], answer: 1, explain: 'Explica y ofrece otra opción.' },
    { type: 'mc', q: '"I appreciate it" significa…', options: ['Te lo agradezco.', 'Lo aprecio en dinero.', 'Me gusta.'], answer: 0, explain: 'Agradecimiento profundo.' },
    { type: 'mc', q: 'Plural correcto:', options: ['I have a lot of homeworks.', 'I have a lot of homework.', 'I have many homework.'], answer: 1, explain: 'homework es incontable.' },
    { type: 'mc', q: '"ASAP" significa…', options: ['lo antes posible', 'a veces', 'por favor'], answer: 0, explain: 'as soon as possible.' },
    { type: 'listen', say: 'What does it mean?', options: ['What does it mean?', 'What does it make?', 'What did he mean?'], answer: 0, explain: 'What does it mean?' },
    { type: 'fill', q: 'Could we ___ the meeting to Monday? (cambiar de fecha)', answers: ['move'], explain: 'move the meeting.' },
    { type: 'fill', q: 'Can I leave ___ today? (temprano)', answers: ['early'], explain: 'leave early.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuál es la fecha límite?', answers: ["What's the deadline?", 'What is the deadline?'], explain: 'deadline.' },
    { type: 'translate', dir: 'es-en', q: '¿Puedes revisar mi tarea?', answers: ['Can you check my homework?', 'Could you check my homework?'], explain: 'check my homework.' },
    { type: 'translate', dir: 'en-es', q: 'Give me five minutes.', answers: ['Dame cinco minutos', 'Deme cinco minutos', 'Dame 5 minutos'], explain: 'give me.' }
  ],
  summary: {
    rules: ['How do you say… in English? / What does… mean? / How do you spell…?', 'Could you send me / check / give me a hand…?', 'Can I take a day off / leave early?', 'Responder: Sure / Give me five minutes / Let me check.'],
    avoid: ['"explain me".', '"What means…?".', '"homeworks".'],
    remember: 'Preguntar es parte de aprender: Sorry, quick question…'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — explain', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/explain' },
    { name: 'Oxford Learner\'s Dictionaries — homework', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/homework' },
    { name: 'Cambridge Dictionary — hand (give someone a hand)', url: 'https://dictionary.cambridge.org/dictionary/english/hand' }
  ],
  verification: 'Patrón explain something to someone y homework incontable según Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
