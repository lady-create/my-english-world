export default {
  id: 'A0-018',
  objective: 'Pronunciar los dos sonidos de "th": /θ/ (think) y /ð/ (this), y distinguirlos de /t/, /d/, /s/ y /f/.',
  learn: ['Cómo colocar la lengua para /θ/ y /ð/.', 'Cuándo "th" suena /θ/ y cuándo /ð/.', 'Las palabras más frecuentes con th.', 'Qué hacen otros acentos con th.'],
  realLife: 'the, this, that, they, there, think, thank you… "th" está en las palabras más frecuentes del inglés. Dominarlo mejora tu pronunciación en casi todas las frases.',
  prereq: ['A0-017 New Consonants'],
  sections: [
    { type: 'text', title: '1. Dos sonidos, una escritura', html: `
<p>Las letras <b>th</b> representan dos sonidos:</p>
<table class="t"><tr><th>IPA</th><th>Tipo</th><th>Ejemplos</th><th>Parecido en español</th></tr>
<tr><td>/θ/</td><td>sordo (sin voz)</td><td>think, thank, three, month, birthday</td><td>la "z" / "c" del español de España: "zapato"</td></tr>
<tr><td>/ð/</td><td>sonoro (con voz)</td><td>the, this, that, they, mother, with</td><td>la "d" suave entre vocales: "cada", "nada"</td></tr></table>
<p><b>Cómo se hace:</b> saca un poquito la punta de la lengua entre los dientes (o apóyala detrás de los dientes de arriba) y deja salir el aire. Para /θ/ sin voz; para /ð/ con vibración.</p>` },
    { type: 'grammar', title: '2. ¿/θ/ o /ð/? Tendencias útiles', html: `
<ul><li>Las <b>palabras gramaticales</b> (artículos, pronombres, demostrativos, adverbios) usan <b>/ð/</b>: the, this, that, these, those, they, them, their, there, then, than.</li>
<li>Los <b>sustantivos, verbos y adjetivos</b> al principio suelen usar <b>/θ/</b>: think, thing, three, thank, Thursday.</li>
<li><b>Entre vocales</b> suele ser /ð/: mother, father, brother, weather.</li>
<li>Al final, muchas veces /θ/: month, mouth, both, tooth (pero <i>with</i> varía: /wɪð/ o /wɪθ/).</li></ul>
<p>Son tendencias, no reglas absolutas: confirma con el audio.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'the', es: 'el, la, los, las', sounds: 'de (d suave) / di', ipa: 'ðə', ex: 'The book is on the table.', exEs: 'El libro está sobre la mesa.', notes: 'Delante de vocal suena /ði/: the apple. Lo estudiarás en A0-033.' },
      { en: 'they', es: 'ellos, ellas', sounds: 'déi (d suave)', ipa: 'ðeɪ', ex: 'They are my friends.', exEs: 'Ellos son mis amigos.', notes: '' },
      { en: 'three', es: 'tres', sounds: 'zrii (z de España)', ipa: 'θri', ex: 'I have three cats.', exEs: 'Tengo tres gatos.', notes: 'No digas "tree" (árbol) ni "free" (gratis).' },
      { en: 'thing', es: 'cosa', sounds: 'zing', ipa: 'θɪŋ', ex: 'What is this thing?', exEs: '¿Qué es esta cosa?', notes: '' },
      { en: 'mother', es: 'madre', sounds: 'MÁ-der (d suave)', ipa: 'ˈmʌðər', ex: 'My mother is a teacher.', exEs: 'Mi madre es profesora.', notes: '' },
      { en: 'month', es: 'mes', sounds: 'manz', ipa: 'mʌnθ', ex: 'December is my favorite month.', exEs: 'Diciembre es mi mes favorito.', notes: 'Plural months: /mʌnθs/, un grupo difícil; muchos hablantes lo simplifican.' },
      { en: 'birthday', es: 'cumpleaños', sounds: 'BÉRZ-dei', ipa: 'ˈbərθˌdeɪ', ex: 'Happy birthday!', exEs: '¡Feliz cumpleaños!', notes: '' },
      { en: 'Thursday', es: 'jueves', sounds: 'ZÉRZ-dei', ipa: 'ˈθərzdeɪ', ex: 'See you on Thursday.', exEs: 'Nos vemos el jueves.', notes: 'Con mayúscula: los días se escriben siempre así en inglés.' }
    ] },
    { type: 'pron', title: '4. Pares mínimos con th', html: `<p>Escucha y repite. Exagera al principio sacando la lengua; con la práctica, el movimiento será más pequeño.</p>`,
      items: [{ en: 'three, tree, free', ipa: 'θri · tri · fri' }, { en: 'think, sink', ipa: 'θɪŋk · sɪŋk' }, { en: 'they, day', ipa: 'ðeɪ · deɪ' }, { en: 'mother', ipa: 'ˈmʌðər' }] },
    { type: 'secrets', items: [
      { t: 'Ventaja del español de España', d: 'Si tu variedad del español distingue "casa" y "caza", ya sabes hacer /θ/. Si no (como en Perú y casi toda América), es un sonido nuevo: practícalo a diario unos minutos.' },
      { t: 'Otros acentos también lo cambian', d: 'En algunas variedades del inglés (por ejemplo, partes de Irlanda o del inglés afroamericano) th se pronuncia distinto, como /t/, /d/ o /f/. No es incorrecto en esas variedades, pero para la variedad estándar aprende /θ/ y /ð/.' },
      { t: 'three, tree, free', d: 'Tres palabras que un hispanohablante suele confundir: three (tres), tree (árbol), free (gratis, libre). Practicarlas juntas es un gran ejercicio.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un cumpleaños', lines: [
      { who: 'Friend', en: 'When is your birthday?', es: '¿Cuándo es tu cumpleaños?' },
      { who: 'You', en: 'This Thursday! The third.', es: '¡Este jueves! El tres.' },
      { who: 'Friend', en: 'Happy birthday in advance!', es: '¡Feliz cumpleaños por adelantado!' },
      { who: 'You', en: 'Thank you!', es: '¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'three', options: ['tree', 'three', 'free'], answer: 1, explain: 'three /θri/.' },
    { type: 'listen', say: 'think', options: ['sink', 'think', 'thing'], answer: 1, explain: 'think /θɪŋk/.' },
    { type: 'listen', say: 'they', options: ['day', 'they', 'say'], answer: 1, explain: 'they /ðeɪ/.' },
    { type: 'mc', q: '¿Qué palabra tiene /ð/ (con voz)?', options: ['thank', 'this', 'three'], answer: 1, explain: 'this /ðɪs/: palabra gramatical.' },
    { type: 'mc', q: 'Para pronunciar th…', options: ['la lengua toca los dientes de arriba o sale un poco entre ellos', 'se juntan los labios', 'se hace una t fuerte'], answer: 0, explain: 'Lengua en los dientes.' },
    { type: 'match', pairs: [['three', 'tres'], ['tree', 'árbol'], ['free', 'gratis'], ['thing', 'cosa']], explain: 'Cuidado con los parecidos.' },
    { type: 'speak', say: 'I think the three things are there.', es: 'Creo que las tres cosas están allí.' }
  ],
  test: [
    { type: 'listen', say: 'tree', options: ['three', 'tree', 'free'], answer: 1, explain: 'tree /tri/: árbol.' },
    { type: 'listen', say: 'mother', options: ['mother', 'mudder', 'moth'], answer: 0, explain: 'mother /ˈmʌðər/.' },
    { type: 'listen', say: 'month', options: ['month', 'mouth', 'much'], answer: 0, explain: 'month /mʌnθ/.' },
    { type: 'mc', q: '¿Qué palabra tiene /θ/ (sin voz)?', options: ['the', 'they', 'Thursday'], answer: 2, explain: 'Thursday /ˈθərzdeɪ/.' },
    { type: 'mc', q: 'Palabras como the, this, they, there usan…', options: ['/θ/', '/ð/'], answer: 1, explain: 'Las palabras gramaticales usan /ð/.' },
    { type: 'mc', q: 'En el español de España, /θ/ se parece a…', options: ['la j de "jamón"', 'la z de "zapato"', 'la s de "sol"'], answer: 1, explain: 'La z de España.' },
    { type: 'mc', q: '"free" significa…', options: ['tres', 'gratis, libre', 'árbol'], answer: 1, explain: 'free = gratis/libre.' },
    { type: 'translate', dir: 'es-en', q: '¡Feliz cumpleaños!', answers: ['Happy birthday!', 'Happy birthday', 'Happy Birthday!'], explain: 'birthday /ˈbərθˌdeɪ/.' },
    { type: 'translate', dir: 'en-es', q: 'They are my friends.', answers: ['Ellos son mis amigos', 'Ellos son mis amigos.', 'Son mis amigos', 'Son mis amigos.', 'Ellas son mis amigas', 'Ellas son mis amigas.'], explain: 'they = ellos/ellas.' },
    { type: 'fill', q: 'I have ___ cats. (tres)', answers: ['three'], explain: 'three /θri/.' }
  ],
  summary: {
    rules: ['/θ/ sin voz: think, three, thank. /ð/ con voz: the, this, they, mother.', 'Palabras gramaticales → /ð/.', 'La lengua toca o sale entre los dientes.'],
    avoid: ['Decir "tree" o "free" en lugar de three.', 'Decir "de" con d fuerte en lugar de /ðə/.'],
    remember: 'Practica a diario: three, tree, free.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key (/θ/ thin, /ð/ then)', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Símbolos según Oxford (consultado). Tendencias /θ/–/ð/ descritas como tendencias, no reglas. Transcripciones: convención americana estándar.'
};
