export default {
  id: 'B2-026',
  objective: 'Decidir cuándo citar textualmente y cuándo reportar, y puntuar bien las citas en inglés (comillas, comas, mayúsculas, verbos introductorios).',
  learn: [
    'Cita directa ("…"): palabras exactas, con comillas. Reporte: tus palabras, sin comillas, con cambios de tiempo y pronombres.',
    'Cita cuando las palabras exactas importan: frases memorables, declaraciones polémicas, definiciones o pruebas.',
    'Puntuación (estilo americano): comillas dobles y coma o punto dentro: "I\'m tired," she said.',
    'Verbos para citar: said, asked, replied, added, explained, shouted, whispered. En narrativa: "Wait!" shouted Tom.'
  ],
  realLife: 'Para escribir trabajos con citas, contar historias con diálogos, redactar noticias y entender textos literarios.',
  prereq: ['B2-025 Summarizing What Someone Said', 'B1-041 Reported Statements', 'B1-043 Say or Tell?'],
  sections: [
    { type: 'grammar', title: '1. Citar o reportar', html: `
<table class="t"><tr><th>Cita directa</th><th>Reporte (estilo indirecto)</th></tr>
<tr><td><i>The coach said, "We will win this game."</i></td><td><i>The coach said (that) they would win the game.</i></td></tr>
<tr><td>Palabras exactas, entre comillas</td><td>Tus palabras: cambian tiempos, pronombres y referencias</td></tr>
<tr><td>Más vivo, más fiel</td><td>Más corto, se integra mejor en el texto</td></tr></table>
<div class="card inner"><p><b>¿Cuándo citar?</b> Cuando la forma exacta importa (una frase famosa, una promesa, una acusación, una definición). Si solo importa la idea, reporta o resume.</p></div>` },
    { type: 'grammar', title: '2. Puntuación de citas', html: `
<table class="t"><tr><th>Caso</th><th>Ejemplo (estilo americano)</th></tr>
<tr><td>Verbo antes</td><td><i>She said, "I'm tired."</i></td></tr>
<tr><td>Verbo después</td><td><i>"I'm tired," she said.</i> (coma dentro, no punto)</td></tr>
<tr><td>Verbo en medio</td><td><i>"I'm tired," she said, "and I want to go home."</i></td></tr>
<tr><td>Pregunta / exclamación</td><td><i>"Are you OK?" he asked.</i> · <i>"Stop!" she shouted.</i></td></tr>
<tr><td>Cita dentro de cita</td><td><i>He said, "She told me 'no' twice."</i></td></tr></table>
<div class="card inner"><p>En español usamos «» o rayas (—) en diálogos; en inglés se usan <b>comillas</b> "…". En el Reino Unido son frecuentes las comillas simples '…' y la coma o el punto pueden quedar fuera si no pertenecen a la cita.</p>
<p>En narrativa, con nombre propio se puede invertir: <i>"Wait!" <b>shouted Tom</b>.</i> Con pronombre no: <i>"Wait!" <b>he shouted</b>.</i></p></div>` },
    { type: 'vocab', title: '3. Verbos y términos para citar', items: [
      { en: 'quote', es: 'citar; cita', sounds: 'KUÓUT', ipa: 'ˈkwoʊt', ex: 'Can I quote you on that?', exEs: '¿Puedo citarte en eso?', notes: '' },
      { en: 'quotation marks', es: 'comillas', sounds: 'kuou-TÉI-shon marks', ipa: 'kwoʊˈteɪʃən ˌmɑrks', ex: 'Put the title in quotation marks.', exEs: 'Pon el título entre comillas.', notes: 'También quotes o inverted commas (BrE).' },
      { en: 'reply', es: 'responder', sounds: 'ri-PLÁI', ipa: 'rɪˈplaɪ', ex: '"Not yet," she replied.', exEs: '—Todavía no —respondió.', notes: '' },
      { en: 'whisper', es: 'susurrar', sounds: 'UÍS-per', ipa: 'ˈwɪspər', ex: '"Be quiet," he whispered.', exEs: '—Silencio —susurró.', notes: '' },
      { en: 'shout', es: 'gritar', sounds: 'SHÁUT', ipa: 'ˈʃaʊt', ex: '"Help!" she shouted.', exEs: '—¡Ayuda! —gritó.', notes: '' },
      { en: 'exact words', es: 'palabras exactas', sounds: 'ig-SÁKT UÉRDZ', ipa: 'ɪɡˈzækt ˈwərdz', ex: 'Those were his exact words.', exEs: 'Esas fueron sus palabras exactas.', notes: '' },
      { en: 'paraphrase', es: 'parafrasear', sounds: 'PÁ-ra-freiz', ipa: 'ˈpærəˌfreɪz', ex: 'Paraphrase the text in your own words.', exEs: 'Parafrasea el texto con tus palabras.', notes: '' },
      { en: 'out of context', es: 'fuera de contexto', sounds: 'aut ov KÓN-tekst', ipa: 'ˈaʊt əv ˈkɑnˌtɛkst', ex: 'His words were taken out of context.', exEs: 'Sus palabras se sacaron de contexto.', notes: '' },
      { en: 'statement', es: 'declaración', sounds: 'STÉIT-ment', ipa: 'ˈsteɪtmənt', ex: 'The minister made a statement.', exEs: 'El ministro hizo una declaración.', notes: '' },
      { en: 'air quotes', es: 'comillas con los dedos', sounds: 'ÉR kuouts', ipa: 'ˈɛr ˌkwoʊts', ex: 'He made air quotes when he said "expert".', exEs: 'Hizo comillas con los dedos al decir "experto".', notes: 'Indican ironía.' },
      { en: 'misquote', es: 'citar mal', sounds: 'mis-KUÓUT', ipa: 'mɪsˈkwoʊt', ex: 'The newspaper misquoted her.', exEs: 'El periódico la citó mal.', notes: '' },
      { en: 'verbatim', es: 'textualmente, palabra por palabra', sounds: 'ver-BÉI-tim', ipa: 'vərˈbeɪtəm', ex: 'He repeated it verbatim.', exEs: 'Lo repitió palabra por palabra.', notes: '' }
    ] },
    { type: 'pron', title: '4. Leer citas en voz alta', html: `<p>Al leer un diálogo, cambia ligeramente el tono para la cita y vuelve a un tono neutro para <i>she said</i>, que se dice más bajo y rápido: <i>"I'm <b>TIRED</b>," she said.</i> <i>quote</i> /ˈkwoʊt/ empieza con /kw/, como "kuóut".</p>`,
      items: [{ en: '"I\'m tired," she said.', ipa: 'aɪm ˈtaɪərd ʃi ˈsɛd' }, { en: '"Are you OK?" he asked.', ipa: 'ər ju oʊˈkeɪ hi ˈæskt' }, { en: 'quotation marks', ipa: 'kwoʊˈteɪʃən ˌmɑrks' }, { en: 'verbatim', ipa: 'vərˈbeɪtəm' }] },
    { type: 'secrets', items: [
      { t: '"Quote, unquote" al hablar', d: 'Al hablar, algunos dicen "quote… unquote" (o "quote-unquote") para indicar que repiten palabras exactas o para tomar distancia irónica, como las comillas con los dedos.' },
      { t: 'Cuidado con el contexto', d: 'Una cita cortada puede cambiar totalmente el sentido. Por eso, al citar en trabajos, se indica la fuente y se evita "out of context".' },
      { t: 'Citar no reemplaza pensar', d: 'En ensayos, una cita debe ir seguida de tu explicación. Un texto con demasiadas citas parece un collage, no un argumento.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: corrigiendo un ensayo', lines: [
      { who: 'Teacher', en: "Your essay has too many long quotes.", es: 'Tu ensayo tiene demasiadas citas largas.' },
      { who: 'Mateo', en: "But I wanted to use the author's exact words.", es: 'Pero quería usar las palabras exactas del autor.' },
      { who: 'Teacher', en: "Quote only the key sentence. For the rest, paraphrase it in your own words.", es: 'Cita solo la oración clave. Para lo demás, parafraséalo con tus palabras.' },
      { who: 'Mateo', en: "OK. And is the punctuation right here: \"It is not enough\". the author says?", es: 'De acuerdo. ¿Y la puntuación está bien aquí: "It is not enough". the author says?' },
      { who: 'Teacher', en: "Not quite. Use a comma inside the quotation marks: \"It is not enough,\" the author says.", es: 'No del todo. Usa una coma dentro de las comillas: "It is not enough," the author says.' },
      { who: 'Mateo', en: "Got it. Comma inside, then the verb.", es: 'Entendido. Coma dentro, luego el verbo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál está bien puntuada (estilo americano)?', options: ['"I\'m tired," she said.', '"I\'m tired." she said.', '"I\'m tired", She said.'], answer: 0, explain: 'Coma dentro, minúscula en she.' },
    { type: 'mc', q: '¿Cuándo conviene una cita directa?', options: ['Cuando las palabras exactas importan (una promesa, una frase famosa).', 'Siempre, para todo lo que alguien dijo.', 'Nunca en trabajos académicos.'], answer: 0, explain: 'La forma exacta importa.' },
    { type: 'mc', q: '"Wait!" ___ .', options: ['shouted Tom', 'shouted he', 'he did shout'], answer: 0, explain: 'Inversión solo con nombre, no con pronombre.' },
    { type: 'fill', q: 'Put the title in quotation ___ .', answers: ['marks'], explain: 'quotation marks.' },
    { type: 'fill', q: '"Be quiet," he ___ . (susurró)', answers: ['whispered'], explain: 'whisper.' },
    { type: 'fill', q: 'His words were taken out of ___ .', answers: ['context'], explain: 'out of context.' },
    { type: 'match', pairs: [['paraphrase', 'parafrasear'], ['verbatim', 'palabra por palabra'], ['misquote', 'citar mal'], ['statement', 'declaración']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Pasa a estilo indirecto: She said, "I will call you tomorrow."', answers: ['She said that she would call me the next day.', 'She said she would call me the next day.', 'She said that she would call me the following day.', 'She said she would call me the following day.', 'She said that she would call me tomorrow.', 'She said she would call me tomorrow.'], explain: 'will → would; tomorrow → the next day (si ya pasó).' },
    { type: 'translate', dir: 'es-en', q: '—¿Estás bien? —preguntó.', answers: ['"Are you OK?" he asked.', '"Are you OK?" she asked.', '"Are you okay?" he asked.', '"Are you okay?" she asked.', '"Are you all right?" he asked.', '"Are you all right?" she asked.', 'Are you OK? he asked', 'Are you OK? she asked', 'Are you okay? she asked', 'Are you okay? he asked'], explain: 'Comillas en vez de rayas.' },
    { type: 'speak', say: '"I am tired," she said, "and I want to go home."', es: 'Cambia el tono en la cita.' },
    { type: 'write', q: 'Escribe un mini diálogo de 4 líneas (una discusión sobre qué película ver) con puntuación correcta: usa said, asked, replied y una inversión con nombre propio.', model: '"What do you want to watch?" asked Laura.\n"Something funny," I replied.\n"Not another comedy," she said. "Let\'s watch a mystery."\n"Fine," I said, "but I choose the snacks."', checklist: ['Comillas dobles', 'Coma dentro de las comillas', 'Una inversión con nombre (asked Laura)', 'Verbos variados'] }
  ],
  test: [
    { type: 'mc', q: '"Are you coming?" ___ asked.', options: ['she', 'She', ', she'], answer: 0, explain: 'Tras ? dentro de la cita, minúscula.' },
    { type: 'mc', q: 'En inglés, los diálogos de una novela se marcan con…', options: ['comillas', 'rayas (—) como en español', 'paréntesis'], answer: 0, explain: 'Quotation marks.' },
    { type: 'mc', q: '¿Cuál es más adecuado para integrar una idea larga en tu ensayo?', options: ['Parafrasearla y citar solo la frase clave.', 'Copiar dos párrafos entre comillas.', 'Copiarla sin comillas.'], answer: 0, explain: 'Parafrasea + cita breve.' },
    { type: 'mc', q: 'Las comillas con los dedos (air quotes) suelen indicar…', options: ['ironía o distancia', 'una pregunta', 'un número'], answer: 0, explain: 'Ironía.' },
    { type: 'listen', say: '"Not yet," she replied.', options: ['"Not yet," she replied.', '"Not yet," she repeated.', '"Not yet," he replied.'], answer: 0, explain: 'she replied.' },
    { type: 'fill', q: 'Those were his ___ words. (exactas)', answers: ['exact'], explain: 'exact words.' },
    { type: 'fill', q: 'The newspaper ___ her. (citó mal)', answers: ['misquoted'], explain: 'misquote.' },
    { type: 'fix', q: 'Corrige la puntuación: "Help!", she shouted.', answers: ['"Help!" she shouted.'], explain: 'Sin coma tras el signo de exclamación.' },
    { type: 'translate', dir: 'es-en', q: 'Parafrasea el texto con tus propias palabras.', answers: ['Paraphrase the text in your own words'], explain: 'paraphrase.' },
    { type: 'order', words: ['you', 'Can', 'I', 'quote', 'that', 'on'], answer: 'Can I quote you on that', explain: 'quote someone on something.' }
  ],
  summary: {
    rules: ['Cita = palabras exactas entre comillas; reporte = tus palabras.', '"…," she said. (coma dentro, estilo americano)', 'Inversión solo con nombre: "…," said Ana.'],
    avoid: ['Punto antes de she said.', 'Rayas de diálogo en inglés.', 'Citar todo en vez de parafrasear.'],
    remember: 'Cita lo que importa palabra por palabra; reporta el resto.'
  },
  sources: [
    { name: 'Wikipedia — Quotation marks in English', url: 'https://en.wikipedia.org/wiki/Quotation_marks_in_English' },
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' }
  ],
  verification: 'Comillas dobles y puntuación dentro (EE. UU.), comillas simples y puntuación lógica (Reino Unido) y las comillas con los dedos revisadas con el artículo sobre comillas en inglés; contraste estilo directo/indirecto con el artículo correspondiente. "Quote, unquote" y la inversión "said Tom" siguen el uso estándar (no verificados con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
