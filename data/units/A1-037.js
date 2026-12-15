export default {
  id: 'A1-037',
  objective: 'Nombrar y hablar de tus pertenencias personales y objetos cotidianos, usando this/that/these/those y los posesivos.',
  learn: [
    'Unos 14 objetos personales de uso diario.',
    'this/these (cerca) y that/those (lejos).',
    'Sustantivos siempre en plural: glasses, jeans, scissors, headphones.',
    'Frases útiles para objetos perdidos y prestados.'
  ],
  realLife: 'Para preguntar por algo que perdiste, pedir prestado un cargador, hacer la maleta o pasar por el control de seguridad del aeropuerto.',
  prereq: ['A1-035 Whose? and Possessive \'s', 'A0 This, that, these, those'],
  sections: [
    { type: 'grammar', title: '1. This, that, these, those', html: `
<table class="t"><tr><th></th><th>Cerca</th><th>Lejos</th></tr>
<tr><td>Singular</td><td><b>this</b> phone (este teléfono)</td><td><b>that</b> phone (ese/aquel teléfono)</td></tr>
<tr><td>Plural</td><td><b>these</b> keys (estas llaves)</td><td><b>those</b> keys (esas/aquellas llaves)</td></tr></table>
<p><b>Pronunciación clave:</b> <i>this</i> /ðɪs/ (i corta) vs. <i>these</i> /ðiz/ (i larga y z). Si no marcas la diferencia, el oyente no sabe si es uno o varios.</p>
<p><b>Plurales permanentes:</b> algunos objetos formados por "dos partes" son siempre plurales: <i>glasses, sunglasses, jeans, pants, shorts, scissors, headphones</i>. ✓ <i>These glasses are new.</i> ✗ <i>This glass is new</i> (sería "este vaso"). Para contarlos: <i>a pair of glasses</i>, <i>two pairs of jeans</i>.</p>` },
    { type: 'text', title: '2. Frases útiles', html: `
<ul><li><i>I can't find my keys.</i> — No encuentro mis llaves.</li>
<li><i>Have you seen my phone?</i> — ¿Has visto mi teléfono?</li>
<li><i>Can I borrow your charger?</i> — ¿Me prestas tu cargador? (<b>borrow</b> = pedir prestado)</li>
<li><i>Can you lend me a pen?</i> — ¿Me prestas un lapicero? (<b>lend</b> = prestar a otro)</li>
<li><i>Don't forget your ID.</i> — No olvides tu documento de identidad.</li></ul>
<p><b>borrow vs. lend:</b> tú <i>borrow</i> (recibes); la otra persona <i>lends</i> (da). <i>Can I borrow your pen? = Can you lend me your pen?</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'keys', es: 'llaves', sounds: 'kíz', ipa: 'kiz', ex: "I can't find my keys.", exEs: 'No encuentro mis llaves.', notes: 'key /ki/.' },
      { en: 'wallet', es: 'billetera', sounds: 'UÁ-let', ipa: 'ˈwɑlɪt', ex: 'My wallet is in my bag.', exEs: 'Mi billetera está en mi bolso.', notes: 'purse (US) = bolso/cartera de mujer.' },
      { en: 'charger', es: 'cargador', sounds: 'CHÁR-yer', ipa: 'ˈtʃɑrdʒər', ex: 'Can I borrow your charger?', exEs: '¿Me prestas tu cargador?', notes: 'charge = cargar.' },
      { en: 'headphones', es: 'audífonos', sounds: 'JÉD-founz', ipa: 'ˈhɛdˌfoʊnz', ex: 'These headphones are new.', exEs: 'Estos audífonos son nuevos.', notes: 'Siempre plural. earbuds = audífonos pequeños.' },
      { en: 'sunglasses', es: 'lentes de sol', sounds: 'SÁN-gla-siz', ipa: 'ˈsʌnˌɡlæsɪz', ex: 'Are those your sunglasses?', exEs: '¿Esos son tus lentes de sol?', notes: 'Siempre plural.' },
      { en: 'bag', es: 'bolso, bolsa, mochila', sounds: 'bag', ipa: 'bæɡ', ex: 'This bag is heavy.', exEs: 'Este bolso pesa.', notes: 'backpack = mochila.' },
      { en: 'ID', es: 'documento de identidad', sounds: 'ai-DÍ', ipa: 'ˌaɪˈdi', ex: 'Please show your ID.', exEs: 'Muestre su documento, por favor.', notes: 'ID card. Se deletrea: I-D.' },
      { en: 'laptop', es: 'laptop, computadora portátil', sounds: 'LÁP-top', ipa: 'ˈlæpˌtɑp', ex: 'My laptop is in my backpack.', exEs: 'Mi laptop está en mi mochila.', notes: 'lap = regazo.' },
      { en: 'watch', es: 'reloj (de pulsera)', sounds: 'uách', ipa: 'wɑtʃ', ex: 'That watch is beautiful.', exEs: 'Ese reloj es precioso.', notes: 'clock = reloj de pared.' },
      { en: 'umbrella', es: 'paraguas', sounds: 'am-BRÉ-la', ipa: 'ʌmˈbrɛlə', ex: 'Take an umbrella. It\'s raining.', exEs: 'Lleva un paraguas. Está lloviendo.', notes: 'an umbrella (vocal).' },
      { en: 'borrow', es: 'pedir prestado', sounds: 'BÓ-rou', ipa: 'ˈbɑroʊ', ex: 'Can I borrow your pen?', exEs: '¿Me prestas tu lapicero?', notes: 'Tú recibes.' },
      { en: 'lend', es: 'prestar', sounds: 'lend', ipa: 'lɛnd', ex: 'Can you lend me ten soles?', exEs: '¿Me prestas diez soles?', notes: 'Tú das.' },
      { en: 'a pair of', es: 'un par de', sounds: 'a PÉR ov', ipa: 'ə ˈpɛr əv', ex: 'I need a pair of jeans.', exEs: 'Necesito un jean.', notes: 'Para objetos de dos partes.' },
      { en: 'lost and found', es: 'objetos perdidos', sounds: 'lóst and FÁUND', ipa: 'ˈlɔst ən ˈfaʊnd', ex: 'Ask at the lost and found.', exEs: 'Pregunta en objetos perdidos.', notes: 'UK: lost property.' }
    ] },
    { type: 'pron', title: '4. This vs. these', html: `<p>La diferencia está en la vocal (corta /ɪ/ vs. larga /i/) y en la consonante final (/s/ vs. /z/).</p>`,
      items: [{ en: 'this, these', ipa: 'ðɪs · ðiz' }, { en: 'This key is mine.', ipa: 'ðɪs ˈki ɪz ˈmaɪn' }, { en: 'These keys are mine.', ipa: 'ðiz ˈkiz ər ˈmaɪn' }, { en: 'Can I borrow your charger?', ipa: 'kən aɪ ˈbɑroʊ jər ˈtʃɑrdʒər' }] },
    { type: 'secrets', items: [
      { t: 'Glass vs. glasses', d: 'a glass = un vaso; glasses = lentes. "I need a glass" en una óptica causaría confusión.' },
      { t: 'Borrow y lend', d: 'Un truco: borrow = take (tomas), lend = give (das). "Can you borrow me…?" es un error frecuente.' },
      { t: 'Aeropuerto', d: 'En el control de seguridad escucharás: Please put your laptop, phone and keys in the tray. tray = bandeja.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: antes de salir', lines: [
      { who: 'Partner', en: 'Ready? We\'re late!', es: '¿Lista? ¡Llegamos tarde!' },
      { who: 'You', en: "Wait, I can't find my keys! Are those keys yours?", es: '¡Espera, no encuentro mis llaves! ¿Esas llaves son tuyas?' },
      { who: 'Partner', en: 'No, these are mine. Yours are on the table.', es: 'No, estas son mías. Las tuyas están en la mesa.' },
      { who: 'You', en: 'Thanks! Can I borrow your charger? My phone is dead.', es: '¡Gracias! ¿Me prestas tu cargador? Mi teléfono no tiene batería.' },
      { who: 'Partner', en: "Sure. And don't forget your sunglasses. It's sunny!", es: 'Claro. Y no olvides tus lentes de sol. ¡Hace sol!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ keys are mine. (estas)', options: ['This', 'These', 'Those'], answer: 1, explain: 'Plural cerca → these.' },
    { type: 'mc', q: '___ watch over there is beautiful. (aquel)', options: ['This', 'That', 'Those'], answer: 1, explain: 'Singular lejos → that.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['This sunglasses is new.', 'These sunglasses are new.', 'This sunglass is new.'], answer: 1, explain: 'Siempre plural.' },
    { type: 'mc', q: 'Can I ___ your pen?', options: ['lend', 'borrow', 'give'], answer: 1, explain: 'Tú recibes → borrow.' },
    { type: 'mc', q: 'Can you ___ me ten soles?', options: ['borrow', 'lend', 'take'], answer: 1, explain: 'El otro da → lend.' },
    { type: 'listen', say: 'these', options: ['this', 'these', 'those'], answer: 1, explain: 'these /ðiz/.' },
    { type: 'match', pairs: [['charger', 'cargador'], ['wallet', 'billetera'], ['headphones', 'audífonos'], ['ID', 'documento de identidad']], explain: 'Objetos personales.' },
    { type: 'fill', q: 'I need a ___ of jeans.', answers: ['pair'], explain: 'a pair of.' },
    { type: 'translate', dir: 'es-en', q: 'No encuentro mis llaves.', answers: ["I can't find my keys", 'I cannot find my keys', "I can't find my keys."], explain: "can't find." },
    { type: 'speak', say: "This is my wallet. These are my keys. Can I borrow your charger?", es: 'Esta es mi billetera. Estas son mis llaves. ¿Me prestas tu cargador?' }
  ],
  test: [
    { type: 'mc', q: '___ are my headphones. (esos)', options: ['That', 'Those', 'These'], answer: 1, explain: 'Plural lejos → those.' },
    { type: 'mc', q: '"a glass" significa…', options: ['unos lentes', 'un vaso', 'una ventana'], answer: 1, explain: 'glass = vaso; glasses = lentes.' },
    { type: 'mc', q: '"reloj de pulsera" =', options: ['clock', 'watch', 'hour'], answer: 1, explain: 'watch.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Can you borrow me your car?', 'Can you lend me your car?', 'Can you lend your car me?'], answer: 1, explain: 'lend me.' },
    { type: 'listen', say: 'this', options: ['this', 'these', 'those'], answer: 0, explain: 'this /ðɪs/.' },
    { type: 'fill', q: 'Please show your ___. (documento)', answers: ['ID', 'id'], explain: 'ID.' },
    { type: 'fill', q: '___ jeans are too big. (estos)', answers: ['These'], explain: 'These jeans.' },
    { type: 'fix', q: 'Corrige: "This headphones are mine."', answers: ['These headphones are mine', 'These headphones are mine.'], explain: 'These + plural.' },
    { type: 'translate', dir: 'es-en', q: '¿Esos son tus lentes de sol?', answers: ['Are those your sunglasses?'], explain: 'those + sunglasses.' },
    { type: 'translate', dir: 'es-en', q: 'Pregunta en objetos perdidos.', answers: ['Ask at the lost and found', 'Ask at lost and found', 'Ask at the lost property'], explain: 'lost and found.' }
  ],
  summary: {
    rules: ['this/these cerca; that/those lejos.', 'glasses, jeans, headphones, scissors: siempre plural (a pair of…).', 'borrow = pedir prestado; lend = prestar.', "I can't find my… / Have you seen my…?"],
    avoid: ['"This glasses".', '"Can you borrow me…?"', 'Pronunciar this y these igual.'],
    remember: 'these /ðiz/ larga; this /ðɪs/ corta.'
  },
  sources: [
    { name: 'Cambridge Dictionary — this, that, these, those', url: 'https://dictionary.cambridge.org/grammar/british-grammar/this-that-these-those' },
    { name: 'Cambridge Dictionary — borrow or lend?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/borrow-or-lend' }
  ],
  verification: 'Gramática y vocabulario contrastados con Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
