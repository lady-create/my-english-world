export default {
  id: 'A2-074',
  objective: 'Expresar contraste con but, although y however: It was raining, but we went out / Although it was raining, we went out.',
  learn: [
    'but une dos ideas opuestas en el medio: It\'s small, but it\'s cozy.',
    'although (aunque) puede ir al inicio o en el medio: Although it\'s small, it\'s cozy.',
    'Nunca uses although y but juntos: ✗ Although it\'s small, but…',
    'however (sin embargo) empieza una nueva oración y lleva coma: However, …'
  ],
  realLife: 'Para dar opiniones equilibradas en reseñas, correos y entrevistas: "The job is hard, but I love it", "Although the hotel was old, it was very clean".',
  prereq: ['A2-073 Because and So', 'A2-072 Adverbs of Degree'],
  sections: [
    { type: 'grammar', title: '1. But y although', html: `
<p>Los dos expresan <b>contraste</b> (una idea opuesta o inesperada):</p>
<table class="t"><tr><th>but (pero)</th><th>although (aunque)</th></tr>
<tr><td>The hotel was old, <b>but</b> it was clean.</td><td><b>Although</b> the hotel was old, it was clean.<br>The hotel was clean <b>although</b> it was old.</td></tr>
<tr><td>I was tired, <b>but</b> I finished the work.</td><td><b>Although</b> I was tired, I finished the work.</td></tr></table>
<p><b>but</b> va <b>entre</b> las dos ideas (con coma antes, normalmente). <b>although</b> va con la idea "a pesar de la cual" ocurre la otra, y puede ir al inicio (con coma al final de esa parte) o en el medio.</p>
<div class="card inner"><p>❌ <i><b>Although</b> it was raining, <b>but</b> we went out.</i></p>
<p>En español decimos "Aunque llovía, pero salimos" a veces; en inglés es un error. Usa <b>uno</b> solo.</p></div>` },
    { type: 'grammar', title: '2. However y even though', html: `
<p><b>However</b> (sin embargo) es más formal. Va al <b>inicio de una nueva oración</b>, seguido de coma:</p>
<p><i>The course is expensive. <b>However</b>, it's very good.</i></p>
<p>❌ <i>The course is expensive, however it's very good.</i> (en textos cuidados, usa punto o punto y coma antes de however).</p>
<p><b>Even though</b> = although, pero con más fuerza (aun cuando): <i><b>Even though</b> she was sick, she went to work.</i></p>
<p><b>Though</b> al final de la frase (informal) = de todos modos: <i>It was expensive. I loved it, <b>though</b>.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'but', es: 'pero', sounds: 'BAT', ipa: 'bət', ex: "It's small, but it's cozy.", exEs: 'Es pequeño, pero acogedor.', notes: 'Débil: /bət/.' },
      { en: 'although', es: 'aunque', sounds: 'ol-DÓU', ipa: 'ɔlˈðoʊ', ex: 'Although it was late, we kept talking.', exEs: 'Aunque era tarde, seguimos hablando.', notes: 'La gh no suena.' },
      { en: 'even though', es: 'aun cuando, aunque', sounds: 'ÍI-ven DÓU', ipa: 'ˈivən ˈðoʊ', ex: 'Even though I was tired, I went to the gym.', exEs: 'Aunque estaba cansada, fui al gimnasio.', notes: 'Más fuerte.' },
      { en: 'however', es: 'sin embargo', sounds: 'jau-É-ver', ipa: 'haʊˈɛvər', ex: 'The food was good. However, the service was slow.', exEs: 'La comida estuvo buena. Sin embargo, el servicio fue lento.', notes: 'Formal; coma después.' },
      { en: 'though', es: 'de todos modos (al final)', sounds: 'DÓU', ipa: 'ðoʊ', ex: 'It was expensive. I loved it, though.', exEs: 'Fue caro. Igual me encantó.', notes: 'Informal.' },
      { en: 'cozy', es: 'acogedor', sounds: 'KÓU-zi', ipa: 'ˈkoʊzi', ex: 'The café is small but cozy.', exEs: 'El café es pequeño pero acogedor.', notes: 'R. U.: cosy.' },
      { en: 'service', es: 'servicio, atención', sounds: 'SÉR-vis', ipa: 'ˈsɜrvəs', ex: 'The service was excellent.', exEs: 'La atención fue excelente.', notes: '' },
      { en: 'salary', es: 'sueldo', sounds: 'SÆ-la-ri', ipa: 'ˈsæləri', ex: "The salary is low, but I love the job.", exEs: 'El sueldo es bajo, pero me encanta el trabajo.', notes: '' },
      { en: 'noisy', es: 'ruidoso', sounds: 'NÓI-zi', ipa: 'ˈnɔɪzi', ex: 'Although the street is noisy, I sleep well.', exEs: 'Aunque la calle es ruidosa, duermo bien.', notes: '' },
      { en: 'on the other hand', es: 'por otro lado', sounds: 'on di Á-der JÆND', ipa: 'ɑn ði ˈʌðər ˈhænd', ex: "It's far. On the other hand, it's cheap.", exEs: 'Está lejos. Por otro lado, es barato.', notes: '' },
      { en: 'still', es: 'aun así, todavía', sounds: 'STÍL', ipa: 'ˈstɪl', ex: 'It rained, but we still had fun.', exEs: 'Llovió, pero aun así nos divertimos.', notes: '' },
      { en: 'have fun', es: 'divertirse', sounds: 'jæv FÁN', ipa: 'ˈhæv ˈfʌn', ex: 'We had fun at the party.', exEs: 'Nos divertimos en la fiesta.', notes: '' }
    ] },
    { type: 'pron', title: '4. although y though', html: `<p><b>although</b> /ɔlˈðoʊ/ y <b>though</b> /ðoʊ/ terminan en el sonido /oʊ/: la <i>gh</i> es muda. La <i>th</i> es sonora /ð/, como una "d" suave con la lengua entre los dientes.</p>`,
      items: [{ en: 'although', ipa: 'ɔlˈðoʊ' }, { en: 'even though', ipa: 'ˈivən ˈðoʊ' }, { en: 'however', ipa: 'haʊˈɛvər' }, { en: "It's small, but it's cozy.", ipa: 'ɪts ˈsmɔl bət ɪts ˈkoʊzi' }] },
    { type: 'secrets', items: [
      { t: 'El doble contraste', d: 'El error más típico de hispanohablantes es "Although…, but…". Si empiezas con although, la segunda parte va sin conector.' },
      { t: 'Reseñas equilibradas', d: 'Una buena reseña o evaluación combina lo positivo y lo negativo: "Although the room was small, the view was amazing."' },
      { t: 'However en correos', d: 'En correos de trabajo, "However," suena profesional: "We received your request. However, we need more information."' },
      { t: 'But de una sílaba', d: 'but suena débil /bət/ en la frase. No lo pronuncies "BÚT" con u española.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: el nuevo trabajo', lines: [
      { who: 'Mom', en: 'How is your new job?', es: '¿Qué tal tu nuevo trabajo?' },
      { who: 'You', en: "It's hard, but I'm learning a lot.", es: 'Es difícil, pero estoy aprendiendo mucho.' },
      { who: 'Mom', en: 'And the salary?', es: '¿Y el sueldo?' },
      { who: 'You', en: "Although it's not very high, it's better than before.", es: 'Aunque no es muy alto, es mejor que antes.' },
      { who: 'Mom', en: 'And the office? Is it far?', es: '¿Y la oficina? ¿Está lejos?' },
      { who: 'You', en: "Yes, it's far. On the other hand, my coworkers are great. I'm happy, though!", es: 'Sí, está lejos. Por otro lado, mis compañeros son geniales. ¡Igual estoy feliz!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "It's small, ___ it's cozy.", options: ['but', 'although', 'so'], answer: 0, explain: 'Contraste en el medio.' },
    { type: 'mc', q: '___ it was raining, we went out.', options: ['But', 'Although', 'So'], answer: 1, explain: 'although al inicio.' },
    { type: 'mc', q: '¿Cuál es INCORRECTA?', options: ['Although I was tired, I finished.', 'I was tired, but I finished.', 'Although I was tired, but I finished.'], answer: 2, explain: 'No although + but.' },
    { type: 'fill', q: 'The food was good. ___, the service was slow. (sin embargo)', answers: ['However', 'however'], explain: 'However + coma.' },
    { type: 'fill', q: 'It rained, but we ___ had fun. (aun así)', answers: ['still'], explain: 'still.' },
    { type: 'fill', q: '___ though she was sick, she went to work. (aun cuando)', answers: ['Even', 'even'], explain: 'even though.' },
    { type: 'match', pairs: [['however', 'sin embargo'], ['although', 'aunque'], ['on the other hand', 'por otro lado'], ['cozy', 'acogedor']], explain: 'Conectores.' },
    { type: 'fix', q: 'Corrige: "Although the hotel was old, but it was clean."', answers: ['Although the hotel was old, it was clean.', 'Although the hotel was old it was clean', 'The hotel was old, but it was clean.'], explain: 'Un solo conector.' },
    { type: 'translate', dir: 'es-en', q: 'El sueldo es bajo, pero me encanta el trabajo.', answers: ['The salary is low, but I love the job', 'The salary is low but I love the job', 'The salary is low, but I love my job', 'The salary is low but I love my job'], explain: 'but.' },
    { type: 'write', q: 'Escribe una mini-reseña (3 oraciones) de un lugar que conoces con but, although y however.', model: 'Although the restaurant is small, the food is delicious. The prices are a bit high, but the portions are big. However, the service is slow on weekends.', checklist: ['but con coma antes', 'although sin but', 'However al inicio de oración, con coma'] }
  ],
  test: [
    { type: 'mc', q: 'I was tired. ___, I went to the gym.', options: ['However', 'Although', 'But,'], answer: 0, explain: 'Nueva oración: However,' },
    { type: 'mc', q: '"Although the street is noisy, I sleep well." = ', options: ['The street is noisy, but I sleep well.', 'The street is noisy, so I sleep well.'], answer: 0, explain: 'although = but (reordenado).' },
    { type: 'mc', q: '"I loved it, though." significa…', options: ['Igual me encantó.', 'Aunque me encantó.', 'No me encantó.'], answer: 0, explain: 'though al final.' },
    { type: 'mc', q: 'El sonido de "gh" en although:', options: ['/g/', '/f/', 'no suena'], answer: 2, explain: 'gh muda.' },
    { type: 'listen', say: 'Although it was late, we kept talking.', options: ['Although it was late, we kept talking.', 'Because it was late, we kept talking.', 'Although it was late, we stopped talking.'], answer: 0, explain: 'although.' },
    { type: 'fill', q: "The job is hard, ___ I love it.", answers: ['but'], explain: 'but.' },
    { type: 'fill', q: "It's far. On the other ___, it's cheap.", answers: ['hand'], explain: 'on the other hand.' },
    { type: 'fix', q: 'Corrige: "Although it was cold but we went to the beach."', answers: ['Although it was cold, we went to the beach.', 'Although it was cold we went to the beach', 'It was cold, but we went to the beach.'], explain: 'Un solo conector.' },
    { type: 'translate', dir: 'es-en', q: 'Aunque estaba cansada, terminé el trabajo.', answers: ['Although I was tired, I finished the work', 'Although I was tired I finished the work', 'Even though I was tired, I finished the work', 'Although I was tired, I finished the job', 'Although I was tired, I finished my work'], explain: 'although.' },
    { type: 'order', words: ['small,', 'The', 'but', 'is', 'cozy', "it's", 'café'], answer: "The café is small, but it's cozy", explain: 'but en el medio.' }
  ],
  summary: {
    rules: ['but: en el medio, con coma antes.', 'although / even though: al inicio o en el medio.', 'However,: al inicio de una nueva oración.', 'though al final = de todos modos (informal).'],
    avoid: ['"Although…, but…".', '"…, however it…" en textos cuidados.', 'Pronunciar la gh de although.'],
    remember: 'Aunque → although; pero → but; nunca los dos juntos.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — although', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/although' },
    { name: 'Oxford Learner\'s Dictionaries — however', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/however' }
  ],
  verification: 'Usos y puntuación de but, although, even though, however y though revisados con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
