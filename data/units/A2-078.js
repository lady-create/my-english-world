export default {
  id: 'A2-078',
  objective: 'Distinguir los adjetivos en -ed (cómo te sientes) de los adjetivos en -ing (cómo es algo o alguien que causa ese sentimiento): bored / boring, interested / interesting.',
  learn: [
    '-ed = el sentimiento de la persona: I\'m bored. (Estoy aburrida.)',
    '-ing = la causa, lo que produce el sentimiento: The class is boring. (La clase es aburrida.)',
    'Pares clave: bored/boring, tired/tiring, interested/interesting, excited/exciting, surprised/surprising, confused/confusing, embarrassed/embarrassing, relaxed/relaxing.',
    'Cuidado: I\'m boring = "soy aburrida" (¡tú causas aburrimiento!).'
  ],
  realLife: 'Para describir experiencias, películas, trabajos y viajes sin decir algo que no quieres ("I\'m boring" en lugar de "I\'m bored") y entender reseñas y opiniones.',
  prereq: ['A2-066 Prepositions + -ing', 'A2-004 -ed Spelling Rules'],
  sections: [
    { type: 'grammar', title: '1. -ed: lo que siento / -ing: lo que lo causa', html: `
<p>En español "aburrido" sirve para las dos ideas: <i>estoy aburrida</i> y <i>la clase es aburrida</i>. En inglés hay <b>dos palabras</b>:</p>
<table class="t"><tr><th>-ed (persona que siente)</th><th>-ing (cosa o persona que causa)</th></tr>
<tr><td>I'm <b>bored</b>. (Estoy aburrida.)</td><td>This movie is <b>boring</b>. (Es aburrida.)</td></tr>
<tr><td>She's <b>tired</b>. (Está cansada.)</td><td>Her job is <b>tiring</b>. (Es cansador.)</td></tr>
<tr><td>We're <b>interested</b> in art. (Nos interesa.)</td><td>The museum is <b>interesting</b>. (Es interesante.)</td></tr>
<tr><td>They're <b>excited</b>. (Están emocionados.)</td><td>The game is <b>exciting</b>. (Es emocionante.)</td></tr>
<tr><td>I'm <b>confused</b>. (Estoy confundida.)</td><td>The rules are <b>confusing</b>. (Son confusas.)</td></tr></table>
<div class="card inner"><p>⚠️ <i>I'm <b>boring</b>.</i> = Soy aburrida (los demás se aburren conmigo). <i>I'm <b>bored</b>.</i> = Me aburro / estoy aburrida. ¡Gran diferencia!</p></div>` },
    { type: 'grammar', title: '2. Más pares y preposiciones', html: `
<table class="t"><tr><th>-ed</th><th>-ing</th></tr>
<tr><td>surprised (sorprendido)</td><td>surprising (sorprendente)</td></tr>
<tr><td>embarrassed (avergonzado)</td><td>embarrassing (vergonzoso)</td></tr>
<tr><td>relaxed (relajado)</td><td>relaxing (relajante)</td></tr>
<tr><td>disappointed (decepcionado)</td><td>disappointing (decepcionante)</td></tr>
<tr><td>worried (preocupado)</td><td>worrying (preocupante)</td></tr>
<tr><td>amazed (asombrado)</td><td>amazing (increíble, asombroso)</td></tr></table>
<p><b>Preposiciones con -ed</b> (repaso de A2-066): <i>interested <b>in</b>, bored <b>with</b>, excited <b>about</b>, worried <b>about</b>, surprised <b>at/by</b>, tired <b>of</b></i>.</p>
<p>⚠️ <b>Embarrassed</b> ≠ embarazada. Embarazada = <b>pregnant</b>. ¡Falso amigo famoso!</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'bored / boring', es: 'aburrido (siente) / aburrido (causa)', sounds: 'BÓRD / BÓ-ring', ipa: 'ˈbɔrd / ˈbɔrɪŋ', ex: "I'm bored. This show is boring.", exEs: 'Estoy aburrida. Este programa es aburrido.', notes: '' },
      { en: 'tired / tiring', es: 'cansado / cansador', sounds: 'TÁIRD / TÁI-ring', ipa: 'ˈtaɪərd / ˈtaɪərɪŋ', ex: 'The trip was tiring. I was very tired.', exEs: 'El viaje fue agotador. Estaba muy cansada.', notes: '' },
      { en: 'interested / interesting', es: 'interesado / interesante', sounds: 'ÍN-tres-tid / ÍN-tres-ting', ipa: 'ˈɪntrəstəd / ˈɪntrəstɪŋ', ex: "I'm interested in history. It's interesting.", exEs: 'Me interesa la historia. Es interesante.', notes: '' },
      { en: 'excited / exciting', es: 'emocionado / emocionante', sounds: 'ek-SÁI-tid / ek-SÁI-ting', ipa: 'ɪkˈsaɪtəd / ɪkˈsaɪtɪŋ', ex: 'The final was exciting. Everyone was excited.', exEs: 'La final fue emocionante. Todos estaban emocionados.', notes: '' },
      { en: 'confused / confusing', es: 'confundido / confuso', sounds: 'kon-FIÚZD / kon-FIÚ-zing', ipa: 'kənˈfjuzd / kənˈfjuzɪŋ', ex: 'The instructions are confusing.', exEs: 'Las instrucciones son confusas.', notes: '' },
      { en: 'embarrassed / embarrassing', es: 'avergonzado / vergonzoso', sounds: 'em-BÉ-rost / em-BÉ-ra-sing', ipa: 'ɪmˈbɛrəst / ɪmˈbɛrəsɪŋ', ex: 'I fell in the street. It was so embarrassing!', exEs: 'Me caí en la calle. ¡Qué vergüenza!', notes: '¡No es embarazada!' },
      { en: 'relaxed / relaxing', es: 'relajado / relajante', sounds: 'ri-LÆKST / ri-LÆK-sing', ipa: 'rɪˈlækst / rɪˈlæksɪŋ', ex: 'A hot bath is relaxing.', exEs: 'Un baño caliente es relajante.', notes: '' },
      { en: 'disappointed / disappointing', es: 'decepcionado / decepcionante', sounds: 'di-sa-PÓIN-tid / di-sa-PÓIN-ting', ipa: 'ˌdɪsəˈpɔɪntəd / ˌdɪsəˈpɔɪntɪŋ', ex: 'The ending was disappointing.', exEs: 'El final fue decepcionante.', notes: '' },
      { en: 'surprised / surprising', es: 'sorprendido / sorprendente', sounds: 'ser-PRÁIZD / ser-PRÁI-zing', ipa: 'sərˈpraɪzd / sərˈpraɪzɪŋ', ex: 'The news was surprising.', exEs: 'La noticia fue sorprendente.', notes: '' },
      { en: 'amazing', es: 'increíble, asombroso', sounds: 'a-MÉI-zing', ipa: 'əˈmeɪzɪŋ', ex: 'The view is amazing!', exEs: '¡La vista es increíble!', notes: '' },
      { en: 'worried / worrying', es: 'preocupado / preocupante', sounds: 'UÉ-rid / UÉ-ri-ing', ipa: 'ˈwɜrid / ˈwɜriɪŋ', ex: 'The situation is worrying.', exEs: 'La situación es preocupante.', notes: '' },
      { en: 'pregnant', es: 'embarazada', sounds: 'PRÉG-nant', ipa: 'ˈprɛɡnənt', ex: 'My sister is pregnant.', exEs: 'Mi hermana está embarazada.', notes: 'No embarrassed.' }
    ] },
    { type: 'pron', title: '4. Cómo suena -ed en estos adjetivos', html: `<p>Sigue las reglas de A2-003: <i>bored</i> /d/, <i>relaxed</i> /t/, <i>excited, interested, disappointed</i> /ɪd/ (sílaba extra después de t o d).</p>`,
      items: [{ en: 'bored', ipa: 'ˈbɔrd' }, { en: 'relaxed', ipa: 'rɪˈlækst' }, { en: 'excited', ipa: 'ɪkˈsaɪtəd' }, { en: "I'm bored. It's boring.", ipa: 'aɪm ˈbɔrd ɪts ˈbɔrɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'La pregunta clave', d: '¿Hablas de lo que SIENTES? → -ed. ¿Hablas de lo que PROVOCA el sentimiento? → -ing. Las personas también pueden ser -ing: "My teacher is interesting" (provoca interés).' },
      { t: 'Embarrassed', d: 'Decir "I\'m embarrassed" significa "me da vergüenza". Si quieres decir que esperas un bebé: "I\'m pregnant".' },
      { t: 'Amazing por todas partes', d: 'Amazing es uno de los adjetivos más usados en inglés: comida, viajes, personas… "That was amazing!"' },
      { t: 'Reseñas', d: 'En reseñas verás mucho -ing: "a relaxing hotel", "a disappointing ending", "an exciting trip". Describen la experiencia.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: después del cine', lines: [
      { who: 'Ana', en: 'Did you like the movie?', es: '¿Te gustó la película?' },
      { who: 'You', en: "Not really. The first hour was boring, and the story was confusing.", es: 'No mucho. La primera hora fue aburrida y la historia era confusa.' },
      { who: 'Ana', en: 'Really? I was excited about it! The trailer was amazing.', es: '¿En serio? ¡Yo estaba emocionada por verla! El tráiler era increíble.' },
      { who: 'You', en: "I know. I was disappointed. I was so bored that I fell asleep!", es: 'Lo sé. Me decepcionó. ¡Estaba tan aburrida que me quedé dormida!' },
      { who: 'Ana', en: 'Ha! And you snored a little.', es: '¡Ja! Y roncaste un poco.' },
      { who: 'You', en: "No way! That's so embarrassing!", es: '¡No puede ser! ¡Qué vergüenza!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I'm ___ . Let's do something!", options: ['bored', 'boring'], answer: 0, explain: 'Sentimiento: -ed.' },
    { type: 'mc', q: 'This book is very ___ .', options: ['interested', 'interesting'], answer: 1, explain: 'Causa: -ing.' },
    { type: 'mc', q: '"Estoy embarazada":', options: ["I'm embarrassed.", "I'm pregnant."], answer: 1, explain: 'Falso amigo.' },
    { type: 'fill', q: 'The trip was long and ___ . (tire)', answers: ['tiring'], explain: 'Causa.' },
    { type: 'fill', q: "We're ___ about the concert! (excite)", answers: ['excited'], explain: 'Sentimiento.' },
    { type: 'fill', q: 'A hot bath is very ___ . (relax)', answers: ['relaxing'], explain: 'Causa.' },
    { type: 'match', pairs: [['disappointing', 'decepcionante'], ['confused', 'confundido'], ['amazing', 'increíble'], ['worrying', 'preocupante']], explain: 'Adjetivos.' },
    { type: 'fix', q: 'Corrige: "I\'m interesting in photography."', answers: ["I'm interested in photography.", 'I am interested in photography.', "I'm interested in photography"], explain: 'Sentimiento: interested.' },
    { type: 'translate', dir: 'es-en', q: 'Las instrucciones son confusas.', answers: ['The instructions are confusing', 'The instructions are confusing.'], explain: '-ing.' },
    { type: 'write', q: 'Describe una película o serie que viste: cómo era (-ing) y cómo te sentiste (-ed). 3 oraciones.', model: 'The series was exciting at the beginning. The last season was disappointing. I was surprised by the ending.', checklist: ['Adjetivos -ing para la película', 'Adjetivos -ed para ti', 'Preposición correcta después de -ed'] }
  ],
  test: [
    { type: 'mc', q: 'The news was ___ . Nobody expected it.', options: ['surprised', 'surprising'], answer: 1, explain: 'Causa.' },
    { type: 'mc', q: 'She was ___ when she fell in the street.', options: ['embarrassed', 'embarrassing', 'pregnant'], answer: 0, explain: 'Sentimiento: avergonzada.' },
    { type: 'mc', q: '"I\'m boring" significa…', options: ['Estoy aburrida.', 'Soy aburrida (aburro a los demás).'], answer: 1, explain: '-ing = causa.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'm worried about the exam.", "I'm worried of the exam."], answer: 0, explain: 'worried about.' },
    { type: 'listen', say: "I'm bored. This show is boring.", options: ["I'm bored. This show is boring.", "I'm boring. This show is bored.", "I'm tired. This show is boring."], answer: 0, explain: '-ed / -ing.' },
    { type: 'fill', q: 'The ending was ___ . I expected more. (disappoint)', answers: ['disappointing'], explain: 'Causa.' },
    { type: 'fill', q: "I'm ___ . Can you explain again? (confuse)", answers: ['confused'], explain: 'Sentimiento.' },
    { type: 'fix', q: 'Corrige: "The match was very excited."', answers: ['The match was very exciting.', 'The match was very exciting'], explain: 'Causa: exciting.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy cansada. Fue un día agotador.', answers: ["I'm tired. It was a tiring day", 'I am tired. It was a tiring day', "I'm tired. It was a tiring day."], explain: 'tired / tiring.' },
    { type: 'order', words: ['in', "I'm", 'interested', 'history'], answer: "I'm interested in history", explain: 'interested in.' }
  ],
  summary: {
    rules: ['-ed = cómo se siente alguien.', '-ing = qué o quién causa ese sentimiento.', 'interested in, bored with, excited/worried about, tired of.', 'embarrassed = avergonzado; pregnant = embarazada.'],
    avoid: ['"I\'m boring" para decir que te aburres.', '"I\'m interesting in…".', '"embarrassed" por embarazada.'],
    remember: 'Siento → -ed. Provoca → -ing.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — bored', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/bored' },
    { name: 'Oxford Learner\'s Dictionaries — embarrassed', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/embarrassed' }
  ],
  verification: 'Pares -ed/-ing y preposiciones revisados con el diccionario Oxford; falso amigo embarrassed comprobado en su definición. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
