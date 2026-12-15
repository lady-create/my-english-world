export default {
  id: 'A2-073',
  objective: 'Unir ideas de causa y consecuencia con because, because of y so: I stayed home because I was sick / I was sick, so I stayed home.',
  learn: [
    'because + oración = la causa (porque).',
    'so + oración = la consecuencia (así que, por eso).',
    'because of + sustantivo: because of the rain.',
    'Error típico: ✗ because the rain → ✓ because of the rain.'
  ],
  realLife: 'Para explicar decisiones, disculparte con razones ("I\'m late because the traffic was terrible") y escribir textos más fluidos.',
  prereq: ['A2-017 Linking Events in the Past', 'A1-024 Present Simple vs. Present Continuous'],
  sections: [
    { type: 'grammar', title: '1. Because (causa) y so (consecuencia)', html: `
<p>Las dos palabras unen la misma información, pero en orden distinto:</p>
<table class="t"><tr><th>Causa → consecuencia (so)</th><th>Consecuencia ← causa (because)</th></tr>
<tr><td>I was sick, <b>so</b> I stayed home.</td><td>I stayed home <b>because</b> I was sick.</td></tr>
<tr><td>It was late, <b>so</b> we took a taxi.</td><td>We took a taxi <b>because</b> it was late.</td></tr>
<tr><td>She loves animals, <b>so</b> she works at a shelter.</td><td>She works at a shelter <b>because</b> she loves animals.</td></tr></table>
<p><b>Puntuación:</b> normalmente hay una <b>coma antes de so</b>. Antes de because, normalmente no.</p>
<p>Puedes empezar con because: <i><b>Because</b> it was late, we took a taxi.</i> (con coma después de la primera parte).</p>
<p><b>Respuesta corta:</b> <i>Why are you tired? — <b>Because</b> I worked all day.</i> (en conversación está bien; en un texto formal, une las dos ideas).</p>` },
    { type: 'grammar', title: '2. Because of + sustantivo', html: `
<div class="card inner"><p><b>because + sujeto + verbo</b>: <i>The flight was canceled <b>because the weather was bad</b>.</i></p>
<p><b>because of + sustantivo</b>: <i>The flight was canceled <b>because of the bad weather</b>.</i></p></div>
<p>❌ <i>because the rain</i> → ✓ <i>because <b>of</b> the rain</i> / ✓ <i>because <b>it was raining</b></i></p>
<p>⚠️ <b>So</b> tiene otros usos: <i>so</i> = tan (<i>so kind</i>, A2-072). Aquí lo usamos como conector entre dos oraciones.</p>
<p><b>Más conectores de consecuencia</b> que verás: <i>That's why…</i> (Por eso…): <i>I love the sea. That's why I live in Máncora.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'because', es: 'porque', sounds: 'bi-KÓZ', ipa: 'bɪˈkɔz', ex: "I'm late because I missed the bus.", exEs: 'Llego tarde porque perdí el bus.', notes: 'En inglés hablado: "cause / cuz".' },
      { en: 'because of', es: 'a causa de, por', sounds: 'bi-KÓZ ov', ipa: 'bɪˈkɔz əv', ex: 'We stayed in because of the rain.', exEs: 'Nos quedamos en casa por la lluvia.', notes: '+ sustantivo.' },
      { en: 'so', es: 'así que, por eso', sounds: 'SÓU', ipa: 'ˈsoʊ', ex: 'I was hungry, so I made a sandwich.', exEs: 'Tenía hambre, así que hice un sándwich.', notes: 'Coma antes.' },
      { en: "That's why", es: 'por eso', sounds: 'dæts UÁI', ipa: 'ˈðæts ˈwaɪ', ex: "I love the sea. That's why I live here.", exEs: 'Amo el mar. Por eso vivo aquí.', notes: '' },
      { en: 'traffic', es: 'tráfico', sounds: 'TRÆ-fik', ipa: 'ˈtræfɪk', ex: "I'm late because of the traffic.", exEs: 'Llego tarde por el tráfico.', notes: '' },
      { en: 'cancel', es: 'cancelar', sounds: 'KÆN-sol', ipa: 'ˈkænsl', ex: 'They canceled the game because of the rain.', exEs: 'Cancelaron el partido por la lluvia.', notes: 'EE. UU.: canceled; R. U.: cancelled.' },
      { en: 'miss the bus', es: 'perder el bus', sounds: 'MÍS de BÁS', ipa: 'ˈmɪs ðə ˈbʌs', ex: 'I missed the bus, so I walked.', exEs: 'Perdí el bus, así que caminé.', notes: '' },
      { en: 'shelter', es: 'refugio, albergue', sounds: 'SHÉL-ter', ipa: 'ˈʃɛltər', ex: 'She volunteers at an animal shelter.', exEs: 'Ella es voluntaria en un refugio de animales.', notes: '' },
      { en: 'sick', es: 'enfermo', sounds: 'SÍK', ipa: 'ˈsɪk', ex: 'He was sick, so he stayed home.', exEs: 'Estaba enfermo, así que se quedó en casa.', notes: '' },
      { en: 'save', es: 'ahorrar', sounds: 'SÉIV', ipa: 'ˈseɪv', ex: 'I want to travel, so I save every month.', exEs: 'Quiero viajar, así que ahorro cada mes.', notes: '' },
      { en: 'reason', es: 'razón, motivo', sounds: 'RÍI-zon', ipa: 'ˈrizn', ex: "What's the reason?", exEs: '¿Cuál es el motivo?', notes: '' },
      { en: 'result', es: 'resultado', sounds: 'ri-ZÁLT', ipa: 'rɪˈzʌlt', ex: 'As a result, we were late.', exEs: 'Como resultado, llegamos tarde.', notes: 'Más formal.' }
    ] },
    { type: 'pron', title: '4. because en el habla', html: `<p><b>because</b> /bɪˈkɔz/ se acentúa en la segunda sílaba. En conversación rápida se reduce a /kəz/ ("kaz"); escrito informal: <i>'cause</i> o <i>cuz</i> (no en textos formales).</p>`,
      items: [{ en: 'because', ipa: 'bɪˈkɔz' }, { en: 'because of the rain', ipa: 'bɪˈkɔz əv ðə ˈreɪn' }, { en: "I was tired, so I went to bed.", ipa: 'aɪ wəz ˈtaɪərd ˈsoʊ aɪ ˈwɛnt tə ˈbɛd' }, { en: "That's why.", ipa: 'ˈðæts ˈwaɪ' }] },
    { type: 'secrets', items: [
      { t: 'Prueba del "por eso"', d: 'Si en español puedes decir "así que" o "por eso", usa so. Si puedes decir "porque", usa because.' },
      { t: 'El "of" que delata', d: 'Si después de "porque" viene solo una cosa (la lluvia, el tráfico), en inglés necesitas because of.' },
      { t: 'Excusas naturales', d: '"Sorry I\'m late. The traffic was terrible, so I took the metro." Dar causa y consecuencia hace que tu disculpa suene natural.' },
      { t: 'So al inicio', d: 'En conversación, so también abre una frase para continuar o resumir: "So, what do you think?" (Entonces, ¿qué piensas?).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llegar tarde', lines: [
      { who: 'Teacher', en: 'You missed the first class. What happened?', es: 'Te perdiste la primera clase. ¿Qué pasó?' },
      { who: 'You', en: "Sorry! I was late because of the traffic.", es: '¡Perdón! Llegué tarde por el tráfico.' },
      { who: 'Teacher', en: 'Again?', es: '¿Otra vez?' },
      { who: 'You', en: "Yes. There was an accident on the highway, so the bus was very slow.", es: 'Sí. Hubo un accidente en la carretera, así que el bus iba muy lento.' },
      { who: 'Teacher', en: "OK. Leave home earlier, because the exam is next week.", es: 'Bueno. Sal de casa más temprano, porque el examen es la próxima semana.' },
      { who: 'You', en: "I will. That's why I want to take the metro from now on.", es: 'Lo haré. Por eso quiero tomar el metro de ahora en adelante.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I was hungry, ___ I made a sandwich.', options: ['because', 'so'], answer: 1, explain: 'Consecuencia: so.' },
    { type: 'mc', q: 'I stayed home ___ I was sick.', options: ['because', 'so'], answer: 0, explain: 'Causa: because.' },
    { type: 'mc', q: 'The game was canceled ___ the rain.', options: ['because', 'because of', 'so'], answer: 1, explain: 'because of + sustantivo.' },
    { type: 'fill', q: 'I missed the bus, ___ I walked.', answers: ['so'], explain: 'Consecuencia.' },
    { type: 'fill', q: "I'm late because ___ the traffic.", answers: ['of'], explain: 'because of.' },
    { type: 'fill', q: "I love the sea. That's ___ I live here.", answers: ['why'], explain: "That's why." },
    { type: 'match', pairs: [['reason', 'razón, motivo'], ['result', 'resultado'], ['cancel', 'cancelar'], ['shelter', 'refugio']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "We stayed home because the rain."', answers: ['We stayed home because of the rain.', 'We stayed home because of the rain', 'We stayed home because it was raining.'], explain: 'because of + sustantivo.' },
    { type: 'translate', dir: 'es-en', q: 'Estaba cansada, así que me fui a dormir.', answers: ['I was tired, so I went to bed', 'I was tired so I went to bed', 'I was tired, so I went to sleep', 'I was tired so I went to sleep'], explain: 'so.' },
    { type: 'write', q: 'Escribe 2 oraciones con because y 2 con so sobre decisiones que tomaste.', model: 'I study English because I want a better job. I moved to Lima because of my job. I wanted to save money, so I stopped eating out. It was my birthday, so I invited my friends.', checklist: ['because + oración', 'because of + sustantivo', 'Coma antes de so'] }
  ],
  test: [
    { type: 'mc', q: 'It was late, ___ we took a taxi.', options: ['so', 'because'], answer: 0, explain: 'Consecuencia.' },
    { type: 'mc', q: '¿Cuál tiene el mismo significado que "She was tired, so she went home"?', options: ['She went home because she was tired.', 'She was tired because she went home.'], answer: 0, explain: 'Invierte con because.' },
    { type: 'mc', q: 'The flight was delayed ___ the bad weather.', options: ['because', 'because of'], answer: 1, explain: 'because of + sustantivo.' },
    { type: 'mc', q: '"That\'s why" significa…', options: ['¿Por qué?', 'Por eso', 'Porque sí'], answer: 1, explain: "That's why." },
    { type: 'listen', say: "I'm late because I missed the bus.", options: ["I'm late because I missed the bus.", "I'm late, so I missed the bus.", "I'm late because of the bus."], answer: 0, explain: 'because + oración.' },
    { type: 'fill', q: 'I want to travel, ___ I save money every month.', answers: ['so'], explain: 'so.' },
    { type: 'fill', q: 'He stayed home ___ he was sick.', answers: ['because'], explain: 'because.' },
    { type: 'fix', q: 'Corrige: "I was sick, because I stayed home."', answers: ['I was sick, so I stayed home.', 'I was sick so I stayed home', 'I stayed home because I was sick.'], explain: 'La consecuencia va con so.' },
    { type: 'translate', dir: 'es-en', q: 'Cancelaron el partido por la lluvia.', answers: ['They canceled the game because of the rain', 'They cancelled the game because of the rain', 'The game was canceled because of the rain', 'The game was cancelled because of the rain'], explain: 'because of.' },
    { type: 'order', words: ['so', 'was', 'It', 'I', 'cold,', 'a', 'jacket', 'wore'], answer: 'It was cold, so I wore a jacket', explain: 'Causa, so consecuencia.' }
  ],
  summary: {
    rules: ['because + oración = causa.', 'so + oración = consecuencia (coma antes).', 'because of + sustantivo.', "That's why = por eso."],
    avoid: ['"because the rain".', 'Usar because para la consecuencia.', "Escribir 'cause / cuz en textos formales."],
    remember: 'Porque → because. Así que → so.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — because', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/because' },
    { name: 'Oxford Learner\'s Dictionaries — so', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/so_1' }
  ],
  verification: 'Usos de because, because of y so (conjunción) revisados con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
