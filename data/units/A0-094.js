export default {
  id: 'A0-094',
  objective: 'Mantener una primera conversación completa en inglés (saludar, presentarse, preguntar origen, trabajo y gustos, pedir que repitan y despedirse) usando turnos de pregunta y respuesta.',
  learn: ['Abrir y cerrar una conversación.', 'Devolver la pregunta: And you? / What about you?', 'Reaccionar: Really? / Cool! / Me too.', 'Pedir aclaración sin bloquearte.'],
  realLife: 'Es la conversación típica con un compañero nuevo, un turista, un profesor o alguien en un evento.',
  prereq: ['A0-093 Writing: Introduce Yourself'],
  sections: [
    { type: 'text', title: '1. El mapa de una primera conversación', html: `
<ol><li><b>Saludo:</b> Hi! / Hello! / Good morning.</li>
<li><b>Nombres:</b> I'm Jordan. — Nice to meet you. — Nice to meet you, too.</li>
<li><b>Preguntas básicas:</b> Where are you from? What do you do? Do you like…?</li>
<li><b>Devolver la pregunta:</b> And you? / What about you?</li>
<li><b>Reaccionar:</b> Really? / Cool! / Me too. / Oh, nice!</li>
<li><b>Cerrar:</b> It was nice talking to you. See you! / Bye!</li></ol>` },
    { type: 'grammar', title: '2. Respuestas cortas y "Me too / Me neither"', html: `
<table><tr><th>Dicen</th><th>Si coincides</th><th>Español</th></tr>
<tr><td>I like coffee.</td><td><b>Me too.</b></td><td>A mí también.</td></tr>
<tr><td>I don't like rain.</td><td><b>Me neither.</b></td><td>A mí tampoco.</td></tr></table>
<p>Respuestas cortas: <i>Are you a student?</i> — <b>Yes, I am.</b> / <b>No, I'm not.</b> &nbsp; <i>Do you like tea?</i> — <b>Yes, I do.</b> / <b>No, I don't.</b></p>
<p class="muted">"Me too" y "Me neither" son informales y muy comunes en conversación; en estilo más formal se usa "So do I" / "Neither do I" (lo verás más adelante).</p>` },
    { type: 'vocab', title: '3. Frases de conversación', items: [
      { en: 'What do you do?', es: '¿A qué te dedicas?', sounds: 'uat du yu DU', ipa: 'ˌwʌt də jə ˈdu', ex: 'What do you do? — I\'m a nurse.', exEs: '¿A qué te dedicas? — Soy enfermera.', notes: 'Pregunta por el trabajo, no por lo que haces ahora.' },
      { en: 'What about you?', es: '¿Y tú?', sounds: 'uat a-BÁUT yu', ipa: 'ˌwʌt əˈbaʊt ju', ex: "I'm from Lima. What about you?", exEs: 'Soy de Lima. ¿Y tú?', notes: 'También: And you?' },
      { en: 'Me too.', es: 'Yo también.', sounds: 'mi TU', ipa: 'ˌmi ˈtu', ex: 'I love pizza. — Me too!', exEs: 'Me encanta la pizza. — ¡A mí también!', notes: 'Para frases afirmativas.' },
      { en: 'Me neither.', es: 'Yo tampoco.', sounds: 'mi NÍ-der / mi NÁI-der', ipa: 'ˌmi ˈniðər', ex: "I don't like rain. — Me neither.", exEs: 'No me gusta la lluvia. — A mí tampoco.', notes: 'Para frases negativas. Existe también la pronunciación /ˈnaɪðər/.' },
      { en: 'Really?', es: '¿En serio?', sounds: 'RÍ-li', ipa: 'ˈrili', ex: "I'm from Japan. — Really? Cool!", exEs: 'Soy de Japón. — ¿En serio? ¡Genial!', notes: 'Muestra interés.' },
      { en: 'See you!', es: '¡Nos vemos!', sounds: 'SII yu', ipa: 'ˈsi ju', ex: 'Bye! See you tomorrow!', exEs: '¡Chau! ¡Nos vemos mañana!', notes: '' }
    ] },
    { type: 'dialogue', title: '4. Conversación modelo', lines: [
      { who: 'Jordan', en: "Hi! I'm Jordan.", es: '¡Hola! Soy Jordan.' },
      { who: 'Sam', en: "Hi, Jordan. I'm Sam. Nice to meet you.", es: 'Hola, Jordan. Soy Sam. Encantado.' },
      { who: 'Jordan', en: 'Nice to meet you, too. Where are you from, Sam?', es: 'Encantada también. ¿De dónde eres, Sam?' },
      { who: 'Sam', en: "I'm from Canada. What about you?", es: 'Soy de Canadá. ¿Y tú?' },
      { who: 'Jordan', en: "I'm from Peru. What do you do?", es: 'Soy de Perú. ¿A qué te dedicas?' },
      { who: 'Sam', en: "I'm a photographer. And you?", es: 'Soy fotógrafo. ¿Y tú?' },
      { who: 'Jordan', en: "I'm a student. Do you like Peruvian food?", es: 'Soy estudiante. ¿Te gusta la comida peruana?' },
      { who: 'Sam', en: 'Yes, I do! I love ceviche.', es: '¡Sí! Me encanta el ceviche.' },
      { who: 'Jordan', en: 'Me too! Sorry, I have to go. It was nice talking to you.', es: '¡Yo también! Perdón, tengo que irme. Fue un gusto hablar contigo.' },
      { who: 'Sam', en: 'You too. See you!', es: 'Igualmente. ¡Nos vemos!' }
    ] },
    { type: 'pron', title: '5. Entonación de las preguntas', html: `<p>Preguntas con <b>wh-</b> (Where, What) suelen <b>bajar</b> al final ↘. Preguntas de sí/no (Do you…? Are you…?) suelen <b>subir</b> ↗. Repite.</p>`,
      items: [{ en: 'Where are you from?', ipa: 'ˈwɛr ər jə ˈfrʌm' }, { en: 'Do you like tea?', ipa: 'də jə ˈlaɪk ˈti' }, { en: 'Nice to meet you.', ipa: 'ˈnaɪs tə ˈmit ju' }] },
    { type: 'secrets', items: [
      { t: 'La regla de devolver', d: 'Una conversación muere si solo respondes. Responde + devuelve la pregunta: "I\'m from Lima. And you?"' },
      { t: 'Si te bloqueas', d: 'Usa frases salvavidas de A0-077: Sorry? / Can you repeat that, please? / How do you say … in English?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Alguien dice "Nice to meet you." Respondes:', options: ['Nice to meet you, too.', 'Me neither.', 'Yes, I do.'], answer: 0, explain: '…too.' },
    { type: 'mc', q: '"I don\'t like cold weather." Coincides. Dices:', options: ['Me too.', 'Me neither.', 'Yes, I am.'], answer: 1, explain: 'Frase negativa → Me neither.' },
    { type: 'mc', q: '"What do you do?" pregunta por…', options: ['tu trabajo', 'lo que haces ahora mismo', 'tu nombre'], answer: 0, explain: 'Trabajo u ocupación.' },
    { type: 'fill', q: 'Are you a student? — Yes, I ___.', answers: ['am'], explain: 'Respuesta corta con am.' },
    { type: 'fill', q: 'Do you like coffee? — No, I ___.', answers: ["don't", 'do not'], explain: "No, I don't." },
    { type: 'order', words: ['about', 'What', 'you'], answer: 'What about you', explain: '¿Y tú?' },
    { type: 'speak', say: "Hi! I'm Jordan. Nice to meet you. Where are you from?", es: '¡Hola! Soy Jordan. Encantada. ¿De dónde eres?' },
    { type: 'speak', say: "I'm from Peru. What about you?", es: 'Soy de Perú. ¿Y tú?' }
  ],
  test: [
    { type: 'mc', q: '"I love music." Coincides. Dices:', options: ['Me neither.', 'Me too.', 'No, I don\'t.'], answer: 1, explain: 'Afirmativa → Me too.' },
    { type: 'mc', q: '"Do you like tea?" Respuesta corta negativa:', options: ['No, I not.', "No, I don't.", "No, I'm not."], answer: 1, explain: "No, I don't." },
    { type: 'mc', q: '"Are you from Chile?" Respuesta corta afirmativa:', options: ['Yes, I do.', 'Yes, I am.', "Yes, I'm."], answer: 1, explain: "No se contrae al final: Yes, I am." },
    { type: 'mc', q: 'Para devolver la pregunta dices:', options: ['And you?', 'See you!', 'Really?'], answer: 0, explain: 'And you? / What about you?' },
    { type: 'mc', q: 'Para cerrar la conversación:', options: ['It was nice talking to you.', 'Nice to meet you, too.', 'What do you do?'], answer: 0, explain: 'Cierre.' },
    { type: 'fill', q: 'Where are you ___? — I\'m from Peru.', answers: ['from'], explain: 'Where are you from?' },
    { type: 'fill', q: 'What do you ___? — I\'m a teacher.', answers: ['do'], explain: 'What do you do?' },
    { type: 'order', words: ['you', 'Do', 'like', 'soccer'], answer: 'Do you like soccer', explain: 'Do + you + verbo.' },
    { type: 'listen', say: 'Me neither.', options: ['Me neither.', 'Me too.', 'Nice to meet you.'], answer: 0, explain: 'Me neither.' },
    { type: 'translate', dir: 'es-en', q: '¿A qué te dedicas?', answers: ['What do you do?', 'What do you do', "What's your job?", 'What is your job?'], explain: 'What do you do?' }
  ],
  summary: { rules: ['Saluda, preséntate, pregunta y devuelve la pregunta.', 'Me too (afirmativo) / Me neither (negativo).', 'Respuestas cortas: Yes, I am / No, I don\'t.'], avoid: ['Solo responder sin preguntar.', '"Yes, I\'m." al final de una respuesta.', 'Me too después de una frase negativa.'], remember: 'Una buena conversación es un juego de ida y vuelta.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Funciones conversacionales de nivel básico coherentes con A0-021–A0-029 y A0-071–A0-077. La entonación descrita es la tendencia general, no una regla absoluta. La doble pronunciación de "neither" (/ˈniðər/ y /ˈnaɪðər/) es ampliamente reconocida en diccionarios de aprendizaje, pero no fue contrastada en esta sesión: pendiente de verificación.'
};
