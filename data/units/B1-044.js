export default {
  id: 'B1-044',
  objective: 'Transformar preguntas al estilo indirecto: wh- questions con orden de afirmación y yes/no questions con if / whether.',
  learn: [
    'Wh-: "Where do you live?" → She asked me where I lived. (orden sujeto + verbo, sin do)',
    'Sí/no: "Are you hungry?" → He asked if / whether I was hungry.',
    'Sin signo de interrogación y con retroceso de tiempos.',
    'Verbos: ask, want to know, wonder: She wanted to know what time it was.'
  ],
  realLife: 'Para contar lo que te preguntaron en una entrevista, en migraciones o en una reunión ("They asked me why I wanted the job").',
  prereq: ['B1-042 Tense Backshift', 'B1-043 Say or Tell?'],
  sections: [
    { type: 'grammar', title: '1. Preguntas con wh-', html: `
<table class="t"><tr><th>Directa</th><th>Indirecta</th></tr>
<tr><td>"Where <b>do you live</b>?"</td><td>She asked me where <b>I lived</b>.</td></tr>
<tr><td>"What <b>are you doing</b>?"</td><td>He asked what <b>I was doing</b>.</td></tr>
<tr><td>"Why <b>did you leave</b>?"</td><td>They asked why <b>I had left</b>.</td></tr>
<tr><td>"How long <b>have you lived</b> here?"</td><td>She asked how long <b>I had lived</b> there.</td></tr>
<tr><td>"Who <b>called</b>?" (who = sujeto)</td><td>He asked who <b>had called</b>.</td></tr></table>
<p>Clave: después de la palabra wh-, el orden es <b>sujeto + verbo</b>, como en una afirmación. Desaparecen <i>do / does / did</i>.</p>` },
    { type: 'grammar', title: '2. Preguntas de sí o no', html: `
<div class="card inner"><p>Se usa <b>if</b> o <b>whether</b> (más formal):</p>
<p><i>"<b>Are you</b> hungry?"</i> → <i>He asked <b>if I was</b> hungry.</i></p>
<p><i>"<b>Do you speak</b> English?"</i> → <i>They asked <b>whether I spoke</b> English.</i></p>
<p><i>"<b>Can you</b> help me?"</i> → <i>She asked <b>if I could</b> help her.</i></p>
<p><i>"<b>Have you been</b> here before?"</i> → <i>He asked <b>if I had been</b> there before.</i></p></div>
<p>⚠️ ✗ <i>She asked me where did I live.</i> / ✗ <i>He asked was I hungry.</i> (este último se oye en conversación informal, pero no es estándar)</p>
<p>⚠️ No pongas signo de interrogación: es una afirmación sobre una pregunta.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'ask (asked)', es: 'preguntar', sounds: 'ÆSK / ÆSKT', ipa: 'ˈæsk / ˈæskt', ex: 'She asked me where I lived.', exEs: 'Me preguntó dónde vivía.', notes: '' },
      { en: 'whether', es: 'si (formal)', sounds: 'UÉ-der', ipa: 'ˈwɛðər', ex: 'They asked whether I spoke English.', exEs: 'Preguntaron si hablaba inglés.', notes: 'Suena igual que weather.' },
      { en: 'want to know', es: 'querer saber', sounds: 'uont tu NÓU', ipa: 'ˈwɑnt tə ˈnoʊ', ex: 'She wanted to know what time it was.', exEs: 'Quería saber qué hora era.', notes: '' },
      { en: 'wonder', es: 'preguntarse', sounds: 'UÁN-der', ipa: 'ˈwʌndər', ex: 'I wondered why she was late.', exEs: 'Me pregunté por qué llegaba tarde.', notes: '' },
      { en: 'immigration officer', es: 'agente de migraciones', sounds: 'i-mi-GRÉI-shon Ó-fi-ser', ipa: 'ˌɪməˈɡreɪʃən ˈɔfəsər', ex: 'The immigration officer asked how long I was staying.', exEs: 'El agente de migraciones preguntó cuánto tiempo me quedaba.', notes: '' },
      { en: 'purpose', es: 'propósito, motivo', sounds: 'PÉR-pos', ipa: 'ˈpərpəs', ex: 'He asked what the purpose of my trip was.', exEs: 'Preguntó cuál era el motivo de mi viaje.', notes: '' },
      { en: 'interviewer', es: 'entrevistador', sounds: 'ÍN-ter-viu-er', ipa: 'ˈɪntərˌvjuər', ex: 'The interviewer asked why I wanted the job.', exEs: 'La entrevistadora preguntó por qué quería el trabajo.', notes: '' },
      { en: 'experience', es: 'experiencia', sounds: 'ik-SPÍ-ri-ens', ipa: 'ɪkˈspɪriəns', ex: 'She asked if I had any experience.', exEs: 'Preguntó si tenía experiencia.', notes: '' },
      { en: 'business trip', es: 'viaje de negocios', sounds: 'BÍZ-nis trip', ipa: 'ˈbɪznəs ˌtrɪp', ex: 'He asked if it was a business trip.', exEs: 'Preguntó si era un viaje de negocios.', notes: '' },
      { en: 'stay', es: 'quedarse', sounds: 'STÉI', ipa: 'ˈsteɪ', ex: 'They asked where I was staying.', exEs: 'Preguntaron dónde me alojaba.', notes: '' },
      { en: 'salary', es: 'sueldo', sounds: 'SÆ-la-ri', ipa: 'ˈsæləri', ex: 'They asked what salary I expected.', exEs: 'Preguntaron qué sueldo esperaba.', notes: '' },
      { en: 'curious', es: 'curioso', sounds: 'KYÚ-ri-os', ipa: 'ˈkjʊriəs', ex: "I'm curious: why did you choose Peru?", exEs: 'Tengo curiosidad: ¿por qué elegiste Perú?', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación: afirmación, no pregunta', html: `<p>Una pregunta indirecta se dice con entonación de <b>afirmación</b> (baja al final), no con la subida de una pregunta: <i>She asked where I lived ↘.</i> <b>whether</b> y <b>weather</b> se pronuncian igual: /ˈwɛðər/.</p>`,
      items: [{ en: 'She asked me where I lived.', ipa: 'ʃi ˈæskt mi ˈwɛr aɪ ˈlɪvd' }, { en: 'He asked if I was hungry.', ipa: 'hi ˈæskt ɪf aɪ wəz ˈhʌŋɡri' }, { en: 'whether', ipa: 'ˈwɛðər' }, { en: 'purpose', ipa: 'ˈpərpəs' }] },
    { type: 'secrets', items: [
      { t: 'Orden de afirmación', d: 'Piensa: "dónde vivía yo" → where I lived. Si escribes did, does, do o inviertes el sujeto, algo está mal.' },
      { t: 'Asked se pronuncia raro', d: 'asked suena /æskt/, con tres consonantes al final. En el habla rápida, a veces se oye /æst/.' },
      { t: 'Preguntas educadas', d: 'La misma estructura sirve para preguntar con cortesía: "Could you tell me where the station is?" Lo verás más adelante.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: contar una entrevista', lines: [
      { who: 'Friend', en: 'How was your job interview?', es: '¿Cómo te fue en la entrevista de trabajo?' },
      { who: 'You', en: 'Good, I think. They asked me why I wanted to work there.', es: 'Bien, creo. Me preguntaron por qué quería trabajar ahí.' },
      { who: 'Friend', en: 'What else did they ask?', es: '¿Qué más te preguntaron?' },
      { who: 'You', en: 'They asked if I had any experience with clients and how long I had worked at my last job.', es: 'Preguntaron si tenía experiencia con clientes y cuánto tiempo había trabajado en mi último empleo.' },
      { who: 'Friend', en: 'Did they ask about the salary?', es: '¿Te preguntaron por el sueldo?' },
      { who: 'You', en: 'Yes, they wanted to know what salary I expected and whether I could start in March.', es: 'Sí, querían saber qué sueldo esperaba y si podía empezar en marzo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Where do you live?" → She asked me where ___ .', options: ['I lived', 'did I live', 'do I live'], answer: 0, explain: 'Orden sujeto + verbo.' },
    { type: 'mc', q: '"Are you hungry?" → He asked ___ I was hungry.', options: ['if', 'that', 'what'], answer: 0, explain: 'Sí/no → if.' },
    { type: 'mc', q: '"Can you help me?" → She asked if I ___ help her.', options: ['could', 'can', 'did'], answer: 0, explain: 'can → could.' },
    { type: 'fill', q: 'They asked ___ I spoke English. (si, formal)', answers: ['whether'], explain: 'whether.' },
    { type: 'fill', q: 'She wanted to ___ what time it was.', answers: ['know'], explain: 'want to know.' },
    { type: 'fill', q: '"What are you doing?" → He asked what I ___ doing.', answers: ['was'], explain: 'are → was.' },
    { type: 'match', pairs: [['purpose', 'propósito'], ['salary', 'sueldo'], ['wonder', 'preguntarse'], ['curious', 'curioso']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She asked me where did I work."', answers: ['She asked me where I worked.', 'She asked me where I worked'], explain: 'Sin did; orden afirmativo.' },
    { type: 'translate', dir: 'es-en', q: 'Me preguntó dónde vivía.', answers: ['She asked me where I lived', 'He asked me where I lived'], explain: 'Pregunta indirecta.' },
    { type: 'speak', say: 'They asked me why I wanted the job and if I could start in March.', es: 'Cuenta lo que te preguntaron en una entrevista.' }
  ],
  test: [
    { type: 'mc', q: '"Why did you leave?" → They asked why I ___ .', options: ['had left', 'did leave', 'left did'], answer: 0, explain: 'Pasado → Past Perfect.' },
    { type: 'mc', q: '"Do you speak English?" → They asked ___ .', options: ['whether I spoke English', 'do I speak English', 'that I spoke English'], answer: 0, explain: 'whether + orden afirmativo.' },
    { type: 'mc', q: '¿Lleva signo de interrogación "She asked where I lived"?', options: ['No', 'Sí'], answer: 0, explain: 'Es una afirmación.' },
    { type: 'mc', q: '"Who called?" → He asked who ___ .', options: ['had called', 'did call', 'called did'], answer: 0, explain: 'who = sujeto.' },
    { type: 'listen', say: 'He asked if I had been there before.', options: ['He asked if I had been there before.', 'He asked if I have been here before.', 'He asked when I had been there before.'], answer: 0, explain: 'if / there.' },
    { type: 'fill', q: 'The officer asked what the ___ of my trip was. (motivo)', answers: ['purpose'], explain: 'purpose.' },
    { type: 'fill', q: '"How long have you lived here?" → She asked how long I ___ lived there.', answers: ['had'], explain: 'Present Perfect → Past Perfect.' },
    { type: 'fix', q: 'Corrige: "He asked me was I tired."', answers: ['He asked me if I was tired.', 'He asked me whether I was tired.', 'He asked me if I was tired'], explain: 'if / whether.' },
    { type: 'translate', dir: 'es-en', q: 'Preguntaron si tenía experiencia.', answers: ['They asked if I had any experience', 'They asked if I had experience', 'They asked whether I had any experience', 'They asked whether I had experience'], explain: 'if + had.' },
    { type: 'order', words: ['asked', 'she', 'I', 'where', 'lived'], answer: 'she asked where I lived', explain: 'Orden afirmativo.' }
  ],
  summary: {
    rules: ['Wh-: asked + wh- + sujeto + verbo (sin do).', 'Sí/no: asked + if / whether + sujeto + verbo.', 'Retroceso de tiempos; sin signo de interrogación.'],
    avoid: ['"asked where did I…".', '"asked was I…".'],
    remember: 'Pregunta indirecta = orden de afirmación.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech (reported questions)', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Oxford Learner\'s Dictionaries — whether', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/whether' }
  ],
  verification: 'Estructura de preguntas indirectas (orden afirmativo, if/whether, retroceso) revisada con la descripción del estilo indirecto. La homofonía whether/weather según la clave americana de Oxford. Transcripciones pendientes de contraste entrada por entrada.'
};
