export default {
  id: 'B2-021',
  objective: 'Usar los patrones de los verbos de reporte más comunes (verbo + to, verbo + persona + to, verbo + -ing, verbo + that, verbo + preposición + -ing).',
  learn: [
    'verbo + to: agree, offer, promise, refuse, threaten: She refused to sign.',
    'verbo + persona + to: advise, ask, encourage, invite, remind, warn: He reminded me to call.',
    'verbo + -ing: admit, deny, recommend, suggest: They denied taking the money.',
    'verbo + preposición + -ing: apologize for, accuse someone of, insist on, blame someone for: She apologized for being late.'
  ],
  realLife: 'Para resumir conversaciones, reuniones y discusiones sin repetir "he said… she said…".',
  prereq: ['B1-046 Reporting Verbs: Introduction', 'B1-045 Reported Requests and Commands', 'B1-043 Say or Tell?'],
  sections: [
    { type: 'grammar', title: '1. Los cinco patrones', html: `
<table class="t"><tr><th>Patrón</th><th>Verbos</th><th>Ejemplo</th></tr>
<tr><td>verbo + <b>to</b></td><td>agree, offer, promise, refuse, threaten</td><td><i>He <b>offered to</b> drive me home.</i></td></tr>
<tr><td>verbo + persona + <b>to</b></td><td>advise, ask, encourage, invite, remind, warn, persuade</td><td><i>She <b>advised me to</b> rest.</i></td></tr>
<tr><td>verbo + <b>-ing</b></td><td>admit, deny, recommend, suggest</td><td><i>He <b>admitted breaking</b> the vase.</i></td></tr>
<tr><td>verbo + <b>that</b></td><td>explain, complain, admit, insist, promise, agree</td><td><i>She <b>explained that</b> the train was late.</i></td></tr>
<tr><td>verbo + (persona) + <b>prep + -ing</b></td><td>apologize for, accuse of, blame for, insist on, congratulate on</td><td><i>They <b>accused him of lying</b>.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Del estilo directo al reporte', html: `
<table class="t"><tr><th>Directo</th><th>Reporte</th></tr>
<tr><td><i>"I'll help you, I promise."</i></td><td><i>He <b>promised to help</b> me.</i></td></tr>
<tr><td><i>"Don't forget your keys."</i></td><td><i>She <b>reminded me to take</b> my keys.</i></td></tr>
<tr><td><i>"I didn't take it!"</i></td><td><i>He <b>denied taking</b> it.</i></td></tr>
<tr><td><i>"Let's go to the beach."</i></td><td><i>She <b>suggested going</b> to the beach.</i></td></tr>
<tr><td><i>"Sorry I'm late."</i></td><td><i>He <b>apologized for being</b> late.</i></td></tr></table>
<div class="card inner"><p><b>¡Ojo con suggest!</b> ✗ <i>She suggested me to go.</i> ✓ <i>She suggested going</i> / <i>She suggested that I (should) go.</i></p></div>` },
    { type: 'vocab', title: '3. Verbos de reporte', items: [
      { en: 'refuse', es: 'negarse a', sounds: 'ri-FIÚUZ', ipa: 'rɪˈfjuz', ex: 'She refused to sign the contract.', exEs: 'Se negó a firmar el contrato.', notes: '' },
      { en: 'offer', es: 'ofrecerse a', sounds: 'Ó-fer', ipa: 'ˈɔfər', ex: 'He offered to drive me home.', exEs: 'Se ofreció a llevarme a casa.', notes: '' },
      { en: 'threaten', es: 'amenazar con', sounds: 'ZRÉ-ten', ipa: 'ˈθrɛtən', ex: 'They threatened to quit.', exEs: 'Amenazaron con renunciar.', notes: '' },
      { en: 'remind', es: 'recordar (a alguien)', sounds: 'ri-MÁIND', ipa: 'rɪˈmaɪnd', ex: 'Remind me to call Mom.', exEs: 'Recuérdame llamar a mamá.', notes: '' },
      { en: 'warn', es: 'advertir', sounds: 'UÓRN', ipa: 'ˈwɔrn', ex: 'She warned us not to swim there.', exEs: 'Nos advirtió que no nadáramos allí.', notes: '' },
      { en: 'encourage', es: 'animar a', sounds: 'en-KÉ-rich', ipa: 'ɪnˈkərɪdʒ', ex: 'My teacher encouraged me to apply.', exEs: 'Mi profesor me animó a postular.', notes: '' },
      { en: 'admit', es: 'admitir', sounds: 'ad-MÍT', ipa: 'ədˈmɪt', ex: 'He admitted making a mistake.', exEs: 'Admitió haber cometido un error.', notes: '' },
      { en: 'deny', es: 'negar', sounds: 'di-NÁI', ipa: 'dɪˈnaɪ', ex: 'She denied knowing him.', exEs: 'Negó conocerlo.', notes: '' },
      { en: 'accuse of', es: 'acusar de', sounds: 'a-KIÚUZ ov', ipa: 'əˈkjuz əv', ex: 'They accused him of cheating.', exEs: 'Lo acusaron de hacer trampa.', notes: '' },
      { en: 'insist on', es: 'insistir en', sounds: 'in-SÍST on', ipa: 'ɪnˈsɪst ɑn', ex: 'He insisted on paying.', exEs: 'Insistió en pagar.', notes: '' },
      { en: 'blame for', es: 'culpar de/por', sounds: 'BLÉIM for', ipa: 'ˈbleɪm fər', ex: 'They blamed me for the delay.', exEs: 'Me culparon del retraso.', notes: '' },
      { en: 'congratulate on', es: 'felicitar por', sounds: 'kon-GRÁ-chu-leit on', ipa: 'kənˈɡrætʃəˌleɪt ɑn', ex: 'We congratulated her on passing.', exEs: 'La felicitamos por aprobar.', notes: '' }
    ] },
    { type: 'pron', title: '4. Acentos difíciles', html: `<p><i>threaten</i> /ˈθrɛtən/ empieza con /θ/ (lengua entre los dientes). <i>encourage</i> /ɪnˈkərɪdʒ/ lleva la fuerza en la segunda sílaba. En <i>refuse</i> (verbo) /rɪˈfjuz/ la fuerza va al final; el sustantivo <i>refuse</i> (basura) es /ˈrɛfjus/.</p>`,
      items: [{ en: 'threaten', ipa: 'ˈθrɛtən' }, { en: 'encourage', ipa: 'ɪnˈkərɪdʒ' }, { en: 'She refused to sign.', ipa: 'ʃi rɪˈfjuzd tə ˈsaɪn' }, { en: 'congratulate', ipa: 'kənˈɡrætʃəˌleɪt' }] },
    { type: 'secrets', items: [
      { t: 'Un verbo vale por una frase', d: 'En vez de "He said, \'Sorry, it was my fault\'", escribe "He apologized and admitted it was his fault". Más corto y más preciso.' },
      { t: 'warn not to', d: 'El negativo va antes de to: "She warned me not to go" (✗ to not go en textos cuidados).' },
      { t: 'Algunos admiten dos patrones', d: 'admit, promise y agree aceptan también that: "He admitted that he was wrong" = "He admitted being wrong".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: contando una reunión', lines: [
      { who: 'Lía', en: "How was the meeting with the client?", es: '¿Cómo fue la reunión con el cliente?' },
      { who: 'Ernesto', en: "Tense! At first, he refused to accept the new price.", es: '¡Tensa! Al principio, se negó a aceptar el nuevo precio.' },
      { who: 'Lía', en: "Really? What did you do?", es: '¿En serio? ¿Qué hiciste?' },
      { who: 'Ernesto', en: "I apologized for the delay and offered to give him a discount.", es: 'Me disculpé por el retraso y me ofrecí a darle un descuento.' },
      { who: 'Lía', en: "Smart. And did he agree?", es: 'Inteligente. ¿Y aceptó?' },
      { who: 'Ernesto', en: "Yes, but he insisted on getting everything by Friday, and he reminded me to send the contract today.", es: 'Sí, pero insistió en recibir todo para el viernes, y me recordó enviar el contrato hoy.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I won\'t sign it!" → She ___ to sign it.', options: ['refused', 'denied', 'suggested'], answer: 0, explain: 'refuse + to.' },
    { type: 'mc', q: '"Don\'t forget to call your mom." → He reminded me ___ my mom.', options: ['to call', 'calling', 'call'], answer: 0, explain: 'remind + persona + to.' },
    { type: 'mc', q: '"Let\'s eat out tonight." → She suggested ___ out.', options: ['eating', 'to eat', 'me to eat'], answer: 0, explain: 'suggest + -ing.' },
    { type: 'fill', q: 'He apologized ___ being late.', answers: ['for'], explain: 'apologize for.' },
    { type: 'fill', q: 'They accused him ___ lying.', answers: ['of'], explain: 'accuse of.' },
    { type: 'fill', q: 'She warned us ___ to swim there. (negativo)', answers: ['not'], explain: 'warn + not to.' },
    { type: 'match', pairs: [['threaten', 'amenazar'], ['admit', 'admitir'], ['encourage', 'animar'], ['blame', 'culpar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "My friend suggested me to apply for the job."', answers: ['My friend suggested applying for the job.', 'My friend suggested that I apply for the job.', 'My friend suggested that I should apply for the job.'], explain: 'suggest + -ing / that.' },
    { type: 'translate', dir: 'es-en', q: 'Se ofreció a llevarme a casa.', answers: ['He offered to drive me home', 'She offered to drive me home', 'He offered to take me home', 'She offered to take me home', 'He offered to give me a ride home', 'She offered to give me a lift home'], explain: 'offer + to.' },
    { type: 'speak', say: 'She warned us not to swim there.', es: '"uórnd".' },
    { type: 'write', q: 'Recuerda una discusión o reunión reciente y resúmela en 4 oraciones usando al menos cuatro verbos de reporte distintos (con patrones diferentes).', model: "Yesterday my roommate complained that I never wash the dishes. I admitted forgetting a few times and apologized for it. She suggested making a cleaning schedule. In the end, I promised to do the dishes every evening.", checklist: ['Al menos 4 verbos de reporte', 'Al menos 3 patrones diferentes', 'Sin "said" repetido'] }
  ],
  test: [
    { type: 'mc', q: '"I didn\'t take the money!" → He ___ taking the money.', options: ['denied', 'refused', 'promised'], answer: 0, explain: 'deny + -ing.' },
    { type: 'mc', q: 'My teacher encouraged ___ for the scholarship.', options: ['me to apply', 'me applying', 'to apply me'], answer: 0, explain: 'encourage + persona + to.' },
    { type: 'mc', q: '"I\'ll pay, I insist!" → He insisted ___ .', options: ['on paying', 'to pay', 'paying'], answer: 0, explain: 'insist on + -ing.' },
    { type: 'mc', q: '"Congratulations on your new job!" → They congratulated her ___ her new job.', options: ['on', 'for', 'of'], answer: 0, explain: 'congratulate on.' },
    { type: 'listen', say: 'She refused to sign the contract.', options: ['She refused to sign the contract.', 'She agreed to sign the contract.', 'She refused to send the contract.'], answer: 0, explain: 'refused … sign.' },
    { type: 'fill', q: 'They threatened ___ quit if nothing changed.', answers: ['to'], explain: 'threaten + to.' },
    { type: 'fill', q: 'They blamed me ___ the delay.', answers: ['for'], explain: 'blame for.' },
    { type: 'fix', q: 'Corrige: "He admitted to make a mistake."', answers: ['He admitted making a mistake.', 'He admitted that he had made a mistake.', 'He admitted having made a mistake.', 'He admitted to making a mistake.'], explain: 'admit + -ing / that.' },
    { type: 'translate', dir: 'es-en', q: 'Me recordó enviar el contrato.', answers: ['He reminded me to send the contract', 'She reminded me to send the contract'], explain: 'remind + persona + to.' },
    { type: 'order', words: ['for', 'He', 'being', 'apologized', 'late'], answer: 'He apologized for being late', explain: 'apologize for + -ing.' }
  ],
  summary: {
    rules: ['refuse/offer/promise + to.', 'remind/warn/advise + persona + to.', 'deny/admit/suggest + -ing; apologize for / accuse of / insist on + -ing.'],
    avoid: ['suggest + persona + to.', 'Preposición + infinitivo (insist to).', 'Repetir siempre "said".'],
    remember: 'Cada verbo de reporte tiene su patrón: apréndelo con un ejemplo.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Wikipedia — Gerund', url: 'https://en.wikipedia.org/wiki/Gerund' }
  ],
  verification: 'Concepto de estilo indirecto revisado con el artículo correspondiente; los patrones de cada verbo de reporte siguen el uso estándar de diccionarios y gramáticas de aprendizaje (no verificados con enlace en esta unidad). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
