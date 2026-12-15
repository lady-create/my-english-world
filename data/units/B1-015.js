export default {
  id: 'B1-015',
  objective: 'Elegir con criterio entre will, going to, Present Continuous, Present Simple, Future Continuous y Future Perfect según la intención.',
  learn: [
    'will: decisión del momento, promesa, predicción por opinión: I\'ll help you. I think it\'ll rain.',
    'going to: plan ya decidido o predicción con evidencia: I\'m going to study medicine. Look at those clouds! It\'s going to rain.',
    'Present Continuous: cita o plan organizado: I\'m seeing the dentist on Monday. Present Simple: horario: The class starts at 8.',
    'will be + -ing: en progreso en el futuro. will have + participio: terminado antes de un momento futuro.'
  ],
  realLife: 'Para hablar de tus planes con precisión en conversaciones, correos y entrevistas: lo que decides ahora, lo que ya organizaste y lo que crees que pasará.',
  prereq: ['A2-026 Will or Going To?', 'B1-011 Future Continuous', 'B1-012 Future Perfect: Introduction', 'B1-014 Present Simple for Timetables'],
  sections: [
    { type: 'grammar', title: '1. Mapa de las formas de futuro', html: `
<table class="t"><tr><th>Forma</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td><b>will</b></td><td>decisión espontánea, oferta, promesa, predicción por opinión</td><td><i>The phone's ringing. I'<b>ll get</b> it. / I think she'<b>ll love</b> it.</i></td></tr>
<tr><td><b>going to</b></td><td>intención ya decidida; predicción con evidencia</td><td><i>I'<b>m going to</b> paint my room. / Watch out! You'<b>re going to</b> fall!</i></td></tr>
<tr><td><b>Present Continuous</b></td><td>cita o plan organizado</td><td><i>We'<b>re having</b> a party on Saturday.</i></td></tr>
<tr><td><b>Present Simple</b></td><td>horarios fijos</td><td><i>The party <b>starts</b> at 8.</i></td></tr>
<tr><td><b>will be + -ing</b></td><td>en progreso en un momento futuro</td><td><i>At 9, I'<b>ll be dancing</b>.</i></td></tr>
<tr><td><b>will have + participio</b></td><td>terminado antes de un momento futuro</td><td><i>By midnight, everyone <b>will have left</b>.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Las parejas que más confunden', html: `
<div class="card inner"><p><b>will vs. going to (decisiones)</b></p>
<p><i>A: We've run out of milk. B: Oh, I'<b>ll buy</b> some.</i> (decide ahora)</p>
<p><i>A: Why are you taking your bag? B: I'<b>m going to buy</b> some milk.</i> (ya lo había decidido)</p></div>
<div class="card inner"><p><b>going to vs. Present Continuous (planes)</b></p>
<p>Ambos sirven para planes: <i>I'm going to see / I'm seeing Ana tomorrow</i>. El Present Continuous sugiere que ya está acordado (hora, lugar, otra persona).</p></div>
<div class="card inner"><p><b>will vs. going to (predicciones)</b></p>
<p><i>I think Peru <b>will</b> win.</i> (opinión) / <i>Look, they're winning 3–0. They'<b>re going to</b> win.</i> (evidencia ahora)</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: "I'll get it", es: 'yo contesto, yo voy', sounds: 'ail GUÉT it', ipa: 'aɪl ˈɡɛt ɪt', ex: "The doorbell's ringing. I'll get it.", exEs: 'Tocan el timbre. Yo voy.', notes: '' },
      { en: 'watch out', es: 'cuidado', sounds: 'uoch ÁUT', ipa: 'ˌwɑtʃ ˈaʊt', ex: "Watch out! You're going to fall!", exEs: '¡Cuidado! ¡Te vas a caer!', notes: '' },
      { en: 'run out of', es: 'quedarse sin', sounds: 'ran ÁUT ov', ipa: 'ˌrʌn ˈaʊt əv', ex: "We've run out of milk.", exEs: 'Se nos acabó la leche.', notes: '' },
      { en: 'intention', es: 'intención', sounds: 'in-TÉN-shon', ipa: 'ɪnˈtɛnʃən', ex: 'It is my intention to apply.', exEs: 'Tengo intención de postular.', notes: '' },
      { en: 'arrangement', es: 'acuerdo, plan organizado', sounds: 'a-RÉINCH-ment', ipa: 'əˈreɪndʒmənt', ex: "It's a fixed arrangement.", exEs: 'Es un plan ya acordado.', notes: '' },
      { en: 'prediction', es: 'predicción', sounds: 'pri-DÍK-shon', ipa: 'prɪˈdɪkʃən', ex: 'Make a prediction about the match.', exEs: 'Haz una predicción sobre el partido.', notes: '' },
      { en: 'promise', es: 'prometer, promesa', sounds: 'PRÓ-mis', ipa: 'ˈprɑməs', ex: "I promise I'll call you.", exEs: 'Te prometo que te llamaré.', notes: '' },
      { en: 'offer', es: 'ofrecer', sounds: 'Ó-fer', ipa: 'ˈɔfər', ex: "I'll carry that for you.", exEs: 'Te lo llevo yo.', notes: 'Ofertas con will.' },
      { en: 'apply for', es: 'postular a', sounds: 'a-PLÁI for', ipa: 'əˈplaɪ fər', ex: "I'm going to apply for that job.", exEs: 'Voy a postular a ese trabajo.', notes: '' },
      { en: 'fall', es: 'caerse', sounds: 'FÓL', ipa: 'ˈfɔl', ex: 'Be careful, you might fall.', exEs: 'Ten cuidado, podrías caerte.', notes: '' },
      { en: 'clouds', es: 'nubes', sounds: 'KLÁUDZ', ipa: 'ˈklaʊdz', ex: 'Look at those dark clouds.', exEs: 'Mira esas nubes oscuras.', notes: '' },
      { en: 'win', es: 'ganar', sounds: 'UÍN', ipa: 'ˈwɪn', ex: "I think they'll win.", exEs: 'Creo que ganarán.', notes: '' }
    ] },
    { type: 'pron', title: '4. Gonna y \'ll en el habla real', html: `<p>En conversación, <b>going to</b> + verbo suele sonar <b>gonna</b> /ˈɡɑnə/; se escribe <i>going to</i>. El contraste <i>I go</i> / <i>I'll go</i> depende de una /l/ oscura muy breve: escucha con atención.</p>`,
      items: [{ en: "I'm going to apply for that job.", ipa: 'aɪm ˈɡɑnə əˈplaɪ fər ðæt ˈdʒɑb' }, { en: "I'll get it.", ipa: 'aɪl ˈɡɛt ɪt' }, { en: "It's going to rain.", ipa: 'ɪts ˈɡɑnə ˈreɪn' }, { en: 'arrangement', ipa: 'əˈreɪndʒmənt' }] },
    { type: 'secrets', items: [
      { t: 'La pregunta mágica', d: '¿Cuándo lo decidiste? Ahora mismo → will. Antes de hablar → going to. Ya con hora y otra persona → Present Continuous.' },
      { t: 'No hay una sola respuesta', d: 'Muchas veces dos formas son correctas con una diferencia mínima. En exámenes, busca la pista: "I think", "Look!", "at 8 p.m.", "by Friday".' },
      { t: 'Promesas y ofertas siempre con will', d: '"I\'ll help you", "I\'ll call you later", "I won\'t tell anyone". Con going to no suenan a promesa.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planes del fin de semana', lines: [
      { who: 'Friend', en: 'What are you doing this weekend?', es: '¿Qué haces este fin de semana?' },
      { who: 'You', en: "I'm having lunch with my parents on Saturday. The restaurant opens at one.", es: 'El sábado almuerzo con mis padres. El restaurante abre a la una.' },
      { who: 'Friend', en: 'And on Sunday?', es: '¿Y el domingo?' },
      { who: 'You', en: "I'm going to clean my apartment. By Sunday night, I'll have finished everything.", es: 'Voy a limpiar mi departamento. Para el domingo en la noche habré terminado todo.' },
      { who: 'Friend', en: "I'm moving next week. Can you help me?", es: 'Me mudo la semana que viene. ¿Me ayudas?' },
      { who: 'You', en: "Of course! I'll bring some boxes. I'll be working until five, so I'll come after that.", es: '¡Claro! Llevaré cajas. Estaré trabajando hasta las cinco, así que iré después.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "A: We've run out of milk. B: Oh, I ___ some.", options: ["'ll buy", "'m buying", 'buy'], answer: 0, explain: 'Decisión espontánea.' },
    { type: 'mc', q: 'Look at those clouds! It ___ rain.', options: ["'s going to", "'ll be raining by"], answer: 0, explain: 'Evidencia.' },
    { type: 'mc', q: 'We ___ a party on Saturday. Do you want to come?', options: ["'re having", 'have', "'ll have had"], answer: 0, explain: 'Plan organizado.' },
    { type: 'fill', q: 'By midnight, everyone will have ___ . (leave)', answers: ['left'], explain: 'Future Perfect.' },
    { type: 'fill', q: 'At 9, I\'ll be ___ (dance).', answers: ['dancing'], explain: 'Future Continuous.' },
    { type: 'fill', q: 'The party ___ (start) at 8.', answers: ['starts'], explain: 'Horario.' },
    { type: 'match', pairs: [['promise', 'prometer'], ['intention', 'intención'], ['arrangement', 'plan acordado'], ['prediction', 'predicción']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The doorbell\'s ringing. I\'m going to get it." (decides ahora)', answers: ["The doorbell's ringing. I'll get it.", "The doorbell's ringing. I will get it.", "The doorbell's ringing. I'll get it"], explain: 'Decisión del momento → will.' },
    { type: 'translate', dir: 'es-en', q: 'Te prometo que te llamaré.', answers: ["I promise I'll call you", 'I promise I will call you', "I promise that I'll call you", 'I promise that I will call you'], explain: 'Promesa → will.' },
    { type: 'speak', say: "I'm meeting my friends on Saturday, and I'm going to buy a new phone.", es: 'Habla de un plan acordado y de una intención.' }
  ],
  test: [
    { type: 'mc', q: 'Watch out! You ___ fall!', options: ["'re going to", "'ll have", 'fall'], answer: 0, explain: 'Evidencia inmediata.' },
    { type: 'mc', q: 'I think Peru ___ the match.', options: ['will win', 'is winning at'], answer: 0, explain: 'Predicción por opinión.' },
    { type: 'mc', q: 'Why are you taking your bag? — I ___ some milk.', options: ["'m going to buy", "'ll buy"], answer: 0, explain: 'Ya decidido.' },
    { type: 'mc', q: "Don't call at 3. I ___ a client.", options: ["'ll be meeting", "'ll have met", 'meet'], answer: 0, explain: 'En progreso a esa hora.' },
    { type: 'listen', say: "I'm going to apply for that job.", options: ["I'm going to apply for that job.", 'I applied for that job.', "I'm going to reply to that job."], answer: 0, explain: 'apply for.' },
    { type: 'fill', q: "Watch ___ ! You're going to fall!", answers: ['out'], explain: 'watch out.' },
    { type: 'fill', q: "I promise I ___ tell anyone. (negativa, promesa)", answers: ["won't", 'will not'], explain: "Promesa negativa → won't." },
    { type: 'fix', q: 'Corrige: "I meet the dentist on Monday at 10."', answers: ["I'm seeing the dentist on Monday at 10.", "I'm meeting the dentist on Monday at 10.", 'I am seeing the dentist on Monday at 10.', "I'm seeing the dentist on Monday at 10"], explain: 'Cita personal → Present Continuous.' },
    { type: 'translate', dir: 'es-en', q: 'Voy a postular a ese trabajo.', answers: ["I'm going to apply for that job", 'I am going to apply for that job'], explain: 'Intención → going to.' },
    { type: 'order', words: ['get', "I'll", 'it'], answer: "I'll get it", explain: 'Decisión espontánea.' }
  ],
  summary: {
    rules: ['will: decisión ahora, oferta, promesa, opinión.', 'going to: intención o evidencia.', 'Present Continuous: cita; Present Simple: horario.', 'will be -ing / will have + participio.'],
    avoid: ['going to para decisiones espontáneas.', 'Present Simple para citas personales.'],
    remember: '¿Cuándo lo decidiste? Esa es la clave.'
  },
  sources: [
    { name: 'Wikipedia — Uses of English verb forms (future)', url: 'https://en.wikipedia.org/wiki/Uses_of_English_verb_forms' },
    { name: 'Wikipedia — Going-to future', url: 'https://en.wikipedia.org/wiki/Going-to_future' }
  ],
  verification: 'Contraste de formas de futuro (will, going to, presente continuo, presente simple, futuro continuo y perfecto) revisado con la descripción de usos verbales del inglés y la descripción del futuro con going to. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
