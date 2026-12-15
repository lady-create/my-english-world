export default {
  id: 'A1-099',
  objective: 'Hacer un simulacro completo del nivel A1 (gramática, vocabulario, lectura, comprensión auditiva y escritura), conocer tu puntaje y saber qué repasar antes del examen final A1-100.',
  learn: [
    'Formato del simulacro: 30 preguntas calificadas + 1 tarea de escritura y 1 de expresión oral autoevaluadas.',
    'Gestión del tiempo: unos 40 minutos en total.',
    'Cómo usar los resultados: cada pregunta indica la unidad que debes repasar.',
    'Estrategias de examen: leer todo, descartar opciones, revisar al final.'
  ],
  realLife: 'Simular un examen reduce los nervios y te muestra exactamente qué dominas y qué no. Es el último paso antes del examen integral A1-100.',
  prereq: ['A1-091 Reading A1', 'A1-092 Listening A1', 'A1-093 Writing A1', 'A1-094 Speaking A1'],
  sections: [
    { type: 'text', title: '1. Cómo funciona el simulacro', html: `
<table class="t"><tr><th>Parte</th><th>Qué evalúa</th><th>Preguntas</th></tr>
<tr><td>Gramática</td><td>presente simple y continuo, have, there is, can, comparativos, preguntas</td><td>12</td></tr>
<tr><td>Vocabulario</td><td>temas A1 y colocaciones</td><td>6</td></tr>
<tr><td>Lectura</td><td>un texto corto (abajo)</td><td>5</td></tr>
<tr><td>Escucha</td><td>frases y datos</td><td>5</td></tr>
<tr><td>Traducción / corrección</td><td>calcos y errores frecuentes</td><td>2</td></tr>
<tr><td>Escritura y oral</td><td>autoevaluadas con lista de control</td><td>en la práctica</td></tr></table>
<p><b>Para aprobar:</b> 80 % de las preguntas calificadas. Cada explicación te dice qué unidad repasar si fallas.</p>
<p><b>Antes de empezar:</b> lee el texto de la sección 2; las preguntas de lectura se refieren a él.</p>` },
    { type: 'text', title: '2. Texto para la lectura', html: `
<div class="card inner"><p><b>A new life in Toronto</b></p>
<p>Hi everyone! My name is Andrea and I'm from Bogotá. I'm living in Toronto at the moment because I'm studying hotel management. Classes are from Monday to Thursday, so I work at a café on Fridays and Saturdays.</p>
<p>Toronto is much bigger than my hometown, and it's colder too! In winter it's sometimes minus twenty degrees. But the city is very safe and the public transportation is excellent. My favorite place is the Kensington Market area because it's the most colorful neighborhood in the city.</p>
<p>I share an apartment with two girls. Mei is from China and she can cook amazing dumplings. Sarah is Canadian and she's teaching me to ice-skate. I'm not very good at it yet!</p>
<p>I miss my family, but we have video calls every Sunday. Would you like to visit me? There's a sofa bed in the living room!</p></div>` },
    { type: 'vocab', title: '3. Vocabulario del texto', items: [
      { en: 'hotel management', es: 'administración hotelera', sounds: 'jou-TÉL MÆ-nich-ment', ipa: 'hoʊˈtɛl ˈmænɪdʒmənt', ex: "I'm studying hotel management.", exEs: 'Estudio administración hotelera.', notes: '' },
      { en: 'hometown', es: 'ciudad natal', sounds: 'JÓUM-taun', ipa: 'ˈhoʊmˌtaʊn', ex: 'My hometown is small.', exEs: 'Mi ciudad natal es pequeña.', notes: '' },
      { en: 'minus', es: 'menos (temperaturas)', sounds: 'MÁI-nus', ipa: 'ˈmaɪnəs', ex: "It's minus five today.", exEs: 'Hoy estamos a cinco bajo cero.', notes: '' },
      { en: 'colorful', es: 'colorido', sounds: 'KÓ-ler-ful', ipa: 'ˈkʌlərfəl', ex: 'A colorful market.', exEs: 'Un mercado colorido.', notes: '' },
      { en: 'share', es: 'compartir', sounds: 'SHÉR', ipa: 'ʃɛr', ex: 'I share an apartment.', exEs: 'Comparto departamento.', notes: '' },
      { en: 'dumplings', es: 'empanadillas al vapor', sounds: 'DÓM-plingz', ipa: 'ˈdʌmplɪŋz', ex: 'She cooks dumplings.', exEs: 'Cocina empanadillas.', notes: '' },
      { en: 'ice-skate', es: 'patinar sobre hielo', sounds: 'ÁIS-skeit', ipa: 'ˈaɪs ˌskeɪt', ex: "She's teaching me to ice-skate.", exEs: 'Me está enseñando a patinar sobre hielo.', notes: '' },
      { en: 'yet', es: 'todavía (en negativas)', sounds: 'YÉT', ipa: 'jɛt', ex: "I'm not very good at it yet.", exEs: 'Todavía no soy muy buena.', notes: 'Al final de la frase.' },
      { en: 'miss', es: 'extrañar', sounds: 'MÍS', ipa: 'mɪs', ex: 'I miss my family.', exEs: 'Extraño a mi familia.', notes: 'miss también = perder (un bus).' },
      { en: 'video call', es: 'videollamada', sounds: 'VÍ-di-ou KÓL', ipa: 'ˈvɪdioʊ ˌkɔl', ex: 'We have video calls on Sundays.', exEs: 'Hacemos videollamadas los domingos.', notes: '' },
      { en: 'sofa bed', es: 'sofá cama', sounds: 'SÓU-fa BÉD', ipa: 'ˈsoʊfə ˌbɛd', ex: "There's a sofa bed in the living room.", exEs: 'Hay un sofá cama en la sala.', notes: '' },
      { en: 'safe', es: 'seguro', sounds: 'SÉIF', ipa: 'seɪf', ex: 'The city is very safe.', exEs: 'La ciudad es muy segura.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Lee todas las opciones', d: 'Aunque la primera parezca correcta, lee todas. A veces hay una mejor.' },
      { t: 'Descarta', d: 'Si dudas, elimina las opciones claramente incorrectas. Entre dos, elige la que respeta la regla que conoces.' },
      { t: 'No te quedes atascado', d: 'Si una pregunta te cuesta, respóndela lo mejor posible y sigue. Puedes repetir el simulacro las veces que quieras.' },
      { t: 'Después del simulacro', d: 'Anota las unidades de tus errores y repásalas antes del examen A1-100. Ahí está tu mejor inversión de tiempo.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: antes del examen', lines: [
      { who: 'Friend', en: 'Are you nervous about the exam?', es: '¿Estás nerviosa por el examen?' },
      { who: 'You', en: "A little. But I'm doing a mock exam first.", es: 'Un poco. Pero primero estoy haciendo un simulacro.' },
      { who: 'Friend', en: "Good idea! What's difficult for you?", es: '¡Buena idea! ¿Qué te parece difícil?' },
      { who: 'You', en: "Listening, I think. The numbers are faster than in my book.", es: 'La comprensión auditiva, creo. Los números son más rápidos que en mi libro.' },
      { who: 'Friend', en: "You can do it! Good luck!", es: '¡Tú puedes! ¡Buena suerte!' }
    ] }
  ],
  practice: [
    { type: 'write', q: 'Escritura (10 min): escribe un correo de 60–80 palabras a un amigo contando cómo es tu vida ahora (dónde vives, qué haces, qué te gusta) y haz una invitación.', model: "Hi Luis,\nHow are you? I'm living in Arequipa now. I work at a travel agency from Monday to Friday. The city is smaller than Lima, but it's sunnier and quieter. On weekends I usually go hiking with my colleagues. I'm learning English, and these days I'm studying every evening. Would you like to visit me in July? Let me know!\nTake care,\nAna", checklist: ['Saludo y despedida informales', 'Presente simple y presente continuo', 'Un comparativo', 'Una invitación (Would you like to…?)', '60–80 palabras', 'Mayúsculas, -s y orden revisados'] },
    { type: 'speak', say: "Can you tell me about yourself? — Sure! My name is… I'm from… I usually… I'm learning English because…", es: 'Oral (1 minuto): preséntate con la fórmula 1 + 2 + 1. Grábate y escúchate.' },
    { type: 'speak', say: "What's your city like? — It's… It's bigger than… The best place is…", es: 'Oral (1 minuto): describe tu ciudad con un comparativo y un superlativo.' },
    { type: 'mc', q: 'Calentamiento: She ___ to work by bus every day.', options: ['go', 'goes', 'is go'], answer: 1, explain: 'Presente simple 3.ª persona (A1-001).' },
    { type: 'mc', q: 'Calentamiento: Look! It ___.', options: ['rains', 'is raining', 'rain'], answer: 1, explain: 'Presente continuo (A1-024).' },
    { type: 'mc', q: 'Calentamiento: There ___ two banks on my street.', options: ['is', 'are', 'have'], answer: 1, explain: 'There are (A1-041).' },
    { type: 'mc', q: 'Calentamiento: Can you ___ the guitar?', options: ['play', 'to play', 'playing'], answer: 0, explain: 'can + base (A1-061).' },
    { type: 'mc', q: 'Calentamiento: This hotel is ___ than that one.', options: ['more cheap', 'cheaper', 'cheapest'], answer: 1, explain: 'Comparativo (A1-071).' },
    { type: 'mc', q: 'Calentamiento: How ___ water do you drink?', options: ['many', 'much'], answer: 1, explain: 'much + incontable (A1-052).' },
    { type: 'mc', q: 'Calentamiento: ___ do you live? — In Lima.', options: ['What', 'Where', 'Who'], answer: 1, explain: 'Where (A1-081).' }
  ],
  test: [
    { type: 'mc', q: 'My brother ___ in a hospital.', options: ['work', 'works', 'is work'], answer: 1, explain: 'Tercera persona -s. Repasa A1-001.' },
    { type: 'mc', q: "___ your sister like coffee?", options: ['Do', 'Does', 'Is'], answer: 1, explain: 'Does + he/she. Repasa A1-005.' },
    { type: 'mc', q: 'I ___ go to the gym on Sundays. (nunca)', options: ['never', 'am never', 'don\'t never'], answer: 0, explain: 'Adverbio antes del verbo. Repasa A1-012.' },
    { type: 'mc', q: "Shh! The baby ___.", options: ['sleeps', 'is sleeping', 'sleep'], answer: 1, explain: 'Acción en este momento. Repasa A1-024.' },
    { type: 'mc', q: 'I ___ this song. It\'s great!', options: ['love', 'am loving', 'loving'], answer: 0, explain: 'Verbo de estado. Repasa A1-025.' },
    { type: 'mc', q: '___ is this bag? — It\'s Maria\'s.', options: ['Who', 'Whose', "Who's"], answer: 1, explain: 'Whose = de quién. Repasa A1-035.' },
    { type: 'mc', q: 'Is there ___ milk in the fridge?', options: ['some', 'any', 'a'], answer: 1, explain: 'any en preguntas. Repasa A1-043.' },
    { type: 'mc', q: 'The pharmacy is ___ the bank and the café.', options: ['between', 'next', 'opposite of'], answer: 0, explain: 'between … and. Repasa A1-045.' },
    { type: 'mc', q: "I'd like ___ a table for two.", options: ['book', 'to book', 'booking'], answer: 1, explain: "I'd like to + verbo. Repasa A1-058." },
    { type: 'mc', q: 'My phone is ___ than yours.', options: ['more old', 'older', 'oldest'], answer: 1, explain: 'Comparativo corto. Repasa A1-071.' },
    { type: 'mc', q: 'It\'s the ___ restaurant in town.', options: ['better', 'best', 'goodest'], answer: 1, explain: 'Superlativo irregular. Repasa A1-075.' },
    { type: 'mc', q: 'Who ___ the answer?', options: ['does know', 'knows', 'know'], answer: 1, explain: 'Pregunta de sujeto. Repasa A1-082.' },
    { type: 'mc', q: '___ a photo', options: ['make', 'take', 'do'], answer: 1, explain: 'Colocación. Repasa A1-098.' },
    { type: 'mc', q: 'La sección de frutas y verduras del súper:', options: ['dairy', 'produce', 'bakery'], answer: 1, explain: 'produce. Repasa A1-056.' },
    { type: 'mc', q: '"Can I have the check, please?" lo dices en…', options: ['un restaurante', 'un banco', 'un hospital'], answer: 0, explain: 'la cuenta. Repasa A1-057.' },
    { type: 'mc', q: '"These jeans don\'t ___ me." (talla)', options: ['suit', 'fit', 'match'], answer: 1, explain: 'fit = talla. Repasa A1-078.' },
    { type: 'mc', q: 'Contestas el teléfono y preguntan por ti:', options: ['Speaking.', "I'm me.", 'Here I am Ana.'], answer: 0, explain: 'Speaking. Repasa A1-087.' },
    { type: 'mc', q: '"Would you like to come?" — Aceptas:', options: ["I'd love to!", 'Yes, I like.', 'Yes, I would like.'], answer: 0, explain: "I'd love to. Repasa A1-086." },
    { type: 'mc', local: true, q: 'Lectura (Andrea): ¿Por qué vive Andrea en Toronto?', options: ['Por trabajo', 'Porque estudia administración hotelera', 'Porque su familia vive allí'], answer: 1, explain: '"because I\'m studying hotel management". Repasa A1-091.' },
    { type: 'mc', local: true, q: 'Lectura (Andrea): ¿Qué días trabaja Andrea?', options: ['De lunes a jueves', 'Viernes y sábados', 'Solo los domingos'], answer: 1, explain: '"on Fridays and Saturdays".' },
    { type: 'mc', local: true, q: 'Lectura (Andrea): Comparada con su ciudad natal, Toronto es…', options: ['más pequeña y cálida', 'más grande y más fría', 'igual'], answer: 1, explain: '"much bigger… colder too".' },
    { type: 'mc', local: true, q: 'Lectura (Andrea): ¿Qué sabe hacer Mei?', options: ['patinar sobre hielo', 'cocinar dumplings', 'manejar'], answer: 1, explain: '"she can cook amazing dumplings".' },
    { type: 'mc', local: true, q: 'Lectura (Andrea): ¿Cuándo habla Andrea con su familia?', options: ['Todos los domingos', 'Todos los días', 'Nunca'], answer: 0, explain: '"video calls every Sunday".' },
    { type: 'listen', say: 'fifteen', options: ['fifteen', 'fifty'], answer: 0, explain: 'fifTEEN. Repasa A1-092.' },
    { type: 'listen', say: "I can't come on Friday.", options: ['I can come on Friday.', "I can't come on Friday."], answer: 1, explain: "can't fuerte. Repasa A1-062." },
    { type: 'listen', loose: true, q: 'Escucha: ¿a qué hora sale el tren?', say: 'The train leaves at a quarter past nine.', options: ['9:15', '9:45', '8:45'], answer: 0, explain: 'a quarter past nine = 9:15. Repasa A1-092.' },
    { type: 'listen-type', say: 'Where are you from?', answers: ['Where are you from'], explain: 'Repasa A1-081.' },
    { type: 'listen-type', say: "I'd like a cup of coffee, please.", answers: ["I'd like a cup of coffee, please", "I'd like a cup of coffee please", 'I would like a cup of coffee please', 'I would like a cup of coffee, please'], explain: 'Formas débiles. Repasa A1-059.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo 30 años y tengo hambre.', answers: ["I'm 30 years old and I'm hungry", "I'm 30 and I'm hungry", 'I am 30 years old and I am hungry', 'I am 30 and I am hungry', "I'm thirty and I'm hungry", "I'm thirty years old and I'm hungry"], explain: 'be + edad / hungry. Repasa A1-095.' },
    { type: 'fix', q: 'Corrige: "Where you work?"', answers: ['Where do you work?', 'Where do you work'], explain: 'Falta do. Repasa A1-081.' }
  ],
  summary: {
    rules: ['80 % para aprobar el simulacro.', 'Cada explicación indica la unidad a repasar.', 'Escritura y oral: autoevaluación con la lista de control.', 'Repite el simulacro tras repasar.'],
    avoid: ['Hacer el examen final sin revisar tus errores.', 'Quedarte atascado en una pregunta.', 'Saltarte la escritura y el oral.'],
    remember: 'El simulacro no te juzga: te muestra el camino.'
  },
  sources: [
    { name: 'Consejo de Europa — Marco Común Europeo de Referencia (nivel A1)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' },
    { name: 'Cambridge English — A2 Key (formato orientativo de examen)', url: 'https://www.cambridgeenglish.org/exams-and-tests/key/' }
  ],
  verification: 'Simulacro original basado en los contenidos de las unidades A1-001 a A1-098 y en los descriptores A1 del MCER. No es un examen oficial ni otorga certificación.'
};
