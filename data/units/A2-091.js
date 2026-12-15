export default {
  id: 'A2-091',
  objective: 'Leer y comprender textos A2 más largos (un aviso, un blog de viaje y un artículo breve de opinión) usando estrategias: seguir referencias (it, they, this), usar conectores para entender la lógica y distinguir hechos de opiniones.',
  learn: [
    'Repaso A1: anticipar, skimming, scanning y deducir palabras por el contexto.',
    'Referencias: it, they, this, there, him reemplazan palabras ya dichas; busca a qué se refieren.',
    'Conectores como mapa: because (causa), so (consecuencia), but / however (contraste), first / then (orden).',
    'Hecho vs. opinión: "The museum opens at 9" (hecho) / "I think it\'s the best museum" (opinión).'
  ],
  realLife: 'Para leer correos de trabajo, avisos de tu edificio o tu banco, reseñas de viajeros y artículos sencillos en internet sin traducir palabra por palabra.',
  prereq: ['A1-091 Reading A1', 'A2-079 Writing Linked Paragraphs', 'A2-019 Writing: A Short Story'],
  sections: [
    { type: 'text', title: '1. Estrategias A2', html: `
<table class="t"><tr><th>Estrategia</th><th>Cómo</th><th>Ejemplo</th></tr>
<tr><td><b>Seguir referencias</b></td><td>Cuando veas <i>it, they, this, there, her</i>, vuelve atrás y busca la palabra que reemplaza.</td><td>"We visited the castle. <b>It</b> was built in 1500." → it = the castle</td></tr>
<tr><td><b>Leer conectores</b></td><td>Te dicen qué viene: una causa, un contraste, una consecuencia.</td><td>"…<b>but</b>…" → viene algo opuesto</td></tr>
<tr><td><b>Hecho u opinión</b></td><td>Las opiniones llevan <i>I think, in my opinion, best, amazing, should</i>.</td><td>"You <b>should</b> go" = opinión</td></tr>
<tr><td><b>Verdadero / Falso / No se dice</b></td><td>Si el texto no lo menciona, es "no se dice", aunque sea lógico.</td><td>¡No uses tu conocimiento, usa el texto!</td></tr></table>` },
    { type: 'text', title: '2. Texto A — Un aviso del edificio', html: `
<div class="card inner"><p><b>NOTICE TO ALL RESIDENTS</b></p>
<p>Dear residents,</p>
<p>There will be no water on Thursday, March 14th, from 9 a.m. to 4 p.m., because workers are going to repair the main pipe. Please store some water the night before.</p>
<p>The elevator will also be out of service on the same day, so please use the stairs. If you need help with heavy bags, contact the front desk.</p>
<p>We are sorry for any inconvenience.<br>— Building Management</p></div>` },
    { type: 'text', title: '3. Texto B — Un blog de viaje', html: `
<div class="card inner"><p><b>Three Days in Huaraz</b> · posted by Lucía M.</p>
<p>Last month, my sister and I spent three days in Huaraz, a city in the Andes. We took a night bus from Lima. It was cheap, but we didn't sleep much!</p>
<p>On the first day, we walked around the city to get used to the altitude. I had a terrible headache, so we went to bed early. The next day, we hiked to Lake 69. It took us five hours, and it was really hard. However, when we saw the lake, we forgot about everything. It was the most beautiful blue I have ever seen.</p>
<p>On our last day, we rested and tried the local food. My advice: drink a lot of water and don't plan a long hike on your first day.</p></div>
<p><small>Texto escrito para esta unidad; la autora del blog es un personaje ficticio.</small></p>` },
    { type: 'text', title: '4. Texto C — Un artículo breve de opinión', html: `
<div class="card inner"><p><b>Why Everyone Should Learn to Cook</b></p>
<p>Many young people today don't know how to cook. They order food on apps or eat at fast-food restaurants because it is quick and easy. However, learning to cook has many advantages.</p>
<p>First, cooking at home is cheaper. A homemade meal usually costs much less than a restaurant meal. Second, it is healthier, because you know exactly what is in your food. Finally, cooking can be fun and relaxing, especially with friends or family.</p>
<p>In my opinion, schools should teach basic cooking. It is a skill that we use every day for the rest of our lives.</p></div>` },
    { type: 'vocab', title: '5. Vocabulario de los textos', items: [
      { en: 'notice', es: 'aviso', sounds: 'NÓU-tis', ipa: 'ˈnoʊtəs', ex: 'There is a notice on the door.', exEs: 'Hay un aviso en la puerta.', notes: '' },
      { en: 'resident', es: 'residente, vecino', sounds: 'RÉ-zi-dent', ipa: 'ˈrɛzədənt', ex: 'All residents must read this.', exEs: 'Todos los residentes deben leer esto.', notes: '' },
      { en: 'pipe', es: 'tubería', sounds: 'PÁIP', ipa: 'ˈpaɪp', ex: 'They are repairing a pipe.', exEs: 'Están reparando una tubería.', notes: '' },
      { en: 'out of service', es: 'fuera de servicio', sounds: 'áut ov SÉR-vis', ipa: 'ˈaʊt əv ˈsɜrvəs', ex: 'The elevator is out of service.', exEs: 'El ascensor está fuera de servicio.', notes: '' },
      { en: 'inconvenience', es: 'molestia', sounds: 'in-kon-VÍI-niens', ipa: 'ˌɪnkənˈvinjəns', ex: 'Sorry for any inconvenience.', exEs: 'Disculpe las molestias.', notes: 'Fórmula de avisos.' },
      { en: 'get used to', es: 'acostumbrarse a', sounds: 'guet IÚST tu', ipa: 'ˈɡɛt ˈjust tə', ex: 'We needed to get used to the altitude.', exEs: 'Necesitábamos acostumbrarnos a la altura.', notes: '' },
      { en: 'altitude', es: 'altura (altitud)', sounds: 'ÆL-ti-tud', ipa: 'ˈæltəˌtud', ex: 'Huaraz is at a high altitude.', exEs: 'Huaraz está a gran altura.', notes: '' },
      { en: 'hike', es: 'caminata; caminar (montaña)', sounds: 'JÁIK', ipa: 'ˈhaɪk', ex: 'The hike took five hours.', exEs: 'La caminata tomó cinco horas.', notes: '' },
      { en: 'advice', es: 'consejo(s)', sounds: 'ad-VÁIS', ipa: 'ədˈvaɪs', ex: 'My advice: drink water.', exEs: 'Mi consejo: toma agua.', notes: 'Incontable.' },
      { en: 'advantage', es: 'ventaja', sounds: 'ad-VÆN-tich', ipa: 'ədˈvæntɪdʒ', ex: 'Cooking has many advantages.', exEs: 'Cocinar tiene muchas ventajas.', notes: '' },
      { en: 'homemade', es: 'casero', sounds: 'JÓUM-meid', ipa: 'ˌhoʊmˈmeɪd', ex: 'A homemade meal is cheaper.', exEs: 'Una comida casera es más barata.', notes: '' },
      { en: 'skill', es: 'habilidad', sounds: 'SKÍL', ipa: 'ˈskɪl', ex: 'Cooking is a useful skill.', exEs: 'Cocinar es una habilidad útil.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Lee las preguntas primero', d: 'En un examen, lee primero las preguntas. Así sabes qué buscar (scanning) y no pierdes tiempo.' },
      { t: 'Avisos formales', d: 'Los avisos usan fórmulas fijas: "Dear residents", "Please…", "We are sorry for any inconvenience". Reconocerlas te ahorra tiempo.' },
      { t: 'Las palabras de opinión', d: 'Should, best, most beautiful, in my opinion, I think… Cuando las ves, sabes que el autor opina, no informa.' },
      { t: 'Una lectura al día', d: 'Leer 10 minutos diarios algo fácil y que te interese (recetas, noticias simples, blogs) mejora tu vocabulario más que una hora a la semana.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: hablando de lo que leíste', lines: [
      { who: 'Friend', en: 'Did you read the notice in the elevator?', es: '¿Leíste el aviso en el ascensor?' },
      { who: 'You', en: "Yes. There's no water on Thursday, from nine to four.", es: 'Sí. El jueves no hay agua, de nueve a cuatro.' },
      { who: 'Friend', en: 'Why?', es: '¿Por qué?' },
      { who: 'You', en: "Because they're going to repair a pipe. And the elevator will be out of service too.", es: 'Porque van a reparar una tubería. Y el ascensor también estará fuera de servicio.' },
      { who: 'Friend', en: "Oh no! I live on the eighth floor!", es: '¡Ay no! ¡Vivo en el octavo piso!' },
      { who: 'You', en: "Well, it's good exercise. My advice: store some water tonight.", es: 'Bueno, es buen ejercicio. Mi consejo: guarda agua esta noche.' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Texto A: ¿Por qué no habrá agua el jueves?', options: ['Porque van a limpiar el edificio.', 'Porque van a reparar la tubería principal.', 'Porque no pagaron el agua.'], answer: 1, explain: '"because workers are going to repair the main pipe".' },
    { type: 'mc', local: true, q: 'Texto A: ¿Qué deben hacer los residentes la noche anterior?', options: ['Usar las escaleras.', 'Guardar agua.', 'Llamar a recepción.'], answer: 1, explain: '"Please store some water the night before."' },
    { type: 'mc', local: true, q: 'Texto B: En "It was cheap, but we didn\'t sleep much", "It" se refiere a…', options: ['la ciudad', 'el bus nocturno', 'el lago'], answer: 1, explain: 'Referencia: the night bus.' },
    { type: 'mc', local: true, q: 'Texto B: ¿Por qué se acostaron temprano el primer día?', options: ['Porque la autora tenía dolor de cabeza.', 'Porque llovía.', 'Porque iban a ir al lago a las 4 a.m.'], answer: 0, explain: '"I had a terrible headache, so we went to bed early."' },
    { type: 'mc', local: true, q: 'Texto C: "Many young people don\'t know how to cook." ¿Hecho u opinión del texto?', options: ['Se presenta como hecho.', 'Es la opinión final del autor.'], answer: 0, explain: 'La opinión está en "In my opinion…".' },
    { type: 'mc', q: 'En una lectura, "I think it\'s the best restaurant in town" es…', options: ['un hecho', 'una opinión'], answer: 1, explain: 'I think + best = opinión.' },
    { type: 'match', pairs: [['notice', 'aviso'], ['out of service', 'fuera de servicio'], ['advice', 'consejo'], ['skill', 'habilidad']], explain: 'Vocabulario.' },
    { type: 'fill', q: 'Sorry for any ___ . (molestias)', answers: ['inconvenience'], explain: 'Fórmula de aviso.' },
    { type: 'fill', q: 'We needed to get ___ to the altitude. (acostumbrarnos)', answers: ['used'], explain: 'get used to.' },
    { type: 'translate', dir: 'en-es', q: 'The elevator will be out of service.', answers: ['El ascensor estará fuera de servicio', 'El ascensor va a estar fuera de servicio', 'El elevador estará fuera de servicio'], explain: 'will be = estará.' }
  ],
  test: [
    { type: 'mc', local: true, q: 'Texto A: ¿A qué hora vuelve el agua?', options: ['9 a.m.', '4 p.m.', 'A la noche siguiente.'], answer: 1, explain: '"from 9 a.m. to 4 p.m."' },
    { type: 'mc', local: true, q: 'Texto A: Si tienes bolsas pesadas, debes…', options: ['usar el ascensor', 'contactar a recepción', 'esperar al viernes'], answer: 1, explain: '"contact the front desk".' },
    { type: 'mc', local: true, q: 'Texto B: ¿Cuánto tomó la caminata a la Laguna 69?', options: ['tres horas', 'cinco horas', 'tres días'], answer: 1, explain: '"It took us five hours".' },
    { type: 'mc', local: true, q: 'Texto B: Verdadero, falso o no se dice: "Lucía viajó con su hermana."', options: ['Verdadero', 'Falso', 'No se dice'], answer: 0, explain: '"my sister and I".' },
    { type: 'mc', local: true, q: 'Texto B: Verdadero, falso o no se dice: "El bus nocturno era cómodo."', options: ['Verdadero', 'Falso', 'No se dice'], answer: 2, explain: 'Solo dice que era barato y que no durmieron mucho.' },
    { type: 'mc', local: true, q: 'Texto C: ¿Cuántas ventajas de cocinar menciona el autor?', options: ['dos', 'tres', 'cuatro'], answer: 1, explain: 'First, Second, Finally.' },
    { type: 'mc', local: true, q: 'Texto C: ¿Qué propone el autor?', options: ['Prohibir las apps de comida.', 'Que las escuelas enseñen a cocinar.', 'Comer siempre en restaurantes.'], answer: 1, explain: '"schools should teach basic cooking".' },
    { type: 'mc', q: 'El conector "However" anuncia…', options: ['una causa', 'un contraste', 'un ejemplo'], answer: 1, explain: 'However = sin embargo.' },
    { type: 'fill', q: 'A ___ meal usually costs less than a restaurant meal. (casera)', answers: ['homemade'], explain: 'homemade.' },
    { type: 'translate', dir: 'en-es', q: 'My advice: drink a lot of water.', answers: ['Mi consejo: toma mucha agua', 'Mi consejo: bebe mucha agua', 'Mi consejo: tomen mucha agua', 'Mi consejo es tomar mucha agua'], explain: 'advice = consejo.' }
  ],
  summary: {
    rules: ['Anticipa, haz skimming y scanning (A1).', 'Sigue las referencias: it, they, this, there.', 'Usa los conectores como mapa del texto.', 'Distingue hecho, opinión y "no se dice".'],
    avoid: ['Traducir palabra por palabra.', 'Responder con tu conocimiento en vez del texto.', 'Ignorar los conectores.'],
    remember: 'Lee las preguntas primero; luego busca en el texto.'
  },
  sources: [
    { name: 'Council of Europe — CEFR descriptors (reading)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors' },
    { name: 'Wikipedia — Huaraz', url: 'https://en.wikipedia.org/wiki/Huaraz' }
  ],
  verification: 'Textos originales escritos para la unidad y calibrados al nivel A2 del MCER (textos breves y sencillos sobre temas cotidianos). Datos de Huaraz (ciudad andina, caminata a la Laguna 69, efectos de la altura) son de conocimiento general; ver la fuente. Personajes ficticios.'
};
