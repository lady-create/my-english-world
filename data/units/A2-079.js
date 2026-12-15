export default {
  id: 'A2-079',
  objective: 'Escribir dos o tres párrafos enlazados (unos 100–120 palabras) con una idea principal por párrafo y conectores de adición, contraste, causa, consecuencia y tiempo.',
  learn: [
    'Un párrafo = una idea principal, presentada en la primera oración (topic sentence).',
    'Conectores dentro del párrafo: and, also, but, although, because, so, when, after that.',
    'Conectores entre párrafos: First of all, Also / In addition, However, In the end / To sum up.',
    'Revisa: mayúsculas, puntos, comas con so / however, y tiempos verbales coherentes.'
  ],
  realLife: 'Para escribir correos más largos, publicaciones, reseñas, cartas de presentación y las tareas de escritura de los exámenes de nivel A2 (por ejemplo, contar una experiencia o describir tu ciudad).',
  prereq: ['A2-073 Because and So', 'A2-074 Although and But', 'A2-077 Time Connectors', 'A2-019 Writing: A Short Story'],
  sections: [
    { type: 'text', title: '1. Texto modelo: My Neighborhood', html: `
<div class="card inner">
<p><b>My Neighborhood</b></p>
<p>I live in Barranco, a small district in Lima, near the sea. It is famous for its colorful houses, art galleries and the Bridge of Sighs. I moved here three years ago because I wanted to live close to my job.</p>
<p>There are many good things about living here. First of all, I can walk everywhere, so I don't need a car. Also, there are lots of cafés and restaurants, and the people are friendly. However, it is not perfect. The streets are noisy on weekends, and rents are quite expensive.</p>
<p>In the end, I love my neighborhood. Although it is a bit noisy, I can't imagine living anywhere else. When I want to relax, I go for a walk by the sea.</p>
</div>
<p><small>Texto escrito para esta unidad (unas 120 palabras). La narradora es un personaje ficticio.</small></p>` },
    { type: 'grammar', title: '2. Cómo está construido', html: `
<table class="t"><tr><th>Párrafo</th><th>Función</th><th>Conectores</th></tr>
<tr><td>1. Introducción</td><td>¿Dónde? ¿Qué es? ¿Por qué vivo ahí?</td><td>because</td></tr>
<tr><td>2. Desarrollo</td><td>Cosas buenas y malas</td><td>First of all, so, Also, and, However</td></tr>
<tr><td>3. Conclusión</td><td>Opinión final</td><td>In the end, Although, When</td></tr></table>
<p><b>Topic sentence:</b> la primera oración del párrafo anuncia de qué trata: <i>There are many good things about living here.</i></p>
<div class="card inner"><p><b>Caja de conectores A2</b></p>
<p>➕ Adición: <i>and, also, too, In addition,</i> — ➖ Contraste: <i>but, although, However,</i></p>
<p>❓ Causa: <i>because, because of</i> — ➡️ Consecuencia: <i>so, That's why</i></p>
<p>🕒 Tiempo / orden: <i>First of all, Then, After that, When, In the end,</i> — 🏁 Cierre: <i>To sum up, In the end,</i></p></div>
<p><b>Also</b> va antes del verbo principal o al inicio con coma: <i>I <b>also</b> like the parks.</i> / <i><b>Also</b>, there are lots of cafés.</i> <b>Too</b> va al final: <i>I like the parks <b>too</b>.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'paragraph', es: 'párrafo', sounds: 'PÉ-ra-græf', ipa: 'ˈpɛrəˌɡræf', ex: 'Write three short paragraphs.', exEs: 'Escribe tres párrafos cortos.', notes: '' },
      { en: 'topic sentence', es: 'oración principal', sounds: 'TÁ-pik SÉN-tens', ipa: 'ˈtɑpɪk ˈsɛntns', ex: 'Start each paragraph with a topic sentence.', exEs: 'Empieza cada párrafo con una oración principal.', notes: '' },
      { en: 'First of all', es: 'En primer lugar', sounds: 'FÉRST ov ÓL', ipa: 'ˈfɜrst əv ˈɔl', ex: 'First of all, the location is great.', exEs: 'En primer lugar, la ubicación es excelente.', notes: '' },
      { en: 'also', es: 'también', sounds: 'ÓL-sou', ipa: 'ˈɔlsoʊ', ex: 'I also like the parks.', exEs: 'También me gustan los parques.', notes: 'Antes del verbo.' },
      { en: 'In addition', es: 'Además', sounds: 'in a-DÍ-shon', ipa: 'ɪn əˈdɪʃn', ex: 'In addition, it is very safe.', exEs: 'Además, es muy seguro.', notes: 'Más formal.' },
      { en: 'To sum up', es: 'En resumen', sounds: 'tu SAM ap', ipa: 'tə ˈsʌm ˈʌp', ex: 'To sum up, I love living here.', exEs: 'En resumen, me encanta vivir aquí.', notes: '' },
      { en: 'district', es: 'distrito', sounds: 'DÍS-trikt', ipa: 'ˈdɪstrɪkt', ex: 'Barranco is a district in Lima.', exEs: 'Barranco es un distrito de Lima.', notes: '' },
      { en: 'colorful', es: 'colorido', sounds: 'KÁ-ler-fol', ipa: 'ˈkʌlərfəl', ex: 'The houses are colorful.', exEs: 'Las casas son coloridas.', notes: 'R. U.: colourful.' },
      { en: 'rent', es: 'alquiler', sounds: 'RÉNT', ipa: 'ˈrɛnt', ex: 'The rent is quite expensive.', exEs: 'El alquiler es bastante caro.', notes: 'También verbo: alquilar.' },
      { en: 'imagine', es: 'imaginar', sounds: 'i-MÆ-yin', ipa: 'ɪˈmædʒən', ex: "I can't imagine living anywhere else.", exEs: 'No me imagino viviendo en otro lugar.', notes: '+ -ing.' },
      { en: 'anywhere else', es: 'en ningún otro lugar / en cualquier otro lugar', sounds: 'É-ni-uer ÉLS', ipa: 'ˈɛniˌwɛr ˈɛls', ex: "I don't want to live anywhere else.", exEs: 'No quiero vivir en ningún otro lugar.', notes: '' },
      { en: 'draft', es: 'borrador', sounds: 'DRÆFT', ipa: 'ˈdræft', ex: 'Write a draft, then check it.', exEs: 'Escribe un borrador y luego revísalo.', notes: '' }
    ] },
    { type: 'pron', title: '4. Leer en voz alta un párrafo', html: `<p>Al leer, haz una pequeña pausa en cada coma y una pausa mayor en cada punto. Los conectores al inicio (<i>However, First of all,</i>) suben un poco antes de la coma.</p>`,
      items: [{ en: 'First of all,', ipa: 'ˈfɜrst əv ˈɔl' }, { en: 'However, it is not perfect.', ipa: 'haʊˈɛvər ɪt ɪz ˈnɑt ˈpɜrfɪkt' }, { en: 'To sum up,', ipa: 'tə ˈsʌm ˈʌp' }, { en: 'paragraph', ipa: 'ˈpɛrəˌɡræf' }] },
    { type: 'secrets', items: [
      { t: 'Plan de 2 minutos', d: 'Antes de escribir, anota 3 palabras: una por párrafo (por ejemplo: dónde / bueno-malo / opinión). Escribir con plan es mucho más rápido.' },
      { t: 'Oraciones cortas', d: 'En A2, dos oraciones claras unidas con so o but valen más que una oración larguísima. El inglés escrito prefiere oraciones más cortas que el español.' },
      { t: 'Repite menos', d: 'Si escribiste "and" tres veces, cambia una por "also" o "In addition". La variedad de conectores es algo que los examinadores valoran.' },
      { t: 'Lista de revisión', d: 'Mayúscula al inicio y en "I", punto al final, sujeto en cada oración (it is…), -s en tercera persona y tiempos verbales coherentes.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: tutoría de escritura', lines: [
      { who: 'Tutor', en: 'Your text is good, but it is only one long paragraph.', es: 'Tu texto está bien, pero es un solo párrafo largo.' },
      { who: 'You', en: 'How can I divide it?', es: '¿Cómo puedo dividirlo?' },
      { who: 'Tutor', en: 'Use one paragraph for each main idea. Start each one with a topic sentence.', es: 'Usa un párrafo para cada idea principal. Empieza cada uno con una oración principal.' },
      { who: 'You', en: 'OK. And I use "and" a lot, right?', es: 'Bien. Y uso mucho "and", ¿verdad?' },
      { who: 'Tutor', en: 'Yes. Try "also", "however" or "so". Then check your punctuation.', es: 'Sí. Prueba con "also", "however" o "so". Luego revisa la puntuación.' },
      { who: 'You', en: "Great. I'll write a new draft tonight.", es: 'Genial. Escribiré un nuevo borrador esta noche.' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Texto modelo: ¿Por qué se mudó la autora a Barranco?', options: ['Porque es barato.', 'Para vivir cerca de su trabajo.', 'Por su familia.'], answer: 1, explain: '"because I wanted to live close to my job".' },
    { type: 'mc', local: true, q: 'Texto modelo: ¿Qué conector introduce las cosas negativas?', options: ['Also', 'However', 'So'], answer: 1, explain: '"However, it is not perfect."' },
    { type: 'mc', q: 'I like the parks ___ . (también, al final)', options: ['also', 'too'], answer: 1, explain: 'too al final.' },
    { type: 'fill', q: 'I can walk everywhere, ___ I don\'t need a car.', answers: ['so'], explain: 'Consecuencia.' },
    { type: 'fill', q: '___ of all, the location is great.', answers: ['First', 'first'], explain: 'First of all.' },
    { type: 'fill', q: 'To ___ up, I love living here.', answers: ['sum'], explain: 'To sum up.' },
    { type: 'match', pairs: [['In addition', 'Además'], ['However', 'Sin embargo'], ['To sum up', 'En resumen'], ['draft', 'borrador']], explain: 'Conectores de texto.' },
    { type: 'fix', q: 'Corrige: "Also I like the beach, however the water is cold."', answers: ['Also, I like the beach. However, the water is cold.', 'I also like the beach. However, the water is cold.', 'I also like the beach, but the water is cold.', 'Also, I like the beach, but the water is cold.'], explain: 'Coma tras Also; However empieza oración.' },
    { type: 'order', words: ['also', 'I', 'the', 'like', 'parks'], answer: 'I also like the parks', explain: 'also antes del verbo.' },
    { type: 'write', q: 'Escribe 3 párrafos (100–120 palabras) sobre tu barrio o tu ciudad: dónde está, lo bueno y lo malo, tu opinión final.', model: 'I live in Miraflores, a district in Lima. It is near the sea and it has many parks. I moved here in 2020 because of my job.\n\nThere are many good things about my neighborhood. First of all, it is safe, so I can walk at night. Also, there are lots of restaurants. However, the traffic is terrible and parking is expensive.\n\nTo sum up, I am happy here. Although it is crowded, it is a great place to live.', checklist: ['3 párrafos con una idea cada uno', 'Al menos 5 conectores distintos', 'Coma después de However, First of all, To sum up', 'Revisaste mayúsculas, puntos y verbos'] }
  ],
  test: [
    { type: 'mc', local: true, q: 'Texto modelo: ¿Cuándo es ruidoso el barrio?', options: ['por las mañanas', 'los fines de semana', 'en invierno'], answer: 1, explain: '"The streets are noisy on weekends."' },
    { type: 'mc', local: true, q: 'Texto modelo: ¿Qué hace la autora cuando quiere relajarse?', options: ['Va a un café.', 'Camina junto al mar.', 'Visita galerías.'], answer: 1, explain: '"I go for a walk by the sea."' },
    { type: 'mc', local: true, q: 'Texto modelo: ¿Cuál es la topic sentence del segundo párrafo?', options: ['There are many good things about living here.', 'However, it is not perfect.', 'Also, there are lots of cafés.'], answer: 0, explain: 'Primera oración del párrafo.' },
    { type: 'mc', q: '¿Qué conector sirve para cerrar un texto?', options: ['First of all', 'To sum up', 'Because'], answer: 1, explain: 'To sum up.' },
    { type: 'mc', q: '¿Cuál está bien puntuada?', options: ['However the rent is high.', 'However, the rent is high.', 'However the rent, is high.'], answer: 1, explain: 'However + coma.' },
    { type: 'fill', q: 'I live near the beach. I ___ live near a big park. (también)', answers: ['also'], explain: 'also antes del verbo.' },
    { type: 'fill', q: '___ it is a bit noisy, I love it. (aunque)', answers: ['Although', 'although', 'Even though'], explain: 'Although.' },
    { type: 'fix', q: 'Corrige: "is a beautiful city and i love it."', answers: ['It is a beautiful city and I love it.', "It's a beautiful city and I love it.", 'It is a beautiful city, and I love it.'], explain: 'Sujeto It, mayúsculas.' },
    { type: 'translate', dir: 'es-en', q: 'Además, la gente es amable.', answers: ['In addition, the people are friendly', 'Also, the people are friendly', 'In addition the people are friendly', 'Also, people are friendly', 'In addition, people are friendly'], explain: 'In addition / Also.' },
    { type: 'order', words: ['sum', 'To', 'up,', 'here', 'happy', "I'm"], answer: "To sum up, I'm happy here", explain: 'Conector de cierre.' }
  ],
  summary: {
    rules: ['Un párrafo, una idea; empieza con la topic sentence.', 'Estructura: introducción, desarrollo, conclusión.', 'Varía conectores: also, so, but, although, However, First of all, To sum up.', 'Revisa puntuación y sujeto en cada oración.'],
    avoid: ['Un solo bloque de texto sin párrafos.', 'Repetir "and" en cada oración.', '"However" sin coma o en medio de una oración con coma.'],
    remember: 'Planifica 3 ideas → 3 párrafos.'
  },
  sources: [
    { name: 'Wikipedia — Topic sentence', url: 'https://en.wikipedia.org/wiki/Topic_sentence' },
    { name: 'Oxford Learner\'s Dictionaries — however', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/however' }
  ],
  verification: 'Texto modelo original escrito para la unidad; datos de Barranco (distrito costero de Lima, conocido por el Puente de los Suspiros y sus galerías) son de conocimiento general. Uso de also/too y puntuación de however revisados con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
