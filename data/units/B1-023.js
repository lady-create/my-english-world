export default {
  id: 'B1-023',
  objective: 'Usar unless, as long as, provided (that), in case y even if para expresar condiciones con más precisión que if.',
  learn: [
    'unless = if… not (a menos que): I\'ll go unless it rains = I\'ll go if it doesn\'t rain.',
    'as long as / provided (that) = siempre que, con la condición de que: You can borrow it as long as you bring it back.',
    'in case = por si (acaso): Take an umbrella in case it rains.',
    'even if = aunque (incluso si): I\'ll go even if it rains.'
  ],
  realLife: 'Para poner condiciones claras ("You can use my car as long as you fill the tank"), prevenir ("Save a copy in case the computer crashes") y mostrar decisión ("I\'m going even if it rains").',
  prereq: ['B1-022 First Conditional', 'B1-021 Zero Conditional Review'],
  sections: [
    { type: 'grammar', title: '1. Cuatro conectores de condición', html: `
<table class="t"><tr><th>Conector</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>unless</b></td><td>a menos que, si no</td><td><i>We'll be late <b>unless</b> we leave now.</i></td></tr>
<tr><td><b>as long as / provided (that)</b></td><td>siempre que, con tal de que</td><td><i>You can go out <b>as long as</b> you're back by 11.</i></td></tr>
<tr><td><b>in case</b></td><td>por si</td><td><i>I'll take a jacket <b>in case</b> it gets cold.</i></td></tr>
<tr><td><b>even if</b></td><td>aunque, incluso si</td><td><i>I'll finish it <b>even if</b> I have to stay late.</i></td></tr></table>
<p>Todos siguen la regla del primer condicional: <b>presente</b> después del conector, aunque hablemos del futuro.</p>` },
    { type: 'grammar', title: '2. Trampas frecuentes', html: `
<div class="card inner"><p><b>unless ya es negativo</b>: ✗ <i>unless you don't study</i> → ✓ <i>unless you study</i> (= if you don't study).</p>
<p><i>You won't pass <b>unless</b> you study.</i> = <i>You won't pass <b>if</b> you <b>don't</b> study.</i></p></div>
<div class="card inner"><p><b>in case ≠ if</b></p>
<p><i>Take an umbrella <b>in case</b> it rains.</i> (llévalo ahora, por precaución)</p>
<p><i>Take an umbrella <b>if</b> it rains.</i> (llévalo solo si llueve)</p></div>
<div class="card inner"><p><b>even if vs. even though</b></p>
<p><i><b>Even if</b> it rains, I'll go.</i> (no sé si lloverá) · <i><b>Even though</b> it's raining, I'm going.</i> (está lloviendo)</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'unless', es: 'a menos que', sounds: 'an-LÉS', ipa: 'ənˈlɛs', ex: "We'll be late unless we leave now.", exEs: 'Llegaremos tarde a menos que salgamos ya.', notes: '' },
      { en: 'as long as', es: 'siempre que', sounds: 'as LÓNG as', ipa: 'əz ˈlɔŋ əz', ex: 'You can borrow it as long as you bring it back.', exEs: 'Puedes llevártelo siempre que lo devuelvas.', notes: '' },
      { en: 'provided (that)', es: 'con tal de que', sounds: 'pro-VÁI-did', ipa: 'prəˈvaɪdəd', ex: 'Provided that it\'s sunny, we\'ll have a picnic.', exEs: 'Con tal de que haga sol, haremos un picnic.', notes: 'Más formal.' },
      { en: 'in case', es: 'por si', sounds: 'in KÉIS', ipa: 'ɪn ˈkeɪs', ex: 'Take a jacket in case it gets cold.', exEs: 'Lleva una chaqueta por si hace frío.', notes: '' },
      { en: 'even if', es: 'aunque, incluso si', sounds: 'Í-ven if', ipa: 'ˈivən ɪf', ex: "I'll go even if it rains.", exEs: 'Iré aunque llueva.', notes: '' },
      { en: 'bring back', es: 'devolver (traer de vuelta)', sounds: 'bring BÆK', ipa: 'ˌbrɪŋ ˈbæk', ex: 'Please bring it back tomorrow.', exEs: 'Por favor, devuélvelo mañana.', notes: '' },
      { en: 'fill the tank', es: 'llenar el tanque', sounds: 'fil da TÆNK', ipa: 'ˈfɪl ðə ˈtæŋk', ex: 'You can use my car as long as you fill the tank.', exEs: 'Puedes usar mi carro siempre que llenes el tanque.', notes: '' },
      { en: 'crash', es: 'fallar, colgarse (computadora); chocar', sounds: 'KRÆSH', ipa: 'ˈkræʃ', ex: 'Save a copy in case the computer crashes.', exEs: 'Guarda una copia por si la computadora falla.', notes: '' },
      { en: 'back up', es: 'hacer copia de seguridad', sounds: 'bæk ÁP', ipa: 'ˌbæk ˈʌp', ex: 'Back up your files in case you lose them.', exEs: 'Haz copia de tus archivos por si los pierdes.', notes: '' },
      { en: 'be back', es: 'estar de vuelta', sounds: 'bi BÆK', ipa: 'bi ˈbæk', ex: "Be back by eleven.", exEs: 'Vuelve antes de las once.', notes: '' },
      { en: 'spare (key)', es: 'de repuesto', sounds: 'SPÉR', ipa: 'ˈspɛr', ex: 'I keep a spare key in case I lose mine.', exEs: 'Guardo una llave de repuesto por si pierdo la mía.', notes: '' },
      { en: 'condition', es: 'condición', sounds: 'kon-DÍ-shon', ipa: 'kənˈdɪʃən', ex: 'You can go on one condition.', exEs: 'Puedes ir con una condición.', notes: '' }
    ] },
    { type: 'pron', title: '4. Acento de unless', html: `<p><b>unless</b> se acentúa en la segunda sílaba: un-<b>LESS</b> /ənˈlɛs/. La primera sílaba es débil /ən/. En <b>in case</b>, el acento va en <i>case</i>.</p>`,
      items: [{ en: "We'll be late unless we leave now.", ipa: 'wil bi ˈleɪt ənˈlɛs wi ˈliv ˈnaʊ' }, { en: 'Take a jacket in case it gets cold.', ipa: 'ˈteɪk ə ˈdʒækət ɪn ˈkeɪs ɪt ɡɛts ˈkoʊld' }, { en: "I'll go even if it rains.", ipa: 'aɪl ˈɡoʊ ˈivən ɪf ɪt ˈreɪnz' }, { en: 'provided', ipa: 'prəˈvaɪdəd' }] },
    { type: 'secrets', items: [
      { t: 'Unless = if not', d: 'Cada vez que dudes, cambia "unless" por "if… not" y comprueba que la frase tenga sentido.' },
      { t: 'In case = precaución', d: 'In case se usa para algo que haces ANTES, por si acaso. Piensa en "just in case" (por si las moscas).' },
      { t: 'Condiciones de padres', d: '"You can go to the party as long as you\'re back by midnight" es la frase clásica de padres a hijos.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: prestar el carro', lines: [
      { who: 'Friend', en: 'Can I borrow your car this weekend?', es: '¿Me prestas tu carro este fin de semana?' },
      { who: 'You', en: "Sure, as long as you fill the tank.", es: 'Claro, siempre que llenes el tanque.' },
      { who: 'Friend', en: "Of course. I'll bring it back on Sunday unless something goes wrong.", es: 'Por supuesto. Te lo devuelvo el domingo a menos que pase algo.' },
      { who: 'You', en: "Take the spare key in case you lose this one.", es: 'Llévate la llave de repuesto por si pierdes esta.' },
      { who: 'Friend', en: "Thanks! And I'll call you even if everything's fine.", es: '¡Gracias! Y te llamo aunque todo esté bien.' },
      { who: 'You', en: 'Perfect. Drive carefully!', es: 'Perfecto. ¡Maneja con cuidado!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "We'll be late ___ we leave now.", options: ['unless', 'in case', 'even if'], answer: 0, explain: 'unless = if not.' },
    { type: 'mc', q: 'Take an umbrella ___ it rains. (por precaución)', options: ['in case', 'unless', 'as long as'], answer: 0, explain: 'in case.' },
    { type: 'mc', q: "You can borrow it ___ you bring it back.", options: ['as long as', 'unless', 'even if'], answer: 0, explain: 'Condición.' },
    { type: 'fill', q: "I'll go even ___ it rains.", answers: ['if'], explain: 'even if.' },
    { type: 'fill', q: 'Back ___ your files in case you lose them.', answers: ['up'], explain: 'back up.' },
    { type: 'fill', q: "You won't pass unless you ___ (study).", answers: ['study'], explain: 'unless + afirmativo.' },
    { type: 'match', pairs: [['spare', 'de repuesto'], ['condition', 'condición'], ['crash', 'fallar (computadora)'], ['provided that', 'con tal de que']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "You won\'t pass unless you don\'t study."', answers: ["You won't pass unless you study.", 'You will not pass unless you study.', "You won't pass if you don't study."], explain: 'unless ya es negativo.' },
    { type: 'translate', dir: 'es-en', q: 'Lleva una chaqueta por si hace frío.', answers: ['Take a jacket in case it gets cold', "Take a jacket in case it's cold", 'Bring a jacket in case it gets cold', 'Take a jacket just in case it gets cold'], explain: 'in case.' },
    { type: 'speak', say: "You can borrow my car as long as you fill the tank.", es: 'Pon una condición.' }
  ],
  test: [
    { type: 'mc', q: '"I\'ll go unless it rains" =', options: ["I'll go if it doesn't rain.", "I'll go if it rains."], answer: 0, explain: 'unless = if not.' },
    { type: 'mc', q: '"Take an umbrella if it rains" significa…', options: ['llévalo solo si llueve', 'llévalo por si acaso'], answer: 0, explain: 'if ≠ in case.' },
    { type: 'mc', q: "___ it's sunny, we'll have a picnic. (formal)", options: ['Provided that', 'In case', 'Unless'], answer: 0, explain: 'provided that.' },
    { type: 'mc', q: "I'll finish it ___ I have to stay late.", options: ['even if', 'unless', 'in case'], answer: 0, explain: 'Determinación.' },
    { type: 'listen', say: "We'll be late unless we leave now.", options: ["We'll be late unless we leave now.", "We'll be late if we leave now.", "We'll be late unless we leave soon."], answer: 0, explain: 'unless / leave.' },
    { type: 'fill', q: 'I keep a ___ key in case I lose mine.', answers: ['spare'], explain: 'spare.' },
    { type: 'fill', q: 'You can go out as long as you\'re ___ by 11.', answers: ['back'], explain: 'be back.' },
    { type: 'fix', q: 'Corrige: "Save a copy in case the computer will crash."', answers: ['Save a copy in case the computer crashes.', 'Save a copy in case the computer crashes'], explain: 'Presente después de in case.' },
    { type: 'translate', dir: 'es-en', q: 'Iré aunque llueva.', answers: ["I'll go even if it rains", 'I will go even if it rains'], explain: 'even if.' },
    { type: 'order', words: ['long', 'you', 'as', 'back', 'it', 'bring', 'as'], answer: 'as long as you bring it back', explain: 'as long as.' }
  ],
  summary: {
    rules: ['unless = if… not.', 'as long as / provided (that) = siempre que.', 'in case = por si (precaución).', 'even if = aunque, incluso si.'],
    avoid: ['"unless you don\'t".', 'in case con significado de if.', 'will después del conector.'],
    remember: 'Unless ya lleva el "no" dentro.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — unless', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/unless' },
    { name: 'Oxford Learner\'s Dictionaries — case (in case)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/case_1' },
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' }
  ],
  verification: 'Significados de unless, as long as, provided (that), in case y even if revisados con las entradas del diccionario Oxford para estudiantes y la descripción de oraciones condicionales. Transcripciones pendientes de contraste entrada por entrada.'
};
