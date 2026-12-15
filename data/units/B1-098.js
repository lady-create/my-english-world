export default {
  id: 'B1-098',
  objective: 'Consolidar el vocabulario clave de B1 por temas (trabajo, viajes, salud, tecnología, emociones, medio ambiente) y las técnicas para ampliarlo: familias de palabras, prefijos y sufijos, sinónimos y colocaciones.',
  learn: [
    'Familias de palabras: decide → decision → decisive; employ → employee / employer → employment / unemployed.',
    'Prefijos negativos: un- (unhappy), in-/im- (impossible), dis- (dislike), ir- (irregular), il- (illegal).',
    'Sufijos: -ment, -tion, -ness (sustantivos) · -ful, -less, -able, -ous (adjetivos) · -ly (adverbios).',
    'Sinónimos para no repetir: big → huge, enormous; good → excellent, great; bad → awful, terrible; very tired → exhausted.'
  ],
  realLife: 'Un vocabulario variado y preciso te permite expresar matices en el trabajo, entender noticias y escribir textos de nivel B1 sin repetir siempre las mismas palabras.',
  prereq: ['A2-098 Vocabulary Consolidation A2', 'B1-076 Make or Do?', 'B1-078 Adjective + Noun Collocations', 'B1-079 Adjective + Preposition'],
  sections: [
    { type: 'grammar', title: '1. Familias de palabras y afijos', html: `
<table class="t"><tr><th>Verbo</th><th>Sustantivo</th><th>Adjetivo</th><th>Adverbio</th></tr>
<tr><td>decide</td><td>decision</td><td>decisive</td><td>decisively</td></tr>
<tr><td>succeed</td><td>success</td><td>successful</td><td>successfully</td></tr>
<tr><td>employ</td><td>employee, employer, employment</td><td>(un)employed</td><td>—</td></tr>
<tr><td>care</td><td>care</td><td>careful / careless</td><td>carefully</td></tr>
<tr><td>agree</td><td>agreement</td><td>agreeable</td><td>—</td></tr></table>
<div class="card inner"><p><b>Prefijos negativos:</b> un<i>happy</i>, un<i>fair</i> · im<i>possible</i>, im<i>patient</i> · in<i>correct</i> · dis<i>agree</i>, dis<i>honest</i> · ir<i>responsible</i> · il<i>legal</i> · <b>re-</b> = otra vez: re<i>do</i>, re<i>write</i> · <b>over-</b> = demasiado: over<i>sleep</i>, over<i>work</i>.</p>
<p><b>-ful</b> = con · <b>-less</b> = sin: <i>useful / useless, careful / careless, helpful / helpless</i>.</p></div>` },
    { type: 'grammar', title: '2. Vocabulario por temas B1', html: `
<table class="t"><tr><th>Tema</th><th>Palabras y colocaciones</th></tr>
<tr><td>Trabajo</td><td><i>apply for a job, get promoted, work overtime, colleague, deadline, salary, be in charge of</i></td></tr>
<tr><td>Viajes</td><td><i>book in advance, check in/out, delayed, sightseeing, souvenir, travel insurance</i></td></tr>
<tr><td>Salud</td><td><i>feel dizzy, have a sore throat, take medicine, get over a cold, keep fit, prescription</i></td></tr>
<tr><td>Tecnología</td><td><i>download, upload, log in, password, charger, app, update, share a post</i></td></tr>
<tr><td>Emociones</td><td><i>excited, disappointed, relieved, upset, proud, embarrassed, grateful</i></td></tr>
<tr><td>Medio ambiente</td><td><i>pollution, recycle, waste, climate change, renewable energy, plastic bags</i></td></tr></table>` },
    { type: 'vocab', title: '3. 12 palabras B1 de alta frecuencia', items: [
      { en: 'relieved', es: 'aliviado', sounds: 'ri-LÍIVD', ipa: 'rɪˈlivd', ex: 'I was relieved when I passed.', exEs: 'Me sentí aliviado al aprobar.', notes: '' },
      { en: 'disappointed', es: 'decepcionado', sounds: 'dis-a-PÓIN-tid', ipa: 'ˌdɪsəˈpɔɪntəd', ex: "I'm disappointed with the results.", exEs: 'Estoy decepcionado con los resultados.', notes: '' },
      { en: 'upset', es: 'molesto, disgustado', sounds: 'ap-SÉT', ipa: 'ʌpˈsɛt', ex: 'She was upset about the news.', exEs: 'Estaba disgustada por la noticia.', notes: '' },
      { en: 'get promoted', es: 'ser ascendido', sounds: 'guet pro-MÓU-tid', ipa: 'ˌgɛt prəˈmoʊtəd', ex: 'She got promoted last year.', exEs: 'La ascendieron el año pasado.', notes: '' },
      { en: 'overtime', es: 'horas extra', sounds: 'ÓU-ver-taim', ipa: 'ˈoʊvərˌtaɪm', ex: 'I worked overtime all week.', exEs: 'Hice horas extra toda la semana.', notes: '' },
      { en: 'sightseeing', es: 'turismo (visitar lugares)', sounds: 'SÁIT-sii-ing', ipa: 'ˈsaɪtˌsiɪŋ', ex: 'We went sightseeing in the old town.', exEs: 'Hicimos turismo en el casco antiguo.', notes: '' },
      { en: 'travel insurance', es: 'seguro de viaje', sounds: 'TRÁ-vel in-SHÚ-rans', ipa: 'ˈtrævəl ɪnˈʃʊrəns', ex: 'Always buy travel insurance.', exEs: 'Compra siempre un seguro de viaje.', notes: '' },
      { en: 'dizzy', es: 'mareado', sounds: 'DÍ-zi', ipa: 'ˈdɪzi', ex: 'I feel dizzy.', exEs: 'Me siento mareado.', notes: '' },
      { en: 'sore throat', es: 'dolor de garganta', sounds: 'SÓR ZRÓUT', ipa: 'ˈsɔr ˈθroʊt', ex: 'I have a sore throat.', exEs: 'Me duele la garganta.', notes: '' },
      { en: 'update', es: 'actualizar; actualización', sounds: 'ap-DÉIT / ÁP-deit', ipa: 'ʌpˈdeɪt / ˈʌpˌdeɪt', ex: 'Update the app.', exEs: 'Actualiza la aplicación.', notes: 'Verbo vs sustantivo.' },
      { en: 'renewable energy', es: 'energía renovable', sounds: 'ri-NÚ-a-bel É-ner-yi', ipa: 'rɪˈnuəbəl ˈɛnərdʒi', ex: 'Solar power is renewable energy.', exEs: 'La energía solar es renovable.', notes: '' },
      { en: 'useless', es: 'inútil', sounds: 'YÚS-les', ipa: 'ˈjusləs', ex: 'This old charger is useless.', exEs: 'Este cargador viejo es inútil.', notes: 'useful ↔ useless.' }
    ] },
    { type: 'pron', title: '4. El acento se mueve con los sufijos', html: `<p>Con <b>-tion</b>, <b>-ic</b>, <b>-ity</b> el acento va justo antes: <i>de<b>CIDE</b> → de<b>CI</b>sion</i>, <i>e<b>CO</b>nomy → eco<b>NO</b>mic</i>, <i><b>PO</b>ssible → possi<b>BI</b>lity</i>. Con <b>-ful, -less, -ment, -ness</b> no cambia: <i><b>CARE</b>ful, <b>HAP</b>piness</i>.</p>`,
      items: [{ en: 'decision', ipa: 'dɪˈsɪʒən' }, { en: 'possibility', ipa: 'ˌpɑsəˈbɪləti' }, { en: 'disappointed', ipa: 'ˌdɪsəˈpɔɪntəd' }, { en: 'sightseeing', ipa: 'ˈsaɪtˌsiɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'Aprende la familia completa', d: 'Cuando aprendas "success", anota también succeed, successful y successfully. Con una palabra ganas cuatro.' },
      { t: 'Repetición espaciada', d: 'Repasa las palabras nuevas al día siguiente, a los 3 días, a la semana y al mes. Combínalo con las tarjetas de errores de la app.' },
      { t: 'Usa sinónimos en tus textos', d: 'En exámenes de escritura B1, evitar repetir "good", "nice" y "big" sube la nota de vocabulario. Ten 2 sinónimos listos para cada uno.' }
    ] },
    { type: 'dialogue', title: '5. Repasar vocabulario', lines: [
      { who: 'Friend', en: 'How was your trip?', es: '¿Qué tal tu viaje?' },
      { who: 'You', en: 'Amazing at first. We went sightseeing every day. But then I got a sore throat and felt dizzy.', es: 'Increíble al principio. Hicimos turismo todos los días. Pero luego me dolió la garganta y me sentí mareada.' },
      { who: 'Friend', en: 'Oh no! Did you have travel insurance?', es: '¡Ay, no! ¿Tenías seguro de viaje?' },
      { who: 'You', en: 'Yes, luckily. A doctor gave me a prescription, and I got over it in two days. I was so relieved.', es: 'Sí, por suerte. Un médico me dio una receta y me recuperé en dos días. Me sentí muy aliviada.' },
      { who: 'Friend', en: 'And how is work?', es: '¿Y el trabajo?' },
      { who: 'You', en: "Great news: I got promoted! But I'm working overtime a lot.", es: '¡Buenas noticias: me ascendieron! Pero estoy haciendo muchas horas extra.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Sustantivo de "decide":', options: ['decision', 'decisive', 'decided'], answer: 0, explain: 'decision.' },
    { type: 'mc', q: 'Contrario de "possible":', options: ['impossible', 'unpossible', 'dispossible'], answer: 0, explain: 'im-.' },
    { type: 'mc', q: '"careless" significa…', options: ['descuidado', 'cuidadoso'], answer: 0, explain: '-less = sin.' },
    { type: 'fill', q: 'She is very ___ . She has her own company. (exitosa)', answers: ['successful'], explain: 'successful.' },
    { type: 'fill', q: 'It is ___ to drive without a license. (ilegal)', answers: ['illegal'], explain: 'il-.' },
    { type: 'fill', q: 'I was ___ when I found my passport. (aliviado)', answers: ['relieved'], explain: 'relieved.' },
    { type: 'match', pairs: [['dizzy', 'mareado'], ['overtime', 'horas extra'], ['upset', 'disgustado'], ['useless', 'inútil']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "It\'s unpossible to finish today."', answers: ["It's impossible to finish today.", 'It is impossible to finish today.', "It's impossible to finish today"], explain: 'impossible.' },
    { type: 'translate', dir: 'es-en', q: 'La ascendieron el año pasado.', answers: ['She got promoted last year', 'She was promoted last year'], explain: 'get promoted.' },
    { type: 'speak', say: "I was so relieved when I got over my cold.", es: 'Emociones y salud.' },
    { type: 'write', q: 'Escribe 5 oraciones sobre tu último año usando al menos 8 palabras de la unidad (temas: trabajo, viajes, salud, tecnología, emociones).', model: "This year was busy. I applied for a new job and got promoted in October, so I was really proud. I worked overtime a lot, and sometimes I felt exhausted. In August I went sightseeing in Mexico, and luckily I had travel insurance because I got a sore throat. Now I'm relieved that everything went well.", checklist: ['Al menos 8 palabras de la unidad', 'Una palabra con prefijo o sufijo', 'Variedad de temas'] }
  ],
  test: [
    { type: 'mc', q: 'Persona que contrata:', options: ['employer', 'employee', 'employment'], answer: 0, explain: 'employer.' },
    { type: 'mc', q: 'Contrario de "honest":', options: ['dishonest', 'unhonest', 'inhonest'], answer: 0, explain: 'dis-.' },
    { type: 'mc', q: '"oversleep" significa…', options: ['quedarse dormido (dormir de más)', 'dormir poco'], answer: 0, explain: 'over- = demasiado.' },
    { type: 'mc', q: 'Sinónimo de "very big":', options: ['huge', 'tiny', 'useless'], answer: 0, explain: 'huge.' },
    { type: 'mc', q: '"possibility" lleva el acento en…', options: ['BI', 'PO', 'TY'], answer: 0, explain: 'possi-BI-lity.' },
    { type: 'listen', say: "I was disappointed with the results.", options: ["I was disappointed with the results.", "I was relieved with the results.", "I was excited about the results."], answer: 0, explain: 'disappointed.' },
    { type: 'fill', q: 'Solar power is ___ energy. (renovable)', answers: ['renewable'], explain: 'renewable.' },
    { type: 'fill', q: 'Please ___ the app to the latest version. (actualiza)', answers: ['update'], explain: 'update.' },
    { type: 'fix', q: 'Corrige: "He is very irresponsable."', answers: ['He is very irresponsible.', "He's very irresponsible.", 'He is very irresponsible'], explain: 'Ortografía: -ible.' },
    { type: 'translate', dir: 'es-en', q: 'Me duele la garganta y me siento mareado.', answers: ['I have a sore throat and I feel dizzy', "I've got a sore throat and I feel dizzy", 'I have a sore throat and feel dizzy'], explain: 'sore throat / dizzy.' }
  ],
  summary: {
    rules: ['Aprende familias: verbo, sustantivo, adjetivo, adverbio.', 'Prefijos un-, im-, in-, dis-, ir-, il-, re-, over-.', 'Sufijos -tion/-ic/-ity mueven el acento; -ful/-less no.'],
    avoid: ['unpossible / unhonest.', 'Repetir good, nice, big.', 'Confundir employer y employee.'],
    remember: 'Una palabra nueva = su familia completa.'
  },
  sources: [
    { name: 'Wikipedia — English prefix', url: 'https://en.wikipedia.org/wiki/English_prefix' },
    { name: 'Wikipedia — Spaced repetition', url: 'https://en.wikipedia.org/wiki/Spaced_repetition' }
  ],
  verification: 'Prefijos y sufijos de uso estándar revisados con el artículo sobre prefijos ingleses; técnica de repetición espaciada según su artículo. Vocabulario seleccionado de los temas B1 de esta academia. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
