export default {
  id: 'A2-046',
  objective: "Diferenciar like (gustos generales) de would like (deseos y ofrecimientos corteses ahora), y usar would like + sustantivo / to + verbo, Would you like…? y I'd like…",
  learn: ['I like coffee = me gusta el café (en general).', "I'd like a coffee = quisiera un café (ahora).", "would like + to + verbo: I'd like to go.", 'Would you like…? para ofrecer o invitar.'],
  realLife: 'Pedir en un restaurante, en una tienda o al teléfono, y ofrecer algo a un invitado: "Would you like something to drink?"',
  prereq: ['A2-045 Could: Past Ability'],
  sections: [
    { type: 'grammar', title: '1. like vs would like', html: `
<table><tr><th>like</th><th>would like ('d like)</th></tr>
<tr><td>Gusto general, siempre</td><td>Deseo concreto, ahora (más cortés que want)</td></tr>
<tr><td>I <b>like</b> coffee.</td><td>I<b>'d like</b> a coffee, please.</td></tr>
<tr><td>Do you <b>like</b> dancing?</td><td><b>Would</b> you <b>like</b> to dance?</td></tr>
<tr><td>(¿Te gusta bailar?)</td><td>(¿Quieres bailar? — invitación)</td></tr></table>` },
    { type: 'grammar', title: '2. Las estructuras', html: `
<ul><li><b>would like + sustantivo</b>: I'd like a table for two.</li>
<li><b>would like + to + verbo</b>: I'd like <b>to</b> book a room. (✗ I'd like book)</li>
<li><b>Would you like…?</b> Respuestas: Yes, please. / No, thank you. / I'd love to!</li></ul>
<p><b>want</b> es correcto, pero <b>I'd like</b> suena más cortés al pedir algo a un desconocido.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: "I'd like…", es: 'Quisiera… / Me gustaría…', sounds: 'aid LAIK', ipa: 'aɪd ˈlaɪk', ex: "I'd like the soup, please.", exEs: 'Quisiera la sopa, por favor.', notes: "I'd = I would." },
      { en: 'Would you like…?', es: '¿Quieres…? / ¿Te gustaría…?', sounds: 'UD-yu laik', ipa: 'ˈwʊd jə ˌlaɪk', ex: 'Would you like some water?', exEs: '¿Quieres agua?', notes: 'would you suena /wʊdʒə/ en habla rápida.' },
      { en: 'book (a table / a room)', es: 'reservar', sounds: 'buk', ipa: 'bʊk', ex: "I'd like to book a table for two.", exEs: 'Quisiera reservar una mesa para dos.', notes: '' },
      { en: 'something to drink', es: 'algo de beber', sounds: 'SAM-zing tu DRINK', ipa: 'ˈsʌmθɪŋ tə ˈdrɪŋk', ex: 'Would you like something to drink?', exEs: '¿Quieres algo de beber?', notes: '' },
      { en: 'Yes, please. / No, thank you.', es: 'Sí, por favor. / No, gracias.', sounds: 'yes PLIIZ / nou ZÆNK yu', ipa: 'ˈjɛs ˈpliz / ˈnoʊ ˈθæŋk ju', ex: 'Would you like tea? — Yes, please.', exEs: '¿Quieres té? — Sí, por favor.', notes: 'Respuestas a Would you like…?' }
    ] },
    { type: 'secrets', items: [
      { t: '"Do you like…?" no es una invitación', d: 'Si alguien pregunta "Do you like coffee?" quiere saber tu gusto, no te está ofreciendo café. Para ofrecer: "Would you like a coffee?"' },
      { t: 'No respondas "Yes, I would like"', d: 'A "Would you like some tea?" responde "Yes, please" o "Yes, I would" (más formal); "Yes, I would like" queda incompleto.' }
    ] },
    { type: 'dialogue', title: '4. En el restaurante', lines: [
      { who: 'Waiter', en: 'Good evening. Would you like something to drink?', es: 'Buenas noches. ¿Desean algo de beber?' },
      { who: 'Jordan', en: "Yes, please. I'd like a lemonade.", es: 'Sí, por favor. Quisiera una limonada.' },
      { who: 'Waiter', en: 'And would you like to order now?', es: '¿Y desean pedir ya?' },
      { who: 'Jordan', en: "Not yet, thank you. I'd like to see the menu first.", es: 'Todavía no, gracias. Quisiera ver la carta primero.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'En una cafetería: "I ___ a cappuccino, please."', options: ["'d like", 'like'], answer: 0, explain: 'Deseo ahora.' },
    { type: 'mc', q: 'Gusto general: "I ___ jazz music."', options: ['like', "'d like"], answer: 0, explain: 'like.' },
    { type: 'fill', q: "I'd like ___ book a room for two nights.", answers: ['to'], explain: 'would like to + V.' },
    { type: 'mc', q: '"Would you like some cake?" — Sí:', options: ['Yes, please.', 'Yes, I like.'], answer: 0, explain: 'Yes, please.' },
    { type: 'mc', q: 'Invitación a bailar:', options: ['Would you like to dance?', 'Do you like to dance?'], answer: 0, explain: 'Would you like…?' },
    { type: 'translate', dir: 'es-en', q: 'Quisiera reservar una mesa para dos.', answers: ["I'd like to book a table for two", 'I would like to book a table for two', "I'd like to reserve a table for two", 'I would like to reserve a table for two'], explain: "I'd like to…" }
  ],
  test: [
    { type: 'mc', q: '"Do you like tea?" pregunta…', options: ['tu gusto', 'si quieres té ahora'], answer: 0, explain: 'Gusto.' },
    { type: 'mc', q: '"Would you like tea?" pregunta…', options: ['tu gusto', 'si quieres té ahora'], answer: 1, explain: 'Ofrecimiento.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'd like go home.", "I'd like to go home."], answer: 1, explain: 'to + V.' },
    { type: 'mc', q: 'Más cortés con un desconocido:', options: ['I want the bill.', "I'd like the bill, please."], answer: 1, explain: "I'd like." },
    { type: 'fill', q: '___ you like something to eat?', answers: ['Would'], explain: 'Would you like…?' },
    { type: 'fill', q: "I ___ like a glass of water, please. (quisiera)", answers: ['would'], explain: 'I would like.' },
    { type: 'fill', q: 'Would you like to come? — I\'d ___ to! (me encantaría)', answers: ['love'], explain: "I'd love to." },
    { type: 'fix', q: 'Corrige: "I would like a information."', answers: ['I would like some information', "I'd like some information"], explain: 'information es incontable.' },
    { type: 'listen', say: 'Would you like something to drink?', options: ['Would you like something to drink?', 'Do you like something to drink?'], answer: 0, explain: 'Would you like.' },
    { type: 'translate', dir: 'es-en', q: '¿Quieres algo de beber?', answers: ['Would you like something to drink?', 'Do you want something to drink?', 'Would you like anything to drink?'], explain: 'Would you like…?' }
  ],
  summary: { rules: ['like = gusto general.', "would like = deseo ahora, cortés.", 'would like + sustantivo / to + verbo.'], avoid: ["I'd like + verbo sin to.", 'Responder "Yes, I like" a un ofrecimiento.'], remember: 'Ofrece con Would you like…?' },
  sources: [
    { name: 'British Council LearnEnglish — Modal verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/modal-verbs' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Contraste "I like coffee" / "I would like a coffee" y "Would you like some help?" contrastados con British Council. Las demás estructuras y respuestas son usos estándar no contrastados con una fuente concreta en esta sesión.'
};
