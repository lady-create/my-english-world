export default {
  id: 'B2-025',
  objective: 'Resumir lo que alguien dijo (una charla, una reunión, un mensaje largo) con verbos de reporte, conectores y frases de síntesis, sin repetir palabra por palabra.',
  learn: [
    'Frases para empezar: Basically, she said that… / The main point was that… / In short, …',
    'Verbos que resumen funciones: explain, mention, add, conclude, go on to (say), sum up.',
    'Secuencia: She started by -ing…, then went on to…, and finished by -ing…',
    'Elimina detalles: quédate con la idea principal, las razones clave y la conclusión.'
  ],
  realLife: 'Para contarle a un compañero lo que se dijo en una reunión a la que faltó, resumir un pódcast o una clase, o escribir actas.',
  prereq: ['B2-021 Reporting Verb Patterns', 'B2-022 Reporting Opinions', 'B1-042 Tense Backshift'],
  sections: [
    { type: 'grammar', title: '1. Estructura de un buen resumen oral', html: `
<table class="t"><tr><th>Parte</th><th>Frases útiles</th></tr>
<tr><td>Idea principal</td><td><i><b>Basically</b>, he said that… / <b>The main point was that</b>… / <b>In a nutshell</b>, …</i></td></tr>
<tr><td>Secuencia</td><td><i>She <b>started by explaining</b>… <b>then went on to</b> talk about… <b>and finished by</b> asking…</i></td></tr>
<tr><td>Detalles</td><td><i>He <b>mentioned</b> that… / She <b>added</b> that… / He <b>gave the example of</b>…</i></td></tr>
<tr><td>Conclusión</td><td><i>She <b>concluded</b> that… / <b>To sum up</b>, … / <b>In short</b>, …</i></td></tr></table>
<div class="card inner"><p><b>go on to + verbo</b> = pasar a hacer otra cosa: <i>After the introduction, she <b>went on to</b> show the results.</i><br><b>start / finish by + -ing</b>: <i>He <b>started by thanking</b> everyone.</i></p></div>` },
    { type: 'grammar', title: '2. Directo vs. resumen', html: `
<div class="card inner"><p><b>Lo que dijo la jefa:</b> <i>"Good morning, everyone. Thanks for coming. So, sales went down 10% this quarter, mainly because of the new competitor. I think we need to improve our online shop. Also, remember that the office will be closed on Friday. Any questions? No? OK, let's meet again next Monday."</i></p>
<p><b>Resumen:</b> <i>Basically, she said that sales had fallen because of the new competitor and that we need to improve the online shop. She also mentioned that the office is closed on Friday. We're meeting again next Monday.</i></p></div>
<p>Fíjate: se omiten saludos y relleno, y la información que sigue vigente puede quedarse en presente (<i>we need</i>, <i>is closed</i>).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'basically', es: 'básicamente, en resumen', sounds: 'BÉI-sik-li', ipa: 'ˈbeɪsɪkli', ex: 'Basically, he wants more time.', exEs: 'Básicamente, quiere más tiempo.', notes: '' },
      { en: 'main point', es: 'idea principal', sounds: 'mein POINT', ipa: 'ˈmeɪn ˈpɔɪnt', ex: 'The main point was the budget.', exEs: 'La idea principal fue el presupuesto.', notes: '' },
      { en: 'in a nutshell', es: 'en pocas palabras', sounds: 'in a NÁT-shel', ipa: 'ɪn ə ˈnʌtˌʃɛl', ex: 'In a nutshell, the project failed.', exEs: 'En pocas palabras, el proyecto fracasó.', notes: '' },
      { en: 'go on to', es: 'pasar a (hacer algo)', sounds: 'gou ON tu', ipa: 'ˌɡoʊ ˈɑn tu', ex: 'She went on to explain the results.', exEs: 'Pasó a explicar los resultados.', notes: '' },
      { en: 'mention', es: 'mencionar', sounds: 'MÉN-shon', ipa: 'ˈmɛnʃən', ex: 'He mentioned a new project.', exEs: 'Mencionó un proyecto nuevo.', notes: '' },
      { en: 'add', es: 'añadir', sounds: 'ÁD', ipa: 'ˈæd', ex: 'She added that it was urgent.', exEs: 'Añadió que era urgente.', notes: '' },
      { en: 'conclude', es: 'concluir', sounds: 'kon-KLÚUD', ipa: 'kənˈklud', ex: 'He concluded that we need more staff.', exEs: 'Concluyó que necesitamos más personal.', notes: '' },
      { en: 'sum up', es: 'resumir', sounds: 'sam ÁP', ipa: 'ˌsʌm ˈʌp', ex: 'To sum up, it was a good year.', exEs: 'Para resumir, fue un buen año.', notes: '' },
      { en: 'minutes', es: 'acta (de una reunión)', sounds: 'MÍ-nits', ipa: 'ˈmɪnəts', ex: 'Who is taking the minutes?', exEs: '¿Quién toma el acta?', notes: 'Siempre en plural con este sentido.' },
      { en: 'gist', es: 'idea general, lo esencial', sounds: 'YÍST', ipa: 'ˈdʒɪst', ex: 'I got the gist of the talk.', exEs: 'Entendí lo esencial de la charla.', notes: '' },
      { en: 'quarter', es: 'trimestre', sounds: 'KUÓR-ter', ipa: 'ˈkwɔrtər', ex: 'Sales fell this quarter.', exEs: 'Las ventas bajaron este trimestre.', notes: '' },
      { en: 'competitor', es: 'competidor', sounds: 'kom-PÉ-ti-ter', ipa: 'kəmˈpɛtətər', ex: 'A new competitor opened nearby.', exEs: 'Un nuevo competidor abrió cerca.', notes: '' }
    ] },
    { type: 'pron', title: '4. Ritmo del resumen', html: `<p>Al resumir oralmente, haz una pausa breve después de <i>Basically,</i> / <i>In short,</i> / <i>To sum up,</i> y pon fuerza en las palabras clave. <i>basically</i> /ˈbeɪsɪkli/ tiene tres sílabas al hablar ("BÉI-sik-li"), aunque se escribe con <i>-ally</i>.</p>`,
      items: [{ en: 'basically', ipa: 'ˈbeɪsɪkli' }, { en: 'In a nutshell, the project failed.', ipa: 'ɪn ə ˈnʌtˌʃɛl ðə ˈprɑˌdʒɛkt ˈfeɪld' }, { en: 'She went on to explain the results.', ipa: 'ʃi ˈwɛnt ˈɑn tu ɪkˈspleɪn ðə rɪˈzʌlts' }, { en: 'gist', ipa: 'ˈdʒɪst' }] },
    { type: 'secrets', items: [
      { t: 'Basically, el comodín', d: 'Los nativos dicen "basically" constantemente para empezar resúmenes. Úsalo, pero no en cada oración: suena repetitivo.' },
      { t: '"Long story short"', d: 'En conversación informal, "Long story short, …" (para no hacer el cuento largo) es perfecto para ir al grano.' },
      { t: 'Regla 1/3', d: 'Un buen resumen suele tener un tercio o menos de lo original. Si te sale igual de largo, estás repitiendo, no resumiendo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: te perdiste la reunión', lines: [
      { who: 'Andrea', en: "I missed the meeting. What did I miss?", es: 'Me perdí la reunión. ¿Qué me perdí?' },
      { who: 'Óscar', en: "Basically, the manager said that sales fell this quarter.", es: 'Básicamente, la gerente dijo que las ventas bajaron este trimestre.' },
      { who: 'Andrea', en: "Did she say why?", es: '¿Dijo por qué?' },
      { who: 'Óscar', en: "Mainly because of the new competitor. Then she went on to talk about improving the online shop.", es: 'Principalmente por el nuevo competidor. Luego pasó a hablar de mejorar la tienda en línea.' },
      { who: 'Andrea', en: "Anything else?", es: '¿Algo más?' },
      { who: 'Óscar', en: "She mentioned that the office is closed on Friday. In a nutshell: work on the website, and enjoy the long weekend!", es: 'Mencionó que la oficina está cerrada el viernes. En pocas palabras: trabajar en la web ¡y disfrutar el fin de semana largo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Para empezar un resumen oral dices…', options: ['Basically, she said that…', 'She said, "Good morning, everyone…"', 'Word by word, she said…'], answer: 0, explain: 'Frase de síntesis.' },
    { type: 'mc', q: 'He started ___ everyone for coming.', options: ['by thanking', 'to thank by', 'thank'], answer: 0, explain: 'start by + -ing.' },
    { type: 'mc', q: 'After the introduction, she went on ___ the results.', options: ['to show', 'showing', 'show'], answer: 0, explain: 'go on to + verbo = pasar a.' },
    { type: 'fill', q: 'In a ___ , the project failed. (en pocas palabras)', answers: ['nutshell'], explain: 'in a nutshell.' },
    { type: 'fill', q: 'To ___ up, it was a good year.', answers: ['sum'], explain: 'sum up.' },
    { type: 'fill', q: 'I didn\'t understand every word, but I got the ___ . (lo esencial)', answers: ['gist'], explain: 'gist.' },
    { type: 'match', pairs: [['minutes', 'acta'], ['quarter', 'trimestre'], ['mention', 'mencionar'], ['conclude', 'concluir']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She finished by to ask for questions."', answers: ['She finished by asking for questions.'], explain: 'finish by + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Básicamente, dijo que necesitamos más tiempo.', answers: ['Basically, she said that we need more time', 'Basically, he said that we need more time', 'Basically, she said we need more time', 'Basically, he said we need more time', 'Basically, she said that we needed more time', 'Basically, he said that we needed more time'], explain: 'Basically + said that.' },
    { type: 'speak', say: 'In a nutshell, she said we need to improve the website.', es: 'Pausa tras "nutshell".' },
    { type: 'write', q: 'Resume en 3–4 oraciones este mensaje de voz de tu amigo: "Hey! So, um, I\'m calling about Saturday. The concert starts at eight, not seven like I said. Oh, and the tickets are on my phone, so don\'t worry. My brother might come too, if that\'s OK. Let\'s meet at the metro station at seven-thirty. Call me back! Bye!"', model: "Basically, he called about the concert on Saturday. He said it starts at eight, not seven, and that he has the tickets on his phone. He also mentioned that his brother might come. We're meeting at the metro station at seven-thirty.", checklist: ['Empieza con una frase de síntesis', 'Omite relleno (um, hey, bye)', 'Incluye hora, lugar y cambios importantes', 'Más corto que el original'] }
  ],
  test: [
    { type: 'mc', q: '¿Qué NO debe incluir un buen resumen?', options: ['Saludos y palabras de relleno', 'La idea principal', 'La conclusión'], answer: 0, explain: 'Se omite el relleno.' },
    { type: 'mc', q: 'She ___ that it was urgent. (añadió)', options: ['added', 'summed', 'went on'], answer: 0, explain: 'add that.' },
    { type: 'mc', q: '"Long story short" se usa para…', options: ['ir al grano (informal)', 'contar todos los detalles', 'escribir un acta formal'], answer: 0, explain: 'Expresión informal.' },
    { type: 'mc', q: 'He concluded ___ we need more staff.', options: ['that', 'to', 'by'], answer: 0, explain: 'conclude that.' },
    { type: 'listen', say: 'She went on to explain the results.', options: ['She went on to explain the results.', 'She went on explaining the rules.', 'She wanted to explain the results.'], answer: 0, explain: 'went on to explain.' },
    { type: 'fill', q: 'Who is taking the ___ of the meeting? (acta)', answers: ['minutes'], explain: 'minutes.' },
    { type: 'fill', q: 'A new ___ opened nearby. (competidor)', answers: ['competitor'], explain: 'competitor.' },
    { type: 'fix', q: 'Corrige: "He went on talking to explain the plan." (quieres decir "pasó a explicar")', answers: ['He went on to explain the plan.'], explain: 'go on to + verbo.' },
    { type: 'translate', dir: 'es-en', q: 'Empezó agradeciendo a todos.', answers: ['She started by thanking everyone', 'He started by thanking everyone', 'She began by thanking everyone', 'He began by thanking everyone', 'She started by thanking everybody', 'He started by thanking everybody'], explain: 'start by + -ing.' },
    { type: 'order', words: ['point', 'The', 'main', 'was', 'budget', 'the'], answer: 'The main point was the budget', explain: 'Frase de síntesis.' }
  ],
  summary: {
    rules: ['Basically / The main point was / In short = idea principal.', 'started by -ing, went on to + verbo, finished by -ing.', 'mention, add, conclude, sum up.'],
    avoid: ['Repetir palabra por palabra.', 'Incluir saludos y relleno.', 'start by + infinitivo.'],
    remember: 'Idea principal + razones + conclusión.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Wikipedia — Minutes', url: 'https://en.wikipedia.org/wiki/Minutes' }
  ],
  verification: 'Estilo indirecto revisado con el artículo correspondiente; minutes como acta de reunión con el artículo Minutes. Las frases de síntesis son material didáctico propio. Personajes y empresa ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
