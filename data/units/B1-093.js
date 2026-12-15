export default {
  id: 'B1-093',
  objective: 'Integrar la escritura B1: elegir el registro y el formato correctos (correo informal, correo formal, texto de opinión, historia), planificar, escribir con estructuras B1 y autocorregirte con una rúbrica.',
  learn: [
    'Primero, la tarea: ¿a quién escribes?, ¿para qué?, ¿cuántas palabras? Eso define el registro (formal/informal) y el formato.',
    'Usa estructuras B1 para subir de nivel: present perfect, oraciones de relativo, condicionales, pasiva, modales, conectores variados.',
    'Rúbrica de 4 criterios: cumplir la tarea · organización · variedad de vocabulario y gramática · corrección.',
    'Revisa al final 5 minutos: verbos, -s de tercera persona, artículos, preposiciones y puntuación.'
  ],
  realLife: 'Escribir mensajes, correos, reseñas y textos de opinión con seguridad, y preparar la parte de escritura de exámenes B1.',
  prereq: ['B1-083 Writing a Paragraph', 'B1-084 Formal Emails', 'B1-085 Opinion Texts', 'B1-089 Telling Stories Aloud'],
  sections: [
    { type: 'text', title: '1. Formal o informal', html: `
<table class="t"><tr><th></th><th>Informal (amigo)</th><th>Formal (empresa)</th></tr>
<tr><td>Saludo</td><td><i>Hi Sam! / Hey!</i></td><td><i>Dear Mr. Lee, / Dear Sir or Madam,</i></td></tr>
<tr><td>Inicio</td><td><i>Thanks for your message! / How are you?</i></td><td><i>I am writing to…</i></td></tr>
<tr><td>Contracciones</td><td>Sí: <i>I'm, can't</i></td><td>No: <i>I am, cannot</i></td></tr>
<tr><td>Peticiones</td><td><i>Can you…? Let me know!</i></td><td><i>Could you please…? I would be grateful if…</i></td></tr>
<tr><td>Cierre</td><td><i>See you soon! / Love, / Take care,</i></td><td><i>I look forward to hearing from you. Kind regards,</i></td></tr></table>` },
    { type: 'text', title: '2. Rúbrica y estructuras B1', html: `
<table class="t"><tr><th>Criterio</th><th>Pregúntate</th></tr>
<tr><td>Tarea</td><td>¿Respondí a todos los puntos? ¿Número de palabras correcto?</td></tr>
<tr><td>Organización</td><td>¿Párrafos? ¿Conectores? ¿Inicio y cierre adecuados?</td></tr>
<tr><td>Lenguaje</td><td>¿Usé al menos 3 estructuras B1? ¿Vocabulario variado (no repetir "good", "nice")?</td></tr>
<tr><td>Corrección</td><td>¿Tiempos, concordancia, preposiciones, ortografía?</td></tr></table>
<div class="card inner"><p><b>Sube de A2 a B1:</b></p>
<p>A2: <i>I went to a restaurant. It was nice. The food was good.</i></p>
<p>B1: <i>Last weekend I went to a restaurant <b>that</b> a friend <b>had recommended</b>. The food was delicious, <b>although</b> the service was slow. <b>If</b> you <b>go</b>, you <b>should</b> try the lomo saltado.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario para variar', items: [
      { en: 'delicious', es: 'delicioso', sounds: 'di-LÍ-shos', ipa: 'dɪˈlɪʃəs', ex: 'The food was delicious.', exEs: 'La comida estaba deliciosa.', notes: 'En vez de good.' },
      { en: 'amazing', es: 'increíble', sounds: 'a-MÉI-zing', ipa: 'əˈmeɪzɪŋ', ex: 'The view was amazing.', exEs: 'La vista era increíble.', notes: '' },
      { en: 'disappointing', es: 'decepcionante', sounds: 'dis-a-PÓIN-ting', ipa: 'ˌdɪsəˈpɔɪntɪŋ', ex: 'The hotel was disappointing.', exEs: 'El hotel fue decepcionante.', notes: '' },
      { en: 'crowded', es: 'abarrotado, lleno de gente', sounds: 'KRÁU-did', ipa: 'ˈkraʊdəd', ex: 'The beach was crowded.', exEs: 'La playa estaba llena de gente.', notes: '' },
      { en: 'helpful', es: 'servicial, útil', sounds: 'JÉLP-ful', ipa: 'ˈhɛlpfəl', ex: 'The staff were very helpful.', exEs: 'El personal fue muy servicial.', notes: '' },
      { en: 'whereas', es: 'mientras que', sounds: 'uer-ÁS', ipa: 'wɛrˈæz', ex: 'I love the sea, whereas my sister prefers mountains.', exEs: 'Me encanta el mar, mientras que mi hermana prefiere la montaña.', notes: 'Contraste formal.' },
      { en: 'what\'s more', es: 'además', sounds: 'uats MÓR', ipa: 'ˌwʌts ˈmɔr', ex: "What's more, it was cheap.", exEs: 'Además, era barato.', notes: '' },
      { en: 'as soon as', es: 'en cuanto', sounds: 'as SÚUN as', ipa: 'əz ˈsun əz', ex: "I'll write as soon as I arrive.", exEs: 'Escribiré en cuanto llegue.', notes: '+ presente con sentido futuro.' },
      { en: 'by the way', es: 'por cierto', sounds: 'bai da UÉI', ipa: 'ˌbaɪ ðə ˈweɪ', ex: 'By the way, did you get my photos?', exEs: 'Por cierto, ¿recibiste mis fotos?', notes: 'Informal.' },
      { en: 'unfortunately', es: 'lamentablemente', sounds: 'an-FÓR-chu-nat-li', ipa: 'ʌnˈfɔrtʃənətli', ex: 'Unfortunately, I cannot attend.', exEs: 'Lamentablemente, no puedo asistir.', notes: '' },
      { en: 'look forward to', es: 'tener ganas de', sounds: 'luk FÓR-ward tu', ipa: 'ˌlʊk ˈfɔrwərd tu', ex: "I'm looking forward to seeing you!", exEs: '¡Tengo ganas de verte!', notes: '+ -ing.' },
      { en: 'word count', es: 'número de palabras', sounds: 'UÉRD kaunt', ipa: 'ˈwərd ˌkaʊnt', ex: 'Check the word count.', exEs: 'Revisa el número de palabras.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Responde a todos los puntos', d: 'Si la tarea pide 3 cosas (por ejemplo: agradecer, contar algo y proponer un plan), marca cada una al terminar. Olvidar un punto baja mucho la nota.' },
      { t: 'Ni menos ni demasiado', d: 'Respeta el rango de palabras (±10 %). Escribir mucho más no da más puntos y aumenta los errores.' },
      { t: 'Tu lista de errores', d: 'Anota tus 5 errores más frecuentes (por ejemplo: "I am agree", olvidar la -s) y revísalos siempre al final.' }
    ] },
    { type: 'dialogue', title: '4. Revisar un texto con la rúbrica', lines: [
      { who: 'Teacher', en: 'The task was: write to a friend, thank them for a gift, describe how you used it, and invite them to visit.', es: 'La tarea era: escribir a un amigo, agradecerle un regalo, describir cómo lo usaste e invitarlo a visitarte.' },
      { who: 'You', en: "I thanked her and described the gift, but I forgot the invitation.", es: 'Le agradecí y describí el regalo, pero olvidé la invitación.' },
      { who: 'Teacher', en: "That's an important point. And the language?", es: 'Es un punto importante. ¿Y el lenguaje?' },
      { who: 'You', en: 'I used the present perfect and a relative clause, but I repeated "nice" four times.', es: 'Usé el present perfect y una oración de relativo, pero repetí "nice" cuatro veces.' },
      { who: 'Teacher', en: 'Try "beautiful", "useful" or "amazing" instead. Anything else?', es: 'Prueba con "beautiful", "useful" o "amazing". ¿Algo más?' },
      { who: 'You', en: "I'll add the invitation: \"Why don't you come and visit me in August?\"", es: 'Añadiré la invitación: "¿Por qué no vienes a visitarme en agosto?"' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Cierre adecuado para un correo a un amigo:', options: ['See you soon!', 'Yours faithfully,'], answer: 0, explain: 'Informal.' },
    { type: 'mc', q: '¿Qué versión suena más B1?', options: ['The hotel, which was near the beach, was cheap, although the rooms were small.', 'The hotel was near the beach. It was cheap. The rooms were small.'], answer: 0, explain: 'Relativo + conector.' },
    { type: 'mc', q: 'Si la tarea pide 100–120 palabras, escribir 200…', options: ['no es buena idea', 'da más puntos'], answer: 0, explain: 'Respeta el rango.' },
    { type: 'fill', q: "I'm looking forward to ___ you! (ver)", answers: ['seeing'], explain: 'to + -ing.' },
    { type: 'fill', q: "I'll write as soon as I ___ . (llegue)", answers: ['arrive', 'get there', 'get home'], explain: 'Presente con sentido futuro.' },
    { type: 'fill', q: "___ more, it was cheap. (además)", answers: ["What's", 'What is'], explain: "What's more." },
    { type: 'match', pairs: [['crowded', 'lleno de gente'], ['helpful', 'servicial'], ['disappointing', 'decepcionante'], ['whereas', 'mientras que']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Hazlo formal: "Hi! I can\'t come to the meeting. Sorry!"', answers: ['Dear Mr. Lee, Unfortunately, I cannot attend the meeting. I apologize.', 'Unfortunately, I cannot attend the meeting. I apologize for any inconvenience.', 'Unfortunately, I cannot attend the meeting.'], explain: 'Sin contracciones, fórmulas formales.' },
    { type: 'translate', dir: 'es-en', q: 'Por cierto, ¿recibiste mis fotos?', answers: ['By the way, did you get my photos', 'By the way, did you receive my photos', 'By the way, did you get my pictures'], explain: 'By the way.' },
    { type: 'speak', say: "Thanks so much for the gift! I've used it every day.", es: 'Lee tu inicio de correo.' },
    { type: 'write', q: 'Tarea tipo examen (100–120 palabras): Escribe a tu amiga Kate. Agradécele el libro que te regaló, cuéntale qué te pareció y por qué, e invítala a visitarte, proponiendo una fecha y un plan.', model: "Hi Kate,\n\nThanks so much for the book you sent me for my birthday! I've already read half of it. It's a mystery novel that takes place in a small Scottish village, and I love it because the characters are so funny. What's more, the English isn't too difficult, so I'm learning lots of new words.\n\nBy the way, why don't you come and visit me in August? If you come, we can go hiking in the mountains and try some typical food in the market. I'm sure you'll love it.\n\nLet me know what you think. I'm looking forward to seeing you!\n\nLove,\nCarla", checklist: ['Agradecí el regalo', 'Di mi opinión con razones', 'Invité con fecha y plan', 'Registro informal', 'Al menos 3 estructuras B1', '100–120 palabras'] }
  ],
  test: [
    { type: 'mc', q: 'En un correo formal se escribe…', options: ['I cannot attend.', "I can't come, sorry!"], answer: 0, explain: 'Formal.' },
    { type: 'mc', q: 'Primer paso antes de escribir:', options: ['Analizar la tarea: lector, propósito, palabras', 'Escribir lo más rápido posible'], answer: 0, explain: 'Planificar.' },
    { type: 'mc', q: '¿Qué criterio NO está en la rúbrica?', options: ['Usar letra bonita', 'Cumplir la tarea', 'Organización'], answer: 0, explain: 'Rúbrica de 4 criterios.' },
    { type: 'mc', q: 'Sinónimo más preciso de "good" para comida:', options: ['delicious', 'crowded', 'helpful'], answer: 0, explain: 'delicious.' },
    { type: 'fill', q: 'The staff were very ___ . (serviciales)', answers: ['helpful'], explain: 'helpful.' },
    { type: 'fill', q: "I love the sea, ___ my sister prefers mountains. (mientras que)", answers: ['whereas', 'while', 'but'], explain: 'whereas.' },
    { type: 'fix', q: 'Corrige: "I look forward to see you."', answers: ['I look forward to seeing you.', 'I look forward to seeing you', "I'm looking forward to seeing you."], explain: 'to + -ing.' },
    { type: 'fix', q: 'Corrige: "The restaurant who my friend recommended was amazing."', answers: ['The restaurant that my friend recommended was amazing.', 'The restaurant which my friend recommended was amazing.', 'The restaurant my friend recommended was amazing.'], explain: 'Cosa → that/which.' },
    { type: 'translate', dir: 'es-en', q: 'Lamentablemente, no puedo asistir a la reunión.', answers: ['Unfortunately, I cannot attend the meeting', "Unfortunately, I can't attend the meeting", 'Unfortunately, I cannot come to the meeting'], explain: 'Unfortunately.' },
    { type: 'order', words: ["don't", 'visit', 'Why', 'come', 'you', 'and', 'me'], answer: "Why don't you come and visit me", explain: 'Invitación.' }
  ],
  summary: {
    rules: ['Analiza la tarea: lector, propósito, palabras.', 'Registro coherente de principio a fin.', 'Revisa con la rúbrica: tarea, organización, lenguaje, corrección.'],
    avoid: ['Olvidar un punto de la tarea.', 'Mezclar formal e informal.', 'Repetir good / nice.'],
    remember: 'Planifica 3 min, escribe, revisa 5 min.'
  },
  sources: [
    { name: 'Wikipedia — Register (sociolinguistics)', url: 'https://en.wikipedia.org/wiki/Register_(sociolinguistics)' },
    { name: 'Wikipedia — Rubric (academic)', url: 'https://en.wikipedia.org/wiki/Rubric_(academic)' }
  ],
  verification: 'Registro formal e informal y uso de rúbricas revisados con los artículos citados; textos modelo escritos para la unidad con personas ficticias. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
