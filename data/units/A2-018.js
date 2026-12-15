export default {
  id: 'A2-018',
  objective: 'Describir un viaje pasado: destino, transporte, alojamiento, actividades, comida, clima y opinión, con vocabulario de viajes y adjetivos para valorar la experiencia.',
  learn: ['Preguntas típicas: Where did you go? How long did you stay? How was it?', 'Vocabulario: trip, flight, stay, sightseeing, take photos, souvenir.', 'Adjetivos de opinión: amazing, crowded, relaxing, boring.', 'go + -ing para actividades: go hiking, go swimming.'],
  realLife: 'Después de unas vacaciones todo el mundo pregunta "How was your trip?". También es un tema clásico en exámenes orales.',
  prereq: ['A2-017 Linking Events in the Past'],
  sections: [
    { type: 'text', title: '1. Las preguntas sobre un viaje', html: `
<ul><li><b>Where did you go?</b> — I went to Mexico.</li>
<li><b>How did you get there?</b> — By plane. / I flew.</li>
<li><b>How long did you stay?</b> — For a week.</li>
<li><b>Where did you stay?</b> — In a small hotel / with friends.</li>
<li><b>What did you do?</b> — We went sightseeing and took lots of photos.</li>
<li><b>How was the food / the weather?</b> — Delicious! / It was sunny every day.</li>
<li><b>How was it?</b> — It was amazing!</li></ul>` },
    { type: 'vocab', title: '2. Vocabulario de viajes', items: [
      { en: 'trip', es: 'viaje (corto o vacacional)', sounds: 'trip', ipa: 'trɪp', ex: 'How was your trip?', exEs: '¿Qué tal tu viaje?', notes: 'travel es sobre todo verbo.' },
      { en: 'flight', es: 'vuelo', sounds: 'flait', ipa: 'flaɪt', ex: 'The flight was long.', exEs: 'El vuelo fue largo.', notes: 'gh muda.' },
      { en: 'fly → flew', es: 'volar → volé', sounds: 'flu', ipa: 'flu', ex: 'We flew to Cancún.', exEs: 'Volamos a Cancún.', notes: 'Irregular.' },
      { en: 'go sightseeing', es: 'hacer turismo', sounds: 'gou SAIT-sii-ing', ipa: 'ˌɡoʊ ˈsaɪtˌsiɪŋ', ex: 'We went sightseeing in the old town.', exEs: 'Hicimos turismo en el centro histórico.', notes: '' },
      { en: 'take photos → took photos', es: 'tomar fotos', sounds: 'tuk FOU-touz', ipa: 'ˌtʊk ˈfoʊtoʊz', ex: 'I took a lot of photos.', exEs: 'Tomé muchas fotos.', notes: 'take, no make.' },
      { en: 'souvenir', es: 'recuerdo (objeto)', sounds: 'su-ve-NÍR', ipa: 'ˌsuvəˈnɪr', ex: 'I bought some souvenirs.', exEs: 'Compré algunos recuerdos.', notes: '' },
      { en: 'crowded', es: 'lleno de gente, abarrotado', sounds: 'KRÁU-ded', ipa: 'ˈkraʊdəd', ex: 'The beach was very crowded.', exEs: 'La playa estaba llenísima.', notes: '' },
      { en: 'relaxing', es: 'relajante', sounds: 'ri-LÆK-sing', ipa: 'rɪˈlæksɪŋ', ex: 'It was a relaxing vacation.', exEs: 'Fueron unas vacaciones relajantes.', notes: '' },
      { en: 'amazing', es: 'increíble, asombroso', sounds: 'a-MÉI-zing', ipa: 'əˈmeɪzɪŋ', ex: 'The view was amazing!', exEs: '¡La vista era increíble!', notes: '' }
    ] },
    { type: 'grammar', title: '3. go + -ing y vacation/holiday', html: `
<p>Actividades de tiempo libre: <b>go + -ing</b> → went hiking, went swimming, went shopping, went camping.</p>
<p>🇺🇸 <b>vacation</b> (on vacation) / 🇬🇧 <b>holiday</b> (on holiday) = vacaciones.</p>` },
    { type: 'secrets', items: [
      { t: 'trip, travel, journey', d: 'trip = el viaje como experiencia (a trip to Cusco). travel = viajar en general (I love to travel). journey = el trayecto (a long journey). A nivel A2, usa trip para "mi viaje".' },
      { t: 'Opinión + razón', d: 'No digas solo "It was nice". Añade por qué: It was amazing because the people were so friendly.' }
    ] },
    { type: 'dialogue', title: '4. ¿Qué tal el viaje?', lines: [
      { who: 'Sam', en: 'Welcome back! How was your trip to Cusco?', es: '¡Bienvenida! ¿Qué tal tu viaje a Cusco?' },
      { who: 'Jordan', en: 'It was amazing! We stayed for five days.', es: '¡Increíble! Nos quedamos cinco días.' },
      { who: 'Sam', en: 'What did you do?', es: '¿Qué hicieron?' },
      { who: 'Jordan', en: 'We went sightseeing, went hiking and took lots of photos.', es: 'Hicimos turismo, fuimos de caminata y tomamos muchísimas fotos.' },
      { who: 'Sam', en: 'And how was the weather?', es: '¿Y qué tal el clima?' },
      { who: 'Jordan', en: 'Sunny during the day, but very cold at night!', es: 'Soleado de día, ¡pero muy frío de noche!' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'How ___ your trip? — Great!', answers: ['was'], explain: 'How was…?' },
    { type: 'fill', q: 'How long did you ___? — For a week.', answers: ['stay'], explain: 'stay.' },
    { type: 'mc', q: 'I ___ a lot of photos.', options: ['made', 'took'], answer: 1, explain: 'take photos.' },
    { type: 'mc', q: 'We ___ hiking in the mountains.', options: ['went', 'did'], answer: 0, explain: 'go + -ing.' },
    { type: 'match', pairs: [['flight', 'vuelo'], ['souvenir', 'recuerdo'], ['crowded', 'abarrotado'], ['relaxing', 'relajante']], explain: 'Viajes.' },
    { type: 'speak', say: 'It was amazing! We went sightseeing and took lots of photos.', es: '¡Fue increíble! Hicimos turismo y tomamos muchas fotos.' }
  ],
  test: [
    { type: 'mc', q: '"¿Cómo llegaste allí?" →', options: ['How did you get there?', 'How did you arrive there go?'], answer: 0, explain: 'get there.' },
    { type: 'mc', q: 'EE. UU.: "Estuve de vacaciones" →', options: ['I was on vacation.', 'I was in vacations.'], answer: 0, explain: 'on vacation.' },
    { type: 'mc', q: 'Pasado de "fly":', options: ['flied', 'flew', 'flown'], answer: 1, explain: 'flew.' },
    { type: 'mc', q: '"How was your ___ to Mexico?"', options: ['trip', 'travel'], answer: 0, explain: 'trip.' },
    { type: 'fill', q: 'We went ___ (shop) in the market.', answers: ['shopping'], explain: 'go shopping.' },
    { type: 'fill', q: 'The beach was very ___. There were too many people!', answers: ['crowded'], explain: 'crowded.' },
    { type: 'fill', q: 'Where did you ___? — In a small hotel.', answers: ['stay'], explain: 'stay.' },
    { type: 'fix', q: 'Corrige: "We made many photos."', answers: ['We took many photos', 'We took a lot of photos', 'We took lots of photos'], explain: 'take photos.' },
    { type: 'listen', say: 'The view was amazing!', options: ['The view was amazing!', 'The food was amazing!'], answer: 0, explain: 'view.' },
    { type: 'translate', dir: 'es-en', q: 'Nos quedamos una semana.', answers: ['We stayed for a week', 'We stayed a week', 'We stayed for one week'], explain: 'stay for.' }
  ],
  summary: { rules: ['Preguntas: Where did you go? How long did you stay? How was it?', 'go + -ing para actividades.', 'take photos.'], avoid: ['make photos', 'my travel (= mi viaje)'], remember: 'Opinión + razón: It was amazing because…' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario de viajes de uso general. La distinción trip/travel/journey y vacation/holiday sigue el uso descrito habitualmente en diccionarios de aprendizaje, pero no se contrastó una entrada concreta en esta sesión. IPA según la clave de Oxford.'
};
