export default {
  id: 'A0-037',
  objective: 'Usar this, that, these y those para señalar cosas cercanas o lejanas, en singular y plural.',
  learn: ['this (cerca, singular) / these (cerca, plural).', 'that (lejos, singular) / those (lejos, plural).', 'Como adjetivo (this book) y como pronombre (This is my book).', 'La diferencia de sonido entre this /ɪ/ y these /i/.'],
  realLife: 'En una tienda o en casa señalas todo el tiempo: "How much is this?", "I want those shoes", "That is my car".',
  prereq: ['A0-036 Irregular Plurals'],
  sections: [
    { type: 'grammar', title: '1. Cerca y lejos', html: `
<table class="t"><tr><th></th><th>Singular</th><th>Plural</th></tr>
<tr><td><b>Cerca</b> (aquí)</td><td><b>this</b> (este, esta, esto)</td><td><b>these</b> (estos, estas)</td></tr>
<tr><td><b>Lejos</b> (allí)</td><td><b>that</b> (ese, esa, eso, aquel…)</td><td><b>those</b> (esos, esas, aquellos…)</td></tr></table>
<p>El español tiene tres distancias (este / ese / aquel); el inglés solo dos. <b>that</b> cubre "ese" y "aquel".</p>` },
    { type: 'grammar', title: '2. Con sustantivo o solos', html: `
<ul><li><b>Con sustantivo:</b> <i>this book, that car, these shoes, those people.</i></li>
<li><b>Solos:</b> <i>This is my sister. That is expensive. These are my keys. Those are nice.</i></li>
<li><b>Presentar a alguien:</b> <i>This is Ana.</i> (Te presento a Ana.) — se usa this aunque la persona no esté "pegada" a ti.</li>
<li><b>Al teléfono:</b> <i>Hi, this is Jordan.</i> (Hola, habla Jordan.)</li></ul>
<p>Concordancia: this/that + <b>is</b>; these/those + <b>are</b>.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'this', es: 'este, esta, esto', sounds: 'dis (d suave, i corta)', ipa: 'ðɪs', ex: 'This is my phone.', exEs: 'Este es mi teléfono.', notes: 'i corta /ɪ/ y termina en /s/.' },
      { en: 'these', es: 'estos, estas', sounds: 'diiz (i larga, z)', ipa: 'ðiz', ex: 'These are my friends.', exEs: 'Estas son mis amigas.', notes: 'i larga /i/ y termina en /z/.' },
      { en: 'that', es: 'ese, esa, eso; aquel', sounds: 'dæt', ipa: 'ðæt', ex: 'That car is expensive.', exEs: 'Ese auto es caro.', notes: 'Vocal /æ/.' },
      { en: 'those', es: 'esos, esas; aquellos', sounds: 'dóuz', ipa: 'ðoʊz', ex: 'Those shoes are nice.', exEs: 'Esos zapatos son lindos.', notes: '' },
      { en: 'shoes', es: 'zapatos', sounds: 'shuuz', ipa: 'ʃuz', ex: 'These shoes are new.', exEs: 'Estos zapatos son nuevos.', notes: '' },
      { en: 'how much', es: 'cuánto (precio)', sounds: 'jáu mach', ipa: 'ˌhaʊ ˈmʌtʃ', ex: 'How much is this?', exEs: '¿Cuánto cuesta esto?', notes: 'Lo verás a fondo en A0-073.' },
      { en: 'nice', es: 'lindo/a, agradable, simpático/a', sounds: 'náis', ipa: 'naɪs', ex: 'That is nice!', exEs: '¡Qué lindo!', notes: '' },
      { en: 'over there', es: 'allá, por allá', sounds: 'ouver DÉR', ipa: 'ˌoʊvər ˈðɛr', ex: 'That bank over there.', exEs: 'Aquel banco de allá.', notes: 'Útil para marcar distancia como "aquel".' }
    ] },
    { type: 'pron', title: '4. this vs these', html: `<p>Es un par mínimo de vocal (A0-006): <b>this</b> /ðɪs/ es corta y termina en /s/; <b>these</b> /ðiz/ es larga y termina en /z/. Lo mismo <b>that</b> /ðæt/ vs <b>those</b> /ðoʊz/. Todas empiezan con /ð/.</p>`,
      items: [{ en: 'this', ipa: 'ðɪs' }, { en: 'these', ipa: 'ðiz' }, { en: 'that', ipa: 'ðæt' }, { en: 'those', ipa: 'ðoʊz' }] },
    { type: 'secrets', items: [
      { t: 'That\'s it!', d: '"That\'s it" significa "eso es todo" o "¡exacto!". "That\'s right" = "correcto". Son expresiones muy frecuentes.' },
      { t: 'this morning, this week', d: 'Con tiempo, this significa "de hoy / actual": this morning (esta mañana), this year (este año).' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una tienda', lines: [
      { who: 'Jordan', en: 'Excuse me, how much is this bag?', es: 'Disculpe, ¿cuánto cuesta este bolso?' },
      { who: 'Clerk', en: "It's 40 dollars.", es: 'Cuesta 40 dólares.' },
      { who: 'Jordan', en: 'And those shoes over there?', es: '¿Y aquellos zapatos de allá?' },
      { who: 'Clerk', en: 'Those are 60. These here are 35.', es: 'Esos cuestan 60. Estos de aquí, 35.' },
      { who: 'Jordan', en: 'These are nice. Thank you!', es: 'Estos son lindos. ¡Gracias!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Señalas un libro en tu mano: "___ is my book."', options: ['This', 'That', 'These'], answer: 0, explain: 'Cerca + singular.' },
    { type: 'mc', q: 'Señalas unos autos lejos: "___ cars are fast."', options: ['These', 'Those', 'That'], answer: 1, explain: 'Lejos + plural.' },
    { type: 'mc', q: 'These ___ my keys.', options: ['is', 'are'], answer: 1, explain: 'these + are.' },
    { type: 'match', pairs: [['this', 'este'], ['these', 'estos'], ['that', 'ese / aquel'], ['those', 'esos / aquellos']], explain: 'Demostrativos.' },
    { type: 'listen', say: 'these', options: ['this', 'these'], answer: 1, explain: 'these /ðiz/: vocal larga.' },
    { type: 'fix', q: 'Corrige: "This shoes are new."', answers: ['These shoes are new', 'These shoes are new.'], explain: 'Plural → these.' },
    { type: 'speak', say: 'This is my phone. Those are my keys.', es: 'Este es mi teléfono. Esas son mis llaves.' }
  ],
  test: [
    { type: 'mc', q: '___ is Ana. (presentando)', options: ['This', 'These', 'Those'], answer: 0, explain: 'This is + persona.' },
    { type: 'mc', q: '___ people over there are tourists.', options: ['This', 'These', 'Those'], answer: 2, explain: 'Lejos + plural (people es plural).' },
    { type: 'mc', q: 'That ___ expensive.', options: ['is', 'are'], answer: 0, explain: 'that + is.' },
    { type: 'mc', q: '"Aquel banco" →', options: ['this bank', 'that bank', 'those bank'], answer: 1, explain: 'that = ese / aquel.' },
    { type: 'mc', q: '"Hola, habla Jordan" (al teléfono) →', options: ['Hi, I am Jordan speaking.', 'Hi, this is Jordan.', 'Hi, that is Jordan.'], answer: 1, explain: 'Al teléfono: This is…' },
    { type: 'listen', say: 'this', options: ['this', 'these'], answer: 0, explain: 'this /ðɪs/.' },
    { type: 'listen', say: 'those', options: ['that', 'those', 'these'], answer: 1, explain: 'those /ðoʊz/.' },
    { type: 'fill', q: '___ are my friends. (Estas, cerca)', answers: ['These'], explain: 'These.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuánto cuesta esto?', answers: ['How much is this?', 'How much is this', 'How much does this cost?', 'How much does this cost'], explain: 'How much is this?' },
    { type: 'translate', dir: 'en-es', q: 'Those shoes are nice.', answers: ['Esos zapatos son lindos', 'Esos zapatos son lindos.', 'Aquellos zapatos son lindos', 'Aquellos zapatos son lindos.', 'Esos zapatos son bonitos', 'Esos zapatos son bonitos.', 'Aquellos zapatos son bonitos.'], explain: 'those = esos / aquellos.' }
  ],
  summary: {
    rules: ['this/these = cerca; that/those = lejos.', 'this/that + is; these/those + are.', 'This is Ana: presentar.', 'that = ese y aquel.'],
    avoid: ['"This shoes".', 'Confundir this /ɪ/ con these /i/.'],
    remember: 'Singular: this / that. Plural: these / those.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Demostrativos estándar. Transcripciones según la convención americana estándar; pendientes de contraste palabra por palabra.'
};
