export default {
  id: 'B1-094',
  objective: 'Integrar la expresión oral B1: responder preguntas personales con detalle, describir una foto, comparar opciones y llegar a un acuerdo, y ganar tiempo de forma natural cuando dudas.',
  learn: [
    'Respuestas extendidas: respuesta + razón + ejemplo (Yes, I do, because… For example, last week…). Evita el "Yes." seco.',
    'Describir una foto: In this picture I can see… In the background / foreground… It looks like… They might be…',
    'Comparar y decidir: I think … is better because… What do you think? I see your point, but… Shall we choose…?',
    'Ganar tiempo: Well, let me think… · That\'s a good question. · How can I put it?'
  ],
  realLife: 'Mantener conversaciones de más de una frase, participar en debates de trabajo o clase, y aprobar la parte oral de exámenes B1.',
  prereq: ['B1-069 Might and Could for Possibility', 'B1-086 Simple Presentations', 'B1-089 Telling Stories Aloud'],
  sections: [
    { type: 'text', title: '1. Las tres partes típicas de un oral B1', html: `
<table class="t"><tr><th>Parte</th><th>Qué haces</th><th>Frases clave</th></tr>
<tr><td>1. Preguntas personales</td><td>Hablar de ti: rutina, gustos, experiencias, planes</td><td><i>I usually… / I've never… / I'm planning to…</i></td></tr>
<tr><td>2. Describir una foto</td><td>Qué ves, dónde, qué hacen, qué crees que pasa</td><td><i>In the foreground… / It looks like… / They might be…</i></td></tr>
<tr><td>3. Tarea en pareja</td><td>Comparar opciones y decidir juntos</td><td><i>What about…? / I'd rather… / Let's go for…</i></td></tr></table>
<div class="card inner"><p><b>Fórmula A-R-E:</b> <b>A</b>nswer (respuesta) + <b>R</b>eason (razón) + <b>E</b>xample (ejemplo).</p>
<p><i>Do you like cooking?</i> → <i>Yes, I do, especially on weekends, because it helps me relax. For example, last Sunday I made a lasagna for my family.</i></p></div>` },
    { type: 'text', title: '2. Describir una foto y negociar', html: `
<div class="card inner"><p><b>Foto (imagina):</b> una familia haciendo un pícnic en un parque, nubes oscuras en el cielo.</p>
<p><i>"In this picture I can see a family having a picnic in a park. In the foreground, there's a blanket with sandwiches and fruit. The children are playing with a ball, and the parents are talking. In the background, the sky looks quite dark, so it <b>might</b> rain soon. They <b>must</b> be enjoying the weekend, but maybe they'll have to leave early."</i></p></div>
<table class="t"><tr><th>Función</th><th>Frases</th></tr>
<tr><td>Proponer</td><td><i>What about…? / Why don't we…? / How about…?</i></td></tr>
<tr><td>Acuerdo</td><td><i>Good idea. / I agree with you. / That's true.</i></td></tr>
<tr><td>Desacuerdo educado</td><td><i>I see your point, but… / I'm not sure about that.</i></td></tr>
<tr><td>Decidir</td><td><i>So, shall we choose…? / Let's go for…</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'in the foreground', es: 'en primer plano', sounds: 'in da FÓR-graund', ipa: 'ɪn ðə ˈfɔrˌgraʊnd', ex: 'In the foreground, there is a blanket.', exEs: 'En primer plano hay una manta.', notes: '' },
      { en: 'in the background', es: 'al fondo', sounds: 'in da BÁK-graund', ipa: 'ɪn ðə ˈbækˌgraʊnd', ex: 'In the background, there are mountains.', exEs: 'Al fondo hay montañas.', notes: '' },
      { en: 'it looks like', es: 'parece (que)', sounds: 'it LÚKS laik', ipa: 'ɪt ˈlʊks laɪk', ex: 'It looks like a birthday party.', exEs: 'Parece una fiesta de cumpleaños.', notes: '+ sustantivo/oración.' },
      { en: 'seem', es: 'parecer', sounds: 'SÍIM', ipa: 'ˈsim', ex: 'They seem happy.', exEs: 'Parecen felices.', notes: '+ adjetivo.' },
      { en: 'let me think', es: 'déjame pensar', sounds: 'let mi ZÍNK', ipa: 'ˈlɛt mi ˈθɪŋk', ex: 'Well, let me think…', exEs: 'Bueno, déjame pensar…', notes: 'Para ganar tiempo.' },
      { en: 'I see your point', es: 'entiendo lo que dices', sounds: 'ai SÍI yor point', ipa: 'aɪ ˈsi jər ˈpɔɪnt', ex: 'I see your point, but it\'s expensive.', exEs: 'Entiendo lo que dices, pero es caro.', notes: 'Desacuerdo educado.' },
      { en: 'how about', es: '¿qué tal si…?', sounds: 'JÁU a-baut', ipa: 'ˈhaʊ əˌbaʊt', ex: 'How about going by train?', exEs: '¿Qué tal si vamos en tren?', notes: '+ -ing.' },
      { en: 'go for', es: 'elegir, decidirse por', sounds: 'GÓU for', ipa: 'ˈgoʊ fər', ex: "Let's go for the museum.", exEs: 'Decidámonos por el museo.', notes: '' },
      { en: 'especially', es: 'especialmente', sounds: 'is-PÉ-sha-li', ipa: 'ɪˈspɛʃəli', ex: 'I like cooking, especially on weekends.', exEs: 'Me gusta cocinar, sobre todo los fines de semana.', notes: '' },
      { en: 'picnic', es: 'pícnic', sounds: 'PÍK-nik', ipa: 'ˈpɪkˌnɪk', ex: 'They are having a picnic.', exEs: 'Están haciendo un pícnic.', notes: '' },
      { en: 'option', es: 'opción', sounds: 'ÓP-shon', ipa: 'ˈɑpʃən', ex: 'Which option is better?', exEs: '¿Qué opción es mejor?', notes: '' },
      { en: 'it depends', es: 'depende', sounds: 'it di-PÉNDS', ipa: 'ɪt dɪˈpɛndz', ex: 'It depends on the weather.', exEs: 'Depende del clima.', notes: 'depend on.' }
    ] },
    { type: 'pron', title: '4. Fluidez: unir y entonar', html: `<p>Une las palabras como en una sola: <i>It looks like a</i> → "it-luk-slai-ka". En preguntas para proponer, la entonación sube al final: <i>How about going by train? ↗</i>. Al dar tu opinión, baja al final: <i>I think it's better. ↘</i></p>`,
      items: [{ en: 'It looks like a birthday party.', ipa: 'ɪt ˈlʊks laɪk ə ˈbərθˌdeɪ ˈpɑrti' }, { en: 'How about going by train?', ipa: 'ˈhaʊ əˌbaʊt ˈgoʊɪŋ baɪ ˈtreɪn' }, { en: 'I see your point, but…', ipa: 'aɪ ˈsi jər ˈpɔɪnt bət' }, { en: 'foreground', ipa: 'ˈfɔrˌgraʊnd' }] },
    { type: 'secrets', items: [
      { t: 'Nunca te quedes en silencio', d: 'Si no sabes qué decir, usa una frase para ganar tiempo ("That\'s a good question…"). Un silencio largo afecta más a la nota que una respuesta sencilla.' },
      { t: 'Modales para especular', d: 'En la foto, usa must / might / could: "They might be on holiday". Demuestra gramática B1 y te da cosas que decir.' },
      { t: 'Escucha a tu pareja', d: 'En la tarea en pareja, se evalúa también la interacción: haz preguntas (What do you think?) y responde a lo que dice el otro.' }
    ] },
    { type: 'dialogue', title: '5. Tarea en pareja: elegir una actividad', lines: [
      { who: 'Partner', en: 'We need to choose an activity for a visitor. What about a cooking class?', es: 'Tenemos que elegir una actividad para un visitante. ¿Qué tal una clase de cocina?' },
      { who: 'You', en: "Good idea. It's fun and you learn about the culture. But it might be expensive.", es: 'Buena idea. Es divertido y aprendes sobre la cultura. Pero podría ser caro.' },
      { who: 'Partner', en: 'I see your point. How about a walking tour, then? Some are free.', es: 'Entiendo. ¿Qué tal un tour a pie, entonces? Algunos son gratis.' },
      { who: 'You', en: "That's true, but it depends on the weather. If it rains, it won't be fun.", es: 'Es verdad, pero depende del clima. Si llueve, no será divertido.' },
      { who: 'Partner', en: 'Hmm. What do you think is the best option?', es: 'Mmm. ¿Cuál crees que es la mejor opción?' },
      { who: 'You', en: "Well, let me think… I'd go for the cooking class. It's indoors and really memorable. Shall we choose that?", es: 'Bueno, déjame pensar… Yo elegiría la clase de cocina. Es bajo techo y realmente memorable. ¿La elegimos?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Mejor respuesta a "Do you like traveling?":', options: ['Yes, I love it, because I enjoy meeting people. For example, last year I went to Chile.', 'Yes.'], answer: 0, explain: 'A-R-E.' },
    { type: 'mc', q: 'Para especular en una foto:', options: ['They might be on vacation.', 'They are on vacation for sure, I know them.'], answer: 0, explain: 'might.' },
    { type: 'mc', q: 'Desacuerdo educado:', options: ["I see your point, but…", "You're wrong."], answer: 0, explain: 'Cortés.' },
    { type: 'fill', q: 'In the ___ , there are mountains. (al fondo)', answers: ['background'], explain: 'background.' },
    { type: 'fill', q: 'How about ___ by train? (ir)', answers: ['going'], explain: 'How about + -ing.' },
    { type: 'fill', q: "Let's go ___ the museum. (decidirnos por)", answers: ['for'], explain: 'go for.' },
    { type: 'match', pairs: [['foreground', 'primer plano'], ['it depends', 'depende'], ['seem', 'parecer'], ['option', 'opción']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "It looks like happy."', answers: ['They look happy.', 'He looks happy.', 'She looks happy.', 'It looks happy.'], explain: 'look + adjetivo (sin like).' },
    { type: 'translate', dir: 'es-en', q: 'Parece una fiesta de cumpleaños.', answers: ['It looks like a birthday party', 'It seems like a birthday party'], explain: 'look like + sustantivo.' },
    { type: 'speak', say: "In this picture I can see a family having a picnic. In the background, the sky looks dark, so it might rain.", es: 'Describe la foto.' },
    { type: 'write', q: 'Prepara (por escrito) tu respuesta oral a: "Tell me about a place you would like to visit and why." Usa A-R-E y al menos una frase para ganar tiempo.', model: "That's a good question. Well, I'd really like to visit Japan, because I'm very interested in its culture and food. For example, I've watched lots of documentaries about Kyoto, and I'd love to see the temples in person. Also, I want to try real ramen! I'm planning to save money so that I can go in two or three years.", checklist: ['Frase para ganar tiempo', 'Respuesta + razón + ejemplo', 'Al menos 2 tiempos verbales distintos'] }
  ],
  test: [
    { type: 'mc', q: 'La fórmula A-R-E significa…', options: ['Answer, Reason, Example', 'Ask, Repeat, End'], answer: 0, explain: 'A-R-E.' },
    { type: 'mc', q: 'Si no sabes qué decir:', options: ["Well, let me think…", '(silencio largo)'], answer: 0, explain: 'Ganar tiempo.' },
    { type: 'mc', q: '"They seem ___"', options: ['happy', 'like happy'], answer: 0, explain: 'seem + adjetivo.' },
    { type: 'mc', q: 'Para llegar a una decisión:', options: ['So, shall we choose the museum?', 'I don\'t care.'], answer: 0, explain: 'Decidir juntos.' },
    { type: 'listen', say: "I see your point, but it depends on the weather.", options: ["I see your point, but it depends on the weather.", "I see your point, and it depends on the price.", "I don't see your point at all."], answer: 0, explain: 'depends on the weather.' },
    { type: 'fill', q: 'I like cooking, ___ on weekends. (sobre todo)', answers: ['especially'], explain: 'especially.' },
    { type: 'fill', q: 'They are having a ___ in the park. (pícnic)', answers: ['picnic'], explain: 'picnic.' },
    { type: 'fix', q: 'Corrige: "How about go to the beach?"', answers: ['How about going to the beach?', 'How about going to the beach'], explain: 'How about + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Entiendo lo que dices, pero es caro.', answers: ["I see your point, but it's expensive", 'I see your point, but it is expensive', 'I understand, but it is expensive'], explain: 'I see your point.' },
    { type: 'order', words: ['is', 'think', 'What', 'best', 'you', 'do', 'option', 'the'], answer: 'What do you think is the best option', explain: 'Involucrar a tu pareja.' }
  ],
  summary: {
    rules: ['A-R-E: respuesta, razón, ejemplo.', 'Fotos: foreground/background, looks like, might/must.', 'Pareja: proponer, acordar, disentir con educación, decidir.'],
    avoid: ['Respuestas de una palabra.', 'Silencios largos.', 'look like + adjetivo.'],
    remember: '"Well, let me think…" te salva siempre.'
  },
  sources: [
    { name: 'Wikipedia — Fluency', url: 'https://en.wikipedia.org/wiki/Fluency' },
    { name: 'Wikipedia — Common European Framework of Reference for Languages', url: 'https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages' }
  ],
  verification: 'Descripción general del nivel B1 (hablar de experiencias, dar razones y opiniones) revisada con el artículo del MCER; estrategias de fluidez según el artículo citado. Diálogos escritos para la unidad. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
