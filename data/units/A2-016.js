export default {
  id: 'A2-016',
  objective: 'Leer y entender una biografía corta en pasado, identificar fechas y etapas de una vida, y reconocer el vocabulario típico de las biografías.',
  learn: ['Estructura de una biografía: nacimiento, infancia, estudios, trabajo, logros.', 'Vocabulario: be born, grow up, move, graduate, get married, retire, die.', 'Leer fechas y años en voz alta.', 'Encontrar respuestas con palabras clave.'],
  realLife: 'Las biografías aparecen en museos, en Wikipedia, en presentaciones de conferencistas y en textos escolares.',
  prereq: ['A2-015 Used To'],
  sections: [
    { type: 'text', title: '1. Vocabulario de una vida', html: `
<table><tr><th>Inglés</th><th>Español</th></tr>
<tr><td>be born (was born)</td><td>nacer</td></tr>
<tr><td>grow up (grew up)</td><td>crecer, criarse</td></tr>
<tr><td>move to (moved)</td><td>mudarse a</td></tr>
<tr><td>graduate from (graduated)</td><td>graduarse de</td></tr>
<tr><td>get married (got married)</td><td>casarse</td></tr>
<tr><td>start a business</td><td>empezar un negocio</td></tr>
<tr><td>win a prize (won)</td><td>ganar un premio</td></tr>
<tr><td>retire (retired)</td><td>jubilarse</td></tr></table>` },
    { type: 'text', title: '2. Biografía: Rosa Quispe', html: `
<p class="muted">Persona ficticia creada para esta lección.</p>
<div class="card inner"><p>Rosa Quispe <b>was born</b> in 1952 in a small village near Puno, Peru. She <b>grew up</b> on a farm with her parents and five brothers. When she was a child, she used to help her mother weave beautiful blankets.</p>
<p>In 1970, she <b>moved to</b> Lima to study design. Life in the city was hard at first, and she didn't have much money. While she was studying, she worked in a restaurant at night. She <b>graduated</b> in 1975.</p>
<p>Two years later, she <b>started a business</b> with her sister. They sold traditional textiles with modern designs. At first they had only one small shop, but in 1990 they opened a store in Cusco, and then another one in Arequipa.</p>
<p>Rosa <b>got married</b> in 1980 and had two daughters. In 2005, she <b>won a prize</b> for her work with women artisans. She <b>retired</b> in 2015, but she still teaches weaving classes in her village every summer.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario del texto', items: [
      { en: 'grow up', es: 'crecer, criarse', sounds: 'grou AP', ipa: 'ˌɡroʊ ˈʌp', ex: 'She grew up on a farm.', exEs: 'Se crio en una granja.', notes: 'Pasado: grew up.' },
      { en: 'weave', es: 'tejer (en telar)', sounds: 'uiiv', ipa: 'wiv', ex: 'She used to weave blankets.', exEs: 'Solía tejer mantas.', notes: '' },
      { en: 'graduate', es: 'graduarse', sounds: 'GRÆ-dyu-eit', ipa: 'ˈɡrædʒuˌeɪt', ex: 'She graduated in 1975.', exEs: 'Se graduó en 1975.', notes: '' },
      { en: 'textiles', es: 'textiles, tejidos', sounds: 'TÉKS-tailz', ipa: 'ˈtɛkˌstaɪlz', ex: 'traditional textiles', exEs: 'tejidos tradicionales', notes: '' },
      { en: 'retire', es: 'jubilarse', sounds: 'ri-TÁIER', ipa: 'rɪˈtaɪər', ex: 'He retired at 65.', exEs: 'Se jubiló a los 65.', notes: '' },
      { en: 'artisan', es: 'artesano/a', sounds: 'ÁR-ti-zan', ipa: 'ˈɑrt̬əzən', ex: 'women artisans', exEs: 'mujeres artesanas', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Cómo se leen los años', d: '1952 = nineteen fifty-two; 1975 = nineteen seventy-five; 2005 = two thousand five (o two thousand and five en RU); 2015 = twenty fifteen o two thousand fifteen.' },
      { t: 'Truco de lectura', d: 'En una biografía, subraya años y verbos en pasado: te dan la línea de tiempo completa.' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: '¿Dónde nació Rosa?', options: ['en Lima', 'cerca de Puno', 'en Cusco'], answer: 1, explain: 'near Puno.' },
    { type: 'mc', local: true, q: '¿Qué hacía Rosa de niña?', options: ['Ayudaba a su madre a tejer.', 'Trabajaba en un restaurante.'], answer: 0, explain: 'used to help her mother weave.' },
    { type: 'mc', local: true, q: '¿Qué hacía mientras estudiaba?', options: ['Trabajaba de noche en un restaurante.', 'Vendía mantas.'], answer: 0, explain: 'worked in a restaurant at night.' },
    { type: 'fill', local: true, q: 'Rosa started a business with her ___.', answers: ['sister'], explain: 'with her sister.' },
    { type: 'match', pairs: [['grow up', 'crecer'], ['move', 'mudarse'], ['retire', 'jubilarse'], ['get married', 'casarse']], explain: 'Vocabulario.' },
    { type: 'mc', q: '1975 se lee…', options: ['nineteen seventy-five', 'one thousand nine hundred seventy-five (lo normal)'], answer: 0, explain: 'En pares.' }
  ],
  test: [
    { type: 'mc', local: true, q: '¿En qué año se mudó a Lima?', options: ['1952', '1970', '1975'], answer: 1, explain: 'In 1970.' },
    { type: 'mc', local: true, q: '¿Cuándo se graduó?', options: ['1975', '1977', '1980'], answer: 0, explain: 'She graduated in 1975.' },
    { type: 'mc', local: true, q: '¿En qué año empezó el negocio?', options: ['1975', '1977', '1990'], answer: 1, explain: 'Two years later (1975 + 2).' },
    { type: 'mc', local: true, q: '¿Dónde abrieron tienda en 1990?', options: ['Arequipa', 'Cusco', 'Puno'], answer: 1, explain: 'a store in Cusco.' },
    { type: 'mc', local: true, q: '¿Por qué ganó un premio?', options: ['por su trabajo con mujeres artesanas', 'por un libro'], answer: 0, explain: 'women artisans.' },
    { type: 'mc', local: true, q: '¿Qué hace ahora?', options: ['Nada, está jubilada.', 'Enseña tejido cada verano.'], answer: 1, explain: 'still teaches weaving.' },
    { type: 'fill', q: 'She ___ (grow) up in Arequipa.', answers: ['grew'], explain: 'grow → grew.' },
    { type: 'fill', q: 'They got ___ in 2010. (casarse)', answers: ['married'], explain: 'got married.' },
    { type: 'mc', q: '"Me crie en el campo" →', options: ['I grew up in the countryside.', 'I grew in the countryside.'], answer: 0, explain: 'grow up.' },
    { type: 'translate', dir: 'es-en', q: 'Se jubiló en 2015.', answers: ['She retired in 2015', 'He retired in 2015'], explain: 'retire.' }
  ],
  summary: { rules: ['Biografías: Past Simple + fechas.', 'Verbos clave: be born, grow up, move, graduate, get married, retire.'], avoid: ['I born…', 'grow sin up para "criarse".'], remember: 'Subraya años y verbos: tendrás la línea de tiempo.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Biografía de una persona ficticia escrita para esta unidad; no hay datos reales que verificar. Lectura de años según el uso estándar (variante "two thousand and five" en RU) no contrastado con una fuente concreta en esta sesión. IPA según la clave de Oxford.'
};
