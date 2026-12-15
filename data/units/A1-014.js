export default {
  id: 'A1-014',
  objective: 'Expresar frecuencias exactas con once, twice, three times + a day / a week / a month / a year.',
  learn: [
    'once (una vez), twice (dos veces) y three/four… times (tres/cuatro… veces).',
    'La estructura número de veces + a + periodo: twice a week.',
    'Otras expresiones: every other day, every two weeks, once in a while.',
    'Dónde colocar estas expresiones en la frase.'
  ],
  realLife: 'Te permite dar información precisa: horarios de medicamentos, frecuencia de clases, de entrenamientos o de visitas.',
  prereq: ['A1-013 How Often...?'],
  sections: [
    { type: 'grammar', title: '1. Cuántas veces + por periodo', html: `
<table class="t"><tr><th>Inglés</th><th>Español</th></tr>
<tr><td><b>once</b> a day</td><td>una vez al día</td></tr>
<tr><td><b>twice</b> a week</td><td>dos veces por semana</td></tr>
<tr><td><b>three times</b> a month</td><td>tres veces al mes</td></tr>
<tr><td><b>four times</b> a year</td><td>cuatro veces al año</td></tr></table>
<p><b>Claves:</b></p>
<ul><li><i>once</i> y <i>twice</i> son palabras especiales. A partir de tres: número + <i>times</i>. ("one time" y "two times" existen en la conversación, pero <i>once</i> y <i>twice</i> son lo normal.)</li>
<li>En inglés se dice <b>a</b> week (literalmente "una semana"), no "for week" ni "per week" (aunque <i>per</i> existe en estilo formal: <i>twice per week</i>).</li>
<li>Estas expresiones van <b>al final</b> de la frase: <i>I go to the gym <b>three times a week</b>.</i></li></ul>` },
    { type: 'text', title: '2. Más expresiones útiles', html: `
<ul><li><b>every other day</b> = un día sí y otro no, cada dos días.</li>
<li><b>every two weeks</b> = cada dos semanas (con plural después del número).</li>
<li><b>once in a while</b> = de vez en cuando.</li>
<li><b>several times a day</b> = varias veces al día.</li>
<li><b>once</b> también significa "una vez, en una ocasión": <i>I was in Cusco once.</i></li></ul>
<p><b>Pronunciación clave:</b> <i>once</i> = /wʌns/, empieza con sonido /w/ ("uáns"), aunque se escriba con o. <i>twice</i> = /twaɪs/.</p>
<p><b>Medicamentos:</b> en una receta en inglés verás <i>Take one tablet twice a day</i> (Tome una pastilla dos veces al día) o la abreviatura <i>b.i.d.</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'once', es: 'una vez', sounds: 'uáns', ipa: 'wʌns', ex: 'I call my grandma once a week.', exEs: 'Llamo a mi abuela una vez por semana.', notes: 'Empieza con /w/. No se parece a "once" (11) en español.' },
      { en: 'twice', es: 'dos veces', sounds: 'tuáis', ipa: 'twaɪs', ex: 'She goes swimming twice a week.', exEs: 'Ella va a nadar dos veces por semana.', notes: 'Termina en /s/, no en /z/.' },
      { en: 'three times', es: 'tres veces', sounds: 'zrí TÁIMZ', ipa: 'ˈθri ˈtaɪmz', ex: 'I brush my teeth three times a day.', exEs: 'Me lavo los dientes tres veces al día.', notes: 'times = veces (plural de time).' },
      { en: 'a day', es: 'al día, por día', sounds: 'a DÉI', ipa: 'ə ˈdeɪ', ex: 'Take this medicine twice a day.', exEs: 'Tome esta medicina dos veces al día.', notes: 'a = por, en estas expresiones.' },
      { en: 'a month', es: 'al mes', sounds: 'a MÁNZ', ipa: 'ə ˈmʌnθ', ex: 'We go out for dinner once a month.', exEs: 'Salimos a cenar una vez al mes.', notes: 'month termina en /nθ/: la lengua entre los dientes al final.' },
      { en: 'a year', es: 'al año', sounds: 'a YÍR', ipa: 'ə ˈjɪr', ex: 'I travel twice a year.', exEs: 'Viajo dos veces al año.', notes: 'year empieza con /j/ ("y").' },
      { en: 'every other day', es: 'un día sí y otro no', sounds: 'ÉVri Á-der déi', ipa: 'ˈɛvri ˈʌðər ˈdeɪ', ex: 'I water the plants every other day.', exEs: 'Riego las plantas un día sí y otro no.', notes: 'other con /ð/ suave.' },
      { en: 'once in a while', es: 'de vez en cuando', sounds: 'uáns in a UÁIL', ipa: 'ˈwʌns ɪn ə ˈwaɪl', ex: 'I eat chocolate once in a while.', exEs: 'Como chocolate de vez en cuando.', notes: 'Muy natural en conversación.' },
      { en: 'go swimming', es: 'ir a nadar', sounds: 'góu SUÍMing', ipa: 'ɡoʊ ˈswɪmɪŋ', ex: 'They go swimming on Saturdays.', exEs: 'Van a nadar los sábados.', notes: 'go + -ing para actividades: go running, go shopping.' },
      { en: 'take a tablet', es: 'tomar una pastilla', sounds: 'téik a TÁBlet', ipa: 'teɪk ə ˈtæblət', ex: 'Take one tablet three times a day.', exEs: 'Tome una pastilla tres veces al día.', notes: 'Con medicinas se usa take, no "drink".' }
    ] },
    { type: 'pron', title: '4. once, twice, three times', html: `<p>Escucha y repite. En <i>once a day</i> la s se une con la a: "uán-sa-déi".</p>`,
      items: [{ en: 'once a day', ipa: 'ˈwʌns ə ˈdeɪ' }, { en: 'twice a week', ipa: 'ˈtwaɪs ə ˈwik' }, { en: 'three times a month', ipa: 'ˈθri ˈtaɪmz ə ˈmʌnθ' }, { en: 'once in a while', ipa: 'ˈwʌns ɪn ə ˈwaɪl' }] },
    { type: 'secrets', items: [
      { t: 'Once ≠ 11', d: 'Tu cerebro leerá "once" como el número español. Practica la palabra en voz alta hasta que te salga "uáns" automáticamente.' },
      { t: 'Thrice existe… pero no lo uses', d: 'Hay una palabra antigua para "tres veces": thrice. Hoy suena literaria o arcaica. Di three times.' },
      { t: 'Every two weeks vs. twice a week', d: 'Son muy distintos: every two weeks = cada dos semanas (pocas veces); twice a week = dos veces por semana (muchas veces). Un error aquí cambia toda la información.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la farmacia', lines: [
      { who: 'Pharmacist', en: 'Take one tablet twice a day, after meals.', es: 'Tome una pastilla dos veces al día, después de las comidas.' },
      { who: 'You', en: 'Twice a day. For how long?', es: 'Dos veces al día. ¿Por cuánto tiempo?' },
      { who: 'Pharmacist', en: 'For one week. And use this cream every other day.', es: 'Por una semana. Y use esta crema un día sí y otro no.' },
      { who: 'You', en: 'OK. Once a day, every other day?', es: 'Bien. ¿Una vez al día, un día sí y otro no?' },
      { who: 'Pharmacist', en: "That's right.", es: 'Exacto.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"dos veces por semana" =', options: ['two times for week', 'twice a week', 'twice the week'], answer: 1, explain: 'twice a week.' },
    { type: 'mc', q: '"una vez al mes" =', options: ['once a month', 'one a month', 'once the month'], answer: 0, explain: 'once a month.' },
    { type: 'fill', q: 'I go to the gym three ___ a week.', answers: ['times'], explain: 'three times.' },
    { type: 'fill', q: 'Take this medicine twice ___ day.', answers: ['a'], explain: 'twice a day.' },
    { type: 'match', pairs: [['once', 'una vez'], ['twice', 'dos veces'], ['every other day', 'un día sí y otro no'], ['once in a while', 'de vez en cuando']], explain: 'Expresiones de frecuencia.' },
    { type: 'listen', say: 'once', options: ['once', 'ones', 'one'], answer: 0, explain: 'once /wʌns/.' },
    { type: 'order', words: ['a', 'travel', 'twice', 'I', 'year'], answer: 'I travel twice a year', explain: 'Expresión de frecuencia al final.' },
    { type: 'mc', q: '"every two weeks" significa…', options: ['dos veces por semana', 'cada dos semanas', 'todas las semanas'], answer: 1, explain: 'Cada dos semanas.' },
    { type: 'translate', dir: 'es-en', q: 'Llamo a mi abuela una vez por semana.', answers: ['I call my grandma once a week', 'I call my grandmother once a week'], explain: 'once a week al final.' },
    { type: 'speak', say: 'I exercise three times a week. I travel twice a year. I eat chocolate once in a while.', es: 'Hago ejercicio tres veces por semana. Viajo dos veces al año. Como chocolate de vez en cuando.' }
  ],
  test: [
    { type: 'mc', q: '"tres veces al día" =', options: ['three times a day', 'three time a day', 'thrice for day'], answer: 0, explain: 'three times a day.' },
    { type: 'mc', q: '¿Cómo se pronuncia "once"?', options: ['/ˈonse/', '/wʌns/', '/oʊns/'], answer: 1, explain: '/wʌns/.' },
    { type: 'mc', q: '¿Dónde va "twice a week"?', options: ['Al final de la frase.', 'Antes del verbo.', 'Antes del sujeto siempre.'], answer: 0, explain: 'Al final: I swim twice a week.' },
    { type: 'mc', q: '"de vez en cuando" =', options: ['once a time', 'once in a while', 'one in while'], answer: 1, explain: 'once in a while.' },
    { type: 'fill', q: 'She goes swimming ___ a week. (dos veces)', answers: ['twice', 'two times'], explain: 'twice.' },
    { type: 'fill', q: 'I water the plants every ___ day. (un día sí, otro no)', answers: ['other'], explain: 'every other day.' },
    { type: 'fix', q: 'Corrige: "I visit my aunt two times for month."', answers: ['I visit my aunt twice a month', 'I visit my aunt two times a month'], explain: 'twice a month.' },
    { type: 'order', words: ['times', 'teeth', 'brush', 'a', 'I', 'my', 'day', 'three'], answer: 'I brush my teeth three times a day', explain: 'Frecuencia al final.' },
    { type: 'translate', dir: 'es-en', q: 'Viajo dos veces al año.', answers: ['I travel twice a year', 'I travel two times a year'], explain: 'twice a year.' },
    { type: 'translate', dir: 'en-es', q: 'Take one tablet twice a day.', answers: ['Toma una pastilla dos veces al día', 'Tome una pastilla dos veces al día', 'Toma una tableta dos veces al día', 'Tome una tableta dos veces al día'], explain: 'twice a day = dos veces al día.' }
  ],
  summary: {
    rules: ['once, twice, three/four… times + a + day/week/month/year.', 'Van al final de la frase.', 'every other day = un día sí y otro no; every two weeks = cada dos semanas.', 'once in a while = de vez en cuando.'],
    avoid: ['"two times for week".', 'Pronunciar once como el número español.', '"three time" sin -s.'],
    remember: 'once /wʌns/ · twice /twaɪs/ · X times a…'
  },
  sources: [
    { name: "Oxford Learner's Dictionaries — once", url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/once_1' },
    { name: 'Cambridge Dictionary — twice', url: 'https://dictionary.cambridge.org/dictionary/english/twice' }
  ],
  verification: 'Expresiones contrastadas con Oxford y Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
