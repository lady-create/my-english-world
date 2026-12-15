export default {
  id: 'A1-093',
  objective: 'Escribir con seguridad los textos típicos de nivel A1: un formulario, una nota o mensaje corto, una descripción personal y un correo, revisándolos con una lista de control.',
  learn: [
    'Completar formularios: first name, last name, date of birth, nationality, occupation…',
    'Notas y mensajes de 20–30 palabras: propósito claro + detalle + despedida.',
    'Descripciones de 60–80 palabras sobre ti, tu familia, tu rutina o tu ciudad.',
    'Revisar: mayúsculas, -s de tercera persona, orden de palabras, puntuación.'
  ],
  realLife: 'Para llenar formularios de migración, inscripciones y apps; dejar notas a compañeros; y presentarte por escrito en un curso o un trabajo.',
  prereq: ['A1-039 Writing: Describe a Person', 'A1-079 Writing: Compare Two Things', 'A1-088 Informal Emails and Messages'],
  sections: [
    { type: 'text', title: '1. Formularios', html: `
<table class="t"><tr><th>Campo</th><th>Qué escribir</th><th>Ejemplo</th></tr>
<tr><td>First name / Given name</td><td>nombre</td><td>Lucía</td></tr>
<tr><td>Last name / Surname / Family name</td><td>apellido(s)</td><td>Torres Ramos</td></tr>
<tr><td>Date of birth (DOB)</td><td>fecha de nacimiento</td><td>05/14/1995 (US: mes/día/año)</td></tr>
<tr><td>Nationality</td><td>nacionalidad</td><td>Peruvian</td></tr>
<tr><td>Occupation</td><td>ocupación</td><td>Accountant</td></tr>
<tr><td>Marital status</td><td>estado civil</td><td>Single / Married</td></tr>
<tr><td>Address</td><td>dirección</td><td>245 Pine Street, Apt. 3B</td></tr>
<tr><td>Signature</td><td>firma</td><td>(tu firma)</td></tr></table>
<p><b>¡Ojo con las fechas!</b> En EE. UU. se escribe <b>mes/día/año</b>: 05/14/1995 = 14 de mayo. En el Reino Unido, igual que en español: 14/05/1995. Escribir el mes en letras evita confusiones: <i>May 14, 1995</i>.</p>` },
    { type: 'text', title: '2. Notas y mensajes cortos', html: `
<p>Fórmula: <b>saludo + propósito + detalle + despedida</b>.</p>
<div class="card inner"><p>Hi Tom,<br>I'm at the supermarket. Can you buy some bread on your way home? We also need milk. Thanks!<br>Ana</p></div>
<div class="card inner"><p>Dear Ms. Green,<br>I'm sorry, I can't come to class tomorrow because I have a doctor's appointment. Could you send me the homework, please?<br>Thank you,<br>Carlos Díaz</p></div>` },
    { type: 'text', title: '3. Descripción personal (modelo, 78 palabras)', html: `
<div class="card inner"><p><b>About me</b></p>
<p>My name is Lucía and I'm 29 years old. I'm from Arequipa, but I live in Lima now. I'm an accountant at a small company. I usually get up at six and I go to work by bus. In my free time, I love cooking and I go to the gym twice a week. I'm learning English because I want to travel. My dream is to visit Canada. I think it's the most beautiful country in the world!</p></div>
<p><i>Fíjate: presente simple, frecuencia, like/love + -ing, because, un superlativo y conectores sencillos (and, but, because).</i></p>` },
    { type: 'grammar', title: '4. Lista de control antes de enviar', html: `
<ol>
<li><b>Mayúsculas:</b> I siempre en mayúscula; nombres, ciudades, países, nacionalidades, idiomas, días y meses (<i>Monday, May, Spanish, Peruvian</i>).</li>
<li><b>Tercera persona -s:</b> <i>She work<b>s</b></i>, <i>He doesn't work</i>.</li>
<li><b>Sujeto obligatorio:</b> ✗ <i>Is very nice</i> → ✓ <i>It is very nice</i>.</li>
<li><b>Orden:</b> adjetivo antes del sustantivo (<i>a big house</i>); preguntas con auxiliar.</li>
<li><b>Artículos:</b> <i>I'm <b>an</b> accountant</i> (profesión con a/an).</li>
<li><b>Puntuación:</b> sin ¿ ni ¡ al inicio. Punto al final.</li>
</ol>` },
    { type: 'vocab', title: '5. Vocabulario de la unidad', items: [
      { en: 'first name', es: 'nombre (de pila)', sounds: 'FÉRST NÉIM', ipa: 'ˈfɜrst ˈneɪm', ex: 'Write your first name here.', exEs: 'Escriba su nombre aquí.', notes: 'También given name.' },
      { en: 'last name', es: 'apellido', sounds: 'LÆST NÉIM', ipa: 'ˈlæst ˈneɪm', ex: "What's your last name?", exEs: '¿Cuál es tu apellido?', notes: 'También surname.' },
      { en: 'date of birth', es: 'fecha de nacimiento', sounds: 'DÉIT ov BÉRZ', ipa: 'ˈdeɪt əv ˈbɜrθ', ex: 'Date of birth: May 14, 1995.', exEs: 'Fecha de nacimiento: 14 de mayo de 1995.', notes: 'DOB.' },
      { en: 'nationality', es: 'nacionalidad', sounds: 'næ-sho-NÆ-li-ri', ipa: 'ˌnæʃəˈnæləti', ex: 'Nationality: Peruvian.', exEs: 'Nacionalidad: peruana.', notes: 'Con mayúscula.' },
      { en: 'occupation', es: 'ocupación', sounds: 'a-kiu-PÉI-shon', ipa: 'ˌɑkjəˈpeɪʃən', ex: 'Occupation: teacher.', exEs: 'Ocupación: docente.', notes: '' },
      { en: 'marital status', es: 'estado civil', sounds: 'MÆ-ri-rol STÆ-rus', ipa: 'ˈmærətəl ˈstætəs', ex: 'Marital status: single.', exEs: 'Estado civil: soltera.', notes: 'married, divorced, widowed.' },
      { en: 'signature', es: 'firma', sounds: 'SÍG-na-cher', ipa: 'ˈsɪɡnətʃər', ex: 'Signature and date, please.', exEs: 'Firma y fecha, por favor.', notes: 'sign = firmar.' },
      { en: 'fill in / fill out', es: 'llenar (un formulario)', sounds: 'fil ÍN / fil ÁUT', ipa: 'ˈfɪl ˈɪn / ˈfɪl ˈaʊt', ex: 'Please fill out this form.', exEs: 'Por favor llene este formulario.', notes: 'fill out más US.' },
      { en: 'form', es: 'formulario', sounds: 'FÓRM', ipa: 'fɔrm', ex: 'The form is online.', exEs: 'El formulario está en línea.', notes: '' },
      { en: 'appointment', es: 'cita', sounds: 'a-PÓINT-ment', ipa: 'əˈpɔɪntmənt', ex: "I have a doctor's appointment.", exEs: 'Tengo cita con el médico.', notes: 'date = cita romántica.' },
      { en: 'on your way home', es: 'de camino a casa', sounds: 'on yur UÉI JÓUM', ipa: 'ɑn jər ˈweɪ ˈhoʊm', ex: 'Can you buy bread on your way home?', exEs: '¿Puedes comprar pan de camino a casa?', notes: '' },
      { en: 'dream', es: 'sueño (deseo)', sounds: 'DRÍM', ipa: 'drim', ex: 'My dream is to visit Canada.', exEs: 'Mi sueño es visitar Canadá.', notes: 'my dream is to + verbo.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Revisa en voz alta', d: 'Leer tu texto en voz alta te ayuda a encontrar palabras que faltan (sobre todo sujetos y -s).' },
      { t: 'Frases cortas = menos errores', d: 'En A1, dos frases cortas son mejor que una larga con errores. "I live in Lima. I work in a bank." está perfecto.' },
      { t: 'Recicla frases hechas', d: 'Usa bloques que ya dominas: "In my free time…", "I\'m learning English because…", "My favorite… is…". Suenan naturales y son seguras.' },
      { t: 'Fechas sin confusión', d: 'En formularios internacionales escribe el mes en letras o sigue el formato que indica el campo (MM/DD/YYYY o DD/MM/YYYY).' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en la recepción de un gimnasio', lines: [
      { who: 'Receptionist', en: 'Welcome! Can you fill out this form, please?', es: '¡Bienvenida! ¿Puede llenar este formulario, por favor?' },
      { who: 'You', en: 'Sure. Sorry, what does "DOB" mean?', es: 'Claro. Perdón, ¿qué significa "DOB"?' },
      { who: 'Receptionist', en: 'Date of birth. Month first, then day, then year.', es: 'Fecha de nacimiento. Primero el mes, luego el día y luego el año.' },
      { who: 'You', en: "OK. And for occupation, I write \"accountant\", right?", es: 'Ok. Y en ocupación escribo "contadora", ¿cierto?' },
      { who: 'Receptionist', en: "Exactly. And don't forget your signature at the bottom.", es: 'Exacto. Y no olvide su firma abajo.' },
      { who: 'You', en: 'Here you are. All done!', es: 'Aquí tiene. ¡Listo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Surname" significa…', options: ['nombre de pila', 'apellido', 'apodo'], answer: 1, explain: 'surname = last name.' },
    { type: 'mc', q: 'En un formulario de EE. UU., 03/04/2000 es…', options: ['3 de abril de 2000', '4 de marzo de 2000'], answer: 1, explain: 'Mes/día/año.' },
    { type: 'mc', q: '¿Cuál necesita mayúscula?', options: ['monday', 'spanish', 'Las dos'], answer: 2, explain: 'Días e idiomas con mayúscula.' },
    { type: 'fix', q: 'Corrige: "i live in lima and i work in a bank."', answers: ['I live in Lima and I work in a bank.', 'I live in Lima and I work in a bank'], explain: 'I y Lima con mayúscula.' },
    { type: 'fix', q: 'Corrige: "My sister work in a hospital."', answers: ['My sister works in a hospital.', 'My sister works in a hospital'], explain: 'Tercera persona -s.' },
    { type: 'fix', q: 'Corrige: "Is a very nice city."', answers: ['It is a very nice city.', "It's a very nice city.", 'It is a very nice city', "It's a very nice city"], explain: 'Falta el sujeto it.' },
    { type: 'fix', q: 'Corrige: "I am accountant."', answers: ["I'm an accountant.", 'I am an accountant.', "I'm an accountant", 'I am an accountant'], explain: 'Profesión con a/an.' },
    { type: 'match', pairs: [['date of birth', 'fecha de nacimiento'], ['marital status', 'estado civil'], ['signature', 'firma'], ['occupation', 'ocupación']], explain: 'Campos de formulario.' },
    { type: 'write', q: 'Escribe una nota de 20–30 palabras a un compañero de casa pidiéndole que compre algo.', model: 'Hi Leo,\nI\'m at work until 7. Can you buy some eggs and rice on your way home? I\'m cooking dinner tonight. Thanks!\nMaría', checklist: ['Saludo', 'Propósito claro (Can you…?)', 'Un detalle', 'Despedida y nombre'] },
    { type: 'write', q: 'Escribe una descripción personal de 60–80 palabras ("About me").', model: "My name is Diego and I'm 35. I'm from Trujillo. I'm a chef in a Peruvian restaurant. I work from Tuesday to Sunday, so Monday is my free day. On Mondays I usually play soccer with my friends. I love music and I can play the guitar. I'm learning English because I want to work on a cruise ship. My dream is to visit Italy, the best country for food!", checklist: ['Nombre, edad, origen', 'Trabajo o estudios', 'Rutina o tiempo libre (presente simple + frecuencia)', 'Una razón con because', 'Mayúsculas y -s revisadas'] }
  ],
  test: [
    { type: 'mc', q: '"Given name" significa…', options: ['nombre de pila', 'apellido', 'regalo'], answer: 0, explain: 'first name.' },
    { type: 'mc', q: '"Fill out this form" significa…', options: ['Llene este formulario.', 'Firme aquí.', 'Pague aquí.'], answer: 0, explain: 'fill out.' },
    { type: 'mc', q: 'La forma más segura de escribir una fecha internacional:', options: ['05/06/2024', 'June 5, 2024', '5/6/24'], answer: 1, explain: 'Mes en letras.' },
    { type: 'mc', q: '"I have a doctor\'s appointment" significa…', options: ['Tengo una cita con el médico.', 'Soy médico.', 'El médico tiene una cita.'], answer: 0, explain: 'appointment = cita.' },
    { type: 'fix', q: 'Corrige: "She don\'t like coffee."', answers: ["She doesn't like coffee.", 'She does not like coffee.', "She doesn't like coffee", 'She does not like coffee'], explain: "doesn't." },
    { type: 'fix', q: 'Corrige: "I have 30 years."', answers: ["I'm 30 years old.", 'I am 30 years old.', "I'm 30.", 'I am 30.', "I'm 30 years old", 'I am 30 years old', "I'm 30"], explain: 'Edad con be.' },
    { type: 'fix', q: 'Corrige: "I live in a house big."', answers: ['I live in a big house.', 'I live in a big house'], explain: 'Adjetivo antes del sustantivo.' },
    { type: 'fill', q: 'My dream ___ to visit Japan.', answers: ['is'], explain: 'My dream is to…' },
    { type: 'fill', q: 'Can you buy bread on your ___ home? (camino)', answers: ['way'], explain: 'on your way home.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy aprendiendo inglés porque quiero viajar.', answers: ["I'm learning English because I want to travel", 'I am learning English because I want to travel'], explain: 'because + razón.' }
  ],
  summary: {
    rules: ['Formularios: first/last name, DOB (cuidado con MM/DD), nationality, occupation.', 'Nota: saludo + propósito + detalle + despedida.', 'Descripción: frases cortas, presente simple, because.', 'Revisa mayúsculas, -s, sujeto, a/an, orden.'],
    avoid: ['Olvidar el sujeto (Is very nice).', '"I have 30 years".', 'Usar ¿ ¡ al inicio.'],
    remember: 'Escribe corto, claro y revisa con la lista.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Capital letters', url: 'https://dictionary.cambridge.org/grammar/british-grammar/capital-letters' },
    { name: 'Consejo de Europa — Marco Común Europeo de Referencia (descriptores A1: escritura)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' }
  ],
  verification: 'Uso de mayúsculas contrastado con Cambridge Grammar; tipos de texto según los descriptores A1 del MCER (formularios, notas, descripciones sencillas). Modelos originales. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
