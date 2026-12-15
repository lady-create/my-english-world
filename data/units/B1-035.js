export default {
  id: 'B1-035',
  objective: 'Comprender el uso de la pasiva en noticias y titulares, incluidas las estructuras impersonales (It is said that…, He is believed to…).',
  learn: [
    'Las noticias usan pasiva para centrarse en la víctima o el hecho: Three people were injured in a fire.',
    'Titulares omiten be y artículos: "Bridge closed after storm" = The bridge has been closed after a storm.',
    'Pasiva impersonal: It is said / reported / believed that…: It is reported that the minister will resign.',
    'Pasiva personal con infinitivo: The singer is said to be ill. (Se dice que el cantante está enfermo.)'
  ],
  realLife: 'Para leer noticias en inglés, entender titulares en redes sociales y diferenciar un hecho confirmado de un rumor ("It is believed that…").',
  prereq: ['B1-032 Passive: Past', 'B1-033 By + Agent', 'B1-034 Passive with Modals'],
  sections: [
    { type: 'grammar', title: '1. Pasiva en las noticias', html: `
<table class="t"><tr><th>Titular</th><th>Frase completa</th></tr>
<tr><td><i>Bridge closed after storm</i></td><td><i>The bridge <b>has been closed</b> after a storm.</i></td></tr>
<tr><td><i>Two arrested in bank robbery</i></td><td><i>Two people <b>were arrested</b> in a bank robbery.</i></td></tr>
<tr><td><i>New hospital to be built in town</i></td><td><i>A new hospital <b>is going to be built</b> in the town.</i></td></tr>
<tr><td><i>Schools closed due to heavy rain</i></td><td><i>Schools <b>have been closed</b> because of heavy rain.</i></td></tr></table>
<p>En titulares, <b>to + verbo</b> indica futuro: <i>Mayor to visit market</i> = The mayor will visit the market.</p>` },
    { type: 'grammar', title: '2. Pasiva impersonal: rumores y opiniones', html: `
<div class="card inner"><p><b>It + is/was + said/reported/believed/thought/expected + that…</b></p>
<p><i><b>It is reported that</b> the company will close two stores.</i></p>
<p><i><b>It is believed that</b> the fire started in the kitchen.</i></p></div>
<div class="card inner"><p><b>Sujeto + is/was + said/believed + to + verbo</b></p>
<p><i>The actor <b>is said to be</b> very shy.</i> (Se dice que el actor es muy tímido.)</p>
<p><i>The painting <b>is believed to be</b> worth millions.</i></p></div>
<p>Estas estructuras indican que la información <b>no está confirmada</b>: el periodista no afirma el hecho directamente.</p>` },
    { type: 'text', title: '3. Lectura: una noticia breve', html: `
<div class="card inner"><p><b>Old library reopened after two years</b></p>
<p>The town library in San Isidro de la Sierra was reopened yesterday after two years of repairs. The building, which was built in 1952, was badly damaged by an earthquake in 2023. More than 5,000 books were saved by volunteers, and the roof has been completely replaced. The project was funded by local businesses and residents.</p>
<p>It is expected that more than 300 people will visit the library this week. A new children's room is also being prepared and is said to be "the most colorful room in town". Free English classes will be offered every Saturday.</p></div>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'headline', es: 'titular', sounds: 'JÉD-lain', ipa: 'ˈhɛdˌlaɪn', ex: 'Did you read the headlines?', exEs: '¿Leíste los titulares?', notes: '' },
      { en: 'robbery', es: 'robo, asalto', sounds: 'RÓ-be-ri', ipa: 'ˈrɑbəri', ex: 'Two people were arrested in a robbery.', exEs: 'Dos personas fueron arrestadas en un asalto.', notes: '' },
      { en: 'earthquake', es: 'terremoto', sounds: 'ÉRZ-kueik', ipa: 'ˈərθˌkweɪk', ex: 'The building was damaged by an earthquake.', exEs: 'El edificio fue dañado por un terremoto.', notes: '' },
      { en: 'volunteer', es: 'voluntario', sounds: 'vo-lan-TÍR', ipa: 'ˌvɑlənˈtɪr', ex: 'Books were saved by volunteers.', exEs: 'Los libros fueron salvados por voluntarios.', notes: '' },
      { en: 'resident', es: 'vecino, residente', sounds: 'RÉ-si-dent', ipa: 'ˈrɛzədənt', ex: 'It was funded by local residents.', exEs: 'Fue financiado por los vecinos.', notes: '' },
      { en: 'reopen', es: 'reabrir', sounds: 'ri-ÓU-pen', ipa: 'riˈoʊpən', ex: 'The library was reopened.', exEs: 'Se reabrió la biblioteca.', notes: '' },
      { en: 'it is said that', es: 'se dice que', sounds: 'it iz SÉD dæt', ipa: 'ɪt ɪz ˈsɛd ðæt', ex: 'It is said that the food is excellent.', exEs: 'Se dice que la comida es excelente.', notes: '' },
      { en: 'it is believed that', es: 'se cree que', sounds: 'it iz bi-LÍIVD dæt', ipa: 'ɪt ɪz bɪˈlivd ðæt', ex: 'It is believed that the fire started at night.', exEs: 'Se cree que el incendio empezó de noche.', notes: '' },
      { en: 'heavy rain', es: 'lluvias intensas', sounds: 'JÉ-vi RÉIN', ipa: 'ˈhɛvi ˈreɪn', ex: 'Schools were closed due to heavy rain.', exEs: 'Cerraron los colegios por lluvias intensas.', notes: '' },
      { en: 'mayor', es: 'alcalde', sounds: 'MÉI-er', ipa: 'ˈmeɪər', ex: 'The mayor is expected to speak.', exEs: 'Se espera que hable el alcalde.', notes: '' },
      { en: 'worth', es: 'que vale', sounds: 'UÉRZ', ipa: 'ˈwərθ', ex: 'It is believed to be worth millions.', exEs: 'Se cree que vale millones.', notes: '' },
      { en: 'resign', es: 'renunciar (a un cargo)', sounds: 'ri-ZÁIN', ipa: 'rɪˈzaɪn', ex: 'The minister is expected to resign.', exEs: 'Se espera que el ministro renuncie.', notes: '' }
    ] },
    { type: 'pron', title: '5. Leer titulares en voz alta', html: `<p>Al leer un titular, acentúa los sustantivos y los participios, que llevan el significado: <i><b>BRIDGE CLOSED</b> after <b>STORM</b></i>. En <b>earthquake</b> el sonido /θ/ es con la lengua entre los dientes.</p>`,
      items: [{ en: 'Bridge closed after storm', ipa: 'ˈbrɪdʒ ˈkloʊzd ˈæftər ˈstɔrm' }, { en: 'It is believed that the fire started at night.', ipa: 'ɪt ɪz bɪˈlivd ðət ðə ˈfaɪər ˈstɑrtəd ət ˈnaɪt' }, { en: 'earthquake', ipa: 'ˈərθˌkweɪk' }, { en: 'resign', ipa: 'rɪˈzaɪn' }] },
    { type: 'secrets', items: [
      { t: 'Hecho o rumor', d: '"The minister resigned" es un hecho. "The minister is said to have resigned" es un rumor. Fíjate en estas estructuras para leer las noticias con espíritu crítico.' },
      { t: 'Titulares comprimidos', d: 'Los titulares eliminan be, artículos y auxiliares. Reconstruye mentalmente la frase completa para entenderlos.' },
      { t: 'To = futuro', d: '"President to visit Lima" no significa "para visitar", sino que "visitará".' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: comentar las noticias', lines: [
      { who: 'Friend', en: 'Did you see the news? The old library was reopened.', es: '¿Viste las noticias? Reabrieron la antigua biblioteca.' },
      { who: 'You', en: "Yes! It was damaged in the earthquake, right?", es: '¡Sí! Se dañó en el terremoto, ¿no?' },
      { who: 'Friend', en: 'Exactly. And the books were saved by volunteers.', es: 'Exacto. Y los libros fueron salvados por voluntarios.' },
      { who: 'You', en: "I read that English classes will be offered on Saturdays.", es: 'Leí que se ofrecerán clases de inglés los sábados.' },
      { who: 'Friend', en: "And the new children's room is said to be amazing.", es: 'Y dicen que la nueva sala para niños es increíble.' },
      { who: 'You', en: "Let's go this weekend. It's expected to be busy, so let's go early.", es: 'Vamos este fin de semana. Se espera mucha gente, así que vamos temprano.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Bridge closed after storm" significa:', options: ['The bridge has been closed after a storm.', 'The bridge closed a storm.'], answer: 0, explain: 'Titular sin be.' },
    { type: 'mc', q: '"Mayor to visit market" significa:', options: ['The mayor will visit the market.', 'The mayor visited the market to buy.'], answer: 0, explain: 'to = futuro.' },
    { type: 'mc', q: '___ that the fire started in the kitchen.', options: ['It is believed', 'It believes', 'Is believed'], answer: 0, explain: 'Pasiva impersonal.' },
    { type: 'fill', q: 'The actor is said ___ be very shy.', answers: ['to'], explain: 'said to + verbo.' },
    { type: 'fill', q: 'Two people were ___ in a robbery. (arrest)', answers: ['arrested'], explain: 'Participio.' },
    { type: 'fill', q: 'The minister is expected to ___ . (renunciar)', answers: ['resign'], explain: 'resign.' },
    { type: 'match', pairs: [['headline', 'titular'], ['earthquake', 'terremoto'], ['mayor', 'alcalde'], ['volunteer', 'voluntario']], explain: 'Vocabulario.' },
    { type: 'mc', local: true, q: 'Lectura: ¿Por qué estuvo cerrada la biblioteca?', options: ['Fue dañada por un terremoto.', 'No tenía dinero.', 'Hubo un incendio.'], answer: 0, explain: '"damaged by an earthquake".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Quién salvó los libros?', options: ['Voluntarios', 'El alcalde', 'Los bomberos'], answer: 0, explain: '"saved by volunteers".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué se ofrecerá los sábados?', options: ['Clases de inglés gratis', 'Visitas guiadas', 'Venta de libros'], answer: 0, explain: '"Free English classes will be offered".' },
    { type: 'speak', say: 'It is believed that more than three hundred people will visit the library.', es: 'Lee una frase de noticia con pasiva impersonal.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál presenta la información como NO confirmada?', options: ['The singer is said to be ill.', 'The singer is ill.'], answer: 0, explain: 'is said to = rumor.' },
    { type: 'mc', q: '"Schools closed due to heavy rain": closed =', options: ['have been closed', 'are closing themselves'], answer: 0, explain: 'Pasiva en titular.' },
    { type: 'mc', q: 'It ___ that the company will close two stores.', options: ['is reported', 'reports', 'reported is'], answer: 0, explain: 'It is reported that.' },
    { type: 'mc', q: 'The painting is believed ___ worth millions.', options: ['to be', 'being', 'is'], answer: 0, explain: 'believed to be.' },
    { type: 'listen', say: 'Two people were arrested in a bank robbery.', options: ['Two people were arrested in a bank robbery.', 'Two people arrested a bank robber.', 'Two people were arrested in a car robbery.'], answer: 0, explain: 'were arrested / bank.' },
    { type: 'fill', q: 'It was funded by local ___ . (vecinos)', answers: ['residents'], explain: 'residents.' },
    { type: 'fill', q: 'It is ___ that the food is excellent. (se dice)', answers: ['said'], explain: 'It is said.' },
    { type: 'fix', q: 'Corrige: "It believes that the fire started at night." (se cree)', answers: ['It is believed that the fire started at night.', 'It is believed that the fire started at night'], explain: 'Pasiva impersonal.' },
    { type: 'translate', dir: 'es-en', q: 'Se cree que vale millones.', answers: ['It is believed to be worth millions', 'It is believed that it is worth millions', "It's believed to be worth millions"], explain: 'believed to be.' },
    { type: 'order', words: ['said', 'is', 'it', 'that', 'cheap', "it's"], answer: "it is said that it's cheap", explain: 'It is said that.' }
  ],
  summary: {
    rules: ['Noticias: pasiva para centrarse en el hecho.', 'Titulares sin be; to + verbo = futuro.', 'It is said / believed that… · Sb is said to…'],
    avoid: ['"It believes that" para "se cree".', 'Confundir rumor con hecho.'],
    remember: 'Se dice que = It is said that.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Headline (headlinese)', url: 'https://en.wikipedia.org/wiki/Headline' }
  ],
  verification: 'Pasiva en noticias, rasgos del estilo de titulares y pasiva impersonal revisados con las descripciones de la voz pasiva y de los titulares. La noticia y el pueblo son ficticios. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
