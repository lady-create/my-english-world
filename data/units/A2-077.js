export default {
  id: 'A2-077',
  objective: 'Usar conectores temporales que suelen confundirse: during / while / for, until / by, later, meanwhile, in the end y at the end.',
  learn: [
    'during + sustantivo (during the movie); while + oración (while I was cooking); for + cantidad de tiempo (for two hours).',
    'until = hasta (acción continua); by = a más tardar (fecha límite).',
    'later = más tarde; meanwhile = mientras tanto.',
    'in the end = al final (finalmente); at the end of = al final de (lugar/momento).'
  ],
  realLife: 'Para contar historias con precisión, entender plazos en el trabajo ("Send it by Friday") y organizar planes ("I\'ll wait until six").',
  prereq: ['A2-013 First, Then, After That', 'A2-012 When and While', 'A2-075 When, Before, After'],
  sections: [
    { type: 'grammar', title: '1. During, while, for', html: `
<p>Los tres se traducen a veces como "durante", pero funcionan diferente:</p>
<table class="t"><tr><th>Conector</th><th>Va con…</th><th>Ejemplo</th></tr>
<tr><td><b>during</b></td><td>un sustantivo (¿cuándo?)</td><td>I fell asleep <b>during the movie</b>.</td></tr>
<tr><td><b>while</b></td><td>sujeto + verbo</td><td>I fell asleep <b>while I was watching</b> the movie.</td></tr>
<tr><td><b>for</b></td><td>una cantidad de tiempo (¿cuánto?)</td><td>I slept <b>for two hours</b>.</td></tr></table>
<p>❌ <i>during two hours</i> → ✓ <i>for two hours</i> &nbsp; ❌ <i>during I was cooking</i> → ✓ <i>while I was cooking</i></p>` },
    { type: 'grammar', title: '2. Until / by y más conectores', html: `
<div class="card inner"><p><b>until</b> (hasta): la acción <b>continúa</b> hasta ese momento. <i>I'll wait <b>until</b> six.</i> (espero todo el tiempo)</p>
<p><b>by</b> (a más tardar, para): <b>fecha límite</b>; la acción ocurre en algún momento antes. <i>Please send the report <b>by</b> Friday.</i></p></div>
<table class="t"><tr><th>Conector</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>later</b></td><td>más tarde, después</td><td>I'm busy now. I'll call you <b>later</b>.</td></tr>
<tr><td><b>meanwhile</b></td><td>mientras tanto</td><td>I cooked dinner. <b>Meanwhile</b>, my husband set the table.</td></tr>
<tr><td><b>in the end</b></td><td>al final, finalmente</td><td>We looked everywhere. <b>In the end</b>, we found the keys.</td></tr>
<tr><td><b>at the end of</b></td><td>al final de (algo)</td><td>The bathroom is <b>at the end of</b> the hall. / <b>at the end of</b> the month</td></tr>
<tr><td><b>eventually</b></td><td>finalmente (después de mucho)</td><td>The bus <b>eventually</b> arrived.</td></tr></table>
<p>⚠️ <b>eventually</b> NO significa "eventualmente" (a veces). Es un falso amigo.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'during', es: 'durante', sounds: 'DÚ-ring', ipa: 'ˈdʊrɪŋ', ex: 'My phone rang during the meeting.', exEs: 'Mi celular sonó durante la reunión.', notes: '+ sustantivo.' },
      { en: 'while', es: 'mientras', sounds: 'UÁIL', ipa: 'ˈwaɪl', ex: 'I listen to podcasts while I cook.', exEs: 'Escucho podcasts mientras cocino.', notes: '+ oración.' },
      { en: 'for (two hours)', es: 'durante (dos horas)', sounds: 'for tu ÁU-ers', ipa: 'fər ˈtu ˈaʊərz', ex: 'We talked for two hours.', exEs: 'Hablamos durante dos horas.', notes: '¿Cuánto tiempo?' },
      { en: 'until', es: 'hasta', sounds: 'an-TÍL', ipa: 'ənˈtɪl', ex: 'The store is open until nine.', exEs: 'La tienda está abierta hasta las nueve.', notes: 'Informal: till.' },
      { en: 'by', es: 'para, a más tardar', sounds: 'BÁI', ipa: 'ˈbaɪ', ex: 'I need the answer by Monday.', exEs: 'Necesito la respuesta para el lunes.', notes: 'Plazo.' },
      { en: 'deadline', es: 'fecha límite', sounds: 'DÉD-lain', ipa: 'ˈdɛdˌlaɪn', ex: 'The deadline is Friday.', exEs: 'La fecha límite es el viernes.', notes: '' },
      { en: 'later', es: 'más tarde', sounds: 'LÉI-rer', ipa: 'ˈleɪtər', ex: 'See you later!', exEs: '¡Hasta luego!', notes: '' },
      { en: 'meanwhile', es: 'mientras tanto', sounds: 'MÍIN-uail', ipa: 'ˈminˌwaɪl', ex: 'Meanwhile, the kids were playing.', exEs: 'Mientras tanto, los niños jugaban.', notes: '' },
      { en: 'in the end', es: 'al final, finalmente', sounds: 'in di ÉND', ipa: 'ɪn ði ˈɛnd', ex: 'In the end, we stayed home.', exEs: 'Al final, nos quedamos en casa.', notes: '' },
      { en: 'at the end of', es: 'al final de', sounds: 'at di ÉND ov', ipa: 'ət ði ˈɛnd əv', ex: 'I get paid at the end of the month.', exEs: 'Me pagan a fin de mes.', notes: '' },
      { en: 'eventually', es: 'finalmente, con el tiempo', sounds: 'i-VÉN-chu-a-li', ipa: 'ɪˈvɛntʃuəli', ex: 'She eventually found a job.', exEs: 'Con el tiempo, encontró trabajo.', notes: '¡Falso amigo!' },
      { en: 'fall asleep', es: 'quedarse dormido', sounds: 'fol a-SLÍIP', ipa: 'ˈfɔl əˈslip', ex: 'I fell asleep during the movie.', exEs: 'Me quedé dormida durante la película.', notes: 'Pasado: fell.' }
    ] },
    { type: 'pron', title: '4. Acentos que importan', html: `<p><b>until</b> /ənˈtɪl/ se acentúa en la segunda sílaba; <b>during</b> /ˈdʊrɪŋ/ en la primera. <b>eventually</b> tiene el acento en <b>VEN</b>.</p>`,
      items: [{ en: 'until', ipa: 'ənˈtɪl' }, { en: 'during', ipa: 'ˈdʊrɪŋ' }, { en: 'eventually', ipa: 'ɪˈvɛntʃuəli' }, { en: 'meanwhile', ipa: 'ˈminˌwaɪl' }] },
    { type: 'secrets', items: [
      { t: 'Eventually, el falso amigo', d: '"Eventualmente" en español es "possibly / occasionally". En inglés, eventually = al final, después de mucho tiempo o esfuerzo.' },
      { t: 'Plazos de trabajo', d: '"By Friday" = a más tardar el viernes (puede ser antes). "Until Friday" = todo el tiempo hasta el viernes. ¡Confundirlos en un correo causa problemas!' },
      { t: 'Prueba de la pregunta', d: '¿Cuánto tiempo? → for. ¿Cuándo? → during + sustantivo. ¿Mientras qué pasaba? → while + oración.' },
      { t: 'In the end vs. at the end', d: 'In the end = finalmente (resultado de una historia). At the end of = al final de algo concreto (del pasillo, de la película, del mes).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un día complicado', lines: [
      { who: 'Friend', en: 'How was your day?', es: '¿Qué tal tu día?' },
      { who: 'You', en: "Long! My boss needed a report by noon, so I worked without a break until twelve.", es: '¡Largo! Mi jefe necesitaba un informe para el mediodía, así que trabajé sin parar hasta las doce.' },
      { who: 'Friend', en: 'Wow. And after that?', es: 'Guau. ¿Y después?' },
      { who: 'You', en: "I had a meeting for three hours. My phone rang during the meeting, and meanwhile, my coffee got cold!", es: 'Tuve una reunión de tres horas. Mi celular sonó durante la reunión y, mientras tanto, ¡se me enfrió el café!' },
      { who: 'Friend', en: 'Poor you! Did you finish everything?', es: '¡Pobre! ¿Terminaste todo?' },
      { who: 'You', en: "Eventually, yes. In the end, it was a good day. I'll tell you more later.", es: 'Al final, sí. Después de todo, fue un buen día. Te cuento más luego.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I slept ___ two hours.', options: ['during', 'for', 'while'], answer: 1, explain: 'Cantidad de tiempo: for.' },
    { type: 'mc', q: 'My phone rang ___ the meeting.', options: ['during', 'while', 'for'], answer: 0, explain: 'during + sustantivo.' },
    { type: 'mc', q: 'I listen to podcasts ___ I cook.', options: ['during', 'while'], answer: 1, explain: 'while + oración.' },
    { type: 'fill', q: 'Please send the report ___ Friday. (a más tardar)', answers: ['by'], explain: 'Plazo: by.' },
    { type: 'fill', q: "I'll wait ___ six. (hasta)", answers: ['until', 'till'], explain: 'Acción continua: until.' },
    { type: 'fill', q: 'I get paid at the ___ of the month.', answers: ['end'], explain: 'at the end of.' },
    { type: 'match', pairs: [['meanwhile', 'mientras tanto'], ['eventually', 'finalmente, con el tiempo'], ['deadline', 'fecha límite'], ['fall asleep', 'quedarse dormido']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "We talked during two hours."', answers: ['We talked for two hours.', 'We talked for two hours'], explain: 'for + cantidad de tiempo.' },
    { type: 'translate', dir: 'es-en', q: 'La tienda está abierta hasta las nueve.', answers: ['The store is open until nine', 'The shop is open until nine', 'The store is open till nine', 'The store is open until 9'], explain: 'until.' },
    { type: 'write', q: 'Cuenta un día ocupado (4 oraciones) con for, during, until y in the end.', model: 'Yesterday I studied for three hours. During the afternoon, I cleaned the house. I worked until ten at night. In the end, I was tired but happy.', checklist: ['for + cantidad de tiempo', 'during + sustantivo', 'until o by bien usados', 'In the end, con coma'] }
  ],
  test: [
    { type: 'mc', q: 'I fell asleep ___ I was watching the movie.', options: ['during', 'while', 'for'], answer: 1, explain: 'while + oración.' },
    { type: 'mc', q: '"I need it by Monday" significa…', options: ['Lo necesito todo el tiempo hasta el lunes.', 'Lo necesito a más tardar el lunes.'], answer: 1, explain: 'by = plazo.' },
    { type: 'mc', q: '"Eventually" significa…', options: ['a veces', 'finalmente, después de un tiempo', 'eventualmente, quizás'], answer: 1, explain: 'Falso amigo.' },
    { type: 'mc', q: 'The bathroom is ___ the hall.', options: ['in the end of', 'at the end of'], answer: 1, explain: 'at the end of.' },
    { type: 'listen', say: "I'll wait until six.", options: ["I'll wait until six.", "I'll wait by six.", "I'll wait for six."], answer: 0, explain: 'until.' },
    { type: 'fill', q: 'We lived in Cusco ___ five years.', answers: ['for'], explain: 'for.' },
    { type: 'fill', q: 'I cooked dinner. ___, my husband set the table. (mientras tanto)', answers: ['Meanwhile', 'meanwhile'], explain: 'Meanwhile.' },
    { type: 'fix', q: 'Corrige: "During I was cooking, the phone rang."', answers: ['While I was cooking, the phone rang.', 'While I was cooking the phone rang'], explain: 'while + oración.' },
    { type: 'translate', dir: 'es-en', q: 'Al final, nos quedamos en casa.', answers: ['In the end, we stayed home', 'In the end we stayed home', 'In the end, we stayed at home', 'In the end we stayed at home'], explain: 'In the end.' },
    { type: 'order', words: ['the', 'fell', 'during', 'I', 'movie', 'asleep'], answer: 'I fell asleep during the movie', explain: 'during + sustantivo.' }
  ],
  summary: {
    rules: ['during + sustantivo; while + oración; for + cantidad de tiempo.', 'until = hasta (continuo); by = a más tardar.', 'later, meanwhile, eventually = al final.', 'in the end (finalmente) / at the end of (al final de).'],
    avoid: ['"during two hours".', '"during I was…".', 'eventually = eventualmente.'],
    remember: '¿Cuánto? for. ¿Cuándo? during. ¿Mientras qué? while.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — eventually', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/eventually' },
    { name: 'Oxford Learner\'s Dictionaries — until', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/until' }
  ],
  verification: 'Contrastes during/while/for, until/by e in the end/at the end revisados con el diccionario Oxford; falso amigo eventually comprobado en su definición. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
