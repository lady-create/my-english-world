export default {
  id: 'B1-085',
  objective: 'Escribir un texto de opinión B1 (120–160 palabras) en párrafos: introducción con tu postura, razones con ejemplos, el punto de vista contrario y conclusión.',
  learn: [
    'Estructura en 4 párrafos: 1) introducción + opinión, 2) razón 1 y 2 con ejemplos, 3) opinión contraria y tu respuesta, 4) conclusión.',
    'Expresar opinión: In my opinion, I believe (that), I strongly agree/disagree that…, From my point of view.',
    'Presentar el otro lado: Some people think that…; However, … / On the other hand, …',
    'Concluir: To sum up, In conclusion, For these reasons, I believe… (sin ideas nuevas).'
  ],
  realLife: 'Escribir reseñas, comentarios, publicaciones, ensayos cortos y la tarea de opinión típica de los exámenes B1.',
  prereq: ['B1-083 Writing a Paragraph', 'B1-084 Formal Emails', 'B1-028 Conditionals for Advice'],
  sections: [
    { type: 'text', title: '1. Plan del texto de opinión', html: `
<table class="t"><tr><th>Párrafo</th><th>Contenido</th><th>Frases útiles</th></tr>
<tr><td>1. Introducción</td><td>Presenta el tema y tu opinión</td><td><i>Nowadays, … In my opinion, …</i></td></tr>
<tr><td>2. Razones</td><td>2 razones + ejemplos</td><td><i>Firstly, … For example, … Secondly, …</i></td></tr>
<tr><td>3. Otro punto de vista</td><td>Opinión contraria + tu respuesta</td><td><i>Some people argue that… However, …</i></td></tr>
<tr><td>4. Conclusión</td><td>Repite tu opinión con otras palabras</td><td><i>To sum up, … For these reasons, …</i></td></tr></table>
<div class="card inner"><p><b>Tono:</b> firme pero educado. Evita <i>Everybody knows…</i> o <i>It's stupid to…</i>; usa <i>I believe…</i>, <i>It seems to me…</i></p></div>` },
    { type: 'text', title: '2. Texto modelo', html: `
<div class="card inner"><p><b>Should students wear school uniforms?</b></p>
<p>Many schools around the world ask students to wear a uniform. In my opinion, uniforms are a good idea for several reasons.</p>
<p>Firstly, uniforms make life easier for families. Parents do not need to buy many different clothes, and children do not waste time choosing what to wear every morning. Secondly, uniforms reduce pressure between students. For example, nobody is judged for wearing cheap or unfashionable clothes.</p>
<p>Some people argue that uniforms stop young people from expressing their personality. However, students can still show who they are through their ideas, hobbies and friendships.</p>
<p>To sum up, I believe uniforms help both families and students, so schools should keep them.</p></div>
<p><small>Texto modelo escrito para esta unidad (≈ 130 palabras).</small></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'in my opinion', es: 'en mi opinión', sounds: 'in mai o-PÍ-nion', ipa: 'ɪn maɪ əˈpɪnjən', ex: 'In my opinion, uniforms are useful.', exEs: 'En mi opinión, los uniformes son útiles.', notes: '' },
      { en: 'point of view', es: 'punto de vista', sounds: 'point ov VIÚ', ipa: 'ˌpɔɪnt əv ˈvju', ex: 'From my point of view, it is fair.', exEs: 'Desde mi punto de vista, es justo.', notes: '' },
      { en: 'agree / disagree', es: 'estar de acuerdo / en desacuerdo', sounds: 'a-GRÍI / dis-a-GRÍI', ipa: 'əˈgri / ˌdɪsəˈgri', ex: 'I strongly disagree.', exEs: 'Estoy totalmente en desacuerdo.', notes: '✗ I am agree.' },
      { en: 'argue', es: 'sostener, argumentar', sounds: 'ÁR-giu', ipa: 'ˈɑrgju', ex: 'Some people argue that it is unfair.', exEs: 'Algunos sostienen que es injusto.', notes: 'También: discutir.' },
      { en: 'firstly', es: 'en primer lugar', sounds: 'FÉRST-li', ipa: 'ˈfərstli', ex: 'Firstly, it saves time.', exEs: 'En primer lugar, ahorra tiempo.', notes: '' },
      { en: 'secondly', es: 'en segundo lugar', sounds: 'SÉ-kond-li', ipa: 'ˈsɛkəndli', ex: 'Secondly, it is cheaper.', exEs: 'En segundo lugar, es más barato.', notes: '' },
      { en: 'reduce', es: 'reducir', sounds: 'ri-DÚS', ipa: 'rɪˈdus', ex: 'Uniforms reduce pressure.', exEs: 'Los uniformes reducen la presión.', notes: '' },
      { en: 'pressure', es: 'presión', sounds: 'PRÉ-shur', ipa: 'ˈprɛʃər', ex: 'There is a lot of pressure at school.', exEs: 'Hay mucha presión en el colegio.', notes: '' },
      { en: 'judge', es: 'juzgar', sounds: 'YÁCH', ipa: 'ˈdʒʌdʒ', ex: 'Nobody is judged for their clothes.', exEs: 'Nadie es juzgado por su ropa.', notes: '' },
      { en: 'express', es: 'expresar', sounds: 'iks-PRÉS', ipa: 'ɪkˈsprɛs', ex: 'Express your opinion clearly.', exEs: 'Expresa tu opinión con claridad.', notes: '' },
      { en: 'in conclusion', es: 'en conclusión', sounds: 'in kon-KLÚ-yon', ipa: 'ɪn kənˈkluʒən', ex: 'In conclusion, I support the idea.', exEs: 'En conclusión, apoyo la idea.', notes: '' },
      { en: 'for these reasons', es: 'por estas razones', sounds: 'for ziis RÍI-sons', ipa: 'fər ˈðiz ˈrizənz', ex: 'For these reasons, I agree.', exEs: 'Por estas razones, estoy de acuerdo.', notes: '' }
    ] },
    { type: 'pron', title: '4. agree, opinion, pressure', html: `<p><i>agree</i> lleva acento al final: a-<b>GREE</b>. <i>opinion</i>: o-<b>PI</b>-nion, con /j/ ("pí-nion"). <i>pressure</i> /ˈprɛʃər/ con sonido "sh". <i>argue</i> /ˈɑrgju/: la u final suena "iu".</p>`,
      items: [{ en: 'I strongly disagree.', ipa: 'aɪ ˈstrɔŋli ˌdɪsəˈgri' }, { en: 'opinion', ipa: 'əˈpɪnjən' }, { en: 'pressure', ipa: 'ˈprɛʃər' }, { en: 'argue', ipa: 'ˈɑrgju' }] },
    { type: 'secrets', items: [
      { t: 'I agree, no "I am agree"', d: 'agree es un verbo: I agree, I don\'t agree, Do you agree? El error "I am agree" es uno de los más comunes en hispanohablantes.' },
      { t: 'El otro lado te hace fuerte', d: 'Mencionar la opinión contraria y responderla demuestra pensamiento crítico; en los exámenes sube la nota.' },
      { t: 'La conclusión no añade', d: 'En la conclusión repites tu idea con otras palabras. No introduzcas razones nuevas.' }
    ] },
    { type: 'dialogue', title: '5. Debatir antes de escribir', lines: [
      { who: 'Teacher', en: 'Today\'s topic: "Should homework be banned?" What do you think?', es: 'Tema de hoy: "¿Deberían prohibirse los deberes?" ¿Qué piensas?' },
      { who: 'You', en: "I disagree. In my opinion, a little homework helps students practice.", es: 'No estoy de acuerdo. En mi opinión, un poco de tarea ayuda a practicar.' },
      { who: 'Teacher', en: 'Can you give an example?', es: '¿Puedes dar un ejemplo?' },
      { who: 'You', en: 'For example, in languages, you need to review vocabulary at home, or you forget it.', es: 'Por ejemplo, en idiomas necesitas repasar vocabulario en casa, o lo olvidas.' },
      { who: 'Teacher', en: 'But some people argue that students are too tired after school.', es: 'Pero algunos sostienen que los estudiantes están demasiado cansados después del colegio.' },
      { who: 'You', en: "That's true. However, short tasks of 20 minutes are not too much. So I think we should reduce homework, not ban it.", es: 'Es verdad. Sin embargo, tareas cortas de 20 minutos no son demasiado. Así que creo que deberíamos reducir los deberes, no prohibirlos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I agree with you.', 'I am agree with you.'], answer: 0, explain: 'agree es verbo.' },
    { type: 'mc', q: '¿Qué va en el párrafo 3?', options: ['La opinión contraria y tu respuesta', 'Tu conclusión', 'El título'], answer: 0, explain: 'Otro punto de vista.' },
    { type: 'mc', q: 'En la conclusión debes…', options: ['repetir tu opinión con otras palabras', 'añadir una razón nueva'], answer: 0, explain: 'Sin ideas nuevas.' },
    { type: 'fill', q: 'Some people ___ that uniforms are boring. (sostienen)', answers: ['argue', 'think', 'believe', 'say'], explain: 'argue.' },
    { type: 'fill', q: 'From my point of ___ , it is fair.', answers: ['view'], explain: 'point of view.' },
    { type: 'fill', q: 'To ___ up, I believe it is a good idea. (resumir)', answers: ['sum'], explain: 'To sum up.' },
    { type: 'match', pairs: [['firstly', 'en primer lugar'], ['pressure', 'presión'], ['judge', 'juzgar'], ['reduce', 'reducir']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "In my opinion, I think that homework is useful." (redundante)', answers: ['In my opinion, homework is useful.', 'I think that homework is useful.', 'I think homework is useful.'], explain: 'No repitas la opinión dos veces.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy totalmente en desacuerdo.', answers: ['I strongly disagree', 'I completely disagree', 'I totally disagree'], explain: 'strongly disagree.' },
    { type: 'speak', say: "In my opinion, a little homework helps students practice.", es: 'Da tu opinión.' },
    { type: 'write', q: 'Escribe un texto de opinión (120–160 palabras): "Is it better to live in a city or in the countryside?" Usa los 4 párrafos.', model: "Many people move to big cities to find work. However, in my opinion, living in the countryside is better.\n\nFirstly, the countryside is healthier. The air is cleaner, and people can walk or cycle without heavy traffic. Secondly, life is cheaper. For example, houses are bigger and cost much less than small apartments in the city.\n\nSome people argue that there are not enough jobs or activities in rural areas. However, more and more people can work online today, and there are many outdoor activities such as hiking and fishing.\n\nTo sum up, I believe the countryside offers a calmer, healthier and cheaper life, so it is a better place to live.", checklist: ['Introducción con opinión', 'Dos razones con ejemplos', 'Opinión contraria + respuesta', 'Conclusión sin ideas nuevas', '120–160 palabras'] }
  ],
  test: [
    { type: 'mc', q: 'Frase para presentar la opinión contraria:', options: ['Some people argue that…', 'For example,…', 'To sum up,…'], answer: 0, explain: 'Otro punto de vista.' },
    { type: 'mc', q: 'Tono más adecuado:', options: ['I believe this rule is unfair.', 'This rule is stupid.'], answer: 0, explain: 'Educado.' },
    { type: 'mc', q: '¿Cuántos párrafos tiene el plan B1?', options: ['Cuatro', 'Uno', 'Diez'], answer: 0, explain: '4 párrafos.' },
    { type: 'mc', q: '"agree" lleva el acento en…', options: ['GREE', 'A'], answer: 0, explain: 'a-GREE.' },
    { type: 'listen', say: 'I think we should reduce homework, not ban it.', options: ['I think we should reduce homework, not ban it.', 'I think we should ban homework completely.', 'I think we should give more homework.'], answer: 0, explain: 'reduce, not ban.' },
    { type: 'fill', q: 'For these ___ , I agree. (razones)', answers: ['reasons'], explain: 'For these reasons.' },
    { type: 'fill', q: 'Uniforms ___ pressure between students. (reducen)', answers: ['reduce'], explain: 'reduce.' },
    { type: 'fix', q: 'Corrige: "Everybody know that uniforms are good."', answers: ['I believe that uniforms are good.', 'In my opinion, uniforms are good.', 'Everybody knows that uniforms are good.'], explain: 'knows (3.ª persona) — y mejor una opinión personal.' },
    { type: 'translate', dir: 'es-en', q: 'En mi opinión, los uniformes son una buena idea.', answers: ['In my opinion, uniforms are a good idea', 'In my opinion, school uniforms are a good idea'], explain: 'In my opinion.' },
    { type: 'order', words: ['strongly', 'I', 'that', 'agree', 'uniforms', 'are useful'], answer: 'I strongly agree that uniforms are useful', explain: 'Opinión fuerte.' }
  ],
  summary: {
    rules: ['Introducción + razones + otro punto de vista + conclusión.', 'In my opinion / I believe / Some people argue that… However, …', 'Conclusión: To sum up, … sin ideas nuevas.'],
    avoid: ['I am agree.', 'Tono agresivo.', 'Ideas nuevas en la conclusión.'],
    remember: 'Mencionar el otro lado te hace más convincente.'
  },
  sources: [
    { name: 'Wikipedia — Essay', url: 'https://en.wikipedia.org/wiki/Essay' },
    { name: 'Wikipedia — Persuasive writing', url: 'https://en.wikipedia.org/wiki/Persuasive_writing' }
  ],
  verification: 'Estructura de texto argumentativo revisada con los artículos citados; textos modelo escritos para la unidad. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
