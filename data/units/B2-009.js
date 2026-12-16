export default {
  id: 'B2-009',
  objective: 'Comparar y elegir entre todos los condicionales (cero, primero, segundo, tercero, mixtos e inversión) según el tiempo y la probabilidad.',
  learn: [
    'Cero: verdades generales: If you heat ice, it melts.',
    'Primero: futuro posible: If it rains, we\'ll stay in. · Segundo: presente/futuro irreal: If I had time, I\'d help.',
    'Tercero: pasado irreal: If I\'d known, I\'d have helped. · Mixtos: combinan pasado y presente.',
    'Pregúntate: ¿es real o imaginario? ¿presente, futuro o pasado? La respuesta decide el tiempo verbal.'
  ],
  realLife: 'Para elegir sin dudar la estructura correcta en exámenes, conversaciones y textos, y entender matices de probabilidad.',
  prereq: ['B2-001 Third Conditional', 'B2-002 Mixed Conditionals', 'B2-006 Had I Known...'],
  sections: [
    { type: 'grammar', title: '1. Mapa completo de condicionales', html: `
<table class="t"><tr><th>Tipo</th><th>Condición</th><th>Resultado</th><th>Uso</th></tr>
<tr><td>Cero</td><td>If + presente</td><td>presente</td><td><i>If you mix red and white, you get pink.</i></td></tr>
<tr><td>Primero</td><td>If + presente</td><td>will + verbo</td><td><i>If she calls, I'll tell her.</i></td></tr>
<tr><td>Segundo</td><td>If + pasado</td><td>would + verbo</td><td><i>If I lived by the sea, I'd swim every day.</i></td></tr>
<tr><td>Tercero</td><td>If + had + participio</td><td>would have + participio</td><td><i>If we'd left earlier, we'd have arrived on time.</i></td></tr>
<tr><td>Mixto A</td><td>If + had + participio</td><td>would + verbo</td><td><i>If I'd slept more, I wouldn't be tired now.</i></td></tr>
<tr><td>Mixto B</td><td>If + pasado</td><td>would have + participio</td><td><i>If I were taller, I'd have reached the shelf.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Una misma situación, varios condicionales', html: `
<div class="card inner"><p>Situación: <b>Elena no tiene licencia de conducir.</b></p>
<ul><li><i>If Elena <b>gets</b> her license next month, she<b>'ll drive</b> to work.</i> (posible)</li>
<li><i>If Elena <b>had</b> a license, she <b>would drive</b> to work.</i> (irreal ahora)</li>
<li><i>If Elena <b>had had</b> a license last year, she <b>would have driven</b> to the wedding.</i> (pasado irreal)</li>
<li><i>If Elena <b>had got</b> her license at 18, she <b>would drive</b> to work now.</i> (mixto)</li>
<li><i><b>Had</b> Elena <b>had</b> a license, she <b>would have driven</b>.</i> (inversión formal)</li></ul></div>
<p><b>Grado de probabilidad:</b> primero (realista) → segundo (improbable o imaginario) → tercero (imposible: ya pasó).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'melt', es: 'derretirse', sounds: 'MÉLT', ipa: 'ˈmɛlt', ex: 'If you heat ice, it melts.', exEs: 'Si calientas hielo, se derrite.', notes: '' },
      { en: "driver's license", es: 'licencia de conducir', sounds: 'DRÁI-verz lai-sens', ipa: 'ˈdraɪvərz ˌlaɪsəns', ex: 'She got her license last year.', exEs: 'Sacó su licencia el año pasado.', notes: 'Británico: driving licence.' },
      { en: 'likely', es: 'probable', sounds: 'LÁIK-li', ipa: 'ˈlaɪkli', ex: "It's likely to rain.", exEs: 'Es probable que llueva.', notes: '' },
      { en: 'unlikely', es: 'improbable', sounds: 'an-LÁIK-li', ipa: 'ʌnˈlaɪkli', ex: "It's unlikely, but possible.", exEs: 'Es improbable, pero posible.', notes: '' },
      { en: 'imaginary', es: 'imaginario', sounds: 'i-MÁ-yi-ne-ri', ipa: 'ɪˈmædʒəˌnɛri', ex: 'An imaginary situation.', exEs: 'Una situación imaginaria.', notes: '' },
      { en: 'general truth', es: 'verdad general', sounds: 'YÉ-ne-ral TRÚUZ', ipa: 'ˈdʒɛnərəl ˈtruθ', ex: 'The zero conditional is for general truths.', exEs: 'El condicional cero es para verdades generales.', notes: '' },
      { en: 'reach', es: 'alcanzar', sounds: 'RÍICH', ipa: 'ˈritʃ', ex: "I can't reach the top shelf.", exEs: 'No alcanzo la repisa de arriba.', notes: '' },
      { en: 'shelf', es: 'estante, repisa', sounds: 'SHÉLF', ipa: 'ˈʃɛlf', ex: 'Put it on the shelf.', exEs: 'Ponlo en el estante.', notes: 'Plural: shelves.' },
      { en: 'wedding', es: 'boda', sounds: 'UÉ-ding', ipa: 'ˈwɛdɪŋ', ex: 'We went to a wedding.', exEs: 'Fuimos a una boda.', notes: '' },
      { en: 'pass (an exam)', es: 'aprobar (un examen)', sounds: 'PÁS', ipa: 'ˈpæs', ex: "If you study, you'll pass.", exEs: 'Si estudias, aprobarás.', notes: 'No es "pasar un examen" en el sentido de rendirlo (eso es take).' },
      { en: 'situation', es: 'situación', sounds: 'si-chu-ÉI-shon', ipa: 'ˌsɪtʃuˈeɪʃən', ex: 'Imagine this situation.', exEs: 'Imagina esta situación.', notes: '' },
      { en: 'probability', es: 'probabilidad', sounds: 'pro-ba-BÍ-li-ti', ipa: 'ˌprɑbəˈbɪləti', ex: 'Each conditional shows a different probability.', exEs: 'Cada condicional muestra una probabilidad distinta.', notes: '' }
    ] },
    { type: 'pron', title: '4. Distinguir \'ll, \'d y \'d have', html: `<p>Las contracciones cambian el tipo de condicional, así que escúchalas bien: <i>I'll go</i> /aɪl ˈɡoʊ/ (primero), <i>I'd go</i> /aɪd ˈɡoʊ/ (segundo), <i>I'd have gone</i> /aɪd əv ˈɡɔn/ (tercero). Fíjate en la <b>l</b> oscura de <i>I'll</i> y en el participio <i>gone</i>.</p>`,
      items: [{ en: "I'll go.", ipa: 'aɪl ˈɡoʊ' }, { en: "I'd go.", ipa: 'aɪd ˈɡoʊ' }, { en: "I'd have gone.", ipa: 'aɪd əv ˈɡɔn' }, { en: 'probability', ipa: 'ˌprɑbəˈbɪləti' }] },
    { type: 'secrets', items: [
      { t: 'La pregunta clave', d: 'Antes de hablar, pregúntate: "¿Esto todavía puede pasar?" Si sí → primero. Si es imaginario → segundo. Si ya pasó lo contrario → tercero.' },
      { t: 'When vs. if', d: '"When I finish, I\'ll call you" (seguro que terminaré) vs. "If I finish, I\'ll call you" (quizás no termine). Un pequeño cambio, gran diferencia.' },
      { t: 'El segundo condicional como cortesía', d: '"Would it be OK if I left early?" usa el segundo condicional para pedir algo con más educación, aunque la situación sea real.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planes y lamentos', lines: [
      { who: 'Nadia', en: "If it's sunny tomorrow, I'll go hiking. Want to come?", es: 'Si mañana hace sol, iré de caminata. ¿Vienes?' },
      { who: 'Bruno', en: "I'd love to, but if I had the day off, I'd already be packing!", es: 'Me encantaría, pero si tuviera el día libre, ¡ya estaría alistando la mochila!' },
      { who: 'Nadia', en: "Shame. If you'd asked for the day off last week, you'd be free now.", es: 'Qué pena. Si hubieras pedido el día libre la semana pasada, ahora estarías libre.' },
      { who: 'Bruno', en: "I know. If I'd known about the trip, I would have asked.", es: 'Lo sé. Si hubiera sabido del viaje, lo habría pedido.' },
      { who: 'Nadia', en: "Next time, then. If you tell me early, I'll plan around you.", es: 'La próxima vez, entonces. Si me avisas con tiempo, me organizo contigo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'If you mix blue and yellow, you ___ green.', options: ['get', 'would get', 'would have got'], answer: 0, explain: 'Verdad general → condicional cero.' },
    { type: 'mc', q: "If I ___ the lottery, I'd buy a house by the sea.", options: ['won', 'win', 'had won'], answer: 0, explain: 'Imaginario → segundo.' },
    { type: 'mc', q: "If she calls, I ___ her the news.", options: ["'ll tell", "'d tell", "'d have told"], answer: 0, explain: 'Posible → primero.' },
    { type: 'mc', q: "If I'd slept more last night, I ___ so tired now.", options: ["wouldn't be", "wouldn't have been", "won't be"], answer: 0, explain: 'Mixto: pasado → presente.' },
    { type: 'fill', q: "If we ___ left earlier, we would have arrived on time.", answers: ['had'], explain: 'Tercero.' },
    { type: 'fill', q: "It's ___ , but possible. (improbable)", answers: ['unlikely'], explain: 'unlikely.' },
    { type: 'match', pairs: [['If it rains, we\'ll stay in.', 'primero'], ['If I were rich, I\'d travel.', 'segundo'], ['If I\'d known, I\'d have come.', 'tercero'], ['If you heat ice, it melts.', 'cero']], explain: 'Tipos de condicional.' },
    { type: 'fix', q: 'Corrige: "If I will see him, I will tell him."', answers: ['If I see him, I will tell him.', "If I see him, I'll tell him."], explain: 'Primer condicional: If + presente.' },
    { type: 'translate', dir: 'es-en', q: 'Si tuviera licencia, manejaría al trabajo.', answers: ["If I had a license, I would drive to work", "If I had a license, I'd drive to work", "If I had a driver's license, I would drive to work", "If I had a driver's license, I'd drive to work", "If I had a licence, I would drive to work", "If I had a driving licence, I'd drive to work"], explain: 'Segundo condicional.' },
    { type: 'speak', say: "If I'd known about the trip, I would have asked for the day off.", es: 'Tercer condicional con contracción.' },
    { type: 'write', q: 'Elige una situación (por ejemplo: "No hablo francés") y escribe 4 condicionales sobre ella: primero, segundo, tercero y mixto.', model: "If I take a French course next year, I'll be able to travel to Paris. If I spoke French, I would watch French films without subtitles. If I had studied French at school, I would have understood the tour guide last summer. If I had learned French as a child, I would speak it fluently now.", checklist: ['Primero (posible)', 'Segundo (imaginario)', 'Tercero (pasado irreal)', 'Mixto (pasado → presente)'] }
  ],
  test: [
    { type: 'mc', q: "If water ___ 100 °C, it boils.", options: ['reaches', 'reached', 'would reach'], answer: 0, explain: 'Verdad general.' },
    { type: 'mc', q: "If I were taller, I ___ the top shelf yesterday.", options: ["would have reached", 'would reach', 'will reach'], answer: 0, explain: 'Mixto: presente → pasado.' },
    { type: 'mc', q: '¿Qué condicional indica que la situación ya no puede cambiar?', options: ['El tercero', 'El primero', 'El cero'], answer: 0, explain: 'Pasado irreal.' },
    { type: 'mc', q: '"___ I known, I would have helped." (formal)', options: ['Had', 'If', 'Should'], answer: 0, explain: 'Inversión.' },
    { type: 'listen', say: "I'd have gone.", options: ["I'd have gone.", "I'll go.", "I'd go."], answer: 0, explain: "'d have + gone." },
    { type: 'mc', q: 'If it ___ tomorrow, the match will be canceled.', options: ['rains', 'rained', 'will rain'], answer: 0, explain: 'Primero.' },
    { type: 'fill', q: "If I ___ you, I'd accept the offer.", answers: ['were', 'was'], explain: 'Segundo: If I were you.' },
    { type: 'fix', q: 'Corrige: "If I had more time now, I would have helped you."', answers: ['If I had more time now, I would help you.', "If I had more time now, I'd help you."], explain: 'Presente → would + verbo.' },
    { type: 'translate', dir: 'es-en', q: 'Si hubiéramos salido antes, habríamos llegado a tiempo.', answers: ['If we had left earlier, we would have arrived on time', "If we'd left earlier, we would have arrived on time", "If we'd left earlier, we'd have arrived on time", "If we had left earlier, we'd have arrived on time", 'If we had left earlier, we would have got there on time'], explain: 'Tercero.' },
    { type: 'order', words: ['calls', 'If', 'she', 'tell', "I'll", 'her'], answer: "If she calls I'll tell her", explain: 'Primero.' }
  ],
  summary: {
    rules: ['Cero: presente + presente. Primero: presente + will.', 'Segundo: pasado + would. Tercero: had + participio + would have.', 'Mixtos: combinan según las palabras de tiempo.'],
    avoid: ['will o would después de if.', 'Elegir el tipo sin pensar en tiempo y probabilidad.', 'Confundir \'ll, \'d y \'d have al escuchar.'],
    remember: '¿Real o imaginario? ¿Presente, futuro o pasado?'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Wikipedia — Conditional sentence', url: 'https://en.wikipedia.org/wiki/Conditional_sentence' }
  ],
  verification: 'Clasificación de condicionales (cero, primero, segundo, tercero, mixtos e inversión) revisada con el artículo sobre oraciones condicionales en inglés. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
