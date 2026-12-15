export default {
  id: 'A0-012',
  objective: 'Elegir el saludo y el trato adecuados según la situación: formal (trabajo, trámites, desconocidos) o informal (amigos, familia).',
  learn: ['Qué hace formal o informal un saludo en inglés.', 'Los tratamientos Mr., Mrs., Ms., Dr., sir y ma\'am.', 'Que "you" sirve para tú y usted.', 'Saludos informales muy comunes: What\'s up?, How\'s it going?'],
  realLife: 'En una entrevista, en el banco o con un cliente necesitas un registro formal; con amigos, uno relajado. Elegir bien da buena impresión.',
  prereq: ['A0-011 Hello and Goodbye'],
  sections: [
    { type: 'text', title: '1. "You" es tú y usted', html: `
<p>El inglés no tiene una forma especial para "usted". <b>You</b> sirve para todos. La formalidad se marca de otras maneras:</p>
<ul><li>Eligiendo saludos más completos: <i>Good morning</i> en lugar de <i>Hi</i>.</li>
<li>Usando títulos y apellidos: <i>Mr. Smith</i> en lugar de <i>John</i>.</li>
<li>Usando fórmulas de cortesía: <i>please</i>, <i>could you…?</i>, <i>thank you very much</i>.</li>
<li>Evitando palabras coloquiales: <i>yeah</i>, <i>hey</i>, <i>gonna</i>.</li></ul>` },
    { type: 'grammar', title: '2. Títulos y tratamientos', html: `
<table class="t"><tr><th>Título</th><th>Pronunciación</th><th>Uso</th></tr>
<tr><td>Mr.</td><td>/ˈmɪstər/</td><td>Señor + apellido: Mr. Brown.</td></tr>
<tr><td>Mrs.</td><td>/ˈmɪsɪz/</td><td>Señora casada + apellido.</td></tr>
<tr><td>Ms.</td><td>/mɪz/</td><td>Señora o señorita sin indicar estado civil. Es la opción más segura en contextos profesionales.</td></tr>
<tr><td>Miss</td><td>/mɪs/</td><td>Señorita (mujer joven o soltera). Hoy se usa menos.</td></tr>
<tr><td>Dr.</td><td>/ˈdɑktər/</td><td>Doctor/a.</td></tr>
<tr><td>sir / ma'am</td><td>/sər/ · /mæm/</td><td>Señor / señora, sin apellido: "Yes, sir." Muy común en servicios en EE. UU.</td></tr></table>
<p><b>Regla importante:</b> los títulos van con el <b>apellido</b>, no con el nombre: <i>Mr. Smith</i>, no "Mr. John". En inglés americano se escriben con punto (Mr.); en británico, normalmente sin punto (Mr).</p>` },
    { type: 'text', title: '3. Saludos informales frecuentes', html: `
<table class="t"><tr><th>Saludo</th><th>Significado</th><th>Respuesta típica</th></tr>
<tr><td>How's it going?</td><td>¿Qué tal?</td><td>Good, thanks! / Pretty good.</td></tr>
<tr><td>What's up?</td><td>¿Qué hay? ¿Qué onda?</td><td>Not much. / Nothing much.</td></tr>
<tr><td>How are you doing?</td><td>¿Cómo te va?</td><td>I'm doing well, thanks.</td></tr>
<tr><td>Long time no see!</td><td>¡Cuánto tiempo sin verte!</td><td>I know! How are you?</td></tr></table>
<p><b>Ojo:</b> a <i>What's up?</i> no se responde "Fine, thanks" sino algo como <i>Not much</i>, porque pregunta "¿qué hay de nuevo?".</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'Mr.', es: 'señor (con apellido)', sounds: 'MÍS-ter', ipa: 'ˈmɪstər', ex: 'Good morning, Mr. Brown.', exEs: 'Buenos días, señor Brown.', notes: 'Abreviatura de mister.' },
      { en: 'Ms.', es: 'señora/señorita (sin indicar estado civil)', sounds: 'miz (z sonora)', ipa: 'mɪz', ex: 'This is Ms. Lopez, our manager.', exEs: 'Ella es la señora López, nuestra gerente.', notes: 'La opción más neutra para mujeres en el trabajo.' },
      { en: 'Mrs.', es: 'señora (casada)', sounds: 'MÍ-siz', ipa: 'ˈmɪsɪz', ex: 'Mrs. Taylor is at home.', exEs: 'La señora Taylor está en casa.', notes: '' },
      { en: 'sir', es: 'señor (sin nombre)', sounds: 'ser (r inglesa)', ipa: 'sər', ex: 'Can I help you, sir?', exEs: '¿Le puedo ayudar, señor?', notes: '' },
      { en: "ma'am", es: 'señora (sin nombre)', sounds: 'mam (a abierta)', ipa: 'mæm', ex: "Thank you, ma'am.", exEs: 'Gracias, señora.', notes: 'Muy común en EE. UU.; en el Reino Unido se usa menos, sobre todo en contextos muy formales.' },
      { en: 'formal', es: 'formal', sounds: 'FÓR-mel', ipa: 'ˈfɔrməl', ex: 'This is a formal email.', exEs: 'Este es un correo formal.', notes: 'Acento en la primera sílaba.' },
      { en: 'informal', es: 'informal', sounds: 'in-FÓR-mel', ipa: 'ɪnˈfɔrməl', ex: 'Hi is informal.', exEs: 'Hi es informal.', notes: '' },
      { en: "What's up?", es: '¿Qué hay?, ¿Qué tal?', sounds: 'uats ÁP', ipa: 'ˌwʌts ˈʌp', ex: "Hey! What's up?", exEs: '¡Hola! ¿Qué hay?', notes: 'Muy informal. No lo uses en una entrevista.' }
    ] },
    { type: 'pron', title: '5. Pronunciación de los títulos', html: `<p>Mrs. y Ms. se confunden fácilmente. Mrs. tiene dos sílabas (/ˈmɪsɪz/); Ms. tiene una y termina en /z/ (/mɪz/).</p>`,
      items: [{ en: 'Mr. Brown', ipa: 'ˈmɪstər ˈbraʊn' }, { en: 'Mrs. Brown', ipa: 'ˈmɪsɪz ˈbraʊn' }, { en: 'Ms. Brown', ipa: 'mɪz ˈbraʊn' }] },
    { type: 'secrets', items: [
      { t: 'Ms. es tu mejor opción', d: 'Si no sabes el estado civil de una mujer (y en el trabajo no importa), usa Ms. Es correcto y respetuoso.' },
      { t: 'No digas "Mr. John"', d: 'En español decimos "don Juan" o "señorita Ana", pero en inglés el título va con el apellido. Con el nombre de pila, se usa solo el nombre: John.' },
      { t: 'Teacher no es un título', d: 'Los hispanohablantes a veces llaman "Teacher" al profesor. En EE. UU. se usa Mr./Ms. + apellido; en universidades, Professor + apellido o Dr. + apellido.' }
    ] },
    { type: 'dialogue', title: '6. Dos situaciones', lines: [
      { who: 'You', en: 'Good afternoon, Ms. Lee. How are you?', es: 'Buenas tardes, señora Lee. ¿Cómo está?' },
      { who: 'Ms. Lee', en: 'Very well, thank you. And you?', es: 'Muy bien, gracias. ¿Y usted?' },
      { who: 'Friend', en: "Hey! What's up?", es: '¡Hola! ¿Qué hay?' },
      { who: 'You', en: 'Not much. How about you?', es: 'Nada especial. ¿Y tú?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cómo saludas a tu nueva jefa, la señora Park?', options: ['Hey, Park!', 'Good morning, Ms. Park.', "What's up, Mrs. Ana?"], answer: 1, explain: 'Saludo formal + título + apellido.' },
    { type: 'mc', q: 'Respuesta natural a "What\'s up?"', options: ['Fine, thanks.', 'Not much.', 'Yes, it is.'], answer: 1, explain: 'What\'s up? pregunta "¿qué hay?".' },
    { type: 'mc', q: '"you" en inglés equivale a…', options: ['solo tú', 'solo usted', 'tú y usted'], answer: 2, explain: 'You sirve para ambos.' },
    { type: 'fix', q: 'Corrige: "Good morning, Mr. David." (su apellido es Stone)', answers: ['Good morning, Mr. Stone.', 'Good morning, Mr. Stone', 'Good morning Mr. Stone'], explain: 'El título va con el apellido.' },
    { type: 'listen', say: 'Ms. Brown', options: ['Mrs. Brown', 'Ms. Brown', 'Mr. Brown'], answer: 1, explain: 'Ms. /mɪz/, una sílaba.' },
    { type: 'translate', dir: 'es-en', q: '¿Le puedo ayudar, señora?', answers: ["Can I help you, ma'am?", "Can I help you ma'am?", "May I help you, ma'am?", "Can I help you, madam?"], explain: 'ma\'am = señora (sin nombre).' },
    { type: 'speak', say: 'Good morning, Ms. Brown. How are you?', es: 'Buenos días, señora Brown. ¿Cómo está?' }
  ],
  test: [
    { type: 'mc', q: '¿Qué título no indica estado civil?', options: ['Mrs.', 'Miss', 'Ms.'], answer: 2, explain: 'Ms. es neutro.' },
    { type: 'mc', q: '¿Cuál es correcto?', options: ['Mr. Smith', 'Mr. John', 'Mister John Smith-teacher'], answer: 0, explain: 'Título + apellido.' },
    { type: 'mc', q: '¿Qué saludo es apropiado en una entrevista de trabajo?', options: ["What's up?", 'Good morning.', 'Hey!'], answer: 1, explain: 'Good morning es formal.' },
    { type: 'mc', q: '"Long time no see!" significa…', options: ['No te veo bien', '¡Cuánto tiempo sin verte!', 'Hasta pronto'], answer: 1, explain: 'Expresión informal y fija.' },
    { type: 'mc', q: 'En inglés británico, "Mr." se escribe normalmente…', options: ['Mr. (con punto)', 'Mr (sin punto)'], answer: 1, explain: 'EE. UU.: Mr.; R. Unido: Mr.' },
    { type: 'listen', say: 'Mrs. Brown', options: ['Mrs. Brown', 'Ms. Brown', 'Miss Brown'], answer: 0, explain: 'Mrs. /ˈmɪsɪz/, dos sílabas.' },
    { type: 'listen', say: "How's it going?", options: ["How's it going?", 'How old are you?', 'Where are you going?'], answer: 0, explain: '¿Qué tal?' },
    { type: 'match', pairs: [['sir', 'señor'], ["ma'am", 'señora'], ['Dr.', 'doctor/a'], ['Ms.', 'señora/señorita']], explain: 'Tratamientos.' },
    { type: 'translate', dir: 'en-es', q: 'Good morning, Mr. Brown.', answers: ['Buenos días, señor Brown', 'Buenos días, señor Brown.', 'Buenos días señor Brown'], explain: 'Mr. = señor.' },
    { type: 'translate', dir: 'es-en', q: 'Gracias, señor.', answers: ['Thank you, sir', 'Thank you, sir.', 'Thanks, sir', 'Thank you sir'], explain: 'sir = señor.' }
  ],
  summary: {
    rules: ['You = tú y usted.', 'Título + apellido: Mr. / Ms. / Mrs. / Dr. Smith.', 'Ms. es la opción neutra para mujeres.', 'What\'s up? → Not much.'],
    avoid: ['"Mr. John" (título + nombre).', 'Usar What\'s up? en situaciones formales.'],
    remember: 'La formalidad en inglés se marca con palabras y fórmulas, no con el pronombre.'
  },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Usos de títulos según la práctica estándar; transcripciones según la convención americana estándar, pendientes de contraste individual.'
};
