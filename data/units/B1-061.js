export default {
  id: 'B1-061',
  objective: 'Elegir entre must y have to según el origen de la obligación y el tiempo verbal, y no confundir mustn\'t con don\'t have to.',
  learn: [
    'must = obligación que siente quien habla o norma escrita (carteles, reglamentos): I must call my mom. Passengers must wear seat belts.',
    'have to = obligación que viene de fuera (jefe, ley, horario): I have to wear a uniform at work.',
    'must solo existe en presente. Para pasado y futuro usa have to: I had to wait. I\'ll have to wait.',
    'mustn\'t = está prohibido. don\'t have to = no es necesario (puedes, pero no hace falta).'
  ],
  realLife: 'Entender normas en el trabajo, letreros, contratos y trámites, y explicar tus obligaciones sin sonar demasiado mandón.',
  prereq: ["A2-041 Must and Mustn't", "A2-042 Have To and Don't Have To"],
  sections: [
    { type: 'grammar', title: '1. ¿De dónde viene la obligación?', html: `
<table class="t"><tr><th></th><th>must</th><th>have to</th></tr>
<tr><td>Origen</td><td>Quien habla lo siente necesario</td><td>Una regla o persona externa</td></tr>
<tr><td>Ejemplo</td><td><i>I <b>must</b> study more. I'm worried.</i></td><td><i>I <b>have to</b> be at work at 8. My boss says so.</i></td></tr>
<tr><td>Escrito formal</td><td><i>Visitors <b>must</b> sign in at reception.</i></td><td>—</td></tr>
<tr><td>Pregunta</td><td><i><b>Must</b> I…?</i> (raro, formal)</td><td><i><b>Do</b> I <b>have to</b>…?</i> (lo normal)</td></tr></table>
<div class="card inner"><p>En la conversación diaria, sobre todo en EE. UU., <b>have to</b> es mucho más común que must. Si dudas, <b>have to</b> casi nunca suena mal.</p></div>` },
    { type: 'grammar', title: '2. Tiempos y la gran trampa', html: `
<table class="t"><tr><th>Tiempo</th><th>Forma</th><th>Ejemplo</th></tr>
<tr><td>Presente</td><td>must / have to</td><td><i>I have to finish this today.</i></td></tr>
<tr><td>Pasado</td><td><b>had to</b></td><td><i>I <b>had to</b> take a taxi. (✗ I musted)</i></td></tr>
<tr><td>Futuro</td><td><b>will have to</b></td><td><i>You'<b>ll have to</b> show your passport.</i></td></tr>
<tr><td>Present perfect</td><td><b>have had to</b></td><td><i>I'<b>ve had to</b> work late all week.</i></td></tr></table>
<div class="card inner"><p><b>La trampa:</b></p>
<p><i>You <b>mustn't</b> smoke here.</i> = Prohibido fumar.</p>
<p><i>You <b>don't have to</b> come.</i> = No es obligatorio; si quieres, ven.</p>
<p>En español ambos pueden sonar a "no tienes que", ¡pero el significado es opuesto!</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'rule', es: 'norma, regla', sounds: 'RÚUL', ipa: 'ˈrul', ex: "It's a rule at our school.", exEs: 'Es una norma en nuestro colegio.', notes: '' },
      { en: 'obligation', es: 'obligación', sounds: 'o-bli-GUÉI-shon', ipa: 'ˌɑbləˈgeɪʃən', ex: 'There is no obligation to buy.', exEs: 'No hay obligación de comprar.', notes: '' },
      { en: 'seat belt', es: 'cinturón de seguridad', sounds: 'SÍIT belt', ipa: 'ˈsit ˌbɛlt', ex: 'You must wear a seat belt.', exEs: 'Debes usar el cinturón.', notes: '' },
      { en: 'sign in', es: 'registrarse (al entrar)', sounds: 'sain ÍN', ipa: 'ˌsaɪn ˈɪn', ex: 'Visitors must sign in at reception.', exEs: 'Los visitantes deben registrarse en recepción.', notes: '' },
      { en: 'uniform', es: 'uniforme', sounds: 'YÚ-ni-form', ipa: 'ˈjunəˌfɔrm', ex: 'I have to wear a uniform.', exEs: 'Tengo que llevar uniforme.', notes: '' },
      { en: 'allowed', es: 'permitido', sounds: 'a-LÁUD', ipa: 'əˈlaʊd', ex: 'Pets are not allowed.', exEs: 'No se permiten mascotas.', notes: '' },
      { en: 'forbidden', es: 'prohibido', sounds: 'for-BÍ-den', ipa: 'fərˈbɪdən', ex: 'Smoking is forbidden.', exEs: 'Está prohibido fumar.', notes: '' },
      { en: 'necessary', es: 'necesario', sounds: 'NÉ-se-se-ri', ipa: 'ˈnɛsəˌsɛri', ex: "It isn't necessary to print it.", exEs: 'No es necesario imprimirlo.', notes: '' },
      { en: 'boss', es: 'jefe/a', sounds: 'BÓS', ipa: 'ˈbɔs', ex: 'My boss says I have to stay.', exEs: 'Mi jefa dice que tengo que quedarme.', notes: '' },
      { en: 'deadline', es: 'fecha límite', sounds: 'DÉD-lain', ipa: 'ˈdɛdˌlaɪn', ex: 'The deadline is Friday.', exEs: 'La fecha límite es el viernes.', notes: '' },
      { en: 'ID card', es: 'documento de identidad', sounds: 'ai-DÍI kard', ipa: 'ˌaɪ ˈdi ˌkɑrd', ex: "You'll have to show your ID card.", exEs: 'Tendrás que mostrar tu DNI.', notes: '' },
      { en: 'have got to', es: 'tener que (informal)', sounds: 'hav GÓ-ta', ipa: 'hæv ˈgɑt tu', ex: "I've got to go now.", exEs: 'Me tengo que ir ya.', notes: "Hablado: I've gotta go." }
    ] },
    { type: 'pron', title: '4. have to suena "haf-ta"', html: `<p>En <i>have to</i> la v se vuelve <b>/f/</b>: /ˈhæf tə/. En <i>has to</i>, la s se vuelve <b>/s/</b>: /ˈhæs tə/. En <i>had to</i>, la d y la t se unen: /ˈhæd tə/. <i>mustn't</i> pierde la primera t: /ˈmʌsənt/.</p>`,
      items: [{ en: 'I have to go.', ipa: 'aɪ ˈhæf tə ˈgoʊ' }, { en: 'She has to work.', ipa: 'ʃi ˈhæs tə ˈwərk' }, { en: 'You mustn\'t smoke here.', ipa: 'ju ˈmʌsənt ˈsmoʊk ˈhɪr' }, { en: 'necessary', ipa: 'ˈnɛsəˌsɛri' }] },
    { type: 'secrets', items: [
      { t: 'Los carteles usan must', d: 'En letreros y reglamentos verás must y must not, porque es la autoridad que escribe la norma. Al contarlo tú, normalmente dices have to: "We have to wear a helmet here."' },
      { t: 'No hay "musted"', d: 'must no tiene pasado. Cuando quieras decir "tuve que", la única opción es had to.' },
      { t: 'Suavizar', d: 'Decir "You must…" a alguien puede sonar autoritario. Con amigos, "You should…" o "You have to try…" (para recomendar con entusiasmo) suena más natural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: primer día de trabajo', lines: [
      { who: 'Manager', en: "Welcome! First, all staff must sign in at reception every morning.", es: '¡Bienvenida! Primero, todo el personal debe registrarse en recepción cada mañana.' },
      { who: 'You', en: 'Do I have to wear a uniform?', es: '¿Tengo que llevar uniforme?' },
      { who: 'Manager', en: "No, you don't have to. Smart clothes are fine. But you mustn't use your phone at the front desk.", es: 'No, no hace falta. Ropa formal está bien. Pero no puedes usar el celular en el mostrador.' },
      { who: 'You', en: 'OK. And will I have to work on weekends?', es: 'Vale. ¿Y tendré que trabajar los fines de semana?' },
      { who: 'Manager', en: 'Only one Saturday a month. Last year everyone had to work two.', es: 'Solo un sábado al mes. El año pasado todos tenían que trabajar dos.' },
      { who: 'You', en: "Great. I must remember all this. I'll write it down.", es: 'Genial. Tengo que acordarme de todo esto. Lo voy a apuntar.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"You don\'t have to come" significa…', options: ['No es obligatorio venir.', 'Está prohibido venir.'], answer: 0, explain: "don't have to = no es necesario." },
    { type: 'mc', q: 'Pasado de must:', options: ['had to', 'musted', 'must have'], answer: 0, explain: 'had to.' },
    { type: 'mc', q: 'Cartel en un museo:', options: ['Visitors must not touch the paintings.', "Visitors don't have to touch the paintings."], answer: 0, explain: 'Prohibición → must not.' },
    { type: 'fill', q: "Yesterday I ___ ___ take a taxi. (tuve que)", answers: ['had to'], explain: 'had to.' },
    { type: 'fill', q: "Tomorrow you'll ___ ___ show your ID. (tendrás que)", answers: ['have to'], explain: 'will have to.' },
    { type: 'fill', q: '___ she have to work on Saturday? (auxiliar)', answers: ['Does'], explain: 'Does she have to…?' },
    { type: 'match', pairs: [['rule', 'norma'], ['deadline', 'fecha límite'], ['forbidden', 'prohibido'], ['seat belt', 'cinturón de seguridad']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I must to finish this report."', answers: ['I must finish this report.', 'I must finish this report', 'I have to finish this report.'], explain: 'must + verbo sin to.' },
    { type: 'translate', dir: 'es-en', q: 'No hace falta que imprimas el boleto.', answers: ["You don't have to print the ticket", "You don't need to print the ticket"], explain: "don't have to." },
    { type: 'speak', say: "I have to be at work at eight, but I don't have to wear a uniform.", es: 'Pronuncia "haf-ta".' },
    { type: 'write', q: 'Escribe 4 normas de tu trabajo, casa o centro de estudios: dos con have to / don\'t have to y dos con must / mustn\'t (como en un cartel).', model: "At my office we have to arrive by nine, but we don't have to wear a suit. Staff must wash their cups. Visitors mustn't enter the kitchen.", checklist: ['Usé have to y don\'t have to', 'Usé must y mustn\'t para normas escritas', 'No puse to después de must'] }
  ],
  test: [
    { type: 'mc', q: '"You mustn\'t park here" significa…', options: ['Está prohibido aparcar aquí.', 'No es necesario aparcar aquí.'], answer: 0, explain: 'Prohibición.' },
    { type: 'mc', q: 'La obligación viene del jefe:', options: ['I have to stay late.', 'I must stay late, I want to.'], answer: 0, explain: 'Externa → have to.' },
    { type: 'mc', q: 'Futuro de must:', options: ['will have to', 'will must', 'must will'], answer: 0, explain: 'will have to.' },
    { type: 'mc', q: 'En una pregunta normal se dice…', options: ['Do I have to pay?', 'Have I to pay?', 'Must I to pay?'], answer: 0, explain: 'Do + have to.' },
    { type: 'listen', say: "You don't have to bring anything.", options: ["You don't have to bring anything.", "You mustn't bring anything.", "You don't have to buy anything."], answer: 0, explain: "don't have to bring." },
    { type: 'fill', q: "I've ___ to go now. (informal: tengo que)", answers: ['got'], explain: "I've got to." },
    { type: 'fill', q: "It isn't ___ to print it. (necesario)", answers: ['necessary'], explain: 'necessary.' },
    { type: 'fix', q: 'Corrige: "Last week I must work every day."', answers: ['Last week I had to work every day.', 'Last week I had to work every day'], explain: 'Pasado → had to.' },
    { type: 'translate', dir: 'es-en', q: 'Los visitantes deben registrarse en recepción.', answers: ['Visitors must sign in at reception', 'Visitors have to sign in at reception'], explain: 'Norma escrita → must.' },
    { type: 'order', words: ['all', "I've", 'week', 'to', 'had', 'late', 'work'], answer: "I've had to work late all week", explain: 'Present perfect de have to.' }
  ],
  summary: {
    rules: ['must: obligación propia o norma escrita; have to: externa.', 'Pasado: had to; futuro: will have to.', "mustn't = prohibido; don't have to = no necesario."],
    avoid: ['must to + verbo.', 'musted / will must.', "Confundir mustn't con don't have to."],
    remember: "Si dudas en la conversación, have to casi nunca suena mal."
  },
  sources: [
    { name: 'Wikipedia — English modal verbs (must, have to)', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' },
    { name: 'Wikipedia — English auxiliary verbs', url: 'https://en.wikipedia.org/wiki/English_auxiliary_verbs' }
  ],
  verification: 'Diferencias entre must y have to (ausencia de formas de pasado/futuro de must, have to con do-support, mustn\'t frente a don\'t have to) revisadas con los artículos sobre verbos modales y auxiliares. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
