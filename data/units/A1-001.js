export default {
  id: 'A1-001',
  objective: 'Usar el Present Simple en afirmativa para hablar de hábitos, rutinas, hechos y gustos: I work, you live, we study, they like…',
  learn: [
    'Para qué sirve el Present Simple y en qué se parece y se diferencia del presente español.',
    'Cómo se forma la afirmativa con I, you, we y they (el verbo no cambia).',
    'Que con he, she e it el verbo lleva -s (lo estudiarás a fondo en A1-002 y A1-003).',
    'Diez verbos muy frecuentes para hablar de tu vida diaria.'
  ],
  realLife: 'Es el tiempo verbal que más usarás al presentarte: dónde vives, en qué trabajas, qué estudias y qué te gusta.',
  prereq: ['Nivel A0 (pronombres y TO BE)'],
  sections: [
    { type: 'text', title: '1. ¿Para qué sirve el Present Simple?', html: `
<p>El Present Simple expresa cosas que son <b>generalmente ciertas</b> o que <b>se repiten</b>, no lo que pasa justo ahora:</p>
<ul><li><b>Hábitos y rutinas:</b> <i>I drink coffee every morning.</i> (Tomo café todas las mañanas.)</li>
<li><b>Hechos permanentes:</b> <i>I live in Lima.</i> (Vivo en Lima.)</li>
<li><b>Verdades generales:</b> <i>Water boils at 100 °C.</i> (El agua hierve a 100 °C.)</li>
<li><b>Gustos y opiniones:</b> <i>I like music.</i> (Me gusta la música.)</li></ul>
<p>Ojo: en español "Estudio inglés" puede significar "lo estudio en general" o "lo estoy estudiando ahora mismo". En inglés son dos tiempos distintos. <i>I study English</i> = en general. <i>I'm studying English (now)</i> = en este momento; lo verás en el módulo 3.</p>` },
    { type: 'grammar', title: '2. La forma: sujeto + verbo', html: `
<p>Con <b>I, you, we, they</b> el verbo se usa tal cual aparece en el diccionario (la forma base, sin <i>to</i>):</p>
<table class="t"><tr><th>Sujeto</th><th>Verbo</th><th>Ejemplo</th><th>Traducción</th></tr>
<tr><td>I</td><td>work</td><td>I work in an office.</td><td>Trabajo en una oficina.</td></tr>
<tr><td>You</td><td>work</td><td>You work hard.</td><td>Trabajas mucho. / Ustedes trabajan mucho.</td></tr>
<tr><td>We</td><td>work</td><td>We work on Saturdays.</td><td>Trabajamos los sábados.</td></tr>
<tr><td>They</td><td>work</td><td>They work at home.</td><td>Trabajan en casa.</td></tr>
<tr><td><b>He / She / It</b></td><td><b>works</b></td><td>She works in a bank.</td><td>Ella trabaja en un banco.</td></tr></table>
<p><b>Tres diferencias clave con el español:</b></p>
<ol><li><b>El sujeto es obligatorio.</b> En español dices "Trabajo"; en inglés hay que decir <i>I work</i>. "Work in a bank" sin sujeto es incorrecto.</li>
<li><b>No se usa TO BE con otro verbo.</b> "I am work" es un error muy común. Es <i>I work</i>.</li>
<li><b>Solo la tercera persona singular cambia:</b> he/she/it + verbo + <b>-s</b>. Las demás personas son idénticas.</li></ol>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad: verbos de todos los días', items: [
      { en: 'live', es: 'vivir', sounds: 'liv (i corta)', ipa: 'lɪv', ex: 'I live in Lima.', exEs: 'Vivo en Lima.', notes: 'La i es corta /ɪ/. Si la alargas suena a leave (irse). Se dice live IN + ciudad o país.' },
      { en: 'work', es: 'trabajar', sounds: 'uérk (r suave)', ipa: 'wɜrk', ex: 'We work from Monday to Friday.', exEs: 'Trabajamos de lunes a viernes.', notes: 'La vocal /ɜr/ no existe en español: labios relajados, lengua en el centro y la r americana.' },
      { en: 'study', es: 'estudiar', sounds: 'STÁdi', ipa: 'ˈstʌdi', ex: 'They study at night.', exEs: 'Estudian de noche.', notes: 'Empieza con /st/, sin "e" delante: no digas "estudy".' },
      { en: 'speak', es: 'hablar (un idioma)', sounds: 'spík', ipa: 'spik', ex: 'I speak Spanish and a little English.', exEs: 'Hablo español y un poco de inglés.', notes: 'Para idiomas se usa speak, no talk. Sin "e" delante: /sp/.' },
      { en: 'like', es: 'gustar (a alguien)', sounds: 'láik', ipa: 'laɪk', ex: 'I like coffee.', exEs: 'Me gusta el café.', notes: 'La estructura es al revés que en español: la persona es el sujeto. "Me gusta el café" = I like coffee.' },
      { en: 'have', es: 'tener', sounds: 'jav (a abierta)', ipa: 'hæv', ex: 'We have two cats.', exEs: 'Tenemos dos gatos.', notes: 'Con he/she/it es irregular: has. Lo verás en el módulo 4.' },
      { en: 'eat', es: 'comer', sounds: 'ít', ipa: 'it', ex: 'They eat rice every day.', exEs: 'Comen arroz todos los días.', notes: 'Vocal larga /i/ como en "sí".' },
      { en: 'drink', es: 'beber, tomar (bebida)', sounds: 'drink (i corta)', ipa: 'drɪŋk', ex: 'I drink water at work.', exEs: 'Tomo agua en el trabajo.', notes: 'nk suena /ŋk/: la n se pronuncia en la parte de atrás de la boca.' },
      { en: 'go', es: 'ir', sounds: 'góu', ipa: 'ɡoʊ', ex: 'We go to the gym on Mondays.', exEs: 'Vamos al gimnasio los lunes.', notes: 'Con he/she/it: goes /ɡoʊz/.' },
      { en: 'every day', es: 'todos los días', sounds: 'ÉVri déi', ipa: 'ˈɛvri ˈdeɪ', ex: 'I study English every day.', exEs: 'Estudio inglés todos los días.', notes: 'Separado: every day (todos los días). Junto, everyday es un adjetivo: everyday life (la vida cotidiana).' }
    ] },
    { type: 'pron', title: '4. Pronunciación: el sujeto y el verbo van unidos', html: `<p>En la frase hablada el pronombre es débil y se une al verbo, que lleva el acento: <i>I WORK</i>, <i>we LIVE</i>, <i>they STUDY</i>. Escucha y repite sin pausa entre las dos palabras.</p>`,
      items: [{ en: 'I live in Lima.', ipa: 'aɪ ˈlɪv ɪn ˈlimə' }, { en: 'We work at home.', ipa: 'wi ˈwɜrk ət ˈhoʊm' }, { en: 'They speak English.', ipa: 'ðeɪ ˈspik ˈɪŋɡlɪʃ' }, { en: 'I like coffee.', ipa: 'aɪ ˈlaɪk ˈkɔfi' }] },
    { type: 'secrets', items: [
      { t: 'El sujeto nunca desaparece', d: 'Como el verbo inglés casi no cambia, el pronombre es lo único que dice quién hace la acción. Por eso es obligatorio: "Live in Lima" no se entiende; I live in Lima, sí.' },
      { t: 'Adiós al "I am work"', d: 'Muchos hispanohablantes añaden am porque piensan en "yo soy/estoy". En el Present Simple no hay TO BE: sujeto + verbo y listo.' },
      { t: 'Gustar al revés', d: 'Piensa en like como "apreciar": I like music = yo aprecio la música = me gusta la música. Así nunca dirás "Me like".' },
      { t: 'Nativos de verdad', d: 'En conversación se usa mucho el Present Simple para presentarse: "I work in marketing", "I live downtown", "I have two kids". Con tres frases así ya tienes una presentación completa.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: conociendo a alguien', lines: [
      { who: 'Mark', en: 'So, where do you live?', es: 'Y, ¿dónde vives?' },
      { who: 'You', en: 'I live in Lima, in Miraflores.', es: 'Vivo en Lima, en Miraflores.' },
      { who: 'Mark', en: 'Nice! And what do you do?', es: '¡Qué bien! ¿Y a qué te dedicas?' },
      { who: 'You', en: 'I work in a hospital. I study English at night.', es: 'Trabajo en un hospital. Estudio inglés de noche.' },
      { who: 'Mark', en: 'Cool. My wife and I study Spanish!', es: '¡Genial! ¡Mi esposa y yo estudiamos español!' },
      { who: 'You', en: 'Great! We speak the same languages, then.', es: '¡Genial! Entonces hablamos los mismos idiomas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I am live in Lima.', 'I live in Lima.', 'Live in Lima.'], answer: 1, explain: 'Sujeto + verbo, sin TO BE: I live in Lima.' },
    { type: 'mc', q: 'They ___ English at school.', options: ['study', 'studies', 'are study'], answer: 0, explain: 'Con they el verbo va en forma base: they study.' },
    { type: 'mc', q: 'She ___ in a bank.', options: ['work', 'works', 'is work'], answer: 1, explain: 'Con he/she/it el verbo lleva -s: she works.' },
    { type: 'fill', q: 'We ___ (drink) coffee every morning.', answers: ['drink'], explain: 'we + forma base: we drink.' },
    { type: 'fill', q: 'I ___ (like) music.', answers: ['like'], explain: 'I like music = me gusta la música.' },
    { type: 'order', words: ['in', 'They', 'Peru', 'live'], answer: 'They live in Peru', explain: 'Sujeto + verbo + lugar.' },
    { type: 'match', pairs: [['live', 'vivir'], ['work', 'trabajar'], ['speak', 'hablar (un idioma)'], ['drink', 'beber']], explain: 'Verbos básicos de la unidad.' },
    { type: 'fix', q: 'Corrige: "I am work in an office."', answers: ['I work in an office', "I work in an office."], explain: 'Sin am: I work in an office.' },
    { type: 'listen', say: 'live', options: ['live', 'leave', 'love'], answer: 0, explain: 'live /lɪv/ tiene la i corta.' },
    { type: 'translate', dir: 'es-en', q: 'Me gusta el café.', answers: ['I like coffee', 'I like coffee.'], explain: 'La persona es el sujeto: I like coffee.' },
    { type: 'speak', say: 'I live in Lima. I work in an office. I study English every day.', es: 'Vivo en Lima. Trabajo en una oficina. Estudio inglés todos los días.' }
  ],
  test: [
    { type: 'mc', q: 'El Present Simple se usa para…', options: ['lo que pasa justo ahora', 'hábitos, rutinas y hechos generales', 'solo el futuro'], answer: 1, explain: 'Hábitos, rutinas, hechos y gustos.' },
    { type: 'mc', q: 'You and I ___ in the same city.', options: ['lives', 'live', 'are live'], answer: 1, explain: 'You and I = we → live.' },
    { type: 'mc', q: '¿Qué oración es correcta?', options: ['Speak English.', 'I speak English.', 'I speaks English.'], answer: 1, explain: 'Sujeto obligatorio y forma base con I.' },
    { type: 'mc', q: 'My parents ___ rice every day.', options: ['eat', 'eats', 'are eat'], answer: 0, explain: 'My parents = they → eat.' },
    { type: 'fill', q: 'We ___ (go) to the gym on Mondays.', answers: ['go'], explain: 'we go.' },
    { type: 'fill', q: 'I ___ (have) two cats.', answers: ['have'], explain: 'I have.' },
    { type: 'fix', q: 'Corrige: "Work in a hospital." (Trabajo en un hospital)', answers: ['I work in a hospital', 'I work in a hospital.'], explain: 'Falta el sujeto: I work in a hospital.' },
    { type: 'order', words: ['every', 'English', 'I', 'study', 'day'], answer: 'I study English every day', explain: 'Sujeto + verbo + objeto + expresión de tiempo al final.' },
    { type: 'listen', say: 'work', options: ['walk', 'work', 'week'], answer: 1, explain: 'work /wɜrk/.' },
    { type: 'translate', dir: 'es-en', q: 'Vivimos en Perú.', answers: ['We live in Peru', 'We live in Peru.'], explain: 'live IN + país.' },
    { type: 'translate', dir: 'en-es', q: 'They speak Spanish.', answers: ['Hablan español', 'Ellos hablan español', 'Ellas hablan español', 'Ustedes hablan español'], explain: 'speak + idioma = hablar.' }
  ],
  summary: {
    rules: ['Present Simple = hábitos, rutinas, hechos y gustos.', 'I / you / we / they + forma base del verbo: I work.', 'He / she / it + verbo + -s: she works.', 'El sujeto siempre se dice y no se usa TO BE con otro verbo.'],
    avoid: ['"I am work" (sin am).', '"Live in Lima" sin sujeto.', '"Me like coffee" (es I like coffee).'],
    remember: 'Sujeto + verbo. Solo he/she/it añade -s.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Present simple (I work)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/present-simple-i-work' },
    { name: 'British Council LearnEnglish — Present simple', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-simple' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council (nivel A1). Transcripciones según la convención americana estándar (clave de Oxford); pendientes de contraste entrada por entrada con el diccionario.'
};
