export default {
  id: 'A1-039',
  objective: 'Escribir un párrafo de 60–90 palabras describiendo a una persona: quién es, aspecto físico, personalidad, rutina y por qué es importante para ti.',
  learn: [
    'La estructura de un párrafo descriptivo: presentación, aspecto, carácter, hábitos y cierre.',
    'Adjetivos básicos de personalidad (kind, funny, friendly…).',
    'Conectores para unir ideas: and, but, also, because.',
    'Una lista de control para revisar tu texto.'
  ],
  realLife: 'Es una tarea típica de los exámenes escritos A1 y te sirve para presentar a alguien en un correo, una tarjeta o una publicación en redes.',
  prereq: ['A1-036 Describing Physical Features', 'A1-038 Extended Family', 'A1-008 Telling Someone About Your Day'],
  sections: [
    { type: 'text', title: '1. Estructura del párrafo', html: `
<ol><li><b>Presentación:</b> quién es y cuál es su relación contigo. <i>My best friend is called Lucía. She's 33 and she's a dentist.</i></li>
<li><b>Aspecto físico</b> (be + have): <i>She's tall and she has long curly hair and brown eyes.</i></li>
<li><b>Personalidad:</b> <i>She's very kind and funny, but she's a little shy with new people.</i></li>
<li><b>Hábitos / gustos</b> (Present Simple): <i>She loves dancing and she goes to the gym three times a week.</i></li>
<li><b>Cierre:</b> por qué es especial. <i>I love her because she always helps me.</i></li></ol>
<p><b>is called</b> = se llama (para presentar a una tercera persona): <i>My cat is called Toby.</i></p>` },
    { type: 'text', title: '2. Modelo comentado', html: `
<p><i>My grandmother is called Rosa. She's 78 and she lives in Arequipa. She's short and a little heavy, and she has short gray hair and beautiful green eyes. She also wears glasses. My grandma is very kind and patient, but she's also very funny! Every morning she drinks coffee and reads the newspaper. On Sundays she cooks for the whole family. I love her because she always listens to me.</i></p>
<p class="small muted">78 palabras · Presentación → aspecto (is/has) → carácter (kind, patient, funny) → hábitos (every morning, on Sundays) → cierre (because).</p>
<h3>Adjetivos de personalidad</h3>
<p><b>Positivos:</b> kind (amable), friendly (simpático), funny (divertido, gracioso), smart (inteligente), patient (paciente), generous (generoso), hard-working (trabajador), outgoing (extrovertido).<br>
<b>Neutros o negativos:</b> shy (tímido), quiet (callado), serious (serio), lazy (flojo), impatient (impaciente).</p>
<p><b>Suavizar:</b> <i>a little</i> + negativo: <i>He's a little lazy</i>. <i>very</i> + positivo: <i>She's very generous</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'kind', es: 'amable, bondadoso', sounds: 'káind', ipa: 'kaɪnd', ex: 'My grandma is very kind.', exEs: 'Mi abuela es muy amable.', notes: 'También sustantivo: "tipo" (What kind of…?).' },
      { en: 'funny', es: 'gracioso, divertido', sounds: 'FÁ-ni', ipa: 'ˈfʌni', ex: 'My brother is really funny.', exEs: 'Mi hermano es muy gracioso.', notes: 'fun = divertido (una actividad); funny = que da risa.' },
      { en: 'friendly', es: 'simpático, amigable', sounds: 'FRÉND-li', ipa: 'ˈfrɛndli', ex: 'Our neighbors are friendly.', exEs: 'Nuestros vecinos son amigables.', notes: 'Adjetivo aunque termine en -ly.' },
      { en: 'shy', es: 'tímido, tímida', sounds: 'shái', ipa: 'ʃaɪ', ex: 'She is a little shy.', exEs: 'Es un poco tímida.', notes: 'a little = un poco.' },
      { en: 'smart', es: 'inteligente, listo', sounds: 'smart', ipa: 'smɑrt', ex: 'My niece is very smart.', exEs: 'Mi sobrina es muy lista.', notes: 'US. En UK smart también = elegante.' },
      { en: 'patient', es: 'paciente', sounds: 'PÉI-shent', ipa: 'ˈpeɪʃənt', ex: 'Teachers need to be patient.', exEs: 'Los profesores necesitan ser pacientes.', notes: 'ti = /ʃ/.' },
      { en: 'hard-working', es: 'trabajador, esforzado', sounds: 'jard-UÉR-king', ipa: 'ˌhɑrdˈwɜrkɪŋ', ex: 'My mom is very hard-working.', exEs: 'Mi mamá es muy trabajadora.', notes: 'Con guion delante de un sustantivo.' },
      { en: 'outgoing', es: 'extrovertido, sociable', sounds: 'aut-GÓU-ing', ipa: 'ˌaʊtˈɡoʊɪŋ', ex: 'Lucía is outgoing and loves parties.', exEs: 'Lucía es sociable y le encantan las fiestas.', notes: 'Opuesto: shy, quiet.' },
      { en: 'is called', es: 'se llama', sounds: 'iz KÓLD', ipa: 'ɪz ˈkɔld', ex: 'My best friend is called Lucía.', exEs: 'Mi mejor amiga se llama Lucía.', notes: 'O: Her name is Lucía.' },
      { en: 'always helps me', es: 'siempre me ayuda', sounds: 'ÓL-ueiz jelps mi', ipa: 'ˈɔlweɪz ˈhɛlps mi', ex: 'I love her because she always helps me.', exEs: 'La quiero porque siempre me ayuda.', notes: 'Frase de cierre útil.' }
    ] },
    { type: 'secrets', items: [
      { t: 'La -s, otra vez', d: 'Al describir a otra persona, casi todos los verbos van en tercera persona: she lives, she has, she loves. Revisa cada verbo al final.' },
      { t: 'Personality ≠ personalidad "fuerte"', d: '"Tiene mucha personalidad" no se traduce literalmente. Di: She has a strong personality o She\'s very confident.' },
      { t: 'Escribe, luego corta', d: 'Escribe sin miedo y después elimina repeticiones. Un párrafo de 70 palabras bien revisado vale más que uno de 150 con errores.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: contándole a una amiga', lines: [
      { who: 'Friend', en: "Who's that in the photo?", es: '¿Quién es la de la foto?' },
      { who: 'You', en: "That's my grandmother. She's called Rosa.", es: 'Es mi abuela. Se llama Rosa.' },
      { who: 'Friend', en: 'She looks so friendly! What is she like?', es: '¡Se ve tan simpática! ¿Cómo es?' },
      { who: 'You', en: "She's very kind and patient, and really funny. She cooks for the whole family every Sunday.", es: 'Es muy amable y paciente, y muy graciosa. Cocina para toda la familia cada domingo.' },
      { who: 'Friend', en: 'She sounds amazing!', es: '¡Suena increíble!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Mi mejor amiga se llama Lucía" =', options: ['My best friend calls Lucía.', 'My best friend is called Lucía.', 'My best friend name Lucía.'], answer: 1, explain: 'is called.' },
    { type: 'mc', q: '"gracioso" =', options: ['fun', 'funny', 'funky'], answer: 1, explain: 'funny = que da risa.' },
    { type: 'mc', q: '¿Qué va en el CIERRE del párrafo?', options: ['El color de ojos', 'Por qué la persona es especial para ti', 'Su edad'], answer: 1, explain: 'Cierre emocional.' },
    { type: 'mc', q: '¿Cuál es más amable?', options: ["He's lazy.", "He's a little lazy."], answer: 1, explain: 'a little suaviza.' },
    { type: 'fill', q: 'She ___ (wear) glasses.', answers: ['wears'], explain: 'Tercera persona.' },
    { type: 'fill', q: "I love her ___ she always helps me. (porque)", answers: ['because'], explain: 'because.' },
    { type: 'match', pairs: [['kind', 'amable'], ['shy', 'tímido'], ['hard-working', 'trabajador'], ['outgoing', 'sociable']], explain: 'Personalidad.' },
    { type: 'fix', q: 'Corrige: "My grandma live in Arequipa and she have green eyes."', answers: ['My grandma lives in Arequipa and she has green eyes', 'My grandma lives in Arequipa and she has green eyes.'], explain: 'lives, has.' },
    { type: 'order', words: ['short', 'She', 'gray', 'has', 'hair'], answer: 'She has short gray hair', explain: 'longitud → color.' },
    { type: 'write', q: 'Ordena mentalmente: presentación → aspecto → carácter → hábitos → cierre. Escribe ahora solo las dos primeras frases sobre una persona importante para ti.', model: "My best friend is called Lucía. She's 33 and she's a dentist. She's tall and she has long curly hair.", checklist: ['¿Usaste is called o Her/His name is?', '¿Usaste be para la altura y have para el pelo?'] }
  ],
  test: [
    { type: 'mc', q: '¿Qué tiempo verbal usas para los hábitos de la persona?', options: ['Present Simple', 'Present Continuous', 'Pasado'], answer: 0, explain: 'Hábitos → Present Simple.' },
    { type: 'mc', q: '"What is she like?" se responde con…', options: ['adjetivos de personalidad', 'su ropa de hoy', 'su dirección'], answer: 0, explain: 'like = carácter.' },
    { type: 'mc', q: '"She\'s smart" (US) significa…', options: ['Es elegante.', 'Es inteligente.', 'Es pequeña.'], answer: 1, explain: 'smart = inteligente.' },
    { type: 'mc', q: '¿Qué conector añade información?', options: ['but', 'also', 'because'], answer: 1, explain: 'also = también.' },
    { type: 'fill', q: 'She is very kind, ___ she is a little shy. (pero)', answers: ['but'], explain: 'but.' },
    { type: 'fill', q: 'Every morning she ___ (drink) coffee.', answers: ['drinks'], explain: 'drinks.' },
    { type: 'fix', q: 'Corrige: "She is long hair."', answers: ['She has long hair'], explain: 'have + hair.' },
    { type: 'fix', q: 'Corrige: "My brother is very fun, he tells jokes."', answers: ['My brother is very funny, he tells jokes', 'My brother is very funny. He tells jokes', 'My brother is very funny; he tells jokes'], explain: 'funny = que hace reír.' },
    { type: 'translate', dir: 'es-en', q: 'Mi mamá es muy trabajadora.', answers: ['My mom is very hard-working', 'My mother is very hard-working', 'My mom is very hardworking', 'My mother is very hardworking'], explain: 'hard-working.' },
    { type: 'translate', dir: 'es-en', q: 'Es un poco tímida.', answers: ["She's a little shy", 'She is a little shy', "She's a bit shy", 'She is a bit shy'], explain: 'a little shy.' },
    { type: 'write', q: 'Escribe un párrafo de 60–90 palabras sobre una persona importante para ti, con las cinco partes.', model: "My grandmother is called Rosa. She's 78 and she lives in Arequipa. She's short and she has short gray hair and beautiful green eyes. She also wears glasses. My grandma is very kind and patient, but she's also very funny! Every morning she drinks coffee and reads the newspaper. On Sundays she cooks for the whole family. I love her because she always listens to me.", checklist: ['¿Tiene las cinco partes?', '¿Todos los verbos de tercera persona llevan -s?', '¿Usaste be para adjetivos y have para pelo/ojos?', '¿Usaste al menos dos conectores (and, but, also, because)?', '¿Tiene entre 60 y 90 palabras?'] }
  ],
  summary: {
    rules: ['Presentación → aspecto → carácter → hábitos → cierre.', 'is called / Her name is…', 'Adjetivos: kind, funny, friendly, smart, shy, patient…', 'Conectores: and, but, also, because.'],
    avoid: ['Olvidar la -s de tercera persona.', '"She is long hair".', 'fun por funny.'],
    remember: 'Un modelo + tus datos = un texto A1 correcto.'
  },
  sources: [
    { name: 'Cambridge English — A2 Key: Writing (short messages and descriptions)', url: 'https://www.cambridgeenglish.org/exams-and-tests/key/' },
    { name: 'British Council LearnEnglish — Writing A1: describing people', url: 'https://learnenglish.britishcouncil.org/skills/writing/a1-writing' }
  ],
  verification: 'Tarea modelada en las tareas de escritura A1–A2 habituales. Texto modelo original. La escritura libre se autoevalúa con la lista de control: la app no puede corregirla.'
};
