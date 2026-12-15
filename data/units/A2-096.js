export default {
  id: 'A2-096',
  objective: 'Detectar y corregir los errores más frecuentes de hispanohablantes en el nivel A2: verbos en pasado, preposiciones, sustantivos incontables, falsos amigos y pares de verbos confusos (say/tell, make/do, borrow/lend).',
  learn: [
    'Pasado: Did you go? (no ✗ Did you went?) / I didn\'t see (no ✗ I didn\'t saw).',
    'Incontables: information, advice, news, luggage, furniture → sin -s y con verbo en singular.',
    'Preposiciones: arrive in / at (no to), depend on, married to, listen to, discuss (sin about).',
    'Pares confusos: say / tell, make / do, borrow / lend, remember / remind.'
  ],
  realLife: 'Corregir estos errores hace que tu inglés suene mucho más natural en correos, entrevistas y conversaciones, porque son justo los que un nativo nota primero.',
  prereq: ['A1-096 Common Mistakes A1', 'A2-007 Didn\'t: Negative', 'A2-008 Did: Questions'],
  sections: [
    { type: 'grammar', title: '1. Verbos y tiempos', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th><th>Por qué</th></tr>
<tr><td>Did you <b>went</b>?</td><td>Did you <b>go</b>?</td><td>did + verbo base</td></tr>
<tr><td>I didn't <b>saw</b> it.</td><td>I didn't <b>see</b> it.</td><td>didn't + verbo base</td></tr>
<tr><td>I <b>am agree</b>.</td><td>I <b>agree</b>.</td><td>agree es verbo</td></tr>
<tr><td>I <b>have</b> 25 years.</td><td>I'<b>m</b> 25.</td><td>edad con be</td></tr>
<tr><td>I live here <b>since</b> two years.</td><td>I've lived here <b>for</b> two years.</td><td>for + periodo; Present Perfect</td></tr>
<tr><td>I enjoy <b>to cook</b>.</td><td>I enjoy <b>cooking</b>.</td><td>enjoy + -ing</td></tr>
<tr><td>When I <b>will</b> arrive…</td><td>When I <b>arrive</b>…</td><td>when + presente</td></tr>
<tr><td>I'm <b>boring</b>. (= me aburro)</td><td>I'm <b>bored</b>.</td><td>-ed = sentimiento</td></tr></table>` },
    { type: 'grammar', title: '2. Palabras y preposiciones', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td>some <b>informations</b> / <b>advices</b></td><td>some <b>information</b> / <b>advice</b> (a piece of advice)</td></tr>
<tr><td>The <b>news are</b> bad.</td><td>The <b>news is</b> bad.</td></tr>
<tr><td><b>People is</b> friendly.</td><td><b>People are</b> friendly.</td></tr>
<tr><td>I <b>arrived to</b> Lima.</td><td>I <b>arrived in</b> Lima. / <b>at</b> the airport.</td></tr>
<tr><td>It <b>depends of</b> the price.</td><td>It <b>depends on</b> the price.</td></tr>
<tr><td>She's <b>married with</b> Juan.</td><td>She's <b>married to</b> Juan.</td></tr>
<tr><td>I <b>listen music</b>.</td><td>I <b>listen to</b> music.</td></tr>
<tr><td>We <b>discussed about</b> it.</td><td>We <b>discussed</b> it.</td></tr>
<tr><td><b>Explain me</b> this.</td><td><b>Explain</b> this <b>to me</b>.</td></tr></table>
<div class="card inner"><p><b>Pares confusos</b></p>
<p><b>say</b> something / <b>tell</b> someone something — <i>He <b>told me</b> the truth. He <b>said</b> it was late.</i></p>
<p><b>make</b> (crear, producir): make a cake, a mistake, a decision, money — <b>do</b> (actividad, tarea): do homework, exercise, the dishes, a favor</p>
<p><b>borrow</b> (pedir prestado) / <b>lend</b> (prestar) — <i>Can I <b>borrow</b> your pen? Can you <b>lend</b> me your pen?</i></p>
<p><b>remember</b> (recordar tú) / <b>remind</b> (recordarle a alguien) — <i><b>Remind</b> me to call her.</i></p></div>` },
    { type: 'vocab', title: '3. Falsos amigos A2', items: [
      { en: 'actually', es: 'en realidad (no "actualmente")', sounds: 'ÆK-chua-li', ipa: 'ˈæktʃuəli', ex: "Actually, I'm from Cusco.", exEs: 'En realidad, soy de Cusco.', notes: 'actualmente = currently.' },
      { en: 'realize', es: 'darse cuenta (no "realizar")', sounds: 'RÍI-a-lais', ipa: 'ˈriəˌlaɪz', ex: 'I realized I was wrong.', exEs: 'Me di cuenta de que estaba equivocada.', notes: '' },
      { en: 'embarrassed', es: 'avergonzado (no "embarazada")', sounds: 'em-BÉ-rost', ipa: 'ɪmˈbɛrəst', ex: 'I was so embarrassed!', exEs: '¡Qué vergüenza me dio!', notes: 'embarazada = pregnant.' },
      { en: 'eventually', es: 'finalmente (no "eventualmente")', sounds: 'i-VÉN-chu-a-li', ipa: 'ɪˈvɛntʃuəli', ex: 'Eventually, we found it.', exEs: 'Al final, lo encontramos.', notes: '' },
      { en: 'library', es: 'biblioteca (no "librería")', sounds: 'LÁI-bre-ri', ipa: 'ˈlaɪˌbrɛri', ex: 'I study at the library.', exEs: 'Estudio en la biblioteca.', notes: 'librería = bookstore.' },
      { en: 'career', es: 'carrera profesional (trayectoria)', sounds: 'ka-RÍR', ipa: 'kəˈrɪr', ex: 'She has a great career in medicine.', exEs: 'Tiene una gran trayectoria en medicina.', notes: 'carrera universitaria = degree / major.' },
      { en: 'assist', es: 'ayudar (no "asistir a")', sounds: 'a-SÍST', ipa: 'əˈsɪst', ex: 'Can I assist you?', exEs: '¿La puedo ayudar?', notes: 'asistir a = attend.' },
      { en: 'attend', es: 'asistir a', sounds: 'a-TÉND', ipa: 'əˈtɛnd', ex: 'I attended the meeting.', exEs: 'Asistí a la reunión.', notes: '' },
      { en: 'borrow', es: 'pedir prestado', sounds: 'BÁ-rou', ipa: 'ˈbɑroʊ', ex: 'Can I borrow your umbrella?', exEs: '¿Me prestas tu paraguas?', notes: 'Yo recibo.' },
      { en: 'lend', es: 'prestar', sounds: 'LÉND', ipa: 'ˈlɛnd', ex: 'I lent her my book.', exEs: 'Le presté mi libro.', notes: 'Pasado: lent.' },
      { en: 'remind', es: 'recordarle a alguien', sounds: 'ri-MÁIND', ipa: 'rɪˈmaɪnd', ex: 'Remind me to buy milk.', exEs: 'Recuérdame comprar leche.', notes: '' },
      { en: 'advice', es: 'consejo(s) — incontable', sounds: 'ad-VÁIS', ipa: 'ədˈvaɪs', ex: 'Can you give me some advice?', exEs: '¿Me das algún consejo?', notes: 'a piece of advice.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Tu lista personal', d: 'Anota en una libreta (o en la sección de errores de la app) los 5 errores que más repites. Repasar SOLO esos es más útil que estudiar todo de nuevo.' },
      { t: 'Did = el pasado ya está', d: 'Cuando usas did o didn\'t, el pasado "ya está" en el auxiliar. El verbo principal vuelve a su forma base: Did you see? / I didn\'t go.' },
      { t: 'Borrow vs. lend', d: 'Truco: borrow = yo recibo (I borrow from you). Lend = yo doy (I lend to you). "¿Me prestas…?" = Can I borrow…? o Can you lend me…?' },
      { t: 'Make vs. do', d: 'make = el resultado es algo nuevo (a cake, a plan, noise). do = una tarea o actividad (homework, the dishes, sports). Las excepciones se aprenden como bloques: make a mistake, do me a favor.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: un amigo te corrige con cariño', lines: [
      { who: 'You', en: 'Yesterday I arrived to the office late and my boss said me…', es: 'Ayer llegué tarde a la oficina y mi jefe me dijo…' },
      { who: 'Mike', en: 'Small thing: "I arrived at the office" and "my boss told me".', es: 'Un detalle: "I arrived at the office" y "my boss told me".' },
      { who: 'You', en: 'Oh, right! My boss told me to come earlier. Can you lend me your alarm clock?', es: '¡Ah, cierto! Mi jefe me dijo que llegara más temprano. ¿Me prestas tu despertador?' },
      { who: 'Mike', en: 'Ha! Perfect sentence. Sure, you can borrow it.', es: '¡Ja! Oración perfecta. Claro, te lo presto.' },
      { who: 'You', en: 'Thanks. Remind me to give it back on Friday!', es: '¡Gracias! ¡Recuérdame devolvértelo el viernes!' }
    ] }
  ],
  practice: [
    { type: 'fix', q: 'Corrige: "Did you went to the party?"', answers: ['Did you go to the party?', 'Did you go to the party'], explain: 'did + base.' },
    { type: 'fix', q: 'Corrige: "Can you give me some advices?"', answers: ['Can you give me some advice?', 'Can you give me some advice'], explain: 'advice incontable.' },
    { type: 'fix', q: 'Corrige: "It depends of the weather."', answers: ['It depends on the weather.', 'It depends on the weather'], explain: 'depend on.' },
    { type: 'mc', q: '"¿Me prestas tu lapicero?":', options: ['Can I lend your pen?', 'Can I borrow your pen?', 'Can you borrow me your pen?'], answer: 1, explain: 'borrow = pedir prestado.' },
    { type: 'mc', q: 'He ___ me the truth.', options: ['said', 'told'], answer: 1, explain: 'tell + persona.' },
    { type: 'mc', q: 'I ___ a mistake.', options: ['made', 'did'], answer: 0, explain: 'make a mistake.' },
    { type: 'fill', q: 'She\'s married ___ a doctor.', answers: ['to'], explain: 'married to.' },
    { type: 'fill', q: 'I listen ___ music every day.', answers: ['to'], explain: 'listen to.' },
    { type: 'match', pairs: [['library', 'biblioteca'], ['actually', 'en realidad'], ['attend', 'asistir a'], ['career', 'trayectoria profesional']], explain: 'Falsos amigos.' },
    { type: 'translate', dir: 'es-en', q: 'Recuérdame comprar leche.', answers: ['Remind me to buy milk', 'Remind me to buy milk.', 'Remind me to buy some milk'], explain: 'remind + persona + to.' }
  ],
  test: [
    { type: 'fix', q: 'Corrige: "I didn\'t saw the message."', answers: ["I didn't see the message.", 'I did not see the message.', "I didn't see the message"], explain: "didn't + base." },
    { type: 'fix', q: 'Corrige: "The people is very friendly here."', answers: ['The people are very friendly here.', 'People are very friendly here.', 'The people are very friendly here'], explain: 'people = plural.' },
    { type: 'fix', q: 'Corrige: "Explain me the problem, please."', answers: ['Explain the problem to me, please.', 'Please explain the problem to me.', 'Explain the problem to me please', 'Can you explain the problem to me?'], explain: 'explain something to someone.' },
    { type: 'fix', q: 'Corrige: "We arrived to Cusco at night."', answers: ['We arrived in Cusco at night.', 'We arrived in Cusco at night'], explain: 'arrive in + ciudad.' },
    { type: 'mc', q: 'The news ___ good today.', options: ['is', 'are'], answer: 0, explain: 'news = singular.' },
    { type: 'mc', q: '"Asistí a la reunión":', options: ['I assisted the meeting.', 'I attended the meeting.'], answer: 1, explain: 'attend.' },
    { type: 'mc', q: '___ your homework before dinner.', options: ['Make', 'Do'], answer: 1, explain: 'do homework.' },
    { type: 'mc', q: '"Actually" significa…', options: ['actualmente', 'en realidad'], answer: 1, explain: 'Falso amigo.' },
    { type: 'fill', q: 'I ___ her my book last week. (presté)', answers: ['lent'], explain: 'lend → lent.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo 30 años.', answers: ["I'm 30", 'I am 30', "I'm thirty", 'I am thirty', "I'm 30 years old", 'I am 30 years old', "I'm thirty years old", 'I am thirty years old'], explain: 'be + edad.' }
  ],
  summary: {
    rules: ['did / didn\'t + verbo base.', 'information, advice, news, luggage: incontables y singulares.', 'arrive in/at, depend on, married to, listen to, discuss (sin about), explain something to someone.', 'say/tell, make/do, borrow/lend, remember/remind.'],
    avoid: ['"Did you went".', '"advices / informations".', '"actually" = actualmente.'],
    remember: 'Haz tu lista de 5 errores y repásala cada semana.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — borrow', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/borrow' },
    { name: 'Oxford Learner\'s Dictionaries — advice', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/advice' }
  ],
  verification: 'Errores seleccionados por ser típicos de hispanohablantes (interferencia del español) y verificados contra las entradas del diccionario Oxford (preposiciones regidas, sustantivos incontables, falsos amigos). Transcripciones según la clave americana de Oxford.'
};
