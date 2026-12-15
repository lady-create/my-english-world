export default {
  id: 'B1-058',
  objective: 'Describir personas, objetos y lugares con detalle usando oraciones de relativo y frases descriptivas.',
  learn: [
    'Las oraciones de relativo añaden detalles: a woman who always wears a red hat, a bag which has two pockets.',
    'Otras estructuras útiles: with + rasgo (a man with a beard), in + ropa (the girl in the blue dress).',
    'Para objetos: forma, material, uso: It\'s a thing that you use to open bottles.',
    'Orden general de adjetivos: opinión → tamaño → edad → forma → color → origen → material + sustantivo.'
  ],
  realLife: 'Sirve para reconocer a alguien en un aeropuerto, describir un objeto perdido, explicar algo cuya palabra no recuerdas o recomendar un lugar.',
  prereq: ['B1-051 Who, Which and That', 'B1-053 Defining Relative Clauses', 'B1-057 Combining Sentences'],
  sections: [
    { type: 'grammar', title: '1. Describir personas', html: `
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>who + verbo</td><td><i>She's the woman <b>who always wears a red hat</b>.</i></td></tr>
<tr><td>with + rasgo</td><td><i>He's the tall man <b>with a gray beard</b>.</i></td></tr>
<tr><td>in + ropa</td><td><i>Look for the girl <b>in the yellow jacket</b>.</i></td></tr>
<tr><td>-ing (= who is…)</td><td><i>The man <b>standing by the door</b> is my boss.</i></td></tr></table>
<div class="card inner"><p><i>The man standing by the door</i> = <i>The man who is standing by the door</i>. Es una forma reducida muy común.</p></div>` },
    { type: 'grammar', title: '2. Describir objetos y lugares', html: `
<table class="t"><tr><th>Para…</th><th>Ejemplo</th></tr>
<tr><td>uso</td><td><i>It's a thing <b>that you use to</b> open bottles.</i> / <i>It's <b>for</b> opening bottles.</i></td></tr>
<tr><td>aspecto</td><td><i>It's a small black bag <b>which has two pockets</b>.</i></td></tr>
<tr><td>material</td><td><i>It's <b>made of</b> leather.</i></td></tr>
<tr><td>lugar</td><td><i>It's a quiet town <b>where people grow coffee</b>.</i></td></tr></table>
<div class="card inner"><p><b>Orden de adjetivos:</b> <i>a <b>lovely small old round brown Peruvian wooden</b> table</i> (opinión, tamaño, edad, forma, color, origen, material). En la práctica se usan 2 o 3: <i>a small black leather bag</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'beard', es: 'barba', sounds: 'BÍRD', ipa: 'ˈbɪrd', ex: 'He has a gray beard.', exEs: 'Tiene barba canosa.', notes: '' },
      { en: 'curly hair', es: 'pelo rizado', sounds: 'KÉR-li JÉR', ipa: 'ˈkərli ˈhɛr', ex: 'She has long curly hair.', exEs: 'Tiene el pelo largo y rizado.', notes: 'straight = lacio.' },
      { en: 'glasses', es: 'lentes, gafas', sounds: 'GLÁ-sis', ipa: 'ˈglæsəz', ex: 'The woman with glasses is my teacher.', exEs: 'La mujer con lentes es mi profesora.', notes: '' },
      { en: 'jacket', es: 'chaqueta, casaca', sounds: 'YÁ-kit', ipa: 'ˈdʒækət', ex: 'Look for the girl in the yellow jacket.', exEs: 'Busca a la chica de la casaca amarilla.', notes: '' },
      { en: 'pocket', es: 'bolsillo', sounds: 'PÓ-kit', ipa: 'ˈpɑkət', ex: 'The bag has two pockets.', exEs: 'La bolsa tiene dos bolsillos.', notes: '' },
      { en: 'leather', es: 'cuero', sounds: 'LÉ-zer', ipa: 'ˈlɛðər', ex: "It's made of leather.", exEs: 'Es de cuero.', notes: '' },
      { en: 'wooden', es: 'de madera', sounds: 'GÚ-den', ipa: 'ˈwʊdən', ex: 'a small wooden box', exEs: 'una pequeña caja de madera', notes: '' },
      { en: 'round', es: 'redondo', sounds: 'RÁUND', ipa: 'ˈraʊnd', ex: 'a round table', exEs: 'una mesa redonda', notes: '' },
      { en: 'striped', es: 'a rayas', sounds: 'STRÁIPT', ipa: 'ˈstraɪpt', ex: 'He is wearing a striped shirt.', exEs: 'Lleva una camisa a rayas.', notes: '' },
      { en: 'slim', es: 'delgado', sounds: 'SLÍM', ipa: 'ˈslɪm', ex: 'She is tall and slim.', exEs: 'Es alta y delgada.', notes: 'Más amable que thin.' },
      { en: 'middle-aged', es: 'de mediana edad', sounds: 'mi-del-ÉIYD', ipa: 'ˌmɪdəl ˈeɪdʒd', ex: 'a middle-aged man', exEs: 'un hombre de mediana edad', notes: '' },
      { en: 'quiet', es: 'tranquilo, silencioso', sounds: 'KUÁI-et', ipa: 'ˈkwaɪət', ex: "It's a quiet town.", exEs: 'Es un pueblo tranquilo.', notes: 'No confundir con quite.' }
    ] },
    { type: 'pron', title: '4. Sonidos difíciles', html: `<p><i>leather</i> y <i>with</i> llevan th: en <i>leather</i> es sonora /ð/. <i>beard</i> rima con <i>weird</i>, no con <i>bread</i>. <i>quiet</i> tiene dos sílabas /ˈkwaɪ.ət/; <i>quite</i> tiene una.</p>`,
      items: [{ en: 'beard', ipa: 'ˈbɪrd' }, { en: 'leather', ipa: 'ˈlɛðər' }, { en: 'quiet', ipa: 'ˈkwaɪət' }, { en: 'He is the tall man with a gray beard.', ipa: 'hi ɪz ðə ˈtɔl ˈmæn wɪð ə ˈgreɪ ˈbɪrd' }] },
    { type: 'secrets', items: [
      { t: 'Cuando no sabes la palabra', d: '"It\'s a thing that you use to…" o "It\'s a place where…" te salvan cuando olvidas un sustantivo. Es una estrategia que usan también los nativos.' },
      { t: 'Sé amable al describir', d: 'Para personas, slim suena mejor que thin, y se evita comentar el peso. Usa ropa, pelo y accesorios.' },
      { t: 'in + ropa', d: '"The man in the black suit" es la forma natural en inglés; no digas "the man with the black suit" para ropa puesta.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: recoger a alguien en el aeropuerto', lines: [
      { who: 'Mia', en: "I can't go to the airport. Can you pick up my aunt Rosa?", es: 'No puedo ir al aeropuerto. ¿Puedes recoger a mi tía Rosa?' },
      { who: 'You', en: "Sure. But I've never met her. What does she look like?", es: 'Claro. Pero nunca la he visto. ¿Cómo es?' },
      { who: 'Mia', en: "She's a middle-aged woman with short curly hair and glasses.", es: 'Es una señora de mediana edad con el pelo corto y rizado y lentes.' },
      { who: 'You', en: 'What will she be wearing?', es: '¿Qué llevará puesto?' },
      { who: 'Mia', en: "Probably a red jacket. And she'll have a big suitcase that has flowers on it.", es: 'Probablemente una casaca roja. Y tendrá una maleta grande que tiene flores.' },
      { who: 'You', en: "OK, the woman in the red jacket with a flowery suitcase. I'll find her.", es: 'Vale, la señora de casaca roja con una maleta de flores. La encontraré.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Para ropa puesta se dice…', options: ['the girl in the yellow jacket', 'the girl with the yellow jacket on her', 'the girl of the yellow jacket'], answer: 0, explain: 'in + ropa.' },
    { type: 'mc', q: '"The man standing by the door" significa…', options: ['the man who is standing by the door', 'the man who stood by the door yesterday'], answer: 0, explain: 'Forma reducida de who is.' },
    { type: 'mc', q: '¿Orden correcto?', options: ['a small black leather bag', 'a leather black small bag', 'a black small leather bag'], answer: 0, explain: 'tamaño → color → material.' },
    { type: 'fill', q: "It's a thing ___ you use to open bottles. (que)", answers: ['that', 'which'], explain: 'that/which.' },
    { type: 'fill', q: "It's made ___ leather. (de)", answers: ['of'], explain: 'made of.' },
    { type: 'fill', q: 'He has a gray ___ . (barba)', answers: ['beard'], explain: 'beard.' },
    { type: 'match', pairs: [['pocket', 'bolsillo'], ['leather', 'cuero'], ['striped', 'a rayas'], ['glasses', 'lentes']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She is the woman who she has curly hair."', answers: ['She is the woman who has curly hair.', 'She is the woman who has curly hair', "She's the woman who has curly hair."], explain: 'No repitas she.' },
    { type: 'translate', dir: 'es-en', q: 'Es un pueblo tranquilo donde la gente cultiva café.', answers: ["It's a quiet town where people grow coffee", 'It is a quiet town where people grow coffee'], explain: 'where.' },
    { type: 'speak', say: "She's a middle-aged woman with short curly hair and glasses.", es: 'Describe a la tía Rosa.' },
    { type: 'write', q: 'Describe a una persona de tu familia y un objeto que te gusta (3–4 oraciones). Usa who, with, in y which/that.', model: "My grandfather is a short man with white hair who always tells funny stories. On Sundays he's usually the man in the old brown hat. My favorite object is a small wooden box which he made for me.", checklist: ['Usé with o in para el aspecto', 'Usé who para la persona', 'Usé which/that para el objeto', 'Respeté el orden de adjetivos'] }
  ],
  test: [
    { type: 'mc', q: '"It\'s a thing that you use to cut paper." Hablamos de…', options: ['scissors', 'a pillow', 'a spoon'], answer: 0, explain: 'Tijeras cortan papel.' },
    { type: 'mc', q: 'Una forma amable de decir "delgado" es…', options: ['slim', 'bony'], answer: 0, explain: 'slim.' },
    { type: 'mc', q: '"beard" rima con…', options: ['weird', 'bread'], answer: 0, explain: '/ɪr/.' },
    { type: 'mc', q: '¿Qué palabra tiene dos sílabas?', options: ['quiet', 'quite'], answer: 0, explain: '/ˈkwaɪ.ət/.' },
    { type: 'listen', say: 'He is the tall man with a gray beard.', options: ['He is the tall man with a gray beard.', 'He is the short man with a gray beard.', 'He is the tall man with gray glasses.'], answer: 0, explain: 'tall / beard.' },
    { type: 'fill', q: 'He is wearing a ___ shirt. (a rayas)', answers: ['striped'], explain: 'striped.' },
    { type: 'fill', q: 'a ___ -aged man (mediana edad)', answers: ['middle'], explain: 'middle-aged.' },
    { type: 'fix', q: 'Corrige: "a wooden small box"', answers: ['a small wooden box'], explain: 'tamaño antes de material.' },
    { type: 'translate', dir: 'es-en', q: 'La mujer con lentes es mi profesora.', answers: ['The woman with glasses is my teacher', 'The woman with glasses is my teacher.'], explain: 'with + rasgo.' },
    { type: 'order', words: ['the', 'girl', 'in', 'jacket', 'yellow', 'the'], answer: 'the girl in the yellow jacket', explain: 'in + ropa.' }
  ],
  summary: {
    rules: ['who/which/that + verbo para detalles.', 'with + rasgo; in + ropa.', 'Objetos: forma, material (made of), uso (for -ing / that you use to).'],
    avoid: ['Repetir el pronombre tras who.', '"with the jacket" para ropa puesta.', 'Desordenar los adjetivos.'],
    remember: '"It\'s a thing that you use to…" te salva cuando olvidas una palabra.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (reduced relative clauses)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Adjective (order in English)', url: 'https://en.wikipedia.org/wiki/Adjective' },
    { name: 'Wikipedia — Circumlocution', url: 'https://en.wikipedia.org/wiki/Circumlocution' }
  ],
  verification: 'Uso de relativos, cláusulas reducidas y orden de adjetivos revisado con los artículos citados. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
