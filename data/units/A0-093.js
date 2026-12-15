export default {
  id: 'A0-093',
  objective: 'Escribir una presentación personal corta (6–8 oraciones) con nombre, edad, origen, residencia, trabajo o estudios, familia y gustos, usando mayúsculas, puntuación y conectores básicos correctamente.',
  learn: ['Estructura de un texto de presentación.', 'Mayúsculas obligatorias en inglés (I, nombres, países, nacionalidades, días, meses, idiomas).', 'Conectores and, but, also.', 'Revisión con lista de control.'],
  realLife: 'Te servirá para un perfil en una app, un correo a un nuevo profesor, un formulario de intercambio o el primer mensaje a un compañero de trabajo.',
  prereq: ['A0-092 Listening: Introductions'],
  sections: [
    { type: 'text', title: '1. El esqueleto de una presentación', html: `
<ol><li><b>Saludo + nombre:</b> Hi! My name is… / I'm…</li>
<li><b>Edad:</b> I'm 25 (years old).</li>
<li><b>Origen y residencia:</b> I'm from Peru. I live in Lima.</li>
<li><b>Trabajo o estudios:</b> I'm a nurse. / I'm a student.</li>
<li><b>Familia:</b> I have two brothers.</li>
<li><b>Gustos:</b> I like music, but I don't like football.</li>
<li><b>Cierre:</b> Nice to meet you! / Write to me!</li></ol>` },
    { type: 'grammar', title: '2. Mayúsculas: más que en español', html: `
<p>En inglés llevan mayúscula siempre:</p>
<table><tr><th>Categoría</th><th>Inglés</th><th>Español</th></tr>
<tr><td>Pronombre yo</td><td><b>I</b> am happy.</td><td>yo estoy feliz</td></tr>
<tr><td>Nacionalidades</td><td>I'm <b>P</b>eruvian.</td><td>soy peruano</td></tr>
<tr><td>Idiomas</td><td>I speak <b>S</b>panish.</td><td>hablo español</td></tr>
<tr><td>Días</td><td>on <b>M</b>onday</td><td>el lunes</td></tr>
<tr><td>Meses</td><td>in <b>M</b>ay</td><td>en mayo</td></tr></table>
<p>Las estaciones (spring, summer…) normalmente van en minúscula.</p>` },
    { type: 'grammar', title: '3. Conectores básicos', html: `
<ul><li><b>and</b> (y): I'm 30 <b>and</b> I'm from Cusco.</li>
<li><b>but</b> (pero): I like tea, <b>but</b> I don't like coffee.</li>
<li><b>also</b> (también), antes del verbo principal o después de am/is/are: I <b>also</b> like music. / I'm <b>also</b> a student.</li></ul>
<p>Evita repetir "I'm… I'm… I'm…": une ideas con <b>and</b>.</p>` },
    { type: 'vocab', title: '4. Frases útiles', items: [
      { en: 'Let me introduce myself.', es: 'Permítanme presentarme.', sounds: 'let mi in-tro-DÚS mai-SELF', ipa: 'ˌlɛt mi ˌɪntrəˈdus maɪˈsɛlf', ex: 'Hello! Let me introduce myself.', exEs: '¡Hola! Permítanme presentarme.', notes: 'Algo más formal que "Hi! I\'m…".' },
      { en: 'I live in…', es: 'Vivo en…', sounds: 'ai LIV in', ipa: 'aɪ ˈlɪv ɪn', ex: 'I live in Arequipa.', exEs: 'Vivo en Arequipa.', notes: 'live con vocal corta /ɪ/.' },
      { en: 'I work as…', es: 'Trabajo como…', sounds: 'ai UERK as', ipa: 'aɪ ˈwərk əz', ex: 'I work as a designer.', exEs: 'Trabajo como diseñadora.', notes: 'Lleva a/an: as a designer.' },
      { en: 'In my free time…', es: 'En mi tiempo libre…', sounds: 'in mai FRII taim', ipa: 'ɪn maɪ ˈfri ˌtaɪm', ex: 'In my free time, I read.', exEs: 'En mi tiempo libre, leo.', notes: '' },
      { en: 'Nice to meet you!', es: '¡Encantado/a de conocerte!', sounds: 'NAIS tu MIIT yu', ipa: 'ˈnaɪs tə ˈmit ju', ex: 'Nice to meet you!', exEs: '¡Encantada de conocerte!', notes: 'Para cerrar una presentación.' }
    ] },
    { type: 'text', title: '5. Texto modelo', html: `
<div class="card inner"><p>Hi! My name is Lucía and I'm 24 years old. I'm Peruvian and I live in Trujillo with my parents and my sister. I'm a student at a university. I study architecture. In my free time, I like drawing and watching movies, but I don't like shopping. I also speak a little English. Nice to meet you!</p></div>
<p class="muted">Fíjate: I siempre en mayúscula, Peruvian con mayúscula, and/but/also para unir ideas, y artículo en "a student".</p>` },
    { type: 'secrets', items: [
      { t: 'Lista de control antes de enviar', d: '¿Todas las oraciones tienen sujeto? ¿Usé I\'m (no "I have") para la edad? ¿Puse a/an antes de la profesión? ¿Mayúsculas en I, países, idiomas, días?' },
      { t: 'El sujeto nunca se omite', d: 'En español "Soy de Lima" no necesita "yo". En inglés hay que escribir I\'m from Lima: "Am from Lima" es incorrecto.' }
    ] }
  ],
  practice: [
    { type: 'fix', q: 'Corrige: "i am from peru."', answers: ['I am from Peru', "I'm from Peru"], explain: 'I y Peru con mayúscula.' },
    { type: 'fix', q: 'Corrige: "I speak spanish and english."', answers: ['I speak Spanish and English'], explain: 'Los idiomas van con mayúscula.' },
    { type: 'fix', q: 'Corrige: "Am a student."', answers: ['I am a student', "I'm a student"], explain: 'El sujeto es obligatorio.' },
    { type: 'fill', q: 'I like pizza, ___ I don\'t like pasta. (pero)', answers: ['but'], explain: 'but = pero.' },
    { type: 'fill', q: 'I\'m a teacher. I\'m ___ a mother. (también)', answers: ['also'], explain: "also después de am." },
    { type: 'order', words: ['live', 'I', 'Lima', 'in'], answer: 'I live in Lima', explain: 'Sujeto + verbo + lugar.' },
    { type: 'write', q: 'Escribe tu presentación (6–8 oraciones): nombre, edad, origen, dónde vives, trabajo o estudios, familia, gustos y cierre.', model: "Hi! My name is Lucía and I'm 24 years old. I'm Peruvian and I live in Trujillo with my parents and my sister. I'm a student. I study architecture. In my free time, I like drawing and watching movies, but I don't like shopping. Nice to meet you!", checklist: ['¿Saludo y nombre?', '¿Edad con I\'m (no I have)?', '¿a/an antes de la profesión?', '¿Mayúsculas en I, país, nacionalidad, idiomas?', '¿Usaste and y but?', '¿Cierre amable?'] }
  ],
  test: [
    { type: 'mc', q: '¿Cuál está bien escrito?', options: ["I'm from mexico.", "I'm from Mexico.", "i'm from Mexico."], answer: 1, explain: 'I y Mexico con mayúscula.' },
    { type: 'mc', q: '¿Cuál está bien escrito?', options: ['I study english on mondays.', 'I study English on Mondays.', 'I study English on mondays.'], answer: 1, explain: 'Idiomas y días con mayúscula.' },
    { type: 'mc', q: 'Para decir tu edad:', options: ['I have 30 years.', "I'm 30 years old.", 'I am 30 years.'], answer: 1, explain: "I'm 30 (years old)." },
    { type: 'fill', q: 'I\'m 22 ___ I live in Cusco. (y)', answers: ['and'], explain: 'and.' },
    { type: 'fill', q: 'I like dogs, ___ I don\'t like cats. (pero)', answers: ['but'], explain: 'but.' },
    { type: 'fix', q: 'Corrige: "I am engineer."', answers: ['I am an engineer', "I'm an engineer"], explain: 'an antes de sonido vocálico.' },
    { type: 'fix', q: 'Corrige: "Is my sister. She name is Ana."', answers: ['This is my sister. Her name is Ana', "This is my sister. Her name's Ana", 'She is my sister. Her name is Ana', "She's my sister. Her name is Ana"], explain: 'Sujeto obligatorio; her para posesivo.' },
    { type: 'mc', q: '¿Qué frase sirve para cerrar una presentación?', options: ['Nice to meet you!', 'How old are you?', 'Excuse me.'], answer: 0, explain: 'Nice to meet you!' },
    { type: 'order', words: ['also', 'I', 'English', 'speak'], answer: 'I also speak English', explain: 'also antes del verbo principal.' },
    { type: 'translate', dir: 'es-en', q: 'Soy peruana y vivo en Lima.', answers: ["I'm Peruvian and I live in Lima", 'I am Peruvian and I live in Lima', "I'm from Peru and I live in Lima", 'I am from Peru and I live in Lima'], explain: 'Peruvian con mayúscula; sujeto I en las dos oraciones.' }
  ],
  summary: { rules: ['Estructura: saludo, edad, origen, trabajo, familia, gustos, cierre.', 'Mayúscula en I, países, nacionalidades, idiomas, días y meses.', 'Une ideas con and, but, also.'], avoid: ['Omitir el sujeto.', 'I have + edad.', 'Profesión sin a/an.'], remember: 'Revisa siempre con la lista de control antes de enviar.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Reglas de mayúsculas y conectores de nivel básico, coherentes con unidades anteriores (A0-028, A0-045, A0-079). Transcripciones IPA de frases escritas según la clave de Oxford; pendientes de contraste palabra por palabra.'
};
