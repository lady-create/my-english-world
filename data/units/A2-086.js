export default {
  id: 'A2-086',
  objective: 'Pedir y dar opiniones, y expresar acuerdo y desacuerdo con cortesía: What do you think about…? / In my opinion… / I agree, but…',
  learn: [
    'Pedir opinión: What do you think of/about…? / How do you feel about…? / Do you think…?',
    'Dar opinión: I think… / In my opinion,… / For me,… / I don\'t think…',
    'Acuerdo y desacuerdo: I agree. / I don\'t agree. / You\'re right. / I see your point, but…',
    'Negativa natural: I don\'t think it\'s a good idea (mejor que ✗ I think it isn\'t…).'
  ],
  realLife: 'Para participar en reuniones, clases y conversaciones con amigos, opinar sobre películas, comida o noticias, y no sonar demasiado directa al estar en desacuerdo.',
  prereq: ['A2-073 Because and So', 'A2-074 Although and But', 'A2-072 Adverbs of Degree'],
  sections: [
    { type: 'grammar', title: '1. Pedir y dar opiniones', html: `
<table class="t"><tr><th>Pedir</th><th>Dar</th></tr>
<tr><td>What do you think <b>of</b> the new boss?</td><td><b>I think</b> she's very organized.</td></tr>
<tr><td>What do you think <b>about</b> working from home?</td><td><b>In my opinion,</b> it's great for families.</td></tr>
<tr><td>How do you feel about the new rules?</td><td><b>To be honest,</b> I don't like them.</td></tr>
<tr><td>Do you think it will rain?</td><td><b>I think so.</b> / <b>I don't think so.</b></td></tr></table>
<div class="card inner"><p>💡 En inglés se niega el <b>think</b>, no la segunda parte:</p>
<p>✓ <i>I <b>don't think</b> it's a good idea.</i> (más natural) — <i>I think it isn't a good idea.</i> (posible, pero suena raro)</p></div>
<p><b>Respuestas cortas:</b> <i>I think so</i> (creo que sí), <i>I don't think so</i> (creo que no). ❌ <i>I think yes.</i></p>
<p>Justifica con <b>because</b>: <i>I think it's a good idea <b>because</b> it saves time.</i></p>` },
    { type: 'grammar', title: '2. Acuerdo y desacuerdo', html: `
<table class="t"><tr><th>Acuerdo</th><th>Desacuerdo suave</th><th>Desacuerdo fuerte</th></tr>
<tr><td>I agree (with you).<br>You're right.<br>Exactly!<br>Me too. / Me neither.</td><td>I'm not sure.<br>I see your point, but…<br>Maybe, but…<br>I'm not so sure about that.</td><td>I don't agree.<br>I disagree.<br>That's not true.</td></tr></table>
<p>⚠️ <b>Agree</b> es un verbo: ✓ <i>I agree.</i> ❌ <i>I am agree.</i> — Negativa: <i>I <b>don't</b> agree.</i></p>
<p><b>Me too / Me neither:</b> <i>"I love this song." — "Me too!"</i> / <i>"I don't like horror movies." — "Me neither."</i></p>
<p>En inglés, el desacuerdo directo puede sonar brusco. Suavízalo con <b>I see your point, but…</b> o <b>Maybe, but…</b>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'What do you think of…?', es: '¿Qué opinas de…?', sounds: 'uát du yu ZÍNK ov', ipa: 'ˈwʌt də ju ˈθɪŋk əv', ex: 'What do you think of my new haircut?', exEs: '¿Qué opinas de mi nuevo corte?', notes: '' },
      { en: 'In my opinion,', es: 'En mi opinión,', sounds: 'in mai o-PÍ-nion', ipa: 'ɪn ˈmaɪ əˈpɪnjən', ex: "In my opinion, it's too expensive.", exEs: 'En mi opinión, es demasiado caro.', notes: 'Algo formal.' },
      { en: 'To be honest,', es: 'Para ser sincera,', sounds: 'tu bi Á-nest', ipa: 'tə bi ˈɑnəst', ex: "To be honest, I didn't like the movie.", exEs: 'Para ser sincera, no me gustó la película.', notes: 'La h no suena.' },
      { en: 'I agree.', es: 'Estoy de acuerdo.', sounds: 'ai a-GRÍI', ipa: 'aɪ əˈɡri', ex: 'I agree with you.', exEs: 'Estoy de acuerdo contigo.', notes: '¡Sin "am"!' },
      { en: 'I disagree.', es: 'No estoy de acuerdo.', sounds: 'ai di-sa-GRÍI', ipa: 'aɪ ˌdɪsəˈɡri', ex: 'Sorry, I disagree.', exEs: 'Perdón, no estoy de acuerdo.', notes: '' },
      { en: "You're right.", es: 'Tienes razón.', sounds: 'yor RÁIT', ipa: 'jər ˈraɪt', ex: "You're right. It's too late.", exEs: 'Tienes razón. Es muy tarde.', notes: '' },
      { en: 'I see your point, but…', es: 'Entiendo lo que dices, pero…', sounds: 'ai SÍI yor PÓINT bat', ipa: 'aɪ ˈsi jər ˈpɔɪnt bət', ex: "I see your point, but it's risky.", exEs: 'Entiendo lo que dices, pero es arriesgado.', notes: 'Desacuerdo suave.' },
      { en: 'I think so. / I don\'t think so.', es: 'Creo que sí. / Creo que no.', sounds: 'ai ZÍNK sou', ipa: 'aɪ ˈθɪŋk soʊ', ex: 'Is it open today? — I think so.', exEs: '¿Está abierto hoy? — Creo que sí.', notes: 'No "I think yes".' },
      { en: 'Me neither.', es: 'Yo tampoco.', sounds: 'mi NÍI-der', ipa: 'mi ˈniðər', ex: "I don't like coffee. — Me neither.", exEs: 'No me gusta el café. — Yo tampoco.', notes: 'También /ˈnaɪðər/.' },
      { en: 'Exactly!', es: '¡Exacto!', sounds: 'eg-ZÆKT-li', ipa: 'ɪɡˈzæktli', ex: "Exactly! That's what I said.", exEs: '¡Exacto! Eso es lo que dije.', notes: '' },
      { en: 'idea', es: 'idea', sounds: 'ai-DÍI-a', ipa: 'aɪˈdiə', ex: "I don't think it's a good idea.", exEs: 'No creo que sea buena idea.', notes: 'Acento en DI.' },
      { en: 'point of view', es: 'punto de vista', sounds: 'póint ov VIÚ', ipa: 'ˌpɔɪnt əv ˈvju', ex: 'From my point of view, it\'s fair.', exEs: 'Desde mi punto de vista, es justo.', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación al opinar', html: `<p>Para sonar segura, baja la voz al final: <i>I think it's a good idea ↘.</i> Con <i>I'm not sure…</i> o <i>Maybe, but…</i> la voz queda más arriba, más abierta, lo que suaviza el desacuerdo.</p>`,
      items: [{ en: 'I agree with you.', ipa: 'aɪ əˈɡri wɪð ju' }, { en: 'I see your point, but…', ipa: 'aɪ ˈsi jər ˈpɔɪnt bət' }, { en: "I don't think so.", ipa: 'aɪ ˈdoʊnt ˈθɪŋk soʊ' }, { en: 'idea', ipa: 'aɪˈdiə' }] },
    { type: 'secrets', items: [
      { t: '"I am agree" no existe', d: 'Es el error número uno de hispanohablantes. Agree ya es verbo: I agree / I don\'t agree / Do you agree?' },
      { t: 'No creo que…', d: '"No creo que llueva" = I don\'t think it will rain. Niega el think y deja la segunda parte en afirmativo.' },
      { t: 'Suavizadores', d: 'En reuniones de trabajo, empezar con "I see your point, but…" o "That\'s a good point. However,…" te hace sonar profesional y respetuosa.' },
      { t: 'Opinión + razón', d: 'Una opinión con razón convence más: "I think…" + "because…". Es lo que piden en los exámenes orales.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: reunión de equipo', lines: [
      { who: 'Manager', en: 'What do you think about working from home on Fridays?', es: '¿Qué opinan de trabajar desde casa los viernes?' },
      { who: 'Luis', en: "I think it's a great idea. We save time because there's no traffic.", es: 'Creo que es una gran idea. Ahorramos tiempo porque no hay tráfico.' },
      { who: 'You', en: "I agree. In my opinion, people work better when they're relaxed.", es: 'Estoy de acuerdo. En mi opinión, la gente trabaja mejor cuando está relajada.' },
      { who: 'Sara', en: "I see your point, but I don't think it works for everyone. Some of us need to meet clients.", es: 'Entiendo lo que dicen, pero no creo que funcione para todos. Algunos necesitamos reunirnos con clientes.' },
      { who: 'Manager', en: 'Good point. Maybe we can try it for one month?', es: 'Buen punto. ¿Quizás podemos probar un mes?' },
      { who: 'You', en: 'Exactly! That sounds fair.', es: '¡Exacto! Me parece justo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Estoy de acuerdo":', options: ['I am agree.', 'I agree.', 'I agreed with.'], answer: 1, explain: 'agree es verbo.' },
    { type: 'mc', q: '"No creo que sea buena idea":', options: ["I don't think it's a good idea.", "I think no it's a good idea.", "I not think it's a good idea."], answer: 0, explain: "I don't think…" },
    { type: 'mc', q: 'Desacuerdo suave:', options: ["That's not true!", 'I see your point, but…', 'You are wrong.'], answer: 1, explain: 'Suaviza.' },
    { type: 'fill', q: '"Is the bank open?" — "I think ___ ." (creo que sí)', answers: ['so'], explain: 'I think so.' },
    { type: 'fill', q: 'What do you think ___ my new haircut?', answers: ['of', 'about'], explain: 'think of / about.' },
    { type: 'fill', q: "\"I don't like horror movies.\" — \"Me ___ .\"", answers: ['neither'], explain: 'Me neither.' },
    { type: 'match', pairs: [["You're right.", 'Tienes razón.'], ['To be honest,', 'Para ser sincera,'], ['point of view', 'punto de vista'], ['Exactly!', '¡Exacto!']], explain: 'Expresiones.' },
    { type: 'fix', q: 'Corrige: "I think yes."', answers: ['I think so.', 'I think so'], explain: 'I think so.' },
    { type: 'translate', dir: 'es-en', q: 'En mi opinión, es demasiado caro.', answers: ["In my opinion, it's too expensive", 'In my opinion, it is too expensive', "In my opinion it's too expensive"], explain: 'In my opinion,' },
    { type: 'write', q: 'Da tu opinión (4 oraciones) sobre las redes sociales: una ventaja, una desventaja, tu opinión final con razón.', model: "I think social media is useful because I can talk to my family abroad. However, people spend too much time on their phones. To be honest, I don't think it's good for kids. In my opinion, we should use it less.", checklist: ['I think / In my opinion / To be honest', "I don't think + afirmativo", 'Una razón con because'] }
  ],
  test: [
    { type: 'mc', q: '"What do you think of the new boss?" pide…', options: ['una opinión', 'una dirección', 'un favor'], answer: 0, explain: 'Opinión.' },
    { type: 'mc', q: '"Me neither" se usa para…', options: ['estar de acuerdo con una frase negativa', 'estar de acuerdo con una frase positiva', 'negar todo'], answer: 0, explain: 'Me neither.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Do you agree?', 'Are you agree?', 'Do you are agree?'], answer: 0, explain: 'Do + agree.' },
    { type: 'mc', q: '"I love this song." — Estás de acuerdo:', options: ['Me neither.', 'Me too!', 'I disagree.'], answer: 1, explain: 'Me too.' },
    { type: 'listen', say: "I don't think it will rain today.", options: ["I don't think it will rain today.", "I think it won't rain today.", "I don't think it rained today."], answer: 0, explain: "I don't think…" },
    { type: 'fill', q: "You're ___ . It's too late. (razón)", answers: ['right'], explain: "You're right." },
    { type: 'fill', q: 'To be ___ , I didn\'t like it. (sincera)', answers: ['honest'], explain: 'To be honest.' },
    { type: 'fix', q: 'Corrige: "I am not agree with you."', answers: ["I don't agree with you.", 'I do not agree with you.', 'I disagree with you.'], explain: "don't agree / disagree." },
    { type: 'translate', dir: 'es-en', q: 'Creo que no.', answers: ["I don't think so", 'I do not think so', "I don't think so."], explain: "I don't think so." },
    { type: 'order', words: ['your', 'see', 'I', 'but', 'point,', "it's", 'risky'], answer: "I see your point, but it's risky", explain: 'Desacuerdo suave.' }
  ],
  summary: {
    rules: ['Pedir: What do you think of/about…? / How do you feel about…?', 'Dar: I think / In my opinion / To be honest.', "Negar el think: I don't think it's…", 'I agree / I don\'t agree / I see your point, but…'],
    avoid: ['"I am agree".', '"I think yes / I think no".', 'Desacuerdo demasiado directo en contextos formales.'],
    remember: 'Opinión + razón + cortesía.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — agree', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/agree' },
    { name: 'Oxford Learner\'s Dictionaries — opinion', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/opinion' }
  ],
  verification: 'Expresiones de opinión y acuerdo (agree como verbo, I think so, I don\'t think…) revisadas con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
