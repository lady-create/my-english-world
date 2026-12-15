export default {
  id: 'A0-079',
  objective: 'Unir palabras y oraciones con and (y), but (pero) y or (o), con la puntuación y pronunciación naturales.',
  learn: ['and: añadir.', 'but: contrastar.', 'or: alternativas (y en negativas).', 'Coma en listas (la "Oxford comma").', 'Formas débiles: and /ən/, or /ər/.'],
  realLife: 'Con tres palabras pasas de frases sueltas a un discurso: "I\'m tired but happy", "Tea or coffee?", "I speak Spanish and English".',
  prereq: ['A0-078 Word Order: English vs Spanish'],
  sections: [
    { type: 'grammar', title: '1. and, but, or', html: `
<table class="t"><tr><th>Conector</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td><b>and</b></td><td>suma ideas</td><td>I'm Peruvian <b>and</b> I live in Lima.</td></tr>
<tr><td><b>but</b></td><td>contraste</td><td>The hotel is small <b>but</b> nice.</td></tr>
<tr><td><b>or</b></td><td>alternativa</td><td>Is it Monday <b>or</b> Tuesday?</td></tr></table>
<p>En negativas, "ni" suele ser <b>or</b>: <i>I'm not tall <b>or</b> short.</i> (No soy ni alta ni baja.)</p>` },
    { type: 'grammar', title: '2. Listas y comas', html: `
<ul><li>Lista: <i>I speak Spanish, English<b>,</b> and a little French.</i></li>
<li>La coma antes de <b>and</b> en una lista (Oxford comma o serial comma) es habitual en EE. UU. y opcional en el Reino Unido.</li>
<li>Entre dos oraciones completas con <b>but</b> se suele poner coma: <i>I'm tired, but I'm happy.</i></li>
<li>No empieces normalmente una oración escrita formal con And/But (en el habla es común).</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'and', es: 'y, e', sounds: 'ænd / en', ipa: 'ænd', ex: 'bread and butter', exEs: 'pan con mantequilla', notes: 'Forma débil /ən/ o /n/: "bread \'n\' butter".' },
      { en: 'but', es: 'pero', sounds: 'bat', ipa: 'bʌt', ex: 'small but nice', exEs: 'pequeño pero lindo', notes: '' },
      { en: 'or', es: 'o, u; ni (en negativa)', sounds: 'or', ipa: 'ɔr', ex: 'tea or coffee', exEs: 'té o café', notes: 'Forma débil /ər/.' },
      { en: 'both', es: 'ambos/as', sounds: 'bóuz (z española)', ipa: 'boʊθ', ex: 'both Spanish and English', exEs: 'tanto español como inglés', notes: 'Termina en /θ/.' },
      { en: 'also', es: 'también', sounds: 'ÓL-sou', ipa: 'ˈɔlsoʊ', ex: 'I also speak French.', exEs: 'También hablo francés.', notes: '' },
      { en: 'a little', es: 'un poco', sounds: 'a LÍ-dol', ipa: 'ə ˈlɪtəl', ex: 'a little French', exEs: 'un poco de francés', notes: '' }
    ] },
    { type: 'pron', title: '4. and débil', html: `<p>En frases hechas, <b>and</b> casi desaparece: <i>rock and roll</i> → "rock\'n\'roll", <i>black and white</i> → "black\'n\'white". Escucha y repite.</p>`,
      items: [{ en: 'black and white', ipa: 'ˈblæk ən ˈwaɪt' }, { en: 'tea or coffee', ipa: 'ˈti ər ˈkɔfi' }, { en: 'small but nice', ipa: 'ˈsmɔl bət ˈnaɪs' }] },
    { type: 'secrets', items: [
      { t: 'Pares fijos', d: 'Algunos pares tienen orden fijo: salt and pepper, ladies and gentlemen, black and white, bread and butter. Al revés suena raro.' },
      { t: 'y → e, o → u', d: 'En español "y" cambia a "e" (inglés e…) y "o" a "u". En inglés and y or nunca cambian.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: entrevista corta', lines: [
      { who: 'Interviewer', en: 'Do you speak English or French?', es: '¿Hablas inglés o francés?' },
      { who: 'Jordan', en: 'I speak Spanish, English, and a little French.', es: 'Hablo español, inglés y un poco de francés.' },
      { who: 'Interviewer', en: 'Great! Are you free on weekends?', es: '¡Genial! ¿Estás libre los fines de semana?' },
      { who: 'Jordan', en: "I'm free on Saturdays, but not on Sundays.", es: 'Estoy libre los sábados, pero no los domingos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The room is small ___ clean.', options: ['and', 'but', 'or'], answer: 1, explain: 'Pequeño (−) / limpio (+): contraste.' },
    { type: 'mc', q: 'Is it hot ___ cold?', options: ['and', 'but', 'or'], answer: 2, explain: 'Alternativa → or.' },
    { type: 'mc', q: 'I\'m Peruvian ___ I live in Lima.', options: ['and', 'but', 'or'], answer: 0, explain: 'Suma → and.' },
    { type: 'match', pairs: [['and', 'y'], ['but', 'pero'], ['or', 'o'], ['both', 'ambos']], explain: 'Conectores.' },
    { type: 'listen', say: 'black and white', options: ['black and white', 'black or white', 'black but white'], answer: 0, explain: 'and débil.' },
    { type: 'fill', q: "I'm not tall ___ short. (ni)", answers: ['or'], explain: 'Negativa → or.' },
    { type: 'speak', say: "I'm tired, but I'm happy.", es: 'Estoy cansada, pero estoy feliz.' }
  ],
  test: [
    { type: 'mc', q: 'Tea ___ coffee? (elige uno)', options: ['and', 'or'], answer: 1, explain: 'or.' },
    { type: 'mc', q: 'The food is cheap ___ delicious.', options: ['and', 'or'], answer: 0, explain: 'and.' },
    { type: 'mc', q: '"español e inglés" →', options: ['Spanish e English', 'Spanish and English'], answer: 1, explain: 'and no cambia.' },
    { type: 'mc', q: 'Orden natural:', options: ['pepper and salt', 'salt and pepper'], answer: 1, explain: 'Par fijo.' },
    { type: 'mc', q: '"No hablo ni francés ni alemán" →', options: ["I don't speak French or German.", "I don't speak French and not German."], answer: 0, explain: 'or en negativa.' },
    { type: 'listen', say: 'small but nice', options: ['small but nice', 'small and nice', 'small boat nice'], answer: 0, explain: 'but.' },
    { type: 'listen', say: 'Monday or Tuesday', options: ['Monday or Tuesday', 'Monday and Tuesday', 'Monday for Tuesday'], answer: 0, explain: 'or.' },
    { type: 'fill', q: 'I speak both Spanish ___ English.', answers: ['and'], explain: 'both … and.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy cansada pero feliz.', answers: ["I'm tired but happy", "I'm tired but happy.", 'I am tired but happy', 'I am tired but happy.', "I'm tired, but happy."], explain: 'but.' },
    { type: 'translate', dir: 'es-en', q: '¿Té o café?', answers: ['Tea or coffee?', 'Tea or coffee'], explain: 'or.' }
  ],
  summary: { rules: ['and = y; but = pero; or = o (y "ni" en negativa).', 'Coma en listas (Oxford comma, común en EE. UU.).'], avoid: ['"e" / "u" en inglés.', 'Usar and en negativas para "ni".'], remember: 'and y or suenan débiles: /ən/, /ər/.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Usos estándar de conjunciones y puntuación (la preferencia EE. UU./Reino Unido por la serial comma es una tendencia de guías de estilo). Transcripciones pendientes de contraste palabra por palabra.'
};
