export default {
  id: 'B2-031',
  objective: 'Usar preposiciones en oraciones relativas, tanto al final (informal: the man I spoke to) como delante del relativo (formal: the man to whom I spoke).',
  learn: [
    'Informal: la preposición va al final y el relativo puede omitirse: the house (that) I grew up in.',
    'Formal: preposición + whom (personas) / which (cosas): the person to whom I wrote, the city in which she lives.',
    'Después de preposición, nunca that ni who: ✗ the house in that I live / ✗ the man to who I spoke.',
    'Expresiones formales: some of whom, most of which, all of which, none of whom.'
  ],
  realLife: 'Para describir personas, lugares y cosas con precisión, en conversaciones y en correos o textos formales.',
  prereq: ['B1-053 Defining Relative Clauses', 'B1-054 Non-defining Relative Clauses', 'B1-052 Where, Whose, When'],
  sections: [
    { type: 'grammar', title: '1. Dos posiciones de la preposición', html: `
<table class="t"><tr><th>Informal (preposición al final)</th><th>Formal (preposición delante)</th></tr>
<tr><td><i>the man (who) I spoke <b>to</b></i></td><td><i>the man <b>to whom</b> I spoke</i></td></tr>
<tr><td><i>the town (that) I grew up <b>in</b></i></td><td><i>the town <b>in which</b> I grew up</i></td></tr>
<tr><td><i>the topic (that) we talked <b>about</b></i></td><td><i>the topic <b>about which</b> we talked</i></td></tr>
<tr><td><i>the friend (who) I went <b>with</b></i></td><td><i>the friend <b>with whom</b> I went</i></td></tr></table>
<div class="card inner"><p>En la conversación, lo más natural es la versión informal, muchas veces sin relativo: <i>That's the café I told you <b>about</b>.</i></p></div>` },
    { type: 'grammar', title: '2. Cuantificadores y errores', html: `
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>some / many / most / all / none / both + of whom</td><td><i>I have two brothers, <b>both of whom</b> live abroad.</i></td></tr>
<tr><td>some / most / all / none + of which</td><td><i>She wrote ten books, <b>most of which</b> are for children.</i></td></tr></table>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>the house in that I live</i></td><td><i>the house <b>in which</b> I live</i> / <i>the house I live in</i></td></tr>
<tr><td><i>the woman to who I wrote</i></td><td><i>the woman <b>to whom</b> I wrote</i></td></tr>
<tr><td><i>the town I grew up in it</i></td><td><i>the town I grew up in</i> (sin pronombre extra)</td></tr></table>
<div class="card inner"><p>Algunos verbos frasales no se separan: <i>the problem (that) we <b>came across</b></i>, no <i>across which we came</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'grow up in', es: 'crecer en', sounds: 'grou ÁP in', ipa: 'ˌɡroʊ ˈʌp ɪn', ex: 'This is the street I grew up in.', exEs: 'Esta es la calle donde crecí.', notes: '' },
      { en: 'rely on', es: 'contar con, depender de', sounds: 'ri-LÁI on', ipa: 'rɪˈlaɪ ɑn', ex: 'She is someone you can rely on.', exEs: 'Es alguien con quien puedes contar.', notes: '' },
      { en: 'apply for', es: 'postular a', sounds: 'a-PLÁI for', ipa: 'əˈplaɪ fər', ex: 'The job I applied for was in Lima.', exEs: 'El trabajo al que postulé era en Lima.', notes: '' },
      { en: 'look forward to', es: 'esperar con ganas', sounds: 'luk FÓR-uord tu', ipa: 'ˌlʊk ˈfɔrwərd tu', ex: 'The trip I am looking forward to is in May.', exEs: 'El viaje que espero con ganas es en mayo.', notes: '' },
      { en: 'belong to', es: 'pertenecer a', sounds: 'bi-LÓNG tu', ipa: 'bɪˈlɔŋ tu', ex: 'The club to which she belongs is very old.', exEs: 'El club al que pertenece es muy antiguo.', notes: '' },
      { en: 'refer to', es: 'referirse a', sounds: 'ri-FÉR tu', ipa: 'rɪˈfər tu', ex: 'The article I referred to is online.', exEs: 'El artículo al que me referí está en línea.', notes: '' },
      { en: 'deal with', es: 'tratar con, ocuparse de', sounds: 'DÍIL uid', ipa: 'ˈdil wɪð', ex: 'The clients we deal with are friendly.', exEs: 'Los clientes con los que tratamos son amables.', notes: '' },
      { en: 'both of whom', es: 'ambos (personas)', sounds: 'BÓUZ ov juum', ipa: 'ˈboʊθ əv ˈhum', ex: 'I have two sisters, both of whom are doctors.', exEs: 'Tengo dos hermanas, ambas médicas.', notes: '' },
      { en: 'most of which', es: 'la mayoría de los cuales', sounds: 'MÓUST ov uich', ipa: 'ˈmoʊst əv ˈwɪtʃ', ex: 'He sent emails, most of which I ignored.', exEs: 'Envió correos, la mayoría de los cuales ignoré.', notes: '' },
      { en: 'colleague', es: 'colega', sounds: 'KÓ-liig', ipa: 'ˈkɑliɡ', ex: 'The colleague I work with is from Chile.', exEs: 'El colega con quien trabajo es de Chile.', notes: '' },
      { en: 'committee', es: 'comité', sounds: 'ko-MÍ-ti', ipa: 'kəˈmɪti', ex: 'The committee to which I wrote never replied.', exEs: 'El comité al que escribí nunca respondió.', notes: '' },
      { en: 'come across', es: 'encontrarse con (por casualidad)', sounds: 'kam a-KRÓS', ipa: 'ˌkʌm əˈkrɔs', ex: 'The photo I came across was from 1990.', exEs: 'La foto que encontré era de 1990.', notes: 'No se separa.' }
    ] },
    { type: 'pron', title: '4. La preposición final suena fuerte', html: `<p>Cuando la preposición queda al final, recupera su forma fuerte: <i>to</i> /tu/ (no /tə/), <i>for</i> /fɔr/, <i>at</i> /æt/. <i>Who did you talk <b>to</b>?</i> → "TÚ". En cambio, <i>to whom</i> se dice /tə ˈhum/.</p>`,
      items: [{ en: "That's the man I spoke to.", ipa: 'ˈðæts ðə ˈmæn aɪ ˈspoʊk ˈtu' }, { en: 'the person to whom I wrote', ipa: 'ðə ˈpərsən tə ˈhum aɪ ˈroʊt' }, { en: 'The job I applied for', ipa: 'ðə ˈdʒɑb aɪ əˈplaɪd ˈfɔr' }, { en: 'colleague', ipa: 'ˈkɑliɡ' }] },
    { type: 'secrets', items: [
      { t: 'El mito de "no termines con preposición"', d: 'Algunos profesores antiguos decían que no se debía terminar una oración con preposición. Es un mito: en inglés natural, "the house I grew up in" es perfectamente correcto.' },
      { t: 'Formal no siempre es mejor', d: '"Who are you waiting for?" suena normal; "For whom are you waiting?" suena muy rígido en una conversación.' },
      { t: 'En correos formales sí brilla', d: '"The position for which I am applying…" o "the person to whom this may concern" son típicos en cartas de presentación.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un recorrido por el barrio', lines: [
      { who: 'Ana', en: "So this is the neighborhood you grew up in?", es: '¿Así que este es el barrio donde creciste?' },
      { who: 'Jorge', en: "Yes! And that's the school I went to.", es: '¡Sí! Y ese es el colegio al que fui.' },
      { who: 'Ana', en: "Who was the teacher you always talked about?", es: '¿Quién era el profesor del que siempre hablabas?' },
      { who: 'Jorge', en: "Mr. Paredes. He's someone I could always rely on.", es: 'El profesor Paredes. Era alguien con quien siempre podía contar.' },
      { who: 'Ana', en: "And your old friends?", es: '¿Y tus viejos amigos?' },
      { who: 'Jorge', en: "I had three best friends, two of whom still live here. Let's visit the bakery we used to go to!", es: 'Tenía tres mejores amigos, dos de los cuales todavía viven aquí. ¡Vamos a la panadería a la que íbamos!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'This is the town ___ I grew up.', options: ['in which', 'in that', 'which in'], answer: 0, explain: 'Preposición + which.' },
    { type: 'mc', q: 'The woman ___ I wrote never replied. (formal)', options: ['to whom', 'to who', 'to that'], answer: 0, explain: 'Preposición + whom.' },
    { type: 'mc', q: '¿Cuál es la más natural en una conversación?', options: ["That's the café I told you about.", "That's the café about which I told you.", "That's the café about that I told you."], answer: 0, explain: 'Preposición al final, sin relativo.' },
    { type: 'fill', q: 'She is someone you can rely ___ .', answers: ['on'], explain: 'rely on.' },
    { type: 'fill', q: 'I have two sisters, both of ___ are doctors.', answers: ['whom'], explain: 'both of whom.' },
    { type: 'fill', q: 'He wrote ten books, most of ___ are for children.', answers: ['which'], explain: 'most of which.' },
    { type: 'match', pairs: [['grow up in', 'crecer en'], ['apply for', 'postular a'], ['belong to', 'pertenecer a'], ['deal with', 'tratar con']], explain: 'Verbos con preposición.' },
    { type: 'fix', q: 'Corrige: "The house in that we live is old."', answers: ['The house in which we live is old.', 'The house we live in is old.', 'The house that we live in is old.', 'The house which we live in is old.'], explain: 'Nunca preposición + that.' },
    { type: 'translate', dir: 'es-en', q: 'El trabajo al que postulé era en Lima.', answers: ['The job I applied for was in Lima', 'The job that I applied for was in Lima', 'The job which I applied for was in Lima', 'The job for which I applied was in Lima'], explain: 'apply for.' },
    { type: 'speak', say: "That's the man I spoke to.", es: '"to" fuerte al final.' },
    { type: 'write', q: 'Describe en 4 oraciones un lugar importante de tu infancia, usando preposiciones en oraciones relativas (al menos una formal y una con "both/most/some of whom/which").', model: "This is the park I used to play in after school. The bench on which my grandfather sat every afternoon is still there. I had many friends there, some of whom I still see. It's a place I often think about.", checklist: ['Al menos una preposición al final', 'Una estructura formal (prep + which/whom)', 'Una con some/most/both of whom/which'] }
  ],
  test: [
    { type: 'mc', q: 'The colleague ___ I work is from Chile.', options: ['with whom', 'with who', 'whom with'], answer: 0, explain: 'with whom.' },
    { type: 'mc', q: '¿Cuál es INCORRECTA?', options: ['The man to who I spoke was kind.', 'The man I spoke to was kind.', 'The man to whom I spoke was kind.'], answer: 0, explain: 'Tras preposición → whom, no who.' },
    { type: 'mc', q: 'She sent fifty emails, ___ were answered.', options: ['none of which', 'none of them which', 'none of that'], answer: 0, explain: 'none of which.' },
    { type: 'mc', q: 'Terminar una oración con preposición en inglés es…', options: ['normal y correcto', 'siempre incorrecto', 'solo posible en preguntas'], answer: 0, explain: 'Es un mito que sea incorrecto.' },
    { type: 'listen', say: 'The job I applied for was in Lima.', options: ['The job I applied for was in Lima.', 'The job I applied to was in Lima.', 'The job I applied for is in Lima.'], answer: 0, explain: 'applied for … was.' },
    { type: 'fill', q: 'The club to ___ she belongs is very old.', answers: ['which'], explain: 'to which.' },
    { type: 'fill', q: 'The photo I came ___ was from 1990. (encontré por casualidad)', answers: ['across'], explain: 'come across.' },
    { type: 'fix', q: 'Corrige: "This is the street I grew up in it."', answers: ['This is the street I grew up in.', 'This is the street that I grew up in.', 'This is the street in which I grew up.'], explain: 'Sin pronombre extra.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo dos hermanos, ambos viven en el extranjero.', answers: ['I have two brothers, both of whom live abroad', 'I have two siblings, both of whom live abroad', 'I have two brothers and both of them live abroad', 'I have two brothers, and both of them live abroad'], explain: 'both of whom.' },
    { type: 'order', words: ['the', "That's", 'I', 'school', 'to', 'went'], answer: "That's the school I went to", explain: 'Preposición al final.' }
  ],
  summary: {
    rules: ['Informal: preposición al final (the man I spoke to).', 'Formal: preposición + whom/which (to whom, in which).', 'some/most/both/none of whom/which.'],
    avoid: ['Preposición + that / who.', 'Pronombre extra (grew up in it).', 'Separar verbos frasales inseparables.'],
    remember: 'Conversación: al final. Carta formal: delante.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Preposition stranding', url: 'https://en.wikipedia.org/wiki/Preposition_stranding' }
  ],
  verification: 'Preposición delante (to whom / in which) o al final, la restricción de that y who tras preposición revisadas con el artículo sobre oraciones relativas en inglés; el mito de no terminar con preposición, con el artículo Preposition stranding. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
