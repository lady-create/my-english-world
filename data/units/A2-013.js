export default {
  id: 'A2-013',
  objective: 'Ordenar los hechos de un relato con secuenciadores: first, then, next, after that, later, finally, in the end, y expresiones como after + -ing / before + -ing.',
  learn: ['first / first of all, then / next / after that, finally / in the end.', 'Puntuación: coma tras el secuenciador al principio.', 'finally vs in the end vs at the end.', 'after/before + sustantivo o -ing.'],
  realLife: 'Contar tu día, explicar cómo llegaste a un lugar o resumir un viaje de forma clara y ordenada.',
  prereq: ['A2-012 When and While'],
  sections: [
    { type: 'grammar', title: '1. Los secuenciadores', html: `
<table><tr><th>Momento</th><th>Inglés</th><th>Español</th></tr>
<tr><td>Inicio</td><td><b>First</b>, / <b>First of all</b>,</td><td>Primero, / En primer lugar,</td></tr>
<tr><td>Continuación</td><td><b>Then</b> / <b>Next</b>, / <b>After that</b>, / <b>Later</b>,</td><td>Luego / Después / Más tarde</td></tr>
<tr><td>Final</td><td><b>Finally</b>, / <b>In the end</b>,</td><td>Finalmente / Al final</td></tr></table>
<p>Ejemplo: <i><b>First</b>, I had breakfast. <b>Then</b> I took the bus. <b>After that</b>, I worked until five. <b>Finally</b>, I went home.</i></p>
<p>Coma: se suele poner después del secuenciador al inicio (First, After that, Finally,); tras <i>then</i> es opcional.</p>` },
    { type: 'grammar', title: '2. finally, in the end, at the end', html: `
<ul><li><b>finally</b>: último paso de una lista o "por fin" tras esperar: <i>Finally, the bus arrived.</i></li>
<li><b>in the end</b>: al final, como resultado (a veces tras cambios o problemas): <i>In the end, we stayed at home.</i></li>
<li><b>at the end of</b> + algo: en la parte final de algo concreto: <i>at the end of the movie</i>.</li></ul>
<p><b>after / before</b> + sustantivo o -ing: <i>After dinner, we watched TV. / Before leaving, I closed the windows.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'first of all', es: 'en primer lugar', sounds: 'ferst av OL', ipa: 'ˈfərst əv ˈɔl', ex: 'First of all, we bought the tickets.', exEs: 'En primer lugar, compramos las entradas.', notes: '' },
      { en: 'after that', es: 'después de eso', sounds: 'ÆF-ter dæt', ipa: 'ˈæftər ˌðæt', ex: 'After that, we had lunch.', exEs: 'Después de eso, almorzamos.', notes: 'No se dice "after" solo como adverbio al inicio.' },
      { en: 'later', es: 'más tarde', sounds: 'LÉI-ter', ipa: 'ˈleɪt̬ər', ex: 'Later, we went to a café.', exEs: 'Más tarde, fuimos a un café.', notes: 't suave americana.' },
      { en: 'finally', es: 'finalmente, por fin', sounds: 'FÁI-na-li', ipa: 'ˈfaɪnəli', ex: 'Finally, we got home.', exEs: 'Por fin llegamos a casa.', notes: '' },
      { en: 'in the end', es: 'al final', sounds: 'in di END', ipa: 'ɪn ði ˈɛnd', ex: 'In the end, it was a great day.', exEs: 'Al final, fue un gran día.', notes: 'the suena /ði/ ante vocal.' }
    ] },
    { type: 'secrets', items: [
      { t: '"After" no va solo', d: 'Hispanohablantes dicen "After, I went home" calcando "Después, fui a casa". Lo natural es "After that," o "Then" o "Afterward(s),".' },
      { t: 'No abuses de "and then"', d: 'Un relato con "and then… and then… and then" suena infantil. Alterna then, after that, later y next.' }
    ] },
    { type: 'text', title: '4. Modelo', html: `<div class="card inner"><p>Last Saturday was a busy day. <b>First</b>, I cleaned my room. <b>Then</b> I went to the supermarket with my mom. <b>After that</b>, we cooked lunch for the whole family. <b>Later</b>, my cousins came and we played cards. <b>In the end</b>, everybody stayed for dinner!</p></div>` }
  ],
  practice: [
    { type: 'mc', q: 'Para empezar una secuencia:', options: ['Finally,', 'First,', 'After that,'], answer: 1, explain: 'First.' },
    { type: 'mc', q: '¿Cuál es natural?', options: ['After, we went home.', 'After that, we went home.'], answer: 1, explain: 'After that.' },
    { type: 'fill', q: '___ dinner, we watched a movie. (después de)', answers: ['After'], explain: 'After + sustantivo.' },
    { type: 'fill', q: 'We waited for an hour. ___, the bus arrived. (por fin)', answers: ['Finally'], explain: 'Finally.' },
    { type: 'mc', q: '"al final de la película"', options: ['in the end of the movie', 'at the end of the movie'], answer: 1, explain: 'at the end of.' },
    { type: 'order', words: ['that', 'After', 'we', 'lunch', 'had'], answer: 'After that we had lunch', explain: 'After that + oración.' },
    { type: 'write', q: 'Cuenta tu día de ayer en 5–6 oraciones usando First, Then, After that, Later y Finally.', model: 'Yesterday was a normal day. First, I had breakfast at seven. Then I took the bus to work. After that, I had a meeting. Later, I had lunch with a friend. Finally, I went home and watched a series.', checklist: ['¿Usaste al menos 4 secuenciadores?', '¿Todos los verbos en pasado?', '¿Coma tras First, After that, Finally?'] }
  ],
  test: [
    { type: 'mc', q: 'Último paso de una lista:', options: ['Finally,', 'First,', 'Then'], answer: 0, explain: 'Finally.' },
    { type: 'mc', q: '"Al final (como resultado), nos quedamos en casa."', options: ['At the end, we stayed home.', 'In the end, we stayed home.'], answer: 1, explain: 'In the end.' },
    { type: 'mc', q: '¿Cuál NO es un secuenciador?', options: ['Then', 'Next', 'Because'], answer: 2, explain: 'because = causa.' },
    { type: 'fill', q: '___ leaving, I turned off the lights. (antes de)', answers: ['Before'], explain: 'Before + -ing.' },
    { type: 'fill', q: 'First, I washed the dishes. ___ I cleaned the kitchen. (luego)', answers: ['Then', 'Next'], explain: 'Then / Next.' },
    { type: 'fill', q: 'We left at the ___ of the concert.', answers: ['end'], explain: 'at the end of.' },
    { type: 'fix', q: 'Corrige: "After, I went to bed."', answers: ['After that, I went to bed', 'After that I went to bed', 'Then I went to bed', 'Afterward, I went to bed', 'Afterwards, I went to bed'], explain: 'After that / Then.' },
    { type: 'fix', q: 'Corrige: "After eat, we walked."', answers: ['After eating, we walked', 'After eating we walked', 'After we ate, we walked'], explain: 'after + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Más tarde, fuimos a un café.', answers: ['Later, we went to a café', 'Later we went to a café', 'Later, we went to a cafe', 'Later we went to a cafe'], explain: 'Later.' },
    { type: 'listen', say: 'In the end, it was a great day.', options: ['In the end, it was a great day.', 'At the end, it was a great day.'], answer: 0, explain: 'In the end.' }
  ],
  summary: { rules: ['First → Then/Next/After that/Later → Finally/In the end.', 'after/before + sustantivo o -ing.'], avoid: ['"After," solo al inicio.', 'Repetir and then.'], remember: 'at the end OF algo; in the end = al final.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Uso estándar de secuenciadores; la distinción finally / in the end / at the end es la que dan las gramáticas de referencia habituales, pero no se contrastó una fuente concreta en esta sesión. IPA según la clave de Oxford.'
};
