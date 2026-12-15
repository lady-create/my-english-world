export default {
  id: 'A2-058',
  objective: 'Hablar de dos personas o cosas con both (las dos), either (cualquiera de las dos / ninguna en negativa) y neither (ninguna de las dos), y con both … and, either … or, neither … nor.',
  learn: ['both + plural: Both chairs are broken.', 'either / neither + singular: Neither supermarket was open.', 'both of / either of / neither of + the / pronombre.', 'both … and / either … or / neither … nor.'],
  realLife: '"Both options are good", "Either day is fine for me", "Neither of us speaks French".',
  prereq: ['A2-057 All, Most, Some, None'],
  sections: [
    { type: 'grammar', title: '1. Los tres', html: `
<table><tr><th>Palabra</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>both</b></td><td>los dos, ambos (+ verbo plural)</td><td><b>Both</b> (of the) chairs in my office <b>are</b> broken.</td></tr>
<tr><td><b>either</b></td><td>cualquiera de los dos; (con not) ninguno</td><td>You can take <b>either</b> bus. / I don't like <b>either</b> of them.</td></tr>
<tr><td><b>neither</b></td><td>ninguno de los dos (+ verbo singular)</td><td><b>Neither</b> of the supermarkets <b>was</b> open.</td></tr></table>` },
    { type: 'grammar', title: '2. Parejas', html: `
<ul><li><b>both … and</b>: <i>Both</i> my mother <i>and</i> my father are teachers.</li>
<li><b>either … or</b>: You can pay <i>either</i> by card <i>or</i> in cash.</li>
<li><b>neither … nor</b>: <i>Neither</i> John <i>nor</i> Mary is here. (más formal)</li></ul>
<p>Respuesta "Yo tampoco": <b>Me neither</b> (informal) / <b>Neither do I</b>.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'both', es: 'ambos, los dos', sounds: 'bouz', ipa: 'boʊθ', ex: 'Both are fine.', exEs: 'Los dos están bien.', notes: 'th final /θ/.' },
      { en: 'either', es: 'cualquiera (de dos); tampoco', sounds: 'ÍI-der / ÁI-der', ipa: 'ˈiðər', ex: 'Either day is OK.', exEs: 'Cualquiera de los dos días está bien.', notes: 'También /ˈaɪðər/.' },
      { en: 'neither', es: 'ninguno (de dos)', sounds: 'NÍI-der / NÁI-der', ipa: 'ˈniðər', ex: 'Neither answer is correct.', exEs: 'Ninguna de las dos respuestas es correcta.', notes: 'También /ˈnaɪðər/.' },
      { en: 'by card / in cash', es: 'con tarjeta / en efectivo', sounds: 'bai KARD / in KÆSH', ipa: 'baɪ ˈkɑrd / ɪn ˈkæʃ', ex: 'You can pay either by card or in cash.', exEs: 'Puedes pagar con tarjeta o en efectivo.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'either en negativas = tampoco', d: '"I don\'t like it either" = A mí tampoco me gusta. Al final de una negativa, either = tampoco.' },
      { t: 'Dos y solo dos', d: 'both/either/neither son para DOS elementos. Para más de dos: all / any / none.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ my sisters are doctors. (las dos)', options: ['Both', 'Either', 'Neither'], answer: 0, explain: 'both.' },
    { type: 'mc', q: '___ of the answers is correct. (ninguna)', options: ['Both', 'Neither'], answer: 1, explain: 'neither + singular.' },
    { type: 'mc', q: 'Forma estándar escrita: Neither of the stores ___ open.', options: ['was', 'are'], answer: 0, explain: 'Singular (en el habla también se oye were).' },
    { type: 'fill', q: 'You can pay ___ by card or in cash.', answers: ['either'], explain: 'either … or.' },
    { type: 'fill', q: "I don't like coffee. — Me ___.", answers: ['neither'], explain: 'Me neither.' },
    { type: 'translate', dir: 'es-en', q: 'Los dos están bien.', answers: ['Both are fine', 'Both are OK', 'Both of them are fine', 'They are both fine', "They're both fine"], explain: 'both.' }
  ],
  test: [
    { type: 'mc', q: 'Both of my parents ___ from Cusco.', options: ['is', 'are'], answer: 1, explain: 'both + plural.' },
    { type: 'mc', q: 'Either day ___ fine for me.', options: ['is', 'are'], answer: 0, explain: 'either + singular.' },
    { type: 'mc', q: '"I don\'t eat meat either" significa…', options: ['Yo tampoco como carne.', 'Yo como carne o pescado.'], answer: 0, explain: 'either = tampoco.' },
    { type: 'mc', q: 'Para tres o más personas: "___ of my friends came." (ninguno)', options: ['Neither', 'None'], answer: 1, explain: 'none (más de dos).' },
    { type: 'fill', q: '___ Ana and Luis are coming. (los dos)', answers: ['Both'], explain: 'both … and.' },
    { type: 'fill', q: 'Neither Ana ___ Luis came. (ni)', answers: ['nor'], explain: 'neither … nor.' },
    { type: 'fill', q: "We can go ___ today or tomorrow. (o … o)", answers: ['either'], explain: 'either … or.' },
    { type: 'fix', q: 'Corrige: "Both of them is my friends."', answers: ['Both of them are my friends'], explain: 'Plural.' },
    { type: 'listen', say: 'Neither of us speaks French.', options: ['Neither of us speaks French.', 'Either of us speaks French.'], answer: 0, explain: 'neither.' },
    { type: 'translate', dir: 'es-en', q: 'Ninguno de los dos habla francés.', answers: ['Neither of them speaks French', 'Neither of them speak French', 'Neither one speaks French'], explain: 'neither of them.' }
  ],
  summary: { rules: ['both + plural; either/neither + singular.', 'both … and; either … or; neither … nor.', 'Solo para dos elementos.'], avoid: ['both … is', 'neither para más de dos'], remember: 'either al final de negativa = tampoco.' },
  sources: [
    { name: 'British Council LearnEnglish — Quantifiers', url: 'https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/quantifiers' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'both con verbo plural, either/neither con verbo singular ("Neither of the supermarkets was open") y neither … nor contrastados con British Council (que señala que en la práctica la concordancia varía). Las dobles pronunciaciones de either/neither no se contrastaron con una entrada concreta en esta sesión.'
};
