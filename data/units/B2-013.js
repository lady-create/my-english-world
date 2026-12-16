export default {
  id: 'B2-013',
  objective: 'Usar la pasiva con get (get + participio) para hablar de cosas que nos pasan, sobre todo inesperadas o negativas, en inglés informal.',
  learn: [
    'Forma: get + participio: My phone got stolen. She got promoted.',
    'Es más informal que be y suele expresar cambios, sorpresas o problemas: got fired, got hurt, got lost.',
    'Preguntas y negativos con do/did: Did you get paid? I didn\'t get invited.',
    'Expresiones fijas: get married, get dressed, get lost, get started, get used to (B2-046).'
  ],
  realLife: 'Para contar anécdotas, accidentes y noticias personales en conversaciones cotidianas, como lo hacen los nativos.',
  prereq: ['B2-012 Passive Infinitives and Gerunds', 'B1-032 Passive: Past', 'B1-037 When to Use the Passive'],
  sections: [
    { type: 'grammar', title: '1. be passive vs. get passive', html: `
<table class="t"><tr><th>be + participio</th><th>get + participio</th></tr>
<tr><td><i>The window <b>was broken</b>.</i> (estado o hecho neutral)</td><td><i>The window <b>got broken</b> during the party.</i> (pasó algo)</td></tr>
<tr><td><i>He <b>was fired</b>.</i> (formal)</td><td><i>He <b>got fired</b>.</i> (conversación)</td></tr>
<tr><td><i>Were you paid?</i></td><td><i><b>Did</b> you <b>get paid</b>?</i></td></tr></table>
<div class="card inner"><p><b>get</b> se conjuga en todos los tiempos: <i>I'm getting paid tomorrow. She's got promoted</i> (BrE) / <i>She's gotten promoted</i> (AmE). <i>I hope I don't get caught.</i></p>
<p>En textos formales o académicos, usa <b>be</b>.</p></div>` },
    { type: 'grammar', title: '2. Situaciones típicas', html: `
<table class="t"><tr><th>Negativas / inesperadas</th><th>Positivas</th><th>Expresiones fijas</th></tr>
<tr><td><i>got stolen, got hurt, got fired, got stuck, got lost, got caught, got canceled</i></td><td><i>got promoted, got paid, got invited, got chosen, got accepted</i></td><td><i>get married, get divorced, get dressed, get started, get changed</i></td></tr></table>
<div class="card inner"><p><b>¡Ojo!</b> <i>get married</i> = casarse (acción); <i>be married</i> = estar casado (estado). <i>They got married in 2020. They have been married for five years.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'get stolen', es: 'ser robado', sounds: 'get STÓU-len', ipa: 'ˈɡɛt ˈstoʊlən', ex: 'My bike got stolen.', exEs: 'Me robaron la bici.', notes: '' },
      { en: 'get fired', es: 'ser despedido', sounds: 'get FÁI-erd', ipa: 'ˈɡɛt ˈfaɪərd', ex: 'He got fired for being late.', exEs: 'Lo despidieron por llegar tarde.', notes: '' },
      { en: 'get hurt', es: 'lastimarse, salir herido', sounds: 'get JÉRT', ipa: 'ˈɡɛt ˈhərt', ex: 'Be careful, you might get hurt.', exEs: 'Cuidado, podrías lastimarte.', notes: '' },
      { en: 'get stuck', es: 'quedarse atascado', sounds: 'get STÁK', ipa: 'ˈɡɛt ˈstʌk', ex: 'We got stuck in traffic.', exEs: 'Nos quedamos atascados en el tráfico.', notes: '' },
      { en: 'get caught', es: 'ser atrapado/pillado', sounds: 'get KÓT', ipa: 'ˈɡɛt ˈkɔt', ex: 'He got caught cheating.', exEs: 'Lo pillaron haciendo trampa.', notes: '' },
      { en: 'get paid', es: 'cobrar, recibir el pago', sounds: 'get PÉID', ipa: 'ˈɡɛt ˈpeɪd', ex: 'We get paid on Fridays.', exEs: 'Cobramos los viernes.', notes: '' },
      { en: 'get promoted', es: 'ser ascendido', sounds: 'get pro-MÓU-ted', ipa: 'ˈɡɛt prəˈmoʊtəd', ex: 'She got promoted to manager.', exEs: 'La ascendieron a gerente.', notes: '' },
      { en: 'get married', es: 'casarse', sounds: 'get MÉ-rid', ipa: 'ˈɡɛt ˈmɛrid', ex: 'They got married last June.', exEs: 'Se casaron en junio pasado.', notes: '' },
      { en: 'get lost', es: 'perderse', sounds: 'get LÓST', ipa: 'ˈɡɛt ˈlɔst', ex: 'We got lost in the old town.', exEs: 'Nos perdimos en el casco antiguo.', notes: '"Get lost!" también es una forma grosera de decir "¡lárgate!".' },
      { en: 'get canceled', es: 'ser cancelado', sounds: 'get KÁN-seld', ipa: 'ˈɡɛt ˈkænsəld', ex: 'The flight got canceled.', exEs: 'Cancelaron el vuelo.', notes: 'Británico: cancelled.' },
      { en: 'get dressed', es: 'vestirse', sounds: 'get DRÉST', ipa: 'ˈɡɛt ˈdrɛst', ex: 'Get dressed, we\'re late!', exEs: '¡Vístete, que llegamos tarde!', notes: '' },
      { en: 'get accepted', es: 'ser aceptado/admitido', sounds: 'get ak-SÉP-ted', ipa: 'ˈɡɛt əkˈsɛptəd', ex: 'She got accepted into university.', exEs: 'La admitieron en la universidad.', notes: '' }
    ] },
    { type: 'pron', title: '4. got + participio', html: `<p>En inglés americano, la <b>t</b> de <i>got</i> se vuelve suave ante vocal (<i>got invited</i> → "gá-rin-VAI-ted") y casi desaparece ante consonante (<i>got stolen</i> → "gá' STÓU-len"). La fuerza va en el participio.</p>`,
      items: [{ en: 'My phone got stolen.', ipa: 'maɪ ˈfoʊn ɡɑt ˈstoʊlən' }, { en: 'She got invited.', ipa: 'ʃi ɡɑt ɪnˈvaɪtəd' }, { en: 'We got stuck in traffic.', ipa: 'wi ɡɑt ˈstʌk ɪn ˈtræfɪk' }, { en: 'caught', ipa: 'ˈkɔt' }] },
    { type: 'secrets', items: [
      { t: 'get sugiere responsabilidad', d: 'A veces get insinúa que el sujeto tuvo algo que ver: "He got arrested" puede sonar a que hizo algo para merecerlo. "He was arrested" es más neutral.' },
      { t: 'got vs. gotten', d: 'En EE. UU. el participio de get suele ser gotten (She has gotten promoted). En el Reino Unido se usa got.' },
      { t: 'Cuidado con "Get lost"', d: 'Como orden, "Get lost!" es grosero. Como narración, "We got lost" es totalmente neutral.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un viaje desastroso', lines: [
      { who: 'Ema', en: 'How was your weekend in Cusco?', es: '¿Qué tal tu fin de semana en Cusco?' },
      { who: 'Iván', en: "A disaster! First, our flight got canceled.", es: '¡Un desastre! Primero, nos cancelaron el vuelo.' },
      { who: 'Ema', en: "Oh no! Did you get paid back?", es: '¡Ay, no! ¿Te devolvieron el dinero?' },
      { who: 'Iván', en: "Not yet. Then, on the second day, my wallet got stolen in the market.", es: 'Todavía no. Luego, el segundo día, me robaron la billetera en el mercado.' },
      { who: 'Ema', en: "That's terrible. Did anyone get hurt?", es: 'Qué terrible. ¿Alguien salió herido?' },
      { who: 'Iván', en: "No, luckily. But we got lost twice! At least the food was amazing.", es: 'No, por suerte. ¡Pero nos perdimos dos veces! Al menos la comida estuvo increíble.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'My bike ___ last night. (me la robaron)', options: ['got stolen', 'got steal', 'stole'], answer: 0, explain: 'get + participio.' },
    { type: 'mc', q: '___ you get paid last month?', options: ['Did', 'Were', 'Got'], answer: 0, explain: 'Pregunta con did.' },
    { type: 'mc', q: 'They ___ married in 2020 and have been married ever since.', options: ['got', 'were', 'have got'], answer: 0, explain: 'get married = la acción de casarse.' },
    { type: 'fill', q: 'We got ___ in traffic for two hours. (atascados)', answers: ['stuck'], explain: 'get stuck.' },
    { type: 'fill', q: "I didn't get ___ to the party. (invite)", answers: ['invited'], explain: 'get invited.' },
    { type: 'fill', q: 'He got ___ cheating on the exam. (pillado)', answers: ['caught'], explain: 'get caught.' },
    { type: 'match', pairs: [['get fired', 'ser despedido'], ['get promoted', 'ser ascendido'], ['get hurt', 'lastimarse'], ['get dressed', 'vestirse']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "My phone got steal on the bus."', answers: ['My phone got stolen on the bus.'], explain: 'Participio: stolen.' },
    { type: 'translate', dir: 'es-en', q: 'Nos perdimos en el casco antiguo.', answers: ['We got lost in the old town', 'We got lost in the old city', 'We got lost in the historic center', 'We got lost in the historic centre'], explain: 'get lost.' },
    { type: 'speak', say: 'Our flight got canceled and my wallet got stolen.', es: 'got suave.' },
    { type: 'write', q: 'Cuenta una anécdota (4 oraciones) de un día en que todo salió mal, usando al menos tres pasivas con get.', model: "Last Monday was a nightmare. First, my bus got stuck in traffic, so I was late for work. Then my laptop got infected with a virus. In the evening, I got caught in the rain without an umbrella.", checklist: ['Al menos 3 get + participio', 'Pasado (got)', 'Tono informal de anécdota'] }
  ],
  test: [
    { type: 'mc', q: 'He ___ fired for being late every day.', options: ['got', 'get', 'was get'], answer: 0, explain: 'got fired.' },
    { type: 'mc', q: '¿Cuál es más adecuada para un informe formal?', options: ['The data was collected in May.', 'The data got collected in May.'], answer: 0, explain: 'Formal → be.' },
    { type: 'mc', q: '"She got accepted into university." Significa…', options: ['La admitieron en la universidad.', 'Ella aceptó ir a la universidad.', 'Ella aceptó a alguien.'], answer: 0, explain: 'get accepted = ser admitido.' },
    { type: 'mc', q: 'En inglés americano, el participio de get suele ser…', options: ['gotten', 'getten', 'goted'], answer: 0, explain: 'got / gotten.' },
    { type: 'listen', say: 'We got stuck in traffic.', options: ['We got stuck in traffic.', 'We get stuck in traffic.', 'We got lost in traffic.'], answer: 0, explain: 'got stuck.' },
    { type: 'fill', q: 'Be careful, you might get ___ . (lastimarte)', answers: ['hurt'], explain: 'get hurt.' },
    { type: 'fill', q: 'We get ___ on Fridays. (cobramos)', answers: ['paid'], explain: 'get paid.' },
    { type: 'fix', q: 'Corrige: "Did your flight got canceled?"', answers: ['Did your flight get canceled?', 'Did your flight get cancelled?'], explain: 'Did + get (base).' },
    { type: 'translate', dir: 'es-en', q: 'La ascendieron a gerente.', answers: ['She got promoted to manager', 'She was promoted to manager'], explain: 'got promoted.' },
    { type: 'order', words: ['got', 'canceled', 'Our', 'flight'], answer: 'Our flight got canceled', explain: 'get + participio.' }
  ],
  summary: {
    rules: ['get + participio = pasiva informal.', 'Expresa cambios y sorpresas (got stolen, got promoted).', 'Preguntas/negativos con do/did.'],
    avoid: ['get pasiva en textos formales.', 'Olvidar el participio (got steal).', 'Did … got.'],
    remember: 'get married = casarse; be married = estar casado.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (get-passive)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — American and British English grammatical differences (got/gotten)', url: 'https://en.wikipedia.org/wiki/American_and_British_English_grammatical_differences' }
  ],
  verification: 'Pasiva con get revisada con la sección correspondiente del artículo sobre la voz pasiva inglesa; got/gotten según el artículo sobre diferencias gramaticales entre inglés americano y británico. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
