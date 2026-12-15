export default {
  id: 'B1-052',
  objective: 'Usar where (lugares), whose (posesión) y when (tiempo) como relativos para describir con precisión.',
  learn: [
    'where = lugar donde: This is the café where we met.',
    'whose = cuyo / de quien: I have a friend whose brother is a pilot.',
    'when = momento en que: I remember the day when I got my first job.',
    'where = in which; when = on/in which (más formal).'
  ],
  realLife: 'Para hablar de lugares importantes ("the town where I grew up"), presentar personas ("my friend whose mother is from Brazil") y recordar momentos ("the year when we moved").',
  prereq: ['B1-051 Who, Which, That'],
  sections: [
    { type: 'grammar', title: '1. Where, whose, when', html: `
<table class="t"><tr><th>Relativo</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>where</b></td><td>donde (lugar)</td><td><i>This is the café <b>where</b> we met.</i></td></tr>
<tr><td><b>whose</b></td><td>cuyo/a, de quien</td><td><i>That's the girl <b>whose</b> dog bit me.</i></td></tr>
<tr><td><b>when</b></td><td>en que (tiempo)</td><td><i>Summer is the season <b>when</b> I feel happiest.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Detalles importantes', html: `
<div class="card inner"><p><b>whose</b> + sustantivo, siempre: <i>a friend <b>whose sister</b> lives in Spain</i>. Sirve para personas y también cosas: <i>a company <b>whose</b> products are cheap</i>.</p>
<p>⚠️ No confundas <b>whose</b> con <b>who's</b> (= who is): suenan igual /huz/.</p></div>
<div class="card inner"><p><b>where</b> va seguido de sujeto + verbo: <i>the hotel <b>where we stayed</b></i>.</p>
<p>Si el verbo necesita preposición, usa <b>which/that</b>: <i>the hotel <b>which</b> we stayed <b>at</b></i> = <i>the hotel <b>where</b> we stayed</i>. (✗ <i>the hotel where we stayed at</i>)</p></div>
<p><b>when</b> se omite a menudo: <i>I remember the day (when) we met.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'grow up', es: 'crecer, criarse', sounds: 'grou ÁP', ipa: 'ˌɡroʊ ˈʌp', ex: 'This is the town where I grew up.', exEs: 'Este es el pueblo donde crecí.', notes: '' },
      { en: 'pilot', es: 'piloto', sounds: 'PÁI-lot', ipa: 'ˈpaɪlət', ex: 'I have a friend whose brother is a pilot.', exEs: 'Tengo un amigo cuyo hermano es piloto.', notes: '' },
      { en: 'bite (bit, bitten)', es: 'morder', sounds: 'BÁIT', ipa: 'ˈbaɪt', ex: "That's the girl whose dog bit me.", exEs: 'Esa es la chica cuyo perro me mordió.', notes: '' },
      { en: 'season', es: 'estación', sounds: 'SÍI-zon', ipa: 'ˈsizən', ex: 'Summer is the season when I feel happiest.', exEs: 'El verano es la estación en que me siento más feliz.', notes: '' },
      { en: 'first job', es: 'primer trabajo', sounds: 'ferst YÓB', ipa: 'ˈfərst ˈdʒɑb', ex: 'I remember the day when I got my first job.', exEs: 'Recuerdo el día en que conseguí mi primer trabajo.', notes: '' },
      { en: 'hometown', es: 'pueblo / ciudad natal', sounds: 'JÓUM-taun', ipa: 'ˈhoʊmˌtaʊn', ex: 'My hometown is a place where everyone knows each other.', exEs: 'Mi pueblo natal es un lugar donde todos se conocen.', notes: '' },
      { en: 'square', es: 'plaza', sounds: 'SKUÉR', ipa: 'ˈskwɛr', ex: 'This is the square where the market is held.', exEs: 'Esta es la plaza donde se hace el mercado.', notes: '' },
      { en: 'owner', es: 'dueño', sounds: 'ÓU-ner', ipa: 'ˈoʊnər', ex: "I know the woman whose shop is on the corner.", exEs: 'Conozco a la señora cuya tienda está en la esquina.', notes: '' },
      { en: 'childhood', es: 'infancia', sounds: 'CHÁILD-jud', ipa: 'ˈtʃaɪldˌhʊd', ex: 'It was a time when life was simple.', exEs: 'Fue una época en que la vida era sencilla.', notes: '' },
      { en: 'propose', es: 'pedir matrimonio; proponer', sounds: 'pro-PÓUZ', ipa: 'prəˈpoʊz', ex: "That's the restaurant where he proposed.", exEs: 'Ese es el restaurante donde pidió matrimonio.', notes: '' },
      { en: 'stay at', es: 'alojarse en', sounds: 'STÉI at', ipa: 'ˈsteɪ æt', ex: 'The hotel where we stayed was cheap.', exEs: 'El hotel donde nos alojamos era barato.', notes: '' },
      { en: 'corner', es: 'esquina', sounds: 'KÓR-ner', ipa: 'ˈkɔrnər', ex: 'The shop is on the corner.', exEs: 'La tienda está en la esquina.', notes: '' }
    ] },
    { type: 'pron', title: '4. whose = who\'s', html: `<p><b>whose</b> y <b>who's</b> se pronuncian igual: /huz/. La diferencia solo se ve al escribir. <b>where</b> /wɛr/ suena igual que <i>wear</i>.</p>`,
      items: [{ en: 'This is the café where we met.', ipa: 'ðɪs ɪz ðə kæˈfeɪ wɛr wi ˈmɛt' }, { en: 'a friend whose brother is a pilot', ipa: 'ə ˈfrɛnd huz ˈbrʌðər ɪz ə ˈpaɪlət' }, { en: 'the day when we met', ipa: 'ðə ˈdeɪ wɛn wi ˈmɛt' }, { en: 'childhood', ipa: 'ˈtʃaɪldˌhʊd' }] },
    { type: 'secrets', items: [
      { t: 'Cuyo ya no se usa mucho en español', d: 'En español hablado decimos "el amigo que su hermano es piloto" (incorrecto). En inglés, "whose" se usa normalmente en el habla: aprovéchalo.' },
      { t: 'Prueba de whose', d: 'Si puedes decir "his/her/its/their" en su lugar, es whose: "a friend. His brother is a pilot" → whose brother.' },
      { t: 'Lugares con historia', d: '"This is the place where…" es perfecto para guías turísticos y para hablar de tu ciudad.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: mostrar tu barrio', lines: [
      { who: 'You', en: 'This is the square where we used to play as kids.', es: 'Esta es la plaza donde jugábamos de niños.' },
      { who: 'Visitor', en: 'It\'s lovely. Who lives in that blue house?', es: 'Es linda. ¿Quién vive en esa casa azul?' },
      { who: 'You', en: "That's Mrs. Rojas, the woman whose son taught me to ride a bike.", es: 'Es la señora Rojas, la señora cuyo hijo me enseñó a montar bicicleta.' },
      { who: 'Visitor', en: 'And that bakery?', es: '¿Y esa panadería?' },
      { who: 'You', en: "That's where I bought bread every morning. I remember the day when it opened.", es: 'Ahí compraba pan cada mañana. Recuerdo el día en que abrió.' },
      { who: 'Visitor', en: "You really love this place.", es: 'De verdad quieres este lugar.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'This is the café ___ we met.', options: ['where', 'which', 'whose'], answer: 0, explain: 'Lugar.' },
    { type: 'mc', q: 'I have a friend ___ brother is a pilot.', options: ['whose', "who's", 'who'], answer: 0, explain: 'Posesión.' },
    { type: 'mc', q: 'I remember the day ___ I got my first job.', options: ['when', 'where', 'which'], answer: 0, explain: 'Tiempo.' },
    { type: 'fill', q: 'This is the town where I grew ___ .', answers: ['up'], explain: 'grow up.' },
    { type: 'fill', q: 'I know the woman ___ shop is on the corner.', answers: ['whose'], explain: 'whose + sustantivo.' },
    { type: 'fill', q: 'Summer is the season ___ I feel happiest.', answers: ['when'], explain: 'when.' },
    { type: 'match', pairs: [['hometown', 'pueblo natal'], ['square', 'plaza'], ['childhood', 'infancia'], ['corner', 'esquina']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The hotel where we stayed at was cheap."', answers: ['The hotel where we stayed was cheap.', 'The hotel which we stayed at was cheap.', 'The hotel that we stayed at was cheap.', 'The hotel we stayed at was cheap.'], explain: 'where sin at.' },
    { type: 'translate', dir: 'es-en', q: 'Este es el pueblo donde crecí.', answers: ['This is the town where I grew up', 'This is the village where I grew up'], explain: 'where.' },
    { type: 'speak', say: 'This is the café where I met my best friend.', es: 'Habla de un lugar especial con where.' }
  ],
  test: [
    { type: 'mc', q: "That's the girl ___ dog bit me.", options: ['whose', 'who', 'which'], answer: 0, explain: 'Posesión.' },
    { type: 'mc', q: '"who\'s" significa…', options: ['who is / who has', 'cuyo'], answer: 0, explain: "who's = who is." },
    { type: 'mc', q: 'a company ___ products are cheap', options: ['whose', 'where', 'who'], answer: 0, explain: 'whose también para cosas.' },
    { type: 'mc', q: "That's the restaurant ___ he proposed.", options: ['where', 'when', 'whose'], answer: 0, explain: 'Lugar.' },
    { type: 'listen', say: 'I have a friend whose brother is a pilot.', options: ['I have a friend whose brother is a pilot.', 'I have a friend whose mother is a pilot.', "I have a friend who's a pilot."], answer: 0, explain: 'whose brother.' },
    { type: 'fill', q: 'It was a time ___ life was simple.', answers: ['when'], explain: 'when.' },
    { type: 'fill', q: 'This is the square ___ the market is held.', answers: ['where'], explain: 'where.' },
    { type: 'fix', q: 'Corrige: "I have a neighbor who his car is red."', answers: ['I have a neighbor whose car is red.', 'I have a neighbour whose car is red.', 'I have a neighbor whose car is red'], explain: 'whose.' },
    { type: 'translate', dir: 'es-en', q: 'Recuerdo el día en que nos conocimos.', answers: ['I remember the day when we met', 'I remember the day we met', 'I remember the day that we met'], explain: 'when (opcional).' },
    { type: 'order', words: ['where', 'is', 'the', 'this', 'met', 'we', 'café'], answer: 'this is the café where we met', explain: 'where.' }
  ],
  summary: {
    rules: ['where = lugar; whose = posesión; when = tiempo.', 'whose + sustantivo (personas y cosas).', 'where sin preposición al final.'],
    avoid: ['whose / who\'s.', '"where… at / in".', '"who his car".'],
    remember: 'Cuyo = whose.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Oxford Learner\'s Dictionaries — whose', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/whose' }
  ],
  verification: 'Relativos where, whose y when (incluido whose para cosas) revisados con la descripción de las oraciones de relativo del inglés. Personas del diálogo ficticias. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
