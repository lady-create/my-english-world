export default {
  id: 'A2-098',
  objective: 'Consolidar el vocabulario clave del nivel A2 organizado en colocaciones (make, do, take, have, get), phrasal verbs frecuentes y familias de palabras, con técnicas para recordarlo a largo plazo.',
  learn: [
    'Aprende palabras en bloques (colocaciones): take a photo, have a shower, make a decision, do exercise.',
    'Phrasal verbs A2: look for, find out, pick up, give back, fill in, turn on/off, try on, get up.',
    'Familias de palabras: decide → decision; health → healthy; danger → dangerous; comfort → comfortable.',
    'Repaso espaciado: repasa hoy, mañana, en 3 días y en una semana (las tarjetas de la app lo hacen por ti).'
  ],
  realLife: 'Un vocabulario organizado en bloques te permite hablar más rápido y con menos errores, porque no construyes cada frase palabra por palabra.',
  prereq: ['A1-098 Vocabulary Consolidation A1', 'A2-096 Common Mistakes A2'],
  sections: [
    { type: 'grammar', title: '1. Colocaciones con verbos básicos', html: `
<table class="t"><tr><th>take</th><th>have</th><th>make</th><th>do</th><th>get</th></tr>
<tr><td>a photo<br>a shower<br>a break<br>a taxi<br>medicine</td><td>breakfast / lunch<br>a party<br>a good time<br>a problem<br>a headache</td><td>a decision<br>a mistake<br>a plan<br>money<br>friends</td><td>homework<br>exercise<br>the dishes<br>a course<br>your best</td><td>married<br>a job<br>tired / better<br>home<br>an email</td></tr></table>
<p><b>Truco:</b> en español "tomar una foto", "darse una ducha", "tomar una decisión" usan otros verbos. Memoriza el bloque entero: <i><b>take</b> a photo, <b>take/have</b> a shower, <b>make</b> a decision</i>.</p>` },
    { type: 'grammar', title: '2. Phrasal verbs y familias de palabras', html: `
<table class="t"><tr><th>Phrasal verb</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>look for</td><td>buscar</td><td>I'm <b>looking for</b> my keys.</td></tr>
<tr><td>find out</td><td>averiguar, enterarse</td><td>I <b>found out</b> the truth.</td></tr>
<tr><td>pick up</td><td>recoger</td><td>Can you <b>pick</b> me <b>up</b> at 8?</td></tr>
<tr><td>give back</td><td>devolver</td><td>I'll <b>give</b> it <b>back</b> tomorrow.</td></tr>
<tr><td>fill in / out</td><td>llenar (formulario)</td><td>Please <b>fill in</b> this form.</td></tr>
<tr><td>turn on / off</td><td>encender / apagar</td><td><b>Turn off</b> the lights.</td></tr>
<tr><td>try on</td><td>probarse</td><td>Can I <b>try</b> it <b>on</b>?</td></tr>
<tr><td>get up</td><td>levantarse</td><td>I <b>get up</b> at 6.</td></tr></table>
<div class="card inner"><p><b>Familias de palabras</b> (verbo → sustantivo → adjetivo):</p>
<p>decide → <b>decision</b> · health → <b>healthy</b> · danger → <b>dangerous</b> · comfort → <b>comfortable</b> · relax → <b>relaxing / relaxed</b> · help → <b>helpful</b> · care → <b>careful / carefully</b> · success → <b>successful</b></p>
<p>Sufijos útiles: <b>-ful</b> (con), <b>-less</b> (sin): <i>useful / useless, careful / careless</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'make a decision', es: 'tomar una decisión', sounds: 'méik a di-SÍ-yon', ipa: 'ˈmeɪk ə dɪˈsɪʒn', ex: 'I need to make a decision.', exEs: 'Necesito tomar una decisión.', notes: 'Forma general (EE. UU.).' },
      { en: 'take a break', es: 'tomar un descanso', sounds: 'téik a BRÉIK', ipa: 'ˈteɪk ə ˈbreɪk', ex: "Let's take a break.", exEs: 'Tomemos un descanso.', notes: '' },
      { en: 'have a good time', es: 'pasarla bien', sounds: 'jæv a gud TÁIM', ipa: 'ˈhæv ə ˈɡʊd ˈtaɪm', ex: 'We had a good time at the party.', exEs: 'La pasamos bien en la fiesta.', notes: '' },
      { en: 'do your best', es: 'hacer lo mejor posible', sounds: 'du yor BÉST', ipa: 'ˈdu jər ˈbɛst', ex: "Don't worry. Just do your best.", exEs: 'No te preocupes. Solo da lo mejor de ti.', notes: '' },
      { en: 'get married', es: 'casarse', sounds: 'guet MÉ-rid', ipa: 'ˈɡɛt ˈmɛrid', ex: 'They got married in May.', exEs: 'Se casaron en mayo.', notes: '' },
      { en: 'find out', es: 'averiguar, enterarse', sounds: 'faind ÁUT', ipa: 'ˌfaɪnd ˈaʊt', ex: 'I found out about the party yesterday.', exEs: 'Me enteré de la fiesta ayer.', notes: 'Pasado: found.' },
      { en: 'look for', es: 'buscar', sounds: 'LÚK for', ipa: 'ˈlʊk fər', ex: "I'm looking for a new job.", exEs: 'Estoy buscando un nuevo trabajo.', notes: '' },
      { en: 'give back', es: 'devolver', sounds: 'guiv BÆK', ipa: 'ˌɡɪv ˈbæk', ex: 'Give it back, please.', exEs: 'Devuélvelo, por favor.', notes: '' },
      { en: 'fill in', es: 'llenar (un formulario)', sounds: 'fil ÍN', ipa: 'ˌfɪl ˈɪn', ex: 'Fill in your name here.', exEs: 'Escribe tu nombre aquí.', notes: 'EE. UU.: fill out.' },
      { en: 'helpful', es: 'útil, servicial', sounds: 'JÉLP-fol', ipa: 'ˈhɛlpfəl', ex: 'The staff were very helpful.', exEs: 'El personal fue muy servicial.', notes: 'help + -ful.' },
      { en: 'useless', es: 'inútil', sounds: 'IÚS-les', ipa: 'ˈjusləs', ex: 'This app is useless.', exEs: 'Esta app es inútil.', notes: 'use + -less.' },
      { en: 'successful', es: 'exitoso', sounds: 'sak-SÉS-fol', ipa: 'səkˈsɛsfəl', ex: 'Her business is very successful.', exEs: 'Su negocio es muy exitoso.', notes: 'success + -ful.' }
    ] },
    { type: 'pron', title: '4. Phrasal verbs: acento en la partícula', html: `<p>En los phrasal verbs, la partícula suele llevar el acento: <i>find <b>OUT</b>, pick <b>UP</b>, give <b>BACK</b>, turn <b>OFF</b></i>. Con preposiciones como <i>look for</i>, el acento va en el verbo: <i><b>LOOK</b> for</i>.</p>`,
      items: [{ en: 'find out', ipa: 'ˌfaɪnd ˈaʊt' }, { en: 'pick me up', ipa: 'ˈpɪk mi ˈʌp' }, { en: "I'm looking for my keys.", ipa: 'aɪm ˈlʊkɪŋ fər maɪ ˈkiz' }, { en: 'make a decision', ipa: 'ˈmeɪk ə dɪˈsɪʒn' }] },
    { type: 'secrets', items: [
      { t: 'Cuaderno de bloques', d: 'No anotes "decision = decisión". Anota "make a decision = tomar una decisión" y un ejemplo tuyo. El bloque es lo que usarás al hablar.' },
      { t: 'Repaso espaciado', d: 'La sección de Repasos de la app programa tus tarjetas: repásalas cada día unos minutos. Es la forma más eficaz y gratuita de no olvidar.' },
      { t: 'Pronombre en el medio', d: 'Con phrasal verbs separables, el pronombre va en el medio: pick it up, give it back, turn it off (no ✗ pick up it).' },
      { t: '-ful y -less', d: 'Con estos sufijos puedes "duplicar" tu vocabulario: careful/careless, useful/useless, helpful/helpless, painful/painless.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un día de trámites', lines: [
      { who: 'Friend', en: 'What are you doing?', es: '¿Qué estás haciendo?' },
      { who: 'You', en: "I'm looking for my passport. I need to fill in a form at the embassy.", es: 'Estoy buscando mi pasaporte. Tengo que llenar un formulario en la embajada.' },
      { who: 'Friend', en: 'Did you find out what time it opens?', es: '¿Averiguaste a qué hora abre?' },
      { who: 'You', en: "Yes, at nine. Can you pick me up at eight thirty?", es: 'Sí, a las nueve. ¿Puedes recogerme a las ocho y media?' },
      { who: 'Friend', en: "Sure. And give me back my umbrella, please! You borrowed it last week.", es: 'Claro. ¡Y devuélveme mi paraguas, por favor! Me lo pediste prestado la semana pasada.' },
      { who: 'You', en: "Oops! OK, I'll give it back tomorrow. I promise!", es: '¡Ups! Bueno, te lo devuelvo mañana. ¡Lo prometo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Tomar una decisión":', options: ['take a decision', 'make a decision', 'do a decision'], answer: 1, explain: 'make a decision (take a decision solo se oye en inglés británico).' },
    { type: 'mc', q: '"Hacer ejercicio":', options: ['make exercise', 'do exercise', 'take exercise'], answer: 1, explain: 'do exercise.' },
    { type: 'mc', q: '"Pasarla bien":', options: ['have a good time', 'make a good time', 'take a good time'], answer: 0, explain: 'have a good time.' },
    { type: 'fill', q: "I'm looking ___ my keys.", answers: ['for'], explain: 'look for.' },
    { type: 'fill', q: 'I found ___ the truth yesterday.', answers: ['out'], explain: 'find out.' },
    { type: 'fill', q: 'danger → ___ (adjetivo)', answers: ['dangerous'], explain: '-ous.' },
    { type: 'match', pairs: [['take', 'a photo'], ['make', 'a mistake'], ['do', 'the dishes'], ['get', 'married']], explain: 'Colocaciones.' },
    { type: 'fix', q: 'Corrige: "Can you pick up me at eight?"', answers: ['Can you pick me up at eight?', 'Can you pick me up at 8?', 'Can you pick me up at eight'], explain: 'Pronombre en el medio.' },
    { type: 'translate', dir: 'es-en', q: 'Tomemos un descanso.', answers: ["Let's take a break", 'Let us take a break', "Let's have a break", "Let's take a break."], explain: 'take a break.' },
    { type: 'match', pairs: [['useful', 'útil'], ['useless', 'inútil'], ['careful', 'cuidadoso'], ['careless', 'descuidado']], explain: '-ful / -less.' }
  ],
  test: [
    { type: 'mc', q: 'I always ___ a shower in the morning.', options: ['make', 'take', 'do'], answer: 1, explain: 'take a shower.' },
    { type: 'mc', q: 'They ___ married last year.', options: ['got', 'made', 'did'], answer: 0, explain: 'get married.' },
    { type: 'mc', q: '"Give it back" significa…', options: ['Dámelo.', 'Devuélvelo.', 'Regálalo.'], answer: 1, explain: 'give back = devolver.' },
    { type: 'mc', q: 'decide → ___ (sustantivo)', options: ['decision', 'decidement', 'decisive'], answer: 0, explain: 'decision.' },
    { type: 'listen', say: "I'm looking for a new job.", options: ["I'm looking for a new job.", "I'm looking at a new job.", "I'm looking after a new job."], answer: 0, explain: 'look for = buscar.' },
    { type: 'fill', q: 'Please fill ___ this form. (llenar)', answers: ['in', 'out'], explain: 'fill in / out.' },
    { type: 'fill', q: 'The staff were very ___ . (servicial: help + -ful)', answers: ['helpful'], explain: 'helpful.' },
    { type: 'fix', q: 'Corrige: "I made my homework."', answers: ['I did my homework.', 'I did my homework'], explain: 'do homework.' },
    { type: 'translate', dir: 'es-en', q: 'Me enteré de la fiesta ayer.', answers: ['I found out about the party yesterday', 'I found out about the party yesterday.', 'Yesterday I found out about the party'], explain: 'find out about.' },
    { type: 'order', words: ['it', 'Turn', 'please', 'off,'], answer: 'Turn it off, please', alts: ['Please turn it off'], explain: 'Pronombre en el medio.' }
  ],
  summary: {
    rules: ['Aprende en bloques: take a photo, make a decision, do exercise, have a good time, get married.', 'Phrasal verbs: look for, find out, pick up, give back, fill in, turn off, try on.', 'Familias: decide → decision; danger → dangerous; help → helpful.', 'Pronombre en medio: pick it up.'],
    avoid: ['"make homework" / "do a mistake".', '"pick up me".', 'Memorizar palabras sueltas sin ejemplo.'],
    remember: 'Bloques + repaso espaciado = vocabulario para siempre.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — decision', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/decision' },
    { name: 'Wikipedia — Spaced repetition', url: 'https://en.wikipedia.org/wiki/Spaced_repetition' }
  ],
  verification: 'Colocaciones y phrasal verbs verificados con los ejemplos del diccionario Oxford. "Take a decision" se usa en inglés británico, pero "make a decision" es la forma general y la única habitual en EE. UU.; se enseña make. Transcripciones según la clave americana de Oxford.'
};
