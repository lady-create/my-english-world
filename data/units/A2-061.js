export default {
  id: 'A2-061',
  objective: 'Usar el gerundio (verbo + -ing) como sujeto de la oración para hablar de actividades en general: Swimming is good for you.',
  learn: [
    'El gerundio funciona como un sustantivo: Reading relaxes me.',
    'Va con el verbo en singular: Running is… (no ✗ Running are…).',
    'En español usamos el infinitivo ("Nadar es sano"); en inglés, el gerundio.',
    'Negativa: Not sleeping enough is bad for you.'
  ],
  realLife: 'Para dar opiniones y consejos generales ("Learning a language takes time"), escribir sobre tus hobbies y leer textos de salud, trabajo o estilo de vida.',
  prereq: ['A1-016 Like, Love, Hate + -ing', 'A1-022 -ing Spelling Rules'],
  sections: [
    { type: 'grammar', title: '1. El gerundio como sujeto', html: `
<p>Cuando una actividad es el <b>tema</b> de la oración, en inglés se usa el verbo con <b>-ing</b>:</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td><b>Nadar</b> es bueno para la espalda.</td><td><b>Swimming</b> is good for your back.</td></tr>
<tr><td><b>Aprender</b> un idioma toma tiempo.</td><td><b>Learning</b> a language takes time.</td></tr>
<tr><td><b>Cocinar</b> me relaja.</td><td><b>Cooking</b> relaxes me.</td></tr>
<tr><td><b>Fumar</b> está prohibido.</td><td><b>Smoking</b> is not allowed.</td></tr></table>
<p>El gerundio puede llevar complementos: <i><b>Getting up early</b> is hard for me.</i> Todo el bloque es el sujeto.</p>
<p>El verbo va en <b>singular</b>: <i>Watching series <b>is</b> my favorite hobby.</i> (aunque "series" sea plural, el sujeto es "watching").</p>` },
    { type: 'grammar', title: '2. Gerundio sujeto vs. "To + verbo" al inicio', html: `
<p>Empezar con <i>To swim is…</i> es gramatical pero suena formal o literario. En el inglés de todos los días se prefiere:</p>
<ul>
<li><b>Swimming</b> is fun. ✓ (natural)</li>
<li><b>It's</b> fun <b>to swim</b>. ✓ (también natural, con <i>it</i> al inicio)</li>
<li>To swim is fun. (correcto, pero poco usado)</li>
</ul>
<p><b>Negativa:</b> <i><b>Not</b> drinking enough water is a common problem.</i></p>
<p><b>Expresiones frecuentes:</b> <i>… is good / bad for you</i>, <i>… takes time</i>, <i>… is a waste of time</i> (es una pérdida de tiempo), <i>… helps me relax</i>, <i>… is not allowed</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Swimming is good for you.', es: 'Nadar es bueno para la salud.', sounds: 'SUÍ-ming iz GÚD for yu', ipa: 'ˈswɪmɪŋ ɪz ˈɡʊd fər ju', ex: 'Swimming is good for your back.', exEs: 'Nadar es bueno para la espalda.', notes: 'good for you = saludable.' },
      { en: 'takes time', es: 'toma tiempo', sounds: 'TÉIKS TÁIM', ipa: 'ˈteɪks ˈtaɪm', ex: 'Learning English takes time.', exEs: 'Aprender inglés toma tiempo.', notes: '' },
      { en: 'a waste of time', es: 'una pérdida de tiempo', sounds: 'a UÉIST ov TÁIM', ipa: 'ə ˈweɪst əv ˈtaɪm', ex: 'Complaining is a waste of time.', exEs: 'Quejarse es una pérdida de tiempo.', notes: '' },
      { en: 'relax', es: 'relajar(se)', sounds: 'ri-LÆKS', ipa: 'rɪˈlæks', ex: 'Cooking relaxes me.', exEs: 'Cocinar me relaja.', notes: 'Con -es en 3.ª persona.' },
      { en: 'not allowed', es: 'no permitido, prohibido', sounds: 'nat a-LÁUD', ipa: 'ˈnɑt əˈlaʊd', ex: 'Smoking is not allowed here.', exEs: 'Aquí está prohibido fumar.', notes: 'allow = permitir.' },
      { en: 'getting up early', es: 'levantarse temprano', sounds: 'GUÉ-ring ap ÉR-li', ipa: 'ˈɡɛtɪŋ ˈʌp ˈɜrli', ex: 'Getting up early is hard for me.', exEs: 'Levantarme temprano me cuesta.', notes: '' },
      { en: 'healthy', es: 'saludable', sounds: 'JÉL-zi', ipa: 'ˈhɛlθi', ex: 'Eating vegetables is healthy.', exEs: 'Comer verduras es saludable.', notes: '' },
      { en: 'stressful', es: 'estresante', sounds: 'STRÉS-fol', ipa: 'ˈstrɛsfəl', ex: 'Driving in Lima is stressful.', exEs: 'Manejar en Lima es estresante.', notes: '' },
      { en: 'expensive', es: 'caro', sounds: 'ek-SPÉN-siv', ipa: 'ɪkˈspɛnsɪv', ex: 'Eating out every day is expensive.', exEs: 'Comer fuera todos los días es caro.', notes: '' },
      { en: 'worth it', es: 'vale la pena', sounds: 'UÉRZ it', ipa: 'ˈwɜrθ ɪt', ex: 'Studying at night is hard, but it\'s worth it.', exEs: 'Estudiar de noche es duro, pero vale la pena.', notes: 'th sorda.' },
      { en: 'habit', es: 'hábito', sounds: 'JÆ-bit', ipa: 'ˈhæbɪt', ex: 'Reading before bed is a good habit.', exEs: 'Leer antes de dormir es un buen hábito.', notes: '' },
      { en: 'make you feel…', es: 'hacerte sentir…', sounds: 'MÉIK yu FÍL', ipa: 'ˈmeɪk ju ˈfil', ex: 'Walking in nature makes me feel calm.', exEs: 'Caminar en la naturaleza me hace sentir tranquila.', notes: 'make + persona + adjetivo.' }
    ] },
    { type: 'pron', title: '4. -ing al inicio de la frase', html: `<p>El gerundio sujeto suele llevar el acento fuerte de la frase. La terminación <b>-ing</b> es /ɪŋ/: sin "g" fuerte al final.</p>`,
      items: [{ en: 'Swimming is good for you.', ipa: 'ˈswɪmɪŋ ɪz ˈɡʊd fər ju' }, { en: 'Learning a language takes time.', ipa: 'ˈlɜrnɪŋ ə ˈlæŋɡwɪdʒ ˈteɪks ˈtaɪm' }, { en: 'Getting up early is hard.', ipa: 'ˈɡɛtɪŋ ˈʌp ˈɜrli ɪz ˈhɑrd' }, { en: "It's worth it.", ipa: 'ɪts ˈwɜrθ ɪt' }] },
    { type: 'secrets', items: [
      { t: 'Letreros', d: 'Los avisos usan mucho esta estructura: "No smoking", "No parking", "Smoking is not allowed". El gerundio nombra la actividad.' },
      { t: 'Infinitivo español = gerundio inglés', d: 'Cada vez que en español empieces una frase con un infinitivo ("Viajar es…", "Correr es…"), en inglés piensa en -ing: Traveling is…, Running is…' },
      { t: 'Traveling o travelling', d: 'EE. UU. escribe traveling (una l); el Reino Unido, travelling (dos l). Ambas son correctas.' },
      { t: 'It\'s worth it', d: '"Vale la pena" es una de las frases más útiles del inglés: "Is it worth it?" — "Totally worth it!"' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: hábitos saludables', lines: [
      { who: 'Coach', en: 'So, what do you do to stay healthy?', es: 'Entonces, ¿qué haces para mantenerte sano?' },
      { who: 'You', en: "I walk a lot. Walking helps me relax after work.", es: 'Camino mucho. Caminar me ayuda a relajarme después del trabajo.' },
      { who: 'Coach', en: 'Great. And how about sleep?', es: 'Genial. ¿Y el sueño?' },
      { who: 'You', en: "That's my problem. Getting up at five is really hard for me.", es: 'Ese es mi problema. Levantarme a las cinco me cuesta mucho.' },
      { who: 'Coach', en: "Not sleeping enough is bad for you. Going to bed earlier is the answer.", es: 'No dormir lo suficiente te hace daño. Acostarte más temprano es la solución.' },
      { who: 'You', en: "I know. It's hard, but it's worth it!", es: 'Lo sé. Es difícil, ¡pero vale la pena!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Nadar es divertido":', options: ['Swim is fun.', 'Swimming is fun.', 'Swimming are fun.'], answer: 1, explain: 'Gerundio + verbo en singular.' },
    { type: 'mc', q: 'Watching series ___ my favorite hobby.', options: ['is', 'are'], answer: 0, explain: 'El sujeto es "watching" (singular).' },
    { type: 'mc', q: '¿Cuál suena más natural en el día a día?', options: ['To cook is relaxing.', 'Cooking is relaxing.'], answer: 1, explain: 'Gerundio sujeto.' },
    { type: 'fill', q: '___ a language takes time. (learn)', answers: ['Learning', 'learning'], explain: 'learn → learning.' },
    { type: 'fill', q: '___ is not allowed here. (smoke)', answers: ['Smoking', 'smoking'], explain: 'smoke → smoking.' },
    { type: 'fill', q: '___ up early is hard for me. (get)', answers: ['Getting', 'getting'], explain: 'Doble t: getting.' },
    { type: 'match', pairs: [['a waste of time', 'una pérdida de tiempo'], ['worth it', 'vale la pena'], ['stressful', 'estresante'], ['habit', 'hábito']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Run in the morning are good."', answers: ['Running in the morning is good.', 'Running in the morning is good'], explain: 'Running + is.' },
    { type: 'translate', dir: 'es-en', q: 'Cocinar me relaja.', answers: ['Cooking relaxes me', 'Cooking relaxes me.'], explain: 'Cooking + relaxes.' },
    { type: 'write', q: 'Escribe 3 oraciones sobre tus hábitos empezando con un gerundio.', model: 'Reading before bed helps me sleep. Running on Sundays is my favorite habit. Eating fast food is my weakness!', checklist: ['Cada oración empieza con verbo-ing', 'El verbo va en singular (is / helps)', 'Ortografía de -ing correcta'] }
  ],
  test: [
    { type: 'mc', q: '"Viajar es caro":', options: ['Travel is expensive.', 'Traveling is expensive.', 'Traveling are expensive.'], answer: 1, explain: 'Gerundio sujeto.' },
    { type: 'mc', q: 'Eating vegetables ___ healthy.', options: ['is', 'are'], answer: 0, explain: 'Singular.' },
    { type: 'mc', q: 'Negativa: "No dormir lo suficiente es malo":', options: ['Not sleeping enough is bad.', "Don't sleeping enough is bad.", 'No sleep enough is bad.'], answer: 0, explain: 'not + -ing.' },
    { type: 'mc', q: '"It\'s worth it" significa…', options: ['Vale la pena.', 'Es caro.', 'Es suyo.'], answer: 0, explain: 'worth it.' },
    { type: 'listen', say: 'Learning a language takes time.', options: ['Learning a language takes time.', 'Learn a language take time.', 'Learning languages take time.'], answer: 0, explain: 'Learning + takes.' },
    { type: 'fill', q: '___ in Lima is stressful. (drive)', answers: ['Driving', 'driving'], explain: 'drive → driving.' },
    { type: 'fill', q: '___ is a waste of time. (complain)', answers: ['Complaining', 'complaining'], explain: 'complain → complaining.' },
    { type: 'fix', q: 'Corrige: "Read before bed are a good habit."', answers: ['Reading before bed is a good habit.', 'Reading before bed is a good habit'], explain: 'Reading + is.' },
    { type: 'translate', dir: 'es-en', q: 'Caminar me ayuda a relajarme.', answers: ['Walking helps me relax', 'Walking helps me to relax', 'Walking helps me relax.'], explain: 'Walking + helps.' },
    { type: 'translate', dir: 'en-es', q: 'Smoking is not allowed here.', answers: ['Aquí está prohibido fumar', 'Está prohibido fumar aquí', 'No se permite fumar aquí', 'Aquí no se permite fumar', 'Prohibido fumar aquí'], explain: 'Gerundio = infinitivo en español.' }
  ],
  summary: {
    rules: ['Actividad como sujeto = verbo + -ing.', 'Verbo en singular: Running is…', 'Negativa: Not + -ing.', 'Alternativa natural: It\'s + adjetivo + to + verbo.'],
    avoid: ['"Swim is good".', '"Running are…".', 'Abusar de "To + verbo" al inicio.'],
    remember: 'Infinitivo en español al inicio → -ing en inglés.'
  },
  sources: [
    { name: 'Wikipedia — Gerund', url: 'https://en.wikipedia.org/wiki/Gerund' },
    { name: 'British Council LearnEnglish — Verbs followed by -ing or infinitive', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/verbs-followed-ing-or-infinitive' }
  ],
  verification: 'Uso del gerundio como sujeto contrastado con gramáticas de Cambridge y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
