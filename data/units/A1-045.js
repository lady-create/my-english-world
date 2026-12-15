export default {
  id: 'A1-045',
  objective: 'Ubicar lugares con precisión usando next to, between, opposite / across from, on the corner of y around the corner.',
  learn: [
    'next to (al lado de) y between… and… (entre… y…).',
    'opposite (UK) / across from (US): frente a, al otro lado de la calle.',
    'on the corner of X and Y (en la esquina de X con Y).',
    'Cómo describir un plano sencillo de una calle.'
  ],
  realLife: 'Para dar referencias exactas a un taxista, a un repartidor o a alguien que viene a tu casa: "Está al lado de la farmacia, frente al parque".',
  prereq: ['A1-044 Prepositions of Place'],
  sections: [
    { type: 'grammar', title: '1. Preposiciones para la calle', html: `
<table class="t"><tr><th>Preposición</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>next to</b></td><td>al lado de, junto a</td><td>The bank is <b>next to</b> the pharmacy.</td></tr>
<tr><td><b>between</b> A <b>and</b> B</td><td>entre A y B</td><td>The café is <b>between</b> the bank <b>and</b> the school.</td></tr>
<tr><td><b>across from</b> (US) / <b>opposite</b></td><td>frente a, enfrente de (al otro lado)</td><td>The park is <b>across from</b> my house.</td></tr>
<tr><td><b>on the corner of</b> X <b>and</b> Y</td><td>en la esquina de X con Y</td><td>It's <b>on the corner of</b> Pardo <b>and</b> Larco.</td></tr>
<tr><td><b>around the corner</b></td><td>a la vuelta de la esquina</td><td>There's a bakery <b>around the corner</b>.</td></tr>
<tr><td><b>at the end of</b></td><td>al final de</td><td>It's <b>at the end of</b> the street.</td></tr></table>
<p><b>Atención:</b> <i>next to</i> lleva <i>to</i> (no "next of"). <i>opposite</i> no lleva preposición (no "opposite of" en este sentido). <i>across from</i> siempre con <i>from</i>.</p>` },
    { type: 'text', title: '2. Leer un plano', html: `
<p>Imagina esta calle, <b>Main Street</b>, de izquierda a derecha:</p>
<p style="font-family:monospace;white-space:pre;line-height:1.6">  [ Bank ] [ Café ] [ School ]      ← lado norte
  ════════ Main Street ════════
  [ Park  ]  [ Pharmacy ] [ Hotel ]  ← lado sur</p>
<ul><li>The café is <b>between</b> the bank <b>and</b> the school.</li>
<li>The bank is <b>next to</b> the café.</li>
<li>The pharmacy is <b>across from</b> the café. (Está al otro lado de la calle, frente a frente.)</li>
<li>The hotel is <b>at the end of</b> the street.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'next to', es: 'al lado de', sounds: 'NÉKS tu', ipa: 'ˈnɛks tə', ex: 'The bank is next to the pharmacy.', exEs: 'El banco está al lado de la farmacia.', notes: 'La t de next casi no suena.' },
      { en: 'between', es: 'entre (dos)', sounds: 'bi-TUÍN', ipa: 'bɪˈtwin', ex: 'The café is between the bank and the school.', exEs: 'El café está entre el banco y el colegio.', notes: 'between A and B.' },
      { en: 'across from', es: 'frente a (US)', sounds: 'a-KRÓS from', ipa: 'əˈkrɔs frəm', ex: 'The park is across from my house.', exEs: 'El parque está frente a mi casa.', notes: 'UK: opposite.' },
      { en: 'opposite', es: 'enfrente de', sounds: 'Ó-po-zit', ipa: 'ˈɑpəzɪt', ex: 'The hotel is opposite the station.', exEs: 'El hotel está enfrente de la estación.', notes: 'Sin of. Acento en la primera sílaba.' },
      { en: 'on the corner of', es: 'en la esquina de', sounds: 'on de KÓR-ner ov', ipa: 'ɑn ðə ˈkɔrnər əv', ex: "It's on the corner of Pardo and Larco.", exEs: 'Está en la esquina de Pardo con Larco.', notes: 'X and Y = X con Y.' },
      { en: 'around the corner', es: 'a la vuelta de la esquina', sounds: 'a-RÁUND de KÓR-ner', ipa: 'əˈraʊnd ðə ˈkɔrnər', ex: "There's a bakery around the corner.", exEs: 'Hay una panadería a la vuelta.', notes: 'También: muy pronto (Christmas is around the corner).' },
      { en: 'at the end of', es: 'al final de', sounds: 'at di ÉND ov', ipa: 'ət ði ˈɛnd əv', ex: "It's at the end of the street.", exEs: 'Está al final de la calle.', notes: 'the antes de vocal suena /ði/.' },
      { en: 'bakery', es: 'panadería', sounds: 'BÉI-ke-ri', ipa: 'ˈbeɪkəri', ex: 'The bakery opens at six.', exEs: 'La panadería abre a las seis.', notes: 'bake = hornear.' },
      { en: 'block', es: 'cuadra, manzana', sounds: 'blok', ipa: 'blɑk', ex: "It's two blocks from here.", exEs: 'Está a dos cuadras de aquí.', notes: 'Muy americano.' },
      { en: 'building', es: 'edificio', sounds: 'BÍL-ding', ipa: 'ˈbɪldɪŋ', ex: 'I live in the white building.', exEs: 'Vivo en el edificio blanco.', notes: 'La u es muda.' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p><i>between</i> /bɪˈtwin/ con acento al final; <i>opposite</i> /ˈɑpəzɪt/ con acento al inicio.</p>`,
      items: [{ en: 'next to the bank', ipa: 'ˈnɛks tə ðə ˈbæŋk' }, { en: 'between the bank and the school', ipa: 'bɪˈtwin ðə ˈbæŋk ən ðə ˈskul' }, { en: 'across from the park', ipa: 'əˈkrɔs frəm ðə ˈpɑrk' }, { en: "It's two blocks from here.", ipa: 'ɪts ˈtu ˈblɑks frəm ˈhɪr' }] },
    { type: 'secrets', items: [
      { t: 'In front of ≠ frente a', d: '"El parque está frente a mi casa" (al otro lado de la calle) = across from / opposite. in front of = pegado delante. Un repartidor lo agradecerá.' },
      { t: 'Cuadras', d: 'En EE. UU. las distancias urbanas se dan en blocks: It\'s three blocks away. En el Reino Unido se usa más minutos caminando: It\'s a five-minute walk.' },
      { t: 'Esquinas', d: 'on the corner (en la calle) vs. in the corner (en el rincón de una habitación). La preposición cambia según estés fuera o dentro.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: indicaciones a un repartidor', lines: [
      { who: 'Driver', en: "Hi, I'm on Main Street. Where exactly is your building?", es: 'Hola, estoy en Main Street. ¿Dónde está exactamente su edificio?' },
      { who: 'You', en: "It's on the corner of Main and Oak, next to the bakery.", es: 'Está en la esquina de Main con Oak, al lado de la panadería.' },
      { who: 'Driver', en: "I see a bank. Is it near there?", es: 'Veo un banco. ¿Está cerca de ahí?' },
      { who: 'You', en: "Yes! My building is across from the bank. It's the white one.", es: '¡Sí! Mi edificio está frente al banco. Es el blanco.' },
      { who: 'Driver', en: 'Got it. I\'m two blocks away.', es: 'Entendido. Estoy a dos cuadras.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The café is ___ the bank and the school.', options: ['next to', 'between', 'opposite'], answer: 1, explain: 'between A and B.' },
    { type: 'mc', q: 'The bank is ___ the café. (al lado)', options: ['next to', 'next of', 'near of'], answer: 0, explain: 'next to.' },
    { type: 'mc', q: '"Frente a" (al otro lado de la calle) en inglés americano:', options: ['in front of', 'across from', 'behind'], answer: 1, explain: 'across from.' },
    { type: 'fill', q: "It's on the ___ of Pardo and Larco. (esquina)", answers: ['corner'], explain: 'on the corner of.' },
    { type: 'fill', q: "There's a bakery ___ the corner. (a la vuelta)", answers: ['around', 'round'], explain: 'around the corner.' },
    { type: 'fill', q: "It's two ___ from here. (cuadras)", answers: ['blocks'], explain: 'blocks.' },
    { type: 'match', pairs: [['next to', 'al lado de'], ['between', 'entre'], ['opposite', 'enfrente de'], ['at the end of', 'al final de']], explain: 'Ubicación en la calle.' },
    { type: 'fix', q: 'Corrige: "The hotel is opposite of the station."', answers: ['The hotel is opposite the station', 'The hotel is across from the station'], explain: 'opposite sin of.' },
    { type: 'translate', dir: 'es-en', q: 'El parque está frente a mi casa.', answers: ['The park is across from my house', 'The park is opposite my house'], explain: 'across from / opposite.' },
    { type: 'speak', say: "My building is on the corner of Main and Oak, next to the bakery, across from the bank.", es: 'Mi edificio está en la esquina de Main con Oak, al lado de la panadería, frente al banco.' }
  ],
  test: [
    { type: 'mc', q: 'Según el plano: The pharmacy is ___ the café.', options: ['next to', 'across from', 'between'], answer: 1, explain: 'Al otro lado de la calle.' },
    { type: 'mc', q: 'Según el plano: The café is between the bank ___ the school.', options: ['or', 'and', 'with'], answer: 1, explain: 'between… and…' },
    { type: 'mc', q: 'Según el plano: The hotel is ___ the street.', options: ['at the end of', 'in front of', 'around'], answer: 0, explain: 'Al final.' },
    { type: 'mc', q: '"en el rincón de la sala" =', options: ['on the corner of the living room', 'in the corner of the living room', 'at the corner the living room'], answer: 1, explain: 'Dentro → in the corner.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["It's next of the bank.", "It's next to the bank.", "It's next the bank."], answer: 1, explain: 'next to.' },
    { type: 'fill', q: 'The park is ___ from my house. (frente)', answers: ['across'], explain: 'across from.' },
    { type: 'fill', q: 'The café is ___ the bank and the school.', answers: ['between'], explain: 'between.' },
    { type: 'fix', q: 'Corrige: "It\'s between the bank or the school."', answers: ["It's between the bank and the school", 'It is between the bank and the school'], explain: 'between… and…' },
    { type: 'translate', dir: 'es-en', q: 'Está al lado de la farmacia.', answers: ["It's next to the pharmacy", 'It is next to the pharmacy', "It's next to the drugstore"], explain: 'next to.' },
    { type: 'translate', dir: 'es-en', q: 'Está a dos cuadras de aquí.', answers: ["It's two blocks from here", 'It is two blocks from here', "It's two blocks away"], explain: 'two blocks from here.' }
  ],
  summary: {
    rules: ['next to (al lado de), between A and B.', 'across from (US) / opposite (UK) = enfrente.', 'on the corner of X and Y; around the corner; at the end of.', 'blocks para distancias urbanas (US).'],
    avoid: ['"next of".', '"opposite of".', 'in front of para "al otro lado de la calle".'],
    remember: 'in front of = delante; across from = enfrente.'
  },
  sources: [
    { name: 'Cambridge Dictionary — opposite, across from', url: 'https://dictionary.cambridge.org/dictionary/english/across-from' },
    { name: 'British Council LearnEnglish — Prepositions of place', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/prepositions-place' }
  ],
  verification: 'Uso contrastado con Cambridge y British Council (across from = uso americano). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
