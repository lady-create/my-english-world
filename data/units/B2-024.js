export default {
  id: 'B2-024',
  objective: 'Reportar preguntas complejas: con whether (or not), con preposiciones, con wh- + to + verbo, varias preguntas seguidas, y preguntas indirectas de cortesía.',
  learn: [
    'Orden de afirmación, sin do/does/did: She asked where I lived. (✗ where did I live)',
    'whether para opciones o en textos formales: He asked whether (or not) I was coming. / whether to stay or leave.',
    'wh- + to + verbo: I asked him what to do. She wondered how to get there.',
    'Preposición: She asked who I was talking to. / (formal) to whom I was talking.'
  ],
  realLife: 'Para contar entrevistas, consultas médicas, interrogatorios, encuestas y para hacer preguntas educadas a desconocidos.',
  prereq: ['B1-044 Reported Questions', 'B2-021 Reporting Verb Patterns', 'B1-042 Tense Backshift'],
  sections: [
    { type: 'grammar', title: '1. Estructuras avanzadas', html: `
<table class="t"><tr><th>Directa</th><th>Reportada</th></tr>
<tr><td><i>"Are you coming or not?"</i></td><td><i>He asked <b>whether or not</b> I was coming.</i></td></tr>
<tr><td><i>"Should I stay or leave?"</i></td><td><i>She couldn't decide <b>whether to stay or leave</b>.</i></td></tr>
<tr><td><i>"What should I do?"</i></td><td><i>I asked him <b>what to do</b>.</i></td></tr>
<tr><td><i>"Who are you talking to?"</i></td><td><i>She asked <b>who I was talking to</b>.</i></td></tr>
<tr><td><i>"How long have you lived here, and do you like it?"</i></td><td><i>He asked <b>how long I had lived</b> there <b>and whether I liked</b> it.</i></td></tr></table>
<div class="card inner"><p><b>whether vs. if:</b> después de preposición y antes de <i>to</i> solo se usa <i>whether</i>: <i>It depends <b>on whether</b> it rains.</i> · <i>I'm not sure <b>whether to</b> go.</i></p></div>` },
    { type: 'grammar', title: '2. Preguntas indirectas de cortesía', html: `
<table class="t"><tr><th>Directa (más brusca)</th><th>Indirecta (más educada)</th></tr>
<tr><td><i>Where is the station?</i></td><td><i>Could you tell me <b>where the station is</b>?</i></td></tr>
<tr><td><i>Does this bus go downtown?</i></td><td><i>Do you know <b>if this bus goes</b> downtown?</i></td></tr>
<tr><td><i>When does it open?</i></td><td><i>I was wondering <b>when it opens</b>.</i></td></tr></table>
<div class="card inner"><p>Aquí no hay backshift porque no reportas: preguntas ahora. Pero sí cambia el orden: sujeto + verbo.<br>Verbos útiles para reportar: <i>ask, want to know, wonder, inquire</i> (formal), <i>query</i> (formal).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'wonder', es: 'preguntarse', sounds: 'UÁN-der', ipa: 'ˈwʌndər', ex: 'I wonder where she is.', exEs: 'Me pregunto dónde estará.', notes: '' },
      { en: 'whether', es: 'si (entre opciones)', sounds: 'UÉ-der', ipa: 'ˈwɛðər', ex: "I don't know whether to laugh or cry.", exEs: 'No sé si reír o llorar.', notes: 'Suena igual que weather.' },
      { en: 'inquire', es: 'preguntar, informarse (formal)', sounds: 'in-KUÁIR', ipa: 'ɪnˈkwaɪər', ex: 'She inquired about the price.', exEs: 'Preguntó por el precio.', notes: 'Británico: enquire.' },
      { en: 'want to know', es: 'querer saber', sounds: 'uant tu NÓU', ipa: 'ˈwɑnt tə ˈnoʊ', ex: 'They wanted to know how old I was.', exEs: 'Querían saber cuántos años tenía.', notes: '' },
      { en: 'interviewer', es: 'entrevistador', sounds: 'ÍN-ter-viu-er', ipa: 'ˈɪntərˌvjuər', ex: 'The interviewer asked why I wanted the job.', exEs: 'El entrevistador preguntó por qué quería el trabajo.', notes: '' },
      { en: 'depend on', es: 'depender de', sounds: 'di-PÉND on', ipa: 'dɪˈpɛnd ɑn', ex: 'It depends on whether we have time.', exEs: 'Depende de si tenemos tiempo.', notes: '' },
      { en: 'symptom', es: 'síntoma', sounds: 'SÍMP-tom', ipa: 'ˈsɪmptəm', ex: 'The doctor asked what symptoms I had.', exEs: 'El médico preguntó qué síntomas tenía.', notes: '' },
      { en: 'questionnaire', es: 'cuestionario', sounds: 'kues-cho-NÉR', ipa: 'ˌkwɛstʃəˈnɛr', ex: 'The questionnaire asked whether we exercise.', exEs: 'El cuestionario preguntaba si hacemos ejercicio.', notes: '' },
      { en: 'police officer', es: 'policía, agente', sounds: 'po-LÍIS o-fi-ser', ipa: 'pəˈlis ˌɔfəsər', ex: 'The officer asked where I had been.', exEs: 'El agente preguntó dónde había estado.', notes: '' },
      { en: 'figure out', es: 'averiguar, descifrar', sounds: 'fi-guiur ÁUT', ipa: 'ˌfɪɡjər ˈaʊt', ex: "I can't figure out how to use it.", exEs: 'No logro averiguar cómo usarlo.', notes: '' },
      { en: 'have no idea', es: 'no tener ni idea', sounds: 'jav nou ai-DÍ-a', ipa: 'ˈhæv ˌnoʊ aɪˈdiə', ex: 'I have no idea what time it is.', exEs: 'No tengo ni idea de qué hora es.', notes: '' },
      { en: 'downtown', es: 'centro (de la ciudad)', sounds: 'daun-TÁUN', ipa: 'ˌdaʊnˈtaʊn', ex: 'Does this bus go downtown?', exEs: '¿Este bus va al centro?', notes: 'AmE.' }
    ] },
    { type: 'pron', title: '4. Entonación de la pregunta indirecta', html: `<p>Una pregunta indirecta que empieza con <i>Could you tell me…?</i> o <i>Do you know…?</i> sube al final (↗) como pregunta de sí/no. Una oración reportada (<i>She asked where I lived.</i>) baja (↘) porque es una afirmación. <i>whether</i> /ˈwɛðər/ y <i>weather</i> se pronuncian igual.</p>`,
      items: [{ en: 'Could you tell me where the station is?', ipa: 'kəd ju ˈtɛl mi ˈwɛr ðə ˈsteɪʃən ˈɪz' }, { en: 'She asked where I lived.', ipa: 'ʃi ˈæskt ˈwɛr aɪ ˈlɪvd' }, { en: 'whether', ipa: 'ˈwɛðər' }, { en: 'questionnaire', ipa: 'ˌkwɛstʃəˈnɛr' }] },
    { type: 'secrets', items: [
      { t: 'El error más frecuente', d: '"Can you tell me where is the bathroom?" es un error típico. Lo correcto es "where the bathroom is": en la pregunta indirecta el verbo va después del sujeto.' },
      { t: 'I was wondering… es oro', d: '"I was wondering if you could help me" es una de las formas más educadas de pedir algo. El pasado continuo suaviza aún más.' },
      { t: 'whether or not', d: 'Puedes decir "whether or not you agree" o "whether you agree or not". Ambas son correctas.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: contando una entrevista de trabajo', lines: [
      { who: 'Mamá', en: "So, how was the interview?", es: 'Entonces, ¿cómo fue la entrevista?' },
      { who: 'Pablo', en: "Good, I think. First, they asked why I wanted to work there.", es: 'Bien, creo. Primero, me preguntaron por qué quería trabajar allí.' },
      { who: 'Mamá', en: "And what else?", es: '¿Y qué más?' },
      { who: 'Pablo', en: "They wanted to know how long I had worked at my last job and whether I could start in January.", es: 'Querían saber cuánto tiempo había trabajado en mi último empleo y si podía empezar en enero.' },
      { who: 'Mamá', en: "Did you ask them anything?", es: '¿Tú les preguntaste algo?' },
      { who: 'Pablo', en: "Yes. I asked who I would report to and whether there was a training program. Now I'm just wondering when they'll call!", es: 'Sí. Pregunté a quién reportaría y si había un programa de capacitación. ¡Ahora solo me pregunto cuándo llamarán!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Where do you live?" → She asked me where ___ .', options: ['I lived', 'did I live', 'do I live'], answer: 0, explain: 'Orden afirmativo + backshift.' },
    { type: 'mc', q: '"What should I do?" → I asked him ___ .', options: ['what to do', 'what should I do', 'what do I do'], answer: 0, explain: 'wh- + to + verbo.' },
    { type: 'mc', q: "It depends ___ it rains.", options: ['on whether', 'on if', 'whether on'], answer: 0, explain: 'Tras preposición → whether.' },
    { type: 'fill', q: "I'm not sure ___ to go or stay. (si)", answers: ['whether'], explain: 'whether + to.' },
    { type: 'fill', q: 'She asked who I was talking ___ .', answers: ['to'], explain: 'La preposición queda al final.' },
    { type: 'fill', q: 'I ___ if you could help me. (estaba preguntándome)', answers: ['was wondering', 'wonder', 'am wondering', 'wondered'], explain: 'I was wondering if…' },
    { type: 'match', pairs: [['wonder', 'preguntarse'], ['inquire', 'informarse'], ['figure out', 'averiguar'], ['symptom', 'síntoma']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Could you tell me where is the station?"', answers: ['Could you tell me where the station is?'], explain: 'Sujeto + verbo.' },
    { type: 'translate', dir: 'es-en', q: '¿Sabe si este bus va al centro?', answers: ['Do you know if this bus goes downtown', 'Do you know whether this bus goes downtown', 'Do you know if this bus goes to the city center', 'Do you know if this bus goes to the city centre', 'Do you know whether this bus goes to the city center'], explain: 'Pregunta indirecta.' },
    { type: 'speak', say: 'Could you tell me where the station is?', es: 'Sube al final.' },
    { type: 'write', q: 'Recuerda una consulta (médico, banco, entrevista…) y reporta 4 preguntas que te hicieron, incluyendo una con whether, una con wh- + to y una con preposición.', model: "The doctor asked me what symptoms I had and how long I had felt ill. She wanted to know whether I was taking any medicine. Then she asked who I lived with. Finally, she explained what to do if the fever came back.", checklist: ['Orden afirmativo (sin do/did)', 'Una con whether', 'Una con wh- + to', 'Una con preposición al final'] }
  ],
  test: [
    { type: 'mc', q: '"Are you coming or not?" → He asked ___ I was coming.', options: ['whether or not', 'if or not', 'that'], answer: 0, explain: 'whether or not.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Do you know what time it opens?', 'Do you know what time does it open?', 'Do you know what time opens it?'], answer: 0, explain: 'Orden afirmativo.' },
    { type: 'mc', q: '"How long have you lived here?" → He asked how long I ___ there.', options: ['had lived', 'have lived', 'did live'], answer: 0, explain: 'Backshift: present perfect → past perfect.' },
    { type: 'mc', q: 'She wondered ___ to get there.', options: ['how', 'whether how', 'that'], answer: 0, explain: 'how + to.' },
    { type: 'listen', say: 'They wanted to know whether I could start in January.', options: ['They wanted to know whether I could start in January.', 'They wanted to know when I could start in January.', 'They wanted to know whether I could stay in January.'], answer: 0, explain: 'whether … start.' },
    { type: 'fill', q: 'I have no ___ what time it is.', answers: ['idea'], explain: 'have no idea.' },
    { type: 'fill', q: 'The interviewer asked ___ I wanted the job. (por qué)', answers: ['why'], explain: 'why + orden afirmativo.' },
    { type: 'fix', q: 'Corrige: "He asked me where did I go last night."', answers: ['He asked me where I had gone last night.', 'He asked me where I went last night.', 'He asked me where I had gone the night before.', 'He asked me where I had gone the previous night.'], explain: 'Sin did.' },
    { type: 'translate', dir: 'es-en', q: 'No sé si reír o llorar.', answers: ["I don't know whether to laugh or cry", 'I do not know whether to laugh or cry'], explain: 'whether + to.' },
    { type: 'order', words: ['asked', 'She', 'I', 'where', 'lived'], answer: 'She asked where I lived', explain: 'Orden afirmativo.' }
  ],
  summary: {
    rules: ['Pregunta reportada = orden de afirmación, sin do/did.', 'whether tras preposición y antes de to.', 'wh- + to + verbo: what to do, how to get there.'],
    avoid: ['where is the station dentro de otra pregunta.', 'if tras preposición.', 'Olvidar la preposición final.'],
    remember: 'Could you tell me where the station is?'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech (reported questions)', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Wikipedia — English interrogative words', url: 'https://en.wikipedia.org/wiki/English_interrogative_words' }
  ],
  verification: 'Preguntas reportadas con if y backshift revisadas con el artículo sobre el estilo indirecto; palabras interrogativas (incluido whether) con el artículo correspondiente. El orden afirmativo y la restricción de whether tras preposición siguen gramáticas de aprendizaje. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
