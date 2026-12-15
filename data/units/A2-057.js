export default {
  id: 'A2-057',
  objective: 'Hablar de proporciones de un grupo con all, most, some y none: con sustantivo directo (generalización) o con of + the / pronombre (grupo concreto).',
  learn: ['Generalizar: Most people…, All children… (sin of, sin the).', 'Grupo concreto: most of the…, some of my…, all of them, none of us.', 'all (of) the: el of es opcional con all.', 'none of = ninguno de (sin otra negación).'],
  realLife: '"Most of my friends speak English", "None of us knew the answer", "All the stores were closed".',
  prereq: ['A2-056 Few and Little'],
  sections: [
    { type: 'grammar', title: '1. Con o sin of', html: `
<table><tr><th>General (todas las personas/cosas)</th><th>Grupo concreto</th></tr>
<tr><td><b>Most</b> children like chocolate.</td><td><b>Most of the</b> boys at my school play soccer.</td></tr>
<tr><td><b>Some</b> people don't eat meat.</td><td><b>Some of my</b> friends live abroad.</td></tr>
<tr><td><b>All</b> students need a passport photo.</td><td><b>All (of) the</b> stores were closed.</td></tr>
<tr><td>—</td><td><b>None of the</b> supermarkets were open.</td></tr></table>
<p>✗ <i>Most of people</i>, ✗ <i>The most people</i>. Di <b>most people</b> (general) o <b>most of the people</b> (un grupo).</p>` },
    { type: 'grammar', title: '2. Con pronombres', html: `
<p>Con pronombres siempre <b>of</b> + pronombre objeto: <b>all of us</b>, <b>most of them</b>, <b>some of you</b>, <b>none of us</b>.</p>
<p><b>none</b> ya es negativo: <i>None of us knew</i> (✗ None of us didn't know).</p>
<p class="muted">Con none of + plural se usa verbo en plural en el habla común (None of the supermarkets were open); en estilo muy formal también aparece en singular.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'most', es: 'la mayoría (de)', sounds: 'moust', ipa: 'moʊst', ex: 'Most people have a phone.', exEs: 'La mayoría de las personas tiene teléfono.', notes: 'Sin the.' },
      { en: 'most of the', es: 'la mayoría de los/las', sounds: 'MOUST ov de', ipa: 'ˈmoʊst əv ðə', ex: 'Most of the students passed.', exEs: 'La mayoría de los estudiantes aprobó.', notes: '' },
      { en: 'none of', es: 'ninguno de', sounds: 'NAN ov', ipa: 'ˈnʌn əv', ex: 'None of my friends came.', exEs: 'Ninguno de mis amigos vino.', notes: 'none rima con one.' },
      { en: 'all of us', es: 'todos nosotros', sounds: 'OL ov as', ipa: 'ˈɔl əv ʌs', ex: 'All of us were tired.', exEs: 'Todos estábamos cansados.', notes: '' },
      { en: 'some of them', es: 'algunos de ellos', sounds: 'SAM ov dem', ipa: 'ˈsʌm əv ðəm', ex: 'Some of them are expensive.', exEs: 'Algunos son caros.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"La mayoría de la gente"', d: 'El español necesita artículo ("la gente"); el inglés general no: Most people… Solo usa the cuando hablas de un grupo concreto: most of the people at the party.' },
      { t: 'none suena "nan"', d: 'none /nʌn/ suena igual que "nun" (monja). No lo pronuncies "noun".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"La mayoría de la gente" (en general) →', options: ['Most people', 'Most of people', 'The most people'], answer: 0, explain: 'Sin of, sin the.' },
    { type: 'mc', q: '___ my friends live in Lima.', options: ['Most of', 'Most'], answer: 0, explain: 'Grupo concreto con my.' },
    { type: 'fill', q: '___ of us knew the answer. (ninguno)', answers: ['None'], explain: 'None of us.' },
    { type: 'fill', q: 'All ___ the shops were closed.', answers: ['of'], explain: 'all (of) the.' },
    { type: 'fill', q: 'Some ___ them are very good. (de)', answers: ['of'], explain: 'of + pronombre.' },
    { type: 'translate', dir: 'es-en', q: 'Todos estábamos cansados.', answers: ['All of us were tired', 'We were all tired'], explain: 'All of us.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Most of people like music.', 'Most people like music.'], answer: 1, explain: 'General sin of.' },
    { type: 'mc', q: '"None of my friends came" significa…', options: ['Ninguno de mis amigos vino.', 'Algunos amigos no vinieron.'], answer: 0, explain: 'none.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["None of us didn't go.", 'None of us went.'], answer: 1, explain: 'Una negación.' },
    { type: 'mc', q: '"some of them" →', options: ['algunos de ellos', 'todos ellos'], answer: 0, explain: 'some.' },
    { type: 'fill', q: '___ of the students passed. Only two failed. (la mayoría)', answers: ['Most'], explain: 'Most of the.' },
    { type: 'fill', q: "I spent all ___ my money. (de)", answers: ['of'], explain: 'all of my.' },
    { type: 'fill', q: '___ people prefer summer to winter. (algunas, general)', answers: ['Some', 'Most', 'Many'], explain: 'Some people.' },
    { type: 'fix', q: 'Corrige: "The most of my classmates are from Lima."', answers: ['Most of my classmates are from Lima'], explain: 'Sin the.' },
    { type: 'fix', q: 'Corrige: "All of they are here."', answers: ['All of them are here', 'They are all here'], explain: 'of + them.' },
    { type: 'translate', dir: 'es-en', q: 'La mayoría de los niños come chocolate.', answers: ['Most children eat chocolate', 'Most children like chocolate', 'Most kids eat chocolate'], explain: 'General.' }
  ],
  summary: { rules: ['General: all/most/some + sustantivo.', 'Grupo: all/most/some/none + of + the/my/pronombre.', 'none = ninguno (sin otra negación).'], avoid: ['most of people', 'the most people', 'all of they'], remember: 'none suena /nʌn/.' },
  sources: [{ name: 'British Council LearnEnglish — Quantifiers', url: 'https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/quantifiers' }],
  verification: 'Estructuras most + sustantivo / most of the + sustantivo, all (of) the con of opcional, y "None of the supermarkets were open" con verbo en plural contrastados con British Council. La nota sobre none + singular en estilo formal es general y no figura en esa página.'
};
