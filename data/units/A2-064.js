export default {
  id: 'A2-064',
  objective: 'Explicar para qué haces algo con el infinitivo de finalidad: I went to the bank to get some money.',
  learn: [
    'To + verbo explica el propósito: I study English to travel.',
    'En español decimos "para + infinitivo"; en inglés basta con to.',
    'Error típico: ✗ for get money → ✓ to get money.',
    'For + sustantivo: I went out for a coffee. / Why? — To buy bread.'
  ],
  realLife: 'Para explicar tus razones en el trabajo, en viajes o en trámites: "I\'m calling to confirm my appointment", "I came here to study".',
  prereq: ['A2-063 Verbs + To', 'A2-002 Regular Verbs: -ed'],
  sections: [
    { type: 'grammar', title: '1. To + verbo = "para + infinitivo"', html: `
<p>Para decir <b>con qué objetivo</b> haces algo, usa <b>to + verbo base</b>:</p>
<table class="t"><tr><th>Acción</th><th>Propósito</th></tr>
<tr><td>I went to the bank</td><td><b>to get</b> some money.</td></tr>
<tr><td>She's saving money</td><td><b>to buy</b> a laptop.</td></tr>
<tr><td>I'm calling</td><td><b>to confirm</b> my appointment.</td></tr>
<tr><td>We got up early</td><td><b>to catch</b> the first bus.</td></tr></table>
<p>Responde a la pregunta <b>Why…?</b> de forma corta: <i>Why did you go to the market? — <b>To buy</b> fruit.</i></p>
<p><b>Negativa:</b> para decir "para no…", en A2 lo más seguro es <b>so I don't…</b> o <b>in order not to…</b>: <i>I left early <b>so I didn't miss</b> the bus.</i> (Evita ✗ <i>to not miss</i> en textos formales.)</p>` },
    { type: 'grammar', title: '2. ¿To o for?', html: `
<div class="card inner"><p><b>to + verbo</b> → <i>I went to the shop <b>to buy</b> milk.</i></p>
<p><b>for + sustantivo</b> → <i>I went to the shop <b>for</b> some milk.</i> — <i>Let's go out <b>for</b> dinner.</i></p></div>
<p>❌ <i>I went to the shop <b>for buy</b> milk.</i> — ❌ <i>I'm here <b>for to study</b>.</i> Ambos son errores muy comunes de hispanohablantes.</p>
<p><b>Más formal:</b> <i>in order to</i> = <i>to</i>: <i>We use this form <b>in order to</b> collect data.</i> Lo verás en textos de trabajo y avisos oficiales.</p>
<p><b>Para describir para qué sirve un objeto</b> puedes usar <b>for + -ing</b>: <i>A corkscrew is a tool <b>for opening</b> bottles.</i> Pero para las razones de una persona, usa <b>to</b>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'to get some money', es: 'para sacar dinero', sounds: 'tu guet sam MÁ-ni', ipa: 'tə ˈɡɛt səm ˈmʌni', ex: 'I went to the ATM to get some money.', exEs: 'Fui al cajero para sacar dinero.', notes: 'ATM = cajero automático.' },
      { en: 'confirm', es: 'confirmar', sounds: 'kon-FÉRM', ipa: 'kənˈfɜrm', ex: "I'm calling to confirm my reservation.", exEs: 'Llamo para confirmar mi reserva.', notes: '' },
      { en: 'catch the bus', es: 'alcanzar / tomar el bus', sounds: 'kæch de BÁS', ipa: 'ˈkætʃ ðə ˈbʌs', ex: 'I ran to catch the bus.', exEs: 'Corrí para alcanzar el bus.', notes: 'Pasado: caught.' },
      { en: 'in order to', es: 'con el fin de', sounds: 'in ÓR-der tu', ipa: 'ɪn ˈɔrdər tə', ex: 'Fill in this form in order to register.', exEs: 'Llene este formulario para registrarse.', notes: 'Más formal que to.' },
      { en: 'improve', es: 'mejorar', sounds: 'im-PRÚUV', ipa: 'ɪmˈpruv', ex: 'I read in English to improve my vocabulary.', exEs: 'Leo en inglés para mejorar mi vocabulario.', notes: '' },
      { en: 'pick up', es: 'recoger', sounds: 'pik ÁP', ipa: 'ˌpɪk ˈʌp', ex: 'I stopped to pick up my sister.', exEs: 'Paré para recoger a mi hermana.', notes: '' },
      { en: 'ask for directions', es: 'pedir indicaciones', sounds: 'ask for di-RÉK-shons', ipa: 'ˈæsk fər dəˈrɛkʃənz', ex: 'I stopped to ask for directions.', exEs: 'Paré para pedir indicaciones.', notes: '' },
      { en: 'go out for dinner', es: 'salir a cenar', sounds: 'gou áut for DÍ-ner', ipa: 'ˌɡoʊ ˈaʊt fər ˈdɪnər', ex: "Let's go out for dinner.", exEs: 'Salgamos a cenar.', notes: 'for + sustantivo.' },
      { en: 'look for a job', es: 'buscar trabajo', sounds: 'luk for a YÁB', ipa: 'ˈlʊk fər ə ˈdʒɑb', ex: 'She moved to Lima to look for a job.', exEs: 'Se mudó a Lima para buscar trabajo.', notes: '' },
      { en: 'keep in touch', es: 'mantenerse en contacto', sounds: 'kíip in TÁCH', ipa: 'ˈkip ɪn ˈtʌtʃ', ex: 'I use WhatsApp to keep in touch with my family.', exEs: 'Uso WhatsApp para mantenerme en contacto con mi familia.', notes: '' },
      { en: 'tool', es: 'herramienta', sounds: 'TÚUL', ipa: 'ˈtul', ex: 'A corkscrew is a tool for opening bottles.', exEs: 'Un sacacorchos es una herramienta para abrir botellas.', notes: '' },
      { en: 'Why…? — To…', es: '¿Por qué/para qué? — Para…', sounds: 'UÁI… tu…', ipa: 'ˈwaɪ … tə …', ex: 'Why are you here? — To study.', exEs: '¿Para qué estás aquí? — Para estudiar.', notes: 'Respuesta corta.' }
    ] },
    { type: 'pron', title: '4. To débil antes del propósito', html: `<p><b>to</b> suena /tə/ y se une al verbo; el acento cae en el verbo de propósito: <i>to <b>GET</b> some money</i>.</p>`,
      items: [{ en: 'I went to the bank to get some money.', ipa: 'aɪ ˈwɛnt tə ðə ˈbæŋk tə ˈɡɛt səm ˈmʌni' }, { en: "I'm calling to confirm.", ipa: 'aɪm ˈkɔlɪŋ tə kənˈfɜrm' }, { en: 'in order to', ipa: 'ɪn ˈɔrdər tə' }, { en: 'improve', ipa: 'ɪmˈpruv' }] },
    { type: 'secrets', items: [
      { t: 'El "para" que traiciona', d: '"Para" se traduce casi siempre como to cuando va con un verbo. Si después de "para" hay un sustantivo, piensa en for: "para ti" = for you.' },
      { t: 'Llamadas formales', d: 'Una gran frase para empezar una llamada: "Hi, I\'m calling to…" (ask about…, confirm…, cancel…). Así dices el motivo en la primera línea.' },
      { t: 'Respuestas cortas', d: 'A "Why are you learning English?" puedes responder solo "To travel" o "To get a better job". Es natural y correcto.' },
      { t: 'In order to', d: 'Úsalo en correos formales o informes. En una conversación con amigos, "to" solo es lo más natural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llamada a una clínica', lines: [
      { who: 'Receptionist', en: 'Good morning, Sunrise Clinic. How can I help you?', es: 'Buenos días, Clínica Sunrise. ¿En qué puedo ayudarle?' },
      { who: 'You', en: "Hi, I'm calling to confirm my appointment for Friday.", es: 'Hola, llamo para confirmar mi cita del viernes.' },
      { who: 'Receptionist', en: 'Sure. Please arrive ten minutes early to fill in a form.', es: 'Claro. Por favor llegue diez minutos antes para llenar un formulario.' },
      { who: 'You', en: 'OK. Do I need to bring anything?', es: 'Bien. ¿Necesito traer algo?' },
      { who: 'Receptionist', en: 'Just your ID, in order to register you.', es: 'Solo su documento de identidad, para registrarla.' },
      { who: 'You', en: 'Perfect. Thank you!', es: '¡Perfecto! ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I went to the bank ___ some money.', options: ['for get', 'to get', 'for getting'], answer: 1, explain: 'Propósito de una persona: to + verbo.' },
    { type: 'mc', q: "Let's go out ___ dinner.", options: ['to', 'for'], answer: 1, explain: 'for + sustantivo.' },
    { type: 'mc', q: 'Why are you saving money? — ___ a laptop.', options: ['To buy', 'For buy', 'Buying for'], answer: 0, explain: 'Respuesta corta con to.' },
    { type: 'fill', q: "I'm calling ___ my reservation. (confirm)", answers: ['to confirm'], explain: 'to + verbo.' },
    { type: 'fill', q: 'I read in English ___ my vocabulary. (improve)', answers: ['to improve'], explain: 'to + verbo.' },
    { type: 'fill', q: 'She moved to Lima ___ a job. (look for)', answers: ['to look for'], explain: 'to + verbo.' },
    { type: 'match', pairs: [['in order to', 'con el fin de'], ['keep in touch', 'mantenerse en contacto'], ['pick up', 'recoger'], ['catch the bus', 'alcanzar el bus']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I came here for study English."', answers: ['I came here to study English.', 'I came here to study English'], explain: 'to + verbo.' },
    { type: 'translate', dir: 'es-en', q: 'Corrí para alcanzar el bus.', answers: ['I ran to catch the bus', 'I ran to catch the bus.'], explain: 'to catch.' },
    { type: 'write', q: 'Escribe 3 oraciones sobre cosas que hiciste esta semana y para qué.', model: 'I went to the market to buy fruit. I called my mom to ask about her health. I stayed home on Sunday to rest.', checklist: ['Acción + to + verbo base', 'Sin "for + verbo"', 'Verbos en pasado bien escritos'] }
  ],
  test: [
    { type: 'mc', q: '"Uso WhatsApp para hablar con mi familia":', options: ['I use WhatsApp for talk to my family.', 'I use WhatsApp to talk to my family.', 'I use WhatsApp for to talk to my family.'], answer: 1, explain: 'to + verbo.' },
    { type: 'mc', q: 'I went to the shop ___ some bread.', options: ['for', 'to'], answer: 0, explain: 'for + sustantivo.' },
    { type: 'mc', q: '¿Cuál es más formal?', options: ['to', 'in order to'], answer: 1, explain: 'in order to.' },
    { type: 'mc', q: 'A corkscrew is a tool ___ bottles.', options: ['for opening', 'for open', 'to opening'], answer: 0, explain: 'Función de un objeto: for + -ing.' },
    { type: 'listen', say: "I'm calling to cancel my appointment.", options: ["I'm calling to cancel my appointment.", "I'm calling to confirm my appointment.", "I'm calling for cancel my appointment."], answer: 0, explain: 'to cancel.' },
    { type: 'fill', q: 'I stopped ___ my sister. (pick up)', answers: ['to pick up'], explain: 'to + verbo.' },
    { type: 'fill', q: 'We got up early ___ the first bus. (catch)', answers: ['to catch'], explain: 'to + verbo.' },
    { type: 'fix', q: 'Corrige: "She went to the pharmacy for buy medicine."', answers: ['She went to the pharmacy to buy medicine.', 'She went to the pharmacy to buy medicine'], explain: 'to buy.' },
    { type: 'translate', dir: 'es-en', q: 'Estudio inglés para viajar.', answers: ['I study English to travel', 'I study English to travel.', "I'm studying English to travel", 'I am studying English to travel'], explain: 'to travel.' },
    { type: 'order', words: ['I', 'directions', 'stopped', 'for', 'ask', 'to'], answer: 'I stopped to ask for directions', explain: 'Acción + to + verbo.' }
  ],
  summary: {
    rules: ['Propósito: to + verbo (= para + infinitivo).', 'for + sustantivo: for dinner, for some milk.', 'in order to = más formal.', 'Why…? — To + verbo.'],
    avoid: ['"for buy".', '"for to study".', 'Confundir el propósito con la función de un objeto.'],
    remember: '"Para" + verbo = to.'
  },
  sources: [
    { name: 'Wikipedia — Infinitive (uses in English)', url: 'https://en.wikipedia.org/wiki/Infinitive' },
    { name: 'Oxford Learner\'s Dictionaries — order (in order to)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/order_1' }
  ],
  verification: 'Infinitivo de finalidad y contraste to/for revisados con British Council y el diccionario Oxford (in order to). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
