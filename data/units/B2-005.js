export default {
  id: 'B2-005',
  objective: 'Ampliar los condicionales con provided (that), as long as, suppose/supposing, otherwise, in case y even if.',
  learn: [
    'provided (that) / providing / as long as = solo si, con la condición de que: You can go, provided you finish your homework.',
    'suppose / supposing / what if = imagina que…: Suppose you won the lottery, what would you do?',
    'otherwise = si no, de lo contrario: Hurry up, otherwise we\'ll miss the train.',
    'even if = aunque (incluso si); in case = por si acaso: Take an umbrella in case it rains.'
  ],
  realLife: 'Para negociar condiciones, hacer propuestas hipotéticas en reuniones, advertir consecuencias y planificar con precaución.',
  prereq: ['B1-023 Unless, As Long As', 'B1-022 First Conditional', 'B2-001 Third Conditional'],
  sections: [
    { type: 'grammar', title: '1. Condiciones estrictas y suposiciones', html: `
<table class="t"><tr><th>Conector</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>provided (that) / providing</td><td>solo si (más formal)</td><td><i>I'll lend you the car <b>provided</b> you drive carefully.</i></td></tr>
<tr><td>as long as / so long as</td><td>siempre que</td><td><i>You can stay <b>as long as</b> you're quiet.</i></td></tr>
<tr><td>suppose / supposing</td><td>supongamos que</td><td><i><b>Suppose</b> you lost your passport. What would you do?</i></td></tr>
<tr><td>what if</td><td>¿y si…?</td><td><i><b>What if</b> it rains tomorrow?</i></td></tr></table>
<div class="card inner"><p>Como en todos los condicionales, después de estos conectores se usa <b>presente</b> para el futuro: <i>provided you <b>finish</b></i> (no <i>will finish</i>). Suppose y what if aceptan también pasado para lo hipotético: <i>Suppose you <b>won</b>…</i>, <i>What if we <b>had missed</b> the plane?</i></p></div>` },
    { type: 'grammar', title: '2. otherwise, even if, in case', html: `
<table class="t"><tr><th>Conector</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>otherwise</td><td>si no, de lo contrario</td><td><i>Write it down; <b>otherwise</b> you'll forget.</i></td></tr>
<tr><td>even if</td><td>aunque, incluso si</td><td><i>I'm going <b>even if</b> it rains.</i></td></tr>
<tr><td>in case</td><td>por si (acaso)</td><td><i>Take a jacket <b>in case</b> it gets cold.</i></td></tr></table>
<div class="card inner"><p><b>¡Ojo!</b> <i>in case</i> ≠ <i>if</i>. <i>Take an umbrella in case it rains</i> = llévalo ahora, por precaución. <i>Take an umbrella if it rains</i> = llévalo solo si llueve.</p>
<p><i>otherwise</i> une dos oraciones completas y suele ir tras punto, punto y coma o <i>or</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'provided (that)', es: 'siempre que, con tal de que', sounds: 'pro-VÁI-ded', ipa: 'prəˈvaɪdəd', ex: 'Provided that everyone agrees, we start Monday.', exEs: 'Siempre que todos estén de acuerdo, empezamos el lunes.', notes: '' },
      { en: 'as long as', es: 'mientras, siempre que', sounds: 'as LÓNG as', ipa: 'əz ˈlɔŋ əz', ex: "I don't mind, as long as you're happy.", exEs: 'No me importa, siempre que estés feliz.', notes: '' },
      { en: 'suppose', es: 'suponer', sounds: 'su-PÓUZ', ipa: 'səˈpoʊz', ex: 'Suppose we left now?', exEs: '¿Y si saliéramos ahora?', notes: '' },
      { en: 'otherwise', es: 'si no, de lo contrario', sounds: 'Á-der-uaiz', ipa: 'ˈʌðərˌwaɪz', ex: 'Call me, otherwise I\'ll worry.', exEs: 'Llámame, si no me preocuparé.', notes: '' },
      { en: 'even if', es: 'aunque, incluso si', sounds: 'ÍI-ven if', ipa: 'ˈivən ɪf', ex: "I'll finish it even if it takes all night.", exEs: 'Lo terminaré aunque me tome toda la noche.', notes: '' },
      { en: 'in case', es: 'por si acaso', sounds: 'in KÉIS', ipa: 'ɪn ˈkeɪs', ex: 'Save a copy in case the laptop breaks.', exEs: 'Guarda una copia por si se malogra la laptop.', notes: '' },
      { en: 'condition', es: 'condición', sounds: 'kon-DÍ-shon', ipa: 'kənˈdɪʃən', ex: 'On one condition: you pay.', exEs: 'Con una condición: tú pagas.', notes: '' },
      { en: 'lend', es: 'prestar', sounds: 'LÉND', ipa: 'ˈlɛnd', ex: "I'll lend you my bike.", exEs: 'Te prestaré mi bici.', notes: '' },
      { en: 'deadline', es: 'fecha límite', sounds: 'DÉD-lain', ipa: 'ˈdɛdˌlaɪn', ex: 'We can meet the deadline provided we work Saturday.', exEs: 'Podemos cumplir el plazo siempre que trabajemos el sábado.', notes: '' },
      { en: 'emergency', es: 'emergencia', sounds: 'i-MÉR-yen-si', ipa: 'ɪˈmərdʒənsi', ex: 'Keep some cash in case of emergency.', exEs: 'Guarda algo de efectivo en caso de emergencia.', notes: 'in case of + sustantivo.' },
      { en: 'refund', es: 'reembolso', sounds: 'RÍI-fand', ipa: 'ˈriˌfʌnd', ex: 'You get a refund provided you keep the receipt.', exEs: 'Te devuelven el dinero siempre que guardes el recibo.', notes: '' },
      { en: 'receipt', es: 'recibo, boleta', sounds: 'ri-SÍIT', ipa: 'rɪˈsit', ex: 'Keep the receipt.', exEs: 'Guarda la boleta.', notes: 'La p no suena.' }
    ] },
    { type: 'pron', title: '4. otherwise y receipt', html: `<p><i>otherwise</i> lleva la fuerza al principio: /ˈʌðərˌwaɪz/ ("Á-der-uaiz"), con la <i>th</i> sonora /ð/. En <i>receipt</i> /rɪˈsit/ la <b>p</b> es muda. <i>provided</i> lleva la fuerza en <b>VI</b>: /prəˈvaɪdəd/.</p>`,
      items: [{ en: 'otherwise', ipa: 'ˈʌðərˌwaɪz' }, { en: 'receipt', ipa: 'rɪˈsit' }, { en: 'provided', ipa: 'prəˈvaɪdəd' }, { en: 'Take a jacket in case it gets cold.', ipa: 'ˈteɪk ə ˈdʒækət ɪn ˈkeɪs ɪt ˈɡɛts ˈkoʊld' }] },
    { type: 'secrets', items: [
      { t: 'Provided suena a contrato', d: 'En términos y condiciones, garantías o leyes verás mucho "provided that". En una conversación relajada, "as long as" es más común.' },
      { t: 'in case of en carteles', d: '"In case of fire, use the stairs" es típico de letreros: in case of + sustantivo, sin verbo.' },
      { t: 'Suppose para persuadir', d: 'En reuniones, "Suppose we tried a different approach?" es una forma suave de proponer una idea sin imponerla.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: pedir prestado el carro', lines: [
      { who: 'Valeria', en: 'Dad, can I borrow the car this weekend?', es: 'Papá, ¿me prestas el carro este fin de semana?' },
      { who: 'Dad', en: "Provided you fill up the tank, yes.", es: 'Siempre que llenes el tanque, sí.' },
      { who: 'Valeria', en: "Of course! And I'll be back by ten.", es: '¡Claro! Y vuelvo a las diez.' },
      { who: 'Dad', en: "Good. Take my phone charger in case your battery dies.", es: 'Bien. Llévate mi cargador por si se te acaba la batería.' },
      { who: 'Valeria', en: "Suppose there's traffic and I'm a bit late?", es: '¿Y si hay tráfico y llego un poco tarde?' },
      { who: 'Dad', en: "Then call me. Otherwise your mom will worry, even if it's only ten minutes.", es: 'Entonces llámame. Si no, tu mamá se preocupará, aunque sean solo diez minutos.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'You can borrow my laptop ___ you bring it back tomorrow.', options: ['provided', 'otherwise', 'even if'], answer: 0, explain: 'Condición estricta.' },
    { type: 'mc', q: 'Leave now, ___ you\'ll be late.', options: ['otherwise', 'provided', 'in case'], answer: 0, explain: 'otherwise = si no.' },
    { type: 'mc', q: 'Take some cash ___ the card doesn\'t work.', options: ['in case', 'otherwise', 'provided'], answer: 0, explain: 'Precaución → in case.' },
    { type: 'fill', q: "I'm going to the beach ___ if it's cloudy. (incluso si)", answers: ['even'], explain: 'even if.' },
    { type: 'fill', q: "You can stay as ___ as you're quiet.", answers: ['long'], explain: 'as long as.' },
    { type: 'fill', q: '___ you lost your job, what would you do? (supongamos)', answers: ['Suppose', 'Supposing'], explain: 'Suppose / Supposing.' },
    { type: 'match', pairs: [['receipt', 'recibo'], ['refund', 'reembolso'], ['deadline', 'fecha límite'], ['lend', 'prestar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Provided you will finish early, you can leave."', answers: ['Provided you finish early, you can leave.', 'Provided that you finish early, you can leave.'], explain: 'Presente después del conector.' },
    { type: 'translate', dir: 'es-en', q: 'Guarda una copia por si se malogra la laptop.', answers: ['Save a copy in case the laptop breaks', 'Keep a copy in case the laptop breaks', 'Make a copy in case the laptop breaks', 'Save a copy in case the laptop breaks down'], explain: 'in case + presente.' },
    { type: 'speak', say: 'Write it down; otherwise you will forget.', es: '"Á-der-uaiz".' },
    { type: 'write', q: 'Escribe las condiciones para prestarle algo tuyo a un amigo (3 oraciones) usando provided, in case y otherwise.', model: "You can borrow my camera provided you charge the battery before you return it. Take the spare memory card in case the first one gets full. Please be careful with the lens; otherwise it could get scratched.", checklist: ['provided + presente', 'in case + presente', 'otherwise + consecuencia'] }
  ],
  test: [
    { type: 'mc', q: "I'll help you ___ you help me next time.", options: ['as long as', 'otherwise', 'in case'], answer: 0, explain: 'Condición.' },
    { type: 'mc', q: '"Take an umbrella in case it rains." Significa…', options: ['Llévalo ahora, por precaución.', 'Llévalo solo cuando empiece a llover.', 'No lo lleves.'], answer: 0, explain: 'in case = por si acaso.' },
    { type: 'mc', q: "She won't change her mind ___ you beg her.", options: ['even if', 'provided', 'in case'], answer: 0, explain: 'even if = aunque.' },
    { type: 'mc', q: '___ of fire, do not use the elevator.', options: ['In case', 'Otherwise', 'Provided'], answer: 0, explain: 'in case of + sustantivo.' },
    { type: 'listen', say: 'Provided you keep the receipt, you can get a refund.', options: ['Provided you keep the receipt, you can get a refund.', 'Unless you keep the receipt, you can get a refund.', 'Provided you keep the receipt, you can get a ticket.'], answer: 0, explain: 'Provided … receipt … refund.' },
    { type: 'fill', q: 'Hurry up, ___ we\'ll miss the train. (si no)', answers: ['otherwise', 'or'], explain: 'otherwise.' },
    { type: 'fill', q: 'Keep some water in the car in ___ of emergency.', answers: ['case'], explain: 'in case of.' },
    { type: 'fix', q: 'Corrige: "Take a jacket in case it will get cold."', answers: ['Take a jacket in case it gets cold.'], explain: 'in case + presente.' },
    { type: 'translate', dir: 'es-en', q: 'Te presto el carro siempre que manejes con cuidado.', answers: ["I'll lend you the car provided you drive carefully", "I'll lend you the car as long as you drive carefully", "I'll lend you the car provided that you drive carefully", 'I will lend you the car provided you drive carefully', 'I will lend you the car as long as you drive carefully'], explain: 'provided / as long as.' },
    { type: 'order', words: ['in', 'Take', 'it', 'a', 'gets', 'jacket', 'case', 'cold'], answer: 'Take a jacket in case it gets cold', explain: 'in case + presente.' }
  ],
  summary: {
    rules: ['provided / as long as = solo si.', 'suppose / what if = imagina que.', 'otherwise = si no; even if = aunque; in case = por si acaso.'],
    avoid: ['will después del conector.', 'Confundir in case con if.', 'otherwise sin una consecuencia.'],
    remember: 'Precaución ahora → in case.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Wikipedia — Conjunction (grammar)', url: 'https://en.wikipedia.org/wiki/Conjunction_(grammar)' }
  ],
  verification: 'provided (that), as long as, unless y even if revisados con los artículos sobre oraciones condicionales y conjunciones; suppose, otherwise, in case y el contraste in case / if siguen el uso estándar de gramáticas de aprendizaje (no verificado con enlace en esta unidad). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
