export default {
  id: 'A2-076',
  objective: 'Usar el condicional cero (if + presente, presente) para hechos generales, hábitos e instrucciones: If you heat ice, it melts.',
  learn: [
    'Forma: If + presente simple, presente simple.',
    'Hechos y verdades generales: If you mix red and blue, you get purple.',
    'Hábitos: If I\'m tired, I go to bed early. (if ≈ when)',
    'Instrucciones: If + presente, imperativo: If you feel sick, call the doctor.'
  ],
  realLife: 'Para explicar cómo funcionan las cosas, dar instrucciones y consejos ("If you don\'t water plants, they die"), y entender manuales y avisos ("If the alarm rings, leave the building").',
  prereq: ['A2-075 When, Before, After', 'A1-048 Imperatives'],
  sections: [
    { type: 'grammar', title: '1. If + presente, presente', html: `
<p>El <b>condicional cero</b> habla de cosas que <b>siempre</b> pasan cuando se cumple la condición:</p>
<table class="t"><tr><th>Condición (if + presente)</th><th>Resultado (presente)</th></tr>
<tr><td>If you heat ice,</td><td>it <b>melts</b>.</td></tr>
<tr><td>If it rains,</td><td>the streets <b>get</b> wet.</td></tr>
<tr><td>If I drink coffee at night,</td><td>I <b>can't</b> sleep.</td></tr>
<tr><td>If you don't water plants,</td><td>they <b>die</b>.</td></tr></table>
<p>Aquí <b>if</b> significa casi lo mismo que <b>when</b> (cada vez que): <i>If / When I'm tired, I go to bed early.</i></p>
<p><b>Orden:</b> puedes invertir las partes. Sin coma si empieza el resultado: <i>Ice melts <b>if</b> you heat it.</i></p>` },
    { type: 'grammar', title: '2. Instrucciones y unless', html: `
<p><b>If + presente, imperativo</b> para dar instrucciones o consejos:</p>
<ul>
<li><i>If you feel sick, <b>call</b> the doctor.</i></li>
<li><i>If the alarm rings, <b>leave</b> the building.</i></li>
<li><i>If you don't understand, <b>ask</b> me.</i></li>
</ul>
<div class="card inner"><p><b>Unless</b> = <i>if … not</i> (a menos que):</p>
<p><i>I don't drive <b>unless</b> it's necessary.</i> = <i>I don't drive <b>if</b> it is<b>n't</b> necessary.</i></p></div>
<p>💡 Para <b>verdades generales</b> usa el presente en las dos partes: <i>If you heat ice, it melts.</i> Con <b>will</b> (<i>If it rains tomorrow, I'll stay home</i>) hablarías de una situación concreta del futuro: es el primer condicional, que estudiarás en B1.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'if', es: 'si (condición)', sounds: 'ÍF', ipa: 'ɪf', ex: 'If it rains, I take the bus.', exEs: 'Si llueve, tomo el bus.', notes: 'Sin tilde: si ≠ sí (yes).' },
      { en: 'unless', es: 'a menos que', sounds: 'an-LÉS', ipa: 'ənˈlɛs', ex: "I don't eat meat unless it's chicken.", exEs: 'No como carne a menos que sea pollo.', notes: '= if… not.' },
      { en: 'heat', es: 'calentar', sounds: 'JÍIT', ipa: 'ˈhit', ex: 'If you heat water to 100 °C, it boils.', exEs: 'Si calientas agua a 100 °C, hierve.', notes: '' },
      { en: 'melt', es: 'derretirse', sounds: 'MÉLT', ipa: 'ˈmɛlt', ex: 'Ice melts in the sun.', exEs: 'El hielo se derrite al sol.', notes: '' },
      { en: 'boil', es: 'hervir', sounds: 'BÓIL', ipa: 'ˈbɔɪl', ex: 'Water boils at 100 degrees Celsius.', exEs: 'El agua hierve a 100 grados Celsius.', notes: '' },
      { en: 'freeze', es: 'congelarse', sounds: 'FRÍIZ', ipa: 'ˈfriz', ex: 'Water freezes at 0 °C.', exEs: 'El agua se congela a 0 °C.', notes: 'Pasado: froze.' },
      { en: 'water (the plants)', es: 'regar (las plantas)', sounds: 'UÁ-rer', ipa: 'ˈwɔtər', ex: "If you don't water plants, they die.", exEs: 'Si no riegas las plantas, se mueren.', notes: 'water = agua y regar.' },
      { en: 'get wet', es: 'mojarse', sounds: 'guet UÉT', ipa: 'ˈɡɛt ˈwɛt', ex: 'If it rains, the streets get wet.', exEs: 'Si llueve, las calles se mojan.', notes: '' },
      { en: 'mix', es: 'mezclar', sounds: 'MÍKS', ipa: 'ˈmɪks', ex: 'If you mix red and blue, you get purple.', exEs: 'Si mezclas rojo y azul, obtienes morado.', notes: '' },
      { en: 'alarm', es: 'alarma', sounds: 'a-LÁRM', ipa: 'əˈlɑrm', ex: 'If the alarm rings, leave the building.', exEs: 'Si suena la alarma, sal del edificio.', notes: '' },
      { en: 'press', es: 'presionar, apretar', sounds: 'PRÉS', ipa: 'ˈprɛs', ex: 'If you press this button, the machine stops.', exEs: 'Si presionas este botón, la máquina se detiene.', notes: '' },
      { en: 'necessary', es: 'necesario', sounds: 'NÉ-se-se-ri', ipa: 'ˈnɛsəˌsɛri', ex: "I don't drive unless it's necessary.", exEs: 'No manejo a menos que sea necesario.', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación del condicional', html: `<p>La parte con <b>if</b> sube al final (queda "abierta") y el resultado baja: <i>If it rains ↗, I take the bus ↘.</i></p>`,
      items: [{ en: 'If it rains, I take the bus.', ipa: 'ɪf ɪt ˈreɪnz aɪ ˈteɪk ðə ˈbʌs' }, { en: 'If you heat ice, it melts.', ipa: 'ɪf ju ˈhit ˈaɪs ɪt ˈmɛlts' }, { en: 'unless', ipa: 'ənˈlɛs' }, { en: 'necessary', ipa: 'ˈnɛsəˌsɛri' }] },
    { type: 'secrets', items: [
      { t: 'Si ≠ sí', d: 'if = si (condición). yes = sí (afirmación). En español los distingue la tilde; en inglés son palabras distintas.' },
      { t: 'Manuales y avisos', d: 'Las instrucciones técnicas usan mucho este patrón: "If the light is red, the battery is low." Saberlo te ayuda a leer cualquier manual.' },
      { t: 'If ≈ when', d: 'En el condicional cero puedes cambiar if por when casi sin cambiar el sentido. Si suena bien con "cada vez que", es condicional cero.' },
      { t: 'Unless sin not', d: 'Unless ya es negativo. No digas "unless it isn\'t necessary" para "a menos que sea necesario": di "unless it\'s necessary".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: cuidar plantas', lines: [
      { who: 'Neighbor', en: 'Your plants look amazing! What do you do?', es: '¡Tus plantas se ven increíbles! ¿Qué haces?' },
      { who: 'You', en: "Nothing special. If the soil is dry, I water them.", es: 'Nada especial. Si la tierra está seca, las riego.' },
      { who: 'Neighbor', en: 'Mine always die!', es: '¡Las mías siempre se mueren!' },
      { who: 'You', en: "If you water plants too much, they die too. And if they don't get sun, they grow slowly.", es: 'Si riegas demasiado las plantas, también se mueren. Y si no reciben sol, crecen lento.' },
      { who: 'Neighbor', en: "I see. I don't water them unless they look sad.", es: 'Ya veo. Yo no las riego a menos que se vean tristes.' },
      { who: 'You', en: "That's too late! If the leaves turn yellow, call me.", es: '¡Eso es muy tarde! Si las hojas se ponen amarillas, llámame.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'If you heat ice, it ___ .', options: ['melts', 'melted', 'melting'], answer: 0, explain: 'Presente + presente.' },
    { type: 'mc', q: 'If you feel sick, ___ the doctor.', options: ['you called', 'call', 'calling'], answer: 1, explain: 'If + presente, imperativo.' },
    { type: 'mc', q: '"Unless it\'s necessary" significa…', options: ['si es necesario', 'a menos que sea necesario', 'porque es necesario'], answer: 1, explain: 'unless = if… not.' },
    { type: 'fill', q: "If you don't water plants, they ___ . (die)", answers: ['die'], explain: 'Presente.' },
    { type: 'fill', q: 'Water ___ at 0 °C. (freeze)', answers: ['freezes'], explain: '3.ª persona: -es.' },
    { type: 'fill', q: "I can't sleep ___ I drink coffee at night.", answers: ['if', 'when'], explain: 'if / when.' },
    { type: 'match', pairs: [['melt', 'derretirse'], ['boil', 'hervir'], ['freeze', 'congelarse'], ['mix', 'mezclar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "If you will mix red and blue, you get purple."', answers: ['If you mix red and blue, you get purple.', 'If you mix red and blue you get purple'], explain: 'Presente.' },
    { type: 'translate', dir: 'es-en', q: 'Si llueve, tomo el bus.', answers: ['If it rains, I take the bus', 'If it rains I take the bus', 'When it rains, I take the bus'], explain: 'if + presente.' },
    { type: 'write', q: 'Escribe 3 oraciones con el condicional cero: un hecho, un hábito tuyo y una instrucción.', model: 'If you mix yellow and blue, you get green. If I feel stressed, I go for a walk. If you need help, send me a message.', checklist: ['If + presente', 'Resultado en presente o imperativo', 'Coma si empieza con if'] }
  ],
  test: [
    { type: 'mc', q: 'If it ___ , the streets get wet.', options: ['rains', 'will rain', 'rained'], answer: 0, explain: 'Presente.' },
    { type: 'mc', q: '"If the alarm rings, leave the building" es…', options: ['un hecho científico', 'una instrucción', 'un recuerdo'], answer: 1, explain: 'Imperativo.' },
    { type: 'mc', q: '¿Cuál tiene el mismo significado que "I don\'t drive unless it\'s necessary"?', options: ["I don't drive if it isn't necessary.", "I drive if it isn't necessary."], answer: 0, explain: 'unless = if not.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["Unless it isn't raining, I walk.", 'Unless it rains, I walk to work.'], answer: 1, explain: 'unless ya es negativo.' },
    { type: 'listen', say: 'If you press this button, the machine stops.', options: ['If you press this button, the machine stops.', 'If you press this button, the machine starts.', 'If you pressed this button, the machine stopped.'], answer: 0, explain: 'Condicional cero.' },
    { type: 'fill', q: 'If you heat water to 100 °C, it ___ . (boil)', answers: ['boils'], explain: '-s.' },
    { type: 'fill', q: "If you don't understand, ___ me. (ask)", answers: ['ask'], explain: 'Imperativo.' },
    { type: 'fix', q: 'Corrige: "If I am tired, I went to bed early."', answers: ["If I'm tired, I go to bed early.", 'If I am tired, I go to bed early.', 'If I am tired I go to bed early'], explain: 'Hábito: presente + presente.' },
    { type: 'translate', dir: 'es-en', q: 'Si no riegas las plantas, se mueren.', answers: ["If you don't water plants, they die", "If you don't water the plants, they die", 'If you do not water the plants, they die', 'If you do not water plants, they die'], explain: 'Condicional cero.' },
    { type: 'order', words: ['melts', 'Ice', 'heat', 'if', 'you', 'it'], answer: 'Ice melts if you heat it', alts: ['If you heat ice it melts'], explain: 'Resultado + if + condición.' }
  ],
  summary: {
    rules: ['If + presente, presente: hechos y hábitos.', 'If + presente, imperativo: instrucciones.', 'if ≈ when en este condicional.', 'unless = if… not.'],
    avoid: ['will en verdades generales.', 'Pasado en una parte y presente en la otra.', '"unless… not".'],
    remember: 'Cada vez que pasa A, pasa B → if + presente, presente.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Oxford Learner\'s Dictionaries — unless', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/unless' }
  ],
  verification: 'Forma y usos del condicional cero y de unless revisados con la descripción de condicionales en inglés y el diccionario Oxford. Datos de puntos de ebullición y congelación del agua al nivel del mar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
