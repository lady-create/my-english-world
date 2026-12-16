export default {
  id: 'B2-008',
  objective: 'Reconocer y pronunciar las formas reducidas would\'ve, could\'ve, should\'ve, might\'ve y must\'ve, y sus negativos, tal como suenan en el inglés real.',
  learn: [
    'have se reduce a /əv/ tras los modales: would\'ve /ˈwʊdəv/, could\'ve /ˈkʊdəv/, should\'ve /ˈʃʊdəv/.',
    'Negativos: wouldn\'t have /ˈwʊdənəv/, couldn\'t have /ˈkʊdənəv/, shouldn\'t have /ˈʃʊdənəv/.',
    'En el habla rápida la /v/ puede desaparecer antes de consonante: "I could\'ve been" → "kúda-bin" (no se escribe así).',
    'Por escrito: would have o would\'ve. ✗ Nunca "would of" ni "woulda" en textos formales.'
  ],
  realLife: 'Para entender películas, canciones y conversaciones rápidas, y para sonar natural al hablar del pasado irreal.',
  prereq: ['B2-001 Third Conditional', 'B2-004 Expressing Regret', "B1-029 How 'd Sounds"],
  sections: [
    { type: 'grammar', title: '1. Del texto al sonido', html: `
<table class="t"><tr><th>Escrito</th><th>Contracción</th><th>Suena como</th></tr>
<tr><td>would have</td><td>would've</td><td>/ˈwʊdəv/ "wúd-ov"</td></tr>
<tr><td>could have</td><td>could've</td><td>/ˈkʊdəv/ "kúd-ov"</td></tr>
<tr><td>should have</td><td>should've</td><td>/ˈʃʊdəv/ "shúd-ov"</td></tr>
<tr><td>might have</td><td>might've</td><td>/ˈmaɪtəv/ "máit-ov"</td></tr>
<tr><td>must have</td><td>must've</td><td>/ˈmʌstəv/ "mást-ov"</td></tr>
<tr><td>wouldn't have</td><td>—</td><td>/ˈwʊdənəv/ "wúd-n-ov"</td></tr></table>
<div class="card inner"><p>En inglés americano, la <b>t</b> y la <b>d</b> entre vocales suelen sonar como una <b>r</b> suave muy rápida (flap): <i>might've</i> → "mái-<b>r</b>ov", <i>could've</i> → "kú-<b>r</b>ov".</p></div>` },
    { type: 'grammar', title: '2. Escuchar el pasado escondido', html: `
<p>Como <i>have</i> casi desaparece, la pista para saber que es pasado es el <b>participio</b>:</p>
<table class="t"><tr><th>Oyes</th><th>Es</th></tr>
<tr><td>"I could go"</td><td><i>I could go</i> (presente/futuro)</td></tr>
<tr><td>"I kúd-ov gone"</td><td><i>I could have gone</i> (pasado)</td></tr>
<tr><td>"You shúd-n-ov told her"</td><td><i>You shouldn't have told her</i></td></tr></table>
<div class="card inner"><p><b>"Woulda, coulda, shoulda"</b> es una expresión informal que escucharás para burlarse de alguien que se lamenta demasiado: <i>Woulda, coulda, shoulda — it's done now.</i> Es oral; no la escribas en textos serios.</p></div>` },
    { type: 'vocab', title: '3. Frases para practicar', items: [
      { en: "I would've helped.", es: 'Te habría ayudado.', sounds: 'ai WÚD-ov jelpt', ipa: 'aɪ ˈwʊdəv ˈhɛlpt', ex: "If you'd asked, I would've helped.", exEs: 'Si me hubieras pedido, te habría ayudado.', notes: '' },
      { en: "You could've told me.", es: 'Me lo podrías haber dicho.', sounds: 'yu KÚD-ov tould mi', ipa: 'ju ˈkʊdəv ˈtoʊld mi', ex: "You could've told me earlier!", exEs: '¡Me lo podrías haber dicho antes!', notes: 'Queja suave.' },
      { en: "I should've known.", es: 'Debí saberlo.', sounds: 'ai SHÚD-ov noun', ipa: 'aɪ ˈʃʊdəv ˈnoʊn', ex: "I should've known it was a joke.", exEs: 'Debí saber que era una broma.', notes: '' },
      { en: "It might've been him.", es: 'Pudo haber sido él.', sounds: 'it MÁIT-ov bin jim', ipa: 'ɪt ˈmaɪtəv bɪn ˈhɪm', ex: "It might've been him at the door.", exEs: 'Pudo haber sido él en la puerta.', notes: '' },
      { en: "She must've left.", es: 'Debe de haberse ido.', sounds: 'shi MÁST-ov left', ipa: 'ʃi ˈmʌstəv ˈlɛft', ex: "Her car's gone. She must've left.", exEs: 'Su carro no está. Debe de haberse ido.', notes: 'Lo verás a fondo en B2-041.' },
      { en: "I wouldn't have known.", es: 'No lo habría sabido.', sounds: 'ai WÚD-n-ov noun', ipa: 'aɪ ˈwʊdənəv ˈnoʊn', ex: "Without you, I wouldn't have known.", exEs: 'Sin ti, no lo habría sabido.', notes: '' },
      { en: "You shouldn't have.", es: 'No te hubieras molestado.', sounds: 'yu SHÚD-n-ov', ipa: 'ju ˈʃʊdənəv', ex: "A gift? Oh, you shouldn't have!", exEs: '¿Un regalo? ¡Ay, no te hubieras molestado!', notes: 'Frase fija para agradecer.' },
      { en: "It could've been worse.", es: 'Podría haber sido peor.', sounds: 'it KÚD-ov bin uers', ipa: 'ɪt ˈkʊdəv bɪn ˈwərs', ex: "Only a scratch? It could've been worse.", exEs: '¿Solo un rasguño? Podría haber sido peor.', notes: 'Para consolar.' },
      { en: "I couldn't have done it without you.", es: 'No lo habría logrado sin ti.', sounds: 'ai KÚD-n-ov dan it', ipa: 'aɪ ˈkʊdənəv ˈdʌn ɪt wɪˈðaʊt ju', ex: "Thanks! I couldn't have done it without you.", exEs: '¡Gracias! No lo habría logrado sin ti.', notes: '' },
      { en: 'reduced form', es: 'forma reducida', sounds: 'ri-DÚUST form', ipa: 'rɪˈdust ˈfɔrm', ex: "'ve is a reduced form of have.", exEs: "'ve es una forma reducida de have.", notes: '' },
      { en: 'flap t', es: 't suave (como r)', sounds: 'FLÁP tii', ipa: 'ˈflæp ˈti', ex: 'In "might\'ve", the t is often a flap.', exEs: 'En "might\'ve" la t suele ser suave.', notes: '' },
      { en: 'catch (words)', es: 'entender, captar (palabras)', sounds: 'KÁCH', ipa: 'ˈkætʃ', ex: "Sorry, I didn't catch that.", exEs: 'Perdón, no entendí eso.', notes: '' }
    ] },
    { type: 'pron', title: '4. Práctica de reducción', html: `<p>Repite cada frase tres veces: primero lento y completo (<i>could have</i>), luego con la contracción (<i>could've</i>) y finalmente rápido, uniendo todo. La sílaba fuerte es el modal y el verbo principal; <i>have</i> nunca lleva fuerza aquí.</p>`,
      items: [{ en: "I would've helped.", ipa: 'aɪ ˈwʊdəv ˈhɛlpt' }, { en: "You could've told me.", ipa: 'ju ˈkʊdəv ˈtoʊld mi' }, { en: "I shouldn't have said that.", ipa: 'aɪ ˈʃʊdənəv ˈsɛd ˈðæt' }, { en: "It might've been him.", ipa: 'ɪt ˈmaɪtəv bɪn ˈhɪm' }, { en: "It could've been worse.", ipa: 'ɪt ˈkʊdəv bɪn ˈwərs' }] },
    { type: 'secrets', items: [
      { t: 'Por qué existe "would of"', d: 'Como would\'ve y "would of" suenan exactamente igual, muchos nativos escriben mal. Si lo ves en internet, ya sabes que es un error ortográfico.' },
      { t: '"You shouldn\'t have!"', d: 'Cuando alguien te da un regalo, decir "Oh, you shouldn\'t have!" es una forma de agradecer con modestia. No es una crítica.' },
      { t: 'Escucha el participio', d: 'En una conversación rápida, si oyes "been", "gone", "done", "known" justo después de un modal, casi seguro hay un have escondido.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: después del partido', lines: [
      { who: 'Leo', en: "We lost 2–1. We should've won that game.", es: 'Perdimos 2 a 1. Debimos ganar ese partido.' },
      { who: 'Mara', en: "If the referee had seen that foul, it would've been different.", es: 'Si el árbitro hubiera visto esa falta, habría sido distinto.' },
      { who: 'Leo', en: "And I could've scored in the last minute. I missed an easy shot.", es: 'Y yo pude haber marcado en el último minuto. Fallé un tiro fácil.' },
      { who: 'Mara', en: "Woulda, coulda, shoulda! It could've been worse. We're still in the tournament.", es: '¡Habría, podría, debería! Podría haber sido peor. Seguimos en el torneo.' },
      { who: 'Leo', en: "True. I couldn't have played better with this knee, anyway.", es: 'Cierto. De todas formas no habría podido jugar mejor con esta rodilla.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: "I could've helped you.", options: ["I could've helped you.", 'I could help you.', "I can't help you."], answer: 0, explain: "could've + helped." },
    { type: 'listen', say: "You shouldn't have told her.", options: ["You shouldn't have told her.", 'You should have told her.', "You shouldn't tell her."], answer: 0, explain: "shouldn't have + told." },
    { type: 'mc', q: '¿Cómo se escribe correctamente lo que suena "wúd-ov"?', options: ["would've / would have", 'would of', 'woulda'], answer: 0, explain: 'Nunca "would of".' },
    { type: 'mc', q: 'Alguien te da un regalo y dices "Oh, you shouldn\'t have!". Significa…', options: ['Gracias, no te hubieras molestado.', 'Hiciste mal.', 'No me gusta.'], answer: 0, explain: 'Frase fija de agradecimiento.' },
    { type: 'listen-type', say: "It could've been worse.", answers: ["It could've been worse", 'It could have been worse'], explain: "could've been." },
    { type: 'fill', q: "I should've ___ it was a joke. (know)", answers: ['known'], explain: 'Participio: known.' },
    { type: 'match', pairs: [["would've", '/ˈwʊdəv/'], ["might've", '/ˈmaɪtəv/'], ["must've", '/ˈmʌstəv/'], ["wouldn't have", '/ˈwʊdənəv/']], explain: 'Formas reducidas.' },
    { type: 'fix', q: 'Corrige: "I would of come if you had invited me."', answers: ['I would have come if you had invited me.', "I would've come if you had invited me.", "I would have come if you'd invited me.", "I would've come if you'd invited me."], explain: 'would have / would\'ve.' },
    { type: 'translate', dir: 'es-en', q: 'No lo habría logrado sin ti.', answers: ["I couldn't have done it without you", 'I could not have done it without you', "I wouldn't have done it without you", "I couldn't have made it without you"], explain: "couldn't have + participio." },
    { type: 'speak', say: "I couldn't have done it without you.", es: '"kúd-n-ov dan it".' },
    { type: 'write', q: 'Escribe 3 frases sobre un día que salió mal, una con should\'ve, otra con could\'ve y otra con wouldn\'t have. Luego léelas en voz alta con las formas reducidas.', model: "I should've charged my phone the night before. I could've taken a taxi, but I didn't have cash. If I'd checked the map, I wouldn't have got lost.", checklist: ["should've + participio", "could've + participio", "wouldn't have + participio"] }
  ],
  test: [
    { type: 'listen', say: "She must've left early.", options: ["She must've left early.", 'She must leave early.', "She mustn't leave early."], answer: 0, explain: "must've + left." },
    { type: 'listen', say: "I wouldn't have known.", options: ["I wouldn't have known.", "I won't know.", "I wouldn't know."], answer: 0, explain: "wouldn't have + known." },
    { type: 'listen-type', say: "You could've told me.", answers: ["You could've told me", 'You could have told me'], explain: "could've told." },
    { type: 'mc', q: 'En una conversación rápida, la pista más clara de que hay un "have" escondido es…', options: ['el participio que viene después', 'el volumen de la voz', 'la palabra "if"'], answer: 0, explain: 'been, gone, done, known…' },
    { type: 'mc', q: '"might\'ve" en inglés americano suele sonar…', options: ['"mái-rov", con una t suave', '"máit jav", con h fuerte', '"mait of" separado'], answer: 0, explain: 'Flap t + /əv/.' },
    { type: 'mc', q: '"Woulda, coulda, shoulda" se usa para…', options: ['burlarse de lamentos inútiles (informal)', 'escribir un informe', 'pedir permiso'], answer: 0, explain: 'Expresión oral e informal.' },
    { type: 'fill', q: "It might've ___ him at the door. (be)", answers: ['been'], explain: 'been.' },
    { type: 'fix', q: 'Corrige: "You should of called me."', answers: ['You should have called me.', "You should've called me."], explain: 'should have.' },
    { type: 'translate', dir: 'es-en', q: 'Podría haber sido peor.', answers: ["It could've been worse", 'It could have been worse'], explain: 'could have been.' },
    { type: 'order', words: ["shouldn't", 'I', 'have', 'that', 'said'], answer: "I shouldn't have said that", explain: "shouldn't have + participio." }
  ],
  summary: {
    rules: ["would've /ˈwʊdəv/, could've /ˈkʊdəv/, should've /ˈʃʊdəv/.", "wouldn't have /ˈwʊdənəv/.", 'El participio revela el have escondido.'],
    avoid: ['Escribir "would of".', 'Pronunciar have con fuerza.', 'Usar "woulda" en textos formales.'],
    remember: 'Se dice "wúd-ov", se escribe would have.'
  },
  sources: [
    { name: 'Wikipedia — Weak and strong forms in English', url: 'https://en.wikipedia.org/wiki/Weak_and_strong_forms_in_English' },
    { name: 'Wikipedia — Flapping', url: 'https://en.wikipedia.org/wiki/Flapping' }
  ],
  verification: 'Reducción de have a /əv/ revisada con el artículo sobre formas débiles; t/d suave (flap) en inglés americano según el artículo sobre flapping. "Woulda, coulda, shoulda" descrito como expresión oral informal. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
