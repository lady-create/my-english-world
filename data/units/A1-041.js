export default {
  id: 'A1-041',
  objective: 'Usar There is y There are en afirmativa para decir qué hay en un lugar.',
  learn: [
    'There is + singular / incontable; There are + plural.',
    'Las contracciones there\'s y (al hablar) there\'re.',
    'Con listas, el verbo concuerda con el primer elemento.',
    'La diferencia entre "hay" (there is) y "es/está" (it is).'
  ],
  realLife: 'Para describir tu casa, tu barrio, una habitación de hotel, o decir qué hay en la nevera o en la agenda.',
  prereq: ['A1-026 Describing a Picture', 'A0 Sustantivos y plurales'],
  sections: [
    { type: 'grammar', title: '1. "Hay" en inglés', html: `
<p>El español usa una sola palabra, <b>hay</b>. El inglés usa dos, según lo que viene después:</p>
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th><th>Traducción</th></tr>
<tr><td><b>There is</b> (there's) + singular</td><td>There's a bank on the corner.</td><td>Hay un banco en la esquina.</td></tr>
<tr><td><b>There is</b> + incontable</td><td>There's some milk in the fridge.</td><td>Hay leche en la nevera.</td></tr>
<tr><td><b>There are</b> + plural</td><td>There are two bedrooms.</td><td>Hay dos dormitorios.</td></tr></table>
<p>✗ <i>Have a bank on the corner.</i> ✗ <i>It has two bedrooms</i> (posible, pero con otro sentido: "tiene"). Para "hay", siempre <b>there is/are</b>.</p>
<p><b>Listas:</b> el verbo concuerda con el primer elemento: <i>There's a sofa and two chairs.</i> · <i>There are two chairs and a sofa.</i></p>
<p><b>Al hablar:</b> en conversación informal se oye <i>There's two chairs</i>, pero en un examen y por escrito usa <i>There are</i>.</p>` },
    { type: 'grammar', title: '2. There is vs. It is', html: `
<p><b>There is</b> presenta algo por primera vez (existe, hay). <b>It is</b> habla de algo ya mencionado:</p>
<p><i><b>There's</b> a new café near my house. <b>It's</b> very nice.</i> (Hay un café nuevo cerca de mi casa. Es muy bonito.)</p>
<p><b>Orden típico:</b> There is/are + qué + dónde: <i>There are three hospitals in my town.</i></p>
<p><b>Con números y cantidades:</b> <i>There are 30 students in my class.</i> · <i>There's a lot of traffic today.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "there's", es: 'hay (singular)', sounds: 'derz', ipa: 'ðɛrz', ex: "There's a bank on the corner.", exEs: 'Hay un banco en la esquina.', notes: 'Contracción de there is.' },
      { en: 'there are', es: 'hay (plural)', sounds: 'der ar', ipa: 'ðɛr ɑr', ex: 'There are two bedrooms.', exEs: 'Hay dos dormitorios.', notes: 'Al hablar suena casi "dhe-rar".' },
      { en: 'bedroom', es: 'dormitorio, cuarto', sounds: 'BÉD-rum', ipa: 'ˈbɛdˌrum', ex: 'There are three bedrooms in the house.', exEs: 'La casa tiene tres dormitorios.', notes: 'bathroom = baño.' },
      { en: 'kitchen', es: 'cocina (lugar)', sounds: 'KÍ-chen', ipa: 'ˈkɪtʃən', ex: "There's a big kitchen.", exEs: 'Hay una cocina grande.', notes: 'stove = la cocina (aparato).' },
      { en: 'fridge', es: 'refrigeradora, nevera', sounds: 'frich', ipa: 'frɪdʒ', ex: "There's some milk in the fridge.", exEs: 'Hay leche en la refrigeradora.', notes: 'Forma corta de refrigerator.' },
      { en: 'corner', es: 'esquina', sounds: 'KÓR-ner', ipa: 'ˈkɔrnər', ex: 'There is a pharmacy on the corner.', exEs: 'Hay una farmacia en la esquina.', notes: 'on the corner (en la calle).' },
      { en: 'pharmacy', es: 'farmacia', sounds: 'FÁR-ma-si', ipa: 'ˈfɑrməsi', ex: 'Is there a pharmacy near here?', exEs: '¿Hay una farmacia cerca?', notes: 'US también drugstore.' },
      { en: 'a lot of', es: 'mucho, muchos', sounds: 'a LÓ-rov', ipa: 'ə ˈlɑt əv', ex: "There's a lot of traffic today.", exEs: 'Hoy hay mucho tráfico.', notes: 'Lo verás en A1-053.' },
      { en: 'town', es: 'ciudad pequeña, pueblo', sounds: 'táun', ipa: 'taʊn', ex: 'There are two schools in my town.', exEs: 'Hay dos colegios en mi pueblo.', notes: 'city = ciudad grande.' },
      { en: 'balcony', es: 'balcón', sounds: 'BÁL-ko-ni', ipa: 'ˈbælkəni', ex: "There's a small balcony with plants.", exEs: 'Hay un balcón pequeño con plantas.', notes: 'Acento en la primera sílaba.' }
    ] },
    { type: 'pron', title: '4. There\'s y there are', html: `<p><i>there</i> /ðɛr/ empieza con la /ð/ suave (como la d de "cada"). Repite uniendo las palabras.</p>`,
      items: [{ en: "There's a bank on the corner.", ipa: 'ðɛrz ə ˈbæŋk ɑn ðə ˈkɔrnər' }, { en: 'There are two bedrooms.', ipa: 'ðɛr ər ˈtu ˈbɛdˌrumz' }, { en: "There's some milk in the fridge.", ipa: 'ðɛrz səm ˈmɪlk ɪn ðə ˈfrɪdʒ' }, { en: "There's a new café. It's very nice.", ipa: 'ðɛrz ə ˈnu kæˈfeɪ · ɪts ˈvɛri ˈnaɪs' }] },
    { type: 'secrets', items: [
      { t: 'Hay ≠ have', d: 'El error "Have a bank here" viene de traducir "hay" palabra por palabra. Asocia "hay" con there: "hay" = "allí está/n".' },
      { t: 'Presentar y luego describir', d: 'There\'s… para presentar, It\'s… para describir: There\'s a park near my house. It\'s big and green. Es un patrón muy natural.' },
      { t: 'There\'s + plural en la calle', d: 'Oirás "There\'s lots of people" en la conversación. No es un error grave al hablar, pero no lo escribas.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: buscando departamento', lines: [
      { who: 'Agent', en: "This is the apartment. There's a living room and a big kitchen.", es: 'Este es el departamento. Hay una sala y una cocina grande.' },
      { who: 'You', en: 'How many bedrooms are there?', es: '¿Cuántos dormitorios hay?' },
      { who: 'Agent', en: "There are two bedrooms and one bathroom. And there's a small balcony.", es: 'Hay dos dormitorios y un baño. Y hay un balcón pequeño.' },
      { who: 'You', en: 'Is there a supermarket near here?', es: '¿Hay un supermercado cerca?' },
      { who: 'Agent', en: "Yes, there's one on the corner. It's open 24 hours.", es: 'Sí, hay uno en la esquina. Abre las 24 horas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ a bank on the corner.', options: ["There's", 'There are', 'It has'], answer: 0, explain: 'Singular → there is.' },
    { type: 'mc', q: '___ three bedrooms.', options: ['There is', 'There are', 'Have'], answer: 1, explain: 'Plural → there are.' },
    { type: 'mc', q: '___ some milk in the fridge.', options: ['There is', 'There are'], answer: 0, explain: 'milk incontable → there is.' },
    { type: 'mc', q: "There's a new café near my house. ___ very nice.", options: ["There's", "It's", 'Has'], answer: 1, explain: 'Ya mencionado → it is.' },
    { type: 'fill', q: 'There ___ 30 students in my class.', answers: ['are'], explain: 'Plural.' },
    { type: 'fill', q: 'There ___ a sofa and two chairs.', answers: ['is', "'s"], explain: 'Concuerda con el primer elemento.' },
    { type: 'order', words: ['a', 'There', 'corner', 'on', 'pharmacy', 'the', 'is'], answer: 'There is a pharmacy on the corner', explain: 'There is + qué + dónde.' },
    { type: 'fix', q: 'Corrige: "Have a park near my house."', answers: ["There's a park near my house", 'There is a park near my house'], explain: 'hay = there is.' },
    { type: 'translate', dir: 'es-en', q: 'Hay dos dormitorios.', answers: ['There are two bedrooms'], explain: 'there are + plural.' },
    { type: 'speak', say: "There's a big kitchen. There are two bedrooms. There's a small balcony.", es: 'Hay una cocina grande. Hay dos dormitorios. Hay un balcón pequeño.' }
  ],
  test: [
    { type: 'mc', q: '___ a lot of traffic today.', options: ['There are', "There's", "It's"], answer: 1, explain: 'traffic incontable → there is.' },
    { type: 'mc', q: '___ two chairs and a table.', options: ['There is', 'There are'], answer: 1, explain: 'Primer elemento plural.' },
    { type: 'mc', q: '"Hay un problema" =', options: ['Have a problem.', "There's a problem.", "It's a problem there."], answer: 1, explain: "There's." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['There are a hospital.', 'There is a hospital.', 'There a hospital.'], answer: 1, explain: 'Singular → is.' },
    { type: 'fill', q: 'There ___ many parks in Lima.', answers: ['are'], explain: 'Plural.' },
    { type: 'fill', q: "There's a new restaurant. ___ Italian. (es)", answers: ["It's", 'It is'], explain: 'Descripción → it is.' },
    { type: 'fix', q: 'Corrige: "There is three banks on this street."', answers: ['There are three banks on this street', 'There are three banks on this street.'], explain: 'Plural → are.' },
    { type: 'fix', q: 'Corrige: "In my town has two schools."', answers: ['There are two schools in my town', 'In my town there are two schools', 'My town has two schools'], explain: 'there are.' },
    { type: 'translate', dir: 'es-en', q: 'Hay leche en la refrigeradora.', answers: ["There's milk in the fridge", 'There is milk in the fridge', "There's some milk in the fridge", 'There is some milk in the fridge', 'There is milk in the refrigerator'], explain: 'there is + incontable.' },
    { type: 'translate', dir: 'es-en', q: 'Hay mucho tráfico hoy.', answers: ["There's a lot of traffic today", 'There is a lot of traffic today', "There's lots of traffic today"], explain: 'a lot of traffic.' }
  ],
  summary: {
    rules: ['There is + singular/incontable; There are + plural.', 'Listas: concuerda con el primer elemento.', 'There is presenta; it is describe.', 'Orden: there is/are + qué + dónde.'],
    avoid: ['"Have a bank".', '"There is three…".', '"In my town has…".'],
    remember: 'hay = there is / there are.'
  },
  sources: [
    { name: 'Cambridge Dictionary — There is, there are', url: 'https://dictionary.cambridge.org/grammar/british-grammar/there' },
    { name: 'British Council LearnEnglish — There is and there are', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/there-is-there-are' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
