export default {
  id: 'B1-025',
  objective: 'Elegir entre el primer y el segundo condicional según lo probable o realista que te parezca la situación.',
  learn: [
    'Primer condicional (if + presente, will): lo ves posible o probable: If it\'s sunny tomorrow, we\'ll go to the beach.',
    'Segundo condicional (if + pasado, would): lo ves improbable, imaginario o contrario a la realidad: If I lived by the beach, I\'d swim every day.',
    'La misma situación puede ir en los dos, según tu opinión: If I pass / passed the exam…',
    'Pistas: "tomorrow, next week, soon" suelen ir con el primero; "if I were you, if I won, if I could fly" con el segundo.'
  ],
  realLife: 'Para mostrar cuán probable ves algo. Decirle a tu jefa "If I get the promotion, I\'ll…" suena seguro; "If I got the promotion, I\'d…" suena más humilde o dudoso.',
  prereq: ['B1-022 First Conditional', 'B1-024 Second Conditional'],
  sections: [
    { type: 'grammar', title: '1. Comparación', html: `
<table class="t"><tr><th></th><th>Primer condicional</th><th>Segundo condicional</th></tr>
<tr><td>Forma</td><td>If + presente, will + verbo</td><td>If + pasado, would + verbo</td></tr>
<tr><td>Probabilidad</td><td>real, posible</td><td>imaginaria, poco probable, irreal</td></tr>
<tr><td>Ejemplo</td><td><i>If I <b>see</b> Tom, I'<b>ll tell</b> him.</i> (lo veré seguramente)</td><td><i>If I <b>saw</b> a ghost, I'<b>d scream</b>.</i> (no creo que pase)</td></tr>
<tr><td>Ejemplo</td><td><i>If you <b>come</b> to Cusco, I'<b>ll show</b> you around.</i></td><td><i>If I <b>had</b> a car, I'<b>d drive</b> to work.</i> (no tengo carro)</td></tr></table>` },
    { type: 'grammar', title: '2. Misma situación, distinta actitud', html: `
<div class="card inner"><p><i>If I <b>pass</b> the exam, I'<b>ll celebrate</b>.</i> → Estudié; creo que aprobaré.</p>
<p><i>If I <b>passed</b> the exam, I'<b>d be</b> amazed.</i> → No estudié; lo veo muy difícil.</p></div>
<div class="card inner"><p><i>If they <b>offer</b> me the job, I'<b>ll take</b> it.</i> → Tuve una buena entrevista.</p>
<p><i>If they <b>offered</b> me the job, I'<b>d take</b> it.</i> → Lo veo poco probable (o es una suposición).</p></div>
<p>Situaciones <b>imposibles</b> siempre van en segundo condicional: <i>If I <b>were</b> a bird, I'<b>d fly</b> over the Andes.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'promotion', es: 'ascenso', sounds: 'pro-MÓU-shon', ipa: 'prəˈmoʊʃən', ex: "If I get the promotion, I'll celebrate.", exEs: 'Si consigo el ascenso, lo celebraré.', notes: '' },
      { en: 'offer', es: 'ofrecer', sounds: 'Ó-fer', ipa: 'ˈɔfər', ex: "If they offer me the job, I'll take it.", exEs: 'Si me ofrecen el trabajo, lo aceptaré.', notes: '' },
      { en: 'show someone around', es: 'mostrarle el lugar a alguien', sounds: 'shou sam-uan a-RÁUND', ipa: 'ˈʃoʊ ˌsʌmwən əˈraʊnd', ex: "If you come to Cusco, I'll show you around.", exEs: 'Si vienes a Cusco, te muestro la ciudad.', notes: '' },
      { en: 'amazed', es: 'asombrado', sounds: 'a-MÉIZD', ipa: 'əˈmeɪzd', ex: "I'd be amazed.", exEs: 'Me quedaría asombrada.', notes: '' },
      { en: 'ghost', es: 'fantasma', sounds: 'GÓUST', ipa: 'ˈɡoʊst', ex: "If I saw a ghost, I'd scream.", exEs: 'Si viera un fantasma, gritaría.', notes: '' },
      { en: 'scream', es: 'gritar (de miedo)', sounds: 'SKRÍIM', ipa: 'ˈskrim', ex: "I'd scream and run.", exEs: 'Gritaría y correría.', notes: '' },
      { en: 'celebrate', es: 'celebrar', sounds: 'SÉ-le-breit', ipa: 'ˈsɛləˌbreɪt', ex: "We'll celebrate if we win.", exEs: 'Celebraremos si ganamos.', notes: '' },
      { en: 'realistic', es: 'realista', sounds: 'ri-a-LÍS-tik', ipa: 'ˌriəˈlɪstɪk', ex: 'Is that a realistic plan?', exEs: '¿Es un plan realista?', notes: '' },
      { en: 'unlikely', es: 'poco probable', sounds: 'an-LÁIK-li', ipa: 'ʌnˈlaɪkli', ex: "It's unlikely, but if it happened, I'd be happy.", exEs: 'Es poco probable, pero si pasara, estaría feliz.', notes: '' },
      { en: 'take (a job)', es: 'aceptar (un trabajo)', sounds: 'TÉIK', ipa: 'ˈteɪk', ex: "I'd take it immediately.", exEs: 'Lo aceptaría de inmediato.', notes: '' },
      { en: 'fly', es: 'volar', sounds: 'FLÁI', ipa: 'ˈflaɪ', ex: "If I could fly, I'd go everywhere.", exEs: 'Si pudiera volar, iría a todas partes.', notes: '' },
      { en: 'hypothetical', es: 'hipotético', sounds: 'jai-po-ZÉ-ti-kol', ipa: 'ˌhaɪpəˈθɛt̬ɪkəl', ex: "It's just a hypothetical question.", exEs: 'Es solo una pregunta hipotética.', notes: '' }
    ] },
    { type: 'pron', title: '4. Oír la diferencia', html: `<p>La diferencia suele estar en dos sonidos cortos: <i>I'<b>ll</b></i> /aɪl/ vs. <i>I'<b>d</b></i> /aɪd/, y en el verbo de la condición (<i>pass / passed</i>). Escucha la terminación con atención.</p>`,
      items: [{ en: "If I pass, I'll celebrate.", ipa: 'ɪf aɪ ˈpæs aɪl ˈsɛləˌbreɪt' }, { en: "If I passed, I'd be amazed.", ipa: 'ɪf aɪ ˈpæst aɪd bi əˈmeɪzd' }, { en: 'hypothetical', ipa: 'ˌhaɪpəˈθɛt̬ɪkəl' }, { en: 'promotion', ipa: 'prəˈmoʊʃən' }] },
    { type: 'secrets', items: [
      { t: 'Tu opinión manda', d: 'No hay una respuesta única para muchas frases: depende de cómo ves la probabilidad. En ejercicios, busca la pista del contexto.' },
      { t: 'Humildad estratégica', d: 'El segundo condicional suena más prudente: "If we hired more staff, we\'d finish faster" propone una idea sin presionar.' },
      { t: 'Imposible = segundo', d: 'Si la condición es imposible (ser un pájaro, vivir en Marte hoy), usa siempre el segundo condicional.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: después de una entrevista', lines: [
      { who: 'Friend', en: 'How was the interview?', es: '¿Cómo te fue en la entrevista?' },
      { who: 'You', en: "Really good! If they offer me the job, I'll accept immediately.", es: '¡Muy bien! Si me ofrecen el trabajo, aceptaré de inmediato.' },
      { who: 'Friend', en: 'Would you move to Arequipa?', es: '¿Te mudarías a Arequipa?' },
      { who: 'You', en: "If I got the job, yes. But I'm not sure they'll call.", es: 'Si me dieran el trabajo, sí. Pero no estoy segura de que llamen.' },
      { who: 'Friend', en: "Don't worry. If they call, I'll help you pack!", es: 'Tranquila. ¡Si llaman, te ayudo a empacar!' },
      { who: 'You', en: "Thanks! And if I were rich, I'd hire movers.", es: '¡Gracias! Y si fuera rica, contrataría una mudanza.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "If it's sunny tomorrow, we ___ to the beach.", options: ["'ll go", "'d go", 'went'], answer: 0, explain: 'Posible → primero.' },
    { type: 'mc', q: "If I ___ a bird, I'd fly over the Andes.", options: ['were', 'am', 'will be'], answer: 0, explain: 'Imposible → segundo.' },
    { type: 'mc', q: "I studied a lot. If I pass, I ___ .", options: ["'ll celebrate", "'d celebrate"], answer: 0, explain: 'Probable.' },
    { type: 'fill', q: "If you come to Cusco, I'll show you ___ .", answers: ['around'], explain: 'show around.' },
    { type: 'fill', q: "If I ___ (see) a ghost, I'd scream.", answers: ['saw'], explain: 'Improbable → pasado.' },
    { type: 'fill', q: "If I ___ (have) a car, I'd drive to work. (no tengo)", answers: ['had'], explain: 'Irreal.' },
    { type: 'match', pairs: [['promotion', 'ascenso'], ['ghost', 'fantasma'], ['amazed', 'asombrado'], ['scream', 'gritar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "If I will get the promotion, I would celebrate."', answers: ["If I get the promotion, I'll celebrate.", 'If I get the promotion, I will celebrate.', "If I got the promotion, I'd celebrate.", 'If I got the promotion, I would celebrate.'], explain: 'Elige un condicional coherente.' },
    { type: 'translate', dir: 'es-en', q: 'Si pudiera volar, iría a todas partes.', answers: ["If I could fly, I'd go everywhere", 'If I could fly, I would go everywhere', "If I could fly I'd go everywhere"], explain: 'Imposible → segundo.' },
    { type: 'speak', say: "If they offer me the job, I'll take it. If I were rich, I'd travel first.", es: 'Contrasta algo probable con algo imaginario.' }
  ],
  test: [
    { type: 'mc', q: '"If I passed the exam, I\'d be amazed." La persona cree que…', options: ['probablemente no aprobará', 'aprobará seguro'], answer: 0, explain: 'Segundo = improbable.' },
    { type: 'mc', q: 'If you ___ Tom later, tell him to call me.', options: ['see', 'saw'], answer: 0, explain: 'Situación real futura.' },
    { type: 'mc', q: "If I lived by the beach, I ___ every day.", options: ["'d swim", "'ll swim"], answer: 0, explain: 'Irreal.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["If I won the lottery, I'd buy a house.", "If I won the lottery, I'll buy a house."], answer: 0, explain: 'No mezclar formas.' },
    { type: 'listen', say: "If I passed, I'd be amazed.", options: ["If I passed, I'd be amazed.", "If I pass, I'll be amazed.", "If I passed, I'd be annoyed."], answer: 0, explain: 'passed / amazed.' },
    { type: 'fill', q: "It's just a ___ question. (hipotética)", answers: ['hypothetical'], explain: 'hypothetical.' },
    { type: 'fill', q: "If they ___ (offer) me the job, I'll take it.", answers: ['offer'], explain: 'Primer condicional.' },
    { type: 'fix', q: 'Corrige: "If I were you, I will call her."', answers: ["If I were you, I'd call her.", 'If I were you, I would call her.', "If I were you I'd call her."], explain: 'Segundo condicional coherente.' },
    { type: 'translate', dir: 'es-en', q: 'Si me ofrecen el trabajo, lo aceptaré.', answers: ["If they offer me the job, I'll take it", "If they offer me the job, I'll accept it", 'If they offer me the job, I will take it', 'If they offer me the job, I will accept it'], explain: 'Primer condicional.' },
    { type: 'order', words: ['would', 'if', 'I', 'fly', 'were', 'bird', 'a', 'I'], answer: 'if I were a bird I would fly', explain: 'Imposible → segundo.' }
  ],
  summary: {
    rules: ['Probable → If + presente, will.', 'Improbable / irreal → If + pasado, would.', 'Imposible → siempre segundo condicional.'],
    avoid: ['Mezclar: If I won…, I will…', 'will o would después de if.'],
    remember: 'Más lejos de la realidad = más atrás en el tiempo verbal.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Oxford Learner\'s Dictionaries — hypothetical', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/hypothetical' }
  ],
  verification: 'Contraste entre primer y segundo condicional (grado de probabilidad según el hablante) revisado con la descripción de oraciones condicionales del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
