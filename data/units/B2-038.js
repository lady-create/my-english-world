export default {
  id: 'B2-038',
  objective: 'Usar oraciones hendidas con what (What I need is a holiday), all (All I want is…) y frases como The thing is… o The reason why… is… para dar énfasis.',
  learn: [
    'What + sujeto + verbo + is/was + lo destacado: What I need is a long holiday.',
    'Con acciones, usa do + infinitivo: What you should do is (to) call her. What happened was (that)…',
    'All = lo único: All I want is some peace and quiet.',
    'Otras fórmulas: The thing is…, The reason (why)… is that…, The problem is…, The person who… is…'
  ],
  realLife: 'Para dar consejos con fuerza, explicar problemas, quejarte con claridad y estructurar ideas al hablar.',
  prereq: ['B2-037 It Is... That (Cleft Sentences)', 'B2-035 Noun Clauses with What', 'B1-053 Defining Relative Clauses'],
  sections: [
    { type: 'grammar', title: '1. La oración hendida con what', html: `
<table class="t"><tr><th>Normal</th><th>Con énfasis</th></tr>
<tr><td><i>I need a holiday.</i></td><td><i><b>What I need is</b> a holiday.</i></td></tr>
<tr><td><i>I love his sense of humor.</i></td><td><i><b>What I love about him is</b> his sense of humor.</i></td></tr>
<tr><td><i>You should call her.</i></td><td><i><b>What you should do is</b> call her.</i></td></tr>
<tr><td><i>The car broke down.</i></td><td><i><b>What happened was (that)</b> the car broke down.</i></td></tr></table>
<div class="card inner"><p>Con verbos de acción usa <b>do</b>: <i>What I did <b>was</b> (to) call the police.</i> El infinitivo puede ir con o sin <i>to</i>.</p>
<p>Puedes invertir el orden: <i>A holiday is what I need.</i></p></div>` },
    { type: 'grammar', title: '2. All, the thing, the reason', html: `
<table class="t"><tr><th>Fórmula</th><th>Ejemplo</th><th>Español</th></tr>
<tr><td>All + sujeto + verbo + is</td><td><i><b>All I want is</b> some sleep.</i></td><td>Lo único que quiero es dormir.</td></tr>
<tr><td>The thing is (that)…</td><td><i><b>The thing is</b>, I don't have time.</i></td><td>El tema es que…</td></tr>
<tr><td>The reason (why)… is that…</td><td><i><b>The reason why</b> I'm late <b>is that</b> the bus broke down.</i></td><td>La razón por la que… es que…</td></tr>
<tr><td>The problem / trouble is…</td><td><i><b>The problem is</b> we're out of budget.</i></td><td>El problema es que…</td></tr>
<tr><td>The last thing I need is…</td><td><i><b>The last thing I need is</b> more work.</i></td><td>Lo último que necesito es…</td></tr></table>
<div class="card inner"><p><b>Error común:</b> ✗ <i>The reason is because…</i> En inglés cuidado se prefiere <i>The reason is <b>that</b>…</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'what I need is', es: 'lo que necesito es', sounds: 'uat ai NÍID is', ipa: 'ˈwʌt aɪ ˈnid ɪz', ex: 'What I need is a break.', exEs: 'Lo que necesito es un descanso.', notes: '' },
      { en: 'all I want is', es: 'lo único que quiero es', sounds: 'ool ai UÁNT is', ipa: 'ˈɔl aɪ ˈwɑnt ɪz', ex: 'All I want is some peace.', exEs: 'Lo único que quiero es algo de paz.', notes: '' },
      { en: 'the thing is', es: 'el tema es que', sounds: 'da ZÍNG is', ipa: 'ðə ˈθɪŋ ɪz', ex: "The thing is, I'm broke.", exEs: 'El tema es que estoy sin dinero.', notes: '' },
      { en: 'the last thing I need', es: 'lo último que necesito', sounds: 'da LÁST zing ai niid', ipa: 'ðə ˈlæst ˈθɪŋ aɪ ˈnid', ex: 'The last thing I need is a cold.', exEs: 'Lo último que necesito es un resfriado.', notes: '' },
      { en: 'break down', es: 'malograrse, averiarse', sounds: 'breik DÁUN', ipa: 'ˌbreɪk ˈdaʊn', ex: 'What happened was the car broke down.', exEs: 'Lo que pasó fue que el carro se malogró.', notes: '' },
      { en: 'sense of humor', es: 'sentido del humor', sounds: 'SÉNS ov jiú-mer', ipa: 'ˈsɛns əv ˈhjumər', ex: 'What I love is his sense of humor.', exEs: 'Lo que me encanta es su sentido del humor.', notes: 'BrE: humour.' },
      { en: 'peace and quiet', es: 'paz y tranquilidad', sounds: 'PÍIS and KUÁI-et', ipa: 'ˈpis ən ˈkwaɪət', ex: 'All I want is some peace and quiet.', exEs: 'Lo único que quiero es paz y tranquilidad.', notes: '' },
      { en: 'broke', es: 'sin dinero (informal)', sounds: 'BRÓUK', ipa: 'ˈbroʊk', ex: "I can't go out; I'm broke.", exEs: 'No puedo salir; estoy sin plata.', notes: '' },
      { en: 'budget', es: 'presupuesto', sounds: 'BÁ-yet', ipa: 'ˈbʌdʒət', ex: "The problem is we're over budget.", exEs: 'El problema es que nos pasamos del presupuesto.', notes: '' },
      { en: 'bother', es: 'molestar', sounds: 'BÓ-der', ipa: 'ˈbɑðər', ex: 'What bothers me is the noise.', exEs: 'Lo que me molesta es el ruido.', notes: '' },
      { en: 'appreciate', es: 'valorar, agradecer', sounds: 'a-PRÍI-shi-eit', ipa: 'əˈpriʃiˌeɪt', ex: 'What I appreciate most is your honesty.', exEs: 'Lo que más valoro es tu honestidad.', notes: '' },
      { en: 'point out', es: 'señalar', sounds: 'point ÁUT', ipa: 'ˌpɔɪnt ˈaʊt', ex: 'What I want to point out is the cost.', exEs: 'Lo que quiero señalar es el costo.', notes: '' }
    ] },
    { type: 'pron', title: '4. Pausa antes de is', html: `<p>En la oración con what, la primera parte crea expectativa y se hace una breve pausa o alargamiento antes de <i>is</i>; luego la información nueva lleva la fuerza: <i>What I need ↗ | is a <b>HOLIDAY</b> ↘.</i> <i>The thing is,</i> lleva coma y pausa: /ðə ˈθɪŋ ɪz/.</p>`,
      items: [{ en: 'What I need is a holiday.', ipa: 'ˈwʌt aɪ ˈnid ɪz ə ˈhɑləˌdeɪ' }, { en: 'All I want is some sleep.', ipa: 'ˈɔl aɪ ˈwɑnt ɪz səm ˈslip' }, { en: "The thing is, I don't have time.", ipa: 'ðə ˈθɪŋ ɪz aɪ ˈdoʊnt hæv ˈtaɪm' }, { en: 'appreciate', ipa: 'əˈpriʃiˌeɪt' }] },
    { type: 'secrets', items: [
      { t: '"The thing is…" para excusas suaves', d: 'Los nativos usan "The thing is…" justo antes de decir algo incómodo: "I\'d love to come. The thing is, I have an exam."' },
      { t: '"The thing is is…"', d: 'En el habla rápida oirás a veces "The thing is is that…" con is doble. Es común en conversación, pero no lo escribas.' },
      { t: 'Ordena tu discurso', d: '"What I want to talk about today is…" es una apertura clásica de presentaciones: anuncia el tema con énfasis.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un amigo agotado', lines: [
      { who: 'Rosa', en: "You look exhausted. What's wrong?", es: 'Te ves agotado. ¿Qué pasa?' },
      { who: 'Iván', en: "What happened was my neighbors had a party until 4 a.m.", es: 'Lo que pasó fue que mis vecinos tuvieron una fiesta hasta las 4 a. m.' },
      { who: 'Rosa', en: "Oh no. Did you talk to them?", es: 'Ay, no. ¿Hablaste con ellos?' },
      { who: 'Iván', en: "The thing is, they're really nice people. What bothers me is that it happens every weekend.", es: 'El tema es que son muy buena gente. Lo que me molesta es que pasa todos los fines de semana.' },
      { who: 'Rosa', en: "What you should do is talk to them calmly.", es: 'Lo que deberías hacer es hablar con ellos con calma.' },
      { who: 'Iván', en: "You're right. All I want is a quiet Saturday night!", es: 'Tienes razón. ¡Lo único que quiero es un sábado tranquilo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I need a break." → What I need ___ a break.', options: ['is', 'are', 'does'], answer: 0, explain: 'What … is.' },
    { type: 'mc', q: '"You should call her." → What you should ___ is call her.', options: ['do', 'make', 'have'], answer: 0, explain: 'Acciones → do.' },
    { type: 'mc', q: '"Lo único que quiero es dormir" = ___ I want is some sleep.', options: ['All', 'Every', 'Only'], answer: 0, explain: 'All I want is…' },
    { type: 'fill', q: 'The ___ is, I don\'t have time. (el tema)', answers: ['thing'], explain: 'The thing is.' },
    { type: 'fill', q: 'What ___ was the car broke down. (pasó)', answers: ['happened'], explain: 'What happened was.' },
    { type: 'fill', q: 'The last ___ I need is more work.', answers: ['thing'], explain: 'The last thing I need.' },
    { type: 'match', pairs: [['broke', 'sin dinero'], ['bother', 'molestar'], ['appreciate', 'valorar'], ['peace and quiet', 'paz y tranquilidad']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The reason I\'m late is because the bus broke down." (inglés cuidado)', answers: ["The reason I'm late is that the bus broke down.", "The reason why I'm late is that the bus broke down.", 'The reason I am late is that the bus broke down.'], explain: 'The reason is that…' },
    { type: 'translate', dir: 'es-en', q: 'Lo que más valoro es tu honestidad.', answers: ['What I appreciate most is your honesty', 'What I value most is your honesty', 'What I appreciate the most is your honesty', 'What I value the most is your honesty'], explain: 'What I … is…' },
    { type: 'speak', say: 'What I need is a long holiday.', es: 'Pausa antes de "is".' },
    { type: 'write', q: 'Escribe 4 oraciones sobre tu vida ahora usando What I need is…, All I want is…, The thing is… y What bothers me is…', model: "What I need is more time to exercise. All I want is a weekend without emails. The thing is, my job is very demanding right now. What bothers me most is the long commute.", checklist: ['What … is', 'All … is', 'The thing is', 'Verbo is en singular'] }
  ],
  test: [
    { type: 'mc', q: 'What I love about him ___ his sense of humor.', options: ['is', 'are', 'be'], answer: 0, explain: 'Singular.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['What I did was call the police.', 'What I did was I called the police to.', 'What I made was call the police.'], answer: 0, explain: 'What I did was + infinitivo.' },
    { type: 'mc', q: '"The thing is…" se usa a menudo para…', options: ['introducir algo incómodo o una excusa', 'saludar', 'terminar una carta'], answer: 0, explain: 'Excusa suave.' },
    { type: 'mc', q: '"A holiday is what I need." Es…', options: ['la versión invertida de What I need is a holiday', 'incorrecta', 'una pregunta'], answer: 0, explain: 'Se puede invertir.' },
    { type: 'listen', say: 'All I want is some peace and quiet.', options: ['All I want is some peace and quiet.', 'All I want is a piece of cake.', 'I want peace and quiet for all.'], answer: 0, explain: 'All I want is…' },
    { type: 'fill', q: 'What ___ me is the noise. (molesta)', answers: ['bothers', 'annoys'], explain: 'bothers.' },
    { type: 'fill', q: 'The reason why I\'m late is ___ the bus broke down.', answers: ['that'], explain: 'is that.' },
    { type: 'fix', q: 'Corrige: "What I need are a vacation."', answers: ['What I need is a vacation.'], explain: 'Singular.' },
    { type: 'translate', dir: 'es-en', q: 'Lo que deberías hacer es hablar con ella.', answers: ['What you should do is talk to her', 'What you should do is to talk to her', 'What you should do is speak to her', 'What you should do is talk with her'], explain: 'What you should do is…' },
    { type: 'order', words: ['need', 'What', 'I', 'is', 'sleep'], answer: 'What I need is sleep', explain: 'What … is.' }
  ],
  summary: {
    rules: ['What + sujeto + verbo + is + énfasis.', 'Acciones: What I did was (to) + verbo.', 'All I want is / The thing is / The reason is that.'],
    avoid: ['What … are (plural).', 'The reason is because (en textos cuidados).', 'Olvidar do con acciones.'],
    remember: 'What I need is… = lo que necesito es…'
  },
  sources: [
    { name: 'Wikipedia — Cleft sentence (pseudo-clefts and all-clefts)', url: 'https://en.wikipedia.org/wiki/Cleft_sentence' },
    { name: 'Wikipedia — English relative clauses (free relatives)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' }
  ],
  verification: 'Pseudo-hendidas con what, su versión invertida y las hendidas con all revisadas con el artículo Cleft sentence. Fórmulas como The thing is y la preferencia por "the reason is that" siguen guías de uso estándar (no verificadas con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
