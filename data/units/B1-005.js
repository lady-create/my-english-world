export default {
  id: 'B1-005',
  objective: 'Elegir entre Present Perfect simple (resultado, cantidad, acción terminada) y Present Perfect Continuous (actividad, duración, algo en curso).',
  learn: [
    'Simple = resultado o cantidad: I\'ve written three emails. I\'ve painted the kitchen (ya está pintada).',
    'Continuous = la actividad y su duración: I\'ve been writing emails all morning. I\'ve been painting the kitchen (puede no estar terminada).',
    'Con "how many / how much" y números → simple. Con "how long" → normalmente continuous.',
    'Verbos de estado (know, like, have = poseer, be) → siempre simple.'
  ],
  realLife: 'Para contar lo que has logrado ("I\'ve finished the report") o lo ocupada que has estado ("I\'ve been answering calls all day") en el trabajo, en casa o con amigos.',
  prereq: ['A2-031 Have + Past Participle', 'B1-004 Present Perfect Continuous', 'B1-003 How Long...?'],
  sections: [
    { type: 'grammar', title: '1. Resultado o actividad', html: `
<table class="t"><tr><th>Present Perfect simple</th><th>Present Perfect Continuous</th></tr>
<tr><td>Importa el <b>resultado</b>: <i>I'<b>ve cleaned</b> the house.</i> (Ya está limpia.)</td><td>Importa la <b>actividad</b>: <i>I'<b>ve been cleaning</b> the house.</i> (Por eso estoy cansada; quizá no terminé.)</td></tr>
<tr><td><b>Cantidad / cuántas veces</b>: <i>I've read <b>three books</b> this month.</i></td><td><b>Duración</b>: <i>I've been reading <b>for two hours</b>.</i></td></tr>
<tr><td>Situación <b>permanente</b>: <i>He's lived here all his life.</i></td><td>Situación <b>temporal</b>: <i>He's been living with friends this month.</i></td></tr>
<tr><td>Verbos de estado: <i>I've <b>known</b> her for years.</i></td><td>✗ <i>I've been knowing</i></td></tr></table>` },
    { type: 'grammar', title: '2. Pistas para decidir', html: `
<div class="card inner"><p><b>How many / how much / número / ya terminado</b> → simple</p>
<p><i>How many cups of coffee <b>have</b> you <b>had</b> today? — I'<b>ve had</b> four.</i></p>
<p><i>She'<b>s written</b> 20 pages.</i></p></div>
<div class="card inner"><p><b>How long / all day / since / for / lately</b> → normalmente continuous</p>
<p><i>How long <b>have</b> you <b>been learning</b> English?</i></p>
<p><i>She'<b>s been writing</b> since 9 a.m.</i></p></div>
<p>Con <b>live</b> y <b>work</b> + for/since, las dos formas son correctas y casi no cambian el sentido: <i>I've lived / I've been living here for five years.</i></p>
<p>⚠️ No mezcles cantidad con continuous: ✗ <i>I've been drinking four coffees</i> → ✓ <i>I've had / drunk four coffees.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'finish', es: 'terminar', sounds: 'FÍ-nish', ipa: 'ˈfɪnɪʃ', ex: "I've finished the report.", exEs: 'He terminado el informe.', notes: 'Resultado → simple.' },
      { en: 'report', es: 'informe', sounds: 'ri-PÓRT', ipa: 'rɪˈpɔrt', ex: "I've been writing this report all week.", exEs: 'Llevo toda la semana escribiendo este informe.', notes: '' },
      { en: 'so far', es: 'hasta ahora', sounds: 'sou FÁR', ipa: 'ˌsoʊ ˈfɑr', ex: "I've done five exercises so far.", exEs: 'He hecho cinco ejercicios hasta ahora.', notes: 'Típico con simple + número.' },
      { en: 'tidy up', es: 'ordenar', sounds: 'tai-di ÁP', ipa: 'ˌtaɪdi ˈʌp', ex: "I've been tidying up all afternoon.", exEs: 'He estado ordenando toda la tarde.', notes: '' },
      { en: 'answer calls', es: 'contestar llamadas', sounds: 'ÆN-ser KÓLZ', ipa: 'ˈænsər ˈkɔlz', ex: "I've been answering calls all day.", exEs: 'He estado contestando llamadas todo el día.', notes: '' },
      { en: 'temporary', es: 'temporal', sounds: 'TÉM-po-re-ri', ipa: 'ˈtɛmpəˌrɛri', ex: "It's a temporary job.", exEs: 'Es un trabajo temporal.', notes: '' },
      { en: 'permanent', es: 'permanente', sounds: 'PÉR-ma-nent', ipa: 'ˈpərmənənt', ex: "Is this a permanent position?", exEs: '¿Es un puesto permanente?', notes: '' },
      { en: 'get through', es: 'terminar (una cantidad de trabajo)', sounds: 'get ZRÚ', ipa: 'ˌɡɛt ˈθru', ex: "I've got through half of the emails.", exEs: 'Ya despaché la mitad de los correos.', notes: '' },
      { en: 'stay with', es: 'quedarse en casa de', sounds: 'STÉI uiz', ipa: 'ˈsteɪ wɪð', ex: "She's been staying with her aunt this week.", exEs: 'Esta semana se ha estado quedando con su tía.', notes: 'Situación temporal.' },
      { en: 'batch', es: 'tanda, lote', sounds: 'BÆCH', ipa: 'ˈbætʃ', ex: "I've baked two batches of cookies.", exEs: 'He horneado dos tandas de galletas.', notes: '' },
      { en: 'bake', es: 'hornear', sounds: 'BÉIK', ipa: 'ˈbeɪk', ex: "I've been baking all morning.", exEs: 'He estado horneando toda la mañana.', notes: '' },
      { en: 'by now', es: 'a estas alturas, ya', sounds: 'bai NÁU', ipa: 'baɪ ˈnaʊ', ex: 'They should have arrived by now.', exEs: 'Ya deberían haber llegado.', notes: '' }
    ] },
    { type: 'pron', title: '4. Contraste de terminaciones', html: `<p>Escucha la diferencia entre el participio (<i>-ed</i>, irregular) y <i>been + -ing</i>. En el habla rápida <b>have</b> se reduce a /v/ y <b>been</b> a /bɪn/.</p>`,
      items: [{ en: "I've cleaned the house.", ipa: 'aɪv ˈklind ðə ˈhaʊs' }, { en: "I've been cleaning the house.", ipa: 'aɪv bɪn ˈklinɪŋ ðə ˈhaʊs' }, { en: 'so far', ipa: 'ˌsoʊ ˈfɑr' }, { en: 'temporary', ipa: 'ˈtɛmpəˌrɛri' }] },
    { type: 'secrets', items: [
      { t: '¿Lo puedo contar?', d: 'Si la respuesta tiene un número de cosas (tres emails, dos tandas), usa simple. Si tiene una cantidad de tiempo (dos horas, toda la mañana), suele ir continuous.' },
      { t: 'Terminado o no', d: '"I\'ve read your book" = lo terminé. "I\'ve been reading your book" = estoy en eso; quizá voy por la mitad.' },
      { t: 'Excusa perfecta', d: 'El continuous explica estados: "Sorry about the mess, I\'ve been baking." Por eso hay harina en todas partes.' },
      { t: 'Live y work', d: 'Con live y work + for/since puedes usar cualquiera de las dos formas sin miedo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: fin de un día largo', lines: [
      { who: 'Partner', en: "You look tired. What have you been doing?", es: 'Te ves cansada. ¿Qué has estado haciendo?' },
      { who: 'You', en: "I've been answering calls all day.", es: 'He estado contestando llamadas todo el día.' },
      { who: 'Partner', en: 'Have you finished the report?', es: '¿Terminaste el informe?' },
      { who: 'You', en: "Not yet. I've written ten pages so far.", es: 'Todavía no. He escrito diez páginas hasta ahora.' },
      { who: 'Partner', en: "Well, I've been baking. I've made two batches of cookies.", es: 'Bueno, yo he estado horneando. He hecho dos tandas de galletas.' },
      { who: 'You', en: "That's why the kitchen smells so good!", es: '¡Por eso la cocina huele tan rico!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I ___ three emails this morning.", options: ["'ve been writing", "'ve written"], answer: 1, explain: 'Número de cosas → simple.' },
    { type: 'mc', q: "I'm tired. I ___ the garden all afternoon.", options: ["'ve been working in", "'ve worked in three"], answer: 0, explain: 'Actividad + duración.' },
    { type: 'mc', q: 'How many cups of coffee ___ today?', options: ['have you had', 'have you been having'], answer: 0, explain: 'How many → simple.' },
    { type: 'fill', q: "She's ___ (stay) with her aunt this week.", answers: ['been staying'], explain: 'Situación temporal.' },
    { type: 'fill', q: "I've done five exercises so ___ .", answers: ['far'], explain: 'so far.' },
    { type: 'fill', q: "I've ___ (know) him since school.", answers: ['known'], explain: 'Estado → simple.' },
    { type: 'match', pairs: [['so far', 'hasta ahora'], ['bake', 'hornear'], ['tidy up', 'ordenar'], ['temporary', 'temporal']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I\'ve been drinking four coffees today."', answers: ["I've had four coffees today.", "I've drunk four coffees today.", 'I have had four coffees today.', 'I have drunk four coffees today.', "I've had four coffees today", "I've drunk four coffees today"], explain: 'Cantidad → simple.' },
    { type: 'translate', dir: 'es-en', q: 'He estado ordenando toda la tarde.', answers: ["I've been tidying up all afternoon", 'I have been tidying up all afternoon', "I've been tidying all afternoon"], explain: 'Actividad + duración.' },
    { type: 'speak', say: "I've been working all day, but I've finished the report.", es: 'Contrasta actividad y resultado.' }
  ],
  test: [
    { type: 'mc', q: '"I\'ve read your book" significa que…', options: ['lo terminé', 'todavía lo estoy leyendo'], answer: 0, explain: 'Simple = resultado.' },
    { type: 'mc', q: 'How long ___ for the bus?', options: ['have you been waiting', 'have you waited three'], answer: 0, explain: 'How long → continuous.' },
    { type: 'mc', q: "She ___ 20 pages so far.", options: ["'s been writing", "'s written"], answer: 1, explain: 'Número → simple.' },
    { type: 'mc', q: 'Sorry about the mess. I ___ .', options: ["'ve been baking", "'ve baked two"], answer: 0, explain: 'Explica el estado de la cocina.' },
    { type: 'listen', say: "I've been cleaning the house.", options: ["I've been cleaning the house.", "I've cleaned the house.", 'I was cleaning the house.'], answer: 0, explain: 'been + -ing.' },
    { type: 'fill', q: "I've ___ (paint) the kitchen. It looks great now.", answers: ['painted'], explain: 'Resultado terminado.' },
    { type: 'fill', q: 'How long have you been ___ (learn) English?', answers: ['learning'], explain: 'How long + continuous.' },
    { type: 'fix', q: 'Corrige: "I\'ve been liking this song for years."', answers: ["I've liked this song for years.", 'I have liked this song for years.', "I've liked this song for years"], explain: 'like = estado.' },
    { type: 'translate', dir: 'es-en', q: 'He horneado dos tandas de galletas.', answers: ["I've baked two batches of cookies", 'I have baked two batches of cookies', "I've made two batches of cookies"], explain: 'Número → simple.' },
    { type: 'order', words: ['answering', "I've", 'calls', 'been', 'day', 'all'], answer: "I've been answering calls all day", explain: 'Actividad + duración.' }
  ],
  summary: {
    rules: ['Simple: resultado, cantidad, cuántas veces, estados.', 'Continuous: actividad, duración, situación temporal, efectos visibles.', 'How many → simple; How long → continuous.'],
    avoid: ['Continuous con números de cosas: "I\'ve been drinking four coffees".', 'Continuous con verbos de estado.'],
    remember: '¿Cosas contadas? Simple. ¿Tiempo que pasó haciendo algo? Continuous.'
  },
  sources: [
    { name: 'Wikipedia — Uses of English verb forms (present perfect and present perfect progressive)', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Oxford Learner\'s Dictionaries — temporary', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/temporary' }
  ],
  verification: 'Contraste resultado/actividad y la equivalencia con live/work + for/since revisados con la descripción de usos verbales del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
