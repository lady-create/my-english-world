export default {
  id: 'B1-071',
  objective: 'Entender qué es un phrasal verb (verbo + partícula), por qué su significado cambia y cómo aprenderlos de forma eficaz.',
  learn: [
    'Un phrasal verb = verbo + partícula (up, down, out, off, on, in, back, away…): look + up, give + up.',
    'A veces el significado es literal (sit down = sentarse) y a veces idiomático (give up = rendirse, dejar).',
    'Muchos tienen un equivalente formal de una palabra: find out = discover, put off = postpone.',
    'Apréndelos en frases completas y por temas, no en listas sueltas.'
  ],
  realLife: 'Los nativos usan phrasal verbs constantemente en la conversación, series y mensajes. Entenderlos es clave para comprender el inglés real.',
  prereq: ['A1-044 Prepositions of Place', 'A2-066 Prepositions + -ing'],
  sections: [
    { type: 'grammar', title: '1. Verbo + partícula = nuevo significado', html: `
<table class="t"><tr><th>Verbo</th><th>Phrasal verb</th><th>Significado</th><th>Tipo</th></tr>
<tr><td>sit (sentarse)</td><td><b>sit down</b></td><td>sentarse</td><td>Literal</td></tr>
<tr><td>look (mirar)</td><td><b>look for</b></td><td>buscar</td><td>Semi-literal</td></tr>
<tr><td>give (dar)</td><td><b>give up</b></td><td>rendirse, dejar (un hábito)</td><td>Idiomático</td></tr>
<tr><td>run (correr)</td><td><b>run out of</b></td><td>quedarse sin</td><td>Idiomático</td></tr>
<tr><td>turn (girar)</td><td><b>turn down</b></td><td>bajar (volumen); rechazar</td><td>Dos significados</td></tr></table>
<div class="card inner"><p>La partícula a menudo da una pista: <b>up</b> = completar/aumentar (<i>eat up, turn up</i>), <b>down</b> = reducir (<i>slow down</i>), <b>out</b> = hacia fuera / hasta el final (<i>find out, sell out</i>), <b>back</b> = regresar (<i>call back</i>), <b>off</b> = separar/apagar (<i>take off, turn off</i>).</p></div>` },
    { type: 'grammar', title: '2. Informal vs formal', html: `
<table class="t"><tr><th>Phrasal verb (conversación)</th><th>Verbo formal (escritos)</th></tr>
<tr><td><i>find out</i></td><td><i>discover</i></td></tr>
<tr><td><i>put off</i></td><td><i>postpone</i></td></tr>
<tr><td><i>go up</i></td><td><i>increase</i></td></tr>
<tr><td><i>carry on</i></td><td><i>continue</i></td></tr>
<tr><td><i>look into</i></td><td><i>investigate</i></td></tr></table>
<div class="card inner"><p>Los hispanohablantes tienden a usar el verbo formal porque se parece al español (<i>discover, continue</i>). ¡No es un error!, pero en una conversación informal sonarás más natural con el phrasal verb.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'give up', es: 'rendirse; dejar (un hábito)', sounds: 'guiv ÁP', ipa: 'ˌgɪv ˈʌp', ex: "Don't give up!", exEs: '¡No te rindas!', notes: '' },
      { en: 'look for', es: 'buscar', sounds: 'LÚK for', ipa: 'ˈlʊk fər', ex: "I'm looking for my keys.", exEs: 'Estoy buscando mis llaves.', notes: '' },
      { en: 'find out', es: 'averiguar, enterarse', sounds: 'faind ÁUT', ipa: 'ˌfaɪnd ˈaʊt', ex: 'I found out the truth.', exEs: 'Me enteré de la verdad.', notes: '' },
      { en: 'put off', es: 'posponer', sounds: 'put ÓF', ipa: 'ˌpʊt ˈɔf', ex: 'They put off the meeting.', exEs: 'Pospusieron la reunión.', notes: '' },
      { en: 'run out of', es: 'quedarse sin', sounds: 'ran ÁUT ov', ipa: 'ˌrʌn ˈaʊt əv', ex: "We've run out of milk.", exEs: 'Nos quedamos sin leche.', notes: '' },
      { en: 'turn down', es: 'bajar (volumen); rechazar', sounds: 'tern DÁUN', ipa: 'ˌtərn ˈdaʊn', ex: 'Please turn down the music.', exEs: 'Baja la música, por favor.', notes: '' },
      { en: 'carry on', es: 'continuar, seguir', sounds: 'ka-ri ÓN', ipa: 'ˌkæri ˈɑn', ex: 'Carry on, please.', exEs: 'Continúa, por favor.', notes: '' },
      { en: 'call back', es: 'devolver la llamada', sounds: 'kol BÁK', ipa: 'ˌkɔl ˈbæk', ex: "I'll call you back later.", exEs: 'Te devuelvo la llamada luego.', notes: '' },
      { en: 'go up', es: 'subir (precios)', sounds: 'gou ÁP', ipa: 'ˌgoʊ ˈʌp', ex: 'Prices have gone up.', exEs: 'Los precios han subido.', notes: '' },
      { en: 'look into', es: 'investigar, examinar', sounds: 'luk ÍN-tu', ipa: 'ˌlʊk ˈɪntu', ex: "We'll look into the problem.", exEs: 'Investigaremos el problema.', notes: '' },
      { en: 'particle', es: 'partícula', sounds: 'PÁR-ti-kel', ipa: 'ˈpɑrtɪkəl', ex: '"Up" is a particle here.', exEs: '"Up" es una partícula aquí.', notes: '' },
      { en: 'sit down', es: 'sentarse', sounds: 'sit DÁUN', ipa: 'ˌsɪt ˈdaʊn', ex: 'Please sit down.', exEs: 'Siéntese, por favor.', notes: '' }
    ] },
    { type: 'pron', title: '4. La partícula lleva el acento', html: `<p>En los phrasal verbs, el acento fuerte suele caer en la <b>partícula</b>: <i>give <b>UP</b></i>, <i>find <b>OUT</b></i>, <i>sit <b>DOWN</b></i>. Además se unen: <i>give up</i> suena "gi-VÁP", <i>find out</i> "fain-DÁUT".</p>`,
      items: [{ en: "Don't give up!", ipa: 'doʊnt ˌgɪv ˈʌp' }, { en: 'I found out the truth.', ipa: 'aɪ ˌfaʊnd ˈaʊt ðə ˈtruθ' }, { en: "We've run out of milk.", ipa: 'wiv ˌrʌn ˈaʊt əv ˈmɪlk' }, { en: 'particle', ipa: 'ˈpɑrtɪkəl' }] },
    { type: 'secrets', items: [
      { t: 'Cuaderno por temas', d: 'Agrupa los phrasal verbs por situación (llamadas: call back, hang up, hold on) en lugar de por verbo. Se recuerdan mucho mejor.' },
      { t: 'Escucha la partícula', d: 'Como la partícula lleva el acento, es lo que más se oye. Si escuchas "...UP!" o "...OUT", piensa en un phrasal verb.' },
      { t: 'Diccionario', d: 'Los diccionarios para estudiantes listan los phrasal verbs al final de la entrada del verbo principal (busca "give" para encontrar "give up").' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un día con problemas', lines: [
      { who: 'Roommate', en: "What are you looking for?", es: '¿Qué estás buscando?' },
      { who: 'You', en: "My charger. And we've run out of coffee too!", es: 'Mi cargador. ¡Y también nos quedamos sin café!' },
      { who: 'Roommate', en: "Relax. Sit down. I'll go to the shop.", es: 'Tranquila. Siéntate. Yo voy a la tienda.' },
      { who: 'You', en: "Thanks. Oh, and my boss called. I have to call her back.", es: 'Gracias. Ah, y llamó mi jefa. Tengo que devolverle la llamada.' },
      { who: 'Roommate', en: 'Did you find out about the new project?', es: '¿Te enteraste del nuevo proyecto?' },
      { who: 'You', en: "Not yet. They put off the meeting until Monday.", es: 'Todavía no. Pospusieron la reunión hasta el lunes.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"give up" significa…', options: ['rendirse / dejar', 'dar arriba', 'regalar'], answer: 0, explain: 'Idiomático.' },
    { type: 'mc', q: 'Formal de "put off":', options: ['postpone', 'continue', 'discover'], answer: 0, explain: 'postpone.' },
    { type: 'mc', q: 'En "find out", el acento cae en…', options: ['out', 'find'], answer: 0, explain: 'La partícula.' },
    { type: 'fill', q: "I'm looking ___ my keys. (buscando)", answers: ['for'], explain: 'look for.' },
    { type: 'fill', q: "We've run out ___ milk.", answers: ['of'], explain: 'run out of.' },
    { type: 'fill', q: "I'll call you ___ later. (devolver)", answers: ['back'], explain: 'call back.' },
    { type: 'match', pairs: [['find out', 'averiguar'], ['carry on', 'continuar'], ['go up', 'subir'], ['look into', 'investigar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I am looking my glasses."', answers: ['I am looking for my glasses.', "I'm looking for my glasses.", 'I am looking for my glasses'], explain: 'look for.' },
    { type: 'translate', dir: 'es-en', q: 'Los precios han subido.', answers: ['Prices have gone up', 'Prices have increased', 'The prices have gone up'], explain: 'go up.' },
    { type: 'speak', say: "Don't give up! Carry on.", es: 'Anima a alguien.' },
    { type: 'write', q: 'Reescribe con phrasal verbs para que suene más natural: "I discovered that the meeting was postponed, so I continued working."', model: 'I found out that the meeting was put off, so I carried on working.', checklist: ['discover → find out', 'postpone → put off', 'continue → carry on'] }
  ],
  test: [
    { type: 'mc', q: 'Un phrasal verb es…', options: ['verbo + partícula', 'sustantivo + adjetivo', 'dos verbos'], answer: 0, explain: 'Verbo + partícula.' },
    { type: 'mc', q: '"sit down" es…', options: ['literal', 'idiomático'], answer: 0, explain: 'Literal.' },
    { type: 'mc', q: 'Formal de "carry on":', options: ['continue', 'increase', 'postpone'], answer: 0, explain: 'continue.' },
    { type: 'mc', q: '"Please turn down the music" =', options: ['Baja la música.', 'Rechaza la música.'], answer: 0, explain: 'turn down = bajar.' },
    { type: 'listen', say: "They put off the meeting until Monday.", options: ["They put off the meeting until Monday.", "They called off the meeting on Monday.", "They put off the party until Sunday."], answer: 0, explain: 'put off / Monday.' },
    { type: 'fill', q: "We'll look ___ the problem. (investigar)", answers: ['into'], explain: 'look into.' },
    { type: 'fill', q: 'I found ___ the truth. (enteré)', answers: ['out'], explain: 'find out.' },
    { type: 'fix', q: 'Corrige: "We have run out milk."', answers: ['We have run out of milk.', "We've run out of milk.", 'We have run out of milk'], explain: 'run out of.' },
    { type: 'translate', dir: 'es-en', q: '¡No te rindas!', answers: ["Don't give up", 'Do not give up'], explain: 'give up.' },
    { type: 'order', words: ['back', "I'll", 'later', 'you', 'call'], answer: "I'll call you back later", explain: 'call back.' }
  ],
  summary: {
    rules: ['Phrasal verb = verbo + partícula, con significado propio.', 'Acento en la partícula.', 'Muchos tienen un sinónimo formal de una palabra.'],
    avoid: ['Traducir palabra por palabra.', 'Olvidar la partícula (look my keys).', 'Usar solo verbos formales al hablar.'],
    remember: 'Apréndelos en frases y por temas.'
  },
  sources: [
    { name: 'Wikipedia — Phrasal verb', url: 'https://en.wikipedia.org/wiki/Phrasal_verb' },
    { name: 'Wikipedia — English phrasal verbs', url: 'https://en.wikipedia.org/wiki/English_phrasal_verbs' }
  ],
  verification: 'Definición de phrasal verb (verbo + partícula, significado literal o idiomático) revisados con los artículos citados; el acento en la partícula es la pauta habitual de pronunciación en materiales para estudiantes (los artículos no la tratan); significados de los phrasal verbs según su uso estándar en diccionarios para estudiantes. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
