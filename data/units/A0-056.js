export default {
  id: 'A0-056',
  objective: 'Expresar cómo te sientes con TO BE + adjetivo (I\'m tired, She\'s nervous) y preguntar "How are you feeling?".',
  learn: ['12 adjetivos de sentimientos y estados.', 'Sentimientos con to be (no con "tener" ni "sentir" obligatoriamente).', '-ed (cómo me siento) vs -ing (cómo es algo): bored / boring.', 'Falsos amigos: embarrassed, excited.'],
  realLife: 'Decir cómo te sientes es clave para conectar con otras personas, en el médico o en el trabajo: "I\'m nervous about the interview."',
  prereq: ['A0-055 Opposites'],
  sections: [
    { type: 'grammar', title: '1. to be + sentimiento', html: `
<ul><li>I'm <b>happy</b>. She's <b>sad</b>. They're <b>angry</b>.</li>
<li>Preguntar: <b>How are you?</b> / <b>How are you feeling?</b> / <b>Are you OK?</b></li>
<li>Recuerda: "tener hambre, sed, frío, miedo" → <i>I'm hungry, thirsty, cold, scared.</i></li></ul>` },
    { type: 'grammar', title: '2. -ed vs -ing', html: `
<table class="t"><tr><th>-ed: cómo se siente alguien</th><th>-ing: cómo es algo (lo que causa el sentimiento)</th></tr>
<tr><td>I'm <b>bored</b>. (estoy aburrida)</td><td>The class is <b>boring</b>. (la clase es aburrida)</td></tr>
<tr><td>I'm <b>tired</b>. (estoy cansada)</td><td>The trip is <b>tiring</b>. (el viaje es cansador)</td></tr>
<tr><td>I'm <b>interested</b>. (me interesa)</td><td>The book is <b>interesting</b>.</td></tr></table>
<p>¡Cuidado! "I'm boring" significa "soy aburrida (una persona aburrida)".</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'happy', es: 'feliz', sounds: 'JÆ-pi', ipa: 'ˈhæpi', ex: "I'm happy today.", exEs: 'Hoy estoy feliz.', notes: '' },
      { en: 'sad', es: 'triste', sounds: 'sæd', ipa: 'sæd', ex: 'Why are you sad?', exEs: '¿Por qué estás triste?', notes: '' },
      { en: 'angry', es: 'enojado/a', sounds: 'ÆN-gri', ipa: 'ˈæŋɡri', ex: "He's angry with me.", exEs: 'Está enojado conmigo.', notes: 'Informal EE. UU.: mad.' },
      { en: 'tired', es: 'cansado/a', sounds: 'TÁI-erd', ipa: 'ˈtaɪərd', ex: "I'm very tired.", exEs: 'Estoy muy cansada.', notes: '' },
      { en: 'bored', es: 'aburrido/a (que siente aburrimiento)', sounds: 'bord', ipa: 'bɔrd', ex: "I'm bored.", exEs: 'Estoy aburrida.', notes: 'Suena igual que board.' },
      { en: 'nervous', es: 'nervioso/a', sounds: 'NÉR-vos', ipa: 'ˈnərvəs', ex: "I'm nervous about the exam.", exEs: 'Estoy nerviosa por el examen.', notes: '' },
      { en: 'scared', es: 'asustado/a', sounds: 'skerd', ipa: 'skɛrd', ex: "She's scared of dogs.", exEs: 'Le dan miedo los perros.', notes: 'También afraid.' },
      { en: 'excited', es: 'emocionado/a, ilusionado/a', sounds: 'ex-SÁI-did', ipa: 'ɪkˈsaɪtɪd', ex: "I'm excited about the trip!", exEs: '¡Estoy emocionada por el viaje!', notes: '¡No es "excitado/a"!' },
      { en: 'worried', es: 'preocupado/a', sounds: 'UÉ-rid', ipa: 'ˈwərid', ex: "Don't be worried.", exEs: 'No te preocupes.', notes: '' },
      { en: 'embarrassed', es: 'avergonzado/a', sounds: 'em-BÉ-rest', ipa: 'ɪmˈbɛrəst', ex: "I'm so embarrassed!", exEs: '¡Qué vergüenza!', notes: '¡Falso amigo! No es "embarazada" (= pregnant).' },
      { en: 'relaxed', es: 'relajado/a', sounds: 'ri-LÆKST', ipa: 'rɪˈlækst', ex: 'On vacation I am relaxed.', exEs: 'De vacaciones estoy relajada.', notes: '' },
      { en: 'sick', es: 'enfermo/a', sounds: 'sik', ipa: 'sɪk', ex: "I'm sick today.", exEs: 'Hoy estoy enferma.', notes: 'Británico: ill. En el Reino Unido "I\'m sick" puede ser "voy a vomitar".' }
    ] },
    { type: 'pron', title: '4. La terminación -ed', html: `<p>En adjetivos, <b>-ed</b> suena /d/ (tired, bored, scared), /t/ (relaxed, embarrassed) o /ɪd/ (excited, interested) según el sonido anterior. Lo verás a fondo con el pasado en A1. No digas "tai-RED".</p>`,
      items: [{ en: 'tired', ipa: 'ˈtaɪərd' }, { en: 'relaxed', ipa: 'rɪˈlækst' }, { en: 'excited', ipa: 'ɪkˈsaɪtɪd' }] },
    { type: 'secrets', items: [
      { t: 'embarrassed ≠ embarazada', d: 'Decir "I\'m embarrassed" cuando quieres decir "estoy embarazada" es un error famoso. Embarazada = pregnant.' },
      { t: 'excited ≠ excitado', d: 'excited es positivo y cotidiano: emocionado, con ilusión. Úsalo sin miedo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: antes de una entrevista', lines: [
      { who: 'Mia', en: 'How are you feeling?', es: '¿Cómo te sientes?' },
      { who: 'Jordan', en: "I'm nervous, but I'm excited too.", es: 'Estoy nerviosa, pero también emocionada.' },
      { who: 'Mia', en: "Don't be worried. You're ready!", es: 'No te preocupes. ¡Estás lista!' },
      { who: 'Jordan', en: "Thanks! Now I'm more relaxed.", es: '¡Gracias! Ahora estoy más relajada.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Estoy aburrida" →', options: ["I'm boring.", "I'm bored."], answer: 1, explain: 'bored = cómo me siento.' },
    { type: 'mc', q: '"embarrassed" significa…', options: ['embarazada', 'avergonzada', 'enojada'], answer: 1, explain: 'avergonzada.' },
    { type: 'mc', q: '"Tengo miedo" →', options: ['I have fear.', "I'm scared.", "I'm scary."], answer: 1, explain: "I'm scared." },
    { type: 'match', pairs: [['angry', 'enojado'], ['worried', 'preocupado'], ['sad', 'triste'], ['excited', 'emocionado']], explain: 'Sentimientos.' },
    { type: 'listen', say: "I'm nervous", options: ["I'm nervous", "I'm nurses", "I'm serious"], answer: 0, explain: 'nervous.' },
    { type: 'fill', q: 'The movie is ___. I\'m bored. (aburrida, -ing)', answers: ['boring'], explain: 'boring.' },
    { type: 'speak', say: "I'm tired but happy.", es: 'Estoy cansada pero feliz.' }
  ],
  test: [
    { type: 'mc', q: '"Está enojado" →', options: ["He's angry.", 'He has angry.', "He's anger."], answer: 0, explain: "He's angry." },
    { type: 'mc', q: '"La clase es interesante" →', options: ['The class is interested.', 'The class is interesting.'], answer: 1, explain: '-ing describe la cosa.' },
    { type: 'mc', q: '"Estoy embarazada" →', options: ["I'm embarrassed.", "I'm pregnant."], answer: 1, explain: 'pregnant.' },
    { type: 'mc', q: '"I\'m excited about the trip" →', options: ['Estoy emocionada por el viaje', 'Estoy preocupada por el viaje', 'Estoy cansada del viaje'], answer: 0, explain: 'excited = emocionado.' },
    { type: 'mc', q: '"How are you feeling?" pregunta por…', options: ['tu edad', 'tu estado o ánimo', 'tu trabajo'], answer: 1, explain: 'Cómo te sientes.' },
    { type: 'listen', say: "She's scared", options: ["She's scared", "She's scarred", "She's sacred"], answer: 0, explain: 'scared.' },
    { type: 'listen', say: "I'm sick today", options: ["I'm sick today", "I'm six today", "I'm sad today"], answer: 0, explain: 'sick.' },
    { type: 'listen-type', say: 'tired', answers: ['tired'], explain: 'tired.' },
    { type: 'fill', q: "Don't be ___. Everything is OK. (preocupada)", answers: ['worried'], explain: 'worried.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy cansada.', answers: ["I'm tired", "I'm tired.", 'I am tired', 'I am tired.'], explain: "I'm tired." }
  ],
  summary: { rules: ['to be + sentimiento.', '-ed: cómo me siento; -ing: cómo es algo.'], avoid: ['"I\'m boring" por "estoy aburrida".', 'embarrassed por embarazada.'], remember: 'excited = ilusionado/a, positivo.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario y contraste -ed/-ing estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
