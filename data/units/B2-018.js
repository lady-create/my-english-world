export default {
  id: 'B2-018',
  objective: 'Reconocer y usar la pasiva en textos académicos y técnicos para describir métodos, procesos y resultados de forma objetiva.',
  learn: [
    'Métodos y procesos: The samples were collected in May. The data was analyzed using…',
    'Para poner en primer plano lo que se estudia, no a los investigadores: Fifty students were interviewed.',
    'Verbos de reporte impersonales: It has been suggested that… / It can be argued that… / It was found that…',
    'Modales en pasiva para prudencia: These results should be interpreted with caution.'
  ],
  realLife: 'Para escribir trabajos universitarios, informes de laboratorio, tesis, manuales e informes técnicos.',
  prereq: ['B2-011 It Is Said That...', 'B1-037 When to Use the Passive', 'B1-034 Passive with Modals'],
  sections: [
    { type: 'grammar', title: '1. Dónde aparece la pasiva académica', html: `
<table class="t"><tr><th>Sección del texto</th><th>Ejemplo</th></tr>
<tr><td>Métodos</td><td><i>Participants <b>were divided</b> into two groups.</i></td></tr>
<tr><td>Procesos</td><td><i>The mixture <b>is heated</b> to 80 °C and then <b>filtered</b>.</i></td></tr>
<tr><td>Resultados</td><td><i>A significant difference <b>was observed</b>.</i></td></tr>
<tr><td>Antecedentes</td><td><i>It <b>has been suggested</b> that sleep affects memory.</i></td></tr>
<tr><td>Limitaciones</td><td><i>The results <b>should be interpreted</b> with caution.</i></td></tr></table>
<div class="card inner"><p>En procesos con varios pasos, no repitas el auxiliar: <i>The fruit <b>is washed</b>, <b>peeled</b> and <b>cut</b> into pieces.</i></p></div>` },
    { type: 'grammar', title: '2. Pasiva vs. activa en ciencia', html: `
<p>Tradicionalmente, los textos científicos usaban mucha pasiva para sonar objetivos. Hoy muchas revistas y guías de estilo aceptan e incluso recomiendan la activa con <i>we</i> cuando queda más claro: <i>We interviewed 50 students.</i></p>
<table class="t"><tr><th>Usa la pasiva cuando…</th><th>Usa la activa cuando…</th></tr>
<tr><td>Lo importante es el objeto o el proceso.</td><td>Quieres dejar claro quién decidió o hizo algo.</td></tr>
<tr><td>El agente es obvio o irrelevante.</td><td>La oración pasiva sería larga o confusa.</td></tr></table>
<div class="card inner"><p>Revisa siempre la guía de tu universidad o revista: las preferencias cambian según el campo.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario académico', items: [
      { en: 'sample', es: 'muestra', sounds: 'SÁM-pel', ipa: 'ˈsæmpəl', ex: 'Samples were collected weekly.', exEs: 'Se recogieron muestras cada semana.', notes: '' },
      { en: 'participant', es: 'participante', sounds: 'par-TÍ-si-pant', ipa: 'pɑrˈtɪsəpənt', ex: 'Participants were asked to complete a survey.', exEs: 'Se pidió a los participantes que completaran una encuesta.', notes: '' },
      { en: 'survey', es: 'encuesta', sounds: 'SÉR-vei', ipa: 'ˈsərˌveɪ', ex: 'A survey was conducted.', exEs: 'Se realizó una encuesta.', notes: '' },
      { en: 'conduct', es: 'realizar, llevar a cabo', sounds: 'kon-DÁKT', ipa: 'kənˈdʌkt', ex: 'The study was conducted in Lima.', exEs: 'El estudio se realizó en Lima.', notes: 'Sustantivo: /ˈkɑnˌdʌkt/ (conducta).' },
      { en: 'analyze', es: 'analizar', sounds: 'Á-na-laiz', ipa: 'ˈænəˌlaɪz', ex: 'The data were analyzed statistically.', exEs: 'Los datos se analizaron estadísticamente.', notes: 'Británico: analyse.' },
      { en: 'findings', es: 'hallazgos, resultados', sounds: 'FÁIN-dingz', ipa: 'ˈfaɪndɪŋz', ex: 'The findings are discussed below.', exEs: 'Los hallazgos se discuten abajo.', notes: '' },
      { en: 'observe', es: 'observar', sounds: 'ob-SÉRV', ipa: 'əbˈzərv', ex: 'No change was observed.', exEs: 'No se observó ningún cambio.', notes: '' },
      { en: 'significant', es: 'significativo', sounds: 'sig-NÍ-fi-kant', ipa: 'sɪɡˈnɪfɪkənt', ex: 'A significant increase was found.', exEs: 'Se encontró un aumento significativo.', notes: '' },
      { en: 'interpret', es: 'interpretar', sounds: 'in-TÉR-pret', ipa: 'ɪnˈtərprət', ex: 'The results must be interpreted carefully.', exEs: 'Los resultados deben interpretarse con cuidado.', notes: '' },
      { en: 'procedure', es: 'procedimiento', sounds: 'pro-SÍI-yer', ipa: 'prəˈsidʒər', ex: 'The procedure is described in Section 2.', exEs: 'El procedimiento se describe en la sección 2.', notes: '' },
      { en: 'with caution', es: 'con cautela', sounds: 'uid KÓ-shon', ipa: 'wɪð ˈkɔʃən', ex: 'These figures should be treated with caution.', exEs: 'Estas cifras deben tomarse con cautela.', notes: '' },
      { en: 'data', es: 'datos', sounds: 'DÉI-ta / DÁ-ta', ipa: 'ˈdeɪtə', ex: 'The data was / were collected online.', exEs: 'Los datos se recogieron en línea.', notes: 'Se usa en singular o plural.' }
    ] },
    { type: 'pron', title: '4. Palabras académicas difíciles', html: `<p>Ojo con la sílaba fuerte: <b>a</b>nalyze /ˈænəˌlaɪz/ pero a<b>na</b>lysis /əˈnæləsəs/; par<b>ti</b>cipant; sig<b>ni</b>ficant; pro<b>ce</b>dure. En <i>was observed</i>, la terminación -ed suena /d/: /əbˈzərvd/.</p>`,
      items: [{ en: 'analyze', ipa: 'ˈænəˌlaɪz' }, { en: 'analysis', ipa: 'əˈnæləsəs' }, { en: 'A significant difference was observed.', ipa: 'ə sɪɡˈnɪfɪkənt ˈdɪfrəns wəz əbˈzərvd' }, { en: 'procedure', ipa: 'prəˈsidʒər' }] },
    { type: 'secrets', items: [
      { t: 'Data: ¿singular o plural?', d: 'En textos muy formales se ve "the data were"; en el uso general, "the data was" es muy común. Ambos se aceptan; sé coherente.' },
      { t: 'Recetas y manuales', d: 'El mismo estilo aparece en manuales y procesos industriales: "The bottles are filled, sealed and labeled automatically."' },
      { t: 'No abuses', d: 'Un texto con todas las oraciones en pasiva se vuelve pesado. Mezcla: pasiva para métodos, activa para tus argumentos (lo verás en B2-019).' }
    ] },
    { type: 'text', title: '5. Lectura: resumen de un estudio (ficticio)', html: `<p><b>Abstract.</b> This study examined the effect of short daily reading sessions on the vocabulary of adult English learners. Eighty participants were recruited from a language school in Arequipa and were divided into two groups. The first group was asked to read for fifteen minutes a day; the second group was given no extra reading. Vocabulary was measured at the beginning and at the end of a ten-week period. A significant improvement was observed in the reading group. However, since the sample was small, the findings should be interpreted with caution. It is suggested that further research be carried out with larger groups.</p>` },
    { type: 'dialogue', title: '6. Ejemplo real: tutoría de tesis', lines: [
      { who: 'Tutor', en: 'How did you collect your data?', es: '¿Cómo recogiste tus datos?' },
      { who: 'Camila', en: 'A survey was sent to two hundred students, and eighty answers were received.', es: 'Se envió una encuesta a doscientos estudiantes y se recibieron ochenta respuestas.' },
      { who: 'Tutor', en: 'Good. And how were the answers analyzed?', es: 'Bien. ¿Y cómo se analizaron las respuestas?' },
      { who: 'Camila', en: 'They were analyzed with free statistics software.', es: 'Se analizaron con un programa gratuito de estadística.' },
      { who: 'Tutor', en: 'Fine. But in the discussion, write "we argue", not "it is argued". Your ideas should be clear.', es: 'Bien. Pero en la discusión escribe "we argue", no "it is argued". Tus ideas deben quedar claras.' },
      { who: 'Camila', en: 'OK. Passive for the method, active for my arguments.', es: 'De acuerdo. Pasiva para el método, activa para mis argumentos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Eighty participants ___ from a language school.', options: ['were recruited', 'recruited', 'have recruit'], answer: 0, explain: 'Método → pasiva.' },
    { type: 'mc', q: 'The results should ___ with caution.', options: ['be interpreted', 'interpret', 'been interpreted'], answer: 0, explain: 'Modal + be + participio.' },
    { type: 'mc', q: 'The fruit is washed, ___ and cut.', options: ['peeled', 'is peel', 'peeling'], answer: 0, explain: 'No se repite el auxiliar.' },
    { type: 'fill', q: 'A survey was ___ in three cities. (realizada: conduct)', answers: ['conducted', 'carried out'], explain: 'was conducted.' },
    { type: 'fill', q: 'It has been ___ that sleep affects memory. (suggest)', answers: ['suggested'], explain: 'It has been suggested.' },
    { type: 'fill', q: 'No change was ___ . (observe)', answers: ['observed'], explain: 'was observed.' },
    { type: 'match', pairs: [['sample', 'muestra'], ['findings', 'hallazgos'], ['survey', 'encuesta'], ['procedure', 'procedimiento']], explain: 'Vocabulario.' },
    { type: 'mc', local: true, q: 'Según el resumen, ¿qué hizo el primer grupo?', options: ['Leyó quince minutos al día.', 'No leyó nada extra.', 'Tomó exámenes cada día.'], answer: 0, explain: '"was asked to read for fifteen minutes a day".' },
    { type: 'mc', local: true, q: '¿Por qué hay que interpretar los resultados con cautela?', options: ['Porque la muestra era pequeña.', 'Porque los datos se perdieron.', 'Porque no hubo mejora.'], answer: 0, explain: '"since the sample was small".' },
    { type: 'fix', q: 'Corrige: "The data were analyze using special software."', answers: ['The data were analyzed using special software.', 'The data were analysed using special software.', 'The data was analyzed using special software.'], explain: 'Participio: analyzed.' },
    { type: 'translate', dir: 'es-en', q: 'El estudio se realizó en Lima.', answers: ['The study was conducted in Lima', 'The study was carried out in Lima', 'The study was done in Lima'], explain: 'was conducted.' },
    { type: 'speak', say: 'A significant improvement was observed in the reading group.', es: 'Fuerza en NI de significant.' },
    { type: 'write', q: 'Describe en 4 oraciones, en pasiva, cómo se hizo una pequeña encuesta (real o inventada): quiénes participaron, cómo se recogieron los datos, cómo se analizaron y qué se encontró.', model: "Thirty university students were invited to take part in the survey. The questionnaire was sent by email and was completed online. The answers were analyzed using a spreadsheet. It was found that most students study in the evening.", checklist: ['Al menos 4 verbos en pasiva', 'Vocabulario académico (survey, data, analyzed…)', 'Una estructura It was found / It has been suggested'] }
  ],
  test: [
    { type: 'mc', q: 'The procedure ___ in Section 2.', options: ['is described', 'describes', 'is describing'], answer: 0, explain: 'Pasiva.' },
    { type: 'mc', q: 'It ___ that further research is needed.', options: ['can be argued', 'can argue', 'is arguing'], answer: 0, explain: 'It can be argued that…' },
    { type: 'mc', q: '¿Cuándo es preferible la activa en un texto científico?', options: ['Cuando importa dejar claro quién hizo o decidió algo.', 'Siempre que haya un número.', 'Nunca.'], answer: 0, explain: 'La activa con we es aceptada en muchas guías.' },
    { type: 'mc', q: '"The data were collected online." "data" aquí se trata como…', options: ['plural', 'singular', 'un verbo'], answer: 0, explain: 'were → plural (también se acepta was).' },
    { type: 'listen', say: 'The samples were collected in May.', options: ['The samples were collected in May.', 'The samples are collected in May.', 'The sample was corrected in May.'], answer: 0, explain: 'were collected.' },
    { type: 'fill', q: 'Participants were ___ into two groups. (divide)', answers: ['divided'], explain: 'were divided.' },
    { type: 'fill', q: 'These figures should be treated with ___ . (cautela)', answers: ['caution'], explain: 'with caution.' },
    { type: 'fix', q: 'Corrige: "A significant difference was observe."', answers: ['A significant difference was observed.'], explain: 'was observed.' },
    { type: 'translate', dir: 'es-en', q: 'Se pidió a los participantes que completaran una encuesta.', answers: ['Participants were asked to complete a survey', 'The participants were asked to complete a survey', 'Participants were asked to complete a questionnaire', 'The participants were asked to fill in a survey', 'Participants were asked to fill out a survey'], explain: 'were asked to.' },
    { type: 'order', words: ['were', 'The', 'analyzed', 'results', 'carefully'], answer: 'The results were analyzed carefully', explain: 'Pasiva.' }
  ],
  summary: {
    rules: ['Pasiva para métodos, procesos y resultados.', 'It has been suggested / It was found that…', 'Modal + be + participio para prudencia.'],
    avoid: ['Repetir el auxiliar en listas de pasos.', 'Abusar de la pasiva en todo el texto.', 'Olvidar el participio.'],
    remember: 'Pasiva para el proceso; activa para tus ideas.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (use in academic prose; style advice)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Scientific writing', url: 'https://en.wikipedia.org/wiki/Scientific_writing' }
  ],
  verification: 'Frecuencia de la pasiva en prosa académica y la recomendación de la activa por parte de revistas como Nature y Science revisadas con el artículo sobre la voz pasiva inglesa. Estudio, escuela y cifras del resumen son ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
