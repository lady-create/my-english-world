export default {
  id: 'B1-095',
  objective: 'Traducir del español al inglés (y al revés) las estructuras B1 que no se traducen palabra por palabra: "llevo… + gerundio", "si tuviera…", "ojalá", "se + verbo" (pasiva/impersonal), "me dijo que…", "debe de…", "lo que…".',
  learn: [
    'Duración: "Llevo dos años viviendo aquí" = I\'ve been living here for two years. "Hace un año que no lo veo" = I haven\'t seen him for a year.',
    'Hipótesis y deseos: "Si tuviera tiempo, viajaría" = If I had time, I would travel. "Ojalá supiera" = I wish I knew.',
    'Se impersonal / pasiva refleja: "Se habla inglés" = English is spoken / People speak English. "Se dice que…" = It is said that… / People say…',
    'Estilo indirecto y deducción: "Me dijo que vendría" = She told me she would come. "Debe de estar cansado" = He must be tired.'
  ],
  realLife: 'Dejar de "traducir en la cabeza" y producir frases naturales cuando escribes correos, hablas en reuniones o traduces textos del trabajo.',
  prereq: ['B1-004 Present Perfect Continuous', 'B1-024 Second Conditional', 'B1-027 Wish + Past', 'B1-031 Passive: Present', 'B1-041 Reported Statements'],
  sections: [
    { type: 'grammar', title: '1. Tiempo, hipótesis y deseos', html: `
<table class="t"><tr><th>Español</th><th>✗ Literal</th><th>✓ Inglés natural</th></tr>
<tr><td>Llevo dos años viviendo aquí.</td><td><i>I carry two years living here.</i></td><td>I<b>'ve been living</b> here <b>for</b> two years.</td></tr>
<tr><td>Hace un año que no lo veo.</td><td><i>It makes a year that I don't see him.</i></td><td>I <b>haven't seen</b> him <b>for</b> a year.</td></tr>
<tr><td>Si tuviera tiempo, viajaría.</td><td><i>If I would have time…</i></td><td><b>If I had</b> time, I <b>would</b> travel.</td></tr>
<tr><td>Ojalá supiera nadar.</td><td><i>Hopefully I know swim.</i></td><td>I <b>wish I knew</b> how to swim.</td></tr>
<tr><td>Si yo fuera tú…</td><td><i>If I was you…</i> (coloquial)</td><td><b>If I were you</b>, I'd…</td></tr>
<tr><td>Cuando llegue, te aviso.</td><td><i>When I will arrive…</i></td><td><b>When I arrive</b>, I'll let you know.</td></tr></table>` },
    { type: 'grammar', title: '2. "Se", estilo indirecto, deducción y "lo que"', html: `
<table class="t"><tr><th>Español</th><th>✓ Inglés natural</th></tr>
<tr><td>Aquí <b>se habla</b> inglés.</td><td>English <b>is spoken</b> here.</td></tr>
<tr><td><b>Se dice</b> que es el mejor.</td><td><b>People say</b> it's the best. / It<b>'s said</b> to be the best.</td></tr>
<tr><td><b>Se me olvidó</b> la llave.</td><td>I <b>forgot</b> the key.</td></tr>
<tr><td><b>Me dijo que</b> vendría.</td><td>She <b>told me</b> (that) she <b>would</b> come.</td></tr>
<tr><td><b>Me preguntó dónde</b> vivía.</td><td>He <b>asked me where I lived</b>. (✗ where did I live)</td></tr>
<tr><td><b>Debe de</b> estar cansado.</td><td>He <b>must be</b> tired.</td></tr>
<tr><td><b>No puede ser</b> verdad.</td><td>It <b>can't be</b> true.</td></tr>
<tr><td><b>Lo que</b> necesito es dormir.</td><td><b>What</b> I need is sleep. (✗ The what)</td></tr>
<tr><td>Es la chica <b>cuyo</b> padre es piloto.</td><td>She's the girl <b>whose</b> father is a pilot.</td></tr></table>` },
    { type: 'vocab', title: '3. Expresiones clave del taller', items: [
      { en: "I've been … for…", es: 'llevo … (tiempo)', sounds: 'aiv bin … for', ipa: 'aɪv bɪn … fər', ex: "I've been studying English for three years.", exEs: 'Llevo tres años estudiando inglés.', notes: '' },
      { en: "I haven't … for…", es: 'hace … que no…', sounds: 'ai JÁ-vent … for', ipa: 'aɪ ˈhævənt … fər', ex: "I haven't eaten for hours.", exEs: 'Hace horas que no como.', notes: '' },
      { en: 'I wish I…', es: 'ojalá (presente irreal)', sounds: 'ai UÍSH ai', ipa: 'aɪ ˈwɪʃ aɪ', ex: 'I wish I had more time.', exEs: 'Ojalá tuviera más tiempo.', notes: 'wish + pasado.' },
      { en: 'I hope…', es: 'ojalá (algo posible)', sounds: 'ai JÓUP', ipa: 'aɪ ˈhoʊp', ex: 'I hope it doesn\'t rain tomorrow.', exEs: 'Ojalá no llueva mañana.', notes: 'hope + presente/futuro.' },
      { en: 'is spoken / is made', es: 'se habla / se hace', sounds: 'is SPÓU-ken', ipa: 'ɪz ˈspoʊkən', ex: 'Spanish is spoken in many countries.', exEs: 'El español se habla en muchos países.', notes: 'Pasiva.' },
      { en: 'people say', es: 'se dice, dicen', sounds: 'PÍI-pel sei', ipa: 'ˈpipəl ˈseɪ', ex: 'People say this restaurant is great.', exEs: 'Se dice que este restaurante es genial.', notes: '' },
      { en: 'told me (that)', es: 'me dijo que', sounds: 'TÓULD mi', ipa: 'ˈtoʊld mi', ex: 'She told me she was tired.', exEs: 'Me dijo que estaba cansada.', notes: 'tell + persona.' },
      { en: 'asked me if', es: 'me preguntó si', sounds: 'ÁSKT mi if', ipa: 'ˈæskt mi ɪf', ex: 'He asked me if I was OK.', exEs: 'Me preguntó si estaba bien.', notes: 'Orden afirmativo.' },
      { en: 'must be', es: 'debe de ser/estar', sounds: 'MÁST bi', ipa: 'ˈmʌst bi', ex: 'She must be at home.', exEs: 'Debe de estar en casa.', notes: 'Deducción.' },
      { en: 'what (= lo que)', es: 'lo que', sounds: 'UÁT', ipa: 'ˈwʌt', ex: "That's what I said.", exEs: 'Eso es lo que dije.', notes: '' },
      { en: 'whose', es: 'cuyo/a', sounds: 'JÚUZ', ipa: 'ˈhuz', ex: 'The man whose car was stolen called the police.', exEs: 'El hombre cuyo carro fue robado llamó a la policía.', notes: '' },
      { en: 'if I were you', es: 'si yo fuera tú', sounds: 'if ai UÉR yu', ipa: 'ɪf aɪ ˈwər ju', ex: "If I were you, I'd take the job.", exEs: 'Si yo fuera tú, aceptaría el trabajo.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Ojalá: wish o hope', d: '¿Es posible? → hope ("I hope you pass"). ¿Es irreal o imposible ahora? → wish + pasado ("I wish I were taller").' },
      { t: '"Se" casi nunca es "itself"', d: 'El "se" impersonal se traduce con pasiva, con people/you/they, o simplemente con el sujeto real: "Se me cayó" = I dropped it.' },
      { t: 'Traduce ideas, no palabras', d: 'Pregúntate: ¿cómo lo diría un nativo? Si tu frase suena rara al leerla en voz alta, busca la estructura de esta unidad.' }
    ] },
    { type: 'dialogue', title: '4. Taller con una compañera', lines: [
      { who: 'Classmate', en: 'How do I say "Llevo tres meses buscando trabajo"?', es: '¿Cómo digo "Llevo tres meses buscando trabajo"?' },
      { who: 'You', en: '"I\'ve been looking for a job for three months."', es: '"I\'ve been looking for a job for three months."' },
      { who: 'Classmate', en: 'And "Ojalá encuentre algo pronto"?', es: '¿Y "Ojalá encuentre algo pronto"?' },
      { who: 'You', en: 'That\'s possible, so use hope: "I hope I find something soon."', es: 'Eso es posible, así que usa hope: "I hope I find something soon."' },
      { who: 'Classmate', en: 'And "Me dijeron que me llamarían"?', es: '¿Y "Me dijeron que me llamarían"?' },
      { who: 'You', en: '"They told me they would call me." Remember: will becomes would.', es: '"They told me they would call me." Recuerda: will se convierte en would.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Llevo dos años viviendo aquí":', options: ["I've been living here for two years.", 'I am living here since two years.'], answer: 0, explain: 'Present perfect continuous + for.' },
    { type: 'mc', q: '"Ojalá no llueva mañana" (posible):', options: ["I hope it doesn't rain tomorrow.", "I wish it didn't rain tomorrow."], answer: 0, explain: 'Posible → hope.' },
    { type: 'mc', q: '"Me preguntó dónde vivía":', options: ['He asked me where I lived.', 'He asked me where did I live.'], answer: 0, explain: 'Orden afirmativo.' },
    { type: 'translate', dir: 'es-en', q: 'Si tuviera más dinero, compraría una casa.', answers: ['If I had more money, I would buy a house', "If I had more money, I'd buy a house"], explain: 'Segundo condicional.' },
    { type: 'translate', dir: 'es-en', q: 'Aquí se habla inglés.', answers: ['English is spoken here', 'People speak English here', 'They speak English here'], explain: 'Pasiva / people.' },
    { type: 'translate', dir: 'es-en', q: 'Debe de estar cansada.', answers: ['She must be tired'], explain: 'must be.' },
    { type: 'fill', q: 'I wish I ___ how to swim. (supiera)', answers: ['knew'], explain: 'wish + pasado.' },
    { type: 'fill', q: '___ I need is a holiday. (lo que)', answers: ['What'], explain: 'What = lo que.' },
    { type: 'fix', q: 'Corrige: "If I would have time, I would help you."', answers: ['If I had time, I would help you.', "If I had time, I'd help you.", 'If I had time, I would help you'], explain: 'If + pasado.' },
    { type: 'speak', say: "I've been studying English for three years, and I wish I spoke it better.", es: 'Habla de tu inglés.' },
    { type: 'write', q: 'Traduce este mensaje al inglés de forma natural: "Hola, Ana. Llevo una semana intentando llamarte. Me dijeron que estabas de viaje. Ojalá lo estés pasando bien. Si tuviera vacaciones, iría contigo. Lo que quiero saber es cuándo vuelves."', model: "Hi Ana! I've been trying to call you for a week. They told me you were traveling. I hope you're having a great time. If I had a vacation, I'd go with you! What I want to know is when you're coming back.", checklist: ["Llevo… = I've been …ing for", 'Me dijeron que = They told me (that)', 'Ojalá (posible) = I hope', 'Si tuviera = If I had', 'Lo que = What'] }
  ],
  test: [
    { type: 'translate', dir: 'es-en', q: 'Hace un año que no lo veo.', answers: ["I haven't seen him for a year", 'I have not seen him for a year', "I haven't seen him in a year"], explain: "haven't + participio + for." },
    { type: 'translate', dir: 'es-en', q: 'Ojalá tuviera más tiempo.', answers: ['I wish I had more time'], explain: 'wish + pasado.' },
    { type: 'translate', dir: 'es-en', q: 'Me dijo que vendría.', answers: ['She told me she would come', 'He told me he would come', 'She told me that she would come', 'He told me that he would come', "She said she would come", "He said he would come"], explain: 'will → would.' },
    { type: 'translate', dir: 'es-en', q: 'Es el hombre cuyo hijo es médico.', answers: ["He's the man whose son is a doctor", 'He is the man whose son is a doctor', "It's the man whose son is a doctor"], explain: 'whose.' },
    { type: 'translate', dir: 'en-es', q: 'If I were you, I would accept the offer.', answers: ['Si yo fuera tú, aceptaría la oferta', 'Yo que tú, aceptaría la oferta', 'Si fuera tú, aceptaría la oferta'], explain: 'If I were you.' },
    { type: 'mc', q: '"Se me olvidó la llave":', options: ['I forgot the key.', 'The key forgot itself to me.'], answer: 0, explain: 'Sujeto real.' },
    { type: 'mc', q: '"No puede ser verdad":', options: ["It can't be true.", "It mustn't be true."], answer: 0, explain: "can't (deducción)." },
    { type: 'mc', q: '"Cuando llegue, te aviso":', options: ["When I arrive, I'll let you know.", "When I will arrive, I let you know."], answer: 0, explain: 'when + presente.' },
    { type: 'fix', q: 'Corrige: "The what I want is to rest."', answers: ['What I want is to rest.', 'What I want is to rest', 'What I want is rest.'], explain: 'What = lo que.' },
    { type: 'fix', q: 'Corrige: "I am working here since 2020."', answers: ["I've been working here since 2020.", 'I have been working here since 2020.', "I've worked here since 2020.", 'I have worked here since 2020.'], explain: 'since → present perfect.' }
  ],
  summary: {
    rules: ["Llevo… = I've been …ing for; hace… que no = I haven't … for.", 'Si tuviera = If I had…, I would; ojalá = hope (posible) / wish + pasado (irreal).', 'Se = pasiva / people; me dijo que = told me (that) + backshift; lo que = what.'],
    avoid: ['I am … since…', 'If I would have…', 'asked me where did I…'],
    remember: 'Traduce ideas, no palabras.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' }
  ],
  verification: 'Equivalencias revisadas con los artículos citados (condicionales, pasiva, estilo indirecto) y coherentes con las unidades B1 correspondientes. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
