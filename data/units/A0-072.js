export default {
  id: 'A0-072',
  objective: 'Preguntar por lugar (Where) y tiempo (When, What time) con TO BE, y responder con las preposiciones in / on / at.',
  learn: ['Where is / Where are…?', 'When is…? para fechas y eventos.', 'What time is…? para horas.', 'Repaso: in (mes, año, ciudad) · on (día, fecha, calle) · at (hora, lugar concreto).'],
  realLife: '"Where\'s the station?", "When is your birthday?", "What time is the meeting?" son preguntas que usarás todos los días.',
  prereq: ['A0-071 What and Who'],
  sections: [
    { type: 'grammar', title: '1. Where', html: `
<ul><li><b>Where is</b> the bank? — It's <b>on</b> Main Street. / It's <b>next to</b> the hotel.</li>
<li><b>Where are</b> my keys? — They're <b>in</b> your bag.</li>
<li><b>Where are you?</b> — I'm <b>at</b> home / <b>at</b> work / <b>in</b> the car.</li></ul>` },
    { type: 'grammar', title: '2. When y What time', html: `
<ul><li><b>When is</b> your birthday? — It's <b>in</b> July. / It's <b>on</b> July 28th.</li>
<li><b>When is</b> the party? — It's <b>on</b> Saturday.</li>
<li><b>What time is</b> the class? — It's <b>at</b> 7 p.m.</li></ul>
<table class="t"><tr><th>in</th><th>on</th><th>at</th></tr>
<tr><td>meses, años, estaciones, ciudades, países: in May, in 2026, in Lima</td><td>días, fechas, calles: on Monday, on May 5th, on Main Street</td><td>horas, lugares concretos: at 7, at home, at work, at the station</td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'where', es: 'dónde', sounds: 'uer', ipa: 'wɛr', ex: 'Where is the station?', exEs: '¿Dónde está la estación?', notes: 'Suena igual que wear.' },
      { en: 'when', es: 'cuándo', sounds: 'uen', ipa: 'wɛn', ex: 'When is the party?', exEs: '¿Cuándo es la fiesta?', notes: '' },
      { en: 'what time', es: 'a qué hora / qué hora', sounds: 'uat TÁIM', ipa: 'ˌwʌt ˈtaɪm', ex: 'What time is the movie?', exEs: '¿A qué hora es la película?', notes: '' },
      { en: 'station', es: 'estación', sounds: 'STÉI-shon', ipa: 'ˈsteɪʃən', ex: 'at the station', exEs: 'en la estación', notes: '' },
      { en: 'meeting', es: 'reunión', sounds: 'MÍI-ding', ipa: 'ˈmitɪŋ', ex: 'The meeting is at 10.', exEs: 'La reunión es a las 10.', notes: '' },
      { en: 'party', es: 'fiesta', sounds: 'PÁR-di', ipa: 'ˈpɑrti', ex: 'The party is on Friday.', exEs: 'La fiesta es el viernes.', notes: '' },
      { en: 'street', es: 'calle', sounds: 'striit', ipa: 'strit', ex: 'on Main Street', exEs: 'en Main Street', notes: 'Sin e inicial.' },
      { en: 'at work', es: 'en el trabajo', sounds: 'at UÉRK', ipa: 'ət ˈwərk', ex: "I'm at work.", exEs: 'Estoy en el trabajo.', notes: '' }
    ] },
    { type: 'pron', title: '4. where / wear / were', html: `<p><b>where</b> y <b>wear</b> (llevar puesto) suenan igual: /wɛr/. <b>were</b> (pasado de are) suena /wər/.</p>`,
      items: [{ en: 'where', ipa: 'wɛr' }, { en: 'when', ipa: 'wɛn' }, { en: 'Where are you?', ipa: 'ˌwɛr ər ˈju' }] },
    { type: 'secrets', items: [
      { t: 'Where are you at?', d: 'Oirás "Where are you at?" en EE. UU. informal. En inglés estándar: Where are you?' },
      { t: 'at night / in the morning', d: 'Excepción a memorizar: in the morning/afternoon/evening, pero at night.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: organizando', lines: [
      { who: 'Mia', en: 'When is the meeting?', es: '¿Cuándo es la reunión?' },
      { who: 'Jordan', en: "It's on Thursday.", es: 'Es el jueves.' },
      { who: 'Mia', en: 'What time is it?', es: '¿A qué hora?' },
      { who: 'Jordan', en: "At ten. It's in the big room, next to the kitchen.", es: 'A las diez. Es en la sala grande, al lado de la cocina.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"¿Dónde está la estación?" →', options: ['Where is the station?', 'When is the station?', 'Where the station is?'], answer: 0, explain: 'Where is…?' },
    { type: 'mc', q: 'The party is ___ Saturday.', options: ['in', 'on', 'at'], answer: 1, explain: 'on + día.' },
    { type: 'mc', q: 'The class is ___ 7 p.m.', options: ['in', 'on', 'at'], answer: 2, explain: 'at + hora.' },
    { type: 'match', pairs: [['in', 'July'], ['on', 'Monday'], ['at', '9 a.m.']], explain: 'Preposiciones de tiempo y lugar.' },
    { type: 'listen', say: 'When is your birthday?', options: ['When is your birthday?', 'Where is your birthday?', 'What is your birthday?'], answer: 0, explain: 'When.' },
    { type: 'fill', q: '___ time is the movie?', answers: ['What'], explain: 'What time.' },
    { type: 'speak', say: 'Where are you? I am at work.', es: '¿Dónde estás? Estoy en el trabajo.' }
  ],
  test: [
    { type: 'mc', q: 'My birthday is ___ March.', options: ['in', 'on', 'at'], answer: 0, explain: 'in + mes.' },
    { type: 'mc', q: 'I live ___ Lima.', options: ['in', 'on', 'at'], answer: 0, explain: 'in + ciudad.' },
    { type: 'mc', q: "I'm ___ home.", options: ['in', 'on', 'at'], answer: 2, explain: 'at home.' },
    { type: 'mc', q: 'The bank is ___ Main Street.', options: ['in', 'on', 'at'], answer: 1, explain: 'on + calle (EE. UU.).' },
    { type: 'mc', q: '___ is the meeting? — On Friday.', options: ['Where', 'When', 'Who'], answer: 1, explain: 'When.' },
    { type: 'listen', say: 'Where are my keys?', options: ['Where are my keys?', 'Were my keys?', 'Where are my kids?'], answer: 0, explain: 'keys.' },
    { type: 'listen', say: 'at night', options: ['at night', 'in night', 'on night'], answer: 0, explain: 'at night.' },
    { type: 'fill', q: 'Where ___ the bathroom?', answers: ['is'], explain: 'is.' },
    { type: 'translate', dir: 'es-en', q: '¿A qué hora es la clase?', answers: ['What time is the class?', 'What time is class?', 'What time is the class'], explain: 'What time is…?' },
    { type: 'translate', dir: 'es-en', q: 'La reunión es el lunes.', answers: ['The meeting is on Monday', 'The meeting is on Monday.', "The meeting's on Monday."], explain: 'on Monday.' }
  ],
  summary: { rules: ['Where / When / What time + is/are + sujeto?', 'in: mes, año, ciudad · on: día, fecha, calle · at: hora, lugar concreto.'], avoid: ['"in Monday", "on 7 p.m.".', '"Where the bank is?".'], remember: 'at night, pero in the morning.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Usos de preposiciones estándar (simplificados para A0). Transcripciones pendientes de contraste palabra por palabra.'
};
