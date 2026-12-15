export default {
  id: 'A0-057',
  objective: 'Graduar los adjetivos con very, really, quite, a bit / a little, too y not very.',
  learn: ['very y really (muy).', 'quite (bastante) y sus matices EE. UU./Reino Unido.', 'a bit / a little (un poco), sobre todo con cosas negativas.', 'too (demasiado) ≠ very.', 'so en exclamaciones: It\'s so beautiful!'],
  realLife: 'Matizar es lo que hace que tu inglés suene humano: no es lo mismo "The room is small" que "The room is a bit small" o "too small".',
  prereq: ['A0-056 Feelings'],
  sections: [
    { type: 'grammar', title: '1. La escala', html: `
<table class="t"><tr><th>Intensidad</th><th>Ejemplo</th><th>Español</th></tr>
<tr><td>too (demasiado: es un problema)</td><td>It's <b>too</b> expensive. I can't buy it.</td><td>Es demasiado caro.</td></tr>
<tr><td>very / really / so</td><td>It's <b>very</b> expensive.</td><td>Es muy caro.</td></tr>
<tr><td>quite / pretty (informal EE. UU.)</td><td>It's <b>quite</b> expensive.</td><td>Es bastante caro.</td></tr>
<tr><td>a bit / a little</td><td>It's <b>a bit</b> expensive.</td><td>Es un poco caro.</td></tr>
<tr><td>not very</td><td>It's <b>not very</b> expensive.</td><td>No es muy caro.</td></tr></table>
<p>Todos van <b>antes del adjetivo</b>.</p>` },
    { type: 'grammar', title: '2. Cuidado con too', html: `
<p><b>too</b> no es "muy": significa que hay <b>demasiado</b> y eso causa un problema. <i>The soup is very hot</i> (muy caliente, quizás está bien) vs <i>The soup is too hot</i> (no se puede comer).</p>
<p><b>a bit / a little</b> se usa sobre todo con adjetivos negativos: <i>a bit cold, a little tired</i>. Para positivos suena raro: mejor "quite nice" que "a bit nice".</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'very', es: 'muy', sounds: 'VÉ-ri', ipa: 'ˈvɛri', ex: "It's very cold.", exEs: 'Hace mucho frío.', notes: 'Empieza con /v/ (labio con dientes).' },
      { en: 'really', es: 'muy, realmente', sounds: 'RÍ-li', ipa: 'ˈrili', ex: "I'm really happy.", exEs: 'Estoy muy feliz.', notes: 'Variante /ˈrɪəli/.' },
      { en: 'so', es: 'tan, muy (exclamativo)', sounds: 'sóu', ipa: 'soʊ', ex: "It's so beautiful!", exEs: '¡Es tan hermoso!', notes: '' },
      { en: 'quite', es: 'bastante', sounds: 'kuáit', ipa: 'kwaɪt', ex: "It's quite far.", exEs: 'Está bastante lejos.', notes: 'En el Reino Unido puede sonar más suave ("algo"); en EE. UU., más fuerte.' },
      { en: 'pretty', es: 'bastante (informal)', sounds: 'PRÍ-di', ipa: 'ˈprɪti', ex: "It's pretty good.", exEs: 'Está bastante bien.', notes: 'También "bonita".' },
      { en: 'a bit', es: 'un poco', sounds: 'a BIT', ipa: 'ə ˈbɪt', ex: "I'm a bit tired.", exEs: 'Estoy un poco cansada.', notes: '' },
      { en: 'a little', es: 'un poco', sounds: 'a LÍ-dol', ipa: 'ə ˈlɪtəl', ex: "It's a little cold.", exEs: 'Hace un poco de frío.', notes: '' },
      { en: 'too', es: 'demasiado', sounds: 'tuu', ipa: 'tu', ex: "It's too late.", exEs: 'Es demasiado tarde.', notes: 'Suena igual que two y to (forma fuerte).' }
    ] },
    { type: 'pron', title: '4. very con /v/', html: `<p>Muchos hispanohablantes dicen "beri". En inglés <b>/v/</b> se hace con los dientes de arriba sobre el labio de abajo (A0-017). Practica: <i>very, very, very good.</i></p>`,
      items: [{ en: 'very', ipa: 'ˈvɛri' }, { en: 'very good', ipa: 'ˈvɛri ˈɡʊd' }, { en: 'too hot', ipa: 'tu ˈhɑt' }] },
    { type: 'secrets', items: [
      { t: 'Not bad = bastante bien', d: '"How\'s the food?" — "Not bad!" suele ser una valoración positiva, a veces muy positiva.' },
      { t: 'too también es "también"', d: '"Me too" = yo también. Al final de la frase, too significa también: I\'m tired too.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: probándose ropa', lines: [
      { who: 'Mia', en: 'How is the dress?', es: '¿Qué tal el vestido?' },
      { who: 'Jordan', en: "It's very nice, but it's a bit long.", es: 'Es muy lindo, pero un poco largo.' },
      { who: 'Mia', en: 'And the shoes?', es: '¿Y los zapatos?' },
      { who: 'Jordan', en: "They're too small. And they're really expensive!", es: 'Son demasiado pequeños. ¡Y son muy caros!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"demasiado tarde" →', options: ['very late', 'too late', 'so late'], answer: 1, explain: 'too = demasiado.' },
    { type: 'mc', q: '"un poco cansada" →', options: ['a bit tired', 'too tired', 'tired a bit very'], answer: 0, explain: 'a bit tired.' },
    { type: 'mc', q: 'The soup is ___ hot. I can\'t eat it.', options: ['very', 'too', 'quite'], answer: 1, explain: 'Problema → too.' },
    { type: 'match', pairs: [['very', 'muy'], ['quite', 'bastante'], ['a little', 'un poco'], ['too', 'demasiado']], explain: 'Grados.' },
    { type: 'listen', say: "It's very good", options: ["It's very good", "It's berry good", "It's every good"], answer: 0, explain: 'very /v/.' },
    { type: 'order', words: ['cold', 'is', 'a', 'It', 'bit'], answer: 'It is a bit cold', explain: 'a bit + adjetivo.' },
    { type: 'speak', say: "It's very nice, but it's a bit expensive.", es: 'Es muy lindo, pero un poco caro.' }
  ],
  test: [
    { type: 'mc', q: '"bastante lejos" →', options: ['quite far', 'too far', 'far quite'], answer: 0, explain: 'quite far.' },
    { type: 'mc', q: '"¡Es tan hermoso!" →', options: ["It's so beautiful!", "It's too beautiful!", "It's a bit beautiful!"], answer: 0, explain: 'so.' },
    { type: 'mc', q: '¿Cuál suena raro?', options: ["It's a bit cold.", "It's a bit nice.", "It's quite nice."], answer: 1, explain: 'a bit con positivos suena raro.' },
    { type: 'mc', q: '"Not bad!" suele significar…', options: ['muy mal', 'bastante bien', 'no sé'], answer: 1, explain: 'Valoración positiva.' },
    { type: 'mc', q: '"No es muy caro" →', options: ["It isn't very expensive.", "It's not too much expensive.", "It's very not expensive."], answer: 0, explain: 'not very.' },
    { type: 'listen', say: "It's too small", options: ["It's too small", "It's two small", "It's so small"], answer: 0, explain: 'too small (contexto).' },
    { type: 'listen', say: "I'm really happy", options: ["I'm really happy", "I'm ready happy", "I'm rarely happy"], answer: 0, explain: 'really.' },
    { type: 'fill', q: "I'm tired ___. (también)", answers: ['too'], explain: 'too al final = también.' },
    { type: 'translate', dir: 'es-en', q: 'Hace mucho frío.', answers: ["It's very cold", "It's very cold.", 'It is very cold', 'It is very cold.', "It's really cold", "It's really cold.", "It's so cold.", "It's so cold"], explain: "It's very cold." },
    { type: 'translate', dir: 'es-en', q: 'Es demasiado caro.', answers: ["It's too expensive", "It's too expensive.", 'It is too expensive', 'It is too expensive.'], explain: 'too expensive.' }
  ],
  summary: { rules: ['too > very/really/so > quite/pretty > a bit > not very.', 'Van antes del adjetivo.', 'too = problema.'], avoid: ['too por very.', '"a bit nice".'], remember: 'Muy = very; demasiado = too.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Usos de modificadores estándar; la diferencia de matiz de quite EE. UU./Reino Unido es una tendencia descrita en gramáticas de uso. Transcripciones pendientes de contraste palabra por palabra.'
};
