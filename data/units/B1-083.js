export default {
  id: 'B1-083',
  objective: 'Escribir un párrafo B1 bien organizado (80–120 palabras): oración temática, ideas de apoyo con ejemplos, conectores y oración de cierre.',
  learn: [
    'Estructura: 1 oración temática (idea principal) + 2–3 ideas de apoyo con ejemplos o razones + 1 oración de cierre.',
    'Una sola idea principal por párrafo. Si cambias de tema, empieza otro párrafo.',
    'Conectores para ordenar (First, Also, Finally), dar ejemplos (For example, such as), contrastar (However, although) y concluir (In short, Overall).',
    'Revisa siempre: tiempos verbales, concordancia (he goes), artículos, mayúsculas y puntuación.'
  ],
  realLife: 'Escribir correos, reseñas, publicaciones y respuestas de examen claras, que el lector entienda a la primera.',
  prereq: ['A2-079 Writing Linked Paragraphs', 'B1-057 Combining Sentences', 'B1-081 Reading Longer Texts'],
  sections: [
    { type: 'text', title: '1. Anatomía de un párrafo', html: `
<div class="card inner">
<p><b>[Oración temática]</b> Living in a small town has many advantages.</p>
<p><b>[Apoyo 1 + ejemplo]</b> First, life is quieter and less stressful. For example, there is almost no traffic, so people can walk or cycle everywhere.</p>
<p><b>[Apoyo 2 + ejemplo]</b> Also, people know each other, and neighbors often help each other when there is a problem.</p>
<p><b>[Contraste]</b> However, there are fewer jobs and entertainment options than in a big city.</p>
<p><b>[Cierre]</b> Overall, I think a small town is the best place to raise a family.</p></div>
<p><small>Párrafo modelo escrito para esta unidad (≈ 85 palabras).</small></p>` },
    { type: 'text', title: '2. Conectores B1 y checklist de revisión', html: `
<table class="t"><tr><th>Función</th><th>Conectores</th></tr>
<tr><td>Añadir</td><td><i>Also, In addition, Moreover (formal), What's more</i></td></tr>
<tr><td>Ordenar</td><td><i>First, Second, Then, Finally</i></td></tr>
<tr><td>Ejemplo</td><td><i>For example, For instance, such as</i></td></tr>
<tr><td>Contraste</td><td><i>However, On the other hand, although, but</i></td></tr>
<tr><td>Causa / efecto</td><td><i>because, since, so, As a result</i></td></tr>
<tr><td>Cierre</td><td><i>Overall, In short, To sum up, All in all</i></td></tr></table>
<div class="card inner"><p><b>Checklist antes de entregar:</b> ☐ ¿Una idea principal clara? ☐ ¿Cada oración apoya esa idea? ☐ ¿Usé 3–4 conectores variados? ☐ ¿Tiempos y -s de 3.ª persona correctos? ☐ ¿Coma después de <i>However,</i> / <i>For example,</i>? ☐ ¿Oración de cierre?</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'paragraph', es: 'párrafo', sounds: 'PÁ-ra-graf', ipa: 'ˈpærəˌgræf', ex: 'Write one paragraph.', exEs: 'Escribe un párrafo.', notes: '' },
      { en: 'topic sentence', es: 'oración temática', sounds: 'TÓ-pik SÉN-tens', ipa: 'ˈtɑpɪk ˈsɛntəns', ex: 'Start with a topic sentence.', exEs: 'Empieza con una oración temática.', notes: '' },
      { en: 'supporting idea', es: 'idea de apoyo', sounds: 'su-PÓR-ting ai-DÍ-a', ipa: 'səˈpɔrtɪŋ aɪˈdiə', ex: 'Add two supporting ideas.', exEs: 'Añade dos ideas de apoyo.', notes: '' },
      { en: 'advantage', es: 'ventaja', sounds: 'ad-VÁN-tich', ipa: 'ədˈvæntɪdʒ', ex: 'It has many advantages.', exEs: 'Tiene muchas ventajas.', notes: '' },
      { en: 'disadvantage', es: 'desventaja', sounds: 'dis-ad-VÁN-tich', ipa: 'ˌdɪsədˈvæntɪdʒ', ex: 'The main disadvantage is the price.', exEs: 'La principal desventaja es el precio.', notes: '' },
      { en: 'in addition', es: 'además', sounds: 'in a-DÍ-shon', ipa: 'ɪn əˈdɪʃən', ex: 'In addition, it is cheap.', exEs: 'Además, es barato.', notes: '' },
      { en: 'for instance', es: 'por ejemplo', sounds: 'for ÍNS-tans', ipa: 'fər ˈɪnstəns', ex: 'For instance, you can walk everywhere.', exEs: 'Por ejemplo, puedes ir a pie a todas partes.', notes: '= for example.' },
      { en: 'overall', es: 'en general, en conjunto', sounds: 'ou-ver-ÓL', ipa: 'ˌoʊvərˈɔl', ex: 'Overall, it was a good experience.', exEs: 'En general, fue una buena experiencia.', notes: '' },
      { en: 'as a result', es: 'como resultado', sounds: 'as a ri-SÁLT', ipa: 'æz ə rɪˈzʌlt', ex: 'As a result, I was late.', exEs: 'Como resultado, llegué tarde.', notes: '' },
      { en: 'raise (a family)', es: 'criar (una familia)', sounds: 'RÉIZ', ipa: 'ˈreɪz', ex: "It's a good place to raise a family.", exEs: 'Es un buen lugar para criar una familia.', notes: '' },
      { en: 'draft', es: 'borrador', sounds: 'DRÁFT', ipa: 'ˈdræft', ex: 'Write a first draft.', exEs: 'Escribe un primer borrador.', notes: '' },
      { en: 'proofread', es: 'revisar (errores)', sounds: 'PRÚUF-riid', ipa: 'ˈprufˌrid', ex: 'Always proofread your text.', exEs: 'Revisa siempre tu texto.', notes: '' }
    ] },
    { type: 'pron', title: '4. Leer tu párrafo en voz alta', html: `<p>Leer en voz alta te ayuda a detectar errores. Haz una pequeña pausa después de los conectores con coma: <i>However, | there are fewer jobs.</i> El acento de <i>advantage</i> va en la segunda sílaba: ad-<b>VAN</b>-tage.</p>`,
      items: [{ en: 'advantage', ipa: 'ədˈvæntɪdʒ' }, { en: 'paragraph', ipa: 'ˈpærəˌgræf' }, { en: 'However, there are fewer jobs.', ipa: 'haʊˈɛvər | ðɛr ər ˈfjuər ˈdʒɑbz' }, { en: 'overall', ipa: 'ˌoʊvərˈɔl' }] },
    { type: 'secrets', items: [
      { t: 'Escribe en 3 fases', d: 'Planifica (2 min: idea principal + 2 apoyos), escribe el borrador y revisa con la checklist. Revisar vale más que escribir rápido.' },
      { t: 'Ni muy largo ni muy corto', d: 'En inglés, las oraciones de 15–20 palabras son las más claras. Si una oración tiene más de 30, probablemente puedas dividirla.' },
      { t: 'Coma con conectores', d: 'However, For example, In addition, Overall… al inicio de oración llevan coma después. Es un detalle que los examinadores notan.' }
    ] },
    { type: 'dialogue', title: '5. Revisar el párrafo de una compañera', lines: [
      { who: 'Classmate', en: 'Can you read my paragraph? The topic is "My favorite place".', es: '¿Puedes leer mi párrafo? El tema es "Mi lugar favorito".' },
      { who: 'You', en: 'Sure. Your topic sentence is clear: "My favorite place is my grandmother\'s garden."', es: 'Claro. Tu oración temática es clara: "Mi lugar favorito es el jardín de mi abuela."' },
      { who: 'Classmate', en: 'But is it too short?', es: '¿Pero es demasiado corto?' },
      { who: 'You', en: 'A little. Add an example for each idea. For instance, what do you do there?', es: 'Un poco. Añade un ejemplo para cada idea. Por ejemplo, ¿qué haces allí?' },
      { who: 'Classmate', en: 'I read and help her with the plants. And the ending?', es: 'Leo y la ayudo con las plantas. ¿Y el final?' },
      { who: 'You', en: 'You need a closing sentence, something like "Overall, it\'s where I feel most relaxed."', es: 'Necesitas una oración de cierre, algo como "En general, es donde me siento más relajada."' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es la mejor oración temática para un párrafo sobre el transporte público?', options: ['Public transport has several benefits for a city.', 'I took the bus yesterday.', 'Buses are blue.'], answer: 0, explain: 'Idea general que se puede desarrollar.' },
    { type: 'mc', q: 'Para dar un ejemplo usas…', options: ['For instance,', 'Overall,', 'However,'], answer: 0, explain: 'for instance.' },
    { type: 'mc', q: '¿Qué oración NO pertenece a un párrafo sobre las ventajas del ejercicio?', options: ['My cousin lives in Chile.', 'It improves your mood.', 'It helps you sleep better.'], answer: 0, explain: 'Una sola idea principal.' },
    { type: 'fill', q: '___ , I think it is a great place to live. (en general, cierre)', answers: ['Overall', 'In short', 'All in all', 'To sum up'], explain: 'Cierre.' },
    { type: 'fill', q: 'It is cheap. In ___ , it is very fast. (además)', answers: ['addition'], explain: 'In addition.' },
    { type: 'fill', q: 'The main ___ is the price. (desventaja)', answers: ['disadvantage'], explain: 'disadvantage.' },
    { type: 'match', pairs: [['draft', 'borrador'], ['proofread', 'revisar errores'], ['advantage', 'ventaja'], ['as a result', 'como resultado']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige la puntuación: "However there are fewer jobs."', answers: ['However, there are fewer jobs.', 'However, there are fewer jobs'], explain: 'Coma después de However.' },
    { type: 'translate', dir: 'es-en', q: 'Como resultado, llegué tarde al trabajo.', answers: ['As a result, I was late for work', 'As a result, I arrived late to work', 'As a result, I was late to work', 'As a result, I got to work late'], explain: 'As a result.' },
    { type: 'speak', say: 'Living in a small town has many advantages. First, life is quieter.', es: 'Lee con pausas.' },
    { type: 'write', q: 'Escribe un párrafo de 80–120 palabras: "The advantages of learning English online". Oración temática, 2–3 ideas con ejemplos, un contraste y cierre.', model: "Learning English online has many advantages. First, it is flexible: you can study at any time, for example early in the morning or during your lunch break. Also, there are many free resources, such as videos, podcasts and apps, so you do not need to spend a lot of money. In addition, you can repeat lessons as many times as you need. However, it can be hard to stay motivated without a teacher. Overall, I think online learning is a great option if you are organized.", checklist: ['Oración temática clara', '2–3 ideas con ejemplos', 'Un contraste con However', 'Oración de cierre', '80–120 palabras'] }
  ],
  test: [
    { type: 'mc', q: 'Un buen párrafo tiene…', options: ['una sola idea principal', 'muchas ideas sin relación'], answer: 0, explain: 'Una idea.' },
    { type: 'mc', q: 'La oración temática suele ir…', options: ['al principio', 'siempre al final'], answer: 0, explain: 'Al inicio.' },
    { type: 'mc', q: 'Conector de contraste:', options: ['On the other hand', 'In addition', 'For example'], answer: 0, explain: 'Contraste.' },
    { type: 'mc', q: 'Longitud recomendada para un párrafo B1:', options: ['80–120 palabras', '10–20 palabras', '500 palabras'], answer: 0, explain: '80–120.' },
    { type: 'listen', say: 'Overall, I think a small town is the best place to raise a family.', options: ['Overall, I think a small town is the best place to raise a family.', 'Overall, I think a big city is the best place to raise a family.', 'However, I think a small town is the best place to raise a family.'], answer: 0, explain: 'Overall / small town.' },
    { type: 'fill', q: 'Always ___ your text before sending it. (revisa)', answers: ['proofread', 'check', 'revise'], explain: 'proofread.' },
    { type: 'fill', q: "It's a good place to ___ a family. (criar)", answers: ['raise'], explain: 'raise a family.' },
    { type: 'fix', q: 'Corrige: "For example you can walk everywhere."', answers: ['For example, you can walk everywhere.', 'For example, you can walk everywhere'], explain: 'Coma.' },
    { type: 'translate', dir: 'es-en', q: 'Tiene muchas ventajas.', answers: ['It has many advantages', 'It has a lot of advantages'], explain: 'advantages.' },
    { type: 'order', words: ['has', 'advantages', 'many', 'Living', 'in a small town'], answer: 'Living in a small town has many advantages', explain: 'Oración temática.' }
  ],
  summary: {
    rules: ['Oración temática + apoyos con ejemplos + cierre.', 'Una idea principal por párrafo.', 'Conectores variados con coma.'],
    avoid: ['Mezclar temas.', 'Párrafos sin cierre.', 'Oraciones larguísimas.'],
    remember: 'Planifica, escribe, revisa.'
  },
  sources: [
    { name: 'Wikipedia — Paragraph', url: 'https://en.wikipedia.org/wiki/Paragraph' },
    { name: 'Wikipedia — Topic sentence', url: 'https://en.wikipedia.org/wiki/Topic_sentence' }
  ],
  verification: 'Estructura de párrafo (oración temática, apoyo, cierre) revisada con los artículos citados; textos modelo escritos para la unidad. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
