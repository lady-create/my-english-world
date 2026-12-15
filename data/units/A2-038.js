export default {
  id: 'A2-038',
  objective: 'Hablar de experiencias de viaje con Present Perfect y Past Simple: lugares visitados, transporte, alojamiento, comida, problemas y recomendaciones.',
  learn: ['Countries I\'ve been to / I\'ve never been to.', 'Vocabulario: abroad, passport, luggage, jet lag, backpacking.', 'Contar un problema de viaje en pasado.', 'Recomendar: You should go to… / You have to try…'],
  realLife: 'Las experiencias de viaje son un tema de conversación universal y aparecen en casi todos los exámenes orales.',
  prereq: ['A2-037 Talking About Experiences'],
  sections: [
    { type: 'text', title: '1. Texto: el blog de Valeria', html: `
<p class="muted">Persona ficticia creada para esta lección.</p>
<div class="card inner"><p><b>My travel story so far</b></p>
<p>I love traveling! I've been to eight countries, but I've never been to Asia. My first trip abroad was to Bolivia when I was 19. I went by bus with two friends and we stayed in cheap hostels. It was a great adventure.</p>
<p>I've also been to Spain. I flew to Madrid in 2022 and I had terrible jet lag for three days! But the food was fantastic. I've never eaten so much ham in my life.</p>
<p>I've had some problems too. Once, an airline lost my luggage and I wore the same clothes for two days. That was not fun!</p>
<p>My next dream? Japan. I haven't saved enough money yet, but I will!</p></div>` },
    { type: 'vocab', title: '2. Vocabulario de viajes', items: [
      { en: 'abroad', es: 'en el extranjero, al extranjero', sounds: 'a-BROD', ipa: 'əˈbrɔd', ex: "I've never lived abroad.", exEs: 'Nunca he vivido en el extranjero.', notes: 'Sin "to": go abroad.' },
      { en: 'luggage', es: 'equipaje', sounds: 'LÁ-guich', ipa: 'ˈlʌɡɪdʒ', ex: 'They lost my luggage.', exEs: 'Perdieron mi equipaje.', notes: 'Incontable: no "luggages". EE. UU. también: baggage.' },
      { en: 'jet lag', es: 'desfase horario', sounds: 'YET læg', ipa: 'ˈdʒɛt ˌlæɡ', ex: 'I had terrible jet lag.', exEs: 'Tuve un desfase horario terrible.', notes: '' },
      { en: 'hostel', es: 'hostal, albergue', sounds: 'JÁS-tel', ipa: 'ˈhɑstl', ex: 'We stayed in hostels.', exEs: 'Nos quedamos en hostales.', notes: '' },
      { en: 'passport', es: 'pasaporte', sounds: 'PÆS-port', ipa: 'ˈpæsˌpɔrt', ex: "Don't forget your passport!", exEs: '¡No olvides tu pasaporte!', notes: '' },
      { en: 'airline', es: 'aerolínea', sounds: 'ÉR-lain', ipa: 'ˈɛrˌlaɪn', ex: 'The airline lost my bag.', exEs: 'La aerolínea perdió mi maleta.', notes: '' },
      { en: 'You have to try…', es: 'Tienes que probar…', sounds: 'yu JÆF tu TRAI', ipa: 'ju ˈhæf tə ˈtraɪ', ex: 'You have to try the ceviche!', exEs: '¡Tienes que probar el ceviche!', notes: 'Recomendación entusiasta.' }
    ] },
    { type: 'secrets', items: [
      { t: 'luggage es incontable', d: 'Como "information" o "advice", luggage no lleva -s: "a lot of luggage", "a piece of luggage". Para contar, usa bags o suitcases.' },
      { t: 'abroad sin preposición', d: '"I went abroad" (no "to abroad"), "I live abroad" (no "in abroad").' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: '¿Cuántos países ha visitado Valeria?', options: ['seis', 'ocho', 'diez'], answer: 1, explain: 'eight countries.' },
    { type: 'mc', local: true, q: '¿Dónde fue su primer viaje al extranjero?', options: ['España', 'Bolivia', 'Japón'], answer: 1, explain: 'Bolivia.' },
    { type: 'mc', local: true, q: '¿Qué problema tuvo con la aerolínea?', options: ['Perdieron su equipaje.', 'Cancelaron el vuelo.'], answer: 0, explain: 'lost my luggage.' },
    { type: 'fill', q: "I've never lived ___. (en el extranjero)", answers: ['abroad'], explain: 'abroad.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I have two luggages.', 'I have two bags.'], answer: 1, explain: 'luggage incontable.' },
    { type: 'speak', say: "I've been to Bolivia, but I've never been to Asia. You have to try the food in Peru!", es: 'He estado en Bolivia, pero nunca en Asia. ¡Tienes que probar la comida en Perú!' }
  ],
  test: [
    { type: 'mc', local: true, q: '¿Qué continente no ha visitado nunca?', options: ['Asia', 'Europa', 'América del Sur'], answer: 0, explain: 'never been to Asia.' },
    { type: 'mc', local: true, q: '¿Cómo viajó a Bolivia?', options: ['en avión', 'en bus'], answer: 1, explain: 'by bus.' },
    { type: 'mc', local: true, q: '¿Cuándo voló a Madrid?', options: ['2020', '2022', 'cuando tenía 19'], answer: 1, explain: 'in 2022.' },
    { type: 'mc', local: true, q: '¿Por qué no ha ido a Japón todavía?', options: ['No ha ahorrado suficiente dinero.', 'No tiene pasaporte.'], answer: 0, explain: "haven't saved enough money yet." },
    { type: 'mc', q: '"Fui al extranjero" →', options: ['I went abroad.', 'I went to abroad.'], answer: 0, explain: 'Sin to.' },
    { type: 'mc', q: '"jet lag" es…', options: ['desfase horario', 'retraso del avión'], answer: 0, explain: 'jet lag.' },
    { type: 'fill', q: 'The airline lost my ___. (equipaje)', answers: ['luggage', 'baggage'], explain: 'luggage.' },
    { type: 'fill', q: "You have to ___ the lomo saltado! (probar)", answers: ['try'], explain: 'try.' },
    { type: 'fix', q: 'Corrige: "I have been in Spain in 2022."', answers: ['I was in Spain in 2022', 'I went to Spain in 2022'], explain: 'Fecha → Past Simple.' },
    { type: 'translate', dir: 'es-en', q: 'Nunca he estado en Asia.', answers: ["I've never been to Asia", 'I have never been to Asia'], explain: 'been to.' }
  ],
  summary: { rules: ['Experiencias: Present Perfect. Detalles: Past Simple.', 'abroad sin preposición.', 'luggage es incontable.'], avoid: ['to abroad', 'luggages'], remember: 'Recomienda con "You have to try…" o "You should go to…".' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Texto de una persona ficticia escrito para esta unidad. Que luggage sea incontable y el uso de abroad sin preposición son usos estándar no contrastados con una entrada concreta en esta sesión. IPA según la clave de Oxford.'
};
