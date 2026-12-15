export default {
  id: 'B1-056',
  objective: 'Usar correctamente las comas en las oraciones de relativo y entender cómo cambian el significado.',
  learn: [
    'Sin comas = especificativa (identifica a un grupo): My brother who lives in Spain is a chef. (tengo varios hermanos)',
    'Con comas = explicativa (información extra): My brother, who lives in Spain, is a chef. (tengo un solo hermano)',
    'Comas a ambos lados si la cláusula está en medio; una coma si va al final.',
    'Con nombres propios y personas únicas, casi siempre comas: Machu Picchu, which…'
  ],
  realLife: 'Una coma puede cambiar el mensaje en un correo o un examen escrito. Dominarla hace tus textos claros y precisos.',
  prereq: ['B1-053 Defining Relative Clauses', 'B1-054 Non-defining Relative Clauses', 'B1-055 Leaving Out the Relative Pronoun'],
  sections: [
    { type: 'grammar', title: '1. La coma cambia el significado', html: `
<table class="t"><tr><th>Frase</th><th>Significado</th></tr>
<tr><td><i>My brother <b>who lives in Spain</b> is a chef.</i></td><td>Tengo varios hermanos; hablo del que vive en España.</td></tr>
<tr><td><i>My brother<b>, who lives in Spain,</b> is a chef.</i></td><td>Tengo un hermano; de paso digo que vive en España.</td></tr>
<tr><td><i>The students <b>who studied</b> passed.</i></td><td>Solo aprobaron los que estudiaron.</td></tr>
<tr><td><i>The students<b>, who studied,</b> passed.</i></td><td>Todos estudiaron y todos aprobaron.</td></tr></table>` },
    { type: 'grammar', title: '2. Dónde van las comas', html: `
<div class="card inner"><p><b>En medio</b> de la frase: coma antes y después.</p>
<p><i>Cusco<b>,</b> which was the Inca capital<b>,</b> is very touristy.</i></p>
<p><b>Al final</b>: una coma antes y punto final.</p>
<p><i>I visited Cusco<b>,</b> which was the Inca capital.</i></p></div>
<div class="card inner"><p><b>Checklist rápido</b>:</p>
<p>1. ¿El sustantivo ya está identificado (nombre propio, <i>my mother</i>, <i>the Sun</i>)? → comas.</p>
<p>2. ¿La cláusula responde a "¿cuál?"? → sin comas.</p>
<p>3. ¿Usaste <i>that</i>? → sin comas.</p>
<p>4. ¿Omitiste el relativo? → sin comas.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'comma', es: 'coma', sounds: 'KÓ-ma', ipa: 'ˈkɑmə', ex: 'Put a comma before which.', exEs: 'Pon una coma antes de which.', notes: '' },
      { en: 'chef', es: 'chef, cocinero', sounds: 'SHÉF', ipa: 'ˈʃɛf', ex: 'My brother is a chef.', exEs: 'Mi hermano es chef.', notes: '' },
      { en: 'Inca', es: 'inca', sounds: 'ÍN-ka', ipa: 'ˈɪŋkə', ex: 'Cusco was the Inca capital.', exEs: 'Cusco fue la capital inca.', notes: '' },
      { en: 'touristy', es: 'turístico (con mucho turismo)', sounds: 'TÚ-ris-ti', ipa: 'ˈtʊrɪsti', ex: 'The center is very touristy.', exEs: 'El centro es muy turístico.', notes: 'Algo negativo.' },
      { en: 'meaning', es: 'significado', sounds: 'MÍI-ning', ipa: 'ˈminɪŋ', ex: 'The comma changes the meaning.', exEs: 'La coma cambia el significado.', notes: '' },
      { en: 'punctuation', es: 'puntuación', sounds: 'pank-chu-ÉI-shon', ipa: 'ˌpʌŋktʃuˈeɪʃən', ex: 'Punctuation is important in writing.', exEs: 'La puntuación es importante al escribir.', notes: '' },
      { en: 'full stop / period', es: 'punto final', sounds: 'ful STÓP / PÍ-ri-od', ipa: 'ˈfʊl ˈstɑp / ˈpɪriəd', ex: 'End the sentence with a period.', exEs: 'Termina la oración con un punto.', notes: 'EE. UU.: period.' },
      { en: 'whole', es: 'todo, entero', sounds: 'JÓUL', ipa: 'ˈhoʊl', ex: 'The whole class passed.', exEs: 'Toda la clase aprobó.', notes: '' },
      { en: 'only', es: 'solo, único', sounds: 'ÓUN-li', ipa: 'ˈoʊnli', ex: 'I have only one brother.', exEs: 'Tengo un solo hermano.', notes: '' },
      { en: 'several', es: 'varios', sounds: 'SÉV-rol', ipa: 'ˈsɛvrəl', ex: 'I have several cousins.', exEs: 'Tengo varios primos.', notes: '' },
      { en: 'unique', es: 'único', sounds: 'yu-NÍIK', ipa: 'juˈnik', ex: 'The Sun is unique, so use commas.', exEs: 'El Sol es único, así que usa comas.', notes: '' },
      { en: 'check', es: 'revisar', sounds: 'CHÉK', ipa: 'ˈtʃɛk', ex: 'Check your commas before sending.', exEs: 'Revisa tus comas antes de enviar.', notes: '' }
    ] },
    { type: 'pron', title: '4. Las comas se oyen', html: `<p>En la lectura en voz alta, las comas son pausas breves. Escucha la diferencia: <i>My brother who lives in Spain</i> (sin pausa) vs. <i>My brother | who lives in Spain |</i> (con pausas).</p>`,
      items: [{ en: 'My brother who lives in Spain is a chef.', ipa: 'maɪ ˈbrʌðər hu ˈlɪvz ɪn ˈspeɪn ɪz ə ˈʃɛf' }, { en: 'My brother, who lives in Spain, is a chef.', ipa: 'maɪ ˈbrʌðər | hu ˈlɪvz ɪn ˈspeɪn | ɪz ə ˈʃɛf' }, { en: 'punctuation', ipa: 'ˌpʌŋktʃuˈeɪʃən' }, { en: 'unique', ipa: 'juˈnik' }] },
    { type: 'secrets', items: [
      { t: 'Familia y comas', d: '"My sister who lives in Lima" implica que tienes más hermanas. Si solo tienes una, escribe comas.' },
      { t: 'Revisión final', d: 'Antes de enviar un texto, busca cada who/which y pregúntate: ¿identifica o añade? Ajusta las comas.' },
      { t: 'That = sin comas', d: 'Si escribiste that, nunca pongas comas alrededor. Es la regla más fácil de recordar.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: corregir un texto', lines: [
      { who: 'Classmate', en: 'Can you check my text? "My sister who is a doctor works in Piura."', es: '¿Puedes revisar mi texto? "Mi hermana que es médica trabaja en Piura."' },
      { who: 'You', en: 'How many sisters do you have?', es: '¿Cuántas hermanas tienes?' },
      { who: 'Classmate', en: 'Just one.', es: 'Solo una.' },
      { who: 'You', en: 'Then you need commas: "My sister, who is a doctor, works in Piura."', es: 'Entonces necesitas comas: "Mi hermana, que es médica, trabaja en Piura."' },
      { who: 'Classmate', en: 'And here: "The photos that I took in Cusco are amazing."', es: 'Y aquí: "Las fotos que tomé en Cusco son increíbles."' },
      { who: 'You', en: "That one is fine. It tells us which photos, and you used that, so no commas.", es: 'Esa está bien. Dice cuáles fotos, y usaste that, así que sin comas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"My brother who lives in Spain is a chef." Esta persona tiene…', options: ['más de un hermano', 'un solo hermano'], answer: 0, explain: 'Sin comas = identifica.' },
    { type: 'mc', q: '"The students, who studied, passed." Significa que…', options: ['todos estudiaron y aprobaron', 'solo aprobaron algunos'], answer: 0, explain: 'Con comas = todos.' },
    { type: 'mc', q: '¿Cuál está bien puntuada?', options: ['Cusco, which was the Inca capital, is very touristy.', 'Cusco which was the Inca capital is very touristy.'], answer: 0, explain: 'Nombre propio → comas.' },
    { type: 'fill', q: 'Put a ___ before which. (coma)', answers: ['comma'], explain: 'comma.' },
    { type: 'fill', q: 'I have only ___ brother. (uno)', answers: ['one'], explain: 'one.' },
    { type: 'fill', q: 'I have ___ cousins. (varios)', answers: ['several'], explain: 'several.' },
    { type: 'match', pairs: [['comma', 'coma'], ['meaning', 'significado'], ['punctuation', 'puntuación'], ['whole', 'entero']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The Sun which is a star gives us light."', answers: ['The Sun, which is a star, gives us light.', 'The Sun, which is a star, gives us light'], explain: 'Único → comas.' },
    { type: 'translate', dir: 'es-en', q: 'Mi madre, que es chef, cocina muy bien.', answers: ['My mother, who is a chef, cooks very well', 'My mom, who is a chef, cooks very well'], explain: 'Comas.' },
    { type: 'speak', say: 'My brother, who lives in Spain, is a chef.', es: 'Lee con pausas en las comas.' }
  ],
  test: [
    { type: 'mc', q: '¿Puede haber comas con that?', options: ['No', 'Sí'], answer: 0, explain: 'Nunca.' },
    { type: 'mc', q: 'Si la cláusula responde a "¿cuál?", lleva…', options: ['sin comas', 'comas'], answer: 0, explain: 'Especificativa.' },
    { type: 'mc', q: '¿Cuántas comas en medio de la frase?', options: ['Dos', 'Una'], answer: 0, explain: 'Antes y después.' },
    { type: 'mc', q: '"The photos I took are amazing": ¿comas?', options: ['No', 'Sí'], answer: 0, explain: 'Relativo omitido.' },
    { type: 'listen', say: 'My sister, who is a doctor, works in Piura.', options: ['My sister, who is a doctor, works in Piura.', 'My sister, who is a doctor, worked in Piura.', 'My sister, who is a nurse, works in Piura.'], answer: 0, explain: 'doctor / works.' },
    { type: 'fill', q: 'End the sentence with a ___ . (punto, EE. UU.)', answers: ['period', 'full stop'], explain: 'period.' },
    { type: 'fill', q: 'The ___ class passed. (toda)', answers: ['whole'], explain: 'whole.' },
    { type: 'fix', q: 'Corrige: "My father, that is retired, loves fishing."', answers: ['My father, who is retired, loves fishing.', 'My father, who is retired, loves fishing'], explain: 'who con comas.' },
    { type: 'translate', dir: 'es-en', q: 'Visité Cusco, que fue la capital inca.', answers: ['I visited Cusco, which was the Inca capital', 'I visited Cusco, which was the capital of the Incas'], explain: 'Una coma al final.' },
    { type: 'order', words: ['Cusco', 'which', 'Inca', 'capital', 'the', 'was'], answer: 'Cusco which was the Inca capital', explain: 'Explicativa.' }
  ],
  summary: {
    rules: ['Sin comas: identifica; con comas: añade.', 'Dos comas en medio, una al final.', 'that y relativo omitido → sin comas.'],
    avoid: ['Comas con that.', 'Olvidar la segunda coma.', 'Sin comas con personas únicas.'],
    remember: 'Una coma puede cambiar cuántos hermanos tienes.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (punctuation)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Comma (relative clauses)', url: 'https://en.wikipedia.org/wiki/Comma' },
    { name: 'Wikipedia — Cusco (Inca capital)', url: 'https://en.wikipedia.org/wiki/Cusco' }
  ],
  verification: 'Puntuación de oraciones de relativo especificativas y explicativas revisada con las descripciones de las oraciones de relativo y del uso de la coma. Cusco como antigua capital inca según su artículo. Transcripciones pendientes de contraste entrada por entrada.'
};
