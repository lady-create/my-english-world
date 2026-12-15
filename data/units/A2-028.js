export default {
  id: 'A2-028',
  objective: 'Hacer planes con amigos: proponer, aceptar, rechazar con educación, sugerir otra opción y concretar hora y lugar.',
  learn: ['Proponer: Do you want to…? / How about…? / Why don\'t we…? / Let\'s…', 'Aceptar: Sounds good! / I\'d love to.', 'Rechazar: I\'d love to, but… / I\'m afraid I can\'t.', 'Concretar: What time? / Where shall we meet?'],
  realLife: 'Organizar una salida por mensaje o en persona es una de las situaciones sociales más frecuentes.',
  prereq: ['A2-027 Future Time Expressions'],
  sections: [
    { type: 'grammar', title: '1. Proponer', html: `
<table><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>Do you want to + verbo?</td><td><b>Do you want to</b> go to the movies?</td></tr>
<tr><td>Would you like to + verbo?</td><td><b>Would you like to</b> have dinner on Friday? (más cortés)</td></tr>
<tr><td>How about / What about + -ing / sustantivo?</td><td><b>How about</b> going to the beach? / <b>What about</b> Saturday?</td></tr>
<tr><td>Why don't we + verbo?</td><td><b>Why don't we</b> try the new café?</td></tr>
<tr><td>Let's + verbo</td><td><b>Let's</b> meet at 7.</td></tr></table>
<p>Ojo: How about + <b>-ing</b> (How about <i>going</i>), no "How about go".</p>` },
    { type: 'grammar', title: '2. Aceptar, rechazar y concretar', html: `
<ul><li><b>Aceptar:</b> Sounds good! / Sure! / Great idea! / I'd love to!</li>
<li><b>Rechazar con educación:</b> I'd love to, but I'm busy. / Sorry, I can't. I'm working. / I'm afraid I can't make it.</li>
<li><b>Proponer otra opción:</b> How about Sunday instead? / Can we make it later?</li>
<li><b>Concretar:</b> What time? / Where should we meet? / See you at 7 at the entrance!</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'Sounds good!', es: '¡Me parece bien!', sounds: 'saundz GUD', ipa: 'ˌsaʊndz ˈɡʊd', ex: 'Pizza at 8? — Sounds good!', exEs: '¿Pizza a las 8? — ¡Me parece bien!', notes: 'Sin sujeto, informal.' },
      { en: "I'd love to", es: 'Me encantaría', sounds: 'aid LAV tu', ipa: 'aɪd ˈlʌv tu', ex: "I'd love to, but I can't.", exEs: 'Me encantaría, pero no puedo.', notes: '' },
      { en: "I'm afraid I can't", es: 'Me temo que no puedo', sounds: 'aim a-FRÉID ai KÆNT', ipa: 'aɪm əˈfreɪd aɪ ˈkænt', ex: "I'm afraid I can't come on Friday.", exEs: 'Me temo que no puedo ir el viernes.', notes: 'Rechazo cortés.' },
      { en: 'make it', es: 'poder ir, llegar a tiempo', sounds: 'MEIK it', ipa: 'ˈmeɪk ɪt', ex: "Sorry, I can't make it tonight.", exEs: 'Lo siento, esta noche no puedo ir.', notes: '' },
      { en: 'instead', es: 'en su lugar, mejor', sounds: 'in-STÉD', ipa: 'ɪnˈstɛd', ex: 'How about Sunday instead?', exEs: '¿Qué tal el domingo mejor?', notes: '' },
      { en: 'Let\'s', es: 'Vamos a… / Hagamos…', sounds: 'lets', ipa: 'lɛts', ex: "Let's meet at the station.", exEs: 'Quedemos en la estación.', notes: "Let's + verbo base." }
    ] },
    { type: 'secrets', items: [
      { t: 'Nunca un "no" seco', d: 'En inglés un "No, I can\'t" a secas puede sonar brusco. Añade algo amable: I\'d love to, but… / Thanks for asking! / Maybe next time?' },
      { t: 'Mensajes de texto', d: 'En chats verás abreviaturas como "sounds gd", "c u at 7" o "np" (no problem). Entiéndelas, pero escribe completo en contextos formales.' }
    ] },
    { type: 'dialogue', title: '4. Organizando una salida', lines: [
      { who: 'Mia', en: 'Do you want to go to the movies on Friday?', es: '¿Quieres ir al cine el viernes?' },
      { who: 'Jordan', en: "I'd love to, but I'm working late on Friday. How about Saturday instead?", es: 'Me encantaría, pero el viernes trabajo hasta tarde. ¿Qué tal el sábado mejor?' },
      { who: 'Mia', en: 'Sounds good! What time?', es: '¡Me parece bien! ¿A qué hora?' },
      { who: 'Jordan', en: "There's a movie at seven. Why don't we meet at six thirty at the entrance?", es: 'Hay una función a las siete. ¿Por qué no nos encontramos a las seis y media en la entrada?' },
      { who: 'Mia', en: 'Perfect. See you there!', es: 'Perfecto. ¡Nos vemos allí!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'How about ___ to the beach?', options: ['go', 'going', 'to go'], answer: 1, explain: 'How about + -ing.' },
    { type: 'mc', q: "Let's ___ at 8.", options: ['meet', 'meeting', 'to meet'], answer: 0, explain: "Let's + base." },
    { type: 'mc', q: 'Rechazo cortés:', options: ["I'd love to, but I'm busy.", "No. I don't want."], answer: 0, explain: 'Amable.' },
    { type: 'fill', q: "Why don't ___ try the new restaurant?", answers: ['we'], explain: "Why don't we…?" },
    { type: 'fill', q: 'Pizza tonight? — Sounds ___!', answers: ['good', 'great'], explain: 'Sounds good!' },
    { type: 'speak', say: "I'd love to, but I can't. How about Sunday instead?", es: 'Me encantaría, pero no puedo. ¿Qué tal el domingo mejor?' },
    { type: 'write', q: 'Escribe un chat corto (4–6 mensajes) proponiendo un plan a un amigo, que rechaza una fecha y propone otra.', model: 'A: Hi! Do you want to have lunch on Thursday? B: I\'d love to, but I have a meeting. How about Friday instead? A: Sounds good! What time? B: Let\'s meet at 1 at the café near your office. A: Perfect. See you there!', checklist: ['¿Propuesta con Do you want to / How about / Let\'s?', '¿Rechazo amable?', '¿Otra opción con instead?', '¿Hora y lugar?'] }
  ],
  test: [
    { type: 'mc', q: 'Propuesta más cortés:', options: ['Would you like to have dinner?', 'You have dinner?'], answer: 0, explain: 'Would you like to…?' },
    { type: 'mc', q: '"I can\'t make it" significa…', options: ['No puedo ir.', 'No lo puedo fabricar.'], answer: 0, explain: 'make it.' },
    { type: 'mc', q: 'What about ___?', options: ['Saturday', 'to Saturday'], answer: 0, explain: 'What about + sustantivo.' },
    { type: 'mc', q: 'Para aceptar:', options: ['Sure!', "I'm afraid I can't."], answer: 0, explain: 'Sure!' },
    { type: 'fill', q: 'How about ___ (watch) a movie?', answers: ['watching'], explain: '-ing.' },
    { type: 'fill', q: "Do you want ___ go for a walk?", answers: ['to'], explain: 'want to.' },
    { type: 'fill', q: 'How about Sunday ___? (mejor / en su lugar)', answers: ['instead'], explain: 'instead.' },
    { type: 'fix', q: 'Corrige: "Let\'s to go to the park."', answers: ["Let's go to the park"], explain: "Let's + base." },
    { type: 'order', words: ["don't", 'Why', 'meet', 'we', 'at', 'seven'], answer: "Why don't we meet at seven", explain: "Why don't we + V." },
    { type: 'translate', dir: 'es-en', q: 'Me encantaría, pero estoy ocupada.', answers: ["I'd love to, but I'm busy", 'I would love to, but I am busy', "I'd love to but I'm busy"], explain: "I'd love to, but…" }
  ],
  summary: { rules: ["Proponer: Do you want to / Would you like to / How about + -ing / Why don't we / Let's.", "Aceptar: Sounds good! / I'd love to!", "Rechazar: I'd love to, but… / I'm afraid I can't."], avoid: ['How about go…', "Let's to…"], remember: 'Rechaza siempre con amabilidad y propone otra opción.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Funciones comunicativas y estructuras de uso estándar; no se contrastaron con una fuente concreta en esta sesión. Las abreviaturas de chat son ejemplos de uso informal. IPA según la clave de Oxford.'
};
