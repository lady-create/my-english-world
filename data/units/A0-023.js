export default {
  id: 'A0-023',
  objective: 'Usar el verbo TO BE con I y you (I am, you are) para decir quién eres, cómo estás y de dónde eres.',
  learn: ['Que TO BE significa a la vez "ser" y "estar".', 'I am y you are.', 'Usos: nombre, estado, origen, profesión, edad.', 'Que la edad se dice con TO BE, no con "tener".'],
  realLife: 'Con solo I am y you are ya puedes presentarte, decir cómo te sientes y hacer cumplidos: "I am Jordan", "I am tired", "You are great!".',
  prereq: ['A0-022 It and They'],
  sections: [
    { type: 'grammar', title: '1. TO BE = ser y estar', html: `
<p>El español tiene dos verbos (<b>ser</b> y <b>estar</b>); el inglés tiene uno solo: <b>to be</b>.</p>
<table class="t"><tr><th>Inglés</th><th>Español</th></tr>
<tr><td>I <b>am</b> Ana.</td><td>Yo <b>soy</b> Ana.</td></tr>
<tr><td>I <b>am</b> tired.</td><td>Yo <b>estoy</b> cansada.</td></tr>
<tr><td>You <b>are</b> a doctor.</td><td>Tú <b>eres</b> médico.</td></tr>
<tr><td>You <b>are</b> at home.</td><td>Tú <b>estás</b> en casa.</td></tr></table>
<p><b>I</b> siempre va con <b>am</b>. <b>You</b> siempre va con <b>are</b> (singular o plural).</p>` },
    { type: 'grammar', title: '2. Para qué sirve TO BE', html: `
<ul><li><b>Nombre:</b> I am Jordan.</li>
<li><b>Profesión:</b> I am a student. (con <b>a</b> delante: A0-032)</li>
<li><b>Origen:</b> I am from Peru.</li>
<li><b>Estado o sentimiento:</b> I am happy. You are tired.</li>
<li><b>Lugar:</b> I am at work.</li>
<li><b>Edad:</b> I am 25. (¡no "I have 25"!)</li></ul>
<p><b>Ojo, hispanohablantes:</b> estas expresiones usan "tener" en español pero <b>to be</b> en inglés: <i>I am 25</i> (tengo 25 años), <i>I am hungry</i> (tengo hambre), <i>I am cold</i> (tengo frío), <i>I am thirsty</i> (tengo sed).</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'am', es: 'soy / estoy (con I)', sounds: 'am (a entre a y e)', ipa: 'æm', ex: 'I am Jordan.', exEs: 'Soy Jordan.', notes: 'Forma débil en frase rápida: /əm/.' },
      { en: 'are', es: 'eres / estás / son / están', sounds: 'ar', ipa: 'ɑr', ex: 'You are kind.', exEs: 'Eres amable.', notes: 'Forma débil: /ər/. Británico: /ɑː/ sin r.' },
      { en: 'happy', es: 'feliz, contenta/o', sounds: 'JÆ-pi', ipa: 'ˈhæpi', ex: 'I am happy today.', exEs: 'Hoy estoy feliz.', notes: '' },
      { en: 'tired', es: 'cansada/o', sounds: 'TÁI-erd', ipa: 'ˈtaɪərd', ex: 'You are tired.', exEs: 'Estás cansada/o.', notes: 'Muchos hablantes lo dicen casi en una sílaba.' },
      { en: 'hungry', es: 'con hambre', sounds: 'JÁN-gri', ipa: 'ˈhʌŋɡri', ex: 'I am hungry.', exEs: 'Tengo hambre.', notes: 'TO BE + hungry = tener hambre.' },
      { en: 'student', es: 'estudiante', sounds: 'STÚ-dent', ipa: 'ˈstudənt', ex: 'I am a student.', exEs: 'Soy estudiante.', notes: 'No digas "estudent": empieza directamente con /s/. Británico: /ˈstjuːdnt/.' },
      { en: 'from', es: 'de (origen)', sounds: 'fram', ipa: 'frʌm', ex: 'I am from Lima.', exEs: 'Soy de Lima.', notes: 'Forma débil frecuente: /frəm/.' },
      { en: 'at home', es: 'en casa', sounds: 'at JÓUM', ipa: 'ət ˈhoʊm', ex: 'I am at home.', exEs: 'Estoy en casa.', notes: '' }
    ] },
    { type: 'pron', title: '4. Formas débiles de am y are', html: `<p>En una frase normal, <b>am</b> y <b>are</b> no se acentúan y suenan muy cortos: <i>I am happy</i> suena casi "ai-em-JÆ-pi". Por eso en el habla real casi siempre oirás la contracción <b>I'm</b> /aɪm/ y <b>you're</b> /jʊr/ (A0-026).</p>`,
      items: [{ en: 'I am', ipa: 'aɪ æm' }, { en: "I'm", ipa: 'aɪm' }, { en: 'you are', ipa: 'ju ɑr' }, { en: 'I am hungry', ipa: 'aɪ əm ˈhʌŋɡri' }] },
    { type: 'secrets', items: [
      { t: 'Ni "I have 25 years"', d: 'Es el error más típico de hispanohablantes. La edad va con to be: I am 25 (years old).' },
      { t: 'Un verbo, dos traducciones', d: 'Cuando traduzcas al español, decide tú entre ser o estar según el sentido: "You are nice" = eres amable; "You are here" = estás aquí.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: primer día', lines: [
      { who: 'Mia', en: 'Hi! I am Mia. I am from Chile.', es: '¡Hola! Soy Mia. Soy de Chile.' },
      { who: 'Jordan', en: 'Hi, Mia! I am Jordan. I am from Peru.', es: '¡Hola, Mia! Soy Jordan. Soy de Perú.' },
      { who: 'Mia', en: 'You are a student here, right?', es: 'Eres estudiante aquí, ¿verdad?' },
      { who: 'Jordan', en: 'Yes! I am new. And I am hungry!', es: '¡Sí! Soy nueva. ¡Y tengo hambre!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I ___ a student.', options: ['am', 'are', 'is'], answer: 0, explain: 'I am.' },
    { type: 'mc', q: 'You ___ my friend.', options: ['am', 'are', 'is'], answer: 1, explain: 'You are.' },
    { type: 'mc', q: '"Tengo 30 años" se dice…', options: ['I have 30 years.', 'I am 30.', 'I have 30.'], answer: 1, explain: 'Edad con to be.' },
    { type: 'match', pairs: [['I am hungry.', 'Tengo hambre.'], ['I am cold.', 'Tengo frío.'], ['I am at home.', 'Estoy en casa.'], ['I am from Peru.', 'Soy de Perú.']], explain: 'to be = ser, estar y a veces "tener".' },
    { type: 'listen', say: 'I am tired', options: ['I am tired', 'I am tied', 'I am tried'], answer: 0, explain: 'tired = cansada/o.' },
    { type: 'fill', q: 'You ___ very kind. (eres)', answers: ['are'], explain: 'You are.' },
    { type: 'write', q: 'Escribe 3 frases sobre ti con I am (nombre, origen, cómo estás).', model: 'I am Jordan. I am from Peru. I am happy today.', checklist: ['¿Usaste I am en las tres?', '¿I en mayúscula?', '¿from para el origen?'] }
  ],
  test: [
    { type: 'mc', q: 'I ___ from Lima.', options: ['am', 'are', 'is'], answer: 0, explain: 'I am.' },
    { type: 'mc', q: 'You ___ at work.', options: ['am', 'is', 'are'], answer: 2, explain: 'You are.' },
    { type: 'mc', q: '"Estoy cansada" →', options: ['I am tired.', 'I have tired.', 'I tired.'], answer: 0, explain: 'I am tired.' },
    { type: 'mc', q: '"Tengo hambre" →', options: ['I have hungry.', 'I am hungry.', 'I hungry.'], answer: 1, explain: 'to be hungry.' },
    { type: 'mc', q: 'TO BE significa…', options: ['solo ser', 'solo estar', 'ser y estar'], answer: 2, explain: 'Ambos.' },
    { type: 'listen', say: 'You are happy', options: ['You are happy', 'You are hungry', 'Your happy'], answer: 0, explain: 'happy /ˈhæpi/.' },
    { type: 'listen', say: 'I am from Peru', options: ['I am from Peru', 'I am for Peru', "I'm in Peru"], answer: 0, explain: 'from = de (origen).' },
    { type: 'fix', q: 'Corrige: "I have 20 years."', answers: ['I am 20', 'I am 20.', 'I am 20 years old', 'I am 20 years old.', "I'm 20", "I'm 20.", "I'm 20 years old."], explain: 'La edad va con to be.' },
    { type: 'translate', dir: 'es-en', q: 'Soy estudiante.', answers: ['I am a student', 'I am a student.', "I'm a student", "I'm a student."], explain: 'Con profesiones se pone a: I am a student.' },
    { type: 'order', words: ['am', 'I', 'home', 'at'], answer: 'I am at home', explain: 'Sujeto + verbo + lugar.' }
  ],
  summary: {
    rules: ['I am / you are.', 'to be = ser y estar.', 'Edad, hambre, frío, sed: con to be.', 'Profesión: I am a + profesión.'],
    avoid: ['"I have 25 years".', '"I is" o "you is".', '"Am happy" sin sujeto.'],
    remember: 'I am = soy / estoy; you are = eres / estás / son / están.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Conjugación de to be estándar. Transcripciones y formas débiles según la convención americana estándar; pendientes de contraste palabra por palabra.'
};
