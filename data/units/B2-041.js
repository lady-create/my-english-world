export default {
  id: 'B2-041',
  objective: 'Hacer deducciones seguras sobre el pasado con must have + participio (seguro que sí) y can\'t / couldn\'t have + participio (seguro que no).',
  learn: [
    'must have + participio = estoy casi seguro de que pasó: She must have left early. (su carro no está)',
    'can\'t have / couldn\'t have + participio = estoy casi seguro de que NO pasó: He can\'t have seen us. (estaba de espaldas)',
    '✗ mustn\'t have para deducciones negativas: se dice can\'t have.',
    'Con progresivo: must have been + -ing: You must have been dreaming.'
  ],
  realLife: 'Para sacar conclusiones lógicas sobre lo que pasó: misterios cotidianos, objetos perdidos, comportamientos raros de otros.',
  prereq: ['B1-068 Must and Can\'t for Deduction', 'B2-008 Would\'ve, Could\'ve: Real Pronunciation', 'B1-069 Might and Could for Possibility'],
  sections: [
    { type: 'grammar', title: '1. Presente vs. pasado', html: `
<table class="t"><tr><th></th><th>Presente</th><th>Pasado</th></tr>
<tr><td>Seguro que sí</td><td><i>She <b>must be</b> tired.</i></td><td><i>She <b>must have been</b> tired.</i></td></tr>
<tr><td>Seguro que no</td><td><i>He <b>can't be</b> at home.</i></td><td><i>He <b>can't have been</b> at home.</i></td></tr>
<tr><td>Acción</td><td><i>They <b>must know</b>.</i></td><td><i>They <b>must have known</b>.</i></td></tr>
<tr><td>Progresivo</td><td><i>You <b>must be joking</b>.</i></td><td><i>You <b>must have been joking</b>.</i></td></tr></table>
<div class="card inner"><p>La deducción se basa en pruebas: <i>The ground is wet. It <b>must have rained</b>.</i> · <i>She got 20/20. She <b>can't have found</b> it difficult.</i></p></div>` },
    { type: 'grammar', title: '2. Errores típicos', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>He mustn't have seen us.</i></td><td><i>He <b>can't have</b> seen us.</i></td></tr>
<tr><td><i>She must left early.</i></td><td><i>She must <b>have left</b> early.</i></td></tr>
<tr><td><i>They must had known.</i></td><td><i>They must <b>have known</b>.</i></td></tr></table>
<div class="card inner"><p><b>must have ≠ had to:</b> <i>She <b>must have</b> worked late</i> (deduzco) vs. <i>She <b>had to</b> work late</i> (tuvo la obligación).</p>
<p><i>couldn't have</i> funciona igual que <i>can't have</i>: <i>He <b>couldn't have</b> done it alone.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'deduce', es: 'deducir', sounds: 'di-DÚUS', ipa: 'dɪˈdus', ex: 'From the clues, I deduced the answer.', exEs: 'Por las pistas, deduje la respuesta.', notes: '' },
      { en: 'clue', es: 'pista', sounds: 'KLÚU', ipa: 'ˈklu', ex: 'The detective found a clue.', exEs: 'El detective encontró una pista.', notes: '' },
      { en: 'evidence', es: 'prueba(s)', sounds: 'É-vi-dens', ipa: 'ˈɛvədəns', ex: 'Based on the evidence, he must have left.', exEs: 'Según las pruebas, debe de haberse ido.', notes: '' },
      { en: 'wet', es: 'mojado', sounds: 'UÉT', ipa: 'ˈwɛt', ex: 'The street is wet. It must have rained.', exEs: 'La calle está mojada. Debe de haber llovido.', notes: '' },
      { en: 'footprints', es: 'huellas (de pies)', sounds: 'FÚT-prints', ipa: 'ˈfʊtˌprɪnts', ex: 'There are footprints in the snow.', exEs: 'Hay huellas en la nieve.', notes: '' },
      { en: 'drop', es: 'dejar caer, caérsele a uno', sounds: 'DRÓP', ipa: 'ˈdrɑp', ex: 'I must have dropped my keys.', exEs: 'Se me deben de haber caído las llaves.', notes: '' },
      { en: 'oversleep', es: 'quedarse dormido', sounds: 'ou-ver-SLÍIP', ipa: 'ˌoʊvərˈslip', ex: 'He must have overslept.', exEs: 'Debe de haberse quedado dormido.', notes: 'overslept.' },
      { en: 'notice', es: 'darse cuenta, notar', sounds: 'NÓU-tis', ipa: 'ˈnoʊtəs', ex: "She can't have noticed.", exEs: 'No puede haberse dado cuenta.', notes: '' },
      { en: 'mistake', es: 'confundir; error', sounds: 'mis-TÉIK', ipa: 'mɪˈsteɪk', ex: 'You must have mistaken me for someone else.', exEs: 'Debes de haberme confundido con otra persona.', notes: '' },
      { en: 'alone', es: 'solo', sounds: 'a-LÓUN', ipa: 'əˈloʊn', ex: "He couldn't have done it alone.", exEs: 'No pudo haberlo hecho solo.', notes: '' },
      { en: 'dream', es: 'soñar', sounds: 'DRÍIM', ipa: 'ˈdrim', ex: 'You must have been dreaming.', exEs: 'Debes de haber estado soñando.', notes: '' },
      { en: 'definitely', es: 'definitivamente, seguro', sounds: 'DÉ-fi-nit-li', ipa: 'ˈdɛfənətli', ex: 'It was definitely her.', exEs: 'Seguro que era ella.', notes: '' }
    ] },
    { type: 'pron', title: '4. must\'ve y can\'t have', html: `<p><i>must have</i> → /ˈmʌstəv/ ("mást-ov"); a veces la t casi desaparece: "más-ov". <i>can't have</i> → /ˈkænt əv/; en inglés americano la t de <i>can't</i> es muy débil, así que la diferencia con <i>can</i> está en la vocal larga y fuerte: <b>KÁNT</b>.</p>`,
      items: [{ en: 'She must have left early.', ipa: 'ʃi ˈmʌstəv ˈlɛft ˈərli' }, { en: "He can't have seen us.", ipa: 'hi ˈkænt əv ˈsin ʌs' }, { en: 'You must have been dreaming.', ipa: 'ju ˈmʌstəv bɪn ˈdrimɪŋ' }, { en: 'definitely', ipa: 'ˈdɛfənətli' }] },
    { type: 'secrets', items: [
      { t: 'Estilo detective', d: 'Las novelas y series de detectives están llenas de must have y can\'t have: "The thief must have come through the window."' },
      { t: '"You must be joking!"', d: 'En presente, "You must be joking/kidding!" significa "¡No puede ser! ¿Es broma?". Muy útil para reaccionar.' },
      { t: 'mustn\'t no deduce', d: 'mustn\'t significa prohibición ("You mustn\'t smoke here"). Para deducir que algo no pasó, usa siempre can\'t have.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: ¿dónde están las llaves?', lines: [
      { who: 'Mila', en: "I can't find my keys anywhere!", es: '¡No encuentro mis llaves por ningún lado!' },
      { who: 'Sam', en: "You must have left them in the car.", es: 'Debes de haberlas dejado en el carro.' },
      { who: 'Mila', en: "I can't have left them in the car. I used them to open the door!", es: 'No puedo haberlas dejado en el carro. ¡Las usé para abrir la puerta!' },
      { who: 'Sam', en: "Then you must have put them down when you came in.", es: 'Entonces debes de haberlas dejado en algún sitio al entrar.' },
      { who: 'Mila', en: "Oh! They're in the fridge. I must have been really tired last night.", es: '¡Ah! Están en la refri. Debo de haber estado muy cansada anoche.' },
      { who: 'Sam', en: "In the fridge? You must be joking!", es: '¿En la refri? ¡Debes de estar bromeando!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The street is wet. It ___ rained.', options: ['must have', "can't have", 'mustn\'t have'], answer: 0, explain: 'Deducción positiva.' },
    { type: 'mc', q: 'He was facing the other way. He ___ seen us.', options: ["can't have", 'must have', "mustn't have"], answer: 0, explain: 'Deducción negativa → can\'t have.' },
    { type: 'mc', q: '"She must have worked late" significa…', options: ['Deduzco que trabajó hasta tarde.', 'Tuvo la obligación de trabajar tarde.', 'Debe trabajar tarde mañana.'], answer: 0, explain: 'Deducción, no obligación.' },
    { type: 'fill', q: 'I must have ___ my keys. (dejado caer: drop)', answers: ['dropped'], explain: 'must have + participio.' },
    { type: 'fill', q: 'You must have ___ dreaming. (be)', answers: ['been'], explain: 'must have been + -ing.' },
    { type: 'fill', q: "He couldn't have done it ___ . (solo)", answers: ['alone', 'by himself', 'on his own'], explain: 'alone.' },
    { type: 'match', pairs: [['clue', 'pista'], ['footprints', 'huellas'], ['oversleep', 'quedarse dormido'], ['notice', 'notar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She mustn\'t have heard me; she didn\'t answer."', answers: ["She can't have heard me; she didn't answer.", "She couldn't have heard me; she didn't answer.", "She can't have heard me, she didn't answer."], explain: 'can\'t have.' },
    { type: 'translate', dir: 'es-en', q: 'Debe de haberse quedado dormido.', answers: ['He must have overslept', 'She must have overslept'], explain: 'must have + participio.' },
    { type: 'speak', say: "I can't have left them in the car.", es: '"KÁNT-ov".' },
    { type: 'write', q: 'Mira estas pistas y escribe 4 deducciones con must have / can\'t have: Tu compañero de casa llegó con el pelo mojado, una bolsa de compras vacía, sonriendo, y sin su paraguas.', model: "He must have got caught in the rain. He can't have taken his umbrella with him. He must have gone shopping, but he can't have bought much. He must have had a good day, because he's smiling.", checklist: ['Al menos 2 con must have', 'Al menos 2 con can\'t have', 'Participio correcto'] }
  ],
  test: [
    { type: 'mc', q: 'She got 20 out of 20. She ___ found the exam difficult.', options: ["can't have", 'must have', 'must'], answer: 0, explain: 'Negativa.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['They must have known.', 'They must had known.', 'They must knew.'], answer: 0, explain: 'must have + participio.' },
    { type: 'mc', q: '"You must have mistaken me for someone else." Significa…', options: ['Debes de haberme confundido con otra persona.', 'Debes confundirme.', 'Tienes que equivocarte.'], answer: 0, explain: 'Deducción.' },
    { type: 'mc', q: 'mustn\'t se usa para…', options: ['prohibición', 'deducción negativa en pasado', 'posibilidad'], answer: 0, explain: 'mustn\'t = prohibido.' },
    { type: 'listen', say: 'She must have left early.', options: ['She must have left early.', 'She must leave early.', "She can't have left early."], answer: 0, explain: 'must have left.' },
    { type: 'fill', q: 'There are footprints. Someone must ___ walked here.', answers: ['have'], explain: 'must have.' },
    { type: 'fill', q: "She can't have ___ . She was busy. (notar: notice)", answers: ['noticed'], explain: 'noticed.' },
    { type: 'fix', q: 'Corrige: "He must overslept this morning."', answers: ['He must have overslept this morning.'], explain: 'must have + participio.' },
    { type: 'translate', dir: 'es-en', q: 'No puede haberlo hecho solo.', answers: ["He can't have done it alone", "He couldn't have done it alone", "She can't have done it alone", "She couldn't have done it alone", "He can't have done it by himself", "She can't have done it by herself"], explain: "can't have." },
    { type: 'order', words: ['must', 'It', 'have', 'rained'], answer: 'It must have rained', explain: 'must have + participio.' }
  ],
  summary: {
    rules: ['must have + participio = seguro que sí (pasado).', "can't / couldn't have + participio = seguro que no.", 'must have been + -ing para acciones en progreso.'],
    avoid: ["mustn't have para deducir.", 'must + pasado (must left).', 'Confundir must have (deducción) y had to (obligación).'],
    remember: 'Pruebas → must have / can\'t have.'
  },
  sources: [
    { name: 'Wikipedia — English modal auxiliary verbs (must have, can\'t have)', url: 'https://en.wikipedia.org/wiki/English_modal_auxiliary_verbs' },
    { name: 'Wikipedia — Epistemic modality', url: 'https://en.wikipedia.org/wiki/Epistemic_modality' }
  ],
  verification: 'must have como conclusión ("Sue must have left") y can\'t have como imposibilidad ("He can\'t have done it") revisados con el artículo sobre los verbos modales ingleses; concepto de modalidad epistémica con el artículo correspondiente. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
