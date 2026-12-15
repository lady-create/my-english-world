export default {
  id: 'B1-087',
  objective: 'Manejar llamadas telefónicas y videollamadas: presentarse, pedir hablar con alguien, dejar y tomar mensajes, resolver problemas técnicos y confirmar información.',
  learn: [
    'Contestar y presentarte: Hello, this is Ana from Lumen Travel. (✗ I am Ana).',
    'Pedir a alguien: Could I speak to Mr. Díaz, please? · Respuestas: Hold on, please. / I\'m afraid he\'s not available. Can I take a message?',
    'Problemas en videollamadas: You\'re on mute. · Your screen is frozen. · Can you hear me? · You\'re breaking up.',
    'Confirmar datos: Could you spell that, please? · Let me read that back to you. · So that\'s Thursday at 3 p.m., right?'
  ],
  realLife: 'Llamar a una empresa, atender el teléfono en el trabajo, participar en reuniones por Zoom o Teams y concertar citas sin malentendidos.',
  prereq: ['A2-028 Making Plans with Friends', 'B1-045 Reported Requests and Commands', 'B1-082 Listening for Gist and Detail'],
  sections: [
    { type: 'text', title: '1. Llamadas telefónicas', html: `
<table class="t"><tr><th>Situación</th><th>Frases</th></tr>
<tr><td>Presentarte</td><td><i>Hi, this is Carlos. / Hello, Carlos speaking.</i></td></tr>
<tr><td>Pedir a alguien</td><td><i>Could I speak to…, please? / Is … available?</i></td></tr>
<tr><td>Esperar</td><td><i>Hold on, please. / Just a moment, I'll put you through.</i></td></tr>
<tr><td>No está</td><td><i>I'm afraid she's in a meeting. Can I take a message?</i></td></tr>
<tr><td>Dejar mensaje</td><td><i>Could you ask her to call me back? My number is…</i></td></tr>
<tr><td>Despedirte</td><td><i>Thanks for calling. / Thanks for your help. Bye.</i></td></tr></table>
<div class="card inner"><p>Al teléfono se dice <b>This is…</b>, no <i>I am…</i>, y para preguntar quién llama: <i>Who's calling, please?</i> (no <i>Who are you?</i>).</p></div>` },
    { type: 'text', title: '2. Videollamadas y confirmar información', html: `
<table class="t"><tr><th>Problema</th><th>Frase</th></tr>
<tr><td>No se oye</td><td><i>I think you're on mute. / Can you hear me?</i></td></tr>
<tr><td>Se corta</td><td><i>You're breaking up. Could you say that again?</i></td></tr>
<tr><td>Imagen congelada</td><td><i>Your screen is frozen.</i></td></tr>
<tr><td>Compartir pantalla</td><td><i>Can you see my screen? / Let me share my screen.</i></td></tr>
<tr><td>Hablan dos a la vez</td><td><i>Sorry, go ahead. / Sorry, you first.</i></td></tr></table>
<div class="card inner"><p><b>Confirmar:</b> <i>Could you spell your last name, please?</i> → <i>D-Í-A-Z.</i> · <i>Let me read that back: 9-8-7-6-5-4-3-2-1.</i> · <i>So the meeting is on Thursday at 3, is that right?</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'hold on', es: 'esperar (en línea)', sounds: 'hould ÓN', ipa: 'ˌhoʊld ˈɑn', ex: 'Hold on, please.', exEs: 'Espere, por favor.', notes: '' },
      { en: 'put through', es: 'pasar la llamada', sounds: 'put ZRÚ', ipa: 'ˌpʊt ˈθru', ex: "I'll put you through.", exEs: 'Le paso la llamada.', notes: '' },
      { en: 'take a message', es: 'tomar un recado', sounds: 'teik a MÉ-sich', ipa: 'ˌteɪk ə ˈmɛsɪdʒ', ex: 'Can I take a message?', exEs: '¿Quiere dejar un recado?', notes: '' },
      { en: 'call back', es: 'devolver la llamada', sounds: 'kol BÁK', ipa: 'ˌkɔl ˈbæk', ex: 'Could you ask her to call me back?', exEs: '¿Podría pedirle que me devuelva la llamada?', notes: '' },
      { en: 'hang up', es: 'colgar', sounds: 'hang ÁP', ipa: 'ˌhæŋ ˈʌp', ex: "Don't hang up!", exEs: '¡No cuelgues!', notes: '' },
      { en: 'on mute', es: 'silenciado', sounds: 'on MIÚT', ipa: 'ɑn ˈmjut', ex: "You're on mute.", exEs: 'Tienes el micrófono silenciado.', notes: 'unmute = activar micrófono.' },
      { en: 'break up', es: 'cortarse (la señal)', sounds: 'breik ÁP', ipa: 'ˌbreɪk ˈʌp', ex: "You're breaking up.", exEs: 'Se te corta la señal.', notes: 'También: terminar una relación.' },
      { en: 'frozen', es: 'congelado', sounds: 'FRÓU-zen', ipa: 'ˈfroʊzən', ex: 'Your screen is frozen.', exEs: 'Tu pantalla está congelada.', notes: '' },
      { en: 'share my screen', es: 'compartir mi pantalla', sounds: 'sher mai SKRÍIN', ipa: 'ˌʃɛr maɪ ˈskrin', ex: 'Let me share my screen.', exEs: 'Déjame compartir mi pantalla.', notes: '' },
      { en: 'spell', es: 'deletrear', sounds: 'SPÉL', ipa: 'ˈspɛl', ex: 'Could you spell that, please?', exEs: '¿Podría deletrearlo, por favor?', notes: '' },
      { en: 'extension', es: 'anexo, extensión', sounds: 'iks-TÉN-shon', ipa: 'ɪkˈstɛnʃən', ex: 'My extension is 214.', exEs: 'Mi anexo es el 214.', notes: '' },
      { en: 'go ahead', es: 'adelante, habla tú', sounds: 'gou a-JÉD', ipa: 'ˌgoʊ əˈhɛd', ex: 'Sorry, go ahead.', exEs: 'Perdón, adelante.', notes: '' }
    ] },
    { type: 'pron', title: '4. Números de teléfono', html: `<p>Los números se dicen <b>dígito a dígito</b>, en grupos, con una pausa entre grupos: <i>987 | 654 | 321</i> → "nine-eight-seven | six-five-four | three-two-one". El 0 se dice <i>zero</i> (EE. UU.) u <i>oh</i>. Dos números iguales: <i>double five</i> (más británico) o <i>five five</i>.</p>`,
      items: [{ en: 'nine eight seven, six five four, three two one', ipa: 'ˈnaɪn ˈeɪt ˈsɛvən | ˈsɪks ˈfaɪv ˈfɔr | ˈθri ˈtu ˈwʌn' }, { en: "I think you're on mute.", ipa: 'aɪ ˈθɪŋk jʊr ɑn ˈmjut' }, { en: 'Could you spell that, please?', ipa: 'kʊd ju ˈspɛl ˈðæt ˈpliz' }, { en: 'frozen', ipa: 'ˈfroʊzən' }] },
    { type: 'secrets', items: [
      { t: 'Repite siempre los datos', d: 'Al teléfono no hay lenguaje corporal. Repite números, fechas y nombres: "So that\'s Thursday the 14th at 3 p.m., right?" Evita malentendidos.' },
      { t: 'Alfabeto de apoyo', d: 'Para deletrear, ayúdate con palabras: "B as in Bravo, M as in Mike". Muy útil con apellidos hispanos.' },
      { t: '"I\'m afraid…"', d: 'En llamadas profesionales, "I\'m afraid she\'s not available" suaviza una mala noticia. No significa miedo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llamar a una oficina', lines: [
      { who: 'Receptionist', en: 'Good morning, Lumen Travel. How can I help you?', es: 'Buenos días, Lumen Travel. ¿En qué puedo ayudarle?' },
      { who: 'You', en: 'Hi, this is Sofía Ramos. Could I speak to Mr. Díaz, please?', es: 'Hola, soy Sofía Ramos. ¿Podría hablar con el señor Díaz, por favor?' },
      { who: 'Receptionist', en: "I'm afraid he's in a meeting. Can I take a message?", es: 'Lo siento, está en una reunión. ¿Quiere dejar un recado?' },
      { who: 'You', en: 'Yes, please. Could you ask him to call me back? My number is 987 654 321.', es: 'Sí, por favor. ¿Podría pedirle que me devuelva la llamada? Mi número es 987 654 321.' },
      { who: 'Receptionist', en: 'Let me read that back: 987 654 321. And could you spell your last name?', es: 'Le repito: 987 654 321. ¿Y podría deletrear su apellido?' },
      { who: 'You', en: "R-A-M-O-S. Thanks for your help. Bye!", es: 'R-A-M-O-S. Gracias por su ayuda. ¡Adiós!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Al teléfono, para presentarte:', options: ['This is Ana.', 'I am Ana, who are you?'], answer: 0, explain: 'This is…' },
    { type: 'mc', q: '"You\'re breaking up" significa…', options: ['Se te corta la señal.', 'Estás terminando conmigo.'], answer: 0, explain: 'Contexto de llamada.' },
    { type: 'mc', q: 'Para preguntar quién llama, de forma educada:', options: ["Who's calling, please?", 'Who are you?'], answer: 0, explain: 'Cortés.' },
    { type: 'fill', q: 'Hold ___ , please. (espere)', answers: ['on'], explain: 'hold on.' },
    { type: 'fill', q: "I think you're on ___ . (silenciado)", answers: ['mute'], explain: 'on mute.' },
    { type: 'fill', q: 'Could you ___ that, please? (deletrear)', answers: ['spell'], explain: 'spell.' },
    { type: 'match', pairs: [['hang up', 'colgar'], ['put through', 'pasar la llamada'], ['frozen', 'congelado'], ['extension', 'anexo']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Can I take your message to him?" (ofrecer tomar recado)', answers: ['Can I take a message?', 'Can I take a message', 'Would you like to leave a message?'], explain: 'Fórmula fija.' },
    { type: 'translate', dir: 'es-en', q: '¿Podría pedirle que me devuelva la llamada?', answers: ['Could you ask him to call me back', 'Could you ask her to call me back', 'Can you ask him to call me back', 'Can you ask her to call me back'], explain: 'ask + to + call back.' },
    { type: 'speak', say: "Hi, this is Sofía. Could I speak to Mr. Díaz, please?", es: 'Haz una llamada.' },
    { type: 'write', q: 'Escribe el recado que tomarías para tu jefa: quién llamó, de qué empresa, por qué y su número. Usa estilo indirecto.', model: "Message for Ms. Vega: Sofía Ramos from Lumen Travel called at 10:30. She said she wanted to change the date of the meeting. She asked you to call her back this afternoon. Her number is 987 654 321.", checklist: ['Quién llamó y a qué hora', 'Motivo en estilo indirecto (She said…)', 'Petición (She asked you to…)', 'Número correcto'] }
  ],
  test: [
    { type: 'mc', q: '"I\'m afraid he\'s not available" =', options: ['Lo siento, no está disponible.', 'Tengo miedo de él.'], answer: 0, explain: "I'm afraid = lo siento." },
    { type: 'mc', q: 'Cuando dos personas hablan a la vez:', options: ['Sorry, go ahead.', 'Stop talking.'], answer: 0, explain: 'Cortés.' },
    { type: 'mc', q: 'Los números de teléfono se dicen…', options: ['dígito a dígito, en grupos', 'como una cifra grande'], answer: 0, explain: 'Dígito a dígito.' },
    { type: 'mc', q: '"I\'ll put you through" =', options: ['Le paso la llamada.', 'Le cuelgo.'], answer: 0, explain: 'put through.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿cuál es el número?', say: 'My number is nine eight seven, six five four, three two one.', options: ['987 654 321', '987 645 321', '978 654 321'], answer: 0, explain: 'Dígito a dígito.' },
    { type: 'fill', q: "Don't hang ___ ! (cuelgues)", answers: ['up'], explain: 'hang up.' },
    { type: 'fill', q: 'Let me ___ my screen. (compartir)', answers: ['share'], explain: 'share.' },
    { type: 'fix', q: 'Corrige: "Hello, I am Carlos speaking."', answers: ['Hello, Carlos speaking.', 'Hello, this is Carlos.', 'Hello, Carlos speaking'], explain: 'Carlos speaking / This is Carlos.' },
    { type: 'translate', dir: 'es-en', q: 'Tu pantalla está congelada.', answers: ['Your screen is frozen', 'Your screen has frozen', 'Your screen froze'], explain: 'frozen.' },
    { type: 'order', words: ['speak', 'Could', 'to', 'I', 'please', 'Mr. Díaz,'], answer: 'Could I speak to Mr. Díaz, please', explain: 'Pedir a alguien.' }
  ],
  summary: {
    rules: ['This is… / … speaking para presentarte.', 'Could I speak to…? / Can I take a message?', 'Confirma datos: spell, read back, …right?'],
    avoid: ['I am… / Who are you? al teléfono.', 'No repetir los números.', 'Confundir hang up y hang out.'],
    remember: '"So that\'s Thursday at 3, right?"'
  },
  sources: [
    { name: 'Wikipedia — Telephone call', url: 'https://en.wikipedia.org/wiki/Telephone_call' },
    { name: 'Wikipedia — NATO phonetic alphabet', url: 'https://en.wikipedia.org/wiki/NATO_phonetic_alphabet' }
  ],
  verification: 'Fórmulas telefónicas de uso estándar; alfabeto de deletreo (Bravo, Mike) según el artículo del alfabeto fonético de la OTAN. Empresa y personas ficticias. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
