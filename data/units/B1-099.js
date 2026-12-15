export default {
  id: 'B1-099',
  objective: 'Hacer un simulacro completo del nivel B1 (gramática, vocabulario, lectura, comprensión auditiva, escritura y expresión oral), conocer tu puntaje y saber qué repasar antes del examen final B1-100.',
  learn: [
    'Formato: 30 preguntas calificadas (20 de gramática y vocabulario, 5 de lectura, 5 de comprensión auditiva) + 1 tarea de escritura y 2 de expresión oral autoevaluadas.',
    'Tiempo recomendado: unos 60 minutos en total.',
    'Cada explicación indica la unidad que debes repasar si fallas.',
    'Estrategias: lee las preguntas antes del texto o el audio, descarta opciones, revisa tiempos verbales y deja 5 minutos para revisar.'
  ],
  realLife: 'Simular un examen reduce los nervios y te muestra qué dominas. Es el último paso antes del examen integral B1-100 y una buena preparación para exámenes oficiales de nivel B1.',
  prereq: ['B1-091 Reading B1', 'B1-092 Listening B1', 'B1-093 Writing B1', 'B1-094 Speaking B1'],
  sections: [
    { type: 'text', title: '1. Cómo funciona el simulacro', html: `
<table class="t"><tr><th>Parte</th><th>Qué evalúa</th><th>Tiempo</th></tr>
<tr><td>Gramática y vocabulario (20)</td><td>Present perfect, futuro, condicionales, pasiva, estilo indirecto, relativos, modales, phrasal verbs y colocaciones</td><td>20 min</td></tr>
<tr><td>Lectura (5)</td><td>El texto de la sección 2</td><td>12 min</td></tr>
<tr><td>Comprensión auditiva (3) y dictado (2)</td><td>Mensajes, anuncios y frases</td><td>8 min</td></tr>
<tr><td>Escritura (en Práctica)</td><td>Un correo o texto de opinión de 100–130 palabras</td><td>15 min</td></tr>
<tr><td>Expresión oral (en Práctica)</td><td>Hablar de una experiencia y dar tu opinión</td><td>5 min</td></tr></table>
<p><b>Para aprobar:</b> 80 % de las preguntas calificadas. Haz primero la <b>Práctica</b> (calentamiento, escritura y oral) y luego el <b>examen de la unidad</b>.</p>` },
    { type: 'text', title: '2. Texto para la lectura', html: `
<div class="card inner"><p><b>From Hobby to Business</b></p>
<p>Three years ago, Rosa Salas was working as an accountant in a busy office. She had always loved baking, but it was just a hobby. "I used to bake cakes for friends' birthdays on weekends," she remembers. Then, during a long holiday, a neighbor asked her to make a wedding cake. The photos were shared online, and suddenly Rosa was receiving orders every week.</p>
<p>At first, she tried to do both jobs, but it was exhausting. "I was working until midnight almost every day," she says. After six months, she made a difficult decision: she left her office job and opened a small bakery, which she called Dulce Rosa. Her family was worried, because she had to borrow money from the bank.</p>
<p>Today, the bakery has four employees, and its cakes have been ordered for more than 300 weddings. Rosa admits that running a business is harder than she had expected. "You have to deal with suppliers, taxes and staff. Baking is only part of the job," she explains. However, she has never regretted her decision. Her advice for people who want to turn a hobby into a business is simple: "Start small, and don't give up after the first problem."</p></div>
<p><small>Texto escrito para el simulacro; la persona y el negocio son ficticios.</small></p>` },
    { type: 'vocab', title: '3. Vocabulario del texto', items: [
      { en: 'accountant', es: 'contador/a', sounds: 'a-KÁUN-tant', ipa: 'əˈkaʊntənt', ex: 'She was working as an accountant.', exEs: 'Trabajaba como contadora.', notes: '' },
      { en: 'order (n.)', es: 'pedido', sounds: 'ÓR-der', ipa: 'ˈɔrdər', ex: 'She was receiving orders every week.', exEs: 'Recibía pedidos cada semana.', notes: '' },
      { en: 'exhausting', es: 'agotador', sounds: 'ig-ZÓS-ting', ipa: 'ɪgˈzɔstɪŋ', ex: 'Doing both jobs was exhausting.', exEs: 'Hacer los dos trabajos era agotador.', notes: '-ing = la causa.' },
      { en: 'borrow', es: 'pedir prestado', sounds: 'BÓ-rou', ipa: 'ˈbɑroʊ', ex: 'She had to borrow money.', exEs: 'Tuvo que pedir dinero prestado.', notes: '' },
      { en: 'employee', es: 'empleado/a', sounds: 'em-ploi-ÍI', ipa: 'ɛmˈplɔɪi', ex: 'The bakery has four employees.', exEs: 'La pastelería tiene cuatro empleados.', notes: '' },
      { en: 'admit', es: 'admitir, reconocer', sounds: 'ad-MÍT', ipa: 'ədˈmɪt', ex: 'She admits it is hard.', exEs: 'Reconoce que es difícil.', notes: '' },
      { en: 'run a business', es: 'dirigir un negocio', sounds: 'ran a BÍZ-nes', ipa: 'ˌrʌn ə ˈbɪznəs', ex: 'Running a business is hard.', exEs: 'Dirigir un negocio es difícil.', notes: '' },
      { en: 'supplier', es: 'proveedor', sounds: 'su-PLÁI-er', ipa: 'səˈplaɪər', ex: 'You have to deal with suppliers.', exEs: 'Tienes que tratar con proveedores.', notes: '' },
      { en: 'tax', es: 'impuesto', sounds: 'TÁKS', ipa: 'ˈtæks', ex: 'Taxes are complicated.', exEs: 'Los impuestos son complicados.', notes: '' },
      { en: 'regret', es: 'arrepentirse de', sounds: 'ri-GRÉT', ipa: 'rɪˈgrɛt', ex: 'She has never regretted it.', exEs: 'Nunca se ha arrepentido.', notes: '' },
      { en: 'turn into', es: 'convertir en', sounds: 'tern ÍN-tu', ipa: 'ˌtərn ˈɪntu', ex: 'Turn a hobby into a business.', exEs: 'Convertir un pasatiempo en negocio.', notes: '' },
      { en: 'wedding', es: 'boda', sounds: 'UÉ-ding', ipa: 'ˈwɛdɪŋ', ex: 'She made a wedding cake.', exEs: 'Hizo una torta de bodas.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Gestiona el tiempo', d: 'No te quedes más de 1 minuto en una pregunta de gramática. Márcala, sigue y vuelve al final.' },
      { t: 'Revisa estos 5 puntos', d: 'since/for, if + presente/pasado, say/tell, orden en preguntas indirectas, preposición + -ing. Son los fallos más comunes en B1.' },
      { t: 'Después del simulacro', d: 'Anota las unidades de las preguntas que fallaste y repásalas antes del examen B1-100. Si sacaste más de 90 %, ¡estás lista para el examen final!' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: antes del examen', lines: [
      { who: 'Friend', en: "I'm so nervous about the B1 exam!", es: '¡Estoy muy nerviosa por el examen B1!' },
      { who: 'You', en: "Me too, but I've done the mock exam twice. It really helps.", es: 'Yo también, pero he hecho el simulacro dos veces. Ayuda mucho.' },
      { who: 'Friend', en: 'What did you find hardest?', es: '¿Qué te pareció lo más difícil?' },
      { who: 'You', en: "Reported speech. I kept forgetting to change the tenses, so I reviewed module 5.", es: 'El estilo indirecto. Olvidaba cambiar los tiempos, así que repasé el módulo 5.' },
      { who: 'Friend', en: "Good idea. If I had more time, I'd review everything again!", es: '¡Buena idea! Si tuviera más tiempo, ¡repasaría todo otra vez!' },
      { who: 'You', en: "You don't need to. Just focus on your mistakes. You'll be fine.", es: 'No hace falta. Concéntrate en tus errores. Te irá bien.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Calentamiento: "I ___ here for five years."', options: ["'ve lived", 'live', 'am living'], answer: 0, explain: 'for + present perfect (B1-002).' },
    { type: 'mc', q: 'Calentamiento: "If I ___ you, I\'d accept the offer."', options: ['were', 'am', 'will be'], answer: 0, explain: 'If I were you (B1-026).' },
    { type: 'fill', q: 'Calentamiento: The museum ___ built in 1920. (fue)', answers: ['was'], explain: 'Pasiva en pasado (B1-032).' },
    { type: 'fill', q: 'Calentamiento: She told me she ___ call later. (would/will)', answers: ['would'], explain: 'Backshift (B1-042).' },
    { type: 'fix', q: 'Calentamiento: "The woman which lives next door is a nurse."', answers: ['The woman who lives next door is a nurse.', 'The woman that lives next door is a nurse.', 'The woman who lives next door is a nurse'], explain: 'Persona → who/that (B1-051).' },
    { type: 'translate', dir: 'es-en', q: 'Calentamiento: No hace falta que vengas.', answers: ["You don't have to come", "You don't need to come", "You needn't come"], explain: "don't have to / don't need to (B1-062)." },
    { type: 'speak', say: "Three years ago, I started learning English, and since then I've made a lot of progress.", es: 'Oral 1: lee y luego habla 1 minuto de tu experiencia aprendiendo inglés.' },
    { type: 'speak', say: "In my opinion, working from home has more advantages than disadvantages.", es: 'Oral 2: lee y luego da tu opinión con dos razones y un ejemplo.' },
    { type: 'write', q: 'Escritura (elige una, 100–130 palabras): A) Correo formal a una academia preguntando por un curso (horarios, precio, certificado). B) Texto de opinión: "Is it better to work for a big company or to start your own business?"', model: "Subject: Information about the evening English course\n\nDear Sir or Madam,\n\nI am writing to ask about your evening English course for adults. I have studied English for three years, and I would like to prepare for a B2 exam.\n\nCould you please tell me what days the classes take place and how long the course lasts? I would also like to know the total price and whether it is possible to pay in two installments.\n\nFinally, do students receive a certificate at the end of the course?\n\nThank you for your help. I look forward to hearing from you.\n\nKind regards,\nLucía Torres", checklist: ['Formato y registro adecuados', 'Respondí a todos los puntos', 'Al menos 4 estructuras B1', 'Conectores variados', '100–130 palabras', 'Revisé errores típicos'] },
    { type: 'match', pairs: [['get over', 'superar'], ['make a mistake', 'cometer un error'], ['look after', 'cuidar'], ['take part in', 'participar en']], explain: 'Repaso del módulo 8.' }
  ],
  test: [
    { type: 'mc', q: 'I ___ my keys. Can you help me look for them?', options: ["'ve lost", 'lost yesterday', 'am losing'], answer: 0, explain: 'Resultado presente → present perfect (B1-001).' },
    { type: 'mc', q: 'How long ___ you been waiting?', options: ['have', 'did', 'are'], answer: 0, explain: 'Present perfect continuous (B1-004).' },
    { type: 'mc', q: 'When I got to the station, the train ___ .', options: ['had already left', 'already leaves', 'has already left'], answer: 0, explain: 'Past perfect (B1-006).' },
    { type: 'mc', q: 'This time tomorrow, I ___ on the beach.', options: ["'ll be lying", 'lie', "'ve lain"], answer: 0, explain: 'Future continuous (B1-011).' },
    { type: 'mc', q: "I'll call you as soon as I ___ .", options: ['arrive', 'will arrive', 'arrived'], answer: 0, explain: 'Oración temporal de futuro (B1-017).' },
    { type: 'mc', q: "If it rains tomorrow, we ___ the picnic.", options: ["'ll cancel", 'would cancel', 'cancelled'], answer: 0, explain: 'Primer condicional (B1-022).' },
    { type: 'mc', q: "You won't pass ___ you study more.", options: ['unless', 'if', 'as long'], answer: 0, explain: 'unless (B1-023).' },
    { type: 'mc', q: 'I wish I ___ more free time.', options: ['had', 'have', 'will have'], answer: 0, explain: 'wish + pasado (B1-027).' },
    { type: 'mc', q: 'The new hospital ___ next year.', options: ['will be opened', 'will open by', 'is opening by'], answer: 0, explain: 'Pasiva futura (B1-036).' },
    { type: 'mc', q: 'She asked me where ___ .', options: ['I lived', 'did I live', 'do I live'], answer: 0, explain: 'Pregunta indirecta (B1-044).' },
    { type: 'mc', q: 'He ___ me to close the door.', options: ['told', 'said', 'spoke'], answer: 0, explain: 'tell + persona + to (B1-045).' },
    { type: 'mc', q: "That's the restaurant ___ we had our first date.", options: ['where', 'which', 'who'], answer: 0, explain: 'Lugar → where (B1-052).' },
    { type: 'mc', q: 'My sister, ___ lives in Madrid, is a doctor.', options: ['who', 'that', 'which'], answer: 0, explain: 'Explicativa: who, sin that (B1-054).' },
    { type: 'mc', q: "The lights are off. They ___ be at home.", options: ["can't", "mustn't", "don't have to"], answer: 0, explain: 'Deducción negativa (B1-068).' },
    { type: 'mc', q: "You ___ hurry, or you'll miss the bus.", options: ["'d better", 'ought', "'d rather to"], answer: 0, explain: 'had better (B1-067).' },
    { type: 'mc', q: 'Your toys are on the floor. Please pick ___ .', options: ['them up', 'up them', 'up'], answer: 0, explain: 'Pronombre en medio (B1-072).' },
    { type: 'mc', q: 'Can you ___ me a favor?', options: ['do', 'make', 'take'], answer: 0, explain: 'do a favor (B1-076).' },
    { type: 'mc', q: "I'm really interested ___ learning photography.", options: ['in', 'on', 'at'], answer: 0, explain: 'interested in (B1-079).' },
    { type: 'mc', q: 'There was ___ rain last night.', options: ['heavy', 'strong', 'big'], answer: 0, explain: 'heavy rain (B1-078).' },
    { type: 'mc', q: 'I look forward to ___ from you.', options: ['hearing', 'hear', 'heard'], answer: 0, explain: 'to + -ing (B1-084).' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué hacía Rosa antes de abrir la pastelería?', options: ['Era contadora en una oficina.', 'Era cocinera en un hotel.', 'Organizaba bodas.'], answer: 0, explain: '"working as an accountant".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué hizo que empezara a recibir pedidos?', options: ['Las fotos de una torta de bodas se compartieron en internet.', 'Abrió una tienda online.', 'Ganó un concurso.'], answer: 0, explain: '"The photos were shared online".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Por qué estaba preocupada su familia?', options: ['Porque tuvo que pedir un préstamo al banco.', 'Porque trabajaba poco.', 'Porque se mudó lejos.'], answer: 0, explain: '"she had to borrow money from the bank".' },
    { type: 'mc', local: true, q: 'Lectura: Verdadero, falso o no se dice: "Rosa piensa que dirigir un negocio es más fácil de lo que esperaba."', options: ['Falso', 'Verdadero', 'No se dice'], answer: 0, explain: '"harder than she had expected".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Cuál es el consejo de Rosa?', options: ['Empezar poco a poco y no rendirse.', 'Pedir mucho dinero al principio.', 'No dejar nunca tu trabajo.'], answer: 0, explain: '"Start small, and don\'t give up".' },
    { type: 'listen', loose: true, q: 'Escucha: ¿a qué hora es ahora la reunión?', say: "Hi, it's Marcos. The meeting was at ten, but the manager can't come, so we've moved it to eleven thirty.", options: ['11:30', '10:00', '10:30'], answer: 0, explain: 'moved it to eleven thirty.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿por qué se retrasa el tren?', say: 'We apologize. Due to a technical problem, the 8:40 train will leave twenty minutes late.', options: ['Por un problema técnico', 'Por el mal tiempo', 'Por falta de personal'], answer: 0, explain: 'Due to a technical problem.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué decide hacer la persona?', say: "I'd love to go to the concert, but I have an exam on Monday. I think I'll stay home and study.", options: ['Quedarse en casa a estudiar', 'Ir al concierto', 'Hacer el examen hoy'], answer: 0, explain: "I'll stay home and study." },
    { type: 'listen-type', say: "I've been working here since last March.", answers: ["I've been working here since last March", 'I have been working here since last March'], explain: 'Present perfect continuous + since.' },
    { type: 'listen-type', say: 'If I had more time, I would travel more.', answers: ['If I had more time, I would travel more', "If I had more time, I'd travel more", 'If I had more time I would travel more'], explain: 'Segundo condicional.' }
  ],
  summary: {
    rules: ['Gramática: tiempos, condicionales, pasiva, estilo indirecto, relativos y modales.', 'Lectura y audio: lee las preguntas antes y busca la evidencia.', 'Escritura y oral: estructura, registro y variedad.'],
    avoid: ['Quedarte bloqueado en una pregunta.', 'No revisar al final.', 'Ignorar las unidades indicadas en tus errores.'],
    remember: 'Repasa tus errores, no todo el nivel.'
  },
  sources: [
    { name: 'Wikipedia — Common European Framework of Reference for Languages (B1)', url: 'https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages' }
  ],
  verification: 'Simulacro elaborado a partir de las unidades B1-001 a B1-098 de esta academia; texto y audios originales con personas y negocios ficticios. Descriptor general B1 revisado con el artículo del MCER. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
