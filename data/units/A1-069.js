export default {
  id: 'A1-069',
  objective: 'Pedir ayuda oralmente en situaciones reales (perdido en la calle, en una tienda, con un problema técnico o una emergencia leve), combinando todo lo del módulo.',
  learn: [
    'Abrir: Excuse me, could you help me? / Sorry to bother you…',
    'Explicar el problema en una frase: I\'m lost. / My phone isn\'t working. / I can\'t find…',
    'Pedir algo concreto: Could you show me…? / Can you call…? / Is there a… near here?',
    'Asegurar que entiendes y cerrar: So, I… right? / Thank you so much, you\'re very kind.'
  ],
  realLife: 'Es la habilidad más útil para viajar o vivir fuera: casi cualquier problema se resuelve si sabes abrir la conversación y explicar qué te pasa.',
  prereq: ['A1-064 Could You...?', 'A1-047 Asking for Directions', 'A1-067 Requests at Work and School'],
  sections: [
    { type: 'text', title: '1. La fórmula de 4 pasos', html: `
<table class="t"><tr><th>Paso</th><th>Frases</th></tr>
<tr><td><b>1. Llamar la atención</b></td><td>Excuse me… · Sorry to bother you… (perdón por molestar) · Hi, sorry…</td></tr>
<tr><td><b>2. El problema</b></td><td>I'm lost. · I can't find my hotel. · My card isn't working. · I don't understand this.</td></tr>
<tr><td><b>3. La petición</b></td><td>Could you help me? · Could you show me on the map? · Can you call a taxi for me? · Is there a pharmacy near here?</td></tr>
<tr><td><b>4. Confirmar y agradecer</b></td><td>So, I go straight and turn left, right? · Thank you so much! · You're very kind.</td></tr></table>
<p>Si no entiendes la respuesta, usa tus salvavidas: <i>Sorry, could you speak more slowly?</i> · <i>Could you write it down?</i></p>` },
    { type: 'text', title: '2. Situaciones frecuentes', html: `
<ul>
<li><b>Perdido:</b> Excuse me, I'm lost. Could you tell me where the train station is?</li>
<li><b>Tecnología:</b> Sorry, my phone isn't working. Can I use your charger? (cargador)</li>
<li><b>Tienda:</b> Excuse me, can you help me? I'm looking for a gift for my mom.</li>
<li><b>Salud (leve):</b> Excuse me, is there a pharmacy near here? I have a headache.</li>
<li><b>Objeto perdido:</b> Excuse me, I can't find my bag. Can you help me?</li>
<li><b>Emergencia:</b> Help! / Call an ambulance! / Call the police! (En EE. UU. el número es 911.)</li>
</ul>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Sorry to bother you.', es: 'Perdón por molestar.', sounds: 'SÁ-ri tu BÁ-der yu', ipa: 'ˈsɑri tə ˈbɑðər ju', ex: 'Sorry to bother you, but could you help me?', exEs: 'Perdón por molestar, ¿me podría ayudar?', notes: 'Apertura muy educada.' },
      { en: "I'm lost.", es: 'Estoy perdido/a.', sounds: 'aim LÓST', ipa: 'aɪm ˈlɔst', ex: "Excuse me, I'm lost.", exEs: 'Disculpe, estoy perdida.', notes: 'lost = perdido.' },
      { en: "I can't find…", es: 'No encuentro…', sounds: 'ai KÆNT FÁIND', ipa: 'aɪ ˈkænt ˈfaɪnd', ex: "I can't find my hotel.", exEs: 'No encuentro mi hotel.', notes: "can't fuerte (A1-062)." },
      { en: "isn't working", es: 'no funciona', sounds: 'IZ-ent WÉR-king', ipa: 'ˈɪzənt ˈwɜrkɪŋ', ex: "The ATM isn't working.", exEs: 'El cajero no funciona.', notes: 'Presente continuo para averías.' },
      { en: 'Is there a… near here?', es: '¿Hay un… cerca?', sounds: 'iz der a… NÍR jir', ipa: 'ɪz ðɛr ə… ˈnɪr ˈhɪr', ex: 'Is there a pharmacy near here?', exEs: '¿Hay una farmacia cerca?', notes: 'There is (A1-041).' },
      { en: "I'm looking for…", es: 'Estoy buscando…', sounds: 'aim LÚ-king for', ipa: 'aɪm ˈlʊkɪŋ fər', ex: "I'm looking for the bus stop.", exEs: 'Estoy buscando la parada de bus.', notes: 'look for = buscar.' },
      { en: 'charger', es: 'cargador', sounds: 'CHÁR-yer', ipa: 'ˈtʃɑrdʒər', ex: 'Can I borrow your charger?', exEs: '¿Me prestas tu cargador?', notes: 'charge = cargar.' },
      { en: 'pharmacy', es: 'farmacia', sounds: 'FÁR-ma-si', ipa: 'ˈfɑrməsi', ex: 'The pharmacy is on the corner.', exEs: 'La farmacia está en la esquina.', notes: 'US también drugstore.' },
      { en: 'headache', es: 'dolor de cabeza', sounds: 'JÉD-eik', ipa: 'ˈhɛdˌeɪk', ex: 'I have a headache.', exEs: 'Tengo dolor de cabeza.', notes: 'ache = /eɪk/.' },
      { en: 'Help!', es: '¡Auxilio! / ¡Ayuda!', sounds: 'JÉLP', ipa: 'hɛlp', ex: 'Help! Call an ambulance!', exEs: '¡Auxilio! ¡Llamen una ambulancia!', notes: 'Solo en emergencias reales.' },
      { en: "You're very kind.", es: 'Es muy amable.', sounds: 'yur VÉ-ri KÁIND', ipa: 'jʊr ˈvɛri ˈkaɪnd', ex: "Thank you, you're very kind.", exEs: 'Gracias, es muy amable.', notes: 'Agradecimiento cálido.' },
      { en: '…, right?', es: '…, ¿verdad? / ¿cierto?', sounds: 'RÁIT', ipa: 'raɪt', ex: 'So I turn left at the bank, right?', exEs: 'Entonces giro a la izquierda en el banco, ¿cierto?', notes: 'Para confirmar.' }
    ] },
    { type: 'pron', title: '4. Sonar amable, no desesperado', html: `<p>Habla con calma y sube el tono en las preguntas. Una sonrisa se nota en la voz. Repite estas frases con un tono cálido.</p>`,
      items: [{ en: 'Excuse me, could you help me?', ipa: 'ɪkˈskjuz mi ˈkʊdʒu ˈhɛlp mi' }, { en: "Sorry to bother you.", ipa: 'ˈsɑri tə ˈbɑðər ju' }, { en: "I'm looking for the train station.", ipa: 'aɪm ˈlʊkɪŋ fər ðə ˈtreɪn ˈsteɪʃən' }, { en: "Thank you so much. You're very kind.", ipa: 'ˈθæŋk ju ˈsoʊ ˈmʌtʃ jʊr ˈvɛri ˈkaɪnd' }] },
    { type: 'secrets', items: [
      { t: 'Excuse me vs. Sorry', d: 'Excuse me = antes de molestar (para llamar la atención). Sorry = después de molestar o para disculparte. En el Reino Unido "Sorry" se usa para todo.' },
      { t: 'Repite para confirmar', d: 'Resumir lo que entendiste ("So, I take the bus number 5, right?") es la mejor técnica para no perderte: si te equivocas, te corrigen.' },
      { t: 'A quién pedir ayuda', d: 'En tiendas y hoteles el personal está para ayudar: "Excuse me, do you work here?" es una buena forma de empezar en un súper o una tienda grande.' },
      { t: 'Emergencias', d: 'EE. UU. y Canadá: 911. Reino Unido: 999 (o 112). En la Unión Europea: 112. Di primero dónde estás: "I\'m at…".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: perdida en la ciudad', lines: [
      { who: 'You', en: 'Excuse me, sorry to bother you. Could you help me?', es: 'Disculpe, perdón por molestar. ¿Me podría ayudar?' },
      { who: 'Man', en: "Sure. What's the problem?", es: 'Claro. ¿Cuál es el problema?' },
      { who: 'You', en: "I'm lost. I'm looking for the Plaza Hotel. My phone isn't working.", es: 'Estoy perdida. Busco el hotel Plaza. Mi teléfono no funciona.' },
      { who: 'Man', en: "Oh, it's not far. Go straight for two blocks and turn right at the bank.", es: 'Ah, no está lejos. Siga recto dos cuadras y gire a la derecha en el banco.' },
      { who: 'You', en: 'Sorry, could you speak more slowly, please?', es: 'Perdón, ¿podría hablar más despacio, por favor?' },
      { who: 'Man', en: 'Of course. Two blocks… straight. Then right… at the bank.', es: 'Por supuesto. Dos cuadras… recto. Luego a la derecha… en el banco.' },
      { who: 'You', en: 'So, two blocks straight and right at the bank, right?', es: 'Entonces, dos cuadras recto y a la derecha en el banco, ¿cierto?' },
      { who: 'Man', en: "Exactly. You can't miss it.", es: 'Exacto. No tiene pérdida.' },
      { who: 'You', en: "Thank you so much. You're very kind!", es: '¡Muchísimas gracias! ¡Es muy amable!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Primer paso para pedir ayuda a un desconocido:', options: ['Help me!', 'Excuse me, could you help me?', 'You! Help!'], answer: 1, explain: 'Excuse me + petición cortés.' },
    { type: 'mc', q: '"My card isn\'t working" significa…', options: ['Mi tarjeta no funciona.', 'Mi tarjeta no trabaja aquí.', 'No tengo tarjeta.'], answer: 0, explain: 'not working = no funciona.' },
    { type: 'mc', q: '"You can\'t miss it" significa…', options: ['No puedes perderlo (no tiene pérdida).', 'No lo extrañes.', 'No puedes ir.'], answer: 0, explain: 'Es fácil de encontrar.' },
    { type: 'fill', q: "I'm ___ for the bus stop. (buscando)", answers: ['looking'], explain: 'look for.' },
    { type: 'fill', q: 'Is there a pharmacy ___ here? (cerca)', answers: ['near'], explain: 'near here.' },
    { type: 'match', pairs: [["I'm lost.", 'Estoy perdido.'], ['charger', 'cargador'], ['headache', 'dolor de cabeza'], ["You're very kind.", 'Es muy amable.']], explain: 'Vocabulario.' },
    { type: 'order', words: ['bother', 'Sorry', 'you', 'to'], answer: 'Sorry to bother you', explain: 'Sorry to bother you.' },
    { type: 'translate', dir: 'es-en', q: 'No encuentro mi hotel.', answers: ["I can't find my hotel", 'I cannot find my hotel'], explain: "I can't find…" },
    { type: 'speak', say: "Excuse me, I'm lost. Could you show me on the map?", es: 'Disculpe, estoy perdida. ¿Me podría mostrar en el mapa?' },
    { type: 'write', q: 'Escribe lo que dirías (3–4 frases): estás en un centro comercial, tu teléfono no funciona y necesitas un taxi.', model: "Excuse me, sorry to bother you. My phone isn't working. Could you call a taxi for me, please? Thank you so much!", checklist: ['Abriste con Excuse me o Sorry to bother you', 'Explicaste el problema', 'Hiciste una petición con Could you / Can you', 'Agradeciste'] }
  ],
  test: [
    { type: 'mc', q: 'Para confirmar lo que entendiste:', options: ['So, I turn left at the bank, right?', 'Repeat!', 'I understand everything.'], answer: 0, explain: 'Resumir + right?' },
    { type: 'mc', q: 'Número de emergencias en EE. UU.:', options: ['911', '999', '105'], answer: 0, explain: '911.' },
    { type: 'mc', q: '"Excuse me" se usa sobre todo…', options: ['antes de molestar a alguien', 'después de pisar a alguien', 'para despedirse'], answer: 0, explain: 'Para llamar la atención.' },
    { type: 'mc', q: 'En una tienda grande, para hablar con un empleado:', options: ['Excuse me, do you work here?', 'Are you a worker?', 'You work?'], answer: 0, explain: 'Pregunta natural.' },
    { type: 'listen', say: 'Is there a pharmacy near here?', options: ['Is there a pharmacy near here?', 'Is there a farm near here?', 'Is the pharmacy here?'], answer: 0, explain: 'Is there a… near here?' },
    { type: 'fill', q: "The ATM ___ working. (no funciona: isn't)", answers: ["isn't", 'is not'], explain: "isn't working." },
    { type: 'fill', q: 'I have a ___. Is there a pharmacy near here? (dolor de cabeza)', answers: ['headache'], explain: 'headache.' },
    { type: 'translate', dir: 'es-en', q: 'Disculpe, ¿me podría ayudar?', answers: ['Excuse me, could you help me?', 'Excuse me, can you help me?', 'Excuse me could you help me', 'Excuse me can you help me'], explain: 'Excuse me + Could you help me?' },
    { type: 'translate', dir: 'es-en', q: 'Estoy perdida.', answers: ["I'm lost", 'I am lost'], explain: "I'm lost." },
    { type: 'translate', dir: 'en-es', q: "Thank you so much. You're very kind.", answers: ['Muchas gracias. Es muy amable', 'Muchísimas gracias. Eres muy amable', 'Muchas gracias. Eres muy amable', 'Muchísimas gracias. Es muy amable', 'Muchas gracias, es muy amable', 'Muchas gracias, eres muy amable'], explain: 'kind = amable.' }
  ],
  summary: {
    rules: ['1) Excuse me / Sorry to bother you.', "2) El problema: I'm lost / … isn't working / I can't find…", '3) Could you…? / Is there a… near here?', '4) Confirmar (…, right?) y agradecer.'],
    avoid: ['Empezar con "Help me!" (solo emergencias).', 'Asentir sin entender.', 'Olvidar agradecer.'],
    remember: 'Excuse me + problema + Could you…? + Thank you = problema resuelto.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — bother', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/bother_1' },
    { name: 'Cambridge Dictionary — Excuse me, pardon, sorry', url: 'https://dictionary.cambridge.org/grammar/british-grammar/excuse-me-pardon-sorry' }
  ],
  verification: 'Uso de excuse me / sorry contrastado con Cambridge Grammar; números de emergencia de conocimiento público (911 EE. UU., 999/112 Reino Unido, 112 UE). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
