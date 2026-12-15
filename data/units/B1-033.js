export default {
  id: 'B1-033',
  objective: 'Decidir cuándo mencionar al agente en la pasiva con "by" y cuándo omitirlo, y usar "with" para instrumentos.',
  learn: [
    'by + agente = quién hizo la acción: The song was written by a young singer.',
    'Se menciona cuando es información nueva o importante: Cien años de soledad was written by García Márquez.',
    'Se omite cuando es obvio, desconocido o no importa: My car was stolen (no sé por quién). Rice is grown here (por agricultores, obvio).',
    'with = instrumento o material: The cake was decorated with strawberries.'
  ],
  realLife: 'Para hablar de libros, películas, obras y descubrimientos ("This was painted by Frida Kahlo") y para no repetir información obvia en tus textos.',
  prereq: ['B1-031 Passive: Present', 'B1-032 Passive: Past'],
  sections: [
    { type: 'grammar', title: '1. Con o sin "by"', html: `
<table class="t"><tr><th>Con agente (importante)</th><th>Sin agente (obvio / desconocido)</th></tr>
<tr><td><i>The Mona Lisa was painted <b>by Leonardo da Vinci</b>.</i></td><td><i>The museum is visited every day.</i> (por gente)</td></tr>
<tr><td><i>The house was designed <b>by my aunt</b>.</i></td><td><i>My wallet was stolen.</i> (no sé quién)</td></tr>
<tr><td><i>The project is funded <b>by the city</b>.</i></td><td><i>The thief was arrested.</i> (por la policía, obvio)</td></tr></table>
<p>Regla práctica: si el agente sería <i>people, someone, they, the police</i> (obvio), no lo pongas.</p>` },
    { type: 'grammar', title: '2. by o with', html: `
<div class="card inner"><p><b>by</b> = quién (persona, organización, causa): <i>The window was broken <b>by</b> the wind / <b>by</b> a ball.</i></p>
<p><b>with</b> = con qué (instrumento, material): <i>The door was opened <b>with</b> a key. The soup is made <b>with</b> fresh vegetables.</i></p></div>
<p><b>made of</b> = material principal visible: <i>This ring is made <b>of</b> silver.</i></p>
<p><b>made from</b> = materia transformada: <i>Paper is made <b>from</b> wood.</i></p>
<p>⚠️ No traduzcas "por" con <i>for</i>: ✗ <i>written for Vargas Llosa</i> → ✓ <i>written <b>by</b> Vargas Llosa</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'write (wrote, written)', es: 'escribir', sounds: 'RÁIT', ipa: 'ˈraɪt', ex: 'The novel was written by a Peruvian author.', exEs: 'La novela fue escrita por un autor peruano.', notes: '' },
      { en: 'paint', es: 'pintar', sounds: 'PÉINT', ipa: 'ˈpeɪnt', ex: 'It was painted by Frida Kahlo.', exEs: 'Fue pintado por Frida Kahlo.', notes: '' },
      { en: 'design', es: 'diseñar', sounds: 'di-ZÁIN', ipa: 'dɪˈzaɪn', ex: 'The house was designed by my aunt.', exEs: 'La casa fue diseñada por mi tía.', notes: 'La g no suena.' },
      { en: 'direct', es: 'dirigir (cine)', sounds: 'di-RÉKT', ipa: 'dəˈrɛkt', ex: 'The film was directed by a woman.', exEs: 'La película fue dirigida por una mujer.', notes: '' },
      { en: 'arrest', es: 'arrestar', sounds: 'a-RÉST', ipa: 'əˈrɛst', ex: 'The thief was arrested.', exEs: 'Arrestaron al ladrón.', notes: '' },
      { en: 'fund', es: 'financiar', sounds: 'FÁND', ipa: 'ˈfʌnd', ex: 'The project is funded by the city.', exEs: 'El proyecto es financiado por la ciudad.', notes: '' },
      { en: 'decorate', es: 'decorar', sounds: 'DÉ-ko-reit', ipa: 'ˈdɛkəˌreɪt', ex: 'The cake was decorated with strawberries.', exEs: 'La torta fue decorada con fresas.', notes: '' },
      { en: 'silver', es: 'plata', sounds: 'SÍL-ver', ipa: 'ˈsɪlvər', ex: 'This ring is made of silver.', exEs: 'Este anillo es de plata.', notes: '' },
      { en: 'author', es: 'autor', sounds: 'Ó-zer', ipa: 'ˈɔθər', ex: 'Who is the author?', exEs: '¿Quién es el autor?', notes: '' },
      { en: 'translate', es: 'traducir', sounds: 'TRÆNS-leit', ipa: 'ˈtrænsˌleɪt', ex: 'The book was translated into 40 languages.', exEs: 'El libro fue traducido a 40 idiomas.', notes: '' },
      { en: 'agent', es: 'agente (quien hace la acción)', sounds: 'ÉI-yent', ipa: 'ˈeɪdʒənt', ex: 'The agent is introduced by "by".', exEs: 'El agente se introduce con "by".', notes: 'Término gramatical.' },
      { en: 'wood', es: 'madera', sounds: 'UÚD', ipa: 'ˈwʊd', ex: 'Paper is made from wood.', exEs: 'El papel se hace de madera.', notes: '' }
    ] },
    { type: 'pron', title: '4. "by" con acento', html: `<p><b>by</b> /baɪ/ no se reduce. El acento principal suele caer en el agente, porque es la información nueva: <i>It was painted by <b>FRI</b>da <b>KAH</b>lo.</i></p>`,
      items: [{ en: 'It was written by a Peruvian author.', ipa: 'ɪt wəz ˈrɪtn baɪ ə pəˈruviən ˈɔθər' }, { en: 'The door was opened with a key.', ipa: 'ðə ˈdɔr wəz ˈoʊpənd wɪð ə ˈki' }, { en: 'designed', ipa: 'dɪˈzaɪnd' }, { en: 'author', ipa: 'ˈɔθər' }] },
    { type: 'secrets', items: [
      { t: 'Información nueva al final', d: 'En inglés, la información nueva suele ir al final de la frase. Por eso la pasiva con "by" pone al autor al final cuando es lo importante.' },
      { t: 'Por = by', d: 'En pasiva, "por" casi siempre es "by". "For" significa "para".' },
      { t: 'Menos es más', d: 'Frases como "The thief was arrested by the police" no son incorrectas, pero "by the police" sobra: ¿quién más arresta?' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un museo', lines: [
      { who: 'Guide', en: 'This painting was made by a local artist in 1920.', es: 'Este cuadro fue hecho por una artista local en 1920.' },
      { who: 'You', en: 'It\'s beautiful. What was it painted with?', es: 'Es hermoso. ¿Con qué fue pintado?' },
      { who: 'Guide', en: 'It was painted with natural colors made from plants.', es: 'Fue pintado con colores naturales hechos de plantas.' },
      { who: 'You', en: 'Amazing. And the building?', es: 'Increíble. ¿Y el edificio?' },
      { who: 'Guide', en: 'It was designed by a French architect and built in 1910.', es: 'Fue diseñado por un arquitecto francés y construido en 1910.' },
      { who: 'You', en: 'Is the museum funded by the government?', es: '¿El museo es financiado por el gobierno?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The novel was written ___ a young author.', options: ['by', 'for', 'with'], answer: 0, explain: 'Agente → by.' },
    { type: 'mc', q: 'The door was opened ___ a key.', options: ['with', 'by', 'of'], answer: 0, explain: 'Instrumento → with.' },
    { type: 'mc', q: '¿Cuál suena más natural?', options: ['My wallet was stolen.', 'My wallet was stolen by someone.'], answer: 0, explain: 'Agente desconocido → se omite.' },
    { type: 'fill', q: 'This ring is made ___ silver.', answers: ['of'], explain: 'made of.' },
    { type: 'fill', q: 'Paper is made ___ wood.', answers: ['from'], explain: 'made from.' },
    { type: 'fill', q: 'The book was ___ into 40 languages. (translate)', answers: ['translated'], explain: 'Participio.' },
    { type: 'match', pairs: [['author', 'autor'], ['design', 'diseñar'], ['fund', 'financiar'], ['wood', 'madera']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "This book was written for Vargas Llosa."', answers: ['This book was written by Vargas Llosa.', 'This book was written by Vargas Llosa'], explain: 'por = by.' },
    { type: 'translate', dir: 'es-en', q: 'La torta fue decorada con fresas.', answers: ['The cake was decorated with strawberries'], explain: 'with.' },
    { type: 'speak', say: 'My favorite song was written by a Peruvian singer.', es: 'Habla de una canción, libro o película con by.' }
  ],
  test: [
    { type: 'mc', q: '¿En cuál sobra el agente?', options: ['The thief was arrested by the police.', 'The bridge was designed by a famous engineer.'], answer: 0, explain: 'La policía es obvia.' },
    { type: 'mc', q: 'The soup is made ___ fresh vegetables.', options: ['with', 'by'], answer: 0, explain: 'Ingrediente → with.' },
    { type: 'mc', q: 'The window was broken ___ the wind.', options: ['by', 'with'], answer: 0, explain: 'Causa → by.' },
    { type: 'mc', q: 'The film was ___ by a woman.', options: ['directed', 'direct', 'directing'], answer: 0, explain: 'Participio.' },
    { type: 'listen', say: 'It was painted by a local artist.', options: ['It was painted by a local artist.', 'It was printed by a local artist.', 'It was painted for a local artist.'], answer: 0, explain: 'painted by.' },
    { type: 'fill', q: 'The project is ___ by the city. (financiar)', answers: ['funded'], explain: 'funded.' },
    { type: 'fill', q: 'The house was designed ___ my aunt.', answers: ['by'], explain: 'by.' },
    { type: 'fix', q: 'Corrige: "The cake was decorated by strawberries."', answers: ['The cake was decorated with strawberries.', 'The cake was decorated with strawberries'], explain: 'with.' },
    { type: 'translate', dir: 'es-en', q: 'La casa fue diseñada por mi tía.', answers: ['The house was designed by my aunt'], explain: 'by + agente.' },
    { type: 'order', words: ['by', 'written', 'was', 'it', 'author', 'a', 'young'], answer: 'it was written by a young author', explain: 'Pasiva + by.' }
  ],
  summary: {
    rules: ['by + agente cuando es importante o nuevo.', 'Omitir el agente si es obvio o desconocido.', 'with = instrumento; made of / from = material.'],
    avoid: ['"for" en lugar de "by".', 'Agentes obvios (by people, by someone).'],
    remember: 'Por (agente) = by.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (agent phrase)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Oxford Learner\'s Dictionaries — by', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/by_1' }
  ],
  verification: 'Uso y omisión del agente, by/with y made of/from revisados con la descripción de la voz pasiva inglesa. Personas e instituciones del diálogo son ficticias. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
