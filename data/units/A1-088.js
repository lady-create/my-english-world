export default {
  id: 'A1-088',
  objective: 'Leer y escribir correos y mensajes informales cortos (a amigos, familia o compañeros): saludo, cuerpo, cierre, abreviaturas comunes y tono adecuado.',
  learn: [
    'Estructura de un correo informal: saludo (Hi / Hey), apertura, mensaje, cierre (See you soon / Love / Cheers).',
    'Frases de apertura: Thanks for your message / How are you? / Hope you\'re well.',
    'Abreviaturas de chat: u, thx, btw, lol, asap, brb, ttyl… y cuándo NO usarlas.',
    'Diferencias con un correo formal (Dear… / Best regards).'
  ],
  realLife: 'Para escribir a amigos extranjeros, grupos de estudio, compañeros de trabajo y familia; y para entender los mensajes rápidos que recibes.',
  prereq: ['A1-086 Invitations', 'A1-079 Writing: Compare Two Things'],
  sections: [
    { type: 'text', title: '1. Partes de un correo informal', html: `
<table class="t"><tr><th>Parte</th><th>Ejemplos</th></tr>
<tr><td><b>Saludo</b></td><td>Hi Tom, / Hey Sara! / Hello everyone,</td></tr>
<tr><td><b>Apertura</b></td><td>How are you? · Thanks for your email. · Hope you're well. · Great to hear from you!</td></tr>
<tr><td><b>Mensaje</b></td><td>I'm writing to tell you… · Guess what? (¿adivina qué?) · Just a quick message to… · By the way… (por cierto)</td></tr>
<tr><td><b>Cierre</b></td><td>Write back soon! · Let me know. (avísame) · See you soon! · Talk soon!</td></tr>
<tr><td><b>Despedida</b></td><td>Love, (familia, amigos cercanos) · Best, · Cheers, (UK) · Take care, + tu nombre</td></tr></table>
<p>En inglés la coma del saludo es normal: <i>Hi Tom,</i>. El cuerpo empieza en una línea nueva con mayúscula.</p>` },
    { type: 'text', title: '2. Informal vs. formal', html: `
<table class="t"><tr><th>Informal</th><th>Formal</th></tr>
<tr><td>Hi Ana,</td><td>Dear Ms. López,</td></tr>
<tr><td>Thanks for your message!</td><td>Thank you for your email.</td></tr>
<tr><td>Can you send me the photos?</td><td>Could you please send me the documents?</td></tr>
<tr><td>Talk soon! / Love,</td><td>Best regards, / Kind regards,</td></tr>
<tr><td>contracciones (I'm, can't), signos !</td><td>menos contracciones, sin abreviaturas</td></tr></table>` },
    { type: 'text', title: '3. Abreviaturas de chat', html: `
<table class="t"><tr><th>Abrev.</th><th>Significa</th><th>Español</th></tr>
<tr><td>u / r / ur</td><td>you / are / your</td><td>tú / eres / tu</td></tr>
<tr><td>thx / ty</td><td>thanks / thank you</td><td>gracias</td></tr>
<tr><td>pls / plz</td><td>please</td><td>por favor</td></tr>
<tr><td>btw</td><td>by the way</td><td>por cierto</td></tr>
<tr><td>lol</td><td>laughing out loud</td><td>jaja</td></tr>
<tr><td>brb</td><td>be right back</td><td>ya vuelvo</td></tr>
<tr><td>ttyl</td><td>talk to you later</td><td>hablamos luego</td></tr>
<tr><td>idk</td><td>I don't know</td><td>no sé</td></tr>
<tr><td>omg</td><td>oh my god</td><td>¡Dios mío!</td></tr>
<tr><td>asap</td><td>as soon as possible</td><td>lo antes posible</td></tr></table>
<p>Úsalas <b>solo en chats con amigos</b>. Nunca en correos de trabajo, a profesores o en exámenes.</p>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'Hope you\'re well.', es: 'Espero que estés bien.', sounds: 'JÓUP yur WÉL', ipa: 'ˈhoʊp jʊr ˈwɛl', ex: "Hi Sam, hope you're well!", exEs: 'Hola Sam, ¡espero que estés bien!', notes: 'Apertura típica.' },
      { en: 'Thanks for your message.', es: 'Gracias por tu mensaje.', sounds: 'ZÉNKS for yur MÉ-sich', ipa: 'ˈθæŋks fər jər ˈmɛsɪdʒ', ex: 'Thanks for your message! I loved the photos.', exEs: '¡Gracias por tu mensaje! Me encantaron las fotos.', notes: '' },
      { en: 'Great to hear from you!', es: '¡Qué bueno saber de ti!', sounds: 'gréit tu JÍR from yu', ipa: 'ˈɡreɪt tə ˈhɪr frəm ju', ex: 'Hi Mia! Great to hear from you!', exEs: '¡Hola Mia! ¡Qué bueno saber de ti!', notes: 'hear from = tener noticias de.' },
      { en: 'Guess what?', es: '¿Adivina qué?', sounds: 'GUÉS uát', ipa: 'ˈɡɛs ˈwʌt', ex: "Guess what? I have a new job!", exEs: '¿Adivina qué? ¡Tengo un trabajo nuevo!', notes: 'Para dar una noticia.' },
      { en: 'by the way', es: 'por cierto', sounds: 'bai de UÉI', ipa: 'baɪ ðə ˈweɪ', ex: 'By the way, are you free on Sunday?', exEs: 'Por cierto, ¿estás libre el domingo?', notes: 'Chat: btw.' },
      { en: 'Let me know.', es: 'Avísame.', sounds: 'let mi NÓU', ipa: 'ˈlɛt mi ˈnoʊ', ex: 'Let me know if you can come.', exEs: 'Avísame si puedes venir.', notes: 'Muy frecuente.' },
      { en: 'Write back soon!', es: '¡Escríbeme pronto!', sounds: 'ráit BÆK SÚN', ipa: 'ˈraɪt ˈbæk ˈsun', ex: 'Write back soon! Love, Ana', exEs: '¡Escríbeme pronto! Besos, Ana', notes: '' },
      { en: 'Take care,', es: 'Cuídate,', sounds: 'teik KÉR', ipa: 'ˈteɪk ˈkɛr', ex: 'Take care, Luis', exEs: 'Cuídate, Luis', notes: 'Despedida cálida.' },
      { en: 'Love,', es: 'Besos, / Con cariño,', sounds: 'LÓV', ipa: 'lʌv', ex: 'Love, Mom', exEs: 'Besos, mamá', notes: 'Familia y amigos cercanos.' },
      { en: 'Cheers,', es: 'Saludos, (UK informal)', sounds: 'CHÍRZ', ipa: 'tʃɪrz', ex: 'Cheers, Tom', exEs: 'Saludos, Tom', notes: 'También = ¡salud! / gracias.' },
      { en: 'attach', es: 'adjuntar', sounds: 'a-TÆCH', ipa: 'əˈtætʃ', ex: "I'm attaching some photos.", exEs: 'Te adjunto unas fotos.', notes: 'attachment = archivo adjunto.' },
      { en: 'Best regards,', es: 'Saludos cordiales, (formal)', sounds: 'BÉST ri-GÁRDZ', ipa: 'ˈbɛst rɪˈɡɑrdz', ex: 'Best regards, Ana Ruiz', exEs: 'Saludos cordiales, Ana Ruiz', notes: 'Correos formales.' }
    ] },
    { type: 'text', title: '5. Correo modelo', html: `
<p><b>Subject:</b> Hi from Lima!</p>
<p>Hi Emma,</p>
<p>Thanks for your message! It was great to hear from you. How are you and your family?</p>
<p>Guess what? I'm taking English classes online, and I love them! My teacher is very kind and the lessons are fun. I study every evening after work.</p>
<p>By the way, are you free next month? I'm planning a trip to Cusco. Would you like to come with me? It's the most beautiful city in Peru!</p>
<p>Let me know. Write back soon!</p>
<p>Love,<br>Lucía</p>` },
    { type: 'secrets', items: [
      { t: 'El asunto (subject)', d: 'Escribe siempre un asunto corto y claro: "Photos from Saturday", "Quick question", "Party on Friday!". Un correo sin asunto parece spam.' },
      { t: 'Signos de exclamación', d: 'En correos informales, uno o dos ! dan calidez ("Thanks so much!"). En correos formales, casi ninguno.' },
      { t: 'lol ≠ lots of love', d: 'Hoy lol significa "jaja". Hay padres que lo usaban como "lots of love" (mucho amor) — ¡con resultados graciosos!' },
      { t: 'Emojis', d: 'En chats entre amigos son normales. En correos de trabajo, evítalos al principio hasta ver cómo escriben los demás.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: chat entre amigas', lines: [
      { who: 'Mia', en: 'hey!! r u free tonight?', es: '¡hola! ¿estás libre esta noche?' },
      { who: 'You', en: 'idk, I have class until 8. y?', es: 'no sé, tengo clase hasta las 8. ¿por qué?' },
      { who: 'Mia', en: 'movie at 9? 🎬 btw Sara is coming too', es: '¿peli a las 9? por cierto, Sara también viene' },
      { who: 'You', en: 'sounds great! brb, my teacher is calling me', es: '¡suena genial! ya vuelvo, me llama mi profe' },
      { who: 'Mia', en: 'lol ok ttyl', es: 'jaja ok hablamos luego' },
      { who: 'You', en: 'ok! see u at 9. thx!', es: '¡ok! nos vemos a las 9. ¡gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Saludo correcto para un amigo:', options: ['Dear Sir,', 'Hi Tom,', 'To whom it may concern,'], answer: 1, explain: 'Informal: Hi + nombre.' },
    { type: 'mc', q: 'Despedida para tu mamá:', options: ['Best regards,', 'Love,', 'Yours faithfully,'], answer: 1, explain: 'Love, = con cariño.' },
    { type: 'mc', q: '"btw" significa…', options: ['between', 'by the way', 'be there with'], answer: 1, explain: 'por cierto.' },
    { type: 'fill', q: 'Great to ___ from you! (saber de)', answers: ['hear'], explain: 'hear from.' },
    { type: 'fill', q: 'Let me ___ if you can come. (saber → avísame)', answers: ['know'], explain: 'Let me know.' },
    { type: 'fill', q: "I'm ___ some photos. (adjuntando)", answers: ['attaching'], explain: 'attach.' },
    { type: 'match', pairs: [['thx', 'thanks'], ['idk', "I don't know"], ['brb', 'be right back'], ['ttyl', 'talk to you later']], explain: 'Abreviaturas.' },
    { type: 'order', words: ["you're", 'Hope', 'well'], answer: "Hope you're well", explain: "Hope you're well." },
    { type: 'translate', dir: 'es-en', q: '¿Adivina qué? ¡Tengo un trabajo nuevo!', answers: ['Guess what? I have a new job!', "Guess what? I've got a new job!", 'Guess what? I have a new job'], explain: 'Guess what?' },
    { type: 'write', q: 'Escribe un correo informal de 50–70 palabras a un amigo: cuéntale una novedad y hazle una invitación.', model: "Hi Sam,\nThanks for your message! Hope you're well. Guess what? I have a new apartment! It's small but very comfortable, and it's near the beach. By the way, I'm having a party on Saturday. Would you like to come? Let me know!\nTake care,\nAna", checklist: ['Saludo informal (Hi / Hey + nombre)', 'Frase de apertura (Thanks for… / Hope you\'re well)', 'Una noticia (Guess what?…)', 'Una invitación o pregunta', 'Cierre y despedida (Let me know / Love / Take care)'] }
  ],
  test: [
    { type: 'mc', q: '¿Dónde NO usarías "u" y "thx"?', options: ['Chat con tu prima', 'Correo a tu jefe', 'Mensaje a tu mejor amigo'], answer: 1, explain: 'Nada de abreviaturas en lo formal.' },
    { type: 'mc', q: 'Despedida formal:', options: ['Cheers,', 'Love,', 'Best regards,'], answer: 2, explain: 'Best regards.' },
    { type: 'mc', q: '"lol" hoy significa…', options: ['lots of love', 'jaja', 'lo siento'], answer: 1, explain: 'laughing out loud.' },
    { type: 'mc', q: 'Un buen asunto (subject) para un correo:', options: ['(vacío)', 'Photos from Saturday', 'hello hello hello'], answer: 1, explain: 'Corto y claro.' },
    { type: 'fill', q: 'Write ___ soon! (de vuelta)', answers: ['back'], explain: 'Write back.' },
    { type: 'fill', q: 'Thanks ___ your email.', answers: ['for'], explain: 'Thanks for.' },
    { type: 'fill', q: 'Take ___, Luis (cuídate)', answers: ['care'], explain: 'Take care.' },
    { type: 'translate', dir: 'es-en', q: 'Por cierto, ¿estás libre el domingo?', answers: ['By the way, are you free on Sunday?', 'By the way are you free on Sunday?', 'By the way, are you free on Sunday'], explain: 'By the way.' },
    { type: 'translate', dir: 'en-es', q: "Hi Mia! Great to hear from you! Hope you're well.", answers: ['¡Hola Mia! ¡Qué bueno saber de ti! Espero que estés bien', '¡Hola, Mia! ¡Qué bueno saber de ti! Espero que estés bien', 'Hola Mia, qué bueno saber de ti, espero que estés bien'], explain: 'Apertura informal.' },
    { type: 'translate', dir: 'en-es', q: 'ttyl', answers: ['hablamos luego', 'hablamos más tarde', 'te hablo luego', 'te hablo más tarde', 'hablamos después'], explain: 'talk to you later.' }
  ],
  summary: {
    rules: ['Hi + nombre, → apertura → mensaje → cierre → Love / Take care / Cheers + nombre.', 'Hope you\'re well / Thanks for your message / Guess what? / By the way / Let me know.', 'Abreviaturas solo en chats informales.', 'Formal: Dear… / Best regards.'],
    avoid: ['Abreviaturas en correos de trabajo.', 'Correos sin asunto.', 'Mezclar Dear Sir con Love.'],
    remember: 'Informal = cercano, corto y con un ¡!'
  },
  sources: [
    { name: 'Cambridge Dictionary — regards (Best regards)', url: 'https://dictionary.cambridge.org/dictionary/english/regards' },
    { name: 'Cambridge Dictionary — BTW', url: 'https://dictionary.cambridge.org/dictionary/english/btw' }
  ],
  verification: 'Convenciones de correo informal/formal contrastadas con Cambridge Dictionary; significados de abreviaturas de uso general. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
