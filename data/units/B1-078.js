export default {
  id: 'B1-078',
  objective: 'Usar combinaciones naturales de adjetivo + sustantivo (heavy rain, strong coffee, big mistake) en lugar de traducciones literales.',
  learn: [
    'Una colocación es una combinación de palabras que los nativos usan juntas con frecuencia: heavy rain, no "strong rain".',
    'Clima: heavy rain, strong wind, thick fog, bright sunshine.',
    'Comida y bebida: strong coffee, weak tea, fast food, a balanced diet.',
    'Personas y situaciones: a close friend, a big/serious mistake, a heavy smoker, a tough decision, high prices.'
  ],
  realLife: 'Usar las colocaciones correctas hace que tu inglés suene natural en conversaciones, correos y en la parte de escritura de exámenes B1.',
  prereq: ['B1-076 Make or Do?', 'B1-077 Have and Take Collocations', 'B1-058 Describing People and Things'],
  sections: [
    { type: 'grammar', title: '1. Clima, comida y dinero', html: `
<table class="t"><tr><th>Tema</th><th>✓ Natural</th><th>✗ Traducción literal</th></tr>
<tr><td>Lluvia fuerte</td><td><i><b>heavy</b> rain</i></td><td><i>strong rain</i></td></tr>
<tr><td>Viento fuerte</td><td><i><b>strong</b> wind</i></td><td><i>heavy wind</i> (poco común)</td></tr>
<tr><td>Niebla densa</td><td><i><b>thick</b> fog</i></td><td><i>dense fog</i> (formal)</td></tr>
<tr><td>Café cargado</td><td><i><b>strong</b> coffee</i></td><td><i>loaded coffee</i></td></tr>
<tr><td>Té suave</td><td><i><b>weak</b> tea</i></td><td><i>soft tea</i></td></tr>
<tr><td>Precios altos</td><td><i><b>high</b> prices</i></td><td><i>expensive prices</i></td></tr>
<tr><td>Tráfico pesado</td><td><i><b>heavy</b> traffic</i></td><td><i>strong traffic</i></td></tr></table>
<div class="card inner"><p>Los <b>precios</b> son <i>high/low</i>; las <b>cosas</b> son <i>expensive/cheap</i>. ✗ <i>The prices are expensive.</i> ✓ <i>The prices are high.</i> / ✓ <i>The food is expensive.</i></p></div>` },
    { type: 'grammar', title: '2. Personas y situaciones', html: `
<table class="t"><tr><th>✓ Natural</th><th>Significado</th></tr>
<tr><td><i>a <b>close</b> friend</i></td><td>un amigo cercano / íntimo</td></tr>
<tr><td><i>a <b>big</b> / <b>serious</b> mistake</i></td><td>un error grave (✗ <i>a grave mistake</i>, formal)</td></tr>
<tr><td><i>a <b>heavy</b> smoker</i></td><td>un fumador empedernido</td></tr>
<tr><td><i>a <b>tough</b> / <b>difficult</b> decision</i></td><td>una decisión difícil</td></tr>
<tr><td><i><b>bad</b> luck / <b>good</b> luck</i></td><td>mala / buena suerte</td></tr>
<tr><td><i>a <b>great</b> success</i></td><td>un gran éxito</td></tr>
<tr><td><i><b>fast</b> food / a <b>quick</b> meal</i></td><td>comida rápida / una comida rápida (hecha deprisa)</td></tr></table>
<div class="card inner"><p><b>fast</b> vs <b>quick</b>: <i>fast food, a fast car</i> (velocidad); <i>a quick question, a quick shower</i> (corta duración).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'heavy rain', es: 'lluvia fuerte', sounds: 'JÉ-vi RÉIN', ipa: 'ˈhɛvi ˈreɪn', ex: 'There was heavy rain last night.', exEs: 'Anoche llovió fuerte.', notes: '' },
      { en: 'strong wind', es: 'viento fuerte', sounds: 'STRÓNG UÍND', ipa: 'ˈstrɔŋ ˈwɪnd', ex: 'A strong wind knocked down the tree.', exEs: 'Un viento fuerte derribó el árbol.', notes: '' },
      { en: 'thick fog', es: 'niebla densa', sounds: 'ZÍK FÓG', ipa: 'ˈθɪk ˈfɔg', ex: 'There was thick fog on the highway.', exEs: 'Había niebla densa en la carretera.', notes: '' },
      { en: 'strong coffee', es: 'café cargado', sounds: 'STRÓNG KÓ-fi', ipa: 'ˈstrɔŋ ˈkɔfi', ex: 'I need a strong coffee.', exEs: 'Necesito un café cargado.', notes: '' },
      { en: 'weak tea', es: 'té suave/flojo', sounds: 'UÍIK TÍI', ipa: 'ˈwik ˈti', ex: 'I prefer weak tea.', exEs: 'Prefiero el té suave.', notes: '' },
      { en: 'high prices', es: 'precios altos', sounds: 'JÁI PRÁI-sis', ipa: 'ˈhaɪ ˈpraɪsəz', ex: 'Prices are very high this year.', exEs: 'Los precios están muy altos este año.', notes: '' },
      { en: 'heavy traffic', es: 'tráfico pesado', sounds: 'JÉ-vi TRÁ-fik', ipa: 'ˈhɛvi ˈtræfɪk', ex: 'There was heavy traffic downtown.', exEs: 'Había mucho tráfico en el centro.', notes: '' },
      { en: 'close friend', es: 'amigo cercano', sounds: 'KLÓUS FRÉND', ipa: 'ˈkloʊs ˈfrɛnd', ex: 'She is a close friend.', exEs: 'Es una amiga cercana.', notes: 'close (adj.) con /s/.' },
      { en: 'serious mistake', es: 'error grave', sounds: 'SÍ-ri-os mis-TÉIK', ipa: 'ˈsɪriəs mɪˈsteɪk', ex: 'That was a serious mistake.', exEs: 'Fue un error grave.', notes: '' },
      { en: 'tough decision', es: 'decisión difícil', sounds: 'TÁF di-SÍ-yon', ipa: 'ˈtʌf dɪˈsɪʒən', ex: 'Leaving was a tough decision.', exEs: 'Irme fue una decisión difícil.', notes: 'tough rima con stuff.' },
      { en: 'bad luck', es: 'mala suerte', sounds: 'BÁD LÁK', ipa: 'ˈbæd ˈlʌk', ex: 'What bad luck!', exEs: '¡Qué mala suerte!', notes: '' },
      { en: 'balanced diet', es: 'dieta equilibrada', sounds: 'BÁ-lanst DÁI-et', ipa: 'ˈbælənst ˈdaɪət', ex: 'Eat a balanced diet.', exEs: 'Lleva una dieta equilibrada.', notes: '' }
    ] },
    { type: 'pron', title: '4. close: adjetivo vs verbo', html: `<p><i>close</i> adjetivo (cercano) termina en <b>/s/</b>: <i>a close friend</i> /kloʊs/. <i>close</i> verbo (cerrar) termina en <b>/z/</b>: <i>close the door</i> /kloʊz/. <i>tough</i> se dice /tʌf/: la gh suena como f.</p>`,
      items: [{ en: 'a close friend', ipa: 'ə ˈkloʊs ˈfrɛnd' }, { en: 'close the door', ipa: 'ˈkloʊz ðə ˈdɔr' }, { en: 'tough', ipa: 'ˈtʌf' }, { en: 'heavy traffic', ipa: 'ˈhɛvi ˈtræfɪk' }] },
    { type: 'secrets', items: [
      { t: 'Aprende en parejas', d: 'Nunca anotes solo "rain = lluvia". Anota "heavy rain = lluvia fuerte". Aprender la pareja te ahorra errores de traducción.' },
      { t: 'Precios vs cosas', d: 'Truco rápido: prices/salary/cost → high/low. Product/restaurant/hotel → expensive/cheap.' },
      { t: 'Corpus y diccionarios', d: 'Los diccionarios de colocaciones y los ejemplos de los diccionarios para estudiantes muestran qué adjetivos van con cada sustantivo. Úsalos cuando dudes.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un mal día', lines: [
      { who: 'Friend', en: "You look tired. Are you OK?", es: 'Te ves cansada. ¿Estás bien?' },
      { who: 'You', en: "What a day! There was heavy rain and heavy traffic, so I was late for work.", es: '¡Qué día! Hubo lluvia fuerte y mucho tráfico, así que llegué tarde al trabajo.' },
      { who: 'Friend', en: 'Oh no. Bad luck!', es: 'Ay, no. ¡Qué mala suerte!' },
      { who: 'You', en: "And I made a serious mistake in a report. My boss wasn't happy.", es: 'Y cometí un error grave en un informe. Mi jefe no estaba contento.' },
      { who: 'Friend', en: "Everyone makes mistakes. Do you want a strong coffee?", es: 'Todos cometemos errores. ¿Quieres un café cargado?' },
      { who: 'You', en: "Yes, please. You're a really close friend, you know that?", es: 'Sí, por favor. Eres una amiga muy cercana, ¿lo sabías?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Lluvia fuerte:', options: ['heavy rain', 'strong rain'], answer: 0, explain: 'heavy rain.' },
    { type: 'mc', q: 'Café cargado:', options: ['strong coffee', 'heavy coffee'], answer: 0, explain: 'strong coffee.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['The prices are high.', 'The prices are expensive.'], answer: 0, explain: 'Precios → high.' },
    { type: 'fill', q: 'She is a ___ friend. (cercana)', answers: ['close', 'good'], explain: 'close friend.' },
    { type: 'fill', q: 'Leaving was a ___ decision. (difícil)', answers: ['tough', 'difficult', 'hard'], explain: 'tough decision.' },
    { type: 'fill', q: 'There was ___ fog on the highway. (densa)', answers: ['thick'], explain: 'thick fog.' },
    { type: 'match', pairs: [['weak tea', 'té suave'], ['bad luck', 'mala suerte'], ['balanced diet', 'dieta equilibrada'], ['heavy traffic', 'tráfico pesado']], explain: 'Colocaciones.' },
    { type: 'fix', q: 'Corrige: "There was a lot of strong rain yesterday."', answers: ['There was a lot of heavy rain yesterday.', 'There was heavy rain yesterday.', 'There was a lot of heavy rain yesterday'], explain: 'heavy rain.' },
    { type: 'translate', dir: 'es-en', q: 'Fue un error grave.', answers: ['It was a serious mistake', 'That was a serious mistake', 'It was a big mistake', 'That was a big mistake'], explain: 'serious/big mistake.' },
    { type: 'speak', say: "There was heavy rain and heavy traffic, so I was late.", es: 'Explica por qué llegaste tarde.' },
    { type: 'write', q: 'Describe el clima y un problema de tu ciudad en 3–4 oraciones con al menos 4 colocaciones adjetivo + sustantivo.', model: "In my city there is thick fog in winter and strong wind near the sea. The biggest problem is heavy traffic in the mornings. Also, prices are very high, so many people eat fast food instead of a balanced diet.", checklist: ['Usé al menos 4 colocaciones', 'Usé high con prices', 'Usé heavy con rain o traffic'] }
  ],
  test: [
    { type: 'mc', q: 'Viento fuerte:', options: ['strong wind', 'heavy wind'], answer: 0, explain: 'strong wind.' },
    { type: 'mc', q: '"a quick question" =', options: ['una pregunta corta', 'una pregunta veloz'], answer: 0, explain: 'quick = breve.' },
    { type: 'mc', q: '"close" en "a close friend" termina en…', options: ['/s/', '/z/'], answer: 0, explain: 'Adjetivo → /s/.' },
    { type: 'mc', q: 'Fumador empedernido:', options: ['a heavy smoker', 'a strong smoker'], answer: 0, explain: 'heavy smoker.' },
    { type: 'listen', say: "Do you want a strong coffee?", options: ["Do you want a strong coffee?", "Do you want a weak coffee?", "Do you want a strong tea?"], answer: 0, explain: 'strong coffee.' },
    { type: 'fill', q: 'What ___ luck! (mala)', answers: ['bad'], explain: 'bad luck.' },
    { type: 'fill', q: 'I prefer ___ tea. (suave)', answers: ['weak'], explain: 'weak tea.' },
    { type: 'fix', q: 'Corrige: "The salaries here are very expensive."', answers: ['The salaries here are very high.', 'The salaries here are very high'], explain: 'salaries → high.' },
    { type: 'translate', dir: 'es-en', q: 'Había mucho tráfico en el centro.', answers: ['There was heavy traffic downtown', 'There was heavy traffic in the city center', 'There was a lot of traffic downtown', 'There was heavy traffic in the center'], explain: 'heavy traffic.' },
    { type: 'order', words: ['a', 'Eat', 'diet', 'balanced'], answer: 'Eat a balanced diet', explain: 'balanced diet.' }
  ],
  summary: {
    rules: ['heavy rain/traffic; strong wind/coffee; thick fog; weak tea.', 'Precios y sueldos: high/low. Cosas: expensive/cheap.', 'close friend, serious mistake, tough decision.'],
    avoid: ['strong rain.', 'expensive prices.', 'Aprender sustantivos sin su adjetivo típico.'],
    remember: 'Aprende palabras en parejas.'
  },
  sources: [
    { name: 'Wikipedia — Collocation', url: 'https://en.wikipedia.org/wiki/Collocation' },
    { name: 'Wikipedia — Light verb', url: 'https://en.wikipedia.org/wiki/Light_verb' }
  ],
  verification: 'Concepto de colocación revisado con el artículo citado; las combinaciones adjetivo + sustantivo siguen el uso estándar de diccionarios para estudiantes (no se contrastaron una por una con un corpus). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
