export default {
  id: 'B1-091',
  objective: 'Integrar las estrategias de lectura B1 con tres textos distintos (un correo de trabajo, una reseña y un artículo con opiniones): idea principal, detalles, referencias, inferencia y vocabulario por contexto.',
  learn: [
    'Identifica el tipo de texto y su propósito: informar, quejarse, recomendar, convencer.',
    'Idea principal (título + oraciones temáticas) antes que los detalles.',
    'Inferencia: actitud del autor por sus palabras (unfortunately, surprisingly, I\'d highly recommend…).',
    'Verdadero / Falso / No se dice: busca la evidencia exacta; si no aparece, es "no se dice".'
  ],
  realLife: 'Leer correos del trabajo, reseñas antes de reservar y artículos de opinión con comprensión real, y preparar la parte de lectura de exámenes B1.',
  prereq: ['B1-081 Reading Longer Texts', 'B1-084 Formal Emails', 'B1-085 Opinion Texts'],
  sections: [
    { type: 'text', title: '1. Tres tipos de texto, tres propósitos', html: `
<table class="t"><tr><th>Texto</th><th>Propósito</th><th>Pistas</th></tr>
<tr><td>Correo de trabajo</td><td>Informar, pedir algo</td><td><i>I am writing to…, Please…, by Friday</i></td></tr>
<tr><td>Reseña</td><td>Valorar y recomendar</td><td><i>excellent, disappointing, I'd recommend…, stars</i></td></tr>
<tr><td>Artículo de opinión</td><td>Convencer</td><td><i>I believe…, Some people argue…, However…</i></td></tr></table>` },
    { type: 'text', title: '2. Texto A — Correo de trabajo', html: `
<div class="card inner"><p><b>Subject:</b> Office move – important information</p>
<p>Dear all,</p>
<p>As you know, our team is moving to the new building on River Road next month. The move will take place on the weekend of 14–15 June, so please pack your desks by Friday 13 June at 3 p.m. Boxes will be delivered to each floor on Monday.</p>
<p>The IT department will move all computers, so you do not need to take yours home. However, please take any personal items, such as plants or photos, as the company cannot be responsible for them.</p>
<p>From Monday 16 June, the new office will be open from 7:30 a.m. Parking will be free for the first month.</p>
<p>Best regards,<br>Paula Herrera, Office Manager</p></div>` },
    { type: 'text', title: '3. Texto B — Reseña y Texto C — Opinión', html: `
<div class="card inner"><p><b>Casa Verde Hostel ★★★★☆</b> — reviewed by Tom K.</p>
<p>I stayed at Casa Verde for three nights in March. The location is perfect: it's a five-minute walk from the main square. The staff were friendly and helped me book a cheap tour. The rooms were clean, although mine was quite small. The only real problem was the noise: there's a bar next door, and on Friday I couldn't sleep until 2 a.m. Still, for the price, I'd definitely recommend it, especially if you bring earplugs!</p></div>
<div class="card inner"><p><b>Should cities ban cars from the center?</b></p>
<p>More and more cities are closing their centers to cars. Supporters say this reduces pollution and makes streets safer for children and cyclists. Shop owners, on the other hand, often worry that fewer customers will come. In my view, the benefits are greater than the problems. In my experience, after a difficult first year, pedestrian streets often attract more visitors, not fewer. However, a ban only works if public transport is cheap and reliable.</p></div>
<p><small>Textos escritos para esta unidad; lugares, empresas y personas ficticios.</small></p>` },
    { type: 'vocab', title: '4. Vocabulario de los textos', items: [
      { en: 'move (n.)', es: 'mudanza, traslado', sounds: 'MÚUV', ipa: 'ˈmuv', ex: 'The move will take place in June.', exEs: 'El traslado será en junio.', notes: '' },
      { en: 'pack', es: 'empacar, embalar', sounds: 'PÁK', ipa: 'ˈpæk', ex: 'Please pack your desks.', exEs: 'Por favor, empaquen sus escritorios.', notes: '' },
      { en: 'deliver', es: 'entregar, repartir', sounds: 'di-LÍ-ver', ipa: 'dɪˈlɪvər', ex: 'Boxes will be delivered on Monday.', exEs: 'Las cajas se entregarán el lunes.', notes: '' },
      { en: 'personal items', es: 'objetos personales', sounds: 'PÉR-so-nal ÁI-tems', ipa: 'ˈpərsənəl ˈaɪtəmz', ex: 'Take your personal items home.', exEs: 'Llévense sus objetos personales.', notes: '' },
      { en: 'staff', es: 'personal, empleados', sounds: 'STÁF', ipa: 'ˈstæf', ex: 'The staff were friendly.', exEs: 'El personal fue amable.', notes: 'Incontable/colectivo.' },
      { en: 'although', es: 'aunque', sounds: 'ol-ZÓU', ipa: 'ɔlˈðoʊ', ex: 'The room was clean, although small.', exEs: 'La habitación estaba limpia, aunque era pequeña.', notes: '' },
      { en: 'earplugs', es: 'tapones para los oídos', sounds: 'ÍR-plags', ipa: 'ˈɪrˌplʌgz', ex: 'Bring earplugs.', exEs: 'Lleva tapones para los oídos.', notes: '' },
      { en: 'supporter', es: 'partidario, defensor', sounds: 'su-PÓR-ter', ipa: 'səˈpɔrtər', ex: 'Supporters say it reduces pollution.', exEs: 'Los partidarios dicen que reduce la contaminación.', notes: '' },
      { en: 'pedestrian', es: 'peatón; peatonal', sounds: 'pe-DÉS-tri-an', ipa: 'pəˈdɛstriən', ex: 'Pedestrian streets attract visitors.', exEs: 'Las calles peatonales atraen visitantes.', notes: '' },
      { en: 'reliable', es: 'fiable, confiable', sounds: 'ri-LÁI-a-bel', ipa: 'rɪˈlaɪəbəl', ex: 'Public transport must be reliable.', exEs: 'El transporte público debe ser confiable.', notes: '' },
      { en: 'ban', es: 'prohibición; prohibir', sounds: 'BÁN', ipa: 'ˈbæn', ex: 'A ban only works if…', exEs: 'Una prohibición solo funciona si…', notes: '' },
      { en: 'still (adv.)', es: 'aun así', sounds: 'STÍL', ipa: 'ˈstɪl', ex: "Still, I'd recommend it.", exEs: 'Aun así, lo recomendaría.', notes: 'Al inicio = contraste.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Fechas y plazos', d: 'En correos de trabajo, las preguntas suelen ser sobre fechas, horas y qué hay que hacer. Subraya cada número y cada "please".' },
      { t: 'Reseñas: busca el "pero"', d: 'Las reseñas casi siempre tienen algo bueno y algo malo. Las preguntas de examen suelen ir al contraste (although, the only problem, still).' },
      { t: 'Opinión del autor ≠ opinión de otros', d: 'En artículos, distingue lo que dicen "supporters" o "some people" de lo que piensa el autor (In my view…).' }
    ] },
    { type: 'dialogue', title: '5. Comentar los textos', lines: [
      { who: 'Colleague', en: 'Did you read Paula\'s email? Do we have to take our computers home?', es: '¿Leíste el correo de Paula? ¿Tenemos que llevarnos los computadores?' },
      { who: 'You', en: "No, IT will move them. We only need to take personal items, like plants.", es: 'No, los de sistemas los moverán. Solo tenemos que llevarnos los objetos personales, como plantas.' },
      { who: 'Colleague', en: 'And when do we have to pack?', es: '¿Y cuándo tenemos que empacar?' },
      { who: 'You', en: 'By Friday the 13th at 3 p.m. Oh, and parking is free for the first month.', es: 'Antes del viernes 13 a las 3 p. m. Ah, y el estacionamiento es gratis el primer mes.' },
      { who: 'Colleague', en: 'Great. By the way, I\'m going to stay at Casa Verde next month. Is it good?', es: 'Genial. Por cierto, me voy a quedar en Casa Verde el mes que viene. ¿Es bueno?' },
      { who: 'You', en: 'The reviews say it\'s great value, but bring earplugs. There\'s a noisy bar next door.', es: 'Las reseñas dicen que tiene muy buena relación calidad-precio, pero lleva tapones. Hay un bar ruidoso al lado.' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Texto A: ¿Cuál es el propósito principal del correo?', options: ['Informar sobre el traslado de oficina.', 'Quejarse del nuevo edificio.', 'Invitar a una fiesta.'], answer: 0, explain: 'Office move – important information.' },
    { type: 'mc', local: true, q: 'Texto A: ¿Qué deben llevarse los empleados?', options: ['Sus objetos personales', 'Sus computadores', 'Las cajas'], answer: 0, explain: '"please take any personal items".' },
    { type: 'mc', local: true, q: 'Texto B: ¿Cuál fue el principal problema del hostal?', options: ['El ruido', 'La ubicación', 'El personal'], answer: 0, explain: '"The only real problem was the noise".' },
    { type: 'mc', local: true, q: 'Texto C: ¿Qué piensan a menudo los dueños de tiendas?', options: ['Que vendrán menos clientes.', 'Que la contaminación aumentará.', 'Que los niños estarán más seguros.'], answer: 0, explain: '"worry that fewer customers will come".' },
    { type: 'fill', q: 'Boxes will be ___ on Monday. (entregadas)', answers: ['delivered'], explain: 'delivered.' },
    { type: 'fill', q: 'The room was clean, ___ it was small. (aunque)', answers: ['although', 'though', 'but'], explain: 'although.' },
    { type: 'match', pairs: [['staff', 'personal'], ['reliable', 'confiable'], ['pedestrian', 'peatonal'], ['earplugs', 'tapones']], explain: 'Vocabulario.' },
    { type: 'translate', dir: 'en-es', q: 'Still, for the price, I\'d definitely recommend it.', answers: ['Aun así, por el precio, definitivamente lo recomendaría', 'Aun así, por el precio, sin duda lo recomendaría', 'Aun así, por ese precio, definitivamente lo recomendaría'], explain: 'Still = aun así.' },
    { type: 'speak', say: "The reviews say it's great value, but bring earplugs.", es: 'Resume la reseña.' },
    { type: 'write', q: 'Escribe una reseña corta (60–80 palabras) de un hotel, restaurante o curso que conozcas, con algo positivo, algo negativo y una recomendación.', model: "I had dinner at Sabor Norteño last Saturday. The ceviche was fresh and the portions were generous. The waiters were friendly, although the service was a bit slow because the restaurant was full. Prices are reasonable for the quality. Overall, I'd recommend it, but book a table in advance on weekends.", checklist: ['Algo positivo', 'Algo negativo con although / but', 'Recomendación final', '60–80 palabras'] }
  ],
  test: [
    { type: 'mc', local: true, q: 'Texto A: ¿Cuándo deben tener empacados los escritorios?', options: ['El viernes 13 de junio a las 3 p. m.', 'El lunes 16 de junio', 'El fin de semana 14–15'], answer: 0, explain: '"by Friday 13 June at 3 p.m."' },
    { type: 'mc', local: true, q: 'Texto A: Verdadero, falso o no se dice: "El estacionamiento será gratis siempre."', options: ['Falso', 'Verdadero', 'No se dice'], answer: 0, explain: '"free for the first month".' },
    { type: 'mc', local: true, q: 'Texto A: Verdadero, falso o no se dice: "El nuevo edificio tiene cafetería."', options: ['No se dice', 'Verdadero', 'Falso'], answer: 0, explain: 'No se menciona.' },
    { type: 'mc', local: true, q: 'Texto B: ¿Cuál es la actitud general de Tom?', options: ['Positiva, con una queja', 'Muy negativa', 'Indiferente'], answer: 0, explain: '4 estrellas y "I\'d definitely recommend it".' },
    { type: 'mc', local: true, q: 'Texto B: ¿Qué consejo da Tom?', options: ['Llevar tapones para los oídos.', 'Reservar un tour caro.', 'Evitar la plaza principal.'], answer: 0, explain: '"especially if you bring earplugs".' },
    { type: 'mc', local: true, q: 'Texto C: ¿Qué opina el autor?', options: ['Los beneficios son mayores que los problemas.', 'Hay que prohibir todos los carros ya.', 'Las calles peatonales atraen menos visitantes.'], answer: 0, explain: '"In my view, the benefits are greater".' },
    { type: 'mc', local: true, q: 'Texto C: Según el autor, la prohibición solo funciona si…', options: ['el transporte público es barato y confiable', 'las tiendas cierran', 'hay más estacionamiento'], answer: 0, explain: '"only works if public transport is cheap and reliable".' },
    { type: 'fill', q: 'The ___ were friendly. (personal)', answers: ['staff'], explain: 'staff.' },
    { type: 'fill', q: 'Public transport must be cheap and ___ . (confiable)', answers: ['reliable'], explain: 'reliable.' },
    { type: 'translate', dir: 'es-en', q: 'Por favor, llévense sus objetos personales.', answers: ['Please take your personal items', 'Please take your personal items home', 'Please take your personal belongings'], explain: 'personal items.' }
  ],
  summary: {
    rules: ['Identifica tipo y propósito del texto.', 'Idea principal antes que detalles; busca evidencia.', 'Distingue la opinión del autor de la de otros.'],
    avoid: ['Responder con tu conocimiento.', 'Ignorar los contrastes (although, however, still).', 'Confundir "falso" con "no se dice".'],
    remember: 'Cada respuesta tiene su evidencia en el texto.'
  },
  sources: [
    { name: 'Wikipedia — Reading comprehension', url: 'https://en.wikipedia.org/wiki/Reading_comprehension' },
    { name: 'Wikipedia — Topic sentence', url: 'https://en.wikipedia.org/wiki/Topic_sentence' }
  ],
  verification: 'Textos originales escritos para la unidad; lugares, empresas y personas ficticios (el texto de opinión expresa la postura de un autor ficticio, sin datos presentados como hechos). Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
