export default {
  id: 'B1-069',
  objective: 'Expresar posibilidad en el presente y el futuro con might, may y could, y ordenar grados de certeza de must a can\'t.',
  learn: [
    "might / may / could + verbo = quizás, es posible (~50 %): She might be at the gym. It could rain later.",
    "Negativa: might not / may not = quizás no. ¡Ojo! couldn't = imposible, no 'quizás no'.",
    'Acciones en curso: might be + -ing: He might be sleeping.',
    'Escala de certeza: must (seguro sí) → might/may/could (quizás) → might not (quizás no) → can\'t (seguro no).'
  ],
  realLife: 'Hacer planes con incertidumbre ("I might go to the party"), especular sobre noticias o fotos y dar respuestas prudentes en el trabajo.',
  prereq: ['A2-044 May and Might', "B1-068 Must and Can't for Deduction"],
  sections: [
    { type: 'grammar', title: '1. might, may, could', html: `
<table class="t"><tr><th>Forma</th><th>Ejemplo</th><th>Nota</th></tr>
<tr><td>might</td><td><i>I <b>might</b> go to the party.</i></td><td>La más común para "quizás".</td></tr>
<tr><td>may</td><td><i>Flights <b>may</b> be delayed.</i></td><td>Un poco más formal (avisos, noticias).</td></tr>
<tr><td>could</td><td><i>Take a jacket. It <b>could</b> get cold.</i></td><td>Posibilidad, solo en afirmativa.</td></tr>
<tr><td>might be + -ing</td><td><i>She <b>might be working</b> late.</i></td><td>Acción en curso.</td></tr></table>
<div class="card inner"><p>Equivalencia: <i>I might go</i> = <i><b>Maybe</b> I'll go</i> = <i>I'll <b>probably</b> go</i> (más seguro).</p></div>` },
    { type: 'grammar', title: '2. Negativas y la escala de certeza', html: `
<table class="t"><tr><th>Frase</th><th>Significado</th></tr>
<tr><td><i>She <b>might not</b> come.</i></td><td>Quizás no venga.</td></tr>
<tr><td><i>She <b>may not</b> come.</i></td><td>Quizás no venga (formal).</td></tr>
<tr><td><i>She <b>couldn't</b> be at home.</i></td><td>¡Imposible que esté en casa! (= can't)</td></tr></table>
<div class="card inner"><p><b>La escala:</b></p>
<p>100 % <i>She <b>is</b> at work.</i></p>
<p>~95 % <i>She <b>must</b> be at work.</i></p>
<p>~50 % <i>She <b>might / may / could</b> be at work.</i></p>
<p>~40 % <i>She <b>might not / may not</b> be at work.</i></p>
<p>~5 % <i>She <b>can't / couldn't</b> be at work.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'possibility', es: 'posibilidad', sounds: 'po-si-BÍ-li-ti', ipa: 'ˌpɑsəˈbɪləti', ex: "There's a possibility of rain.", exEs: 'Hay posibilidad de lluvia.', notes: '' },
      { en: 'maybe', es: 'quizás', sounds: 'MÉI-bi', ipa: 'ˈmeɪbi', ex: "Maybe I'll go.", exEs: 'Quizás vaya.', notes: 'Una palabra, al inicio.' },
      { en: 'perhaps', es: 'tal vez', sounds: 'per-JÁPS', ipa: 'pərˈhæps', ex: 'Perhaps she missed the bus.', exEs: 'Tal vez perdió el bus.', notes: 'Más formal que maybe.' },
      { en: 'delayed', es: 'retrasado', sounds: 'di-LÉID', ipa: 'dɪˈleɪd', ex: 'Flights may be delayed.', exEs: 'Los vuelos pueden retrasarse.', notes: '' },
      { en: 'forecast', es: 'pronóstico', sounds: 'FÓR-kast', ipa: 'ˈfɔrˌkæst', ex: 'The forecast says it might rain.', exEs: 'El pronóstico dice que podría llover.', notes: '' },
      { en: 'get cold', es: 'enfriarse (el tiempo)', sounds: 'guet KÓULD', ipa: 'ˌgɛt ˈkoʊld', ex: 'It could get cold tonight.', exEs: 'Podría hacer frío esta noche.', notes: '' },
      { en: 'certain', es: 'seguro, cierto', sounds: 'SÉR-ten', ipa: 'ˈsərtən', ex: "I'm not certain. She might be sick.", exEs: 'No estoy seguro. Quizás esté enferma.', notes: '' },
      { en: 'probably', es: 'probablemente', sounds: 'PRÓ-ba-bli', ipa: 'ˈprɑbəbli', ex: "I'll probably stay home.", exEs: 'Probablemente me quede en casa.', notes: '' },
      { en: 'gym', es: 'gimnasio', sounds: 'YÍM', ipa: 'ˈdʒɪm', ex: 'She might be at the gym.', exEs: 'Quizás esté en el gimnasio.', notes: '' },
      { en: 'traffic', es: 'tráfico', sounds: 'TRÁ-fik', ipa: 'ˈtræfɪk', ex: 'He could be stuck in traffic.', exEs: 'Podría estar atrapado en el tráfico.', notes: '' },
      { en: 'guess', es: 'adivinar; suposición', sounds: 'GUÉS', ipa: 'ˈgɛs', ex: "It's just a guess.", exEs: 'Es solo una suposición.', notes: 'La u no suena.' },
      { en: 'depend on', es: 'depender de', sounds: 'di-PÉND on', ipa: 'dɪˈpɛnd ɑn', ex: 'It depends on the weather.', exEs: 'Depende del clima.', notes: 'Con on, no "of".' }
    ] },
    { type: 'pron', title: '4. might, may be, maybe', html: `<p><i>might</i> /maɪt/: la gh no suena. <b>maybe</b> (una palabra, acento en MAY) es un adverbio: <i>Maybe she's sick.</i> <b>may be</b> (dos palabras) es verbo: <i>She <b>may be</b> sick.</i> Suenan casi igual, pero en <i>may be</i> el verbo <i>be</i> conserva algo de fuerza.</p>`,
      items: [{ en: 'might', ipa: 'ˈmaɪt' }, { en: "Maybe she's sick.", ipa: 'ˈmeɪbi ʃiz ˈsɪk' }, { en: 'She may be sick.', ipa: 'ʃi ˈmeɪ bi ˈsɪk' }, { en: 'possibility', ipa: 'ˌpɑsəˈbɪləti' }] },
    { type: 'secrets', items: [
      { t: 'Respuestas prudentes', d: 'En el trabajo, "It might take a bit longer" o "There may be a delay" suena profesional: avisas sin prometer de más.' },
      { t: 'maybe vs may be', d: 'Truco: si puedes cambiarlo por "perhaps", es maybe (junto). Si puedes cambiarlo por "might be", es may be (separado).' },
      { t: "couldn't ≠ might not", d: '"He couldn\'t be at home" = imposible. "He might not be at home" = quizás no. Un error común que cambia totalmente el mensaje.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planes del fin de semana', lines: [
      { who: 'Sofía', en: 'Are you coming to the beach on Saturday?', es: '¿Vienes a la playa el sábado?' },
      { who: 'You', en: "I might. It depends on the weather. The forecast says it could rain.", es: 'Quizás. Depende del clima. El pronóstico dice que podría llover.' },
      { who: 'Sofía', en: "In summer? It can't rain much. It's usually sunny.", es: '¿En verano? No puede llover mucho. Normalmente hace sol.' },
      { who: 'You', en: "True. But I may have to work in the morning. My boss might call me.", es: 'Cierto. Pero puede que tenga que trabajar en la mañana. Quizás me llame mi jefe.' },
      { who: 'Sofía', en: "OK. We might leave a bit later, at noon.", es: 'Vale. Quizás salgamos un poco más tarde, al mediodía.' },
      { who: 'You', en: "Perfect. I'll probably be free by then. I'll text you.", es: 'Perfecto. Probablemente esté libre para entonces. Te escribo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I might go" significa…', options: ['Quizás vaya.', 'Tengo que ir.', 'Seguro que voy.'], answer: 0, explain: 'might = quizás.' },
    { type: 'mc', q: '"She couldn\'t be at home" significa…', options: ['Imposible que esté en casa.', 'Quizás no esté en casa.'], answer: 0, explain: "couldn't = can't." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Maybe she is sick.', 'May be she is sick.'], answer: 0, explain: 'maybe junto = adverbio.' },
    { type: 'fill', q: 'He ___ be stuck in traffic. (podría)', answers: ['could', 'might', 'may'], explain: 'could/might/may.' },
    { type: 'fill', q: 'She might be ___ late. (trabajando)', answers: ['working'], explain: 'might be + -ing.' },
    { type: 'fill', q: 'It depends ___ the weather. (de)', answers: ['on'], explain: 'depend on.' },
    { type: 'match', pairs: [['forecast', 'pronóstico'], ['delayed', 'retrasado'], ['guess', 'suposición'], ['certain', 'seguro']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She might comes later."', answers: ['She might come later.', 'She might come later'], explain: 'Modal + verbo base.' },
    { type: 'translate', dir: 'es-en', q: 'Quizás no venga a la fiesta.', answers: ["She might not come to the party", "He might not come to the party", "I might not come to the party", "She may not come to the party", "He may not come to the party", "I may not come to the party"], explain: 'might not.' },
    { type: 'speak', say: "I might. It depends on the weather.", es: 'Responde con duda.' },
    { type: 'write', q: 'Escribe tus planes inciertos para el próximo fin de semana (3–4 oraciones) con might, may, could y might not.', model: "On Saturday I might visit my grandparents. In the evening I may go to the cinema, but it depends on my friends. I could also stay home and study. I might not go out on Sunday because I'm tired.", checklist: ['Usé might y might not', 'Usé may o could', 'Usé verbo base después del modal'] }
  ],
  test: [
    { type: 'mc', q: 'Ordena de más a menos seguro:', options: ["must → might → can't", "might → must → can't", "can't → must → might"], answer: 0, explain: 'La escala.' },
    { type: 'mc', q: 'Aviso formal en un aeropuerto:', options: ['Flights may be delayed.', "Flights couldn't be delayed."], answer: 0, explain: 'may.' },
    { type: 'mc', q: '"Quizás no" se dice…', options: ['might not', "couldn't", "mustn't"], answer: 0, explain: 'might not.' },
    { type: 'mc', q: 'En "She may be sick", may be es…', options: ['verbo (dos palabras)', 'adverbio (una palabra)'], answer: 0, explain: 'may be = might be.' },
    { type: 'listen', say: "Take a jacket. It could get cold tonight.", options: ["Take a jacket. It could get cold tonight.", "Take a jacket. It's very cold tonight.", "Take an umbrella. It could rain tonight."], answer: 0, explain: 'jacket / could get cold.' },
    { type: 'fill', q: "There's a ___ of rain. (posibilidad)", answers: ['possibility', 'chance'], explain: 'possibility.' },
    { type: 'fill', q: "I'll ___ stay home. (probablemente)", answers: ['probably'], explain: 'probably.' },
    { type: 'fix', q: 'Corrige: "It depends of the price."', answers: ['It depends on the price.', 'It depends on the price'], explain: 'depend on.' },
    { type: 'translate', dir: 'es-en', q: 'Quizás esté en el gimnasio.', answers: ['She might be at the gym', 'He might be at the gym', 'She may be at the gym', 'He may be at the gym', 'She could be at the gym', 'He could be at the gym'], explain: 'might be.' },
    { type: 'order', words: ['be', 'might', 'sleeping', 'He'], answer: 'He might be sleeping', explain: 'might be + -ing.' }
  ],
  summary: {
    rules: ['might / may / could + verbo base = quizás.', 'might not / may not = quizás no.', "couldn't = can't (imposible)."],
    avoid: ["couldn't para 'quizás no'.", 'might + verbo con -s.', 'Confundir maybe y may be.'],
    remember: "must → might → might not → can't."
  },
  sources: [
    { name: 'Wikipedia — English modal verbs (might, may, could)', url: 'https://en.wikipedia.org/wiki/English_modal_verbs' },
    { name: 'Wikipedia — Epistemic modality', url: 'https://en.wikipedia.org/wiki/Epistemic_modality' }
  ],
  verification: 'Uso epistémico de might, may y could (posibilidad) y su contraste con must y can\'t revisado con el artículo sobre verbos modales. La escala de porcentajes es orientativa, no una medida exacta. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
