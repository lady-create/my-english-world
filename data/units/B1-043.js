export default {
  id: 'B1-043',
  objective: 'Distinguir say y tell en estilo directo e indirecto, y conocer las colocaciones fijas de cada uno.',
  learn: [
    'tell + persona: She told me (that) she was tired. (✗ She told that…)',
    'say + (to + persona) opcional: She said (to me) that she was tired. (✗ She said me…)',
    'Colocaciones con tell: tell the truth, tell a lie, tell a story, tell a joke, tell the time, tell the difference.',
    'Colocaciones con say: say hello / goodbye, say sorry, say yes / no, say a word, say something.'
  ],
  realLife: 'Es uno de los errores más comunes de hispanohablantes ("She said me…"). Dominarlo hace que tu inglés suene mucho más correcto.',
  prereq: ['B1-041 Reported Statements', 'B1-042 Tense Backshift'],
  sections: [
    { type: 'grammar', title: '1. La regla principal', html: `
<table class="t"><tr><th>say</th><th>tell</th></tr>
<tr><td><i>She <b>said</b> (that) she was tired.</i></td><td><i>She <b>told me</b> (that) she was tired.</i></td></tr>
<tr><td><i>She <b>said to me</b> that she was tired.</i> (menos común)</td><td>✗ <i>She told that she was tired.</i></td></tr>
<tr><td>✗ <i>She said me that…</i></td><td><i>Tell <b>us</b> what happened!</i></td></tr></table>
<p>Truco: <b>tell</b> necesita saber <b>a quién</b> (tell <b>someone</b>). <b>say</b> se centra en <b>las palabras</b>.</p>
<p>En estilo directo se usa sobre todo <b>say</b>: <i>"I'm home," she <b>said</b>.</i></p>` },
    { type: 'grammar', title: '2. Expresiones fijas', html: `
<div class="card inner"><p><b>tell</b> (sin persona también): <i>tell the truth, tell a lie, tell a story, tell a joke, tell the time, tell the difference</i></p>
<p><i>Always <b>tell the truth</b>. Can you <b>tell the difference</b> between them?</i></p></div>
<div class="card inner"><p><b>say</b>: <i>say hello, say goodbye, say sorry, say please, say yes / no, say a prayer, say something / nothing</i></p>
<p><i>He left without <b>saying goodbye</b>. Don't <b>say anything</b>!</i></p></div>
<p><b>tell</b> también se usa para instrucciones: <i>She <b>told me to</b> wait.</i> (lo verás en B1-045)</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'tell (told)', es: 'decir (a alguien), contar', sounds: 'TÉL / TÓULD', ipa: 'ˈtɛl / ˈtoʊld', ex: 'She told me she was tired.', exEs: 'Me dijo que estaba cansada.', notes: '' },
      { en: 'tell the truth', es: 'decir la verdad', sounds: 'tel da TRÚZ', ipa: 'ˈtɛl ðə ˈtruθ', ex: 'Please tell the truth.', exEs: 'Por favor, di la verdad.', notes: '' },
      { en: 'tell a lie', es: 'mentir', sounds: 'tel a LÁI', ipa: 'ˈtɛl ə ˈlaɪ', ex: "He told a lie.", exEs: 'Dijo una mentira.', notes: '' },
      { en: 'tell a joke', es: 'contar un chiste', sounds: 'tel a YÓUK', ipa: 'ˈtɛl ə ˈdʒoʊk', ex: 'My uncle tells great jokes.', exEs: 'Mi tío cuenta chistes geniales.', notes: '' },
      { en: 'tell a story', es: 'contar una historia', sounds: 'tel a STÓ-ri', ipa: 'ˈtɛl ə ˈstɔri', ex: 'Grandma told us a story.', exEs: 'La abuela nos contó una historia.', notes: '' },
      { en: 'tell the difference', es: 'notar la diferencia', sounds: 'tel da DÍ-frens', ipa: 'ˈtɛl ðə ˈdɪfrəns', ex: "I can't tell the difference.", exEs: 'No noto la diferencia.', notes: '' },
      { en: 'tell the time', es: 'decir / leer la hora', sounds: 'tel da TÁIM', ipa: 'ˈtɛl ðə ˈtaɪm', ex: 'My son is learning to tell the time.', exEs: 'Mi hijo está aprendiendo a leer la hora.', notes: '' },
      { en: 'say goodbye', es: 'despedirse', sounds: 'sei gud-BÁI', ipa: 'ˈseɪ ɡʊdˈbaɪ', ex: 'He left without saying goodbye.', exEs: 'Se fue sin despedirse.', notes: '' },
      { en: 'say sorry', es: 'pedir perdón', sounds: 'sei SÓ-ri', ipa: 'ˈseɪ ˈsɑri', ex: 'Say sorry to your brother.', exEs: 'Pídele perdón a tu hermano.', notes: '' },
      { en: 'say hello', es: 'saludar', sounds: 'sei je-LÓU', ipa: 'ˈseɪ həˈloʊ', ex: 'Say hello to your mom for me.', exEs: 'Saluda a tu mamá de mi parte.', notes: '' },
      { en: 'secret', es: 'secreto', sounds: 'SÍI-krit', ipa: 'ˈsikrət', ex: "Can you keep a secret? Don't tell anyone.", exEs: '¿Puedes guardar un secreto? No le digas a nadie.', notes: '' },
      { en: 'anyone', es: 'nadie (en negativas), alguien', sounds: 'É-ni-uan', ipa: 'ˈɛniˌwʌn', ex: "Don't tell anyone.", exEs: 'No le digas a nadie.', notes: '' }
    ] },
    { type: 'pron', title: '4. said /sɛd/ y told /toʊld/', html: `<p><b>told</b> tiene el diptongo /oʊ/ y una /l/ oscura: "tould". <b>said</b> es /sɛd/. Practica la diferencia entre <i>tell</i> /tɛl/ y <i>tall</i> /tɔl/.</p>`,
      items: [{ en: 'She told me she was tired.', ipa: 'ʃi ˈtoʊld mi ʃi wəz ˈtaɪərd' }, { en: 'He said goodbye.', ipa: 'hi ˈsɛd ɡʊdˈbaɪ' }, { en: 'Tell the truth.', ipa: 'ˈtɛl ðə ˈtruθ' }, { en: 'told', ipa: 'ˈtoʊld' }] },
    { type: 'secrets', items: [
      { t: 'El error número 1', d: '"She said me" es el error más típico. Si hay persona justo después, usa told: "She told me".' },
      { t: 'Decir hola de mi parte', d: '"Say hello to your family for me" o "Say hi to Ana!" es una despedida muy cálida.' },
      { t: 'Tell me about it', d: '"Tell me about it!" también puede significar "¡Ni me lo digas!" cuando estás de acuerdo con una queja.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un secreto', lines: [
      { who: 'Friend', en: "Can I tell you a secret? You can't tell anyone.", es: '¿Te puedo contar un secreto? No le puedes decir a nadie.' },
      { who: 'You', en: "Of course. I won't say anything.", es: 'Claro. No diré nada.' },
      { who: 'Friend', en: "Diego told me he's going to propose to Ana!", es: '¡Diego me dijo que le va a pedir matrimonio a Ana!' },
      { who: 'You', en: "Really? What did he say exactly?", es: '¿En serio? ¿Qué dijo exactamente?' },
      { who: 'Friend', en: "He said he had bought a ring and told me to keep it quiet.", es: 'Dijo que había comprado un anillo y me dijo que no lo contara.' },
      { who: 'You', en: "I promise I'll tell the truth if she asks: I know nothing!", es: 'Prometo decir la verdad si ella pregunta: ¡no sé nada!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ me she was tired.', options: ['told', 'said'], answer: 0, explain: 'Persona → told.' },
    { type: 'mc', q: 'He ___ he was busy.', options: ['said', 'told'], answer: 0, explain: 'Sin persona → said.' },
    { type: 'mc', q: 'Please ___ the truth.', options: ['tell', 'say'], answer: 0, explain: 'tell the truth.' },
    { type: 'fill', q: 'He left without ___ goodbye. (say)', answers: ['saying'], explain: 'say goodbye.' },
    { type: 'fill', q: 'My uncle ___ great jokes. (contar, presente)', answers: ['tells'], explain: 'tell a joke.' },
    { type: 'fill', q: "Don't tell ___ . (nadie)", answers: ['anyone', 'anybody'], explain: 'anyone.' },
    { type: 'match', pairs: [['tell a lie', 'mentir'], ['say sorry', 'pedir perdón'], ['tell the time', 'leer la hora'], ['say hello', 'saludar']], explain: 'Colocaciones.' },
    { type: 'fix', q: 'Corrige: "She said me that she was hungry."', answers: ['She told me that she was hungry.', 'She told me she was hungry.', 'She said that she was hungry.', 'She said she was hungry.'], explain: 'told me / said.' },
    { type: 'translate', dir: 'es-en', q: 'Me dijo que estaba cansada.', answers: ['She told me she was tired', 'She told me that she was tired', 'She said she was tired'], explain: 'told me.' },
    { type: 'speak', say: "My friend told me a secret, but I won't say anything.", es: 'Usa tell y say en una frase.' }
  ],
  test: [
    { type: 'mc', q: '"I\'m home," she ___ .', options: ['said', 'told'], answer: 0, explain: 'Estilo directo → said.' },
    { type: 'mc', q: "I can't ___ the difference.", options: ['tell', 'say'], answer: 0, explain: 'tell the difference.' },
    { type: 'mc', q: '___ hello to your mom for me.', options: ['Say', 'Tell'], answer: 0, explain: 'say hello.' },
    { type: 'mc', q: 'She ___ that she was tired. (sin persona)', options: ['said', 'told'], answer: 0, explain: 'said.' },
    { type: 'listen', say: 'She told me she was tired.', options: ['She told me she was tired.', 'She said she was tired.', 'She tells me she is tired.'], answer: 0, explain: 'told me.' },
    { type: 'fill', q: 'Grandma ___ us a story last night.', answers: ['told'], explain: 'tell → told.' },
    { type: 'fill', q: '___ sorry to your brother!', answers: ['Say'], explain: 'say sorry.' },
    { type: 'fix', q: 'Corrige: "He told that he would come."', answers: ['He said that he would come.', 'He said he would come.', 'He told me that he would come.', 'He told me he would come.'], explain: 'told + persona.' },
    { type: 'translate', dir: 'es-en', q: 'Dijo una mentira.', answers: ['He told a lie', 'She told a lie'], explain: 'tell a lie.' },
    { type: 'order', words: ['me', 'she', 'told', 'secret', 'a'], answer: 'she told me a secret', explain: 'tell + persona + cosa.' }
  ],
  summary: {
    rules: ['tell + persona (+ that…).', 'say (+ to persona) (+ that…).', 'tell the truth / a lie / a story / a joke; say hello / goodbye / sorry.'],
    avoid: ['"said me".', '"told that" sin persona.'],
    remember: 'Tell someone; say something.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — say', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/say_1' },
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' }
  ],
  verification: 'Patrones de say y tell y sus colocaciones revisados con la entrada say del diccionario Oxford para estudiantes y la descripción del estilo indirecto. Personas del diálogo ficticias. Transcripciones pendientes de contraste entrada por entrada.'
};
