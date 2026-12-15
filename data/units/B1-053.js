export default {
  id: 'B1-053',
  objective: 'Reconocer y usar oraciones de relativo especificativas (defining): información necesaria para saber de quién o de qué hablamos, sin comas.',
  learn: [
    'Defining = identifica: The students who passed the exam got a certificate. (solo los que aprobaron)',
    'Sin la cláusula, la frase pierde el sentido o cambia: The students got a certificate. (¿todos?)',
    'Sin comas. Puedes usar who, which, that, where, whose, when.',
    'That es muy común en este tipo de oraciones.'
  ],
  realLife: 'Para ser precisa: "The flight that leaves at 8 is cheaper", "People who live in Lima know about traffic", "I need the file that you sent yesterday".',
  prereq: ['B1-051 Who, Which, That', 'B1-052 Where, Whose, When'],
  sections: [
    { type: 'grammar', title: '1. Información necesaria', html: `
<table class="t"><tr><th>Con la cláusula</th><th>Sin la cláusula</th></tr>
<tr><td><i>The students <b>who passed the exam</b> got a certificate.</i></td><td><i>The students got a certificate.</i> (¿todos? → cambia el sentido)</td></tr>
<tr><td><i>I need the file <b>that you sent yesterday</b>.</i></td><td><i>I need the file.</i> (¿cuál?)</td></tr>
<tr><td><i>People <b>who exercise</b> sleep better.</i></td><td><i>People sleep better.</i> (no tiene sentido igual)</td></tr></table>
<p>La cláusula <b>define</b> o <b>identifica</b> al sustantivo. Por eso no lleva comas: es parte esencial de la frase.</p>` },
    { type: 'grammar', title: '2. Posición y concordancia', html: `
<div class="card inner"><p>La cláusula va justo después del sustantivo que define:</p>
<p><i>The woman <b>who called you</b> is my aunt.</i> (sujeto: <i>the woman… is</i>)</p>
<p><i>The books <b>that are on the table</b> are mine.</i></p></div>
<div class="card inner"><p><b>Concordancia</b>: el verbo de la cláusula concuerda con el sustantivo al que se refiere:</p>
<p><i>a man who <b>lives</b>… / people who <b>live</b>…</i></p>
<p>⚠️ ✗ <i>The people who lives here…</i> → ✓ <i>The people who <b>live</b> here…</i></p></div>
<p>Expresiones frecuentes: <i>the one that…, the person who…, the thing that…, everything that…, something that…</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'certificate', es: 'certificado', sounds: 'ser-TÍ-fi-kat', ipa: 'sərˈtɪfɪkət', ex: 'The students who passed got a certificate.', exEs: 'Los estudiantes que aprobaron recibieron un certificado.', notes: '' },
      { en: 'file', es: 'archivo', sounds: 'FÁIL', ipa: 'ˈfaɪl', ex: 'I need the file that you sent yesterday.', exEs: 'Necesito el archivo que enviaste ayer.', notes: '' },
      { en: 'exercise', es: 'hacer ejercicio', sounds: 'ÉK-ser-saiz', ipa: 'ˈɛksərˌsaɪz', ex: 'People who exercise sleep better.', exEs: 'La gente que hace ejercicio duerme mejor.', notes: '' },
      { en: 'the one that', es: 'el / la que', sounds: 'da UÁN dæt', ipa: 'ðə ˈwʌn ðət', ex: 'Which bag? The one that is on the chair.', exEs: '¿Qué bolso? El que está en la silla.', notes: '' },
      { en: 'everything that', es: 'todo lo que', sounds: 'ÉV-ri-zing dæt', ipa: 'ˈɛvriˌθɪŋ ðət', ex: 'Thanks for everything that you did.', exEs: 'Gracias por todo lo que hiciste.', notes: '' },
      { en: 'something that', es: 'algo que', sounds: 'SÁM-zing dæt', ipa: 'ˈsʌmˌθɪŋ ðət', ex: "It's something that I can't explain.", exEs: 'Es algo que no puedo explicar.', notes: '' },
      { en: 'customer', es: 'cliente', sounds: 'KÁS-to-mer', ipa: 'ˈkʌstəmər', ex: 'Customers who buy two get a discount.', exEs: 'Los clientes que compran dos reciben descuento.', notes: '' },
      { en: 'identify', es: 'identificar', sounds: 'ai-DÉN-ti-fai', ipa: 'aɪˈdɛntəˌfaɪ', ex: 'The clause identifies the person.', exEs: 'La cláusula identifica a la persona.', notes: '' },
      { en: 'essential', es: 'esencial', sounds: 'i-SÉN-shol', ipa: 'ɪˈsɛnʃəl', ex: 'This information is essential.', exEs: 'Esta información es esencial.', notes: '' },
      { en: 'aisle seat', es: 'asiento de pasillo', sounds: 'ÁIL siit', ipa: 'ˈaɪl ˌsit', ex: "I'd like the seat that is next to the aisle.", exEs: 'Quisiera el asiento que está junto al pasillo.', notes: 'La s no suena.' },
      { en: 'apply', es: 'aplicar, postular; aplicarse', sounds: 'a-PLÁI', ipa: 'əˈplaɪ', ex: 'The rule applies to people who travel abroad.', exEs: 'La regla se aplica a quienes viajan al extranjero.', notes: '' },
      { en: 'refund', es: 'reembolso', sounds: 'RÍ-fand', ipa: 'ˈriˌfʌnd', ex: 'Customers who cancel early get a full refund.', exEs: 'Los clientes que cancelan con anticipación reciben reembolso total.', notes: '' }
    ] },
    { type: 'pron', title: '4. Sin pausas', html: `<p>Como no hay comas, las oraciones especificativas se dicen <b>sin pausa</b> entre el sustantivo y la cláusula: <i>The students-who-passed-the-exam got a certificate.</i></p>`,
      items: [{ en: 'The students who passed the exam got a certificate.', ipa: 'ðə ˈstudnts hu ˈpæst ði ɪɡˈzæm ˈɡɑt ə sərˈtɪfɪkət' }, { en: 'People who exercise sleep better.', ipa: 'ˈpipəl hu ˈɛksərˌsaɪz ˈslip ˈbɛt̬ər' }, { en: 'certificate', ipa: 'sərˈtɪfɪkət' }, { en: 'aisle', ipa: 'ˈaɪl' }] },
    { type: 'secrets', items: [
      { t: 'La prueba de borrar', d: 'Tapa la cláusula. Si la frase queda incompleta o cambia de sentido, es especificativa (defining) y no lleva comas.' },
      { t: 'The one that', d: '"The one that…" (el que / la que) evita repetir el sustantivo: "Not that phone, the one that is on the desk."' },
      { t: 'Reglas y condiciones', d: 'Las condiciones comerciales usan mucho estas oraciones: "Passengers who arrive late will not be allowed to board."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: comprar un pasaje', lines: [
      { who: 'Agent', en: 'There are two flights to Cusco tomorrow.', es: 'Hay dos vuelos a Cusco mañana.' },
      { who: 'You', en: 'How much is the one that leaves in the morning?', es: '¿Cuánto cuesta el que sale en la mañana?' },
      { who: 'Agent', en: 'The flight that leaves at 6 a.m. is 250 soles. The one that leaves at 3 p.m. is 310.', es: 'El vuelo que sale a las 6 a. m. cuesta 250 soles. El que sale a las 3 p. m., 310.' },
      { who: 'You', en: "I'll take the 6 a.m. Can I have a seat that is next to the window?", es: 'Tomo el de las 6 a. m. ¿Me da un asiento que esté junto a la ventana?' },
      { who: 'Agent', en: 'Of course. Passengers who check in online can skip the line.', es: 'Claro. Los pasajeros que hacen check-in en línea pueden saltarse la fila.' },
      { who: 'You', en: 'Perfect. Thanks for everything that you explained.', es: 'Perfecto. Gracias por todo lo que me explicó.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es especificativa (sin comas)?', options: ['The students who passed got a certificate.', 'My mother, who is a nurse, works at night.'], answer: 0, explain: 'Identifica a los estudiantes.' },
    { type: 'mc', q: 'The people who ___ here are friendly.', options: ['live', 'lives'], answer: 0, explain: 'people → live.' },
    { type: 'mc', q: 'Which bag? The one ___ is on the chair.', options: ['that', 'what', 'where'], answer: 0, explain: 'the one that.' },
    { type: 'fill', q: 'I need the file ___ you sent yesterday.', answers: ['that', 'which'], explain: 'Cosa.' },
    { type: 'fill', q: 'Thanks for everything ___ you did.', answers: ['that'], explain: 'everything that.' },
    { type: 'fill', q: 'People who ___ sleep better. (hacer ejercicio)', answers: ['exercise'], explain: 'exercise.' },
    { type: 'match', pairs: [['certificate', 'certificado'], ['file', 'archivo'], ['essential', 'esencial'], ['customer', 'cliente']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The students, who passed the exam, got a certificate." (solo los que aprobaron)', answers: ['The students who passed the exam got a certificate.', 'The students that passed the exam got a certificate.', 'The students who passed the exam got a certificate'], explain: 'Sin comas.' },
    { type: 'translate', dir: 'es-en', q: 'Necesito el archivo que enviaste ayer.', answers: ['I need the file that you sent yesterday', 'I need the file which you sent yesterday', 'I need the file you sent yesterday'], explain: 'Especificativa.' },
    { type: 'speak', say: 'People who exercise every day sleep better.', es: 'Di una generalización con who.' }
  ],
  test: [
    { type: 'mc', q: '"The students got a certificate" vs. "The students who passed got a certificate". La segunda…', options: ['indica que no todos lo recibieron', 'dice lo mismo'], answer: 0, explain: 'Identifica.' },
    { type: 'mc', q: 'Customers who ___ two get a discount.', options: ['buy', 'buys'], answer: 0, explain: 'Concordancia.' },
    { type: 'mc', q: "It's something ___ I can't explain.", options: ['that', 'what', 'who'], answer: 0, explain: 'something that.' },
    { type: 'mc', q: '¿Llevan comas las especificativas?', options: ['No', 'Sí'], answer: 0, explain: 'Sin comas.' },
    { type: 'listen', say: 'The flight that leaves at six is cheaper.', options: ['The flight that leaves at six is cheaper.', 'The flight that left at six was cheaper.', 'The flight that leaves at seven is cheaper.'], answer: 0, explain: 'leaves at six.' },
    { type: 'fill', q: 'The rule ___ to people who travel abroad. (aplicarse)', answers: ['applies'], explain: 'applies.' },
    { type: 'fill', q: "I'd like the seat that is next to the ___ . (pasillo)", answers: ['aisle'], explain: 'aisle.' },
    { type: 'fix', q: 'Corrige: "The woman which called you is my aunt."', answers: ['The woman who called you is my aunt.', 'The woman that called you is my aunt.', 'The woman who called you is my aunt'], explain: 'Persona → who / that.' },
    { type: 'translate', dir: 'es-en', q: 'Los clientes que cancelan con anticipación reciben reembolso total.', answers: ['Customers who cancel early get a full refund', 'Customers that cancel early get a full refund', 'Customers who cancel in advance get a full refund'], explain: 'who + presente.' },
    { type: 'order', words: ['the', 'that', 'one', 'on', 'is', 'desk', 'the'], answer: 'the one that is on the desk', explain: 'the one that.' }
  ],
  summary: {
    rules: ['Especificativa = información necesaria, identifica.', 'Sin comas; who, which, that, where, whose, when.', 'Concordancia con el sustantivo.'],
    avoid: ['Comas en especificativas.', '"people who lives".'],
    remember: 'Si al borrarla cambia el sentido, no lleva comas.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (restrictive)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Restrictiveness', url: 'https://en.wikipedia.org/wiki/Restrictiveness' }
  ],
  verification: 'Oraciones de relativo especificativas (restrictivas) revisadas con las descripciones de las oraciones de relativo y de la restrictividad. Precios del diálogo ficticios. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
