export default {
  id: 'A2-062',
  objective: 'Usar los verbos que van seguidos de un verbo con -ing: enjoy, finish, mind, stop, keep, avoid, practice, miss, suggest y can\'t stand.',
  learn: [
    'Después de ciertos verbos, el segundo verbo va con -ing: I enjoy cooking.',
    'Lista clave: enjoy, finish, (don\'t) mind, stop, keep, avoid, practice, miss, suggest, can\'t stand.',
    'Error típico: ✗ I enjoy to cook → ✓ I enjoy cooking.',
    'Go + -ing para actividades: go shopping, go swimming, go dancing.'
  ],
  realLife: 'Para hablar de lo que te gusta, lo que evitas y tus costumbres: "I don\'t mind waiting", "I keep forgetting my keys", "Let\'s go shopping".',
  prereq: ['A1-016 Like, Love, Hate + -ing', 'A2-061 The -ing Form as Subject'],
  sections: [
    { type: 'grammar', title: '1. Verbos + -ing', html: `
<p>Algunos verbos "exigen" que el verbo que viene después vaya con <b>-ing</b>. No hay una regla lógica: hay que memorizarlos.</p>
<table class="t"><tr><th>Verbo</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>enjoy</b></td><td>disfrutar</td><td>I enjoy <b>cooking</b> for my friends.</td></tr>
<tr><td><b>finish</b></td><td>terminar</td><td>She finished <b>writing</b> the report.</td></tr>
<tr><td><b>(not) mind</b></td><td>(no) importar, molestar</td><td>I don't mind <b>waiting</b>.</td></tr>
<tr><td><b>stop</b></td><td>dejar de</td><td>He stopped <b>smoking</b> last year.</td></tr>
<tr><td><b>keep</b></td><td>seguir, no parar de</td><td>I keep <b>forgetting</b> my password.</td></tr>
<tr><td><b>avoid</b></td><td>evitar</td><td>I avoid <b>driving</b> at rush hour.</td></tr>
<tr><td><b>practice</b></td><td>practicar</td><td>We practice <b>speaking</b> every day.</td></tr>
<tr><td><b>miss</b></td><td>extrañar</td><td>I miss <b>living</b> near the sea.</td></tr>
<tr><td><b>suggest</b></td><td>sugerir</td><td>She suggested <b>taking</b> a taxi.</td></tr>
<tr><td><b>can't stand</b></td><td>no soportar</td><td>I can't stand <b>waiting</b> in line.</td></tr></table>
<p><b>Negativa del segundo verbo:</b> <i>I avoid <b>not</b> sleeping…</i> es rara; lo normal es negar el primer verbo: <i>I <b>don't enjoy</b> running.</i></p>` },
    { type: 'grammar', title: '2. Mind y go + -ing', html: `
<p><b>Mind</b> se usa casi siempre en negativa o en preguntas:</p>
<ul><li><i>I <b>don't mind</b> working on Saturdays.</i> (No me molesta trabajar los sábados.)</li>
<li><i><b>Do you mind</b> opening the window?</i> (¿Te molestaría abrir la ventana?) → Respuesta amable: <i>No, not at all.</i> (= no me molesta, lo hago).</li></ul>
<div class="card inner"><p>⚠️ A <i>Do you mind…?</i> se responde <b>No</b> para decir que sí lo harás, porque la pregunta es "¿te molesta?".</p></div>
<p><b>Go + -ing</b> para actividades de ocio: <i>go shopping, go swimming, go running, go dancing, go camping, go fishing</i>.</p>
<p><i>Let's <b>go shopping</b> on Saturday.</i> — <i>We <b>went camping</b> last summer.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'enjoy', es: 'disfrutar', sounds: 'en-YÓI', ipa: 'ɪnˈdʒɔɪ', ex: 'I enjoy reading in the park.', exEs: 'Disfruto leer en el parque.', notes: '+ -ing.' },
      { en: 'finish', es: 'terminar', sounds: 'FÍ-nish', ipa: 'ˈfɪnɪʃ', ex: 'Did you finish cleaning?', exEs: '¿Terminaste de limpiar?', notes: '+ -ing.' },
      { en: "I don't mind", es: 'no me molesta, no me importa', sounds: 'ai dont MÁIND', ipa: 'aɪ ˈdoʊnt ˈmaɪnd', ex: "I don't mind waiting.", exEs: 'No me molesta esperar.', notes: '' },
      { en: 'stop', es: 'dejar de', sounds: 'STAP', ipa: 'ˈstɑp', ex: 'Stop talking, please.', exEs: 'Deja de hablar, por favor.', notes: 'stopped (doble p).' },
      { en: 'keep', es: 'seguir, no parar de', sounds: 'KÍIP', ipa: 'ˈkip', ex: 'It keeps raining.', exEs: 'No para de llover.', notes: 'Pasado: kept.' },
      { en: 'avoid', es: 'evitar', sounds: 'a-VÓID', ipa: 'əˈvɔɪd', ex: 'I avoid eating sugar.', exEs: 'Evito comer azúcar.', notes: '' },
      { en: 'practice', es: 'practicar', sounds: 'PRÆK-tis', ipa: 'ˈpræktəs', ex: 'Practice speaking every day.', exEs: 'Practica hablar todos los días.', notes: 'Reino Unido: practise (verbo).' },
      { en: 'miss', es: 'extrañar', sounds: 'MÍS', ipa: 'ˈmɪs', ex: 'I miss seeing my family.', exEs: 'Extraño ver a mi familia.', notes: 'También: perder (un bus).' },
      { en: 'suggest', es: 'sugerir', sounds: 'sag-YÉST', ipa: 'səɡˈdʒɛst', ex: 'He suggested going by bus.', exEs: 'Él sugirió ir en bus.', notes: '' },
      { en: "can't stand", es: 'no soportar', sounds: 'kænt STÆND', ipa: 'ˈkænt ˈstænd', ex: "I can't stand waiting in line.", exEs: 'No soporto hacer cola.', notes: '' },
      { en: 'go shopping', es: 'ir de compras', sounds: 'gou SHÁ-ping', ipa: 'ˌɡoʊ ˈʃɑpɪŋ', ex: "Let's go shopping.", exEs: 'Vamos de compras.', notes: 'go + -ing.' },
      { en: 'go camping', es: 'ir de campamento', sounds: 'gou KÆM-ping', ipa: 'ˌɡoʊ ˈkæmpɪŋ', ex: 'We went camping last summer.', exEs: 'Fuimos de campamento el verano pasado.', notes: '' }
    ] },
    { type: 'pron', title: '4. Unión de sonidos', html: `<p>El verbo y el -ing se pronuncian juntos, como una sola palabra: <i>enjoy‿cooking</i>. En <i>don't mind</i> la <b>t</b> casi no se oye.</p>`,
      items: [{ en: 'I enjoy cooking.', ipa: 'aɪ ɪnˈdʒɔɪ ˈkʊkɪŋ' }, { en: "I don't mind waiting.", ipa: 'aɪ ˈdoʊnt ˈmaɪnd ˈweɪtɪŋ' }, { en: 'I keep forgetting.', ipa: 'aɪ ˈkip fərˈɡɛtɪŋ' }, { en: 'avoid', ipa: 'əˈvɔɪd' }] },
    { type: 'secrets', items: [
      { t: 'Truco para memorizar', d: 'Muchos de estos verbos hablan de algo que ya estás haciendo o que ya conoces (lo disfrutas, lo terminas, lo dejas, lo evitas). Agrúpalos en una frase: "I enjoy it, I keep doing it, I don\'t mind doing it".' },
      { t: 'Keep = "no paro de"', d: '"I keep making the same mistake" expresa algo repetido y molesto. Es muy natural y muy común.' },
      { t: 'Do you mind…?', d: 'Es la forma más educada de pedir un favor. Si respondes "Yes", ¡estás diciendo que te molesta!' },
      { t: 'Go + -ing', d: 'No digas "go to shopping". Con actividades, go va directo con -ing: go shopping, go swimming.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: entre amigas', lines: [
      { who: 'Ana', en: 'Do you enjoy living in the city?', es: '¿Disfrutas vivir en la ciudad?' },
      { who: 'You', en: "Yes, but I can't stand driving in traffic. I avoid taking the car.", es: 'Sí, pero no soporto manejar en el tráfico. Evito usar el carro.' },
      { who: 'Ana', en: "I don't mind taking the bus. I read on the way.", es: 'A mí no me molesta tomar el bus. Leo en el camino.' },
      { who: 'You', en: "I miss living near the beach, though. I keep looking at old photos!", es: 'Pero extraño vivir cerca de la playa. ¡No paro de mirar fotos viejas!' },
      { who: 'Ana', en: "I suggest going to the coast this weekend. Let's go camping!", es: 'Sugiero ir a la costa este fin de semana. ¡Vamos de campamento!' },
      { who: 'You', en: 'Great idea!', es: '¡Gran idea!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I enjoy ___ for my friends.', options: ['cook', 'to cook', 'cooking'], answer: 2, explain: 'enjoy + -ing.' },
    { type: 'mc', q: 'He stopped ___ last year.', options: ['smoking', 'smoke', 'to smoked'], answer: 0, explain: 'stop + -ing = dejar de.' },
    { type: 'mc', q: '"Do you mind closing the door?" — Respuesta amable si aceptas:', options: ['Yes, I do.', 'No, not at all.'], answer: 1, explain: 'No = no me molesta.' },
    { type: 'fill', q: 'I keep ___ my keys. (forget)', answers: ['forgetting'], explain: 'Doble t: forgetting.' },
    { type: 'fill', q: "Let's go ___ on Saturday. (shop)", answers: ['shopping'], explain: 'go shopping (doble p).' },
    { type: 'fill', q: 'We practice ___ English every day. (speak)', answers: ['speaking'], explain: 'practice + -ing.' },
    { type: 'match', pairs: [['avoid', 'evitar'], ['miss', 'extrañar'], ["can't stand", 'no soportar'], ['suggest', 'sugerir']], explain: 'Verbos + -ing.' },
    { type: 'fix', q: 'Corrige: "I finished to write the report."', answers: ['I finished writing the report.', 'I finished writing the report'], explain: 'finish + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'No me molesta esperar.', answers: ["I don't mind waiting", 'I do not mind waiting', "I don't mind waiting."], explain: "don't mind + -ing." },
    { type: 'speak', say: "I enjoy cooking, but I can't stand waiting in line.", es: 'Disfruto cocinar, pero no soporto hacer cola. Luego di tus propias frases.' }
  ],
  test: [
    { type: 'mc', q: 'I avoid ___ sugar.', options: ['eat', 'eating', 'to eat'], answer: 1, explain: 'avoid + -ing.' },
    { type: 'mc', q: 'She suggested ___ a taxi.', options: ['take', 'to take', 'taking'], answer: 2, explain: 'suggest + -ing.' },
    { type: 'mc', q: '"It keeps raining" significa…', options: ['Va a llover.', 'No para de llover.', 'Dejó de llover.'], answer: 1, explain: 'keep + -ing.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['We went to camping.', 'We went camping.', 'We went camp.'], answer: 1, explain: 'go + -ing.' },
    { type: 'listen', say: "I can't stand waiting in line.", options: ["I can't stand waiting in line.", 'I can stand waiting in line.', "I can't stand wait in line."], answer: 0, explain: "can't stand + -ing." },
    { type: 'fill', q: 'I miss ___ near the sea. (live)', answers: ['living'], explain: 'live → living.' },
    { type: 'fill', q: 'Did you finish ___ the kitchen? (clean)', answers: ['cleaning'], explain: 'finish + -ing.' },
    { type: 'fix', q: 'Corrige: "I enjoy to dance salsa."', answers: ['I enjoy dancing salsa.', 'I enjoy dancing salsa'], explain: 'enjoy + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Evito manejar en la noche.', answers: ['I avoid driving at night', 'I avoid driving at night.'], explain: 'avoid + -ing.' },
    { type: 'order', words: ['I', 'mind', "don't", 'on', 'working', 'Saturdays'], answer: "I don't mind working on Saturdays", explain: "don't mind + -ing." }
  ],
  summary: {
    rules: ['enjoy, finish, mind, stop, keep, avoid, practice, miss, suggest, can\'t stand + -ing.', 'Mind: en negativa o preguntas.', 'Do you mind…? → No, not at all (= sí, claro).', 'go + -ing: go shopping, go swimming.'],
    avoid: ['"I enjoy to cook".', '"go to shopping".', 'Responder "Yes" a "Do you mind…?" si aceptas.'],
    remember: 'Disfrutar, terminar, dejar, evitar… + -ing.'
  },
  sources: [
    { name: 'British Council LearnEnglish — Verbs followed by -ing or infinitive', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/verbs-followed-ing-or-infinitive' },
    { name: 'Oxford Learner\'s Dictionaries — enjoy', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/enjoy' }
  ],
  verification: 'Lista de verbos + -ing contrastada con British Council y con los patrones del diccionario Oxford (enjoy doing something). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
