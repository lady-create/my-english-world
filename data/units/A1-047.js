export default {
  id: 'A1-047',
  objective: 'Pedir direcciones con cortesía y entender las respuestas: Excuse me, how do I get to…? / Is there a… near here?',
  learn: [
    'Frases para iniciar: Excuse me, sorry to bother you.',
    'Cuatro formas de pedir direcciones.',
    'Cómo confirmar y pedir que repitan.',
    'Cómo agradecer y reaccionar cuando la persona no sabe.'
  ],
  realLife: 'En un viaje, en una ciudad nueva o cuando tu teléfono se queda sin batería, preguntar a alguien en la calle es inevitable.',
  prereq: ['A1-042 There Is / There Are: Negative and Questions', 'A1-045 Next to, Between, Opposite'],
  sections: [
    { type: 'text', title: '1. Cómo pedir direcciones', html: `
<p><b>1. Llama la atención con cortesía:</b> <i>Excuse me…</i> / <i>Sorry to bother you…</i> (Perdone que le moleste…)</p>
<p><b>2. Pregunta</b> (de más directa a más cortés):</p>
<ul><li><i>Where is the train station?</i> (¿Dónde está la estación?)</li>
<li><i>Is there a pharmacy near here?</i> (¿Hay una farmacia cerca?)</li>
<li><i>How do I get to the museum?</i> (¿Cómo llego al museo?)</li>
<li><i>Can you tell me the way to the beach?</i> (¿Me puede indicar el camino a la playa?)</li>
<li><i>Could you tell me where the bank is?</i> (¿Podría decirme dónde está el banco?) — fíjate: <b>where the bank is</b>, sin invertir.</li></ul>
<p><b>3. Confirma la distancia:</b> <i>Is it far?</i> (¿Está lejos?) · <i>Can I walk there?</i> (¿Puedo ir caminando?) · <i>How long does it take?</i> (¿Cuánto se tarda?)</p>` },
    { type: 'grammar', title: '2. Cuando no entiendes', html: `
<ul><li><i>Sorry, could you repeat that?</i> (¿Podría repetirlo?)</li>
<li><i>Could you speak more slowly, please?</i> (¿Podría hablar más despacio?)</li>
<li><i>So, I go straight and turn left?</i> (Entonces, ¿sigo recto y giro a la izquierda?) — repetir lo que entendiste es la mejor estrategia.</li>
<li><i>Can you show me on the map?</i> (¿Me lo puede mostrar en el mapa?)</li></ul>
<p><b>Si la persona no sabe:</b> te dirá <i>Sorry, I'm not from around here.</i> (Lo siento, no soy de aquí.) Responde: <i>No problem, thanks anyway!</i> (¡No pasa nada, gracias igual!)</p>
<p><b>Para agradecer:</b> <i>Thank you so much!</i> / <i>Thanks for your help!</i></p>
<p><b>Preguntas indirectas:</b> después de <i>Could you tell me…</i> o <i>Do you know…</i>, el orden es de afirmación: <i>Do you know where the station <b>is</b>?</i> (no "where is the station?"). Lo profundizarás en A2.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Excuse me', es: 'Disculpe, perdone', sounds: 'iks-KIÚZ mi', ipa: 'ɪkˈskjuz mi', ex: 'Excuse me, where is the station?', exEs: 'Disculpe, ¿dónde está la estación?', notes: 'Para llamar la atención. Sorry = para pedir perdón.' },
      { en: 'How do I get to…?', es: '¿Cómo llego a…?', sounds: 'jau du ai GUÉT tu', ipa: 'haʊ du aɪ ˈɡɛt tə', ex: 'How do I get to the museum?', exEs: '¿Cómo llego al museo?', notes: 'get to = llegar a.' },
      { en: 'the way to', es: 'el camino a', sounds: 'de UÉI tu', ipa: 'ðə ˈweɪ tə', ex: 'Can you tell me the way to the beach?', exEs: '¿Me indica el camino a la playa?', notes: 'way = camino, manera.' },
      { en: 'far', es: 'lejos', sounds: 'far', ipa: 'fɑr', ex: 'Is it far from here?', exEs: '¿Está lejos de aquí?', notes: 'far FROM.' },
      { en: 'How long does it take?', es: '¿Cuánto se tarda?', sounds: 'jau LÓNG daz it TÉIK', ipa: 'haʊ ˈlɔŋ dəz ɪt ˈteɪk', ex: 'How long does it take to walk there?', exEs: '¿Cuánto se tarda caminando?', notes: 'take = tardar (tiempo).' },
      { en: 'museum', es: 'museo', sounds: 'miu-ZÍ-am', ipa: 'mjuˈziəm', ex: "The museum is on the left.", exEs: 'El museo está a la izquierda.', notes: 'Acento en la segunda sílaba.' },
      { en: 'train station', es: 'estación de tren', sounds: 'TRÉIN stei-shen', ipa: 'ˈtreɪn ˌsteɪʃən', ex: 'Where is the train station?', exEs: '¿Dónde está la estación de tren?', notes: 'Acento en train.' },
      { en: 'map', es: 'mapa', sounds: 'map', ipa: 'mæp', ex: 'Can you show me on the map?', exEs: '¿Me lo muestra en el mapa?', notes: '/æ/ abierta.' },
      { en: "I'm not from around here.", es: 'No soy de aquí.', sounds: 'aim not from a-RÁUND jir', ipa: 'aɪm ˈnɑt frəm əˈraʊnd ˈhɪr', ex: "Sorry, I'm not from around here.", exEs: 'Lo siento, no soy de aquí.', notes: 'Respuesta frecuente.' },
      { en: 'Thanks anyway!', es: '¡Gracias de todas formas!', sounds: 'zanks É-ni-uei', ipa: 'ˈθæŋks ˈɛniˌweɪ', ex: 'No problem, thanks anyway!', exEs: '¡No pasa nada, gracias igual!', notes: 'Cuando no te pudieron ayudar.' }
    ] },
    { type: 'pron', title: '4. Entonación amable', html: `<p>Empieza con <i>Excuse me</i> en tono amable (subiendo un poco) y haz una pausa antes de la pregunta.</p>`,
      items: [{ en: 'Excuse me, how do I get to the museum?', ipa: 'ɪkˈskjuz mi | haʊ du aɪ ˈɡɛt tə ðə mjuˈziəm' }, { en: 'Is it far from here?', ipa: 'ɪz ɪt ˈfɑr frəm ˈhɪr ↗' }, { en: 'Could you speak more slowly, please?', ipa: 'kʊd jə ˈspik mɔr ˈsloʊli ˈpliz' }, { en: 'Thank you so much!', ipa: 'ˈθæŋk ju ˈsoʊ ˈmʌtʃ' }] },
    { type: 'secrets', items: [
      { t: 'Excuse me vs. Sorry', d: 'Excuse me = para llamar la atención o pasar entre la gente. Sorry = para disculparte por algo que hiciste. Para pedir direcciones, empieza con Excuse me.' },
      { t: 'Repite para confirmar', d: 'La técnica de los guías: repite lo que entendiste con entonación de pregunta: "Second street on the right?" Así la persona corrige si hace falta.' },
      { t: 'Landmarks', d: 'La gente suele dar referencias (landmarks): You\'ll see a big church. Escucha nombres de lugares visibles: son más fáciles de recordar que los nombres de calles.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una ciudad nueva', lines: [
      { who: 'You', en: 'Excuse me, how do I get to the train station?', es: 'Disculpe, ¿cómo llego a la estación de tren?' },
      { who: 'Man', en: "Sorry, I'm not from around here.", es: 'Lo siento, no soy de aquí.' },
      { who: 'You', en: 'No problem, thanks anyway!', es: '¡No pasa nada, gracias igual!' },
      { who: 'You', en: 'Sorry to bother you. Is the train station far from here?', es: 'Perdone que la moleste. ¿La estación de tren está lejos de aquí?' },
      { who: 'Woman', en: "No, it's about ten minutes on foot. Can I show you on the map?", es: 'No, está a unos diez minutos a pie. ¿Se lo muestro en el mapa?' },
      { who: 'You', en: 'Yes, please! Thank you so much.', es: '¡Sí, por favor! Muchas gracias.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Para llamar la atención de un desconocido:', options: ['Excuse me', 'Sorry for', 'Hey you'], answer: 0, explain: 'Excuse me.' },
    { type: 'mc', q: '"¿Cómo llego al museo?" =', options: ['How I arrive the museum?', 'How do I get to the museum?', 'How go to museum?'], answer: 1, explain: 'How do I get to…?' },
    { type: 'mc', q: '"¿Está lejos?" =', options: ['Is it far?', 'Is it long?', 'Is far?'], answer: 0, explain: 'far.' },
    { type: 'mc', q: 'Respuesta cuando no te pueden ayudar:', options: ['Thanks anyway!', "You're welcome!", 'Excuse me!'], answer: 0, explain: 'Gracias igual.' },
    { type: 'fill', q: 'How long does it ___ to walk there?', answers: ['take'], explain: 'take = tardar.' },
    { type: 'fill', q: 'Could you speak more ___, please? (despacio)', answers: ['slowly'], explain: 'slowly.' },
    { type: 'order', words: ['is', 'Could', 'you', 'the', 'tell', 'me', 'where', 'bank'], answer: 'Could you tell me where the bank is', explain: 'Pregunta indirecta: where the bank is.' },
    { type: 'match', pairs: [['far', 'lejos'], ['map', 'mapa'], ['the way to', 'el camino a'], ['on foot', 'a pie']], explain: 'Vocabulario.' },
    { type: 'translate', dir: 'es-en', q: 'Lo siento, no soy de aquí.', answers: ["Sorry, I'm not from around here", "Sorry, I'm not from here", "I'm sorry, I'm not from around here", "I'm sorry, I'm not from here"], explain: "I'm not from around here." },
    { type: 'speak', say: 'Excuse me, how do I get to the train station? Is it far from here?', es: 'Disculpe, ¿cómo llego a la estación de tren? ¿Está lejos de aquí?' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Do you know where is the station?', 'Do you know where the station is?', 'Do you know the station where is?'], answer: 1, explain: 'Pregunta indirecta.' },
    { type: 'mc', q: '"Sorry to bother you" significa…', options: ['Perdone que le moleste.', 'Lo siento, estoy aburrida.', 'No me moleste.'], answer: 0, explain: 'bother = molestar.' },
    { type: 'mc', q: '"How long does it take?" pregunta por…', options: ['la distancia en metros', 'el tiempo que se tarda', 'el precio'], answer: 1, explain: 'take = tardar.' },
    { type: 'mc', q: '¿Qué estrategia ayuda a confirmar?', options: ['Repetir lo que entendiste como pregunta', 'Decir "OK" aunque no entiendas', 'Hablar en español'], answer: 0, explain: 'Repetir para confirmar.' },
    { type: 'fill', q: '___ me, where is the museum?', answers: ['Excuse'], explain: 'Excuse me.' },
    { type: 'fill', q: 'Can you tell me the ___ to the beach? (camino)', answers: ['way'], explain: 'the way to.' },
    { type: 'fill', q: 'Is it far ___ here?', answers: ['from'], explain: 'far from.' },
    { type: 'fix', q: 'Corrige: "How I get to the station?"', answers: ['How do I get to the station?', 'How do I get to the station'], explain: 'Falta do.' },
    { type: 'translate', dir: 'es-en', q: '¿Me lo puede mostrar en el mapa?', answers: ['Can you show me on the map?', 'Could you show me on the map?'], explain: 'show me on the map.' },
    { type: 'translate', dir: 'es-en', q: '¿Hay una farmacia cerca?', answers: ['Is there a pharmacy near here?', 'Is there a pharmacy nearby?', 'Is there a drugstore near here?', 'Is there a drugstore nearby?'], explain: 'Is there… near here?' }
  ],
  summary: {
    rules: ['Excuse me / Sorry to bother you + pregunta.', 'Where is…? / Is there a… near here? / How do I get to…? / Can you tell me the way to…?', 'Is it far? / How long does it take?', 'Pregunta indirecta: Do you know where the station is?'],
    avoid: ['"How I get to…?"', '"Do you know where is…?"', 'Empezar con "Hey!" a un desconocido.'],
    remember: 'Repite lo que entendiste para confirmar.'
  },
  sources: [
    { name: 'Cambridge Dictionary — direction', url: 'https://dictionary.cambridge.org/dictionary/english/direction' },
    { name: 'Cambridge Dictionary — Indirect questions', url: 'https://dictionary.cambridge.org/grammar/british-grammar/questions-indirect-questions' }
  ],
  verification: 'Funciones comunicativas contrastadas con British Council y Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
