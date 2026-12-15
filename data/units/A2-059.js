export default {
  id: 'A2-059',
  objective: 'Usar each y every con sustantivos en singular, entender su pequeña diferencia (cada uno por separado vs. todos como grupo) y usar every en expresiones de frecuencia (every day, every two hours).',
  learn: ['each / every + sustantivo singular + verbo singular.', 'each = cada uno por separado (2 o más); every = todos (3 o más), como grupo.', 'each of + the / pronombre (every of ✗).', 'every day, every week, every other day.'],
  realLife: '"I go to the gym every day", "Each student has a book", "Take one pill every eight hours".',
  prereq: ['A2-058 Both, Either, Neither'],
  sections: [
    { type: 'grammar', title: '1. Forma', html: `
<ul><li><b>each / every + singular</b>: <i>Every shop <b>was</b> decorated with flowers.</i> / <i>Each room <b>has</b> a bathroom.</i></li>
<li>Sin artículo: ✗ <i>the every shop</i>.</li>
<li><b>each of</b> + the/pronombre: <i>each of the students</i>, <i>each of us</i>. Con every no: ✗ <i>every of them</i> → <b>every one of them</b>.</li></ul>` },
    { type: 'grammar', title: '2. each o every', html: `
<table><tr><th>each</th><th>every</th></tr>
<tr><td>Cada uno, por separado (individuos)</td><td>Todos, como grupo (sin excepción)</td></tr>
<tr><td>Puede ser con 2: <i>She had a ring on each hand.</i></td><td>Necesita 3 o más: <i>every student in the school</i></td></tr>
<tr><td>Puede ir solo: <i>They cost $5 each.</i></td><td>No va solo.</td></tr></table>
<p>En muchas frases ambos son posibles con muy poca diferencia: <i>each/every day</i>.</p>` },
    { type: 'grammar', title: '3. Frecuencia con every', html: `
<p><b>every</b> + periodo: every day, every morning, every week, every year.</p>
<p><b>every</b> + número + periodo: every two hours, every three days.</p>
<p><b>every other</b> + periodo = un … sí y otro no: <i>every other day</i> (día por medio).</p>
<p class="muted">Ojo: <b>every day</b> (cada día, dos palabras) ≠ <b>everyday</b> (adjetivo: cotidiano): <i>everyday English</i>.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'each', es: 'cada (uno)', sounds: 'iich', ipa: 'itʃ', ex: 'Each room has a TV.', exEs: 'Cada habitación tiene TV.', notes: '' },
      { en: 'every', es: 'cada, todos', sounds: 'É-vri', ipa: 'ˈɛvri', ex: 'I walk every day.', exEs: 'Camino todos los días.', notes: 'Dos sílabas.' },
      { en: 'every other day', es: 'día por medio, cada dos días', sounds: 'É-vri Á-der dei', ipa: 'ˈɛvri ˈʌðər ˌdeɪ', ex: 'I go to the gym every other day.', exEs: 'Voy al gimnasio día por medio.', notes: '' },
      { en: 'everyday', es: 'cotidiano (adjetivo)', sounds: 'É-vri-dei', ipa: 'ˈɛvriˌdeɪ', ex: 'everyday life', exEs: 'la vida cotidiana', notes: '≠ every day.' },
      { en: 'each other', es: 'el uno al otro', sounds: 'iich Á-der', ipa: 'ˌitʃ ˈʌðər', ex: 'They love each other.', exEs: 'Se quieren.', notes: 'Ver A2-052.' }
    ] },
    { type: 'secrets', items: [
      { t: '"Todos los días" = every day', d: 'No traduzcas "todos los días" como "all the days". Lo natural es every day.' },
      { t: 'Singular aunque pienses en muchos', d: '"Every student has…" lleva verbo singular, igual que "Everybody is…". Piensa en "cada estudiante".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Every student ___ a laptop.', options: ['have', 'has'], answer: 1, explain: 'Singular.' },
    { type: 'mc', q: '"Todos los días" →', options: ['every day', 'all the days', 'everyday'], answer: 0, explain: 'every day.' },
    { type: 'mc', q: 'She wore a ring on ___ hand. (dos manos)', options: ['each', 'every'], answer: 0, explain: 'Con 2 → each.' },
    { type: 'fill', q: 'Take one pill every eight ___. (horas)', answers: ['hours'], explain: 'every + número + plural.' },
    { type: 'fill', q: 'They cost $5 ___. (cada uno)', answers: ['each'], explain: 'each solo.' },
    { type: 'translate', dir: 'es-en', q: 'Voy al gimnasio día por medio.', answers: ['I go to the gym every other day', 'I go to the gym every two days'], explain: 'every other day.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Every rooms have a TV.', 'Every room has a TV.'], answer: 1, explain: 'Singular.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['each of the students', 'every of the students'], answer: 0, explain: 'each of.' },
    { type: 'mc', q: '"everyday English" significa…', options: ['inglés cotidiano', 'inglés todos los días'], answer: 0, explain: 'Adjetivo.' },
    { type: 'mc', q: '"every other week" significa…', options: ['semana por medio', 'todas las otras semanas'], answer: 0, explain: 'every other.' },
    { type: 'fill', q: 'I check my email ___ morning.', answers: ['every', 'each'], explain: 'every morning.' },
    { type: 'fill', q: '___ of us has a different opinion. (cada uno)', answers: ['Each'], explain: 'Each of us.' },
    { type: 'fill', q: 'The bus comes every twenty ___. (minutos)', answers: ['minutes'], explain: 'every + número + plural.' },
    { type: 'fix', q: 'Corrige: "I study English all the days."', answers: ['I study English every day'], explain: 'every day.' },
    { type: 'fix', q: 'Corrige: "Every people is welcome."', answers: ['Everyone is welcome', 'Everybody is welcome', 'Every person is welcome', 'All people are welcome'], explain: 'every + singular.' },
    { type: 'translate', dir: 'es-en', q: 'Cada habitación tiene baño.', answers: ['Each room has a bathroom', 'Every room has a bathroom', 'Each room has its own bathroom'], explain: 'each/every + singular.' }
  ],
  summary: { rules: ['each/every + singular + verbo singular.', 'each = por separado (2+); every = todos (3+).', 'each of ✓ / every of ✗.', 'every day, every two hours, every other day.'], avoid: ['all the days', 'every + plural', 'every day ↔ everyday'], remember: 'Todos los días = every day.' },
  sources: [{ name: 'British Council LearnEnglish — Quantifiers', url: 'https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/quantifiers' }],
  verification: 'each y every con sustantivo singular y sin determinante ("Every shop was decorated with flowers") contrastados con British Council. La distinción each (2+) / every (3+), every one of y every day / everyday son usos estándar no contrastados en esa página.'
};
