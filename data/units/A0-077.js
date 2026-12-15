export default {
  id: 'A0-077',
  objective: 'Reconocer la estructura básica de la oración en inglés: Sujeto + Verbo + Complemento (S+V+C), y construir oraciones completas sin omitir ninguna parte.',
  learn: ['Sujeto + verbo + complemento.', 'El sujeto siempre aparece.', 'Complementos con to be: nombre, adjetivo, lugar.', 'Complementos con otros verbos: objeto (I like coffee).', 'Lugar y tiempo al final: I work in Lima on Mondays.'],
  realLife: 'Si respetas el orden S+V+C, casi cualquier frase que digas será entendida, aunque cometas otros errores.',
  prereq: ['A0-076 Asking for Clarification'],
  sections: [
    { type: 'grammar', title: '1. S + V + C', html: `
<table class="t"><tr><th>Sujeto</th><th>Verbo</th><th>Complemento</th></tr>
<tr><td>I</td><td>am</td><td>a student.</td></tr>
<tr><td>My mom</td><td>is</td><td>very kind.</td></tr>
<tr><td>The keys</td><td>are</td><td>on the table.</td></tr>
<tr><td>I</td><td>like</td><td>coffee.</td></tr>
<tr><td>We</td><td>speak</td><td>Spanish.</td></tr></table>
<p>Las tres partes aparecen casi siempre. En español podemos omitir el sujeto ("Hablamos español"); en inglés, no.</p>` },
    { type: 'grammar', title: '2. Lugar y tiempo al final', html: `
<p>Orden habitual: <b>S + V + objeto + lugar + tiempo</b>.</p>
<ul><li>I study English <b>at home</b> <b>every day</b>.</li>
<li>She works <b>in a hospital</b> <b>on weekends</b>.</li></ul>
<p>El tiempo también puede ir al principio para dar énfasis: <i><b>Every day</b>, I study English.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'subject', es: 'sujeto; materia', sounds: 'SÁB-yekt', ipa: 'ˈsʌbdʒɪkt', ex: '"I" is the subject.', exEs: '"I" es el sujeto.', notes: '' },
      { en: 'verb', es: 'verbo', sounds: 'verb', ipa: 'vərb', ex: '"Like" is a verb.', exEs: '"Like" es un verbo.', notes: '' },
      { en: 'sentence', es: 'oración, frase', sounds: 'SÉN-tens', ipa: 'ˈsɛntəns', ex: 'Write a sentence.', exEs: 'Escribe una oración.', notes: '' },
      { en: 'like', es: 'gustar (I like = me gusta)', sounds: 'láik', ipa: 'laɪk', ex: 'I like music.', exEs: 'Me gusta la música.', notes: 'Estructura distinta al español: A0-088.' },
      { en: 'speak', es: 'hablar (un idioma)', sounds: 'spiik', ipa: 'spik', ex: 'We speak Spanish.', exEs: 'Hablamos español.', notes: '' },
      { en: 'study', es: 'estudiar', sounds: 'STÁ-di', ipa: 'ˈstʌdi', ex: 'I study English.', exEs: 'Estudio inglés.', notes: '' },
      { en: 'every day', es: 'todos los días', sounds: 'É-vri dei', ipa: 'ˈɛvri ˈdeɪ', ex: 'I study every day.', exEs: 'Estudio todos los días.', notes: 'everyday (junto) = cotidiano (adjetivo).' }
    ] },
    { type: 'pron', title: '4. Ritmo de la oración', html: `<p>En la oración, las palabras de contenido (sustantivos, verbos, adjetivos) llevan acento; las gramaticales (a, the, is, at) son débiles: <i>I STUdy ENGlish at HOME.</i></p>`,
      items: [{ en: 'I study English at home.', ipa: 'aɪ ˈstʌdi ˈɪŋɡlɪʃ ət ˈhoʊm' }, { en: 'We speak Spanish.', ipa: 'wi ˈspik ˈspænɪʃ' }] },
    { type: 'secrets', items: [
      { t: 'Una oración, un verbo conjugado', d: 'Cada oración simple necesita un verbo: "My sister a nurse" no es una oración. Falta is.' },
      { t: 'it y there como sujetos', d: 'Cuando no hay sujeto real, el inglés pone it (It\'s cold) o there (There is a bank).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: presentándote en clase', lines: [
      { who: 'Teacher', en: 'Tell me about you.', es: 'Cuéntame de ti.' },
      { who: 'Jordan', en: 'I am Jordan. I am from Peru. I speak Spanish.', es: 'Soy Jordan. Soy de Perú. Hablo español.' },
      { who: 'Jordan', en: 'I study English at home every day.', es: 'Estudio inglés en casa todos los días.' },
      { who: 'Teacher', en: 'Excellent! Perfect sentences.', es: '¡Excelente! Oraciones perfectas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es una oración completa?', options: ['My sister a nurse.', 'My sister is a nurse.', 'Is a nurse.'], answer: 1, explain: 'S + V + C.' },
    { type: 'mc', q: '"Hablamos español" →', options: ['Speak Spanish.', 'We speak Spanish.', 'Spanish we speak.'], answer: 1, explain: 'Sujeto obligatorio.' },
    { type: 'order', words: ['English', 'study', 'I', 'home', 'at'], answer: 'I study English at home', explain: 'S + V + objeto + lugar.' },
    { type: 'order', words: ['on', 'works', 'She', 'weekends', 'in', 'a', 'hospital'], answer: 'She works in a hospital on weekends', explain: 'lugar antes que tiempo.' },
    { type: 'match', pairs: [['subject', 'sujeto'], ['verb', 'verbo'], ['sentence', 'oración'], ['every day', 'todos los días']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Is very cold today."', answers: ['It is very cold today', 'It is very cold today.', "It's very cold today", "It's very cold today."], explain: 'Falta el sujeto it.' },
    { type: 'speak', say: 'I study English at home every day.', es: 'Estudio inglés en casa todos los días.' }
  ],
  test: [
    { type: 'mc', q: 'En "The keys are on the table", el sujeto es…', options: ['The keys', 'are', 'the table'], answer: 0, explain: 'The keys.' },
    { type: 'mc', q: 'En "I like coffee", el verbo es…', options: ['I', 'like', 'coffee'], answer: 1, explain: 'like.' },
    { type: 'mc', q: 'Orden habitual:', options: ['S + V + lugar + tiempo', 'tiempo + V + S + lugar', 'V + S + lugar'], answer: 0, explain: 'S + V + lugar + tiempo.' },
    { type: 'mc', q: '"everyday" (junto) significa…', options: ['todos los días', 'cotidiano'], answer: 1, explain: 'Adjetivo: everyday life.' },
    { type: 'order', words: ['every', 'English', 'study', 'day', 'We'], answer: 'We study English every day', explain: 'S + V + O + tiempo.' },
    { type: 'order', words: ['is', 'mom', 'kind', 'My', 'very'], answer: 'My mom is very kind', explain: 'S + V + C.' },
    { type: 'listen', say: 'We speak Spanish', options: ['We speak Spanish', 'We are Spanish', 'We spend Spanish'], answer: 0, explain: 'speak.' },
    { type: 'fix', q: 'Corrige: "My brother a doctor."', answers: ['My brother is a doctor', 'My brother is a doctor.', "My brother's a doctor."], explain: 'Falta is.' },
    { type: 'translate', dir: 'es-en', q: 'Estudio inglés todos los días.', answers: ['I study English every day', 'I study English every day.', 'Every day I study English', 'Every day, I study English.'], explain: 'I study English every day.' },
    { type: 'translate', dir: 'es-en', q: 'Hablamos español.', answers: ['We speak Spanish', 'We speak Spanish.'], explain: 'We speak Spanish.' }
  ],
  summary: { rules: ['S + V + C.', 'Sujeto siempre (it/there si no hay otro).', 'Lugar antes que tiempo, al final.'], avoid: ['Omitir el sujeto o el verbo.'], remember: '¿Quién? + ¿qué hace / qué es? + ¿qué, dónde, cuándo?' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Orden oracional básico estándar (simplificado para A0). Transcripciones pendientes de contraste palabra por palabra.'
};
