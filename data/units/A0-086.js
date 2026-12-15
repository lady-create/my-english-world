export default {
  id: 'A0-086',
  objective: 'Nombrar medios de transporte y usar by + transporte, on foot, y on/in correctamente (on the bus, in a taxi).',
  learn: ['15 medios de transporte y palabras relacionadas.', 'by car, by bus, by train (sin artículo).', 'on foot (a pie).', 'on the bus/train/plane vs in the car/taxi.', 'get on / get off; ticket.'],
  realLife: 'Explicar cómo llegas al trabajo, comprar un boleto o entender anuncios de transporte público.',
  prereq: ['A0-085 Places in Town'],
  sections: [
    { type: 'grammar', title: '1. by + transporte', html: `
<ul><li>I go to work <b>by bus</b>. (en bus) — <b>sin</b> artículo: no "by the bus".</li>
<li>by car, by train, by plane, by bike, by subway (EE. UU.) / by underground o by tube (Londres).</li>
<li>Excepción: <b>on foot</b> = a pie. I walk to work. / I go on foot.</li></ul>` },
    { type: 'grammar', title: '2. on o in', html: `
<table class="t"><tr><th>on (transporte grande o donde puedes ir de pie)</th><th>in (auto, taxi: espacio pequeño)</th></tr>
<tr><td>on the bus, on the train, on a plane, on the subway, on a bike</td><td>in the car, in a taxi</td></tr></table>
<p>Subir / bajar: <b>get on</b> / <b>get off</b> the bus; <b>get in</b> / <b>get out of</b> the car.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'car', es: 'auto', sounds: 'kar', ipa: 'kɑr', ex: 'by car', exEs: 'en auto', notes: '' },
      { en: 'bus', es: 'bus', sounds: 'bas', ipa: 'bʌs', ex: 'on the bus', exEs: 'en el bus', notes: '' },
      { en: 'train', es: 'tren', sounds: 'tréin', ipa: 'treɪn', ex: 'by train', exEs: 'en tren', notes: '' },
      { en: 'plane', es: 'avión', sounds: 'pléin', ipa: 'pleɪn', ex: 'on a plane', exEs: 'en un avión', notes: 'También airplane (EE. UU.).' },
      { en: 'subway', es: 'metro', sounds: 'SAB-uei', ipa: 'ˈsʌbˌweɪ', ex: 'the New York subway', exEs: 'el metro de Nueva York', notes: 'Reino Unido: underground / tube.' },
      { en: 'taxi / cab', es: 'taxi', sounds: 'TÆK-si / kæb', ipa: 'ˈtæksi / kæb', ex: 'in a taxi', exEs: 'en taxi', notes: '' },
      { en: 'bike', es: 'bicicleta', sounds: 'báik', ipa: 'baɪk', ex: 'by bike', exEs: 'en bici', notes: 'Formal: bicycle.' },
      { en: 'motorcycle', es: 'moto', sounds: 'MÓU-der-sai-kol', ipa: 'ˈmoʊtərˌsaɪkəl', ex: 'a red motorcycle', exEs: 'una moto roja', notes: 'Informal: motorbike (Reino Unido).' },
      { en: 'boat', es: 'bote, barco', sounds: 'bóut', ipa: 'boʊt', ex: 'by boat', exEs: 'en barco', notes: 'Barco grande: ship.' },
      { en: 'walk', es: 'caminar', sounds: 'uok', ipa: 'wɔk', ex: 'I walk to school.', exEs: 'Camino al colegio.', notes: 'La l no suena.' },
      { en: 'ticket', es: 'boleto, pasaje', sounds: 'TÍ-ket', ipa: 'ˈtɪkɪt', ex: 'a one-way ticket', exEs: 'un boleto de ida', notes: 'Ida y vuelta: round-trip (EE. UU.) / return (Reino Unido).' },
      { en: 'get on / get off', es: 'subir / bajar (bus, tren)', sounds: 'guet ON / guet OF', ipa: 'ɡɛt ˈɑn / ɡɛt ˈɔf', ex: 'Get off at the next stop.', exEs: 'Bájate en la siguiente parada.', notes: '' }
    ] },
    { type: 'pron', title: '4. walk / work', html: `<p><b>walk</b> /wɔk/ (caminar, l muda) y <b>work</b> /wərk/ (trabajar) se confunden mucho. Escucha y compara.</p>`,
      items: [{ en: 'walk', ipa: 'wɔk' }, { en: 'work', ipa: 'wərk' }, { en: 'subway', ipa: 'ˈsʌbˌweɪ' }, { en: 'motorcycle', ipa: 'ˈmoʊtərˌsaɪkəl' }] },
    { type: 'secrets', items: [
      { t: 'Ride', d: 'Para bici, moto o caballo se usa ride: I ride my bike. Y "a ride" = un aventón: Can you give me a ride?' },
      { t: 'Combi y micro', d: 'Para transportes locales que no existen en inglés, explica: "a minibus" o usa la palabra local con una explicación.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: cómo llegas', lines: [
      { who: 'Ken', en: 'How do you go to work?', es: '¿Cómo vas al trabajo?' },
      { who: 'Jordan', en: 'By bus. I get on at 7 and get off at 7:40.', es: 'En bus. Me subo a las 7 y me bajo a las 7:40.' },
      { who: 'Ken', en: "That's long! I walk. My office is near.", es: '¡Es mucho tiempo! Yo camino. Mi oficina está cerca.' },
      { who: 'Jordan', en: 'Lucky you!', es: '¡Qué suerte tienes!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"en bus" →', options: ['by the bus', 'by bus', 'in bus'], answer: 1, explain: 'by + transporte sin artículo.' },
    { type: 'mc', q: '"a pie" →', options: ['by foot', 'on foot', 'with foot'], answer: 1, explain: 'on foot.' },
    { type: 'mc', q: 'I\'m ___ a taxi.', options: ['on', 'in'], answer: 1, explain: 'in a taxi.' },
    { type: 'match', pairs: [['subway', 'metro'], ['plane', 'avión'], ['bike', 'bicicleta'], ['ticket', 'boleto']], explain: 'Transporte.' },
    { type: 'listen', say: 'I walk to work', options: ['I walk to work', 'I work to walk', 'I work at work'], answer: 0, explain: 'walk / work.' },
    { type: 'fill', q: 'Get ___ the bus at the next stop. (bájate)', answers: ['off'], explain: 'get off.' },
    { type: 'speak', say: 'I go to work by bus. My sister goes by car.', es: 'Voy al trabajo en bus. Mi hermana va en auto.' }
  ],
  test: [
    { type: 'mc', q: "I'm ___ the train.", options: ['on', 'in', 'by'], answer: 0, explain: 'on the train.' },
    { type: 'mc', q: '"metro" (Londres) →', options: ['subway', 'tube / underground'], answer: 1, explain: 'tube.' },
    { type: 'mc', q: '"boleto de ida y vuelta" (EE. UU.) →', options: ['round-trip ticket', 'go-back ticket', 'two-way ticket'], answer: 0, explain: 'round-trip.' },
    { type: 'mc', q: '"¿Me llevas?" (en auto) →', options: ['Can you give me a ride?', 'Can you carry me?', 'Can you take a car me?'], answer: 0, explain: 'a ride.' },
    { type: 'mc', q: '"subir al auto" →', options: ['get on the car', 'get in the car'], answer: 1, explain: 'get in.' },
    { type: 'listen', say: 'by plane', options: ['by plane', 'by train', 'by plan'], answer: 0, explain: 'plane.' },
    { type: 'listen', say: 'a one-way ticket', options: ['a one-way ticket', 'a one-day ticket', 'a runway ticket'], answer: 0, explain: 'one-way.' },
    { type: 'listen-type', say: 'train', answers: ['train'], explain: 'train.' },
    { type: 'fill', q: 'I go to school ___ bike.', answers: ['by'], explain: 'by bike.' },
    { type: 'translate', dir: 'es-en', q: 'Voy al trabajo a pie.', answers: ['I go to work on foot', 'I go to work on foot.', 'I walk to work', 'I walk to work.'], explain: 'on foot / walk.' }
  ],
  summary: { rules: ['by + transporte (sin artículo).', 'on foot.', 'on the bus/train/plane; in the car/taxi.', 'get on/off; get in/out of.'], avoid: ['"by the bus", "by foot".'], remember: 'walk (l muda) ≠ work.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Usos estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
