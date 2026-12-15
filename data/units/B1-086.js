export default {
  id: 'B1-086',
  objective: 'Preparar y dar una presentación corta (2–3 minutos) con estructura clara: saludo, introducción del tema, partes señalizadas, conclusión y preguntas.',
  learn: [
    'Estructura: saludo → tema y plan ("I\'m going to talk about… First… Then… Finally…") → desarrollo → resumen → preguntas.',
    'Señalizadores: Let\'s start with…, Moving on to…, Now let\'s look at…, To sum up…',
    'Para gráficos o imágenes: As you can see…, This picture shows…, The number has gone up.',
    'Para cerrar: Thank you for listening. Does anyone have any questions?'
  ],
  realLife: 'Presentar un proyecto en el trabajo, exponer en clase, hablar en una reunión por videollamada o hacer la parte de monólogo de un examen oral.',
  prereq: ['B1-083 Writing a Paragraph', 'B1-085 Opinion Texts', 'A2-077 Time Connectors'],
  sections: [
    { type: 'text', title: '1. Estructura y señalizadores', html: `
<table class="t"><tr><th>Parte</th><th>Frases</th></tr>
<tr><td>Saludo</td><td><i>Good morning, everyone. Thank you for coming.</i></td></tr>
<tr><td>Tema y plan</td><td><i>Today I'm going to talk about… My presentation has three parts. First, … Then, … Finally, …</i></td></tr>
<tr><td>Cambiar de parte</td><td><i>Let's start with… / Moving on to… / Now let's look at…</i></td></tr>
<tr><td>Imágenes y datos</td><td><i>As you can see in this chart, … / This photo shows…</i></td></tr>
<tr><td>Resumen</td><td><i>To sum up, … / So, the main points are…</i></td></tr>
<tr><td>Cierre</td><td><i>Thank you for listening. Are there any questions?</i></td></tr></table>` },
    { type: 'text', title: '2. Presentación modelo (2 minutos)', html: `
<div class="card inner"><p><i>Good morning, everyone. Today I'm going to talk about our new recycling project at the office. My presentation has three parts: the problem, our solution and the results.</i></p>
<p><i>Let's start with the problem. Last year, we threw away about 200 kilos of paper and plastic every month.</i></p>
<p><i>Moving on to our solution: in March, we put recycling bins on every floor and sent a short guide to everyone.</i></p>
<p><i>Now let's look at the results. As you can see in this chart, our waste has gone down by 40 percent in six months.</i></p>
<p><i>To sum up, small changes can make a big difference. Thank you for listening. Does anyone have any questions?</i></p></div>
<p><small>Texto modelo escrito para esta unidad; datos ficticios.</small></p>
<div class="card inner"><p><b>Si no entiendes una pregunta:</b> <i>Sorry, could you repeat the question?</i> · <b>Si no sabes la respuesta:</b> <i>That's a good question. I'm not sure, but I'll find out and let you know.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'presentation', es: 'presentación', sounds: 'pre-zen-TÉI-shon', ipa: 'ˌprɛzənˈteɪʃən', ex: 'My presentation has three parts.', exEs: 'Mi presentación tiene tres partes.', notes: '' },
      { en: 'slide', es: 'diapositiva', sounds: 'SLÁID', ipa: 'ˈslaɪd', ex: 'Look at this slide.', exEs: 'Miren esta diapositiva.', notes: '' },
      { en: 'chart', es: 'gráfico', sounds: 'CHÁRT', ipa: 'ˈtʃɑrt', ex: 'As you can see in this chart…', exEs: 'Como ven en este gráfico…', notes: '' },
      { en: 'audience', es: 'público, audiencia', sounds: 'Ó-di-ens', ipa: 'ˈɔdiəns', ex: 'Look at your audience.', exEs: 'Mira a tu público.', notes: '' },
      { en: 'main point', es: 'punto principal', sounds: 'MÉIN point', ipa: 'ˈmeɪn ˌpɔɪnt', ex: 'The main points are…', exEs: 'Los puntos principales son…', notes: '' },
      { en: 'move on to', es: 'pasar a', sounds: 'muuv ÓN tu', ipa: 'ˌmuv ˈɑn tu', ex: "Let's move on to the results.", exEs: 'Pasemos a los resultados.', notes: '' },
      { en: 'go up / go down', es: 'subir / bajar', sounds: 'gou ÁP / gou DÁUN', ipa: 'ˌgoʊ ˈʌp / ˌgoʊ ˈdaʊn', ex: 'Our waste has gone down.', exEs: 'Nuestros residuos han bajado.', notes: '' },
      { en: 'by (percentage)', es: 'en (un porcentaje)', sounds: 'BÁI', ipa: 'ˈbaɪ', ex: 'It went down by 40 percent.', exEs: 'Bajó un 40 %.', notes: '' },
      { en: 'percent', es: 'por ciento', sounds: 'per-SÉNT', ipa: 'pərˈsɛnt', ex: 'Forty percent of people agree.', exEs: 'El cuarenta por ciento está de acuerdo.', notes: '' },
      { en: 'waste', es: 'residuos, desperdicio', sounds: 'UÉIST', ipa: 'ˈweɪst', ex: 'We produce less waste now.', exEs: 'Ahora producimos menos residuos.', notes: '' },
      { en: 'bin', es: 'contenedor, papelera', sounds: 'BÍN', ipa: 'ˈbɪn', ex: 'There are recycling bins on every floor.', exEs: 'Hay contenedores de reciclaje en cada piso.', notes: '' },
      { en: 'nervous', es: 'nervioso', sounds: 'NÉR-vos', ipa: 'ˈnərvəs', ex: "It's normal to feel nervous.", exEs: 'Es normal sentirse nervioso.', notes: '' }
    ] },
    { type: 'pron', title: '4. Pausas y énfasis', html: `<p>Haz una <b>pausa</b> después de cada señalizador: <i>Moving on to our solution | …</i>. Acentúa las palabras clave y los números: <i>Our waste has gone down by <b>FORTY</b> percent.</i> Habla más despacio de lo normal: los nervios aceleran.</p>`,
      items: [{ en: 'Moving on to our solution.', ipa: 'ˈmuvɪŋ ˈɑn tu ˈaʊər səˈluʃən' }, { en: 'presentation', ipa: 'ˌprɛzənˈteɪʃən' }, { en: 'audience', ipa: 'ˈɔdiəns' }, { en: 'Does anyone have any questions?', ipa: 'dʌz ˈɛniˌwʌn hæv ˈɛni ˈkwɛstʃənz' }] },
    { type: 'secrets', items: [
      { t: 'Notas, no guion', d: 'No leas un texto completo. Lleva palabras clave en tarjetas o en las diapositivas y habla con tus propias palabras.' },
      { t: 'Regla de 3', d: 'Tres partes, tres ideas principales, tres datos. Al público le resulta fácil recordar estructuras de tres.' },
      { t: 'Ensaya en voz alta', d: 'Ensaya al menos tres veces en voz alta y cronométrate. Grábate con el celular para revisar tu pronunciación y tus pausas.' }
    ] },
    { type: 'dialogue', title: '5. Preguntas después de la presentación', lines: [
      { who: 'Colleague', en: 'Thank you, that was very clear. How much did the bins cost?', es: 'Gracias, fue muy claro. ¿Cuánto costaron los contenedores?' },
      { who: 'You', en: "That's a good question. I'm not sure about the exact price, but I'll find out and let you know.", es: 'Buena pregunta. No estoy segura del precio exacto, pero lo averiguo y te aviso.' },
      { who: 'Manager', en: 'Could we do the same in our other office?', es: '¿Podríamos hacer lo mismo en nuestra otra oficina?' },
      { who: 'You', en: 'Sorry, could you repeat the question? I didn\'t hear the end.', es: 'Perdón, ¿podría repetir la pregunta? No oí el final.' },
      { who: 'Manager', en: 'Could we do the same in the other office?', es: '¿Podríamos hacer lo mismo en la otra oficina?' },
      { who: 'You', en: 'Yes, definitely. The guide is ready, so it would be easy to start next month.', es: 'Sí, sin duda. La guía está lista, así que sería fácil empezar el próximo mes.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Para pasar a la siguiente parte:', options: ['Moving on to…', 'Bye everyone…', 'I am agree…'], answer: 0, explain: 'Señalizador.' },
    { type: 'mc', q: 'Si no sabes la respuesta a una pregunta:', options: ["That's a good question. I'll find out and let you know.", "I don't know. Next."], answer: 0, explain: 'Cortés.' },
    { type: 'mc', q: '"It went down by 40 percent" =', options: ['Bajó un 40 %.', 'Bajó hasta el 40 %.'], answer: 0, explain: 'by = diferencia.' },
    { type: 'fill', q: "Today I'm going to ___ about our project. (hablar)", answers: ['talk'], explain: 'talk about.' },
    { type: 'fill', q: 'As you can ___ in this chart… (ver)', answers: ['see'], explain: 'As you can see.' },
    { type: 'fill', q: 'Thank you for ___ . (escuchar)', answers: ['listening'], explain: 'Thank you for listening.' },
    { type: 'match', pairs: [['slide', 'diapositiva'], ['chart', 'gráfico'], ['audience', 'público'], ['waste', 'residuos']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Thank you for listen."', answers: ['Thank you for listening.', 'Thank you for listening'], explain: 'for + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Pasemos a los resultados.', answers: ["Let's move on to the results", "Now let's look at the results", "Moving on to the results"], explain: 'move on to.' },
    { type: 'speak', say: "Good morning, everyone. Today I'm going to talk about our new project.", es: 'Abre tu presentación.' },
    { type: 'write', q: 'Escribe el guion de una presentación de 1 minuto sobre tu ciudad o tu trabajo: saludo, plan en 3 partes, una frase por parte y cierre.', model: "Good afternoon, everyone. Today I'm going to talk about my hometown. First, I'll tell you where it is. Then, I'll describe the food. Finally, I'll recommend some places to visit. Let's start with the location: it's a small city in the south, near the mountains. Moving on to the food: it's famous for its soups and fresh cheese. Finally, you should visit the main square and the old market. Thank you for listening. Are there any questions?", checklist: ['Saludo', 'Plan con First / Then / Finally', 'Señalizadores entre partes', 'Cierre y preguntas'] }
  ],
  test: [
    { type: 'mc', q: 'Primera parte de una presentación:', options: ['Saludo y tema', 'Preguntas', 'Resumen'], answer: 0, explain: 'Saludo y tema.' },
    { type: 'mc', q: 'Para pedir que repitan:', options: ['Sorry, could you repeat the question?', 'What? Again!'], answer: 0, explain: 'Cortés.' },
    { type: 'mc', q: 'Para resumir:', options: ['To sum up,…', "Let's start with…"], answer: 0, explain: 'To sum up.' },
    { type: 'mc', q: 'Mejor práctica:', options: ['Usar notas con palabras clave', 'Leer un texto completo sin mirar al público'], answer: 0, explain: 'Notas.' },
    { type: 'listen', say: 'As you can see in this chart, our waste has gone down by forty percent.', options: ['As you can see in this chart, our waste has gone down by forty percent.', 'As you can see in this chart, our waste has gone up by forty percent.', 'As you can see in this chart, our waste has gone down by fifty percent.'], answer: 0, explain: 'down / forty.' },
    { type: 'fill', q: 'My presentation has three ___ . (partes)', answers: ['parts'], explain: 'parts.' },
    { type: 'fill', q: "It's normal to feel ___ . (nervioso)", answers: ['nervous'], explain: 'nervous.' },
    { type: 'fix', q: 'Corrige: "Does anyone has any questions?"', answers: ['Does anyone have any questions?', 'Does anyone have any questions'], explain: 'does + have.' },
    { type: 'translate', dir: 'es-en', q: 'Como ven en este gráfico, las ventas han subido.', answers: ['As you can see in this chart, sales have gone up', 'As you can see in this chart, sales have increased', 'As you can see on this chart, sales have gone up'], explain: 'As you can see / gone up.' },
    { type: 'order', words: ['for', 'Thank', 'listening', 'you'], answer: 'Thank you for listening', explain: 'Cierre.' }
  ],
  summary: {
    rules: ['Saludo → plan → partes señalizadas → resumen → preguntas.', 'Señalizadores: Let\'s start with, Moving on to, To sum up.', 'Datos: As you can see…, gone up/down by…'],
    avoid: ['Leer un guion completo.', 'Hablar demasiado rápido.', 'Thank you for listen.'],
    remember: 'Ensaya tres veces en voz alta.'
  },
  sources: [
    { name: 'Wikipedia — Presentation', url: 'https://en.wikipedia.org/wiki/Presentation' },
    { name: 'Wikipedia — Public speaking', url: 'https://en.wikipedia.org/wiki/Public_speaking' }
  ],
  verification: 'Estructura de presentación y consejos de práctica revisados con los artículos citados; guion modelo con datos ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
