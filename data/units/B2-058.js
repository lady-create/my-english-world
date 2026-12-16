export default {
  id: 'B2-058',
  objective: 'Mostrar acuerdo y desacuerdo de forma breve con So do I, Neither do I, Me too, Me neither, y con respuestas como I do / I don\'t.',
  learn: [
    'Acuerdo con algo afirmativo: So + auxiliar + sujeto: "I love jazz." – "So do I." "I\'m tired." – "So am I."',
    'Acuerdo con algo negativo: Neither / Nor + auxiliar + sujeto: "I can\'t swim." – "Neither can I."',
    'El auxiliar copia el de la frase original: be → am/is/are; can → can; have (perfecto) → have; presente simple → do/does; pasado → did.',
    'Para no estar de acuerdo, sujeto + auxiliar (sin inversión): "I love jazz." – "I don\'t." "I didn\'t like it." – "I did!"'
  ],
  realLife: 'Para conversar con naturalidad: reaccionar rápido, encontrar cosas en común y marcar diferencias sin repetir toda la frase.',
  prereq: ['B2-055 Emphatic Do', 'B2-051 Never Have I...', 'B2-057 Fronting'],
  sections: [
    { type: 'grammar', title: '1. So / Neither + auxiliar + sujeto', html: `
<table class="t"><tr><th>Frase original</th><th>Acuerdo</th><th>Informal</th></tr>
<tr><td><i>I <b>love</b> jazz.</i></td><td><i>So <b>do</b> I.</i></td><td><i>Me too.</i></td></tr>
<tr><td><i>I'<b>m</b> exhausted.</i></td><td><i>So <b>am</b> I.</i></td><td><i>Me too.</i></td></tr>
<tr><td><i>She <b>went</b> to the concert.</i></td><td><i>So <b>did</b> I.</i></td><td><i>Me too.</i></td></tr>
<tr><td><i>I'<b>ve</b> been there.</i></td><td><i>So <b>have</b> I.</i></td><td><i>Me too.</i></td></tr>
<tr><td><i>I <b>can't</b> swim.</i></td><td><i>Neither <b>can</b> I. / Nor <b>can</b> I.</i></td><td><i>Me neither.</i></td></tr>
<tr><td><i>I <b>don't</b> eat meat.</i></td><td><i>Neither <b>do</b> I.</i></td><td><i>Me neither.</i></td></tr>
<tr><td><i>I <b>wasn't</b> invited.</i></td><td><i>Neither <b>was</b> I.</i></td><td><i>Me neither.</i></td></tr>
<tr><td><i>I <b>won't</b> be late.</i></td><td><i>Neither <b>will</b> I.</i></td><td><i>Me neither.</i></td></tr></table>
<div class="card inner"><p>Después de <i>so / neither</i> el auxiliar va <b>afirmativo</b>: <i>Neither <b>do</b> I</i> (no <i>Neither don't I</i>). La negación ya está en <i>neither</i>. Funciona también con otras personas: <i>"Ana likes it." – "So <b>does</b> her sister."</i></p></div>` },
    { type: 'grammar', title: '2. Desacuerdo y errores típicos', html: `
<table class="t"><tr><th>Frase original</th><th>Desacuerdo</th></tr>
<tr><td><i>I love horror films.</i></td><td><i>Really? I <b>don't</b>.</i></td></tr>
<tr><td><i>I don't like coffee.</i></td><td><i>Oh, I <b>do</b>!</i></td></tr>
<tr><td><i>I'm not hungry.</i></td><td><i>I <b>am</b>!</i></td></tr>
<tr><td><i>I've never been to Cusco.</i></td><td><i>I <b>have</b>. It's amazing.</i></td></tr>
<tr><td><i>I didn't enjoy the film.</i></td><td><i>I <b>did</b>!</i></td></tr></table>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>"I'm tired." – "So do I."</i></td><td><i>So <b>am</b> I.</i></td></tr>
<tr><td><i>"I can't drive." – "Me too."</i></td><td><i>Me <b>neither</b>. / Neither can I.</i></td></tr>
<tr><td><i>"I don't smoke." – "Neither don't I."</i></td><td><i>Neither <b>do</b> I.</i></td></tr>
<tr><td><i>So I do.</i> (como acuerdo)</td><td><i>So <b>do I</b>.</i></td></tr></table>
<div class="card inner"><p>Ojo: <i>So I do</i> / <i>So it is</i> sin inversión existe, pero significa otra cosa: confirmar con sorpresa algo que otro señala. <i>"You've got paint on your shirt." – "So I have!"</i> (¡Es verdad!).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'So do I.', es: 'Yo también.', sounds: 'SOU du ÁI', ipa: 'ˌsoʊ du ˈaɪ', ex: '"I love pizza." – "So do I."', exEs: '«Me encanta la pizza». – «A mí también».', notes: '' },
      { en: 'Neither do I.', es: 'Yo tampoco.', sounds: 'NÍI-der du ÁI', ipa: 'ˈniðər du ˈaɪ', ex: '"I don\'t like rain." – "Neither do I."', exEs: '«No me gusta la lluvia». – «A mí tampoco».', notes: 'También /ˈnaɪðər/.' },
      { en: 'Nor can I.', es: 'Yo tampoco puedo.', sounds: 'NÓR kan ÁI', ipa: 'ˈnɔr kən ˈaɪ', ex: '"I can\'t come." – "Nor can I."', exEs: '«No puedo ir». – «Yo tampoco».', notes: '' },
      { en: 'Me neither.', es: 'Yo tampoco (informal).', sounds: 'mi NÍI-der', ipa: 'ˌmi ˈniðər', ex: '"I\'m not ready." – "Me neither."', exEs: '«No estoy listo». – «Yo tampoco».', notes: '' },
      { en: 'have something in common', es: 'tener algo en común', sounds: 'jav sámzing in KÓ-mon', ipa: 'ˈhæv ˌsʌmθɪŋ ɪn ˈkɑmən', ex: 'We have a lot in common.', exEs: 'Tenemos mucho en común.', notes: '' },
      { en: 'horror film', es: 'película de terror', sounds: 'JÓ-rer film', ipa: 'ˈhɔrər ˌfɪlm', ex: 'I hate horror films.', exEs: 'Odio las películas de terror.', notes: '' },
      { en: 'early bird', es: 'madrugador', sounds: 'ÉR-li berd', ipa: 'ˈərli ˌbərd', ex: "I'm an early bird.", exEs: 'Soy madrugador.', notes: '' },
      { en: 'night owl', es: 'noctámbulo', sounds: 'NÁIT aul', ipa: 'ˈnaɪt ˌaʊl', ex: "My sister is a night owl.", exEs: 'Mi hermana es noctámbula.', notes: '' },
      { en: 'stand (= tolerate)', es: 'soportar', sounds: 'STAND', ipa: 'ˈstænd', ex: "I can't stand loud music.", exEs: 'No soporto la música alta.', notes: 'En negativo.' },
      { en: 'be into', es: 'gustar mucho, estar metido en', sounds: 'bi ÍN-tu', ipa: 'ˈbi ˈɪntu', ex: "I'm really into podcasts.", exEs: 'Me gustan mucho los pódcast.', notes: 'Informal.' },
      { en: 'flatmate / roommate', es: 'compañero de piso', sounds: 'FLÁT-meit / RÚUM-meit', ipa: 'ˈflætˌmeɪt / ˈrumˌmeɪt', ex: 'I need a new roommate.', exEs: 'Necesito un nuevo compañero de piso.', notes: 'flatmate (RU), roommate (EE. UU.).' },
      { en: 'get along', es: 'llevarse bien', sounds: 'guet a-LÓNG', ipa: 'ˌɡɛt əˈlɔŋ', ex: "I think we'll get along.", exEs: 'Creo que nos llevaremos bien.', notes: '' }
    ] },
    { type: 'pron', title: '4. El acento cae en el sujeto', html: `<p>En <i>So do I</i> y <i>Neither do I</i> el acento principal va en el <b>sujeto</b> (I, she, we), y el auxiliar se reduce: <i>so də <b>I</b></i>. En el desacuerdo, en cambio, el acento cae en el <b>auxiliar</b>: <i>Oh, I <b>DO</b>!</i></p>`,
      items: [{ en: 'So do I.', ipa: 'ˌsoʊ də ˈaɪ' }, { en: 'Neither can I.', ipa: 'ˈniðər kən ˈaɪ' }, { en: "Really? I don't.", ipa: 'ˈrɪli aɪ ˈdoʊnt' }, { en: 'Oh, I do!', ipa: 'ˈoʊ aɪ ˈdu' }] },
    { type: 'secrets', items: [
      { t: 'Me too ≠ Me neither', d: 'El error más común: responder "Me too" a una frase negativa. Si la frase tiene not / never / can\'t, la respuesta es "Me neither".' },
      { t: 'Mismo sentido, distinto registro', d: '"Me too / Me neither" son coloquiales y perfectos al hablar con amigos. "So do I / Neither do I" sirven en cualquier situación y muestran dominio gramatical en exámenes orales.' },
      { t: 'Neither: dos pronunciaciones', d: 'Tanto /ˈniðər/ como /ˈnaɪðər/ son correctas; en Estados Unidos predomina la primera.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: buscando compañera de piso', lines: [
      { who: 'Renata', en: "So, tell me about yourself. I'm an early bird, I usually get up at six.", es: 'Bueno, cuéntame de ti. Yo soy madrugadora, normalmente me levanto a las seis.' },
      { who: 'Sofía', en: "So am I! And I can't stand loud music at night.", es: '¡Yo también! Y no soporto la música alta de noche.' },
      { who: 'Renata', en: "Neither can I. Do you cook?", es: 'Yo tampoco. ¿Cocinas?' },
      { who: 'Sofía', en: "Yes, a lot. I'm really into Italian food.", es: 'Sí, mucho. Me encanta la comida italiana.' },
      { who: 'Renata', en: "Oh, I'm not. I don't really cook. But I do wash the dishes!", es: 'Ah, a mí no. Yo casi no cocino. ¡Pero sí lavo los platos!' },
      { who: 'Sofía', en: "Perfect. I think we'll get along.", es: 'Perfecto. Creo que nos llevaremos bien.' },
      { who: 'Renata', en: "So do I.", es: 'Yo también.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I\'m really tired." – "So ___ I."', options: ['am', 'do', 'have'], answer: 0, explain: 'be → am.' },
    { type: 'mc', q: '"I don\'t eat meat." – "___"', options: ['Neither do I.', 'So do I.', 'Me too.'], answer: 0, explain: 'Frase negativa.' },
    { type: 'mc', q: '"She went to the concert." – "So ___ her brother."', options: ['did', 'went', 'does'], answer: 0, explain: 'Pasado → did.' },
    { type: 'mc', q: '"I love horror films." (no estás de acuerdo)', options: ["Really? I don't.", 'So do I.', 'Neither do I.'], answer: 0, explain: 'Desacuerdo: sujeto + auxiliar.' },
    { type: 'fill', q: '"I can\'t swim." – "Neither ___ I."', answers: ['can'], explain: "can't → can." },
    { type: 'fill', q: '"I\'ve been to Spain." – "So ___ I."', answers: ['have'], explain: "'ve → have." },
    { type: 'match', pairs: [['early bird', 'madrugador'], ['night owl', 'noctámbulo'], ['get along', 'llevarse bien'], ["can't stand", 'no soportar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I don\'t like rain." – "Neither don\'t I."', answers: ['Neither do I.', 'Nor do I.', 'Me neither.'], explain: 'Auxiliar afirmativo.' },
    { type: 'translate', dir: 'es-en', q: '«No estaba invitada». – «Yo tampoco».', answers: ["I wasn't invited. Neither was I", "I wasn't invited. Nor was I", "I wasn't invited. Me neither", 'I was not invited. Neither was I'], explain: 'was → was.' },
    { type: 'speak', say: "So am I! And I can't stand loud music.", es: 'Acento en I.' },
    { type: 'write', q: 'Escribe un mini diálogo (6 líneas) entre dos personas que se conocen, con dos acuerdos (So… / Neither…) y un desacuerdo (I do / I don\'t).', model: "A: I love traveling.\nB: So do I! I went to Mexico last year.\nA: So did I! But I can't stand long flights.\nB: Neither can I.\nA: I don't like spicy food, though.\nB: Oh, I do! That's the best part.", checklist: ['So + auxiliar + sujeto', 'Neither + auxiliar + sujeto', 'Desacuerdo con I do / I don\'t', 'Auxiliar correcto según el tiempo'] }
  ],
  test: [
    { type: 'mc', q: '"I won\'t be late." – "Neither ___ I."', options: ['will', "won't", 'do'], answer: 0, explain: "won't → will." },
    { type: 'mc', q: '"Ana likes podcasts." – "So ___ her sister."', options: ['does', 'do', 'likes'], answer: 0, explain: 'Tercera persona → does.' },
    { type: 'mc', q: '"I can\'t drive." – respuesta informal de acuerdo:', options: ['Me neither.', 'Me too.', 'So can I.'], answer: 0, explain: 'Negativa → Me neither.' },
    { type: 'mc', q: '"I didn\'t like the film." (no estás de acuerdo)', options: ['I did!', 'Neither did I.', 'So did I.'], answer: 0, explain: 'Desacuerdo.' },
    { type: 'listen', say: 'Neither can I.', options: ['Neither can I.', 'So can I.', 'Neither do I.'], answer: 0, explain: 'Neither can I.' },
    { type: 'fill', q: '"I was at home all day." – "So ___ I."', answers: ['was'], explain: 'was → was.' },
    { type: 'fill', q: '"I\'m not hungry." – "I ___! Let\'s eat." (desacuerdo)', answers: ['am'], explain: 'Desacuerdo con be.' },
    { type: 'fix', q: 'Corrige: "I\'m an early bird." – "So do I."', answers: ['So am I.', 'Me too.'], explain: 'be → am.' },
    { type: 'translate', dir: 'es-en', q: '«Me encanta el jazz». – «A mí también».', answers: ['I love jazz. So do I', 'I love jazz. Me too'], explain: 'So do I.' },
    { type: 'order', words: ['So', 'I', 'have'], answer: 'So have I', explain: 'So + auxiliar + sujeto.' }
  ],
  summary: {
    rules: ['Afirmativa → So + auxiliar + sujeto (Me too).', 'Negativa → Neither/Nor + auxiliar + sujeto (Me neither).', 'Desacuerdo → sujeto + auxiliar: I do / I don\'t.'],
    avoid: ['Me too ante frases negativas.', 'Neither don\'t I.', 'So do I cuando el verbo es be o can.'],
    remember: 'Copia el auxiliar: I\'m → So am I; I can\'t → Neither can I.'
  },
  sources: [
    { name: 'Wikipedia — Subject–auxiliary inversion', url: 'https://en.wikipedia.org/wiki/Subject%E2%80%93auxiliary_inversion' },
    { name: 'Wikipedia — Do-support', url: 'https://en.wikipedia.org/wiki/Do-support' }
  ],
  verification: 'Inversión tras so («and so did Jim») revisada con el artículo Subject–auxiliary inversion; uso de do como auxiliar con el artículo Do-support. Neither/nor + inversión, Me too/Me neither y el uso confirmativo «So I have!» no aparecen en esas fuentes y siguen gramáticas de aprendizaje. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
