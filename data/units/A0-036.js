export default {
  id: 'A0-036',
  objective: 'Aprender los plurales irregulares más frecuentes (men, women, children, people, feet, teeth, mice…) y los sustantivos que no cambian.',
  learn: ['Plurales con cambio de vocal: man/men, foot/feet, tooth/teeth.', 'child → children; person → people.', 'Sin cambio: fish, sheep.', 'Palabras que solo existen en plural: jeans, pants, glasses, scissors.'],
  realLife: 'people, children, men y women están entre los sustantivos más usados del inglés. Usarlos bien es imprescindible desde el primer día.',
  prereq: ['A0-035 Plural Sounds /s z ɪz/'],
  sections: [
    { type: 'grammar', title: '1. Los irregulares que debes saber ya', html: `
<table class="t"><tr><th>Singular</th><th>Plural</th><th>Español</th></tr>
<tr><td>man</td><td><b>men</b></td><td>hombre(s)</td></tr>
<tr><td>woman</td><td><b>women</b></td><td>mujer(es)</td></tr>
<tr><td>child</td><td><b>children</b></td><td>niño(s), hijo(s)</td></tr>
<tr><td>person</td><td><b>people</b></td><td>persona(s), gente</td></tr>
<tr><td>foot</td><td><b>feet</b></td><td>pie(s)</td></tr>
<tr><td>tooth</td><td><b>teeth</b></td><td>diente(s)</td></tr>
<tr><td>mouse</td><td><b>mice</b></td><td>ratón / ratones</td></tr>
<tr><td>fish</td><td><b>fish</b></td><td>pez / peces, pescado</td></tr>
<tr><td>sheep</td><td><b>sheep</b></td><td>oveja(s)</td></tr></table>` },
    { type: 'grammar', title: '2. people es plural', html: `
<p><b>people</b> = gente / personas, y va con verbo en <b>plural</b>:</p>
<ul><li>The people <b>are</b> friendly. (La gente es amable.) — no "The people is".</li>
<li>Two people, ten people (no "two persons" en uso normal; persons es formal o legal).</li></ul>` },
    { type: 'grammar', title: '3. Solo en plural', html: `
<p>Las prendas y objetos de "dos partes" son plurales en inglés: <b>jeans, pants, shorts, glasses</b> (lentes), <b>scissors</b> (tijeras).</p>
<ul><li>My jeans <b>are</b> blue. (Mi jean es azul.)</li>
<li>Para contarlos: <i>a pair of jeans</i>, <i>two pairs of glasses</i>.</li></ul>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'child', es: 'niño/a; hijo/a', sounds: 'cháild', ipa: 'tʃaɪld', ex: 'She is a happy child.', exEs: 'Es una niña feliz.', notes: 'Plural children /ˈtʃɪldrən/: cambia la vocal.' },
      { en: 'children', es: 'niños; hijos', sounds: 'CHÍL-dren', ipa: 'ˈtʃɪldrən', ex: 'The children are at school.', exEs: 'Los niños están en el colegio.', notes: '' },
      { en: 'people', es: 'gente, personas', sounds: 'PÍ-pol', ipa: 'ˈpipəl', ex: 'Three people are here.', exEs: 'Hay tres personas aquí. / Tres personas están aquí.', notes: 'Siempre plural.' },
      { en: 'person', es: 'persona', sounds: 'PÉR-son', ipa: 'ˈpərsən', ex: 'She is a nice person.', exEs: 'Es una buena persona.', notes: '' },
      { en: 'foot / feet', es: 'pie / pies', sounds: 'fut / fiit', ipa: 'fʊt / fit', ex: 'My feet are cold.', exEs: 'Tengo los pies fríos.', notes: 'Vocal corta /ʊ/ → larga /i/.' },
      { en: 'tooth / teeth', es: 'diente / dientes', sounds: 'tuuz / tiiz (z española)', ipa: 'tuθ / tiθ', ex: 'Brush your teeth.', exEs: 'Cepíllate los dientes.', notes: 'Termina en /θ/.' },
      { en: 'mouse / mice', es: 'ratón / ratones', sounds: 'máus / máis', ipa: 'maʊs / maɪs', ex: 'Two mice are in the kitchen!', exEs: '¡Hay dos ratones en la cocina!', notes: 'Para el ratón de computadora se aceptan mice y mouses.' },
      { en: 'fish', es: 'pez, peces; pescado', sounds: 'fish', ipa: 'fɪʃ', ex: 'I like fish.', exEs: 'Me gusta el pescado.', notes: 'Igual en singular y plural.' },
      { en: 'glasses', es: 'lentes, anteojos', sounds: 'GLÆ-sis', ipa: 'ˈɡlæsɪz', ex: 'My glasses are on the table.', exEs: 'Mis lentes están en la mesa.', notes: 'a glass = un vaso. glasses = lentes (o vasos).' }
    ] },
    { type: 'pron', title: '5. Cambios de vocal', html: `<p>En estos plurales cambia la <b>vocal</b>, no se añade s. Escucha con atención: <i>man</i> /æ/ → <i>men</i> /ɛ/; <i>foot</i> /ʊ/ → <i>feet</i> /i/; <i>woman</i> /ʊ/ → <i>women</i> /ɪ/.</p>`,
      items: [{ en: 'man', ipa: 'mæn' }, { en: 'men', ipa: 'mɛn' }, { en: 'foot', ipa: 'fʊt' }, { en: 'feet', ipa: 'fit' }, { en: 'child', ipa: 'tʃaɪld' }, { en: 'children', ipa: 'ˈtʃɪldrən' }] },
    { type: 'secrets', items: [
      { t: 'Restos del inglés antiguo', d: 'Plurales como men, feet o teeth conservan un cambio de vocal que era regular en el inglés antiguo. Por eso son pocos pero muy frecuentes.' },
      { t: 'Policía = plural', d: 'police también va en plural: The police are here.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en el parque', lines: [
      { who: 'Ana', en: 'So many people today!', es: '¡Cuánta gente hoy!' },
      { who: 'Leo', en: 'Yes. The children are happy and the men are playing soccer.', es: 'Sí. Los niños están felices y los hombres juegan fútbol.' },
      { who: 'Ana', en: 'My feet are tired!', es: '¡Me duelen los pies! (lit. mis pies están cansados)' },
      { who: 'Leo', en: "Let's sit down.", es: 'Sentémonos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Plural de child:', options: ['childs', 'children', 'childes'], answer: 1, explain: 'children.' },
    { type: 'mc', q: 'Plural de foot:', options: ['foots', 'feet', 'feets'], answer: 1, explain: 'feet.' },
    { type: 'mc', q: 'The people ___ friendly.', options: ['is', 'are'], answer: 1, explain: 'people es plural.' },
    { type: 'match', pairs: [['man', 'men'], ['tooth', 'teeth'], ['mouse', 'mice'], ['person', 'people']], explain: 'Irregulares.' },
    { type: 'listen', say: 'women', options: ['woman', 'women'], answer: 1, explain: 'women /ˈwɪmɪn/.' },
    { type: 'fill', q: 'My jeans ___ new. (is / are)', answers: ['are'], explain: 'jeans es plural.' },
    { type: 'speak', say: 'The children are happy. My feet are cold.', es: 'Los niños están felices. Tengo los pies fríos.' }
  ],
  test: [
    { type: 'mc', q: 'Plural de woman:', options: ['womans', 'women', 'womens'], answer: 1, explain: 'women.' },
    { type: 'mc', q: 'Plural de tooth:', options: ['tooths', 'teeth', 'teeths'], answer: 1, explain: 'teeth.' },
    { type: 'mc', q: 'Plural de fish:', options: ['fish', 'fishs', 'fishies'], answer: 0, explain: 'No cambia.' },
    { type: 'mc', q: '"Mis lentes están aquí" →', options: ['My glass is here.', 'My glasses are here.', 'My glasses is here.'], answer: 1, explain: 'glasses (plural) + are.' },
    { type: 'mc', q: '"Dos personas" →', options: ['two peoples', 'two people', 'two person'], answer: 1, explain: 'two people.' },
    { type: 'listen', say: 'feet', options: ['foot', 'feet', 'fit'], answer: 1, explain: 'feet /fit/.' },
    { type: 'listen', say: 'children', options: ['child', 'children', 'chicken'], answer: 1, explain: 'children.' },
    { type: 'fill', q: 'one man, two ___', answers: ['men'], explain: 'men.' },
    { type: 'fill', q: 'one mouse, three ___', answers: ['mice'], explain: 'mice.' },
    { type: 'translate', dir: 'es-en', q: 'La gente es amable.', answers: ['People are friendly', 'People are friendly.', 'The people are friendly', 'The people are friendly.', 'People are kind', 'People are kind.', 'The people are kind.', 'People are nice', 'People are nice.'], explain: 'people + are.' }
  ],
  summary: {
    rules: ['men, women, children, people, feet, teeth, mice.', 'fish y sheep no cambian.', 'people y police: plural.', 'jeans, pants, glasses, scissors: siempre plural.'],
    avoid: ['"childs", "peoples", "foots".', '"The people is".'],
    remember: 'people = gente, y siempre va con are.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Plurales irregulares estándar. La nota histórica sobre el cambio vocálico (mutación de la vocal en inglés antiguo) es una explicación general aceptada, sin fuente consultada en esta sesión. Transcripciones pendientes de contraste palabra por palabra.'
};
