export default {
  id: 'A0-054',
  objective: 'Describir con sujeto + TO BE + adjetivo (The room is small), en afirmativa, negativa y pregunta, y unir adjetivos con and / but.',
  learn: ['Sujeto + am/is/are + adjetivo.', 'Negativa y pregunta con adjetivos.', 'Dos adjetivos tras to be: big and old / small but nice.', 'Que el adjetivo nunca lleva s aunque el sujeto sea plural.'],
  realLife: 'Es la estructura para opinar y describir: "The movie is boring", "Are you ready?", "The shoes aren\'t expensive".',
  prereq: ['A0-053 Adjective Position'],
  sections: [
    { type: 'grammar', title: '1. Sujeto + to be + adjetivo', html: `
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>The room is small.</td><td>The room isn't small.</td><td>Is the room small?</td></tr>
<tr><td>The shoes are cheap.</td><td>The shoes aren't cheap.</td><td>Are the shoes cheap?</td></tr>
<tr><td>I'm ready.</td><td>I'm not ready.</td><td>Are you ready?</td></tr></table>
<p>El adjetivo no cambia: <i>The shoes are cheap</i> (no "cheaps").</p>` },
    { type: 'grammar', title: '2. and / but', html: `
<ul><li><b>and</b> une ideas del mismo tipo: <i>The city is big <b>and</b> beautiful.</i></li>
<li><b>but</b> une ideas opuestas: <i>The hotel is small <b>but</b> nice.</i></li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'ready', es: 'listo/a', sounds: 'RÉ-di', ipa: 'ˈrɛdi', ex: 'Are you ready?', exEs: '¿Estás lista?', notes: '' },
      { en: 'boring', es: 'aburrido/a (que aburre)', sounds: 'BÓ-ring', ipa: 'ˈbɔrɪŋ', ex: 'The movie is boring.', exEs: 'La película es aburrida.', notes: 'Diferente de bored (aburrido/a, que siente aburrimiento): A0-056.' },
      { en: 'clean', es: 'limpio/a', sounds: 'kliin', ipa: 'klin', ex: 'The room is clean.', exEs: 'La habitación está limpia.', notes: '' },
      { en: 'dirty', es: 'sucio/a', sounds: 'DÉR-di', ipa: 'ˈdərti', ex: 'My shoes are dirty.', exEs: 'Mis zapatos están sucios.', notes: '' },
      { en: 'quiet', es: 'tranquilo/a, silencioso/a', sounds: 'KUÁI-et', ipa: 'ˈkwaɪət', ex: 'The street is quiet.', exEs: 'La calle es tranquila.', notes: 'No confundir con quite /kwaɪt/ (bastante).' },
      { en: 'noisy', es: 'ruidoso/a', sounds: 'NÓI-zi', ipa: 'ˈnɔɪzi', ex: 'The bar is noisy.', exEs: 'El bar es ruidoso.', notes: '' },
      { en: 'delicious', es: 'delicioso/a', sounds: 'di-LÍ-shos', ipa: 'dɪˈlɪʃəs', ex: 'The food is delicious!', exEs: '¡La comida está deliciosa!', notes: '' },
      { en: 'comfortable', es: 'cómodo/a', sounds: 'KÁMF-ter-bol', ipa: 'ˈkʌmfərtəbəl', ex: 'The bed is comfortable.', exEs: 'La cama es cómoda.', notes: 'Se suele decir en 3 sílabas: KUMF-ter-bul.' }
    ] },
    { type: 'pron', title: '4. quiet vs quite', html: `<p><b>quiet</b> /ˈkwaɪət/ tiene dos sílabas (KUÁI-et); <b>quite</b> /kwaɪt/ tiene una. Y <b>comfortable</b> se reduce en el habla: KUMF-ter-bul.</p>`,
      items: [{ en: 'quiet', ipa: 'ˈkwaɪət' }, { en: 'quite', ipa: 'kwaɪt' }, { en: 'comfortable', ipa: 'ˈkʌmfərtəbəl' }] },
    { type: 'secrets', items: [
      { t: 'ser / estar ya no importa', d: '"La sopa es fría" y "La sopa está fría" se dicen igual: The soup is cold. El contexto decide.' },
      { t: 'Respuesta corta con adjetivo', d: '"Is it expensive?" — "Yes, it is." / "No, it isn\'t." Nunca "Yes, it\'s".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reseña de un hotel', lines: [
      { who: 'Mia', en: 'Is the hotel nice?', es: '¿El hotel es lindo?' },
      { who: 'Jordan', en: "It's small but very clean.", es: 'Es pequeño pero muy limpio.' },
      { who: 'Mia', en: 'Is the street noisy?', es: '¿La calle es ruidosa?' },
      { who: 'Jordan', en: "No, it isn't. It's quiet, and the beds are comfortable.", es: 'No. Es tranquila y las camas son cómodas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The shoes ___ dirty.', options: ['is', 'are'], answer: 1, explain: 'shoes → are.' },
    { type: 'mc', q: '"La comida está deliciosa" →', options: ['The food is delicious.', 'The food are delicious.', 'The food delicious.'], answer: 0, explain: 'The food is delicious.' },
    { type: 'mc', q: 'The hotel is small ___ nice. (pero)', options: ['and', 'but', 'or'], answer: 1, explain: 'Contraste → but.' },
    { type: 'match', pairs: [['clean', 'limpio'], ['dirty', 'sucio'], ['quiet', 'tranquilo'], ['noisy', 'ruidoso']], explain: 'Opuestos.' },
    { type: 'listen', say: 'The street is quiet', options: ['The street is quiet', 'The street is quite', 'The street is white'], answer: 0, explain: 'quiet: 2 sílabas.' },
    { type: 'fix', q: 'Corrige: "The rooms are cleans."', answers: ['The rooms are clean', 'The rooms are clean.'], explain: 'Adjetivo sin s.' },
    { type: 'speak', say: 'The bed is comfortable and the room is clean.', es: 'La cama es cómoda y la habitación está limpia.' }
  ],
  test: [
    { type: 'mc', q: '___ the movie boring?', options: ['Is', 'Are', 'Does'], answer: 0, explain: 'Is the movie…?' },
    { type: 'mc', q: 'The bar ___ quiet. It\'s noisy.', options: ["isn't", "aren't"], answer: 0, explain: "isn't." },
    { type: 'mc', q: '"Is it cheap?" — Sí:', options: ["Yes, it's.", 'Yes, it is.', 'Yes, cheap is.'], answer: 1, explain: 'Yes, it is.' },
    { type: 'mc', q: '"cómodo" →', options: ['comfortable', 'comfort', 'confortable'], answer: 0, explain: 'comfortable.' },
    { type: 'mc', q: 'The city is big ___ beautiful.', options: ['and', 'but'], answer: 0, explain: 'Ideas del mismo tipo → and.' },
    { type: 'listen', say: 'Are you ready?', options: ['Are you ready?', 'Are you already?', 'You are ready.'], answer: 0, explain: 'ready.' },
    { type: 'listen', say: 'My shoes are dirty', options: ['My shoes are dirty', 'My shoes are thirty', 'My shoes are dry'], answer: 0, explain: 'dirty.' },
    { type: 'order', words: ['clean', 'room', 'The', 'is', 'very'], answer: 'The room is very clean', explain: 'Sujeto + is + very + adjetivo.' },
    { type: 'translate', dir: 'es-en', q: 'La película es aburrida.', answers: ['The movie is boring', 'The movie is boring.', 'The film is boring', 'The film is boring.'], explain: 'boring.' },
    { type: 'translate', dir: 'en-es', q: 'The food is delicious.', answers: ['La comida está deliciosa', 'La comida está deliciosa.', 'La comida es deliciosa', 'La comida es deliciosa.', 'La comida está rica', 'La comida está rica.'], explain: 'delicious.' }
  ],
  summary: { rules: ['Sujeto + am/is/are + adjetivo.', 'Negativa: isn\'t / aren\'t; pregunta: Is/Are + sujeto + adjetivo?', 'and = suma; but = contraste.'], avoid: ['"cleans", "cheaps".', '"The food delicious" sin is.'], remember: 'Adjetivo después de to be: ser y estar a la vez.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Estructuras estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
