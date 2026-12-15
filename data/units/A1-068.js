export default {
  id: 'A1-068',
  objective: "Hacer sugerencias con Let's… y otras fórmulas (Why don't we…?, How about…?), y aceptarlas o rechazarlas con naturalidad.",
  learn: [
    "Let's + verbo base = Vamos a… / ¡Hagamos…! (sugerencia que te incluye).",
    "Negativa: Let's not + verbo.",
    "Alternativas: Why don't we + verbo? / How about + -ing o sustantivo?",
    "Responder: Good idea! / Sounds great! / I'd rather not… / Maybe another time."
  ],
  realLife: 'Para hacer planes con amigos, familia o compañeros: salir, comer, estudiar juntos o decidir qué hacer el fin de semana.',
  prereq: ['A1-048 Imperatives', "A1-058 I'd Like..."],
  sections: [
    { type: 'grammar', title: "1. Let's", html: `
<p><b>Let's</b> = <b>let us</b>. Se usa para sugerir algo que haremos <b>juntos</b>. Va seguido del <b>verbo base</b> (sin to, sin -ing).</p>
<table class="t"><tr><th>Afirmativa</th><th>Negativa</th></tr>
<tr><td>Let's go to the beach.</td><td><b>Let's not</b> go to the beach.</td></tr>
<tr><td>Let's eat pizza tonight.</td><td>Let's not eat out tonight.</td></tr></table>
<p>✗ <i>Let's to go</i> · ✗ <i>Let's going</i> · ✗ <i>Let's don't go</i> (se oye en EE. UU. informal, pero la forma estándar es <b>Let's not</b>).</p>
<p>Coletilla para confirmar: <i>Let's go, <b>shall we?</b></i> (¿vamos?).</p>` },
    { type: 'grammar', title: '2. Otras formas de sugerir', html: `
<table class="t"><tr><th>Fórmula</th><th>+</th><th>Ejemplo</th></tr>
<tr><td><b>Why don't we</b>…?</td><td>verbo base</td><td>Why don't we watch a movie?</td></tr>
<tr><td><b>How about</b>…?</td><td>-ing / sustantivo</td><td>How about going to the park? / How about Friday?</td></tr>
<tr><td><b>What about</b>…?</td><td>-ing / sustantivo</td><td>What about Chinese food?</td></tr>
<tr><td><b>We could</b>…</td><td>verbo base</td><td>We could take a taxi.</td></tr></table>
<p>Ojo: <i>Why don't we…?</i> parece una pregunta de "¿por qué no…?", pero es una sugerencia amable: no esperas una razón, sino un sí o un no.</p>` },
    { type: 'grammar', title: '3. Responder', html: `
<table class="t"><tr><th>Aceptar</th><th>Rechazar con tacto</th></tr>
<tr><td>Good idea! · Sounds great! · Sure, why not? · I'd love to! · Let's do it!</td><td>I'm not sure… · I'd rather not. (prefiero no) · Maybe another time. · I'm a bit tired. How about…? (y propones otra cosa)</td></tr></table>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: "Let's…", es: 'Vamos a… / Hagamos…', sounds: 'LÉTS', ipa: 'lɛts', ex: "Let's go!", exEs: '¡Vamos!', notes: '= let us.' },
      { en: "Let's not…", es: 'Mejor no…', sounds: 'lets NÁT', ipa: 'lɛts ˈnɑt', ex: "Let's not argue.", exEs: 'No discutamos.', notes: 'Negativa.' },
      { en: "Why don't we…?", es: '¿Por qué no…?', sounds: 'wai DÓUNT wi', ipa: 'ˈwaɪ ˈdoʊnt wi', ex: "Why don't we study together?", exEs: '¿Por qué no estudiamos juntos?', notes: 'Sugerencia, no pregunta.' },
      { en: 'How about…?', es: '¿Qué tal si…?', sounds: 'JÁU a-baut', ipa: 'ˈhaʊ əˌbaʊt', ex: 'How about a coffee?', exEs: '¿Qué tal un café?', notes: '+ -ing o sustantivo.' },
      { en: 'Sounds great!', es: '¡Suena genial!', sounds: 'saundz GRÉIT', ipa: 'ˈsaʊndz ˈɡreɪt', ex: "Pizza tonight? — Sounds great!", exEs: '¿Pizza esta noche? — ¡Suena genial!', notes: 'Sin "it" al inicio.' },
      { en: 'Good idea!', es: '¡Buena idea!', sounds: 'gud ai-DÍ-a', ipa: 'ˈɡʊd aɪˈdiə', ex: "Let's walk. — Good idea!", exEs: 'Caminemos. — ¡Buena idea!', notes: 'idea: acento en DE.' },
      { en: "I'd rather not.", es: 'Prefiero no.', sounds: 'aid RÆ-der NÁT', ipa: 'aɪd ˈræðər ˈnɑt', ex: "Let's go dancing. — I'd rather not.", exEs: 'Vamos a bailar. — Prefiero no.', notes: 'Rechazo suave.' },
      { en: 'Maybe another time.', es: 'Quizás otro día.', sounds: 'méi-bi a-NÓ-der taim', ipa: 'ˈmeɪbi əˈnʌðər ˈtaɪm', ex: "I can't today. Maybe another time.", exEs: 'Hoy no puedo. Quizás otro día.', notes: 'Muy útil.' },
      { en: 'eat out', es: 'comer fuera', sounds: 'it ÁUT', ipa: 'ˈit ˈaʊt', ex: "Let's eat out tonight.", exEs: 'Comamos fuera esta noche.', notes: 'En un restaurante.' },
      { en: 'stay in', es: 'quedarse en casa', sounds: 'stei ÍN', ipa: 'ˈsteɪ ˈɪn', ex: "Let's stay in and watch a movie.", exEs: 'Quedémonos en casa y veamos una película.', notes: 'Contrario de go out.' },
      { en: 'take a break', es: 'tomar un descanso', sounds: 'teik a BRÉIK', ipa: 'ˈteɪk ə ˈbreɪk', ex: "Let's take a break.", exEs: 'Tomemos un descanso.', notes: 'Clásico en clase y trabajo.' },
      { en: 'get together', es: 'reunirse', sounds: 'get tu-GÉ-der', ipa: 'ˈɡɛt təˈɡɛðər', ex: "Let's get together on Saturday.", exEs: 'Juntémonos el sábado.', notes: 'Plan informal.' }
    ] },
    { type: 'pron', title: "5. let's vs. lets", html: `<p><b>Let's</b> (sugerencia) y <b>lets</b> (permite: <i>She lets me drive</i>) suenan igual: /lɛts/. La diferencia es solo escrita: el apóstrofo.</p>`,
      items: [{ en: "Let's go!", ipa: 'lɛts ˈɡoʊ' }, { en: "Let's not wait.", ipa: 'lɛts ˈnɑt ˈweɪt' }, { en: "Why don't we go?", ipa: 'ˈwaɪ ˈdoʊnt wi ˈɡoʊ' }, { en: 'How about tomorrow?', ipa: 'ˈhaʊ əˌbaʊt təˈmɑroʊ' }] },
    { type: 'secrets', items: [
      { t: "Let's = ¡vamos!", d: '"Let\'s go!" es el "¡vamos!" para arrancar algo. "Let\'s do this!" = ¡hagámoslo! (motivación).' },
      { t: 'Rechazar sin decir no', d: 'En inglés casi nunca se dice "No" a secas a una invitación. Se usa "I\'d love to, but…" o "Maybe another time".' },
      { t: 'How about you?', d: 'Además de sugerencias, How about you? / What about you? = ¿Y tú? (para devolver una pregunta).' },
      { t: "Let's see", d: '"Let\'s see…" o "Let me see…" = a ver…, veamos… Sirve para pensar en voz alta.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: planes para el sábado', lines: [
      { who: 'Kate', en: "What do you want to do on Saturday?", es: '¿Qué quieres hacer el sábado?' },
      { who: 'You', en: "Let's go to the beach!", es: '¡Vamos a la playa!' },
      { who: 'Kate', en: "Hmm, it's cold this week. Why don't we go to the movies?", es: 'Mmm, esta semana hace frío. ¿Por qué no vamos al cine?' },
      { who: 'You', en: "Good idea. How about the new comedy?", es: 'Buena idea. ¿Qué tal la nueva comedia?' },
      { who: 'Kate', en: "Sounds great! And let's eat out after the movie.", es: '¡Suena genial! Y comamos fuera después de la película.' },
      { who: 'You', en: "OK, but let's not go to an expensive place.", es: 'Ok, pero no vayamos a un lugar caro.' },
      { who: 'Kate', en: "Deal! Let's meet at six.", es: '¡Trato hecho! Encontrémonos a las seis.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "Let's ___ a break.", options: ['to take', 'take', 'taking'], answer: 1, explain: "Let's + verbo base." },
    { type: 'mc', q: 'How about ___ to the park?', options: ['go', 'going', 'to go'], answer: 1, explain: 'How about + -ing.' },
    { type: 'mc', q: "Why don't we ___ a movie?", options: ['watch', 'watching', 'to watch'], answer: 0, explain: "Why don't we + verbo base." },
    { type: 'fill', q: "Let's ___ go out tonight. I'm tired. (negativa)", answers: ['not'], explain: "Let's not." },
    { type: 'fill', q: '"Pizza?" — "Sounds ___!" (genial)', answers: ['great', 'good'], explain: 'Sounds great!' },
    { type: 'match', pairs: [["I'd rather not.", 'Prefiero no.'], ['Maybe another time.', 'Quizás otro día.'], ['eat out', 'comer fuera'], ['stay in', 'quedarse en casa']], explain: 'Expresiones.' },
    { type: 'fix', q: "Corrige: \"Let's to study together.\"", answers: ["Let's study together", "Let's study together."], explain: 'Sin to.' },
    { type: 'order', words: ["don't", 'Why', 'we', 'together', 'study'], answer: "Why don't we study together", explain: "Why don't we + verbo." },
    { type: 'translate', dir: 'es-en', q: '¡Vamos a la playa!', answers: ["Let's go to the beach!", "Let's go to the beach"], explain: "Let's go." },
    { type: 'speak', say: "Why don't we eat out tonight? — Sounds great!", es: '¿Por qué no comemos fuera esta noche? — ¡Suena genial!' }
  ],
  test: [
    { type: 'mc', q: '"Let\'s" es la contracción de…', options: ['let is', 'let us', 'let has'], answer: 1, explain: 'let us.' },
    { type: 'mc', q: 'Negativa estándar:', options: ["Let's don't go.", "Let's not go.", "Don't let's go."], answer: 1, explain: "Let's not." },
    { type: 'mc', q: 'Rechazo cortés:', options: ['No.', "I'd love to, but I can't. Maybe another time.", 'Never!'], answer: 1, explain: 'Agradece y deja la puerta abierta.' },
    { type: 'mc', q: '"How about you?" significa…', options: ['¿Y tú?', '¿Cómo estás?', '¿Dónde estás?'], answer: 0, explain: 'Devolver la pregunta.' },
    { type: 'listen', say: "Let's take a break.", options: ["Let's take a break.", "Let's make a cake.", "Let's take a bike."], answer: 0, explain: 'take a break.' },
    { type: 'fill', q: 'What ___ Chinese food? (¿qué tal…?)', answers: ['about'], explain: 'What about…?' },
    { type: 'fill', q: "Let's get ___ on Sunday. (reunirnos)", answers: ['together'], explain: 'get together.' },
    { type: 'fix', q: 'Corrige: "How about go to the beach?"', answers: ['How about going to the beach?', 'How about going to the beach'], explain: 'How about + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Quedémonos en casa.', answers: ["Let's stay in", "Let's stay home", "Let's stay at home"], explain: "Let's stay in/home." },
    { type: 'translate', dir: 'en-es', q: "Why don't we take a taxi?", answers: ['¿Por qué no tomamos un taxi?', '¿Por qué no cogemos un taxi?', '¿Y si tomamos un taxi?'], explain: 'Sugerencia.' }
  ],
  summary: {
    rules: ["Let's / Let's not + verbo base.", "Why don't we + verbo base?", 'How about / What about + -ing o sustantivo?', 'Aceptar: Sounds great! Rechazar: Maybe another time.'],
    avoid: ["\"Let's to go\".", '"How about go".', 'Decir "No" a secas.'],
    remember: "Let's go! — la sugerencia más corta del inglés."
  },
  sources: [
    { name: "Cambridge Dictionary — Let's", url: 'https://dictionary.cambridge.org/grammar/british-grammar/let-s' },
    { name: 'Cambridge Dictionary — Suggestions', url: 'https://dictionary.cambridge.org/grammar/british-grammar/suggestions' }
  ],
  verification: "Formas let's / let's not y fórmulas de sugerencia contrastadas con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada."
};
