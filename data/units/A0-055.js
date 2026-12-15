export default {
  id: 'A0-055',
  objective: 'Aprender adjetivos en parejas de opuestos para ampliar rápido el vocabulario y describir contrastes.',
  learn: ['14 pares de opuestos frecuentes.', 'Opuestos con un- (happy / unhappy).', 'Que short tiene dos opuestos: long y tall.', 'Usar not + adjetivo para suavizar.'],
  realLife: 'Aprender palabras por pares duplica tu vocabulario con el mismo esfuerzo y te permite comparar: "The city is noisy, the village is quiet."',
  prereq: ['A0-054 Adjectives with TO BE'],
  sections: [
    { type: 'grammar', title: '1. Pares de opuestos', html: `
<table class="t"><tr><th>Adjetivo</th><th>Opuesto</th></tr>
<tr><td>big</td><td>small</td></tr><tr><td>tall (persona, edificio)</td><td>short</td></tr>
<tr><td>long</td><td>short</td></tr><tr><td>new</td><td>old</td></tr>
<tr><td>young</td><td>old</td></tr><tr><td>hot</td><td>cold</td></tr>
<tr><td>fast</td><td>slow</td></tr><tr><td>rich</td><td>poor</td></tr>
<tr><td>full</td><td>empty</td></tr><tr><td>heavy</td><td>light</td></tr>
<tr><td>open</td><td>closed</td></tr><tr><td>right</td><td>wrong</td></tr>
<tr><td>early</td><td>late</td></tr><tr><td>strong</td><td>weak</td></tr></table>
<p>Fíjate: <b>old</b> tiene dos opuestos (new para cosas, young para personas) y <b>short</b> también (long para longitud, tall para altura).</p>` },
    { type: 'grammar', title: '2. Prefijo un-', html: `
<p>Muchos adjetivos forman su opuesto con <b>un-</b>: happy → <b>un</b>happy, kind → <b>un</b>kind, comfortable → <b>un</b>comfortable, friendly → <b>un</b>friendly. No funciona con todos: no existe "unbig".</p>
<p>Para sonar más suave, se usa <b>not very</b> + adjetivo positivo: <i>He's not very tall</i> (más amable que "He's short").</p>` },
    { type: 'vocab', title: '3. Vocabulario nuevo', items: [
      { en: 'tall', es: 'alto/a (estatura)', sounds: 'tol', ipa: 'tɔl', ex: 'My brother is tall.', exEs: 'Mi hermano es alto.', notes: 'Para montañas: high.' },
      { en: 'fast', es: 'rápido/a', sounds: 'fæst', ipa: 'fæst', ex: 'a fast car', exEs: 'un auto rápido', notes: '' },
      { en: 'slow', es: 'lento/a', sounds: 'slóu', ipa: 'sloʊ', ex: 'The internet is slow.', exEs: 'El internet está lento.', notes: '' },
      { en: 'rich', es: 'rico/a (dinero)', sounds: 'rich', ipa: 'rɪtʃ', ex: 'a rich family', exEs: 'una familia rica', notes: 'Comida "rica" = delicious / tasty.' },
      { en: 'poor', es: 'pobre', sounds: 'pur / por', ipa: 'pʊr', ex: 'a poor country', exEs: 'un país pobre', notes: 'Muchos americanos dicen /pɔr/.' },
      { en: 'full', es: 'lleno/a', sounds: 'ful', ipa: 'fʊl', ex: 'The bus is full.', exEs: 'El bus está lleno.', notes: 'I\'m full = estoy lleno (de comer).' },
      { en: 'empty', es: 'vacío/a', sounds: 'ÉMP-ti', ipa: 'ˈɛmpti', ex: 'The bottle is empty.', exEs: 'La botella está vacía.', notes: '' },
      { en: 'heavy', es: 'pesado/a', sounds: 'JÉ-vi', ipa: 'ˈhɛvi', ex: 'The box is heavy.', exEs: 'La caja pesa.', notes: '' },
      { en: 'light', es: 'ligero/a; claro', sounds: 'láit', ipa: 'laɪt', ex: 'The bag is light.', exEs: 'El bolso es ligero.', notes: 'También "luz".' },
      { en: 'early', es: 'temprano', sounds: 'ÉR-li', ipa: 'ˈərli', ex: "You're early!", exEs: '¡Llegaste temprano!', notes: '' },
      { en: 'strong', es: 'fuerte', sounds: 'strong', ipa: 'strɔŋ', ex: 'strong coffee', exEs: 'café cargado', notes: '' },
      { en: 'weak', es: 'débil', sounds: 'uíik', ipa: 'wik', ex: 'The Wi-Fi is weak.', exEs: 'El wifi está débil.', notes: 'Suena igual que week (semana).' }
    ] },
    { type: 'pron', title: '4. Pares para practicar', html: `<p>Di cada par seguido, exagerando el contraste.</p>`,
      items: [{ en: 'fast, slow', ipa: 'fæst · sloʊ' }, { en: 'full, empty', ipa: 'fʊl · ˈɛmpti' }, { en: 'heavy, light', ipa: 'ˈhɛvi · laɪt' }, { en: 'early, late', ipa: 'ˈərli · leɪt' }] },
    { type: 'secrets', items: [
      { t: 'rich food', d: 'rich food no es "comida rica" sino comida pesada, con mucha grasa o azúcar. Para "rica" di delicious o tasty.' },
      { t: 'weak / week', d: 'Son homófonos: suenan igual /wik/. El contexto decide.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en el bus', lines: [
      { who: 'Leo', en: 'This bus is slow and full!', es: '¡Este bus es lento y está lleno!' },
      { who: 'Jordan', en: 'Yes, but the next bus is empty.', es: 'Sí, pero el siguiente bus está vacío.' },
      { who: 'Leo', en: 'Is it fast?', es: '¿Es rápido?' },
      { who: 'Jordan', en: "Yes. And we aren't late. We're early!", es: 'Sí. Y no llegamos tarde. ¡Llegamos temprano!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Opuesto de full:', options: ['empty', 'heavy', 'poor'], answer: 0, explain: 'empty.' },
    { type: 'mc', q: 'Opuesto de young:', options: ['new', 'old', 'short'], answer: 1, explain: 'old.' },
    { type: 'mc', q: 'Opuesto de tall (persona):', options: ['small', 'short', 'low'], answer: 1, explain: 'short.' },
    { type: 'match', pairs: [['fast', 'slow'], ['rich', 'poor'], ['heavy', 'light'], ['strong', 'weak']], explain: 'Opuestos.' },
    { type: 'listen', say: 'The bottle is empty', options: ['The bottle is empty', 'The bottle is full', 'The bottle is heavy'], answer: 0, explain: 'empty.' },
    { type: 'fill', q: 'happy → ___happy (infeliz)', answers: ['un'], explain: 'unhappy.' },
    { type: 'speak', say: 'The box is heavy. The bag is light.', es: 'La caja pesa. El bolso es ligero.' }
  ],
  test: [
    { type: 'mc', q: 'Opuesto de open:', options: ['close', 'closed', 'empty'], answer: 1, explain: 'closed (adjetivo).' },
    { type: 'mc', q: 'Opuesto de right:', options: ['left', 'wrong', 'Ambos según el sentido'], answer: 2, explain: 'right = derecha (left) o correcto (wrong).' },
    { type: 'mc', q: 'Opuesto de friendly:', options: ['unfriendly', 'infriendly', 'disfriendly'], answer: 0, explain: 'unfriendly.' },
    { type: 'mc', q: '"Comida rica" →', options: ['rich food', 'delicious food'], answer: 1, explain: 'rich food = comida pesada.' },
    { type: 'mc', q: 'Forma más amable de "He\'s short":', options: ["He's not very tall.", "He's very short.", "He's unshort."], answer: 0, explain: 'not very + positivo.' },
    { type: 'listen', say: "You're early", options: ["You're early", "You're late", "You're angry"], answer: 0, explain: 'early.' },
    { type: 'listen', say: 'a fast car', options: ['a fast car', 'a first car', 'a fat car'], answer: 0, explain: 'fast.' },
    { type: 'listen-type', say: 'heavy', answers: ['heavy'], explain: 'heavy.' },
    { type: 'fill', q: 'The internet is very ___. (lento)', answers: ['slow'], explain: 'slow.' },
    { type: 'translate', dir: 'es-en', q: 'El bus está lleno.', answers: ['The bus is full', 'The bus is full.'], explain: 'full.' }
  ],
  summary: { rules: ['Aprende adjetivos por pares.', 'old: new / young. short: long / tall.', 'un- forma muchos opuestos.'], avoid: ['rich para comida sabrosa.', '"unbig".'], remember: 'not very + adjetivo positivo = forma amable.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
