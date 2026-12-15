export default {
  id: 'A1-008',
  objective: 'Contar tu día de forma ordenada y fluida, uniendo frases con first, then, after that, finally, and, but y before/after.',
  learn: [
    'Conectores de secuencia: first, then, after that, finally.',
    'Cómo unir dos acciones con and y contrastar con but.',
    'before y after + sustantivo: before work, after dinner.',
    'Cómo preguntar por el día de otra persona y reaccionar.'
  ],
  realLife: 'Pasar de frases sueltas ("I get up. I eat. I work.") a un relato fluido es lo que hace que suenes natural. Es la base de la tarea de expresión oral y escrita del examen A1.',
  prereq: ['A1-007 Daily Routines'],
  sections: [
    { type: 'text', title: '1. Ordena tus acciones', html: `
<table class="t"><tr><th>Conector</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>First,</b></td><td>Primero</td><td>First, I make coffee.</td></tr>
<tr><td><b>Then</b></td><td>Luego, después</td><td>Then I take a shower.</td></tr>
<tr><td><b>After that,</b></td><td>Después de eso</td><td>After that, I go to work.</td></tr>
<tr><td><b>Finally,</b></td><td>Por último, al final</td><td>Finally, I go to bed at eleven.</td></tr></table>
<p><b>Puntuación:</b> después de <i>First</i>, <i>After that</i> y <i>Finally</i> se suele poner coma. Después de <i>Then</i> la coma es opcional y se omite a menudo.</p>
<p><b>No abuses de "and then".</b> Una lista de "and then… and then… and then…" suena infantil. Varía: <i>First… Then… After that… Finally…</i></p>` },
    { type: 'grammar', title: '2. Unir y contrastar: and, but, before, after', html: `
<ul><li><b>and</b> une dos acciones: <i>I take a shower <b>and</b> get dressed.</i> Si el sujeto es el mismo, no hace falta repetirlo.</li>
<li><b>but</b> contrasta: <i>I wake up at six, <b>but</b> I get up at seven.</i> Antes de <i>but</i> se suele poner coma.</li>
<li><b>before / after + sustantivo:</b> <i><b>Before</b> work, I go to the gym.</i> (Antes del trabajo…) · <i>I watch TV <b>after</b> dinner.</i> (…después de la cena).</li></ul>
<p><b>¡Cuidado con "after" solo!</b> En español decimos "Después, voy al trabajo". En inglés, <i>after</i> casi siempre necesita algo detrás (<i>after that, after lunch</i>). Para "después" sin nada más, usa <i>then</i> o <i>after that</i>, o el adverbio <i>afterward(s)</i>. "After, I go to work" es un error típico.</p>
<p><b>Expresiones de momentos del día:</b> <i>in the morning</i>, <i>in the afternoon</i>, <i>in the evening</i>, pero <i>at night</i>. Lo verás en detalle en A1-009.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'first', es: 'primero', sounds: 'férst', ipa: 'fɜrst', ex: 'First, I make coffee.', exEs: 'Primero, preparo café.', notes: '/ɜr/ como en work. No digas "firs" sin t.' },
      { en: 'then', es: 'luego, después', sounds: 'den (d suave)', ipa: 'ðɛn', ex: 'Then I check my email.', exEs: 'Luego reviso mi correo.', notes: 'No confundir con than (que, en comparaciones).' },
      { en: 'after that', es: 'después de eso', sounds: 'ÁFter dat', ipa: 'ˈæftər ˈðæt', ex: 'After that, I walk to the office.', exEs: 'Después de eso, camino a la oficina.', notes: 'after siempre con algo detrás.' },
      { en: 'finally', es: 'por último, finalmente', sounds: 'FÁInali', ipa: 'ˈfaɪnəli', ex: 'Finally, I read a book and sleep.', exEs: 'Por último, leo un libro y duermo.', notes: 'Acento en la primera sílaba: FAI-nə-li.' },
      { en: 'before', es: 'antes (de)', sounds: 'bi-FÓR', ipa: 'bɪˈfɔr', ex: 'Before work, I go to the gym.', exEs: 'Antes del trabajo, voy al gimnasio.', notes: 'Acento en la segunda sílaba.' },
      { en: 'after', es: 'después (de)', sounds: 'ÁFter', ipa: 'ˈæftər', ex: 'I watch TV after dinner.', exEs: 'Veo televisión después de la cena.', notes: 'En británico /ˈɑːftə/.' },
      { en: 'make coffee', es: 'preparar café', sounds: 'méik KÓfi', ipa: 'meɪk ˈkɔfi', ex: 'My husband makes coffee for us.', exEs: 'Mi esposo prepara café para nosotros.', notes: 'Se usa make para preparar comida o bebida: make dinner, make tea.' },
      { en: 'check my email', es: 'revisar mi correo', sounds: 'chek mai Ímeil', ipa: 'tʃɛk maɪ ˈimeɪl', ex: 'I check my email at nine.', exEs: 'Reviso mi correo a las nueve.', notes: 'check = revisar, comprobar.' },
      { en: 'busy', es: 'ocupado, ocupada', sounds: 'BÍsi (con z)', ipa: 'ˈbɪzi', ex: 'My mornings are very busy.', exEs: 'Mis mañanas son muy ocupadas.', notes: 'La u suena /ɪ/ y la s suena /z/.' },
      { en: 'relax', es: 'relajarse, descansar', sounds: 'ri-LÁKS', ipa: 'rɪˈlæks', ex: 'I relax in the evening.', exEs: 'Me relajo por la tarde-noche.', notes: 'Sin pronombre reflexivo: I relax (no "I relax me").' }
    ] },
    { type: 'pron', title: '4. Ritmo de un relato', html: `<p>Haz una pequeña pausa después de cada conector, como si fuera una coma. Esto da estructura a tu relato y te da tiempo de pensar la siguiente frase.</p>`,
      items: [{ en: 'First, I make coffee.', ipa: 'ˈfɜrst | aɪ ˈmeɪk ˈkɔfi' }, { en: 'Then I check my email.', ipa: 'ˈðɛn aɪ ˈtʃɛk maɪ ˈimeɪl' }, { en: 'After that, I go to work.', ipa: 'ˈæftər ˈðæt | aɪ ˈɡoʊ tə ˈwɜrk' }, { en: 'Finally, I relax.', ipa: 'ˈfaɪnəli | aɪ rɪˈlæks' }] },
    { type: 'secrets', items: [
      { t: 'La regla de las tres frases', d: 'Para responder "How is your day?" con naturalidad: una frase de la mañana, una del trabajo/estudio y una de la noche. Tres frases bien conectadas valen más que diez sueltas.' },
      { t: '"After" no viaja solo', d: 'El error "After, I…" es tan común que los profesores lo reconocen al instante. Cambia mentalmente "después" por then.' },
      { t: 'Reaccionar también cuenta', d: 'Cuando alguien te cuenta su día, reacciona: Wow, that\'s early! / Sounds busy! / That\'s nice. Es parte de la conversación real.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: tu día entre semana', lines: [
      { who: 'Sarah', en: 'Tell me about your day. Is it busy?', es: 'Cuéntame de tu día. ¿Es ocupado?' },
      { who: 'You', en: 'Very busy! First, I make coffee and check my email.', es: '¡Muy ocupado! Primero, preparo café y reviso mi correo.' },
      { who: 'You', en: 'Then I take the bus to work. I work from nine to six.', es: 'Luego tomo el bus al trabajo. Trabajo de nueve a seis.' },
      { who: 'Sarah', en: 'And after work?', es: '¿Y después del trabajo?' },
      { who: 'You', en: 'After that, I go to the gym, but only on Mondays and Wednesdays.', es: 'Después de eso, voy al gimnasio, pero solo los lunes y miércoles.' },
      { who: 'You', en: 'Finally, I have dinner and relax.', es: 'Por último, ceno y descanso.' },
      { who: 'Sarah', en: 'Sounds busy, but nice!', es: '¡Suena ocupado, pero bonito!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['After, I go to work.', 'After that, I go to work.', 'After of that, I go to work.'], answer: 1, explain: 'after necesita algo detrás: after that.' },
    { type: 'mc', q: 'I wake up at six, ___ I get up at seven.', options: ['and', 'but', 'then'], answer: 1, explain: 'Contraste → but.' },
    { type: 'mc', q: '___ work, I go to the gym. (antes del)', options: ['Before', 'Then', 'First'], answer: 0, explain: 'before + sustantivo.' },
    { type: 'fill', q: 'I watch TV ___ dinner. (después de la)', answers: ['after'], explain: 'after dinner.' },
    { type: 'fill', q: '___, I go to bed. (por último)', answers: ['Finally', 'finally'], explain: 'Finally.' },
    { type: 'order', words: ['coffee', 'First', 'make', 'I'], answer: 'First I make coffee', alts: ['First, I make coffee'], explain: 'Conector + sujeto + verbo.' },
    { type: 'match', pairs: [['first', 'primero'], ['then', 'luego'], ['after that', 'después de eso'], ['finally', 'por último']], explain: 'Conectores de secuencia.' },
    { type: 'fix', q: 'Corrige: "I relax me in the evening."', answers: ['I relax in the evening', 'I relax in the evening.'], explain: 'relax sin pronombre reflexivo.' },
    { type: 'translate', dir: 'es-en', q: 'Primero, preparo café.', answers: ['First, I make coffee', 'First I make coffee'], explain: 'make coffee.' },
    { type: 'speak', say: 'First, I make coffee. Then I take the bus to work. After that, I go to the gym. Finally, I relax.', es: 'Primero, preparo café. Luego tomo el bus al trabajo. Después de eso, voy al gimnasio. Por último, descanso.' }
  ],
  test: [
    { type: 'mc', q: '¿Qué conector va al final de un relato?', options: ['First', 'Then', 'Finally'], answer: 2, explain: 'Finally = por último.' },
    { type: 'mc', q: 'I have breakfast ___ I go to work.', options: ['and then', 'after', 'finally'], answer: 0, explain: 'and then une dos acciones en orden.' },
    { type: 'mc', q: 'She reads a book ___ dinner.', options: ['after', 'then', 'after that'], answer: 0, explain: 'after + sustantivo.' },
    { type: 'mc', q: '"Después, ceno." = ', options: ['After, I have dinner.', 'Then I have dinner.', 'After I have dinner.'], answer: 1, explain: 'Sin nada detrás, usa then.' },
    { type: 'mc', q: 'I like my job, ___ it is very busy.', options: ['and', 'but', 'first'], answer: 1, explain: 'Contraste: but.' },
    { type: 'fill', q: 'I go to the gym ___ work. (antes del)', answers: ['before'], explain: 'before work.' },
    { type: 'fill', q: 'My husband ___ (make) coffee every morning.', answers: ['makes'], explain: 'he makes.' },
    { type: 'fix', q: 'Corrige: "After, she checks her email."', answers: ['After that, she checks her email', 'Then she checks her email', 'Then, she checks her email', 'After that she checks her email'], explain: 'After that o Then.' },
    { type: 'translate', dir: 'es-en', q: 'Veo televisión después de la cena.', answers: ['I watch TV after dinner', 'I watch television after dinner'], explain: 'after dinner, sin artículo.' },
    { type: 'translate', dir: 'en-es', q: 'Before work, I go to the gym.', answers: ['Antes del trabajo, voy al gimnasio', 'Antes del trabajo voy al gimnasio', 'Antes de trabajar, voy al gimnasio', 'Antes de trabajar voy al gimnasio'], explain: 'before work = antes del trabajo.' },
    { type: 'write', q: 'Escribe 5 o 6 frases sobre tu día usando First, Then, After that y Finally.', model: 'First, I make coffee and check my email. Then I take a shower and get dressed. I go to work at eight. After that, I have lunch with my friends. Finally, I get home at seven, have dinner and relax.', checklist: ['¿Usaste los cuatro conectores?', '¿Pusiste coma después de First, After that y Finally?', '¿Evitaste "After," solo?', '¿Escribiste el sujeto en cada frase?'] }
  ],
  summary: {
    rules: ['Secuencia: First, → Then → After that, → Finally,', 'and une, but contrasta.', 'before/after + sustantivo: before work, after dinner.', 'Para "después" solo: then o after that.'],
    avoid: ['"After, I go…".', 'Repetir "and then" sin parar.', '"I relax me".'],
    remember: 'Un relato con conectores suena a nivel A1 sólido.'
  },
  sources: [
    { name: 'Cambridge Dictionary — after, afterwards', url: 'https://dictionary.cambridge.org/grammar/british-grammar/after-afterwards' },
    { name: 'British Council LearnEnglish — Sequencing words (writing)', url: 'https://learnenglish.britishcouncil.org/skills/writing' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Uso de after/afterwards contrastado con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
