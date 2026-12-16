export default {
  id: 'B2-003',
  objective: 'Usar wish e if only + past perfect para lamentar cosas del pasado, y distinguirlo de wish + past simple (presente) y wish + would (quejas).',
  learn: [
    'Pasado: wish / if only + had + participio: I wish I had studied harder. (no estudié)',
    'Presente (repaso B1-027): wish + past simple: I wish I lived closer. (no vivo cerca)',
    'Quejas sobre el comportamiento de otros: wish + would: I wish you would stop interrupting.',
    'If only es más fuerte y emotivo que I wish: If only I hadn\'t said that!'
  ],
  realLife: 'Para expresar arrepentimiento, consolar a alguien, hablar de oportunidades perdidas y quejarte con educación.',
  prereq: ['B1-027 Wish + Past', 'B2-001 Third Conditional', 'B1-006 Past Perfect'],
  sections: [
    { type: 'grammar', title: '1. Tres usos de wish', html: `
<table class="t"><tr><th>Estructura</th><th>Tiempo</th><th>Ejemplo</th></tr>
<tr><td>wish + past simple</td><td>presente irreal</td><td><i>I wish I <b>had</b> a car.</i> (no tengo)</td></tr>
<tr><td>wish + past perfect</td><td>pasado irreal</td><td><i>I wish I <b>had bought</b> that car.</i> (no lo compré)</td></tr>
<tr><td>wish + would</td><td>queja / deseo de cambio</td><td><i>I wish it <b>would stop</b> raining.</i></td></tr></table>
<div class="card inner"><p>Con el pasado, la estructura es la misma que la parte <i>if</i> del tercer condicional: <i>I wish I <b>had known</b></i> = <i>If only I <b>had known</b></i>.</p></div>` },
    { type: 'grammar', title: '2. If only y errores típicos', html: `
<p><i>If only</i> va al principio de la oración y suena más dramático: <i>If only I had listened to you!</i> (¡Ojalá te hubiera hecho caso!)</p>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>I wish I didn't say that.</i> (pasado)</td><td><i>I wish I <b>hadn't said</b> that.</i></td></tr>
<tr><td><i>I wish I would have gone.</i></td><td><i>I wish I <b>had gone</b>.</i></td></tr>
<tr><td><i>I wish I would be taller.</i></td><td><i>I wish I <b>were</b> taller.</i> (no se usa would contigo mismo)</td></tr></table>
<div class="card inner"><p>En español decimos "ojalá hubiera…", y eso corresponde a <b>had + participio</b>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'if only', es: 'ojalá, si tan solo', sounds: 'if ÓUN-li', ipa: 'ɪf ˈoʊnli', ex: 'If only I had known!', exEs: '¡Si tan solo lo hubiera sabido!', notes: '' },
      { en: 'listen to (someone)', es: 'hacer caso a (alguien)', sounds: 'LÍ-sen tu', ipa: 'ˈlɪsən tu', ex: 'I wish I had listened to my mom.', exEs: 'Ojalá le hubiera hecho caso a mi mamá.', notes: '' },
      { en: 'chance', es: 'oportunidad', sounds: 'CHÁNS', ipa: 'ˈtʃæns', ex: 'I wish I had taken the chance.', exEs: 'Ojalá hubiera aprovechado la oportunidad.', notes: '' },
      { en: 'interrupt', es: 'interrumpir', sounds: 'in-te-RÁPT', ipa: 'ˌɪntəˈrʌpt', ex: 'I wish you would stop interrupting.', exEs: 'Ojalá dejaras de interrumpir.', notes: '' },
      { en: 'take a photo', es: 'tomar una foto', sounds: 'teik a FÓU-tou', ipa: 'ˌteɪk ə ˈfoʊtoʊ', ex: 'I wish I had taken more photos.', exEs: 'Ojalá hubiera tomado más fotos.', notes: '' },
      { en: 'keep in touch', es: 'mantener el contacto', sounds: 'kiip in TÁCH', ipa: 'ˌkip ɪn ˈtʌtʃ', ex: 'I wish we had kept in touch.', exEs: 'Ojalá hubiéramos mantenido el contacto.', notes: '' },
      { en: 'spend (money)', es: 'gastar (dinero)', sounds: 'SPÉND', ipa: 'ˈspɛnd', ex: "I wish I hadn't spent so much.", exEs: 'Ojalá no hubiera gastado tanto.', notes: '' },
      { en: 'complain', es: 'quejarse', sounds: 'kom-PLÉIN', ipa: 'kəmˈpleɪn', ex: 'He always complains.', exEs: 'Siempre se queja.', notes: '' },
      { en: 'childhood', es: 'infancia', sounds: 'CHÁILD-jud', ipa: 'ˈtʃaɪldˌhʊd', ex: 'I wish I had learned piano in my childhood.', exEs: 'Ojalá hubiera aprendido piano en mi infancia.', notes: '' },
      { en: 'speak up', es: 'hablar, decir lo que piensas', sounds: 'spiik ÁP', ipa: 'ˌspik ˈʌp', ex: 'I wish I had spoken up in the meeting.', exEs: 'Ojalá hubiera dicho algo en la reunión.', notes: '' },
      { en: 'too late', es: 'demasiado tarde', sounds: 'tuu LÉIT', ipa: 'ˈtu ˈleɪt', ex: "It's too late now.", exEs: 'Ya es demasiado tarde.', notes: '' },
      { en: 'look back', es: 'mirar atrás, recordar', sounds: 'luk BÁK', ipa: 'ˌlʊk ˈbæk', ex: 'When I look back, I wish I had traveled more.', exEs: 'Cuando miro atrás, ojalá hubiera viajado más.', notes: '' }
    ] },
    { type: 'pron', title: '4. I wish I\'d… / I wish I hadn\'t…', html: `<p>En el habla, <i>I had</i> se contrae: <i>I wish I'd known</i> /aɪ ˈwɪʃ aɪd ˈnoʊn/. Atención: <i>I'd</i> casi desaparece, así que escucha el participio (<i>known</i>, <i>gone</i>, <i>said</i>) para saber que es pasado. <i>If only</i> lleva fuerza en <b>ON</b>: /ɪf ˈoʊnli/.</p>`,
      items: [{ en: "I wish I'd known.", ipa: 'aɪ ˈwɪʃ aɪd ˈnoʊn' }, { en: "I wish I hadn't said that.", ipa: 'aɪ ˈwɪʃ aɪ ˈhædənt ˈsɛd ˈðæt' }, { en: 'If only I had listened!', ipa: 'ɪf ˈoʊnli aɪ həd ˈlɪsənd' }, { en: 'childhood', ipa: 'ˈtʃaɪldˌhʊd' }] },
    { type: 'secrets', items: [
      { t: 'Wish no es "desear" a secas', d: 'Para deseos posibles se usa hope: "I hope you pass" (espero que apruebes). Wish es para lo imposible o lo que ya no se puede cambiar.' },
      { t: 'La excepción de las felicitaciones', d: 'En "I wish you a happy birthday" o "We wish you luck", wish va con sustantivo y significa desear algo bueno. Es otro uso.' },
      { t: 'If only… sin terminar', d: 'Muchas veces se dice solo "If only…" con un suspiro, y el contexto completa la idea.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un reencuentro', lines: [
      { who: 'Diego', en: 'I saw photos of our school trip yesterday. So many memories!', es: 'Ayer vi fotos de nuestro viaje escolar. ¡Cuántos recuerdos!' },
      { who: 'Carla', en: "Oh, I wish I had gone. My parents didn't let me.", es: 'Ay, ojalá hubiera ido. Mis papás no me dejaron.' },
      { who: 'Diego', en: "And I wish I had taken more photos. I only have five.", es: 'Y yo ojalá hubiera tomado más fotos. Solo tengo cinco.' },
      { who: 'Carla', en: "Do you still talk to Martín?", es: '¿Todavía hablas con Martín?' },
      { who: 'Diego', en: "No. If only we had kept in touch! He moved abroad.", es: 'No. ¡Si tan solo hubiéramos mantenido el contacto! Se mudó al extranjero.' },
      { who: 'Carla', en: "Well, it's not too late. I wish people would use email more often, though!", es: 'Bueno, no es demasiado tarde. ¡Aunque ojalá la gente usara más el correo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I wish I ___ harder for the exam last week.', options: ['had studied', 'studied', 'would study'], answer: 0, explain: 'Pasado → had + participio.' },
    { type: 'mc', q: 'I wish I ___ a bigger apartment. (ahora no lo tengo)', options: ['had', 'had had', 'would have'], answer: 0, explain: 'Presente → past simple.' },
    { type: 'mc', q: 'I wish you ___ leaving your clothes on the floor!', options: ['would stop', 'stopped', 'had stopped'], answer: 0, explain: 'Queja sobre el comportamiento de otro → would.' },
    { type: 'fill', q: "I wish I ___ said that. It hurt her feelings. (negativo)", answers: ["hadn't", 'had not'], explain: "hadn't + participio." },
    { type: 'fill', q: '___ only I had listened to you!', answers: ['If'], explain: 'If only…' },
    { type: 'fill', q: 'I wish we had kept in ___ .', answers: ['touch'], explain: 'keep in touch.' },
    { type: 'match', pairs: [['speak up', 'decir lo que piensas'], ['complain', 'quejarse'], ['childhood', 'infancia'], ['look back', 'mirar atrás']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I wish I would have taken that chance."', answers: ['I wish I had taken that chance.', "I wish I'd taken that chance."], explain: 'wish + had + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Ojalá no hubiera gastado tanto dinero.', answers: ["I wish I hadn't spent so much money", 'I wish I had not spent so much money', "If only I hadn't spent so much money"], explain: 'wish + hadn\'t + participio.' },
    { type: 'speak', say: "I wish I'd known about the party.", es: 'Contrae "I\'d".' },
    { type: 'write', q: 'Escribe 3 deseos: uno sobre el presente, uno sobre el pasado y una queja con would.', model: "I wish I had more free time. I wish I had learned English when I was a child. I wish my neighbors would turn down their music at night.", checklist: ['wish + past simple (presente)', 'wish + had + participio (pasado)', 'wish + would (queja)'] }
  ],
  test: [
    { type: 'mc', q: "If only I ___ my umbrella! I'm soaking wet.", options: ['had brought', 'brought', 'would bring'], answer: 0, explain: 'Pasado (no lo traje) → had + participio.' },
    { type: 'mc', q: 'I wish I ___ taller. (presente)', options: ['were', 'would be', 'had been'], answer: 0, explain: 'Presente → were.' },
    { type: 'mc', q: '¿Cuál expresa arrepentimiento por el pasado?', options: ["I wish I hadn't eaten so much.", "I wish I didn't eat so much.", "I hope I didn't eat so much."], answer: 0, explain: "hadn't eaten." },
    { type: 'mc', q: 'Para un deseo posible ("espero que llegues bien") se usa…', options: ['hope', 'wish'], answer: 0, explain: 'hope = deseo posible.' },
    { type: 'listen', say: "I wish I hadn't said that.", options: ["I wish I hadn't said that.", "I wish I didn't say that.", "I wish you hadn't said that."], answer: 0, explain: "I … hadn't said." },
    { type: 'fill', q: 'I wish I had ___ more photos on the trip. (take)', answers: ['taken'], explain: 'taken.' },
    { type: 'fill', q: "It's too ___ now. (tarde)", answers: ['late'], explain: 'too late.' },
    { type: 'fix', q: 'Corrige: "I wish I didn\'t miss the bus this morning."', answers: ["I wish I hadn't missed the bus this morning.", 'I wish I had not missed the bus this morning.'], explain: 'Pasado → hadn\'t missed.' },
    { type: 'translate', dir: 'es-en', q: 'Ojalá hubiera dicho algo en la reunión.', answers: ['I wish I had spoken up in the meeting', "I wish I'd spoken up in the meeting", 'I wish I had said something in the meeting', "I wish I'd said something in the meeting", 'If only I had spoken up in the meeting', 'If only I had said something in the meeting'], explain: 'wish + had + participio.' },
    { type: 'order', words: ['I', 'wish', 'had', 'I', 'listened', 'you', 'to'], answer: 'I wish I had listened to you', explain: 'wish + past perfect.' }
  ],
  summary: {
    rules: ['wish/if only + had + participio = arrepentimiento por el pasado.', 'wish + past simple = presente irreal.', 'wish + would = queja sobre lo que hace otro.'],
    avoid: ['wish + would have.', 'Pasado simple para hablar del pasado.', 'wish para deseos posibles (usa hope).'],
    remember: '"Ojalá hubiera…" = I wish I had…'
  },
  sources: [
    { name: 'Wikipedia — English subjunctive (wish + past forms)', url: 'https://en.wikipedia.org/wiki/English_subjunctive' },
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' }
  ],
  verification: 'wish + forma pasada (I wish she were here) revisado con el artículo sobre el subjuntivo inglés; wish + past perfect y wish + would siguen el uso estándar de gramáticas de aprendizaje (el artículo no los detalla). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
