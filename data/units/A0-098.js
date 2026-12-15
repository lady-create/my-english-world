export default {
  id: 'A0-098',
  objective: 'Repasar y consolidar el vocabulario esencial de A0 por campos temáticos (personas, números y tiempo, colores y adjetivos, familia y casa, comida, ropa, cuerpo, ciudad y verbos) y aprender a organizar un repaso espaciado.',
  learn: ['Agrupar palabras por temas.', 'Repaso espaciado: cuándo repasar.', 'Aprender palabras en frases, no aisladas.', 'Detectar tus palabras débiles con la sección de repaso.'],
  realLife: 'Con unas 400–500 palabras bien aprendidas puedes manejar presentaciones, compras sencillas, direcciones básicas y conversaciones cortas.',
  prereq: ['A0-097 Pronunciation Clinic A0'],
  sections: [
    { type: 'text', title: '1. Cómo consolidar vocabulario', html: `
<ul><li><b>En frases:</b> aprende <i>a cup of coffee</i>, no solo <i>cup</i>.</li>
<li><b>Por temas:</b> el cerebro recuerda mejor redes de palabras relacionadas.</li>
<li><b>Repaso espaciado:</b> repasa una palabra nueva poco después de aprenderla y luego con intervalos cada vez más largos (por ejemplo: al día siguiente, a los pocos días, a la semana). La sección <b>Repaso</b> de la app programa esto por ti.</li>
<li><b>Recuperar, no releer:</b> intenta recordar la palabra antes de mirar la respuesta.</li></ul>
<p class="muted">Las cifras de vocabulario por nivel son orientativas; distintas fuentes dan números diferentes.</p>` },
    { type: 'vocab', title: '2. Selección de repaso: una palabra clave por tema', items: [
      { en: 'nice to meet you', es: 'encantado/a', sounds: 'NAIS tu MIIT yu', ipa: 'ˈnaɪs tə ˈmit ju', ex: "Hi, I'm Ana. Nice to meet you.", exEs: 'Hola, soy Ana. Encantada.', notes: 'Saludos (módulo 3).' },
      { en: 'twelve', es: 'doce', sounds: 'tuelv', ipa: 'twɛlv', ex: "It's twelve o'clock.", exEs: 'Son las doce.', notes: 'Números y hora (módulo 5).' },
      { en: 'Wednesday', es: 'miércoles', sounds: 'UÉNS-dei', ipa: 'ˈwɛnzˌdeɪ', ex: 'See you on Wednesday.', exEs: 'Nos vemos el miércoles.', notes: 'La primera d no suena (módulo 5).' },
      { en: 'tired', es: 'cansado/a', sounds: 'TÁI-erd', ipa: 'ˈtaɪərd', ex: "I'm very tired.", exEs: 'Estoy muy cansada.', notes: 'Sentimientos (módulo 6).' },
      { en: 'daughter', es: 'hija', sounds: 'DÓ-ter', ipa: 'ˈdɔt̬ər', ex: 'This is my daughter.', exEs: 'Esta es mi hija.', notes: 'gh no suena (módulo 7).' },
      { en: 'kitchen', es: 'cocina', sounds: 'KÍ-chen', ipa: 'ˈkɪtʃən', ex: 'The kitchen is small.', exEs: 'La cocina es pequeña.', notes: 'Casa (módulo 7).' },
      { en: 'how much', es: 'cuánto (incontable / precio)', sounds: 'jau MACH', ipa: 'ˌhaʊ ˈmʌtʃ', ex: 'How much is it?', exEs: '¿Cuánto cuesta?', notes: 'Preguntas (módulo 8).' },
      { en: 'breakfast', es: 'desayuno', sounds: 'BRÉK-fest', ipa: 'ˈbrɛkfəst', ex: 'I have breakfast at seven.', exEs: 'Desayuno a las siete.', notes: 'Comida (módulo 9).' },
      { en: 'bus stop', es: 'parada de autobús', sounds: 'BAS stop', ipa: 'ˈbʌs ˌstɑp', ex: 'Where is the bus stop?', exEs: '¿Dónde está la parada?', notes: 'Ciudad y transporte (módulo 9).' }
    ] },
    { type: 'secrets', items: [
      { t: 'Tu cuaderno de palabras', d: 'Para cada palabra anota: inglés, español, una frase tuya y una pista de sonido. Escribir tu propia frase la hace más memorable.' },
      { t: 'Palabras "pegajosas"', d: 'Si una palabra se te olvida siempre, relaciónala con una imagen o una situación concreta de tu vida.' }
    ] }
  ],
  practice: [
    { type: 'match', q: 'Personas y familia', pairs: [['daughter', 'hija'], ['uncle', 'tío'], ['wife', 'esposa'], ['grandmother', 'abuela']], explain: 'Familia.' },
    { type: 'match', q: 'Casa', pairs: [['kitchen', 'cocina'], ['bedroom', 'dormitorio'], ['bathroom', 'baño'], ['chair', 'silla']], explain: 'Casa.' },
    { type: 'match', q: 'Comida y ropa', pairs: [['bread', 'pan'], ['chicken', 'pollo'], ['shirt', 'camisa'], ['shoes', 'zapatos']], explain: 'Comida y ropa.' },
    { type: 'match', q: 'Ciudad y transporte', pairs: [['bank', 'banco'], ['train', 'tren'], ['street', 'calle'], ['airport', 'aeropuerto']], explain: 'Ciudad.' },
    { type: 'fill', q: 'Monday, Tuesday, ___, Thursday', answers: ['Wednesday'], explain: 'Wednesday.' },
    { type: 'fill', q: 'The opposite of "hot" is ___.', answers: ['cold'], explain: 'hot ↔ cold.' },
    { type: 'listen-type', say: 'twelve', answers: ['twelve', '12'], explain: 'twelve.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy cansada.', answers: ["I'm tired", 'I am tired'], explain: 'tired.' }
  ],
  test: [
    { type: 'mc', q: '"grandfather" es…', options: ['abuela', 'abuelo', 'padre'], answer: 1, explain: 'grandfather = abuelo.' },
    { type: 'mc', q: '"July" es el mes número…', options: ['6', '7', '8'], answer: 1, explain: 'July = julio.' },
    { type: 'mc', q: 'El opuesto de "expensive" es…', options: ['cheap', 'big', 'new'], answer: 0, explain: 'cheap.' },
    { type: 'mc', q: '"I\'m hungry" significa…', options: ['tengo sed', 'tengo hambre', 'tengo frío'], answer: 1, explain: 'hungry.' },
    { type: 'mc', q: '¿Dónde compras medicinas?', options: ['at the pharmacy', 'at the library', 'at the bank'], answer: 0, explain: 'pharmacy.' },
    { type: 'mc', q: '"It\'s sunny" describe…', options: ['el clima', 'la ropa', 'la comida'], answer: 0, explain: 'weather.' },
    { type: 'fill', q: 'I wash my ___ before dinner. (manos)', answers: ['hands'], explain: 'hands.' },
    { type: 'fill', q: 'ten, twenty, thirty, ___', answers: ['forty', '40'], explain: 'forty (sin u).' },
    { type: 'listen', say: 'kitchen', options: ['kitchen', 'chicken'], answer: 0, explain: 'kitchen.' },
    { type: 'translate', dir: 'es-en', q: '¿Cuánto cuesta?', answers: ['How much is it?', 'How much is it', 'How much does it cost?', 'How much does it cost'], explain: 'How much…?' }
  ],
  summary: { rules: ['Aprende palabras en frases.', 'Agrupa por temas.', 'Repasa con intervalos crecientes.'], avoid: ['Releer listas sin intentar recordar.'], remember: 'Usa la sección Repaso de la app a diario, aunque sea 5 minutos.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario ya presentado en A0-021–A0-089. El repaso espaciado se describe en términos generales; los intervalos citados son ejemplos, no una pauta validada para esta app. IPA según la clave de Oxford (la t de daughter suena como una r suave, /t̬/, en inglés americano); pendiente de contraste entrada por entrada.'
};
