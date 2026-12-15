export default {
  id: 'A1-065',
  objective: 'Describir tus habilidades y talentos (y los de otros) con can, good at y un vocabulario amplio de destrezas personales, digitales y profesionales.',
  learn: [
    'Vocabulario de habilidades: manuales, artísticas, digitales, sociales e idiomas.',
    'be good at + sustantivo / verbo-ing: I\'m good at math / at drawing.',
    'Grados: very good at, quite good at, not very good at, terrible at.',
    'Presentar tus habilidades de forma natural (por ejemplo, en una entrevista).'
  ],
  realLife: 'Para hablar de ti en una entrevista, un perfil profesional, una clase nueva o una app de voluntariado, y para preguntar en qué es bueno alguien.',
  prereq: ["A1-061 Can and Can't: Ability", 'A1-016 Like, Love, Hate + -ing'],
  sections: [
    { type: 'grammar', title: '1. be good at', html: `
<p>Además de <i>can</i>, el inglés usa mucho <b>be good at</b> (ser bueno en / para):</p>
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>be good at + <b>sustantivo</b></td><td>She's good at math.</td></tr>
<tr><td>be good at + <b>verbo-ing</b></td><td>I'm good at drawing.</td></tr>
<tr><td>Pregunta</td><td><b>What are you good at?</b> — ¿En qué eres bueno?</td></tr></table>
<p>Después de <b>at</b> (una preposición), el verbo va en <b>-ing</b>: ✗ <i>good at draw</i>, ✓ <i>good at drawing</i>.</p>
<p><b>Grados:</b> I'm <b>very good</b> at… · I'm <b>quite good</b> at… · I'm <b>not very good</b> at… · I'm <b>terrible</b> at… (soy malísimo para…).</p>` },
    { type: 'text', title: '2. can vs. good at', html: `
<ul>
<li><i>I can swim.</i> — Sé nadar (tengo la habilidad).</li>
<li><i>I'm good at swimming.</i> — Nado bien (lo hago bien).</li>
<li><i>I can cook, but I'm not very good at it.</i> — Sé cocinar, pero no muy bien.</li>
</ul>
<p>También: <b>be bad at</b> (ser malo para) y <b>be great at</b> (ser buenísimo en).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'skill', es: 'habilidad, destreza', sounds: 'SKÍL', ipa: 'skɪl', ex: 'What skills do you have?', exEs: '¿Qué habilidades tienes?', notes: 'Empieza con /s/: no "eskil".' },
      { en: 'talent', es: 'talento', sounds: 'TÆ-lent', ipa: 'ˈtælənt', ex: 'She has a talent for music.', exEs: 'Ella tiene talento para la música.', notes: 'talent for + sustantivo.' },
      { en: 'be good at', es: 'ser bueno en/para', sounds: 'bi GÚ-rat', ipa: 'bi ˈɡʊd ət', ex: "I'm good at languages.", exEs: 'Soy bueno para los idiomas.', notes: '+ sustantivo o -ing.' },
      { en: 'draw', es: 'dibujar', sounds: 'DRÓ', ipa: 'drɔ', ex: 'My sister can draw very well.', exEs: 'Mi hermana dibuja muy bien.', notes: 'paint = pintar.' },
      { en: 'sing', es: 'cantar', sounds: 'SÍNG', ipa: 'sɪŋ', ex: "I can't sing, but I love music.", exEs: 'No sé cantar, pero amo la música.', notes: 'ng final /ŋ/ (A1-028).' },
      { en: 'fix things', es: 'arreglar cosas', sounds: 'FÍKS zíngz', ipa: 'ˈfɪks ˈθɪŋz', ex: "He's good at fixing things.", exEs: 'Él es bueno arreglando cosas.', notes: 'fix = repair.' },
      { en: 'use a computer', es: 'usar una computadora', sounds: 'yuz a kom-PIÚ-rer', ipa: 'ˈjuz ə kəmˈpjutər', ex: 'Can you use Excel?', exEs: '¿Sabes usar Excel?', notes: 'Programas: use + nombre.' },
      { en: 'take care of', es: 'cuidar a/de', sounds: 'téik KÉR ov', ipa: 'ˈteɪk ˈkɛr əv', ex: "She's great at taking care of kids.", exEs: 'Ella es buenísima cuidando niños.', notes: 'Personas, plantas, mascotas.' },
      { en: 'organize', es: 'organizar', sounds: 'ÓR-ga-naiz', ipa: 'ˈɔrɡəˌnaɪz', ex: "I'm good at organizing events.", exEs: 'Soy buena organizando eventos.', notes: 'UK: organise.' },
      { en: 'listen', es: 'escuchar', sounds: 'LÍ-sen', ipa: 'ˈlɪsən', ex: "He's a good listener.", exEs: 'Él sabe escuchar.', notes: 'La t es muda.' },
      { en: 'solve problems', es: 'resolver problemas', sounds: 'SÓLV PRÁ-blemz', ipa: 'ˈsɑlv ˈprɑbləmz', ex: "I'm good at solving problems.", exEs: 'Soy bueno resolviendo problemas.', notes: 'Frase clásica de CV.' },
      { en: 'terrible at', es: 'malísimo para', sounds: 'TÉ-ri-bol at', ipa: 'ˈtɛrəbəl ət', ex: "I'm terrible at math!", exEs: '¡Soy malísima para las matemáticas!', notes: 'Informal y simpático.' }
    ] },
    { type: 'pron', title: '4. good at: se unen', html: `<p>La <b>d</b> de <i>good</i> se une a la vocal de <i>at</i>. En inglés americano suena casi como una r suave: "gú-rat".</p>`,
      items: [{ en: 'good at', ipa: 'ˈɡʊd ət' }, { en: "I'm good at drawing.", ipa: 'aɪm ˈɡʊd ət ˈdrɔɪŋ' }, { en: 'What are you good at?', ipa: 'ˈwʌt ər ju ˈɡʊd æt' }, { en: 'skill', ipa: 'skɪl' }] },
    { type: 'secrets', items: [
      { t: 'What are you good at?', d: 'Fíjate: at va al final de la pregunta y se pronuncia fuerte /æt/ (regla de A1-059).' },
      { t: 'Soft skills', d: 'En entrevistas se habla de hard skills (técnicas: Excel, inglés, manejar) y soft skills (personales: escuchar, trabajar en equipo, organizar).' },
      { t: 'Ser modesto, pero no demasiado', d: 'En entrevistas en inglés se espera que digas lo que haces bien: "I\'m very good at…". Para equilibrar, menciona algo que estás aprendiendo: "I\'m learning to…".' },
      { t: 'A people person', d: '"I\'m a people person" = soy muy sociable, me llevo bien con la gente. Muy útil en trabajos de atención al público.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: entrevista para un voluntariado', lines: [
      { who: 'Coordinator', en: 'So, tell me about your skills. What are you good at?', es: 'Bueno, cuéntame de tus habilidades. ¿En qué eres buena?' },
      { who: 'You', en: "I'm very good at organizing things, and I'm a people person.", es: 'Soy muy buena organizando cosas y soy muy sociable.' },
      { who: 'Coordinator', en: 'Great. Can you use a computer?', es: 'Genial. ¿Sabes usar una computadora?' },
      { who: 'You', en: "Yes, I can use Excel and Word. I'm not very good at design, but I'm learning.", es: 'Sí, sé usar Excel y Word. No soy muy buena en diseño, pero estoy aprendiendo.' },
      { who: 'Coordinator', en: 'And can you speak any other languages?', es: '¿Y hablas algún otro idioma?' },
      { who: 'You', en: 'I speak Spanish, and I can speak a little English.', es: 'Hablo español y un poco de inglés.' },
      { who: 'Coordinator', en: "Perfect. We need people who are good at talking to visitors.", es: 'Perfecto. Necesitamos gente buena para hablar con los visitantes.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I'm good at ___.", options: ['cook', 'cooking', 'to cook'], answer: 1, explain: 'at + -ing.' },
    { type: 'mc', q: '"¿En qué eres bueno?"', options: ['What are you good at?', 'What are you good?', 'In what you are good?'], answer: 0, explain: 'What are you good at?' },
    { type: 'mc', q: '"Soy malísimo para la geografía":', options: ["I'm terrible at geography.", "I'm terrible in geography.", 'I terrible at geography.'], answer: 0, explain: 'terrible at.' },
    { type: 'fill', q: 'She has a talent ___ music.', answers: ['for'], explain: 'talent for.' },
    { type: 'fill', q: "He's good at ___ things. (arreglar, -ing)", answers: ['fixing'], explain: 'fixing.' },
    { type: 'match', pairs: [['draw', 'dibujar'], ['solve problems', 'resolver problemas'], ['take care of', 'cuidar'], ['organize', 'organizar']], explain: 'Habilidades.' },
    { type: 'fix', q: 'Corrige: "I am good in sing."', answers: ["I'm good at singing", 'I am good at singing', "I'm good at singing.", 'I am good at singing.'], explain: 'good at + -ing.' },
    { type: 'order', words: ['not', "I'm", 'good', 'very', 'at', 'math'], answer: "I'm not very good at math", explain: 'not very good at.' },
    { type: 'translate', dir: 'es-en', q: 'Sé cocinar, pero no muy bien.', answers: ["I can cook, but I'm not very good at it", "I can cook but I'm not very good at it", "I can cook, but not very well", "I can cook but not very well"], explain: 'can + not very good at it.' },
    { type: 'write', q: 'Escribe 3 oraciones: dos cosas en las que eres bueno/a y una en la que no.', model: "I'm very good at organizing things. I can speak two languages. I'm terrible at singing!", checklist: ['Usaste good at + -ing o sustantivo', 'Usaste can al menos una vez', 'Incluiste una cosa que no haces bien'] }
  ],
  test: [
    { type: 'mc', q: 'Después de "good at" el verbo va…', options: ['en base', 'en -ing', 'con to'], answer: 1, explain: 'at + -ing.' },
    { type: 'mc', q: '"I can swim, but I\'m not very good at it" significa…', options: ['No sé nadar.', 'Sé nadar, pero no muy bien.', 'Nado muy bien.'], answer: 1, explain: 'can = habilidad; good at = calidad.' },
    { type: 'mc', q: '"I\'m a people person" significa…', options: ['Soy una persona normal.', 'Soy sociable.', 'Tengo mucha gente en casa.'], answer: 1, explain: 'Sociable.' },
    { type: 'mc', q: 'Una "soft skill" es…', options: ['saber usar Excel', 'saber escuchar', 'saber manejar'], answer: 1, explain: 'Habilidad personal.' },
    { type: 'listen', say: "I'm good at drawing.", options: ["I'm good at drawing.", "I'm good at driving.", "I'm good and drawing."], answer: 0, explain: 'drawing = dibujar.' },
    { type: 'fill', q: 'What are you good ___?', answers: ['at'], explain: 'good at.' },
    { type: 'fill', q: "She's great at ___ care of kids. (cuidar, -ing)", answers: ['taking'], explain: 'taking care of.' },
    { type: 'fix', q: 'Corrige: "He is good at play football."', answers: ['He is good at playing football', "He's good at playing football", 'He is good at playing football.', "He's good at playing football."], explain: 'at + playing.' },
    { type: 'translate', dir: 'es-en', q: 'Soy bueno resolviendo problemas.', answers: ["I'm good at solving problems", 'I am good at solving problems'], explain: 'good at solving.' },
    { type: 'translate', dir: 'en-es', q: 'She has a talent for languages.', answers: ['Ella tiene talento para los idiomas', 'Tiene talento para los idiomas', 'Ella tiene un talento para los idiomas'], explain: 'talent for.' }
  ],
  summary: {
    rules: ['be good at + sustantivo / verbo-ing.', 'very good / quite good / not very good / terrible at.', 'can = sé hacerlo; good at = lo hago bien.', 'What are you good at?'],
    avoid: ['"good in".', '"good at cook".', 'Pronunciar "eskil" (skill).'],
    remember: 'at + -ing: good at singing, bad at cooking.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — good (good at)', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/good_1' },
    { name: 'Cambridge Dictionary — good (be good at)', url: 'https://dictionary.cambridge.org/dictionary/english/good' }
  ],
  verification: 'Patrón good at + -ing según Oxford y Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
