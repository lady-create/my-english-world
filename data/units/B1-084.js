export default {
  id: 'B1-084',
  objective: 'Escribir correos formales claros (solicitar información, quejarse, pedir algo) con el saludo, la estructura, el registro y las fórmulas de cierre adecuados.',
  learn: [
    'Saludo: Dear Mr. / Ms. + apellido; si no sabes el nombre: Dear Sir or Madam (formal) o Hello / Dear Customer Service Team.',
    'Estructura: motivo del correo (I am writing to…) → detalles → lo que pides → cierre (I look forward to hearing from you).',
    'Registro formal: sin contracciones (I am, not I\'m), sin jerga, preguntas indirectas (Could you tell me…?) y verbos corteses (would like, would be grateful).',
    'Despedida: Best regards / Kind regards (lo más común) · Yours sincerely (si usaste el nombre) · Yours faithfully (británico, con Dear Sir or Madam).'
  ],
  realLife: 'Escribir a una empresa, universidad, arrendador, hotel o posible empleador; un buen correo formal da una imagen profesional y consigue respuestas más rápidas.',
  prereq: ['B1-083 Writing a Paragraph', 'B1-044 Reported Questions', 'A2-046 Would Like vs Like'],
  sections: [
    { type: 'text', title: '1. Estructura y fórmulas', html: `
<table class="t"><tr><th>Parte</th><th>Fórmulas</th></tr>
<tr><td>Asunto</td><td><i>Subject: Request for information – Spanish course</i></td></tr>
<tr><td>Saludo</td><td><i>Dear Ms. Torres, / Dear Sir or Madam, / Dear Admissions Team,</i></td></tr>
<tr><td>Motivo</td><td><i>I am writing to ask about… / to complain about… / to apply for…</i></td></tr>
<tr><td>Petición</td><td><i>Could you please send me…? / I would be grateful if you could… / I would like to know…</i></td></tr>
<tr><td>Cierre</td><td><i>Thank you for your help. / I look forward to hearing from you.</i></td></tr>
<tr><td>Despedida</td><td><i>Kind regards, / Best regards, / Yours sincerely,</i> + nombre completo</td></tr></table>` },
    { type: 'text', title: '2. Correo modelo e informal → formal', html: `
<div class="card inner"><p><b>Subject:</b> Problem with my order #4521</p>
<p>Dear Customer Service Team,</p>
<p>I am writing to complain about an order I received on 3 May. I ordered a blue jacket in size M, but I received a black one in size L.</p>
<p>I have attached a photo of the jacket and the receipt. I would be grateful if you could send me the correct item or give me a full refund.</p>
<p>Thank you for your help. I look forward to hearing from you.</p>
<p>Kind regards,<br>Laura Méndez</p></div>
<table class="t"><tr><th>Informal</th><th>Formal</th></tr>
<tr><td><i>Hi!</i></td><td><i>Dear Mr. Brown,</i></td></tr>
<tr><td><i>I want…</i></td><td><i>I would like…</i></td></tr>
<tr><td><i>Can you…?</i></td><td><i>Could you please…? / I would be grateful if you could…</i></td></tr>
<tr><td><i>Sorry for…</i></td><td><i>I apologize for…</i></td></tr>
<tr><td><i>Tell me when…</i></td><td><i>Could you let me know when…?</i></td></tr>
<tr><td><i>Bye!</i></td><td><i>Kind regards,</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'subject line', es: 'asunto', sounds: 'SÁB-yekt lain', ipa: 'ˈsʌbdʒɪkt ˌlaɪn', ex: 'Write a clear subject line.', exEs: 'Escribe un asunto claro.', notes: '' },
      { en: 'I am writing to…', es: 'Le escribo para…', sounds: 'ai am RÁI-ting tu', ipa: 'aɪ æm ˈraɪtɪŋ tu', ex: 'I am writing to ask about the course.', exEs: 'Le escribo para preguntar por el curso.', notes: '' },
      { en: 'grateful', es: 'agradecido', sounds: 'GRÉIT-ful', ipa: 'ˈgreɪtfəl', ex: 'I would be grateful if you could help me.', exEs: 'Le agradecería que me ayudara.', notes: '' },
      { en: 'attach', es: 'adjuntar', sounds: 'a-TÁCH', ipa: 'əˈtætʃ', ex: 'I have attached my CV.', exEs: 'He adjuntado mi CV.', notes: 'attachment = archivo adjunto.' },
      { en: 'enquiry / inquiry', es: 'consulta', sounds: 'in-KUÁI-ri', ipa: 'ɪnˈkwaɪri', ex: 'Thank you for your inquiry.', exEs: 'Gracias por su consulta.', notes: 'EE. UU.: inquiry.' },
      { en: 'look forward to', es: 'esperar con interés', sounds: 'luk FÓR-ward tu', ipa: 'ˌlʊk ˈfɔrwərd tu', ex: 'I look forward to hearing from you.', exEs: 'Quedo a la espera de su respuesta.', notes: 'to + -ing.' },
      { en: 'complain about', es: 'quejarse de', sounds: 'kom-PLÉIN a-báut', ipa: 'kəmˈpleɪn əˈbaʊt', ex: 'I am writing to complain about the service.', exEs: 'Le escribo para quejarme del servicio.', notes: '' },
      { en: 'apply for', es: 'solicitar, postular a', sounds: 'a-PLÁI for', ipa: 'əˈplaɪ fər', ex: 'I would like to apply for the job.', exEs: 'Quisiera postular al puesto.', notes: '' },
      { en: 'full refund', es: 'reembolso total', sounds: 'ful RÍI-fand', ipa: 'ˈfʊl ˈriˌfʌnd', ex: 'I would like a full refund.', exEs: 'Quisiera un reembolso total.', notes: '' },
      { en: 'available', es: 'disponible', sounds: 'a-VÉI-la-bel', ipa: 'əˈveɪləbəl', ex: 'I am available on Monday.', exEs: 'Estoy disponible el lunes.', notes: '' },
      { en: 'regards', es: 'saludos (despedida)', sounds: 'ri-GÁRDS', ipa: 'rɪˈgɑrdz', ex: 'Kind regards, Laura', exEs: 'Saludos cordiales, Laura', notes: '' },
      { en: 'let someone know', es: 'avisar, informar', sounds: 'let ... NÓU', ipa: 'ˈlɛt ... ˈnoʊ', ex: 'Could you let me know the price?', exEs: '¿Podría informarme del precio?', notes: '' }
    ] },
    { type: 'pron', title: '4. Palabras clave del correo', html: `<p><i>grateful</i> /ˈgreɪtfəl/ (no "gra-ti-ful"). <i>available</i> tiene 4 sílabas: a-<b>VAI</b>-la-ble. <i>inquiry</i> en EE. UU. lleva acento en la segunda: in-<b>QUI</b>-ry. <i>regards</i>: la d final se une a la s: /rɪˈgɑrdz/.</p>`,
      items: [{ en: 'grateful', ipa: 'ˈgreɪtfəl' }, { en: 'available', ipa: 'əˈveɪləbəl' }, { en: 'inquiry', ipa: 'ɪnˈkwaɪri' }, { en: 'I look forward to hearing from you.', ipa: 'aɪ ˌlʊk ˈfɔrwərd tə ˈhɪrɪŋ frəm ju' }] },
    { type: 'secrets', items: [
      { t: 'Un correo, un tema', d: 'En correos formales, trata un solo asunto y ponlo en el "Subject". Los correos cortos y claros reciben respuesta antes.' },
      { t: 'look forward to + -ing', d: 'Error clásico: "I look forward to hear from you". Lo correcto es hearing, porque to aquí es preposición.' },
      { t: 'Kind regards sirve casi siempre', d: 'Si dudas entre Yours sincerely y Yours faithfully, usa Kind regards o Best regards: son formales y válidos en casi cualquier correo.' }
    ] },
    { type: 'dialogue', title: '5. Ayudar a un amigo con un correo', lines: [
      { who: 'Friend', en: 'I need to email the university. Is "Hi! I want info about the course" OK?', es: 'Tengo que escribir a la universidad. ¿Está bien "¡Hola! Quiero info del curso"?' },
      { who: 'You', en: 'It\'s too informal. Start with "Dear Admissions Team".', es: 'Es demasiado informal. Empieza con "Dear Admissions Team".' },
      { who: 'Friend', en: 'And then?', es: '¿Y luego?' },
      { who: 'You', en: 'Write "I am writing to ask about the English course." Then ask "Could you please send me the timetable and prices?"', es: 'Escribe "I am writing to ask about the English course." Luego pregunta "Could you please send me the timetable and prices?"' },
      { who: 'Friend', en: 'And how do I finish?', es: '¿Y cómo termino?' },
      { who: 'You', en: '"I look forward to hearing from you. Kind regards," and your full name.', es: '"I look forward to hearing from you. Kind regards," y tu nombre completo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Si no sabes el nombre de la persona:', options: ['Dear Sir or Madam,', 'Hi friend,', 'Dear Mr. Unknown,'], answer: 0, explain: 'Fórmula formal.' },
    { type: 'mc', q: 'Más formal:', options: ['I would like to know the price.', 'I want to know the price.'], answer: 0, explain: 'would like.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I look forward to hearing from you.', 'I look forward to hear from you.'], answer: 0, explain: 'to + -ing.' },
    { type: 'fill', q: 'I am ___ to complain about the service. (escribiendo)', answers: ['writing'], explain: 'I am writing to…' },
    { type: 'fill', q: 'I would be ___ if you could help me. (agradecido)', answers: ['grateful'], explain: 'grateful.' },
    { type: 'fill', q: 'I have ___ a photo of the receipt. (adjuntado)', answers: ['attached'], explain: 'attached.' },
    { type: 'match', pairs: [['subject line', 'asunto'], ['inquiry', 'consulta'], ['available', 'disponible'], ['apply for', 'postular a']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Hazlo formal: "Can you tell me when the course starts?"', answers: ['Could you please tell me when the course starts?', 'Could you tell me when the course starts?', 'Could you please let me know when the course starts?', 'Could you let me know when the course starts?'], explain: 'Could you (please)…?' },
    { type: 'translate', dir: 'es-en', q: 'Quedo a la espera de su respuesta.', answers: ['I look forward to hearing from you', 'I look forward to your reply', 'I look forward to your response'], explain: 'look forward to.' },
    { type: 'speak', say: 'I am writing to ask about the English course. Could you please send me the prices?', es: 'Dicta tu correo.' },
    { type: 'write', q: 'Escribe un correo formal (80–120 palabras) a un hotel: reservaste una habitación doble, pero quieres cambiar las fechas y preguntar si el desayuno está incluido.', model: "Subject: Change of booking dates – Reservation #7731\n\nDear Sir or Madam,\n\nI am writing about my reservation for a double room from 12 to 15 August. Unfortunately, I need to change my dates. Would it be possible to stay from 19 to 22 August instead?\n\nI would also like to know if breakfast is included in the price. If it is not, could you please let me know how much it costs?\n\nThank you for your help. I look forward to hearing from you.\n\nKind regards,\nAna Quispe", checklist: ['Asunto claro', 'Saludo y despedida formales', 'Motivo con I am writing…', 'Preguntas indirectas o con could', 'Sin contracciones'] }
  ],
  test: [
    { type: 'mc', q: 'En un correo formal se evitan…', options: ['las contracciones (I\'m, can\'t)', 'los saludos'], answer: 0, explain: 'I am, cannot.' },
    { type: 'mc', q: 'Despedida formal más común hoy:', options: ['Kind regards,', 'XOXO', 'See ya,'], answer: 0, explain: 'Kind regards.' },
    { type: 'mc', q: '"Dear Ms. Torres" va con…', options: ['el apellido', 'el nombre de pila'], answer: 0, explain: 'Ms. + apellido.' },
    { type: 'mc', q: 'Formal de "Sorry for the delay":', options: ['I apologize for the delay.', 'My bad for the delay.'], answer: 0, explain: 'apologize.' },
    { type: 'listen', say: 'I would be grateful if you could send me a full refund.', options: ['I would be grateful if you could send me a full refund.', 'I would be grateful if you could send me the correct size.', 'I would be happy if you could call me.'], answer: 0, explain: 'full refund.' },
    { type: 'fill', q: 'I would like to ___ for the job. (postular)', answers: ['apply'], explain: 'apply for.' },
    { type: 'fill', q: 'Could you let me ___ the price? (informar)', answers: ['know'], explain: 'let me know.' },
    { type: 'fix', q: 'Hazlo formal: "Hi! I want a refund."', answers: ['Dear Sir or Madam, I would like a refund.', 'Dear Sir or Madam, I would like to request a refund.', 'I would like a refund.'], explain: 'would like.' },
    { type: 'translate', dir: 'es-en', q: 'Le escribo para preguntar por el curso.', answers: ['I am writing to ask about the course', "I'm writing to ask about the course", 'I am writing to inquire about the course'], explain: 'I am writing to…' },
    { type: 'order', words: ['to', 'look', 'I', 'from', 'forward', 'you', 'hearing'], answer: 'I look forward to hearing from you', explain: 'Cierre formal.' }
  ],
  summary: {
    rules: ['Asunto + Dear… + I am writing to… + petición cortés + cierre + Kind regards.', 'Sin contracciones ni jerga.', 'Could you…? / I would be grateful if…'],
    avoid: ['look forward to hear.', 'Hi! / Bye! en correos formales.', 'Varios temas en un mismo correo.'],
    remember: '"I look forward to hearing from you. Kind regards,"'
  },
  sources: [
    { name: 'Wikipedia — Valediction (closings like "Yours sincerely")', url: 'https://en.wikipedia.org/wiki/Valediction' },
    { name: 'Wikipedia — Register (sociolinguistics)', url: 'https://en.wikipedia.org/wiki/Register_(sociolinguistics)' }
  ],
  verification: 'Uso británico de Yours sincerely (con nombre) y Yours faithfully (Dear Sir/Madam) y la noción de registro revisados con los artículos citados; Kind/Best regards como cierre neutro es uso extendido en correo profesional; correos modelo escritos para la unidad con personas ficticias. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
