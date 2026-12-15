export default {
  id: 'B1-016',
  objective: 'Distinguir hope, expect, wait y look forward to, y usar sus estructuras correctas (hope + presente/will, expect + to, I hope so / I hope not).',
  learn: [
    'hope = desear que algo pase (no sabes si pasará): I hope you feel better soon.',
    'expect = creer que algo pasará, porque es lo lógico: I expect it will be busy. I expect to finish by six.',
    'wait (for) = esperar (pasa el tiempo): I\'m waiting for the bus.',
    'look forward to + sustantivo / -ing = esperar con ilusión: I\'m looking forward to seeing you.'
  ],
  realLife: 'En español "esperar" significa tres cosas distintas. Elegir bien entre hope, expect y wait evita malentendidos en correos ("I hope to hear from you soon") y conversaciones.',
  prereq: ['B1-015 Future Forms Review', 'A2-063 Verbs + To', 'A2-066 Prepositions + -ing'],
  sections: [
    { type: 'grammar', title: '1. "Esperar" en inglés', html: `
<table class="t"><tr><th>Verbo</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>hope</b></td><td>esperar = desear (ojalá)</td><td><i>I <b>hope</b> it doesn't rain tomorrow.</i></td></tr>
<tr><td><b>expect</b></td><td>esperar = prever, creer probable</td><td><i>I <b>expect</b> the train will be late. It usually is.</i></td></tr>
<tr><td><b>wait (for)</b></td><td>esperar = dejar pasar el tiempo</td><td><i>Can you <b>wait for</b> me? I'm coming.</i></td></tr>
<tr><td><b>look forward to</b></td><td>esperar con ganas</td><td><i>I'm <b>looking forward to</b> the holidays.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Estructuras', html: `
<div class="card inner"><p><b>hope</b> + (that) + presente o will: <i>I hope you <b>have</b> a great time. / I hope it <b>will</b> be sunny.</i></p>
<p><b>hope to</b> + verbo: <i>I <b>hope to</b> see you soon.</i></p>
<p>Respuestas cortas: <i>Will it rain? — I <b>hope not</b>. / Is she coming? — I <b>hope so</b>.</i> (✗ <i>I hope yes</i>, ✗ <i>I don't hope</i>)</p></div>
<div class="card inner"><p><b>expect</b> + to + verbo: <i>I <b>expect to</b> finish at six.</i></p>
<p><b>expect</b> + persona + to: <i>They <b>expect</b> us <b>to</b> arrive early.</i></p>
<p><b>expect</b> + (that) + will: <i>I <b>expect</b> (that) she'<b>ll</b> call.</i></p>
<p>Negativa normal: <i>I <b>don't expect</b> it will be easy.</i></p></div>
<div class="card inner"><p><b>look forward to</b> + <b>-ing</b> (to es preposición): <i>I look forward to <b>hearing</b> from you.</i> (✗ <i>to hear</i>)</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'hope', es: 'esperar (desear), ojalá', sounds: 'JÓUP', ipa: 'ˈhoʊp', ex: 'I hope you feel better soon.', exEs: 'Espero que te mejores pronto.', notes: '' },
      { en: 'expect', es: 'esperar (prever)', sounds: 'ik-SPÉKT', ipa: 'ɪkˈspɛkt', ex: 'I expect it will be busy.', exEs: 'Supongo que estará lleno.', notes: '' },
      { en: 'wait for', es: 'esperar a', sounds: 'UÉIT for', ipa: 'ˈweɪt fər', ex: "I'm waiting for a call.", exEs: 'Estoy esperando una llamada.', notes: '' },
      { en: 'look forward to', es: 'tener ganas de', sounds: 'luk FÓR-uerd tu', ipa: 'ˌlʊk ˈfɔrwərd tu', ex: "I'm looking forward to the trip.", exEs: 'Tengo muchas ganas del viaje.', notes: '+ sustantivo o -ing.' },
      { en: 'I hope so', es: 'espero que sí', sounds: 'ai JÓUP sou', ipa: 'aɪ ˈhoʊp ˌsoʊ', ex: 'Will she come? — I hope so.', exEs: '¿Vendrá? — Espero que sí.', notes: '' },
      { en: 'I hope not', es: 'espero que no', sounds: 'ai JÓUP not', ipa: 'aɪ ˈhoʊp ˌnɑt', ex: 'Will it rain? — I hope not.', exEs: '¿Lloverá? — Espero que no.', notes: '' },
      { en: 'hear from', es: 'tener noticias de', sounds: 'JÍR from', ipa: 'ˈhɪr frəm', ex: 'I look forward to hearing from you.', exEs: 'Quedo a la espera de su respuesta.', notes: 'Cierre de correo formal.' },
      { en: 'as expected', es: 'como se esperaba', sounds: 'as ik-SPÉK-tid', ipa: 'əz ɪkˈspɛktəd', ex: 'As expected, the exam was difficult.', exEs: 'Como se esperaba, el examen fue difícil.', notes: '' },
      { en: 'unexpected', es: 'inesperado', sounds: 'an-ik-SPÉK-tid', ipa: 'ˌʌnɪkˈspɛktəd', ex: 'It was an unexpected visit.', exEs: 'Fue una visita inesperada.', notes: '' },
      { en: 'be expecting (a baby)', es: 'estar esperando (un bebé)', sounds: 'bi ik-SPÉK-ting', ipa: 'bi ɪkˈspɛktɪŋ', ex: "She's expecting a baby in June.", exEs: 'Está esperando un bebé para junio.', notes: '' },
      { en: 'Hopefully', es: 'ojalá, con suerte', sounds: 'JÓUP-fu-li', ipa: 'ˈhoʊpfəli', ex: "Hopefully, we'll finish early.", exEs: 'Con suerte, terminaremos temprano.', notes: '' },
      { en: 'can\'t wait', es: 'no veo la hora', sounds: 'kænt UÉIT', ipa: 'ˈkænt ˈweɪt', ex: "I can't wait to see you!", exEs: '¡No veo la hora de verte!', notes: 'Informal y entusiasta.' }
    ] },
    { type: 'pron', title: '4. Sonidos clave', html: `<p><b>hope</b> /hoʊp/ empieza con /h/ suave, como una j muy ligera (no la j fuerte del español). <b>expect</b> tiene el acento en la segunda sílaba: ex-<b>PECT</b>. <b>wait</b> /weɪt/ y <i>weight</i> (peso) se pronuncian igual: el contexto te dice cuál es.</p>`,
      items: [{ en: 'I hope so.', ipa: 'aɪ ˈhoʊp ˌsoʊ' }, { en: 'I expect it will be busy.', ipa: 'aɪ ɪkˈspɛkt ɪt wəl bi ˈbɪzi' }, { en: "I can't wait to see you!", ipa: 'aɪ ˈkænt ˈweɪt tə ˈsi ju' }, { en: 'hopefully', ipa: 'ˈhoʊpfəli' }] },
    { type: 'secrets', items: [
      { t: 'Test rápido', d: '¿Puedes decir "ojalá"? → hope. ¿Puedes decir "supongo / es lo normal"? → expect. ¿Estás parada mirando el reloj? → wait.' },
      { t: 'Cierre de correo', d: '"I look forward to hearing from you" es el cierre formal más común. En informal: "Hope to hear from you soon!"' },
      { t: 'Expecting = embarazada', d: '"She\'s expecting" sin más contexto suele significar que está embarazada. Es una forma suave de decirlo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: antes de una entrevista', lines: [
      { who: 'Friend', en: 'Are you nervous about tomorrow?', es: '¿Estás nerviosa por mañana?' },
      { who: 'You', en: "A bit. I hope I don't forget my answers.", es: 'Un poco. Espero no olvidarme las respuestas.' },
      { who: 'Friend', en: 'How long do you expect the interview to take?', es: '¿Cuánto crees que durará la entrevista?' },
      { who: 'You', en: 'About an hour. I expect they\'ll ask about my experience.', es: 'Como una hora. Supongo que me preguntarán por mi experiencia.' },
      { who: 'Friend', en: "You'll be great. Will they tell you the result tomorrow?", es: 'Te irá genial. ¿Te dirán el resultado mañana?' },
      { who: 'You', en: "I hope so! I'm not good at waiting. I can't wait to know.", es: '¡Espero que sí! No soy buena esperando. No veo la hora de saberlo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Espero que te mejores pronto" (deseo):', options: ['I hope you feel better soon.', 'I wait you feel better soon.', 'I expect you feel better soon.'], answer: 0, explain: 'Deseo → hope.' },
    { type: 'mc', q: "I'm ___ the bus.", options: ['waiting for', 'hoping', 'expecting for'], answer: 0, explain: 'Tiempo que pasa → wait for.' },
    { type: 'mc', q: 'Will it rain? — I hope ___ .', options: ['not', "don't", 'no'], answer: 0, explain: 'I hope not.' },
    { type: 'fill', q: 'I look forward to ___ (hear) from you.', answers: ['hearing'], explain: 'to + -ing.' },
    { type: 'fill', q: 'I ___ to finish at six. (preveo)', answers: ['expect'], explain: 'expect to.' },
    { type: 'fill', q: "I can't ___ to see you! (no veo la hora)", answers: ['wait'], explain: "can't wait." },
    { type: 'match', pairs: [['unexpected', 'inesperado'], ['hopefully', 'con suerte'], ['hear from', 'tener noticias de'], ['as expected', 'como se esperaba']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Is she coming? — I hope yes."', answers: ['I hope so.', 'I hope so'], explain: 'I hope so.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo muchas ganas del viaje.', answers: ["I'm looking forward to the trip", 'I am looking forward to the trip', "I'm really looking forward to the trip"], explain: 'look forward to.' },
    { type: 'speak', say: "I hope to see you soon. I'm looking forward to it!", es: 'Despídete de una amiga con hope y look forward to.' }
  ],
  test: [
    { type: 'mc', q: 'The train is usually late. I ___ it will be late today.', options: ['expect', 'wait', 'hope'], answer: 0, explain: 'Previsión lógica.' },
    { type: 'mc', q: "She's ___ a baby in June.", options: ['expecting', 'hoping', 'waiting'], answer: 0, explain: 'be expecting.' },
    { type: 'mc', q: 'Can you ___ me? I\'m coming.', options: ['wait for', 'expect', 'hope'], answer: 0, explain: 'wait for.' },
    { type: 'mc', q: 'They expect us ___ early.', options: ['to arrive', 'arriving', 'arrive'], answer: 0, explain: 'expect + persona + to.' },
    { type: 'listen', say: "I hope so.", options: ['I hope so.', 'I hope not.', "I don't think so."], answer: 0, explain: 'hope so.' },
    { type: 'fill', q: 'As ___ , the exam was difficult.', answers: ['expected'], explain: 'as expected.' },
    { type: 'fill', q: '___ , we\'ll finish early. (con suerte)', answers: ['Hopefully'], explain: 'hopefully.' },
    { type: 'fix', q: 'Corrige: "I look forward to see you."', answers: ['I look forward to seeing you.', "I'm looking forward to seeing you.", 'I look forward to seeing you'], explain: 'to + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Espero que no llueva mañana.', answers: ["I hope it doesn't rain tomorrow", 'I hope it does not rain tomorrow', "I hope it won't rain tomorrow", 'I hope it will not rain tomorrow'], explain: 'hope + presente / will.' },
    { type: 'order', words: ['to', 'from', 'I', 'forward', 'hearing', 'look', 'you'], answer: 'I look forward to hearing from you', explain: 'Cierre formal.' }
  ],
  summary: {
    rules: ['hope = desear; expect = prever; wait = dejar pasar el tiempo.', 'I hope so / I hope not.', 'look forward to + -ing.', 'expect (someone) to + verbo.'],
    avoid: ['"I hope yes".', '"look forward to see".', '"wait" para deseos.'],
    remember: 'Ojalá = hope. Supongo = expect. Espero el bus = wait.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — hope', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/hope_1' },
    { name: 'Oxford Learner\'s Dictionaries — expect', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/expect' }
  ],
  verification: 'Significados y patrones de hope, expect y look forward to revisados con las entradas del diccionario Oxford para estudiantes; wait y weight son homófonos en la clave de Oxford. Transcripciones pendientes de contraste entrada por entrada.'
};
