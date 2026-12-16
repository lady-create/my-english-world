export default {
  id: 'B2-016',
  objective: 'Usar have + persona + verbo y get + persona + to + verbo para decir que haces que alguien haga algo, y compararlos con make y let.',
  learn: [
    'have + persona + verbo base (encargar, como algo normal): I\'ll have my assistant call you.',
    'get + persona + to + verbo (convencer, persuadir): I got my brother to help me move.',
    'make + persona + verbo base (obligar): My mom made me apologize.',
    'let + persona + verbo base (permitir): They let us leave early.'
  ],
  realLife: 'Para delegar tareas en el trabajo, contar cómo convenciste a alguien y hablar de reglas en casa o en la escuela.',
  prereq: ['B2-015 Get Something Done', 'B2-014 Have Something Done', 'B1-045 Reported Requests and Commands'],
  sections: [
    { type: 'grammar', title: '1. Cuatro verbos causativos', html: `
<table class="t"><tr><th>Verbo</th><th>Estructura</th><th>Matiz</th><th>Ejemplo</th></tr>
<tr><td>have</td><td>have + persona + <b>verbo</b></td><td>encargar (es su trabajo)</td><td><i>I'll <b>have</b> the receptionist <b>book</b> a taxi.</i></td></tr>
<tr><td>get</td><td>get + persona + <b>to</b> + verbo</td><td>convencer</td><td><i>I <b>got</b> my dad <b>to lend</b> me the car.</i></td></tr>
<tr><td>make</td><td>make + persona + <b>verbo</b></td><td>obligar</td><td><i>The teacher <b>made</b> us <b>rewrite</b> the essay.</i></td></tr>
<tr><td>let</td><td>let + persona + <b>verbo</b></td><td>permitir</td><td><i>My boss <b>let</b> me <b>work</b> from home.</i></td></tr></table>
<div class="card inner"><p><b>¡Solo get lleva to!</b> ✗ <i>She made me to cry.</i> ✓ <i>She made me cry.</i></p></div>` },
    { type: 'grammar', title: '2. Comparación con la unidad anterior', html: `
<table class="t"><tr><th>Objeto = cosa (pasiva)</th><th>Objeto = persona (activa)</th></tr>
<tr><td><i>I had my car <b>repaired</b>.</i></td><td><i>I had the mechanic <b>repair</b> my car.</i></td></tr>
<tr><td><i>I got the report <b>checked</b>.</i></td><td><i>I got Ana <b>to check</b> the report.</i></td></tr></table>
<div class="card inner"><p>En pasiva, <i>make</i> sí lleva <b>to</b>: <i>We <b>were made to</b> wait for hours.</i> (Nos hicieron esperar horas.) <i>let</i> no se usa en pasiva; se dice <i>be allowed to</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'persuade', es: 'persuadir, convencer', sounds: 'per-SUÉID', ipa: 'pərˈsweɪd', ex: 'I persuaded him to come.', exEs: 'Lo convencí de que viniera.', notes: '' },
      { en: 'convince', es: 'convencer', sounds: 'kon-VÍNS', ipa: 'kənˈvɪns', ex: "I couldn't get her to change her mind.", exEs: 'No pude convencerla de que cambiara de opinión.', notes: '' },
      { en: 'assistant', es: 'asistente', sounds: 'a-SÍS-tant', ipa: 'əˈsɪstənt', ex: "I'll have my assistant send you the file.", exEs: 'Haré que mi asistente te envíe el archivo.', notes: '' },
      { en: 'receptionist', es: 'recepcionista', sounds: 'ri-SÉP-sho-nist', ipa: 'rɪˈsɛpʃənɪst', ex: 'Have the receptionist call a taxi.', exEs: 'Pídele al recepcionista que llame un taxi.', notes: '' },
      { en: 'apologize', es: 'pedir disculpas', sounds: 'a-PÓ-lo-yaiz', ipa: 'əˈpɑləˌdʒaɪz', ex: 'My mom made me apologize.', exEs: 'Mi mamá me hizo pedir disculpas.', notes: '' },
      { en: 'allow', es: 'permitir', sounds: 'a-LÁU', ipa: 'əˈlaʊ', ex: "We weren't allowed to use phones.", exEs: 'No nos permitían usar celulares.', notes: 'allow + persona + to.' },
      { en: 'rewrite', es: 'reescribir', sounds: 'rii-RÁIT', ipa: 'riˈraɪt', ex: 'She made us rewrite it.', exEs: 'Nos lo hizo reescribir.', notes: '' },
      { en: 'delegate', es: 'delegar', sounds: 'DÉ-le-geit', ipa: 'ˈdɛləˌɡeɪt', ex: 'A good manager delegates.', exEs: 'Un buen jefe delega.', notes: '' },
      { en: 'move (house)', es: 'mudarse', sounds: 'MÚUV', ipa: 'ˈmuv', ex: 'I got my brother to help me move.', exEs: 'Convencí a mi hermano de que me ayudara con la mudanza.', notes: '' },
      { en: 'stay up late', es: 'quedarse despierto hasta tarde', sounds: 'stei ap LÉIT', ipa: 'ˌsteɪ ʌp ˈleɪt', ex: 'My parents let me stay up late on Fridays.', exEs: 'Mis papás me dejaban quedarme despierto los viernes.', notes: '' },
      { en: 'chores', es: 'tareas domésticas', sounds: 'CHÓRZ', ipa: 'ˈtʃɔrz', ex: 'They make the kids do chores.', exEs: 'Hacen que los niños hagan tareas de la casa.', notes: '' },
      { en: 'give in', es: 'ceder', sounds: 'giv ÍN', ipa: 'ˌɡɪv ˈɪn', ex: 'Finally, my dad gave in and let me go.', exEs: 'Al final, mi papá cedió y me dejó ir.', notes: '' }
    ] },
    { type: 'pron', title: '4. made me, let me, got him to', html: `<p>Estas frases se dicen como un bloque: <i>made me</i> /ˈmeɪd mi/, <i>let me</i> /ˈlɛt mi/ (la t casi no se oye), <i>got him to</i> /ˈɡɑt ɪm tə/: la h de <i>him</i> desaparece y <i>to</i> se reduce a /tə/.</p>`,
      items: [{ en: 'My mom made me apologize.', ipa: 'maɪ ˈmɑm ˈmeɪd mi əˈpɑləˌdʒaɪz' }, { en: 'I got him to help me.', ipa: 'aɪ ˈɡɑt ɪm tə ˈhɛlp mi' }, { en: 'They let us leave early.', ipa: 'ðeɪ ˈlɛt əs ˈliv ˈərli' }, { en: 'persuade', ipa: 'pərˈsweɪd' }] },
    { type: 'secrets', items: [
      { t: 'have suena a jefe', d: '"I\'ll have someone check it" suena natural cuando hablas de tu equipo o de un servicio. Con amigos o familia, suena raro: con ellos usa get o ask.' },
      { t: '"Let me…" para ofrecer', d: '"Let me help you", "Let me check" son ofrecimientos educados: literalmente "permíteme".' },
      { t: 'make en pasiva cambia', d: 'Activa: "They made me wait." Pasiva: "I was made to wait." Es el único caso donde aparece el to con make.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: la mudanza', lines: [
      { who: 'Kevin', en: "How did the move go?", es: '¿Cómo te fue con la mudanza?' },
      { who: 'Sara', en: "Good! I got my cousins to help me carry the boxes.", es: '¡Bien! Convencí a mis primos de que me ayudaran a cargar las cajas.' },
      { who: 'Kevin', en: "How did you get them to do that?", es: '¿Cómo lograste que lo hicieran?' },
      { who: 'Sara', en: "I promised pizza. And the landlord let us use the service elevator.", es: 'Les prometí pizza. Y el dueño nos dejó usar el ascensor de servicio.' },
      { who: 'Kevin', en: "Nice. When I moved, the building manager made us use the stairs!", es: 'Qué bien. ¡Cuando yo me mudé, el administrador nos hizo usar las escaleras!' },
      { who: 'Sara', en: "Ouch! Next time, have a moving company do it.", es: '¡Uf! La próxima vez, que lo haga una empresa de mudanzas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I got my brother ___ me move.', options: ['to help', 'help', 'helped'], answer: 0, explain: 'get + persona + to.' },
    { type: 'mc', q: 'My mom made me ___ .', options: ['apologize', 'to apologize', 'apologized'], answer: 0, explain: 'make + persona + verbo base.' },
    { type: 'mc', q: 'Para decir que tus papás te permitían salir: "My parents ___ me go out."', options: ['let', 'made', 'got'], answer: 0, explain: 'let = permitir.' },
    { type: 'fill', q: "I'll have my assistant ___ you the file. (send)", answers: ['send'], explain: 'have + persona + verbo base.' },
    { type: 'fill', q: 'We were made ___ wait for hours.', answers: ['to'], explain: 'Pasiva de make: be made to.' },
    { type: 'fill', q: 'Finally, my dad gave ___ and let me go.', answers: ['in'], explain: 'give in = ceder.' },
    { type: 'match', pairs: [['let', 'permitir'], ['make', 'obligar'], ['get … to', 'convencer'], ['have', 'encargar']], explain: 'Matices.' },
    { type: 'fix', q: 'Corrige: "The teacher made us to rewrite the essay."', answers: ['The teacher made us rewrite the essay.'], explain: 'make + verbo base.' },
    { type: 'translate', dir: 'es-en', q: 'Mi jefe me dejó trabajar desde casa.', answers: ['My boss let me work from home', 'My boss allowed me to work from home'], explain: 'let + persona + verbo.' },
    { type: 'speak', say: "How did you get them to do that?", es: '"GÁ-dem-tə".' },
    { type: 'write', q: 'Escribe 4 oraciones sobre tu infancia o tu trabajo usando make, let, get … to y have.', model: "When I was a child, my parents made me do my homework before dinner. They let me watch TV on weekends. Once, I got my sister to do my chores for a week. Now at work, I have the intern prepare the weekly report.", checklist: ['make + persona + verbo base', 'let + persona + verbo base', 'get + persona + to + verbo', 'have + persona + verbo base'] }
  ],
  test: [
    { type: 'mc', q: "I couldn't get her ___ her mind.", options: ['to change', 'change', 'changing'], answer: 0, explain: 'get + to.' },
    { type: 'mc', q: 'They ___ us leave early because of the storm.', options: ['let', 'allowed', 'got'], answer: 0, explain: 'let + verbo base. allowed necesitaría "to".' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'll have the receptionist call a taxi.", "I'll have the receptionist to call a taxi.", "I'll have the receptionist called a taxi."], answer: 0, explain: 'have + persona + verbo base.' },
    { type: 'mc', q: '"I was made to wait" es la pasiva de…', options: ['They made me wait.', 'They let me wait.', 'They had me waited.'], answer: 0, explain: 'make en pasiva lleva to.' },
    { type: 'listen', say: 'I got him to help me.', options: ['I got him to help me.', 'I got help from him.', 'I made him help me.'], answer: 0, explain: 'got him to.' },
    { type: 'fill', q: 'They make the kids do ___ . (tareas domésticas)', answers: ['chores'], explain: 'chores.' },
    { type: 'fill', q: "We weren't ___ to use our phones. (permitido)", answers: ['allowed'], explain: 'be allowed to.' },
    { type: 'fix', q: 'Corrige: "My parents let me to stay up late."', answers: ['My parents let me stay up late.', 'My parents allowed me to stay up late.'], explain: 'let sin to.' },
    { type: 'translate', dir: 'es-en', q: 'Convencí a mi papá de que me prestara el carro.', answers: ['I got my dad to lend me the car', 'I persuaded my dad to lend me the car', 'I convinced my dad to lend me the car', 'I got my father to lend me the car', 'I persuaded my father to lend me the car'], explain: 'get + persona + to.' },
    { type: 'order', words: ['made', 'me', 'My', 'mom', 'apologize'], answer: 'My mom made me apologize', explain: 'make + persona + verbo.' }
  ],
  summary: {
    rules: ['have + persona + verbo = encargar.', 'get + persona + to + verbo = convencer.', 'make + persona + verbo = obligar; let = permitir.'],
    avoid: ['make/let/have + to.', 'let en pasiva (usa be allowed to).', 'have con amigos (suena a jefe).'],
    remember: 'Solo get lleva to.'
  },
  sources: [
    { name: 'Wikipedia — Causative', url: 'https://en.wikipedia.org/wiki/Causative' },
    { name: 'Wikipedia — English passive voice (have + object + participle)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' }
  ],
  verification: 'Causativos revisados con el artículo correspondiente (ejemplos con make + verbo, have + persona + verbo y get + persona + to; let aparece en su lista de verbos causativos); el contraste con have + objeto + participio, con el artículo sobre la voz pasiva. La pasiva be made to sigue el uso estándar de gramáticas de aprendizaje. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
