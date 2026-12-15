export default {
  id: 'A2-055',
  objective: 'Usar a few (con contables) y a little / a bit of (con incontables) para expresar una cantidad pequeña pero positiva, y repasar contables e incontables.',
  learn: ['a few + contable plural: a few friends.', 'a little / a bit of + incontable: a little milk, a bit of time.', 'Sentido positivo: algo, suficiente.', 'Pedir un poco: Can I have a little more?'],
  realLife: '"I have a few questions", "Can I have a little sugar?", "Wait a few minutes", "I speak a little English".',
  prereq: ['A2-054 Too and Enough'],
  sections: [
    { type: 'grammar', title: '1. Contable o incontable', html: `
<table><tr><th>Contables (se pueden contar)</th><th>Incontables</th></tr>
<tr><td>friends, ideas, minutes, eggs, books</td><td>water, money, time, milk, information, advice</td></tr>
<tr><td><b>a few</b> friends</td><td><b>a little</b> water / <b>a bit of</b> money</td></tr></table>
<p>Recuerda: money, time, information y advice son <b>incontables</b> en inglés.</p>` },
    { type: 'grammar', title: '2. Sentido positivo', html: `
<p><b>a few</b> y <b>a little</b> significan "algunos / un poco" con idea <b>positiva</b> (hay algo, suficiente o más de lo esperado):</p>
<ul><li>I have <b>a few</b> ideas. / I've brought <b>a few</b> friends.</li>
<li>There's <b>a bit of</b> milk left. / It needs <b>a little</b> more work.</li></ul>
<p><b>a little</b> también modifica adjetivos y verbos: I'm <b>a little</b> tired. / I speak English <b>a little</b>.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'a few', es: 'unos pocos, algunos', sounds: 'a FIU', ipa: 'ə ˈfju', ex: 'Wait a few minutes.', exEs: 'Espera unos minutos.', notes: 'Con plurales.' },
      { en: 'a little', es: 'un poco', sounds: 'a LÍ-tel', ipa: 'ə ˈlɪt̬l', ex: 'Can I have a little milk?', exEs: '¿Me das un poco de leche?', notes: 't suave americana.' },
      { en: 'a bit (of)', es: 'un poco (de)', sounds: 'a BIT ov', ipa: 'ə ˈbɪt əv', ex: "I'm a bit tired.", exEs: 'Estoy un poco cansada.', notes: 'Más informal que a little.' },
      { en: 'a couple of', es: 'un par de', sounds: 'a KÁ-pel ov', ipa: 'ə ˈkʌpəl əv', ex: 'a couple of days', exEs: 'un par de días', notes: 'Con contables.' },
      { en: 'some', es: 'algo de, algunos', sounds: 'sam', ipa: 'sʌm', ex: 'I need some help.', exEs: 'Necesito algo de ayuda.', notes: 'Con ambos tipos.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Truco de memoria', d: 'few rima con "new" y va con cosas que se cuentan (few new friends). little va con cosas que se miden (a little water).' },
      { t: 'informations ✗', d: 'Como en español "información" se puede pluralizar, es tentador decir "informations". En inglés: some information / a piece of information.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I have ___ questions.', options: ['a few', 'a little'], answer: 0, explain: 'Contable.' },
    { type: 'mc', q: 'Can I have ___ water?', options: ['a few', 'a little'], answer: 1, explain: 'Incontable.' },
    { type: 'mc', q: '"money" es…', options: ['contable', 'incontable'], answer: 1, explain: 'Incontable.' },
    { type: 'fill', q: "I'm ___ bit tired. (un poco)", answers: ['a'], explain: 'a bit.' },
    { type: 'fill', q: 'We stayed for a ___ of days. (par)', answers: ['couple'], explain: 'a couple of.' },
    { type: 'translate', dir: 'es-en', q: 'Hablo un poco de inglés.', answers: ['I speak a little English', 'I speak a bit of English', 'I speak English a little', 'I speak some English'], explain: 'a little.' }
  ],
  test: [
    { type: 'mc', q: 'There are ___ eggs in the fridge.', options: ['a few', 'a little'], answer: 0, explain: 'Contable.' },
    { type: 'mc', q: "There's ___ coffee left.", options: ['a few', 'a little'], answer: 1, explain: 'Incontable.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['some informations', 'some information'], answer: 1, explain: 'Incontable.' },
    { type: 'mc', q: '"I need a bit of help" significa…', options: ['Necesito un poco de ayuda.', 'Necesito mucha ayuda.'], answer: 0, explain: 'a bit of.' },
    { type: 'mc', q: '"time" (tiempo) es…', options: ['contable', 'incontable'], answer: 1, explain: 'I don\'t have much time.' },
    { type: 'fill', q: 'Wait a ___ minutes, please.', answers: ['few', 'couple of'], explain: 'a few.' },
    { type: 'fill', q: 'Add a ___ salt. (poco)', answers: ['little', 'bit of'], explain: 'a little.' },
    { type: 'fix', q: 'Corrige: "I have a little friends here."', answers: ['I have a few friends here'], explain: 'a few + contable.' },
    { type: 'fix', q: 'Corrige: "Can you give me some advices?"', answers: ['Can you give me some advice?', 'Can you give me some advice'], explain: 'advice incontable.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo algunas ideas.', answers: ['I have a few ideas', 'I have some ideas', "I've got a few ideas"], explain: 'a few ideas.' }
  ],
  summary: { rules: ['a few + contable plural.', 'a little / a bit of + incontable.', 'Sentido positivo.'], avoid: ['a little + plural', 'informations, advices, moneys'], remember: 'a little también: a little tired.' },
  sources: [{ name: "British Council LearnEnglish — Quantifiers: 'few', 'a few', 'little' and 'a bit of'", url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/quantifiers-few-a-few-little-a-bit' }],
  verification: 'a few con contables y a little / a bit of con incontables con sentido positivo, y sus ejemplos, contrastados con British Council. "a couple of" y la incontabilidad de information/advice son usos estándar no contrastados en esa página.'
};
