export default {
  id: 'A1-019',
  objective: 'Leer y comprender un texto breve sobre la semana de una persona, aplicando estrategias de lectura y repasando el Present Simple, la frecuencia y los pasatiempos.',
  learn: [
    'Tres estrategias de lectura: leer primero las preguntas, buscar palabras clave (scanning) y adivinar por el contexto.',
    'A reconocer en un texto real los tiempos y expresiones de los módulos 1 y 2.',
    'Vocabulario nuevo de trabajo y vida diaria.',
    'A escribir un texto similar sobre tu propia semana.'
  ],
  realLife: 'Los textos de este tipo aparecen en blogs, perfiles de redes, revistas y en la parte de lectura de los exámenes A1 (Cambridge A1 Movers / A2 Key, TOEFL Primary, etc.).',
  prereq: ['A1-009 In, On, At for Time', 'A1-018 Talking About Preferences'],
  sections: [
    { type: 'text', title: '1. Antes de leer: estrategias', html: `
<ol><li><b>Lee primero las preguntas</b> de la práctica. Así sabes qué información buscar.</li>
<li><b>Scanning:</b> para datos concretos (días, horas, nombres), no leas palabra por palabra; busca con la vista los números y las mayúsculas.</li>
<li><b>Contexto:</b> si no conoces una palabra, sigue leyendo. Muchas veces la frase siguiente te da la pista. Usa el diccionario solo si la palabra se repite o es clave.</li></ol>
<p>Ahora lee el texto con calma. Después escúchalo con el botón 🔊 del diálogo de la sección 5, que contiene el mismo texto dividido en partes.</p>` },
    { type: 'text', title: '2. Texto: "My Week" by Carla Ríos', html: `
<p><i>Hi! My name is Carla. I'm 34 and I live in Trujillo, Peru, with my husband, Diego, and our daughter, Sofía. I'm a nurse, and I work at a hospital downtown.</i></p>
<p><i>My week is very busy. From Monday to Thursday, I get up at 5:30 because my shift starts at seven. I usually take a colectivo to work, but on Wednesdays Diego drives me. I have lunch at the hospital at one o'clock, and I get home at about four.</i></p>
<p><i>On Fridays I don't work, so I take Sofía to school and then I go to the market. In the afternoon, I study English online for two hours. I love it, but grammar is sometimes difficult for me!</i></p>
<p><i>On weekends, we relax. On Saturday mornings, Diego plays soccer with his friends and Sofía and I go swimming. We often visit my parents on Sunday and have a big lunch together. My mom always cooks ceviche. In the evening, we watch a movie at home. I never go to bed late on Sundays because Monday starts early!</i></p>
<p class="small muted">Glosario: <b>nurse</b> enfermera · <b>shift</b> turno · <b>colectivo</b> (palabra peruana; en inglés: shared taxi) · <b>market</b> mercado · <b>online</b> en línea.</p>` },
    { type: 'vocab', title: '3. Vocabulario del texto', items: [
      { en: 'nurse', es: 'enfermero, enfermera', sounds: 'nérs', ipa: 'nɜrs', ex: "I'm a nurse.", exEs: 'Soy enfermera.', notes: 'Con profesiones se usa a/an: I\'m a nurse (no "I\'m nurse").' },
      { en: 'hospital', es: 'hospital', sounds: 'JÓSpi-tal', ipa: 'ˈhɑˌspɪtəl', ex: 'She works at a hospital.', exEs: 'Ella trabaja en un hospital.', notes: 'La h suena. Acento en la primera sílaba.' },
      { en: 'downtown', es: 'en el centro (de la ciudad)', sounds: 'daun-TÁUN', ipa: 'ˌdaʊnˈtaʊn', ex: 'My office is downtown.', exEs: 'Mi oficina está en el centro.', notes: 'Americano. Sin preposición: go downtown, work downtown.' },
      { en: 'shift', es: 'turno (de trabajo)', sounds: 'shift', ipa: 'ʃɪft', ex: 'My shift starts at seven.', exEs: 'Mi turno empieza a las siete.', notes: 'night shift = turno de noche.' },
      { en: 'busy', es: 'ocupado, ocupada', sounds: 'BÍzi', ipa: 'ˈbɪzi', ex: 'My week is very busy.', exEs: 'Mi semana es muy ocupada.', notes: 'u = /ɪ/, s = /z/.' },
      { en: 'drive (someone)', es: 'llevar a alguien en carro', sounds: 'dráiv', ipa: 'draɪv', ex: 'Diego drives me to work.', exEs: 'Diego me lleva al trabajo en carro.', notes: 'drive + persona = llevar en carro.' },
      { en: 'market', es: 'mercado', sounds: 'MÁRket', ipa: 'ˈmɑrkɪt', ex: 'I go to the market on Fridays.', exEs: 'Voy al mercado los viernes.', notes: 'supermarket = supermercado.' },
      { en: 'online', es: 'en línea, por internet', sounds: 'on-LÁIN', ipa: 'ˌɑnˈlaɪn', ex: 'I study English online.', exEs: 'Estudio inglés en línea.', notes: 'Adverbio y adjetivo: an online class.' },
      { en: 'difficult', es: 'difícil', sounds: 'DÍfikalt', ipa: 'ˈdɪfɪkəlt', ex: 'Grammar is sometimes difficult.', exEs: 'La gramática a veces es difícil.', notes: 'Acento en la primera sílaba (en español va en la tercera).' },
      { en: 'together', es: 'juntos, juntas', sounds: 'tu-GUÉ-der', ipa: 'təˈɡɛðər', ex: 'We have lunch together.', exEs: 'Almorzamos juntos.', notes: 'Acento en la segunda sílaba.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Lee como detective', d: 'Subraya mentalmente las expresiones de tiempo (from Monday to Thursday, on Fridays, on Saturday mornings). Son las que responden casi todas las preguntas de comprensión.' },
      { t: 'Cuidado con las trampas', d: 'Las preguntas de examen usan sinónimos: el texto dice "I don\'t work on Fridays" y la pregunta dice "Carla has a day off on Friday". Day off = día libre.' },
      { t: 'De lectora a escritora', d: 'Usa este texto como plantilla para escribir el tuyo: cambia los datos por los tuyos y ya tienes un texto A1 correcto.' }
    ] },
    { type: 'dialogue', title: '4. Escucha el texto por partes', lines: [
      { who: 'Carla', en: "Hi! My name is Carla. I'm 34 and I live in Trujillo, Peru, with my husband, Diego, and our daughter, Sofía.", es: '¡Hola! Me llamo Carla. Tengo 34 años y vivo en Trujillo, Perú, con mi esposo, Diego, y nuestra hija, Sofía.' },
      { who: 'Carla', en: "I'm a nurse, and I work at a hospital downtown. My week is very busy.", es: 'Soy enfermera y trabajo en un hospital del centro. Mi semana es muy ocupada.' },
      { who: 'Carla', en: 'From Monday to Thursday, I get up at 5:30 because my shift starts at seven.', es: 'De lunes a jueves, me levanto a las 5:30 porque mi turno empieza a las siete.' },
      { who: 'Carla', en: "On Fridays I don't work, so I take Sofía to school and then I go to the market.", es: 'Los viernes no trabajo, así que llevo a Sofía al colegio y luego voy al mercado.' },
      { who: 'Carla', en: 'On Saturday mornings, Diego plays soccer with his friends and Sofía and I go swimming.', es: 'Los sábados por la mañana, Diego juega fútbol con sus amigos, y Sofía y yo vamos a nadar.' },
      { who: 'Carla', en: 'We often visit my parents on Sunday. My mom always cooks ceviche.', es: 'A menudo visitamos a mis padres el domingo. Mi mamá siempre cocina ceviche.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'What is Carla\'s job?', options: ['She is a teacher.', 'She is a nurse.', 'She is a doctor.'], answer: 1, explain: '"I\'m a nurse."' },
    { type: 'mc', q: 'What time does Carla get up from Monday to Thursday?', options: ['At 5:30', 'At 7:00', 'At 4:00'], answer: 0, explain: '"I get up at 5:30."' },
    { type: 'mc', q: 'How does Carla usually go to work?', options: ['By car with Diego', 'By colectivo', 'On foot'], answer: 1, explain: '"I usually take a colectivo… but on Wednesdays Diego drives me."' },
    { type: 'mc', q: 'Carla has a day off on…', options: ['Wednesday', 'Thursday', 'Friday'], answer: 2, explain: '"On Fridays I don\'t work." day off = día libre.' },
    { type: 'mc', q: 'What does Diego do on Saturday mornings?', options: ['He goes swimming.', 'He plays soccer.', 'He cooks ceviche.'], answer: 1, explain: '"Diego plays soccer with his friends."' },
    { type: 'mc', q: 'Who cooks ceviche?', options: ['Carla', "Carla's mother", 'Diego'], answer: 1, explain: '"My mom always cooks ceviche."' },
    { type: 'mc', q: '¿Verdadero o falso? "Carla thinks English grammar is always easy."', options: ['Verdadero', 'Falso'], answer: 1, explain: '"grammar is sometimes difficult for me".' },
    { type: 'match', pairs: [['nurse', 'enfermera'], ['shift', 'turno'], ['downtown', 'en el centro'], ['together', 'juntos']], explain: 'Vocabulario del texto.' },
    { type: 'fill', q: 'Carla studies English ___ for two hours. (en línea)', answers: ['online'], explain: 'online.' }
  ],
  test: [
    { type: 'mc', q: 'Where does Carla live?', options: ['In Lima', 'In Trujillo', 'In Cusco'], answer: 1, explain: '"I live in Trujillo, Peru".' },
    { type: 'mc', q: 'What time does Carla\'s shift start?', options: ['At 5:30', 'At 7:00', 'At 1:00'], answer: 1, explain: '"my shift starts at seven".' },
    { type: 'mc', q: 'When does Diego drive Carla to work?', options: ['Every day', 'On Wednesdays', 'On Fridays'], answer: 1, explain: '"on Wednesdays Diego drives me".' },
    { type: 'mc', q: 'What does Carla do on Friday afternoons?', options: ['She goes to the market.', 'She studies English.', 'She works at the hospital.'], answer: 1, explain: '"In the afternoon, I study English online".' },
    { type: 'mc', q: 'How often do they visit Carla\'s parents?', options: ['Never', 'Often', 'Once a year'], answer: 1, explain: '"We often visit my parents on Sunday".' },
    { type: 'mc', q: 'Why doesn\'t Carla go to bed late on Sundays?', options: ['Because she is tired.', 'Because Monday starts early.', 'Because she watches a movie.'], answer: 1, explain: '"…because Monday starts early!"' },
    { type: 'mc', q: '"I take Sofía to school" significa…', options: ['Tomo a Sofía en la escuela.', 'Llevo a Sofía al colegio.', 'Recojo a Sofía del colegio.'], answer: 1, explain: 'take someone to = llevar a alguien a.' },
    { type: 'fill', q: 'Carla ___ (get) home at about four.', answers: ['gets'], explain: 'she gets home.' },
    { type: 'fix', q: 'Corrige: "Carla don\'t work on Fridays."', answers: ["Carla doesn't work on Fridays", 'Carla does not work on Fridays'], explain: "doesn't." },
    { type: 'translate', dir: 'en-es', q: 'My week is very busy.', answers: ['Mi semana es muy ocupada', 'Mi semana está muy ocupada', 'Tengo una semana muy ocupada'], explain: 'busy = ocupado.' },
    { type: 'write', q: 'Escribe un texto de 60 a 80 palabras sobre tu semana, usando el texto de Carla como modelo.', model: "Hi! My name is Ana. I live in Lima and I work in an office. From Monday to Friday, I get up at six and I take the bus to work. I have lunch at one. On Tuesdays and Thursdays, I study English at night. On weekends, I relax. I often go for a walk on Saturday and I visit my sister on Sunday. I never work on weekends!", checklist: ['¿Usaste Present Simple con la -s en tercera persona?', '¿Incluiste al menos dos expresiones de frecuencia?', '¿Usaste on + días, at + horas?', '¿Tu texto tiene entre 60 y 80 palabras?'] }
  ],
  summary: {
    rules: ['Lee primero las preguntas.', 'Busca expresiones de tiempo y números para encontrar datos.', 'Las preguntas usan sinónimos (day off = no work).', 'Un texto modelo se convierte en plantilla para escribir.'],
    avoid: ['Traducir palabra por palabra.', 'Detenerte en cada palabra nueva.', 'Responder con información que no está en el texto.'],
    remember: 'Leer mucho a tu nivel es la forma más rápida de mejorar vocabulario y gramática.'
  },
  sources: [
    { name: 'Texto original escrito para My English World (nivel A1).', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale' },
    { name: 'Consejo de Europa — Descriptores MCER: comprensión de lectura A1', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' }
  ],
  verification: 'Texto original adaptado al nivel A1 (vocabulario y estructuras de los módulos 1–2). Datos personales ficticios.'
};
