export default {
  id: 'B2-035',
  objective: 'Usar oraciones sustantivas con what (= lo que) como sujeto u objeto: What she said was true. I don\'t understand what you mean.',
  learn: [
    'what = "lo que" (the thing that): I know what you want. (Sé lo que quieres.)',
    'Como sujeto, el verbo va en singular: What surprised me was the price.',
    'No confundas: what (lo que, sin antecedente) vs. which / that (con antecedente): ✗ the thing what I need → ✓ the thing (that) I need / what I need.',
    'Expresiones: What matters is…, What I mean is…, That\'s what I thought.'
  ],
  realLife: 'Para explicar, aclarar y comentar ideas con naturalidad: "Eso es lo que pensé", "Lo que importa es…".',
  prereq: ['B2-033 Which Referring to a Whole Clause', 'B1-044 Reported Questions', 'B1-053 Defining Relative Clauses'],
  sections: [
    { type: 'grammar', title: '1. what = "lo que"', html: `
<table class="t"><tr><th>Función</th><th>Ejemplo</th><th>Español</th></tr>
<tr><td>Objeto</td><td><i>I don't understand <b>what</b> you mean.</i></td><td>No entiendo lo que quieres decir.</td></tr>
<tr><td>Sujeto</td><td><i><b>What</b> she said was true.</i></td><td>Lo que dijo era cierto.</td></tr>
<tr><td>Tras preposición</td><td><i>I'm interested in <b>what</b> you're doing.</i></td><td>Me interesa lo que estás haciendo.</td></tr>
<tr><td>Tras be</td><td><i>That's exactly <b>what</b> I wanted.</i></td><td>Eso es justo lo que quería.</td></tr></table>
<div class="card inner"><p><b>Truco:</b> si en español dices "lo que" y no hay un sustantivo justo antes, usa <b>what</b>. Si hay un sustantivo (<i>the book that…</i>), usa <b>that/which</b>.</p></div>` },
    { type: 'grammar', title: '2. Errores típicos', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>The thing what I need is time.</i></td><td><i>The thing <b>(that)</b> I need is time.</i> / <i><b>What</b> I need is time.</i></td></tr>
<tr><td><i>I know that you want.</i></td><td><i>I know <b>what</b> you want.</i></td></tr>
<tr><td><i>What she said were true.</i></td><td><i>What she said <b>was</b> true.</i></td></tr>
<tr><td><i>I don't know what do you mean.</i></td><td><i>I don't know what <b>you mean</b>.</i> (orden afirmativo)</td></tr></table>
<div class="card inner"><p>Frases muy usadas: <i>What matters is that you're safe. · What I mean is… · That's what I thought. · You get what you pay for.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario y expresiones', items: [
      { en: 'what matters', es: 'lo que importa', sounds: 'uat MÁ-terz', ipa: 'ˈwʌt ˈmætərz', ex: 'What matters is your health.', exEs: 'Lo que importa es tu salud.', notes: '' },
      { en: 'what I mean is', es: 'lo que quiero decir es', sounds: 'uat ai MÍIN is', ipa: 'ˈwʌt aɪ ˈmin ɪz', ex: "What I mean is, we need a plan.", exEs: 'Lo que quiero decir es que necesitamos un plan.', notes: '' },
      { en: "that's what I thought", es: 'eso es lo que pensé', sounds: 'dats uat ai ZÓT', ipa: 'ˈðæts ˈwʌt aɪ ˈθɔt', ex: "That's what I thought!", exEs: '¡Eso es lo que pensé!', notes: '' },
      { en: 'you get what you pay for', es: 'lo barato sale caro', sounds: 'yu get uat yu PÉI for', ipa: 'ju ˈɡɛt ˈwʌt ju ˈpeɪ fɔr', ex: 'The cheap shoes broke. You get what you pay for.', exEs: 'Los zapatos baratos se rompieron. Lo barato sale caro.', notes: 'Literal: recibes lo que pagas.' },
      { en: 'surprise', es: 'sorprender', sounds: 'ser-PRÁIZ', ipa: 'sərˈpraɪz', ex: 'What surprised me was the price.', exEs: 'Lo que me sorprendió fue el precio.', notes: '' },
      { en: 'worry', es: 'preocupar', sounds: 'UÉ-ri', ipa: 'ˈwəri', ex: 'What worries me is the cost.', exEs: 'Lo que me preocupa es el costo.', notes: '' },
      { en: 'exactly', es: 'exactamente, justo', sounds: 'ig-SÁKT-li', ipa: 'ɪɡˈzæktli', ex: "That's exactly what I wanted.", exEs: 'Es justo lo que quería.', notes: '' },
      { en: 'happen', es: 'pasar, ocurrir', sounds: 'JÁ-pen', ipa: 'ˈhæpən', ex: "Tell me what happened.", exEs: 'Cuéntame lo que pasó.', notes: '' },
      { en: 'deserve', es: 'merecer', sounds: 'di-SÉRV', ipa: 'dɪˈzərv', ex: 'You got what you deserved.', exEs: 'Tuviste lo que merecías.', notes: '' },
      { en: 'point', es: 'punto, idea, sentido', sounds: 'PÓINT', ipa: 'ˈpɔɪnt', ex: "I don't see what the point is.", exEs: 'No veo cuál es el sentido.', notes: '' },
      { en: 'be interested in', es: 'interesarse en', sounds: 'bi ÍN-tres-ted in', ipa: 'bi ˈɪntrəstəd ɪn', ex: "I'm interested in what you think.", exEs: 'Me interesa lo que piensas.', notes: '' },
      { en: 'take advice', es: 'seguir un consejo', sounds: 'teik ad-VÁIS', ipa: 'ˈteɪk ədˈvaɪs', ex: 'I did what you advised.', exEs: 'Hice lo que me aconsejaste.', notes: '' }
    ] },
    { type: 'pron', title: '4. what como "uat"', html: `<p>En inglés americano, <i>what</i> suele sonar /wʌt/ ("uat"), y ante vocal la t se vuelve suave: <i>what I mean</i> → "uá-rai-MÍIN". En <i>That's what I thought</i>, la fuerza va en <b>THOUGHT</b>.</p>`,
      items: [{ en: 'What I mean is, we need a plan.', ipa: 'ˈwʌt aɪ ˈmin ɪz wi ˈnid ə ˈplæn' }, { en: "That's what I thought.", ipa: 'ˈðæts ˈwʌt aɪ ˈθɔt' }, { en: 'What matters is your health.', ipa: 'ˈwʌt ˈmætərz ɪz jər ˈhɛlθ' }, { en: 'exactly', ipa: 'ɪɡˈzæktli' }] },
    { type: 'secrets', items: [
      { t: '"The thing what…" es dialectal', d: 'En algunos dialectos británicos se oye "the man what I saw", pero en inglés estándar es un error. Evítalo.' },
      { t: 'Frases para ganar tiempo', d: '"What I\'m trying to say is…" te da unos segundos para pensar y suena muy natural en conversación.' },
      { t: 'Lo barato sale caro', d: '"You get what you pay for" es la versión inglesa del refrán. Úsala cuando algo barato sale mal.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: unos audífonos baratos', lines: [
      { who: 'Kiara', en: "My new headphones broke after a week!", es: '¡Mis audífonos nuevos se rompieron a la semana!' },
      { who: 'Bruno', en: "What happened?", es: '¿Qué pasó?' },
      { who: 'Kiara', en: "I don't know. What surprised me was how fast it happened.", es: 'No sé. Lo que me sorprendió fue lo rápido que pasó.' },
      { who: 'Bruno', en: "How much did they cost?", es: '¿Cuánto costaron?' },
      { who: 'Kiara', en: "Ten soles. I know, I know… you get what you pay for.", es: 'Diez soles. Lo sé, lo sé… lo barato sale caro.' },
      { who: 'Bruno', en: "That's what I was going to say! What matters is you learned something.", es: '¡Eso es lo que iba a decir! Lo que importa es que aprendiste algo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I don\'t understand ___ you mean.', options: ['what', 'that', 'which'], answer: 0, explain: 'what = lo que.' },
    { type: 'mc', q: 'What she said ___ true.', options: ['was', 'were', 'have been'], answer: 0, explain: 'Sujeto what → singular.' },
    { type: 'mc', q: 'The book ___ I bought is great.', options: ['that', 'what', 'who'], answer: 0, explain: 'Con antecedente → that/which.' },
    { type: 'fill', q: '___ matters is your health. (lo que)', answers: ['What'], explain: 'What matters.' },
    { type: 'fill', q: "That's exactly ___ I wanted.", answers: ['what'], explain: 'what.' },
    { type: 'fill', q: 'You get what you pay ___ .', answers: ['for'], explain: 'pay for.' },
    { type: 'match', pairs: [['deserve', 'merecer'], ['worry', 'preocupar'], ['happen', 'ocurrir'], ['exactly', 'justo, exactamente']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The thing what I need is time."', answers: ['The thing I need is time.', 'The thing that I need is time.', 'What I need is time.'], explain: 'Sin what tras sustantivo.' },
    { type: 'translate', dir: 'es-en', q: 'Cuéntame lo que pasó.', answers: ['Tell me what happened'], explain: 'what happened.' },
    { type: 'speak', say: "That's what I thought.", es: 'Fuerza en THOUGHT.' },
    { type: 'write', q: 'Escribe 4 oraciones con what = "lo que" sobre tu trabajo o estudios: una como sujeto, una como objeto, una después de preposición y una con That\'s what…', model: "What I like most about my job is the people. I don't always understand what my boss wants. I'm interested in what other teams are doing. Learning English every day — that's what I promised myself.", checklist: ['what como sujeto + verbo singular', 'what como objeto', 'Preposición + what', "That's what…"] }
  ],
  test: [
    { type: 'mc', q: 'What worries me ___ the cost.', options: ['is', 'are', 'be'], answer: 0, explain: 'Singular.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I don't know what you mean.", "I don't know what do you mean.", "I don't know that you mean."], answer: 0, explain: 'what + orden afirmativo.' },
    { type: 'mc', q: '"You get what you pay for" equivale a…', options: ['Lo barato sale caro.', 'Paga lo que quieras.', 'El tiempo es oro.'], answer: 0, explain: 'Refrán.' },
    { type: 'mc', q: 'I did ___ you advised.', options: ['what', 'that', 'which'], answer: 0, explain: 'what = lo que.' },
    { type: 'listen', say: 'What surprised me was the price.', options: ['What surprised me was the price.', 'What surprised me was the place.', 'It surprised me what the price was.'], answer: 0, explain: 'surprised … price.' },
    { type: 'fill', q: "I'm interested ___ what you think.", answers: ['in'], explain: 'interested in.' },
    { type: 'fill', q: 'You got what you ___ . (merecías)', answers: ['deserved'], explain: 'deserved.' },
    { type: 'fix', q: 'Corrige: "What they told me were a lie."', answers: ['What they told me was a lie.'], explain: 'Singular.' },
    { type: 'translate', dir: 'es-en', q: 'Lo que importa es que estás bien.', answers: ["What matters is that you're OK", 'What matters is that you are OK', "What matters is that you're okay", 'What matters is that you are okay', "What matters is that you're fine", "What matters is that you're all right", "What matters is you're OK", 'What matters is that you are fine'], explain: 'What matters is…' },
    { type: 'order', words: ['what', "That's", 'wanted', 'I', 'exactly'], answer: "That's exactly what I wanted", explain: "That's what…" }
  ],
  summary: {
    rules: ['what = lo que (sin antecedente).', 'What + verbo singular como sujeto.', 'Orden afirmativo después de what.'],
    avoid: ['the thing what…', 'that donde va what.', 'What … were (plural).'],
    remember: '"Lo que" sin sustantivo delante = what.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses (free relatives)', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Relative clause (free relatives: "I like what I see")', url: 'https://en.wikipedia.org/wiki/Relative_clause' }
  ],
  verification: 'Relativas libres con what ("What he did was clearly impossible") revisadas con el artículo sobre oraciones relativas en inglés. El uso dialectal "the man what…" sigue descripciones generales del inglés británico regional (no verificado con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
