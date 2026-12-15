export default {
  id: 'A2-095',
  objective: 'Traducir del español al inglés (y al revés) las estructuras A2 que no se traducen palabra por palabra: subjuntivo, "hace…", "acabo de…", "suelo…", "volver a…", "hay que…", "ya / todavía" y "se dice que…".',
  learn: [
    'Traduce ideas, no palabras: busca la estructura inglesa equivalente.',
    'Subjuntivo español → want + persona + to / when + presente / I don\'t think + afirmativo.',
    'Tiempo: hace 2 años = 2 years ago; acabo de = I\'ve just; suelo = I usually; solía = I used to.',
    'Expresiones: volver a = again; hay que = you have to / we need to; ya = already / yet; todavía = still / yet.'
  ],
  realLife: 'Para escribir y hablar sin "traducir en la cabeza" estructuras que suenan raras en inglés, y para entender textos en inglés sin interpretarlos al pie de la letra.',
  prereq: ['A1-095 Translation Workshop A1', 'A2-065 Want Someone To...', 'A2-034 Just, Already, Yet', 'A2-015 Used To'],
  sections: [
    { type: 'grammar', title: '1. El subjuntivo no existe (casi)', html: `
<table class="t"><tr><th>Español</th><th>✗ Literal</th><th>✓ Inglés natural</th></tr>
<tr><td>Quiero que vengas.</td><td>I want that you come.</td><td>I want <b>you to come</b>.</td></tr>
<tr><td>Cuando llegue, te llamo.</td><td>When I will arrive…</td><td>When I <b>arrive</b>, I'll call you.</td></tr>
<tr><td>No creo que llueva.</td><td>I don't believe that it rains.</td><td>I <b>don't think</b> it <b>will rain</b>.</td></tr>
<tr><td>Me pidió que esperara.</td><td>She asked that I wait.</td><td>She asked <b>me to wait</b>.</td></tr>
<tr><td>Es importante que duermas.</td><td>Is important that you sleep.</td><td><b>It's</b> important <b>to sleep</b>. / You need to sleep.</td></tr></table>` },
    { type: 'grammar', title: '2. Tiempo y costumbres', html: `
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>Lo conocí <b>hace</b> dos años.</td><td>I met him two years <b>ago</b>.</td></tr>
<tr><td><b>Acabo de</b> comer.</td><td>I've <b>just</b> eaten.</td></tr>
<tr><td><b>Suelo</b> levantarme a las 7.</td><td>I <b>usually</b> get up at 7.</td></tr>
<tr><td><b>Solía</b> vivir en Piura.</td><td>I <b>used to</b> live in Piura.</td></tr>
<tr><td><b>Volví a</b> llamarla.</td><td>I called her <b>again</b>.</td></tr>
<tr><td><b>Ya</b> terminé. / ¿<b>Ya</b> terminaste?</td><td>I've <b>already</b> finished. / Have you finished <b>yet</b>?</td></tr>
<tr><td><b>Todavía</b> vivo aquí. / <b>Todavía</b> no termino.</td><td>I <b>still</b> live here. / I haven't finished <b>yet</b>.</td></tr></table>
<div class="card inner"><p><b>Más trampas:</b></p>
<ul><li><b>Hay que</b> reservar. → <i>You have to / We need to</i> book. (no ✗ <i>There is to book</i>)</li>
<li><b>Se dice que</b> es bueno. → <i><b>People say</b> it's good. / <b>They say</b> it's good.</i></li>
<li><b>Tengo</b> frío / hambre / 30 años. → <i>I'<b>m</b> cold / hungry / 30.</i></li>
<li><b>Me cuesta</b> entender. → <i>It's hard for me to understand.</i></li>
<li><b>Me queda</b> bien. → <i>It fits me. / It suits me.</i></li></ul></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'ago', es: 'hace (tiempo pasado)', sounds: 'a-GÓU', ipa: 'əˈɡoʊ', ex: 'I moved here three years ago.', exEs: 'Me mudé aquí hace tres años.', notes: 'Va después del tiempo.' },
      { en: 'just', es: 'acabar de', sounds: 'YÁST', ipa: 'dʒəst', ex: "I've just arrived.", exEs: 'Acabo de llegar.', notes: 'Con Present Perfect.' },
      { en: 'usually', es: 'normalmente, soler', sounds: 'IÚ-yua-li', ipa: 'ˈjuʒuəli', ex: 'I usually walk to work.', exEs: 'Suelo caminar al trabajo.', notes: '' },
      { en: 'used to', es: 'solía', sounds: 'IÚS-tu', ipa: 'ˈjust tə', ex: 'I used to play the piano.', exEs: 'Solía tocar el piano.', notes: 'Solo pasado.' },
      { en: 'again', es: 'otra vez, volver a', sounds: 'a-GUÉN', ipa: 'əˈɡɛn', ex: 'Can you say it again?', exEs: '¿Puedes volver a decirlo?', notes: '' },
      { en: 'still', es: 'todavía (sigue)', sounds: 'STÍL', ipa: 'ˈstɪl', ex: 'I still live with my parents.', exEs: 'Todavía vivo con mis padres.', notes: 'Antes del verbo.' },
      { en: 'yet', es: 'ya (pregunta) / todavía (negativa)', sounds: 'YÉT', ipa: 'ˈjɛt', ex: "I haven't eaten yet.", exEs: 'Todavía no he comido.', notes: 'Al final.' },
      { en: 'already', es: 'ya', sounds: 'ol-RÉ-di', ipa: 'ɔlˈrɛdi', ex: "I've already paid.", exEs: 'Ya pagué.', notes: '' },
      { en: 'people say', es: 'se dice, dicen', sounds: 'PÍI-pol SÉI', ipa: 'ˈpipl ˈseɪ', ex: 'People say this restaurant is the best.', exEs: 'Dicen que este restaurante es el mejor.', notes: 'También: they say.' },
      { en: 'we need to', es: 'hay que (para nosotros)', sounds: 'ui NÍID tu', ipa: 'wi ˈnid tə', ex: 'We need to leave early.', exEs: 'Hay que salir temprano.', notes: '' },
      { en: 'literally', es: 'literalmente', sounds: 'LÍ-te-ra-li', ipa: 'ˈlɪtərəli', ex: "Don't translate literally.", exEs: 'No traduzcas literalmente.', notes: '' },
      { en: 'meaning', es: 'significado', sounds: 'MÍI-ning', ipa: 'ˈminɪŋ', ex: 'Translate the meaning, not the words.', exEs: 'Traduce el significado, no las palabras.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Pregunta mágica', d: 'Antes de traducir, pregúntate: "¿Cómo lo diría un nativo?" y no "¿Cómo se dice cada palabra?". Usa los modelos de esta unidad como plantillas.' },
      { t: 'Traducción inversa', d: 'Traduce un texto corto del inglés al español, guárdalo, y dos días después tradúcelo de vuelta al inglés. Compara con el original: verás exactamente tus trampas.' },
      { t: 'Ago va detrás', d: '"Hace dos años" = two years ago (el número primero, ago al final). Nunca "ago two years".' },
      { t: 'Todavía = still o yet', d: 'Afirmativa (sigue pasando) → still. Negativa (aún no pasó) → not… yet.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: corrigiendo una traducción', lines: [
      { who: 'Tutor', en: 'You wrote: "I want that you help me." How can we fix it?', es: 'Escribiste: "I want that you help me." ¿Cómo lo arreglamos?' },
      { who: 'You', en: '"I want you to help me."', es: '"I want you to help me."' },
      { who: 'Tutor', en: 'Perfect. And "Acabo de llegar"?', es: 'Perfecto. ¿Y "Acabo de llegar"?' },
      { who: 'You', en: '"I\'ve just arrived." Not "I finish of arrive"!', es: '"I\'ve just arrived." ¡No "I finish of arrive"!' },
      { who: 'Tutor', en: 'Ha! Exactly. Translate the meaning, not the words.', es: '¡Ja! Exacto. Traduce el significado, no las palabras.' }
    ] }
  ],
  practice: [
    { type: 'translate', dir: 'es-en', q: 'Quiero que me ayudes.', answers: ['I want you to help me', 'I want you to help me.'], explain: 'want + persona + to.' },
    { type: 'translate', dir: 'es-en', q: 'Lo conocí hace dos años.', answers: ['I met him two years ago', 'I met him 2 years ago', 'I met her two years ago', 'I met him two years ago.'], explain: 'ago al final.' },
    { type: 'translate', dir: 'es-en', q: 'Acabo de comer.', answers: ["I've just eaten", 'I have just eaten', 'I just ate', "I've just eaten."], explain: 'just.' },
    { type: 'translate', dir: 'es-en', q: 'Suelo levantarme a las siete.', answers: ['I usually get up at seven', 'I usually get up at 7', 'I usually wake up at seven', 'I usually wake up at 7'], explain: 'usually.' },
    { type: 'translate', dir: 'es-en', q: 'Todavía vivo aquí.', answers: ['I still live here', 'I still live here.'], explain: 'still.' },
    { type: 'mc', q: '"Hay que reservar":', options: ['There is to book.', 'You have to book.', 'Has to book.'], answer: 1, explain: 'have to / need to.' },
    { type: 'mc', q: '"Se dice que es bueno":', options: ['It says that is good.', "People say it's good.", 'Is said good.'], answer: 1, explain: 'People say / They say.' },
    { type: 'fix', q: 'Corrige: "When I will finish, I call you."', answers: ["When I finish, I'll call you.", 'When I finish, I will call you.', 'When I finish I will call you'], explain: 'when + presente; will en la otra parte.' },
    { type: 'translate', dir: 'en-es', q: "I haven't finished yet.", answers: ['Todavía no he terminado', 'Todavía no termino', 'Aún no he terminado', 'Aún no termino', 'No he terminado todavía'], explain: 'not… yet = todavía no.' },
    { type: 'match', pairs: [['ago', 'hace (pasado)'], ['again', 'otra vez'], ['used to', 'solía'], ['already', 'ya']], explain: 'Equivalencias.' }
  ],
  test: [
    { type: 'translate', dir: 'es-en', q: 'Me pidió que esperara.', answers: ['She asked me to wait', 'He asked me to wait', 'She asked me to wait.'], explain: 'ask + persona + to.' },
    { type: 'translate', dir: 'es-en', q: 'No creo que llueva.', answers: ["I don't think it will rain", 'I do not think it will rain', "I don't think it's going to rain", "I don't think it'll rain"], explain: "I don't think…" },
    { type: 'translate', dir: 'es-en', q: 'Solía vivir en Piura.', answers: ['I used to live in Piura', 'I used to live in Piura.'], explain: 'used to.' },
    { type: 'translate', dir: 'es-en', q: 'Volví a llamarla.', answers: ['I called her again', 'I called her again.'], explain: 'again.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo frío.', answers: ["I'm cold", 'I am cold', "I'm cold."], explain: 'be cold.' },
    { type: 'mc', q: '"¿Ya terminaste?":', options: ['Have you finished yet?', 'Have you finished still?', 'Did you already finish yet?'], answer: 0, explain: 'yet en preguntas.' },
    { type: 'mc', q: '"Me cuesta entender":', options: ['It costs me to understand.', "It's hard for me to understand.", 'I cost understand.'], answer: 1, explain: 'hard for me to.' },
    { type: 'fix', q: 'Corrige: "I met her ago three years."', answers: ['I met her three years ago.', 'I met her three years ago', 'I met her 3 years ago.'], explain: 'número + ago.' },
    { type: 'fix', q: 'Corrige: "Is important that you sleep."', answers: ["It's important to sleep.", 'It is important to sleep.', "It's important that you sleep.", 'It is important that you sleep.'], explain: 'It + to.' },
    { type: 'translate', dir: 'en-es', q: 'People say this restaurant is the best.', answers: ['Dicen que este restaurante es el mejor', 'Se dice que este restaurante es el mejor', 'La gente dice que este restaurante es el mejor'], explain: 'People say = dicen / se dice.' }
  ],
  summary: {
    rules: ['Subjuntivo → want/ask + persona + to; when + presente; I don\'t think…', 'hace + tiempo → tiempo + ago; acabo de → just.', 'suelo → usually; solía → used to; volver a → again.', 'hay que → have to / need to; se dice → people say.'],
    avoid: ['"I want that you…".', '"ago two years".', '"There is to…".'],
    remember: 'Traduce el significado, no las palabras.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — ago', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/ago' },
    { name: 'Oxford Learner\'s Dictionaries — yet', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/yet' }
  ],
  verification: 'Equivalencias español–inglés basadas en las estructuras ya verificadas en las unidades A2 previas (want someone to, just/already/yet, used to, oraciones temporales) y en el diccionario Oxford.'
};
