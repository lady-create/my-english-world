export default {
  id: 'A0-028',
  objective: 'Hacer preguntas de sí o no con TO BE invirtiendo el orden (Are you…? Is she…?) y usar la entonación adecuada.',
  learn: ['Inversión: verbo antes del sujeto.', 'Am I…? Are you…? Is he…?', 'Preguntas con sujetos largos: Is your mother at home?', 'La entonación ascendente de las preguntas de sí/no.'],
  realLife: 'Preguntar "Are you OK?", "Is it far?", "Is this seat free?" te permite moverte en cualquier lugar y conocer a gente.',
  prereq: ['A0-027 TO BE: Negative'],
  sections: [
    { type: 'grammar', title: '1. Forma: to be + sujeto + resto', html: `
<p>En español basta con la entonación: <i>¿Estás bien?</i> En inglés hay que <b>cambiar el orden</b>: el verbo va <b>antes</b> del sujeto.</p>
<table class="t"><tr><th>Afirmación</th><th>Pregunta</th></tr>
<tr><td>You are OK.</td><td><b>Are you</b> OK?</td></tr>
<tr><td>She is a teacher.</td><td><b>Is she</b> a teacher?</td></tr>
<tr><td>It is far.</td><td><b>Is it</b> far?</td></tr>
<tr><td>They are here.</td><td><b>Are they</b> here?</td></tr>
<tr><td>I am late.</td><td><b>Am I</b> late?</td></tr></table>` },
    { type: 'grammar', title: '2. Con sujetos largos', html: `
<p>Todo el sujeto va después del verbo:</p>
<ul><li>Your mother is at home. → <b>Is your mother</b> at home?</li>
<li>Tom and Ana are married. → <b>Are Tom and Ana</b> married?</li>
<li>This seat is free. → <b>Is this seat</b> free?</li></ul>
<p><b>Error típico:</b> "You are OK?" con entonación de pregunta se oye en conversación muy informal, pero la forma correcta y estándar es <b>Are you OK?</b> No uses "Do you are…?".</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'OK', es: 'bien, de acuerdo', sounds: 'ou-KÉI', ipa: 'ˌoʊˈkeɪ', ex: 'Are you OK?', exEs: '¿Estás bien?', notes: 'También se escribe okay.' },
      { en: 'far', es: 'lejos', sounds: 'far', ipa: 'fɑr', ex: 'Is it far?', exEs: '¿Está lejos?', notes: '' },
      { en: 'near', es: 'cerca', sounds: 'níer', ipa: 'nɪr', ex: 'Is the bank near here?', exEs: '¿El banco está cerca de aquí?', notes: '' },
      { en: 'free', es: 'libre; gratis', sounds: 'frii', ipa: 'fri', ex: 'Is this seat free?', exEs: '¿Este asiento está libre?', notes: 'Dos significados: libre y gratis.' },
      { en: 'seat', es: 'asiento', sounds: 'siit (i larga)', ipa: 'sit', ex: 'This seat is free.', exEs: 'Este asiento está libre.', notes: 'i larga /i/; no confundir con sit /sɪt/ (sentarse).' },
      { en: 'sure', es: 'segura/o', sounds: 'shur', ipa: 'ʃʊr', ex: 'Are you sure?', exEs: '¿Estás segura/o?', notes: 'Empieza con /ʃ/ aunque se escribe con s. Muchos americanos dicen /ʃər/.' },
      { en: 'single', es: 'soltera/o', sounds: 'SÍN-gol', ipa: 'ˈsɪŋɡəl', ex: 'Is he single?', exEs: '¿Él está soltero?', notes: '' },
      { en: 'open', es: 'abierto/a', sounds: 'ÓU-pen', ipa: 'ˈoʊpən', ex: 'Is the store open?', exEs: '¿Está abierta la tienda?', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación ascendente ↗', html: `<p>Las preguntas de <b>sí/no</b> suelen terminar con la voz <b>subiendo</b> ↗: <i>Are you OK?↗</i> Escucha y repite exagerando la subida al final. (Las preguntas con What, Where… normalmente bajan; lo verás en A0-075.)</p>`,
      items: [{ en: 'Are you OK?', ipa: 'ɑr ju ˌoʊˈkeɪ' }, { en: 'Is it far?', ipa: 'ɪz ɪt ˈfɑr' }, { en: 'Are you sure?', ipa: 'ɑr ju ˈʃʊr' }] },
    { type: 'secrets', items: [
      { t: 'Is this seat taken?', d: 'Para preguntar si un asiento está libre también se dice "Is this seat taken?" (¿está ocupado?). Ojo: la respuesta "No" significa que puedes sentarte.' },
      { t: 'Am I…? es raro pero útil', d: 'Am I late? Am I right? Am I in the right place? (¿Estoy en el lugar correcto?)' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en el tren', lines: [
      { who: 'Jordan', en: 'Excuse me, is this seat free?', es: 'Disculpe, ¿está libre este asiento?' },
      { who: 'Woman', en: 'Yes, it is.', es: 'Sí.' },
      { who: 'Jordan', en: 'Thanks! Is this the train to Cusco?', es: '¡Gracias! ¿Es este el tren a Cusco?' },
      { who: 'Woman', en: 'Yes. Are you a tourist?', es: 'Sí. ¿Eres turista?' },
      { who: 'Jordan', en: "No, I'm not. I'm a student.", es: 'No. Soy estudiante.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Pregunta correcta:', options: ['You are tired?', 'Are you tired?', 'Do you are tired?'], answer: 1, explain: 'Are + you + tired?' },
    { type: 'mc', q: '___ she a doctor?', options: ['Is', 'Are', 'Am'], answer: 0, explain: 'Is she…?' },
    { type: 'mc', q: '___ they at home?', options: ['Is', 'Are', 'Am'], answer: 1, explain: 'Are they…?' },
    { type: 'order', words: ['far', 'it', 'Is'], answer: 'Is it far', explain: 'Is + it + far?' },
    { type: 'listen', say: 'Is this seat free?', options: ['Is this seat free?', 'Is this sit free?', 'This seat is free.'], answer: 0, explain: 'Pregunta: verbo primero.' },
    { type: 'fill', q: '___ I late? (¿Llego tarde?)', answers: ['Am'], explain: 'Am I…?' },
    { type: 'speak', say: 'Excuse me, is this seat free?', es: 'Disculpe, ¿está libre este asiento?' }
  ],
  test: [
    { type: 'mc', q: '___ you sure?', options: ['Is', 'Are', 'Do'], answer: 1, explain: 'Are you…?' },
    { type: 'mc', q: '___ the store open?', options: ['Are', 'Is', 'Am'], answer: 1, explain: 'the store = it → Is.' },
    { type: 'mc', q: 'Pregunta de "Your parents are from Lima":', options: ['Your parents are from Lima?', 'Are your parents from Lima?', 'Are from Lima your parents?'], answer: 1, explain: 'Verbo + sujeto completo + resto.' },
    { type: 'mc', q: 'En una pregunta de sí/no, la voz al final suele…', options: ['bajar', 'subir', 'no cambiar'], answer: 1, explain: 'Sube ↗.' },
    { type: 'mc', q: '"free" puede significar…', options: ['solo libre', 'solo gratis', 'libre y gratis'], answer: 2, explain: 'Ambos.' },
    { type: 'listen', say: 'Are you OK?', options: ['Are you OK?', 'You are OK.', 'Are you old?'], answer: 0, explain: 'Are you OK?' },
    { type: 'listen', say: 'Is he single?', options: ['Is he single?', 'Is she single?', 'He is single.'], answer: 0, explain: 'Is he single?' },
    { type: 'order', words: ['near', 'Is', 'the', 'bank', 'here'], answer: 'Is the bank near here', explain: 'Is + the bank + near here?' },
    { type: 'translate', dir: 'es-en', q: '¿Estás bien?', answers: ['Are you OK?', 'Are you ok?', 'Are you okay?', 'Are you all right?', 'Are you alright?', 'Are you OK', 'Are you okay'], explain: 'Are you OK?' },
    { type: 'translate', dir: 'en-es', q: 'Is it far?', answers: ['¿Está lejos?', 'Está lejos', 'Esta lejos', '¿Es lejos?', 'Es lejos'], explain: 'far = lejos.' }
  ],
  summary: {
    rules: ['Pregunta: Am/Is/Are + sujeto + resto?', 'Todo el sujeto va tras el verbo.', 'Entonación ↗ en preguntas de sí/no.'],
    avoid: ['"Do you are…?".', 'Dejar el orden de afirmación con "?" en textos formales.'],
    remember: 'Para preguntar con to be, solo cambia el orden: You are → Are you?'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Formación de preguntas estándar. La entonación ascendente en preguntas de sí/no es la tendencia general descrita en gramáticas de pronunciación, no una regla absoluta. Transcripciones pendientes de contraste palabra por palabra.'
};
