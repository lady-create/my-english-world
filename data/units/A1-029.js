export default {
  id: 'A1-029',
  objective: 'Comprender descripciones orales de lo que está pasando (Present Continuous) y captar información específica al escuchar.',
  learn: [
    'Estrategias de escucha: predecir, escuchar la idea general y luego los detalles.',
    'Reconocer formas reducidas: "he\'s", "they\'re", "whatcha doing".',
    'Distinguir al oído Present Simple y Present Continuous.',
    'Tomar notas rápidas mientras escuchas.'
  ],
  realLife: 'Entender a alguien que te cuenta por teléfono lo que está pasando, una transmisión en vivo, un video corto o un mensaje de voz.',
  prereq: ['A1-024 Present Simple vs. Present Continuous', 'A1-028 The -ng Sound /ŋ/'],
  sections: [
    { type: 'text', title: '1. Cómo escuchar mejor', html: `
<ol><li><b>Predice:</b> antes de escuchar, lee el título y piensa qué palabras pueden aparecer. Si el tema es "una fiesta", espera <i>dancing, music, eating</i>.</li>
<li><b>Primera escucha: idea general.</b> ¿Dónde están? ¿Quién habla? No te preocupes por cada palabra.</li>
<li><b>Segunda escucha: detalles.</b> Ahora busca la información concreta que piden las preguntas.</li>
<li><b>Usa la velocidad lenta</b> (🐢) solo después de intentarlo a velocidad normal.</li></ol>
<p><b>Formas reducidas:</b> al hablar rápido, <i>he is</i> → "hiz", <i>they are</i> → "dher", <i>what are you</i> → "whatcha". Reconocerlas es la mitad del trabajo.</p>
<p><b>Truco Simple vs. Continuous:</b> si oyes la terminación /ɪŋ/ después de un "is/are" reducido, es Continuous: algo que está pasando ahora.</p>` },
    { type: 'vocab', title: '2. Vocabulario de las audiciones', items: [
      { en: 'party', es: 'fiesta', sounds: 'PÁR-ri', ipa: 'ˈpɑrti', ex: "We're having a party.", exEs: 'Estamos haciendo una fiesta.', notes: 't americana suave: "PAR-di".' },
      { en: 'birthday cake', es: 'torta de cumpleaños', sounds: 'BÉRZ-dei kéik', ipa: 'ˈbɜrθˌdeɪ ˌkeɪk', ex: "Mom is bringing the birthday cake.", exEs: 'Mamá está trayendo la torta de cumpleaños.', notes: 'th = /θ/.' },
      { en: 'bring', es: 'traer', sounds: 'bring', ipa: 'brɪŋ', ex: "He's bringing the drinks.", exEs: 'Él está trayendo las bebidas.', notes: '/ŋ/ al final.' },
      { en: 'decorate', es: 'decorar', sounds: 'DÉ-ko-reit', ipa: 'ˈdɛkəˌreɪt', ex: "They're decorating the living room.", exEs: 'Están decorando la sala.', notes: 'Acento en la primera sílaba.' },
      { en: 'living room', es: 'sala', sounds: 'LÍ-ving rum', ipa: 'ˈlɪvɪŋ ˌrum', ex: 'The kids are playing in the living room.', exEs: 'Los niños están jugando en la sala.', notes: 'Literalmente "cuarto de vivir".' },
      { en: 'balloon', es: 'globo', sounds: 'ba-LÚN', ipa: 'bəˈlun', ex: 'Grandpa is blowing up balloons.', exEs: 'El abuelo está inflando globos.', notes: 'blow up = inflar.' },
      { en: 'arrive', es: 'llegar', sounds: 'a-RÁIV', ipa: 'əˈraɪv', ex: 'The guests are arriving.', exEs: 'Están llegando los invitados.', notes: 'arrive AT (lugar pequeño) / IN (ciudad).' },
      { en: 'guest', es: 'invitado, invitada', sounds: 'gest', ipa: 'ɡɛst', ex: 'The first guests are here.', exEs: 'Ya llegaron los primeros invitados.', notes: 'La u es muda.' },
      { en: 'surprise', es: 'sorpresa', sounds: 'ser-PRÁIZ', ipa: 'sərˈpraɪz', ex: "It's a surprise party!", exEs: '¡Es una fiesta sorpresa!', notes: 'Acento en la segunda sílaba.' },
      { en: 'hide', es: 'esconder(se)', sounds: 'jáid', ipa: 'haɪd', ex: "Everybody is hiding!", exEs: '¡Todos se están escondiendo!', notes: 'hide → hiding.' }
    ] },
    { type: 'secrets', items: [
      { t: 'No necesitas entender todo', d: 'Incluso los nativos se pierden palabras. Si captas 70 % y las palabras clave, puedes responder casi todas las preguntas.' },
      { t: 'Escucha activa diaria', d: 'Cinco minutos al día de audio a tu nivel (este diálogo, un podcast para principiantes) valen más que una hora una vez por semana.' },
      { t: 'Shadowing', d: 'Después de entender un audio, repítelo frase por frase justo detrás del hablante, imitando ritmo y entonación. Es una de las técnicas más eficaces para mejorar a la vez escucha y pronunciación.' }
    ] },
    { type: 'dialogue', title: '3. Audición 1: preparando una fiesta sorpresa', lines: [
      { who: 'Kate', en: "Hi, it's Kate! Whatcha doing?", es: '¡Hola, soy Kate! ¿Qué haces?' },
      { who: 'Ben', en: "I'm at Sam's house. We're getting ready for the surprise party.", es: 'Estoy en casa de Sam. Estamos preparando la fiesta sorpresa.' },
      { who: 'Kate', en: "Great! What's happening there?", es: '¡Genial! ¿Qué está pasando ahí?' },
      { who: 'Ben', en: "Lisa and Tom are decorating the living room, and Grandpa's blowing up balloons.", es: 'Lisa y Tom están decorando la sala, y el abuelo está inflando globos.' },
      { who: 'Kate', en: 'And the cake?', es: '¿Y la torta?' },
      { who: 'Ben', en: "Sam's mom is bringing it. She's driving here now.", es: 'La mamá de Sam la está trayendo. Está manejando hacia aquí ahora.' },
      { who: 'Kate', en: "OK, I'm leaving my house in five minutes. See you soon!", es: 'Bien, salgo de mi casa en cinco minutos. ¡Nos vemos pronto!' }
    ] },
    { type: 'dialogue', title: '4. Audición 2: ¡ya llega!', lines: [
      { who: 'Ben', en: "Quick! Sam's car is arriving. Everybody, turn off the lights!", es: '¡Rápido! Está llegando el carro de Sam. ¡Todos, apaguen las luces!' },
      { who: 'Lisa', en: "The guests are hiding behind the sofa. Tom, where are you going?", es: 'Los invitados se están escondiendo detrás del sofá. Tom, ¿adónde vas?' },
      { who: 'Tom', en: "I'm getting my phone. I want a video!", es: 'Voy por mi teléfono. ¡Quiero un video!' },
      { who: 'Ben', en: "Shh! He's opening the door…", es: '¡Shh! Está abriendo la puerta…' },
      { who: 'All', en: 'SURPRISE! Happy birthday, Sam!', es: '¡SORPRESA! ¡Feliz cumpleaños, Sam!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Audición 1: Where is Ben?', options: ['At home', "At Sam's house", 'At a restaurant'], answer: 1, explain: '"I\'m at Sam\'s house."' },
    { type: 'mc', q: 'Audición 1: Who is decorating the living room?', options: ['Lisa and Tom', 'Grandpa', "Sam's mom"], answer: 0, explain: '"Lisa and Tom are decorating the living room."' },
    { type: 'mc', q: 'Audición 1: What is Grandpa doing?', options: ['Driving', 'Blowing up balloons', 'Making a cake'], answer: 1, explain: '"Grandpa\'s blowing up balloons."' },
    { type: 'mc', q: 'Audición 1: Who is bringing the cake?', options: ['Kate', "Sam's mom", 'Ben'], answer: 1, explain: '"Sam\'s mom is bringing it."' },
    { type: 'mc', q: 'Audición 2: Where are the guests hiding?', options: ['In the kitchen', 'Behind the sofa', 'In the car'], answer: 1, explain: '"behind the sofa".' },
    { type: 'mc', q: 'Audición 2: Why is Tom getting his phone?', options: ['To call Sam', 'To make a video', 'To play music'], answer: 1, explain: '"I want a video!"' },
    { type: 'listen', say: "He's opening the door.", options: ['He opens the door.', "He's opening the door.", 'He opened the door.'], answer: 1, explain: 'Se oye la forma -ing.' },
    { type: 'listen', say: "They're decorating the room.", options: ["They're decorating the room.", 'They decorate the room.', 'There decorating the room.'], answer: 0, explain: "They're = they are." },
    { type: 'listen-type', say: 'Whatcha doing?', answers: ['What are you doing?', 'Whatcha doing?', 'What are you doing', 'Whatcha doing'], explain: '"Whatcha doing?" es la forma reducida de "What are you doing?".' },
    { type: 'speak', say: "Lisa and Tom are decorating the living room, and Grandpa's blowing up balloons.", es: 'Practica el shadowing con esta frase.' }
  ],
  test: [
    { type: 'listen', say: 'The guests are arriving.', options: ['The guests are arriving.', 'The guest is arriving.', 'The guests arrive.'], answer: 0, explain: 'Plural + Continuous.' },
    { type: 'listen', say: "She's driving here now.", options: ['She drives here now.', "She's driving here now.", "She's arriving here now."], answer: 1, explain: 'driving.' },
    { type: 'listen', say: 'I usually walk to work.', options: ['I usually walk to work.', "I'm usually walking to work.", 'I usually work to walk.'], answer: 0, explain: 'Present Simple, hábito.' },
    { type: 'listen', say: "We're getting ready for the party.", options: ["We're getting ready for the party.", 'We get ready for the party.', 'Were getting ready for the party.'], answer: 0, explain: "We're getting ready." },
    { type: 'listen-type', say: 'Everybody is hiding.', answers: ['Everybody is hiding', "Everybody's hiding", 'Everybody is hiding.'], explain: 'hiding /ˈhaɪdɪŋ/.' },
    { type: 'listen-type', say: 'Turn off the lights.', answers: ['Turn off the lights', 'Turn off the lights.', 'Turn the lights off'], explain: 'turn off = apagar.' },
    { type: 'mc', q: '"Whatcha doing?" es la forma reducida de…', options: ['What do you do?', 'What are you doing?', 'What did you do?'], answer: 1, explain: 'what are you → whatcha.' },
    { type: 'mc', q: '¿Qué estrategia conviene en la PRIMERA escucha?', options: ['Entender cada palabra', 'Captar la idea general', 'Escribir todo'], answer: 1, explain: 'Primero la idea general.' },
    { type: 'mc', q: 'Audición 1: When is Kate leaving her house?', options: ['Now', 'In five minutes', 'Tomorrow'], answer: 1, explain: '"in five minutes".' },
    { type: 'mc', q: 'Audición 2: What does "turn off the lights" mean?', options: ['Enciendan las luces', 'Apaguen las luces', 'Cambien las luces'], answer: 1, explain: 'turn off = apagar.' }
  ],
  summary: {
    rules: ['Predice → idea general → detalles.', 'Formas reducidas: he\'s, they\'re, whatcha.', '/ɪŋ/ después de be = algo que pasa ahora.', 'Usa la velocidad lenta después de intentarlo.'],
    avoid: ['Querer entender cada palabra.', 'Escuchar solo una vez.', 'Abandonar al primer fragmento difícil.'],
    remember: 'Escucha poco, pero todos los días; y haz shadowing.'
  },
  sources: [
    { name: 'Diálogos originales escritos para My English World (nivel A1).', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' },
    { name: 'British Council LearnEnglish — Listening skills A1', url: 'https://learnenglish.britishcouncil.org/skills/listening/a1-listening' }
  ],
  verification: 'Audiciones originales. El audio usa la voz del dispositivo, por lo que las formas reducidas pueden sonar menos naturales que en una grabación real.'
};
