export default {
  id: 'A1-079',
  objective: 'Escribir un texto corto y bien organizado (80–100 palabras) que compare dos cosas, lugares o personas, usando comparativos, superlativos, as … as y conectores.',
  learn: [
    'Estructura de un texto comparativo: introducción, semejanzas, diferencias, conclusión.',
    'Conectores: both (ambos), but, however, also, on the other hand.',
    'Variedad: alternar -er/more, as … as y superlativos para no repetir.',
    'Revisar tu texto con una lista de control.'
  ],
  realLife: 'Para escribir reseñas, comparar productos en un foro, hacer una tarea escolar o preparar el examen de escritura de nivel A1–A2.',
  prereq: ['A1-074 Than and As...As', 'A1-076 Superlatives with Most', 'A1-077 Comparing Cities'],
  sections: [
    { type: 'text', title: '1. El plan de 4 partes', html: `
<table class="t"><tr><th>Parte</th><th>Qué escribes</th><th>Frases modelo</th></tr>
<tr><td><b>1. Introducción</b></td><td>Qué comparas.</td><td>In this text, I compare… / … and … are very different.</td></tr>
<tr><td><b>2. Semejanzas</b></td><td>En qué se parecen.</td><td><b>Both</b> … are … / … is as … as …</td></tr>
<tr><td><b>3. Diferencias</b></td><td>2 o 3 diferencias.</td><td>… is bigger than … / … isn't as … as … / <b>On the other hand</b>, …</td></tr>
<tr><td><b>4. Conclusión</b></td><td>Tu preferencia y por qué.</td><td>In my opinion, … is better because… / For me, the best option is…</td></tr></table>` },
    { type: 'grammar', title: '2. Conectores para comparar', html: `
<ul>
<li><b>Both</b> + plural: <i>Both cities are beautiful.</i> / <i>Both phones have good cameras.</i> (ambos)</li>
<li><b>but</b> (en medio de la oración): <i>Tea is healthier, but coffee is tastier.</i></li>
<li><b>However,</b> (al inicio de oración, con coma): <i>The bus is cheap. However, it is slow.</i></li>
<li><b>On the other hand,</b> (por otro lado): <i>Cats are independent. On the other hand, dogs are more loyal.</i></li>
<li><b>also</b> (también, antes del verbo principal / después de be): <i>It is also cheaper.</i></li>
<li><b>because</b> (porque) para justificar: <i>I prefer the train because it is faster.</i></li>
</ul>` },
    { type: 'text', title: '3. Texto modelo (95 palabras)', html: `
<p><b>Cats or Dogs?</b></p>
<p>Cats and dogs are the most popular pets in the world. Both animals are friendly and intelligent. However, they are very different.</p>
<p>Dogs are bigger and more active than cats. They need a lot of exercise, so they are not as easy to care for as cats. On the other hand, dogs are more loyal and they love playing with people.</p>
<p>Cats are quieter and more independent. They are also cheaper.</p>
<p>In my opinion, cats are the best pets for small apartments because they need less space. But for families with kids, dogs are better.</p>
<p><i>Fíjate: comparativos con -er y more, un not as … as, dos superlativos (the most popular, the best), both, however, on the other hand, also, because.</i></p>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'both', es: 'ambos, los dos', sounds: 'BÓUZ', ipa: 'boʊθ', ex: 'Both options are good.', exEs: 'Ambas opciones son buenas.', notes: 'th sorda final.' },
      { en: 'however', es: 'sin embargo', sounds: 'jau-É-ver', ipa: 'haʊˈɛvər', ex: "It's cheap. However, it's slow.", exEs: 'Es barato. Sin embargo, es lento.', notes: 'Al inicio + coma.' },
      { en: 'on the other hand', es: 'por otro lado', sounds: 'on di Ó-der JÆND', ipa: 'ɑn ði ˈʌðər ˈhænd', ex: 'On the other hand, it is more comfortable.', exEs: 'Por otro lado, es más cómodo.', notes: 'Contraste.' },
      { en: 'also', es: 'también', sounds: 'ÓL-sou', ipa: 'ˈɔlsoʊ', ex: 'It is also cheaper.', exEs: 'También es más barato.', notes: 'Antes del verbo; después de be.' },
      { en: 'because', es: 'porque', sounds: 'bi-KÓZ', ipa: 'bɪˈkɔz', ex: 'I prefer tea because it is healthier.', exEs: 'Prefiero el té porque es más saludable.', notes: 'Informal: cause / cuz.' },
      { en: 'prefer', es: 'preferir', sounds: 'pri-FÉR', ipa: 'prɪˈfɜr', ex: 'I prefer the city to the countryside.', exEs: 'Prefiero la ciudad al campo.', notes: 'prefer A to B.' },
      { en: 'healthy', es: 'saludable', sounds: 'JÉL-zi', ipa: 'ˈhɛlθi', ex: 'Fruit is healthier than candy.', exEs: 'La fruta es más saludable que los dulces.', notes: 'healthier, the healthiest.' },
      { en: 'loyal', es: 'leal, fiel', sounds: 'LÓI-ol', ipa: 'ˈlɔɪəl', ex: 'Dogs are very loyal.', exEs: 'Los perros son muy leales.', notes: 'more loyal.' },
      { en: 'independent', es: 'independiente', sounds: 'in-di-PÉN-dent', ipa: 'ˌɪndɪˈpɛndənt', ex: 'Cats are more independent.', exEs: 'Los gatos son más independientes.', notes: '' },
      { en: 'advantage', es: 'ventaja', sounds: 'ad-VÆN-tich', ipa: 'ədˈvæntɪdʒ', ex: 'The main advantage is the price.', exEs: 'La principal ventaja es el precio.', notes: 'disadvantage = desventaja.' },
      { en: 'option', es: 'opción', sounds: 'ÁP-shon', ipa: 'ˈɑpʃən', ex: "It's the best option for me.", exEs: 'Es la mejor opción para mí.', notes: '' },
      { en: 'pet', es: 'mascota', sounds: 'PÉT', ipa: 'pɛt', ex: 'Do you have a pet?', exEs: '¿Tienes mascota?', notes: '' }
    ] },
    { type: 'pron', title: '5. Lee el modelo en voz alta', html: `<p>Leer en voz alta tu propio texto te ayuda a detectar errores. Practica estas frases del modelo con ritmo natural.</p>`,
      items: [{ en: 'Both animals are friendly and intelligent.', ipa: 'ˈboʊθ ˈænəməlz ər ˈfrɛndli ən ɪnˈtɛlədʒənt' }, { en: 'However, they are very different.', ipa: 'haʊˈɛvər ðeɪ ər ˈvɛri ˈdɪfrənt' }, { en: 'On the other hand, dogs are more loyal.', ipa: 'ɑn ði ˈʌðər ˈhænd ˈdɔɡz ər ˈmɔr ˈlɔɪəl' }, { en: 'because', ipa: 'bɪˈkɔz' }] },
    { type: 'secrets', items: [
      { t: 'No repitas la misma estructura', d: 'Si todas tus frases son "X is more … than Y", el texto aburre. Alterna: not as … as, the most…, both…' },
      { t: 'However ≠ but', d: 'but une dos ideas en la misma oración. However empieza una oración nueva y va con coma. ✗ "It is cheap, however it is slow" (en textos formales).' },
      { t: 'Una idea por párrafo', d: 'Los textos en inglés prefieren párrafos cortos con una idea clara. Es más fácil de leer y de corregir.' },
      { t: 'Cuenta palabras', d: 'En exámenes A1–A2 te piden 50–100 palabras. Escribir de más no da puntos extra y aumenta errores.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: la profe revisa tu borrador', lines: [
      { who: 'Teacher', en: 'Your text is good! But you use "more … than" five times.', es: '¡Tu texto está bien! Pero usas "more … than" cinco veces.' },
      { who: 'You', en: 'Oh. What can I use instead?', es: 'Ah. ¿Qué puedo usar en su lugar?' },
      { who: 'Teacher', en: 'Try "not as … as" or a superlative. And use "however" in one sentence.', es: 'Prueba con "not as … as" o un superlativo. Y usa "however" en una oración.' },
      { who: 'You', en: '"The bus is cheap. However, it isn\'t as fast as the train." Is that OK?', es: '"El bus es barato. Sin embargo, no es tan rápido como el tren." ¿Está bien?' },
      { who: 'Teacher', en: "Perfect! That's much better.", es: '¡Perfecto! Eso está mucho mejor.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"___ cities are beautiful." (ambas)', options: ['Both', 'Two', 'All'], answer: 0, explain: 'Both + plural.' },
    { type: 'mc', q: 'Conector que inicia oración y va con coma:', options: ['but', 'However,', 'because'], answer: 1, explain: 'However, …' },
    { type: 'mc', q: 'La conclusión de un texto comparativo debe tener…', options: ['tu preferencia y el porqué', 'una lista de palabras', 'una pregunta'], answer: 0, explain: 'Opinión + razón.' },
    { type: 'fill', q: 'I prefer the train ___ it is faster. (porque)', answers: ['because'], explain: 'because.' },
    { type: 'fill', q: 'It is ___ cheaper. (también)', answers: ['also'], explain: 'also después de be.' },
    { type: 'fill', q: 'On the other ___, dogs are more loyal.', answers: ['hand'], explain: 'on the other hand.' },
    { type: 'match', pairs: [['advantage', 'ventaja'], ['however', 'sin embargo'], ['both', 'ambos'], ['healthy', 'saludable']], explain: 'Vocabulario.' },
    { type: 'order', words: ['the', 'option', 'best', "It's", 'me', 'for'], answer: "It's the best option for me", explain: 'Superlativo + for me.' },
    { type: 'translate', dir: 'es-en', q: 'El bus es barato. Sin embargo, es lento.', answers: ["The bus is cheap. However, it's slow", 'The bus is cheap. However, it is slow', "The bus is cheap. However, it's slow.", 'The bus is cheap. However, it is slow.'], explain: 'However, …' },
    { type: 'write', q: 'Escribe un texto de 60–100 palabras comparando dos cosas (por ejemplo: el campo y la ciudad, el té y el café, dos celulares). Sigue el plan de 4 partes.', model: "The City or the Countryside?\nThe city and the countryside are very different. Both are good places to live. The city is busier and more exciting. It also has the best hospitals and schools. On the other hand, the countryside is quieter and healthier. Life there isn't as expensive as in the city. However, there are fewer jobs. In my opinion, the countryside is better for families because it is safer and calmer.", checklist: ['Tiene introducción, semejanzas, diferencias y conclusión', 'Usaste al menos 2 comparativos y 1 superlativo', 'Usaste as … as o not as … as', 'Usaste both y however / on the other hand', 'Diste tu opinión con because'] }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Both of cities is nice.', 'Both cities are nice.', 'Both city are nice.'], answer: 1, explain: 'Both + plural + are.' },
    { type: 'mc', q: '"On the other hand" significa…', options: ['por otro lado', 'en la otra mano', 'al final'], answer: 0, explain: 'Contraste.' },
    { type: 'mc', q: 'Mejor variedad: en vez de repetir "more … than" puedes usar…', options: ['not as … as', 'very', 'and'], answer: 0, explain: 'not as … as.' },
    { type: 'mc', q: '¿Dónde va "also"?', options: ['It also is cheaper.', 'It is also cheaper.', 'Also it cheaper is.'], answer: 1, explain: 'Después de be.' },
    { type: 'mc', q: 'Un texto A1 de examen suele pedir…', options: ['50–100 palabras', '500 palabras', '5 palabras'], answer: 0, explain: '50–100.' },
    { type: 'fill', q: 'I prefer the city ___ the countryside. (a)', answers: ['to'], explain: 'prefer A to B.' },
    { type: 'fill', q: 'The main ___ is the price. (ventaja)', answers: ['advantage'], explain: 'advantage.' },
    { type: 'fix', q: 'Corrige: "Cats are more quiet that dogs."', answers: ['Cats are quieter than dogs', 'Cats are quieter than dogs.', 'Cats are more quiet than dogs', 'Cats are more quiet than dogs.'], explain: 'than (no that); quieter o more quiet.' },
    { type: 'translate', dir: 'es-en', q: 'Ambas opciones son buenas.', answers: ['Both options are good', 'Both options are good.'], explain: 'Both + plural.' },
    { type: 'translate', dir: 'es-en', q: 'En mi opinión, el té es más saludable que el café.', answers: ['In my opinion, tea is healthier than coffee', 'In my opinion tea is healthier than coffee', 'In my opinion, tea is healthier than coffee.'], explain: 'healthier than.' }
  ],
  summary: {
    rules: ['Plan: introducción → semejanzas → diferencias → conclusión.', 'both, but, however, on the other hand, also, because.', 'Alterna -er/more, as … as y superlativos.', 'Termina con tu opinión y una razón.'],
    avoid: ['Repetir la misma estructura.', '"that" en vez de than.', 'Usar however como but sin punto.'],
    remember: 'Compara, contrasta y concluye.'
  },
  sources: [
    { name: 'Cambridge Dictionary — However', url: 'https://dictionary.cambridge.org/grammar/british-grammar/however' },
    { name: 'Cambridge Dictionary — Both', url: 'https://dictionary.cambridge.org/grammar/british-grammar/both' },
    { name: 'Cambridge English — A2 Key: writing (formato de examen)', url: 'https://www.cambridgeenglish.org/exams-and-tests/key/' }
  ],
  verification: 'Uso de however y both contrastado con Cambridge Grammar; extensión de textos según formatos habituales de exámenes A1–A2. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
