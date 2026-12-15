export default {
  id: 'B1-037',
  objective: 'Decidir cuándo conviene usar la pasiva y cuándo la activa, según el foco, el agente y el tono (neutral, formal, diplomático).',
  learn: [
    'Pasiva cuando el agente es desconocido, obvio o no importa: The window was broken.',
    'Pasiva cuando el foco es la cosa o la persona afectada: The patient was taken to hospital.',
    'Pasiva para sonar formal, objetivo o diplomático: Mistakes were made. / Your request has been rejected.',
    'Activa cuando el agente importa o en conversación normal: My brother broke the window. (más directo y claro)'
  ],
  realLife: 'Para escribir correos profesionales con el tono adecuado, entender textos formales y no abusar de la pasiva al hablar, donde suena rígida.',
  prereq: ['B1-033 By + Agent', 'B1-034 Passive with Modals', 'B1-036 Passive: Future and Present Perfect'],
  sections: [
    { type: 'grammar', title: '1. Razones para usar la pasiva', html: `
<table class="t"><tr><th>Razón</th><th>Ejemplo</th></tr>
<tr><td>Agente desconocido</td><td><i>My car <b>was stolen</b> last night.</i></td></tr>
<tr><td>Agente obvio</td><td><i>He <b>was arrested</b> for speeding.</i> (por la policía)</td></tr>
<tr><td>El foco es el objeto o la víctima</td><td><i>The patient <b>was taken</b> to hospital.</i></td></tr>
<tr><td>Procesos y textos científicos</td><td><i>The water <b>is heated</b> to 80°C.</i></td></tr>
<tr><td>Reglas generales</td><td><i>Photos <b>are not allowed</b>.</i></td></tr>
<tr><td>Tono diplomático (no culpar)</td><td><i>The report <b>wasn't sent</b> on time.</i> (en vez de <i>You didn't send…</i>)</td></tr></table>` },
    { type: 'grammar', title: '2. Cuándo preferir la activa', html: `
<div class="card inner"><p>En conversación cotidiana, la activa es más natural y directa:</p>
<p>✓ <i>My mom made this cake.</i> · Rígido: <i>This cake was made by my mom.</i> (válido si el foco es el pastel)</p>
<p>Cuando quieres asumir responsabilidad o dar crédito: <i>I made a mistake. Sorry.</i> / <i>Ana designed the logo.</i></p></div>
<div class="card inner"><p><b>Diplomático vs. directo</b></p>
<p>Directo: <i>You broke the printer.</i></p>
<p>Diplomático: <i>The printer has been broken.</i> / <i>It seems the printer was damaged.</i></p></div>
<p>⚠️ Abusar de la pasiva hace los textos pesados y vagos. Úsala con un propósito.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'focus', es: 'enfoque, foco', sounds: 'FÓU-kus', ipa: 'ˈfoʊkəs', ex: 'The focus is on the result.', exEs: 'El foco está en el resultado.', notes: '' },
      { en: 'patient', es: 'paciente (médico)', sounds: 'PÉI-shent', ipa: 'ˈpeɪʃənt', ex: 'The patient was taken to hospital.', exEs: 'El paciente fue llevado al hospital.', notes: '' },
      { en: 'speeding', es: 'exceso de velocidad', sounds: 'SPÍI-ding', ipa: 'ˈspidɪŋ', ex: 'He was stopped for speeding.', exEs: 'Lo pararon por exceso de velocidad.', notes: '' },
      { en: 'reject', es: 'rechazar', sounds: 'ri-YÉKT', ipa: 'rɪˈdʒɛkt', ex: 'Your request has been rejected.', exEs: 'Su solicitud ha sido rechazada.', notes: '' },
      { en: 'request', es: 'solicitud, pedido', sounds: 'ri-KUÉST', ipa: 'rɪˈkwɛst', ex: 'Your request has been received.', exEs: 'Su solicitud ha sido recibida.', notes: '' },
      { en: 'blame', es: 'culpar', sounds: 'BLÉIM', ipa: 'ˈbleɪm', ex: "I don't want to blame anyone.", exEs: 'No quiero culpar a nadie.', notes: '' },
      { en: 'diplomatic', es: 'diplomático', sounds: 'di-plo-MÆ-tik', ipa: 'ˌdɪpləˈmæt̬ɪk', ex: 'The passive can sound diplomatic.', exEs: 'La pasiva puede sonar diplomática.', notes: '' },
      { en: 'objective', es: 'objetivo, imparcial', sounds: 'ob-YÉK-tiv', ipa: 'əbˈdʒɛktɪv', ex: 'Scientific texts sound objective.', exEs: 'Los textos científicos suenan objetivos.', notes: '' },
      { en: 'mistake', es: 'error', sounds: 'mis-TÉIK', ipa: 'məˈsteɪk', ex: 'Mistakes were made.', exEs: 'Se cometieron errores.', notes: '' },
      { en: 'on time', es: 'a tiempo', sounds: 'on TÁIM', ipa: 'ɑn ˈtaɪm', ex: "The report wasn't sent on time.", exEs: 'El informe no se envió a tiempo.', notes: '' },
      { en: 'take responsibility', es: 'asumir la responsabilidad', sounds: 'teik ris-pon-si-BÍ-li-ti', ipa: 'ˈteɪk rɪˌspɑnsəˈbɪlət̬i', ex: 'I take responsibility for the error.', exEs: 'Asumo la responsabilidad por el error.', notes: '' },
      { en: 'vague', es: 'vago, impreciso', sounds: 'VÉIG', ipa: 'ˈveɪɡ', ex: 'Too many passives make a text vague.', exEs: 'Demasiadas pasivas hacen vago un texto.', notes: '' }
    ] },
    { type: 'pron', title: '4. Tono amable', html: `<p>Las frases diplomáticas suenan aún más suaves con una entonación descendente y tranquila, y con palabras como <i>it seems, unfortunately</i>: <i>Unfortunately ↘, the report wasn't sent on time ↘.</i></p>`,
      items: [{ en: "Unfortunately, the report wasn't sent on time.", ipa: 'ʌnˈfɔrtʃənətli ðə rɪˈpɔrt ˈwʌznt ˈsɛnt ɑn ˈtaɪm' }, { en: 'Your request has been rejected.', ipa: 'jər rɪˈkwɛst həz bɪn rɪˈdʒɛktəd' }, { en: 'diplomatic', ipa: 'ˌdɪpləˈmæt̬ɪk' }, { en: 'objective', ipa: 'əbˈdʒɛktɪv' }] },
    { type: 'secrets', items: [
      { t: '"Mistakes were made"', d: 'Esta frase es famosa porque evita decir quién se equivocó. Úsala con cuidado: puede sonar a evasión.' },
      { t: 'Crédito a las personas', d: 'Cuando alguien hizo un buen trabajo, usa activa: "Lucía organized the event". Así le das el crédito.' },
      { t: 'Correo de reclamo', d: '"The item was delivered damaged" suena firme pero no agresivo. Ideal para reclamos.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un problema en la oficina', lines: [
      { who: 'Manager', en: "The client says the report wasn't sent on time.", es: 'El cliente dice que el informe no se envió a tiempo.' },
      { who: 'You', en: "That's right. It was finished on Friday, but it wasn't sent until Monday.", es: 'Es cierto. Se terminó el viernes, pero no se envió hasta el lunes.' },
      { who: 'Manager', en: 'What happened?', es: '¿Qué pasó?' },
      { who: 'You', en: "Honestly, I forgot to send it. I take responsibility.", es: 'Sinceramente, me olvidé de enviarlo. Asumo la responsabilidad.' },
      { who: 'Manager', en: "Thanks for being honest. Let's make sure reports are checked every Friday.", es: 'Gracias por tu sinceridad. Asegurémonos de que los informes se revisen cada viernes.' },
      { who: 'You', en: "Good idea. I'll write an apology to the client.", es: 'Buena idea. Le escribiré una disculpa al cliente.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es más natural en conversación con amigos?', options: ['My mom made this cake.', 'This cake was made by my mom.'], answer: 0, explain: 'Activa = directa.' },
    { type: 'mc', q: 'Agente desconocido: My car ___ last night.', options: ['was stolen', 'stole'], answer: 0, explain: 'Pasiva.' },
    { type: 'mc', q: '¿Cuál es más diplomática?', options: ['The printer has been broken.', 'You broke the printer.'], answer: 0, explain: 'Sin culpar.' },
    { type: 'fill', q: 'Your request has been ___ . (rechazar)', answers: ['rejected'], explain: 'rejected.' },
    { type: 'fill', q: 'He was stopped for ___ . (exceso de velocidad)', answers: ['speeding'], explain: 'speeding.' },
    { type: 'fill', q: 'I take ___ for the error.', answers: ['responsibility'], explain: 'take responsibility.' },
    { type: 'match', pairs: [['blame', 'culpar'], ['request', 'solicitud'], ['vague', 'vago'], ['objective', 'imparcial']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige (agente obvio): "The police arrested the thief by the police."', answers: ['The thief was arrested.', 'The police arrested the thief.', 'The thief was arrested'], explain: 'Elimina la repetición.' },
    { type: 'translate', dir: 'es-en', q: 'Se cometieron errores.', answers: ['Mistakes were made', 'Some mistakes were made'], explain: 'Pasiva impersonal.' },
    { type: 'speak', say: "Unfortunately, the report wasn't sent on time.", es: 'Comunica un problema sin culpar.' }
  ],
  test: [
    { type: 'mc', q: '¿Por qué se usa pasiva en "The water is heated to 80°C"?', options: ['Es un proceso; no importa quién.', 'Es una conversación informal.'], answer: 0, explain: 'Proceso.' },
    { type: 'mc', q: 'Para dar crédito a alguien, mejor…', options: ['Ana designed the logo.', 'The logo was designed.'], answer: 0, explain: 'Activa con agente.' },
    { type: 'mc', q: '"The patient was taken to hospital": el foco está en…', options: ['el paciente', 'quien lo llevó'], answer: 0, explain: 'Víctima.' },
    { type: 'mc', q: '¿Cuál es una regla general?', options: ['Photos are not allowed.', 'I don\'t allow photos today.'], answer: 0, explain: 'Pasiva para reglas.' },
    { type: 'listen', say: 'Your request has been received.', options: ['Your request has been received.', 'Your request has been rejected.', 'Your request was received.'], answer: 0, explain: 'received.' },
    { type: 'fill', q: 'Mistakes were ___ . (make)', answers: ['made'], explain: 'made.' },
    { type: 'fill', q: "The report wasn't sent on ___ .", answers: ['time'], explain: 'on time.' },
    { type: 'fix', q: 'Corrige (más natural): "A sandwich was eaten by me for lunch."', answers: ['I ate a sandwich for lunch.', 'I had a sandwich for lunch.', 'I ate a sandwich for lunch'], explain: 'Activa en contexto personal.' },
    { type: 'translate', dir: 'es-en', q: 'Su solicitud ha sido recibida.', answers: ['Your request has been received', 'Your application has been received'], explain: 'Present Perfect pasivo.' },
    { type: 'order', words: ['was', 'the', 'stolen', 'car', 'night', 'last'], answer: 'the car was stolen last night', explain: 'Agente desconocido.' }
  ],
  summary: {
    rules: ['Pasiva: agente desconocido/obvio, foco en el objeto, procesos, reglas, tono diplomático.', 'Activa: conversación, crédito, responsabilidad, claridad.'],
    avoid: ['Pasiva sin motivo en conversaciones.', 'Agentes obvios con by.'],
    remember: 'La pasiva es una herramienta, no una costumbre.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (use and style)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — "Mistakes were made"', url: 'https://en.wikipedia.org/wiki/Mistakes_were_made' }
  ],
  verification: 'Criterios de uso de la pasiva (agente, foco, estilo) revisados con la descripción de la voz pasiva y sus usos estilísticos; la expresión "Mistakes were made" como ejemplo de evasión según su artículo. Transcripciones pendientes de contraste entrada por entrada.'
};
