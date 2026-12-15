export default {
  id: 'B1-028',
  objective: 'Combinar condicionales y modales para dar, pedir y responder consejos en situaciones reales (salud, trabajo, estudios, viajes).',
  learn: [
    'Condicional cero/primero + should: If you feel tired, you should rest. If you go to Cusco, you should try the soup.',
    'Segundo condicional: If I were you, I\'d… / I\'d… / I wouldn\'t…',
    'Imperativo con if para consejos prácticos: If you get lost, ask a police officer.',
    'Responder: That\'s a good idea. / I\'ll try that. / I\'m not sure that would work because…'
  ],
  realLife: 'Para ayudar a alguien con un problema: un compañero estresado, una amiga que viaja o alguien con un resfriado, y para responder a consejos con educación.',
  prereq: ['B1-021 Zero Conditional Review', 'B1-022 First Conditional', 'B1-026 If I Were You', 'A2-043 Should for Advice'],
  sections: [
    { type: 'grammar', title: '1. Estructuras para aconsejar', html: `
<table class="t"><tr><th>Estructura</th><th>Ejemplo</th></tr>
<tr><td>If + presente, you should…</td><td><i>If you <b>have</b> a headache, you <b>should</b> drink more water.</i></td></tr>
<tr><td>If + presente, imperativo</td><td><i>If you <b>get</b> lost, <b>call</b> me.</i></td></tr>
<tr><td>If + presente, you might want to…</td><td><i>If you <b>want</b> to save money, you <b>might want to</b> cook at home.</i> (muy suave)</td></tr>
<tr><td>If I were you, I'd…</td><td><i>If I <b>were</b> you, I'<b>d</b> talk to your manager.</i></td></tr>
<tr><td>It might be a good idea to…</td><td><i>It <b>might be a good idea to</b> book in advance.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Pedir y responder', html: `
<div class="card inner"><p><b>Pedir consejo</b>: <i>What should I do? / What would you do? / Do you have any advice? / What do you suggest?</i></p></div>
<div class="card inner"><p><b>Aceptar</b>: <i>That's a good idea. / Thanks, I'll try that. / You're right.</i></p>
<p><b>Rechazar con tacto</b>: <i>I'm not sure that would work, because… / I've already tried that. / Maybe, but…</i></p></div>
<p>⚠️ <i>suggest</i> no lleva persona + to: ✗ <i>I suggest you to rest</i> → ✓ <i>I suggest (that) you rest / I suggest resting.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'get lost', es: 'perderse', sounds: 'get LÓST', ipa: 'ˈɡɛt ˈlɔst', ex: 'If you get lost, call me.', exEs: 'Si te pierdes, llámame.', notes: '' },
      { en: 'in advance', es: 'con anticipación', sounds: 'in ad-VÆNS', ipa: 'ɪn ədˈvæns', ex: 'Book your tickets in advance.', exEs: 'Reserva tus boletos con anticipación.', notes: '' },
      { en: 'suggest', es: 'sugerir', sounds: 'sag-YÉST', ipa: 'səɡˈdʒɛst', ex: 'I suggest you rest.', exEs: 'Te sugiero que descanses.', notes: 'Sin "to" con persona.' },
      { en: 'a cold', es: 'un resfriado', sounds: 'a KÓULD', ipa: 'ə ˈkoʊld', ex: 'If you have a cold, stay in bed.', exEs: 'Si tienes un resfriado, quédate en cama.', notes: '' },
      { en: 'take a break', es: 'tomar un descanso', sounds: 'teik a BRÉIK', ipa: 'ˈteɪk ə ˈbreɪk', ex: "If you're stressed, take a break.", exEs: 'Si estás estresada, toma un descanso.', notes: '' },
      { en: 'manager', es: 'jefe, gerente', sounds: 'MÆ-ni-yer', ipa: 'ˈmænədʒər', ex: "I'd talk to your manager.", exEs: 'Yo hablaría con tu jefe.', notes: '' },
      { en: 'altitude sickness', es: 'mal de altura, soroche', sounds: 'ÆL-ti-tud SÍK-nes', ipa: 'ˈæltəˌtud ˈsɪknəs', ex: "If you get altitude sickness, rest and drink water.", exEs: 'Si te da soroche, descansa y toma agua.', notes: '' },
      { en: 'workload', es: 'carga de trabajo', sounds: 'UÉRK-loud', ipa: 'ˈwərkˌloʊd', ex: 'My workload is too heavy.', exEs: 'Mi carga de trabajo es demasiado pesada.', notes: '' },
      { en: 'prioritize', es: 'priorizar', sounds: 'prai-Ó-ri-taiz', ipa: 'praɪˈɔrəˌtaɪz', ex: "If you have too much work, prioritize.", exEs: 'Si tienes demasiado trabajo, prioriza.', notes: '' },
      { en: 'try', es: 'probar, intentar', sounds: 'TRÁI', ipa: 'ˈtraɪ', ex: "Thanks, I'll try that.", exEs: 'Gracias, lo intentaré.', notes: '' },
      { en: 'it might be a good idea', es: 'podría ser buena idea', sounds: 'it mait bi a gud ai-DÍ-a', ipa: 'ɪt ˈmaɪt bi ə ˈɡʊd aɪˈdiə', ex: 'It might be a good idea to rest.', exEs: 'Podría ser buena idea descansar.', notes: '' },
      { en: 'take it easy', es: 'tomarlo con calma', sounds: 'teik it Í-zi', ipa: 'ˈteɪk ɪt ˈizi', ex: 'Take it easy on the first day.', exEs: 'Tómalo con calma el primer día.', notes: '' }
    ] },
    { type: 'pron', title: '4. Should y would débiles', html: `<p>En frases afirmativas, <b>should</b> /ʃəd/ y <b>would</b> /wəd/ son débiles; la <b>l</b> nunca suena. En negativa son fuertes: <i>shouldn't</i> /ˈʃʊdnt/, <i>wouldn't</i> /ˈwʊdnt/.</p>`,
      items: [{ en: 'You should drink more water.', ipa: 'ju ʃəd ˈdrɪŋk ˈmɔr ˈwɔt̬ər' }, { en: "You shouldn't worry.", ipa: 'ju ˈʃʊdnt ˈwəri' }, { en: 'altitude sickness', ipa: 'ˈæltəˌtud ˈsɪknəs' }, { en: 'suggest', ipa: 'səɡˈdʒɛst' }] },
    { type: 'secrets', items: [
      { t: 'Consejo suave en el trabajo', d: '"You might want to check the numbers again" es una manera muy educada de decir "revísalo, hay un error".' },
      { t: 'Escucha antes de aconsejar', d: '"That sounds hard. What have you tried so far?" muestra empatía antes de dar tu opinión.' },
      { t: 'Soroche', d: 'Si recibes turistas en Perú, "altitude sickness" es la palabra clave para hablar del soroche.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un amigo que viaja a Cusco', lines: [
      { who: 'Friend', en: "I'm flying to Cusco next week. Do you have any advice?", es: 'Vuelo a Cusco la semana que viene. ¿Algún consejo?' },
      { who: 'You', en: "Yes! Take it easy on the first day. If you get altitude sickness, rest and drink coca tea.", es: '¡Sí! Tómalo con calma el primer día. Si te da soroche, descansa y toma mate de coca.' },
      { who: 'Friend', en: 'Should I book Machu Picchu now?', es: '¿Debería reservar Machu Picchu ya?' },
      { who: 'You', en: "Definitely. If I were you, I'd book it in advance. Tickets sell out.", es: 'Definitivamente. Yo en tu lugar lo reservaría con anticipación. Las entradas se agotan.' },
      { who: 'Friend', en: "Great, I'll try that. Anything else?", es: 'Genial, lo haré. ¿Algo más?' },
      { who: 'You', en: "It might be a good idea to bring warm clothes. It gets cold at night.", es: 'Podría ser buena idea llevar ropa abrigada. Hace frío en la noche.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'If you have a headache, you ___ drink more water.', options: ['should', 'would have', 'shall to'], answer: 0, explain: 'Consejo.' },
    { type: 'mc', q: 'If you get lost, ___ me.', options: ['call', 'you called', 'calling'], answer: 0, explain: 'Imperativo.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I suggest you rest.', 'I suggest you to rest.'], answer: 0, explain: 'suggest sin to.' },
    { type: 'fill', q: 'Book your tickets in ___ .', answers: ['advance'], explain: 'in advance.' },
    { type: 'fill', q: "If you're stressed, take a ___ .", answers: ['break'], explain: 'take a break.' },
    { type: 'fill', q: "If I ___ you, I'd talk to your manager.", answers: ['were'], explain: 'If I were you.' },
    { type: 'match', pairs: [['workload', 'carga de trabajo'], ['prioritize', 'priorizar'], ['get lost', 'perderse'], ['take it easy', 'tomarlo con calma']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "If you will feel tired, you should to rest."', answers: ['If you feel tired, you should rest.', 'If you feel tired you should rest.', 'If you feel tired, you should rest'], explain: 'Presente + should + verbo base.' },
    { type: 'translate', dir: 'es-en', q: 'Si te pierdes, llámame.', answers: ['If you get lost, call me', 'If you get lost call me'], explain: 'Imperativo.' },
    { type: 'speak', say: "If I were you, I'd book it in advance.", es: 'Da un consejo de viaje.' }
  ],
  test: [
    { type: 'mc', q: 'Respuesta amable que rechaza un consejo:', options: ["I'm not sure that would work, because I've tried it.", 'No. Bad idea.'], answer: 0, explain: 'Con tacto.' },
    { type: 'mc', q: 'If you want to save money, you ___ want to cook at home.', options: ['might', 'will have', 'are'], answer: 0, explain: 'might want to = muy suave.' },
    { type: 'mc', q: 'What ___ I do? (pedir consejo)', options: ['should', 'did', 'am'], answer: 0, explain: 'What should I do?' },
    { type: 'mc', q: 'It might be a good idea ___ in advance.', options: ['to book', 'booking', 'book'], answer: 0, explain: 'a good idea to + verbo.' },
    { type: 'listen', say: "If you get altitude sickness, rest and drink water.", options: ["If you get altitude sickness, rest and drink water.", 'If you get altitude sickness, rest and eat well.', 'If you got altitude sickness, you rested.'], answer: 0, explain: 'drink water.' },
    { type: 'fill', q: "Thanks, I'll ___ that. (intentar)", answers: ['try'], explain: 'try.' },
    { type: 'fill', q: 'If you have too much work, ___ . (priorizar)', answers: ['prioritize'], explain: 'prioritize.' },
    { type: 'fix', q: 'Corrige: "I suggest you to take a break."', answers: ['I suggest you take a break.', 'I suggest taking a break.', 'I suggest that you take a break.'], explain: 'suggest sin to.' },
    { type: 'translate', dir: 'es-en', q: 'Si tienes un resfriado, quédate en cama.', answers: ['If you have a cold, stay in bed', 'If you have a cold stay in bed'], explain: 'Imperativo.' },
    { type: 'order', words: ['you', 'rest', 'should', 'tired', 'if', 'feel', 'you'], answer: 'if you feel tired you should rest', explain: 'if + presente, should.' }
  ],
  summary: {
    rules: ['If + presente, should / imperativo / might want to.', 'If I were you, I\'d…', 'Pedir: What should I do? Responder: I\'ll try that.'],
    avoid: ['"suggest you to".', 'will después de if.', '"should to".'],
    remember: 'Cuanto más suave el consejo, mejor lo reciben.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Oxford Learner\'s Dictionaries — suggest', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/suggest' },
    { name: 'Oxford Learner\'s Dictionaries — altitude sickness', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/altitude-sickness' }
  ],
  verification: 'Estructuras de consejo con condicionales y patrones de suggest (sin "to" con persona) revisados con las entradas del diccionario Oxford y la descripción de condicionales. Consejos de viaje generales, no médicos. Transcripciones pendientes de contraste entrada por entrada.'
};
