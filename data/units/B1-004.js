export default {
  id: 'B1-004',
  objective: 'Formar y usar el Present Perfect Continuous (have/has been + -ing) para acciones que empezaron en el pasado y siguen, o que acaban de terminar y tienen efectos visibles.',
  learn: [
    'Forma: have / has + been + verbo-ing: I\'ve been waiting for an hour.',
    'Uso 1: acción que empezó antes y continúa (énfasis en la duración): How long have you been studying English?',
    'Uso 2: actividad reciente con resultado visible: You look tired. — I\'ve been running.',
    'No con verbos de estado: ✗ I\'ve been knowing → ✓ I\'ve known.'
  ],
  realLife: 'Para expresar "llevo… -ando": "I\'ve been working here for two years", quejarte de esperas ("We\'ve been waiting for 40 minutes!") y explicar por qué alguien está cansado, mojado o sucio.',
  prereq: ['B1-002 For and Since', 'B1-003 How Long...?', 'A1-025 Verbs Not Usually in -ing'],
  sections: [
    { type: 'grammar', title: '1. Forma', html: `
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I/you/we/they <b>have been working</b><br>he/she/it <b>has been working</b></td><td>I <b>haven't been</b> sleeping well.<br>She <b>hasn't been</b> feeling well.</td><td><b>Have</b> you <b>been waiting</b> long?<br>How long <b>has</b> it <b>been raining</b>?</td></tr></table>
<p>Contracciones: <i>I've been, she's been, they've been</i>. ⚠️ <i>She's been</i> = <i>She <b>has</b> been</i> (no <i>is</i>).</p>` },
    { type: 'grammar', title: '2. Dos usos', html: `
<div class="card inner"><p><b>1. Duración hasta ahora</b> (con for, since, How long, all day…)</p>
<p><i>I'<b>ve been studying</b> English <b>for</b> three years.</i> (Llevo tres años estudiando inglés.)</p>
<p><i>It'<b>s been raining</b> <b>since</b> this morning.</i> (Llueve desde la mañana.)</p>
<p><i>We'<b>ve been waiting</b> <b>all day</b>!</i></p></div>
<div class="card inner"><p><b>2. Actividad reciente con resultado visible</b> (puede haber terminado hace poco)</p>
<p><i>Your eyes are red. <b>Have</b> you <b>been crying</b>?</i></p>
<p><i>Sorry I'm sweaty. I'<b>ve been running</b>.</i></p>
<p><i>The street is wet. It'<b>s been raining</b>.</i></p></div>
<p><b>Llevar + gerundio</b> es la traducción típica: <i>Llevo dos horas esperando</i> = <i>I've been waiting for two hours.</i></p>
<p>⚠️ Verbos de estado (<i>know, be, have</i> = poseer, <i>like, believe, understand, own</i>) usan Present Perfect simple: <i>I've <b>known</b> her for years. I've <b>had</b> this car since 2020.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "I've been waiting", es: 'llevo esperando, he estado esperando', sounds: 'aiv bin UÉI-ting', ipa: 'aɪv bɪn ˈweɪtɪŋ', ex: "I've been waiting for an hour.", exEs: 'Llevo una hora esperando.', notes: '' },
      { en: 'all day', es: 'todo el día', sounds: 'ol DÉI', ipa: 'ˈɔl ˈdeɪ', ex: "I've been working all day.", exEs: 'He estado trabajando todo el día.', notes: '' },
      { en: 'sweaty', es: 'sudado', sounds: 'SUÉ-ri', ipa: 'ˈswɛti', ex: "Sorry, I'm sweaty. I've been running.", exEs: 'Perdón, estoy sudada. Estuve corriendo.', notes: '' },
      { en: 'exhausted', es: 'agotado', sounds: 'eg-ZÓS-tid', ipa: 'ɪɡˈzɔstəd', ex: "I'm exhausted. I've been cleaning all morning.", exEs: 'Estoy agotada. Estuve limpiando toda la mañana.', notes: '' },
      { en: 'cry', es: 'llorar', sounds: 'KRÁI', ipa: 'ˈkraɪ', ex: 'Have you been crying?', exEs: '¿Has estado llorando?', notes: '' },
      { en: 'look for', es: 'buscar', sounds: 'LÚK for', ipa: 'ˈlʊk fər', ex: "I've been looking for a job for months.", exEs: 'Llevo meses buscando trabajo.', notes: '' },
      { en: 'feel well', es: 'sentirse bien', sounds: 'fiil UÉL', ipa: 'ˈfil ˈwɛl', ex: "She hasn't been feeling well lately.", exEs: 'No se ha sentido bien últimamente.', notes: '' },
      { en: 'save up', es: 'ahorrar (para algo)', sounds: 'seiv ÁP', ipa: 'ˌseɪv ˈʌp', ex: "We've been saving up for a trip.", exEs: 'Hemos estado ahorrando para un viaje.', notes: '' },
      { en: 'practice', es: 'practicar', sounds: 'PRÆK-tis', ipa: 'ˈpræktəs', ex: "I've been practicing every day.", exEs: 'He estado practicando todos los días.', notes: '' },
      { en: 'paint', es: 'pintar', sounds: 'PÉINT', ipa: 'ˈpeɪnt', ex: "There's paint on your shirt. Have you been painting?", exEs: 'Tienes pintura en la camisa. ¿Has estado pintando?', notes: '' },
      { en: 'lately', es: 'últimamente', sounds: 'LÉIT-li', ipa: 'ˈleɪtli', ex: "What have you been doing lately?", exEs: '¿Qué has estado haciendo últimamente?', notes: '' },
      { en: 'for ages', es: 'desde hace muchísimo', sounds: 'for ÉI-yis', ipa: 'fər ˈeɪdʒəz', ex: "We've been talking for ages.", exEs: 'Llevamos muchísimo rato hablando.', notes: '' }
    ] },
    { type: 'pron', title: '4. "been" débil', html: `<p>En esta forma, <b>been</b> casi siempre se reduce a /bɪn/ y se pega al auxiliar: <i>I've‿been</i> = "aivbin". El acento cae en el verbo con -ing y en la duración.</p>`,
      items: [{ en: "I've been waiting for an hour.", ipa: 'aɪv bɪn ˈweɪtɪŋ fər ən ˈaʊər' }, { en: "It's been raining all day.", ipa: 'ɪts bɪn ˈreɪnɪŋ ˈɔl ˈdeɪ' }, { en: 'Have you been crying?', ipa: 'həv ju bɪn ˈkraɪɪŋ' }, { en: 'exhausted', ipa: 'ɪɡˈzɔstəd' }] },
    { type: 'secrets', items: [
      { t: 'Llevo + gerundio', d: 'Cada vez que en español dirías "llevo X tiempo haciendo algo", piensa en "I\'ve been doing it for X". Es la traducción más natural.' },
      { t: 'Pregunta de conversación', d: '"What have you been up to?" (¿En qué andas?, ¿qué has estado haciendo?) es un saludo muy común entre amigos.' },
      { t: 'Quejas educadas', d: '"Excuse me, we\'ve been waiting for 40 minutes" es una forma clara y cortés de reclamar en un restaurante.' },
      { t: "She's = is o has", d: 'Si después de \'s viene been, es has: "She\'s been working" = She has been working.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un restaurante', lines: [
      { who: 'You', en: "Excuse me, we've been waiting for our food for forty minutes.", es: 'Disculpe, llevamos cuarenta minutos esperando la comida.' },
      { who: 'Waiter', en: "I'm so sorry. The kitchen has been very busy tonight.", es: 'Lo siento mucho. La cocina ha estado muy ocupada esta noche.' },
      { who: 'You', en: "I understand, but we've been sitting here since eight.", es: 'Entiendo, pero estamos sentados aquí desde las ocho.' },
      { who: 'Waiter', en: "Let me check. I'll bring you some bread while you wait.", es: 'Déjeme revisar. Le traigo pan mientras espera.' },
      { who: 'Friend', en: "I'm exhausted. I've been working all day.", es: 'Estoy agotada. He estado trabajando todo el día.' },
      { who: 'You', en: "Me too. And I haven't been sleeping well lately.", es: 'Yo también. Y no he estado durmiendo bien últimamente.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Llevo una hora esperando":', options: ["I'm waiting since an hour.", "I've been waiting for an hour.", 'I wait for an hour.'], answer: 1, explain: 'Present Perfect Continuous + for.' },
    { type: 'mc', q: 'Your eyes are red. Have you ___ ?', options: ['been crying', 'cried', 'crying'], answer: 0, explain: 'Resultado visible.' },
    { type: 'mc', q: "I've ___ her for ten years.", options: ['been knowing', 'known'], answer: 1, explain: 'know = estado.' },
    { type: 'fill', q: "It's ___ raining since this morning. (been)", answers: ['been'], explain: 'has been + -ing.' },
    { type: 'fill', q: 'She ___ been feeling well lately. (negativa, has)', answers: ["hasn't", 'has not'], explain: "hasn't been." },
    { type: 'fill', q: "We've been ___ up for a trip. (save)", answers: ['saving'], explain: 'save up.' },
    { type: 'match', pairs: [['exhausted', 'agotado'], ['sweaty', 'sudado'], ['lately', 'últimamente'], ['look for', 'buscar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I am studying English since three years."', answers: ["I've been studying English for three years.", 'I have been studying English for three years.', "I've been studying English for three years"], explain: 'Present Perfect Continuous + for.' },
    { type: 'translate', dir: 'es-en', q: 'Llevo meses buscando trabajo.', answers: ["I've been looking for a job for months", 'I have been looking for a job for months', "I've been looking for work for months"], explain: 'look for.' },
    { type: 'speak', say: "I've been studying English for two years, and I've been practicing every day this month.", es: 'Habla de algo que llevas tiempo haciendo.' }
  ],
  test: [
    { type: 'mc', q: 'The street is wet. It ___ .', options: ['has been raining', 'rains', 'is raining since'], answer: 0, explain: 'Resultado visible.' },
    { type: 'mc', q: 'How long ___ English?', options: ['are you studying', 'have you been studying', 'do you study'], answer: 1, explain: 'Duración hasta ahora.' },
    { type: 'mc', q: '"She\'s been working" = ', options: ['She is been working', 'She has been working'], answer: 1, explain: "'s = has." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I've had this car since 2020.", "I've been having this car since 2020."], answer: 0, explain: 'have (poseer) = estado.' },
    { type: 'listen', say: "We've been waiting for forty minutes.", options: ["We've been waiting for forty minutes.", "We've been waiting for fourteen minutes.", 'We were waiting for forty minutes.'], answer: 0, explain: 'forty.' },
    { type: 'fill', q: 'What have you been ___ to lately? (up)', answers: ['up'], explain: 'What have you been up to?' },
    { type: 'fill', q: "I'm sweaty. I've been ___ . (run)", answers: ['running'], explain: 'Doble n.' },
    { type: 'fix', q: 'Corrige: "How long are you waiting?" (llevas esperando)', answers: ['How long have you been waiting?', 'How long have you been waiting'], explain: 'Present Perfect Continuous.' },
    { type: 'translate', dir: 'es-en', q: 'Llueve desde la mañana.', answers: ["It's been raining since this morning", 'It has been raining since this morning', "It's been raining since the morning", 'It has been raining since the morning'], explain: 'since + punto.' },
    { type: 'order', words: ['been', "I've", 'day', 'working', 'all'], answer: "I've been working all day", explain: 'have been + -ing.' }
  ],
  summary: {
    rules: ['have/has + been + -ing.', 'Duración hasta ahora: for / since / How long / all day.', 'Actividad reciente con resultado visible.', 'Verbos de estado → Present Perfect simple.'],
    avoid: ['"I am waiting since…".', '"I\'ve been knowing".', 'Confundir she\'s (is) y she\'s (has).'],
    remember: 'Llevo + gerundio = I\'ve been + -ing.'
  },
  sources: [
    { name: 'Wikipedia — Uses of English verb forms (present perfect progressive)', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Oxford Learner\'s Dictionaries — exhausted', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/exhausted' }
  ],
  verification: 'Forma y usos del Present Perfect Continuous (duración hasta el presente; actividad reciente con resultado) revisados con la descripción de usos verbales del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
