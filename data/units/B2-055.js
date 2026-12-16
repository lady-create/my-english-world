export default {
  id: 'B2-055',
  objective: 'Usar do / does / did enfático en oraciones afirmativas para insistir, contradecir, corregir o mostrar contraste.',
  learn: [
    'do / does / did + verbo base en una afirmación, con acento fuerte: I DO like it. She DOES work hard. I DID call you!',
    'Sirve para contradecir o corregir: "You didn\'t lock the door." – "I DID lock it!"',
    'Para contraste tras una parte negativa: I don\'t eat meat, but I DO eat fish.',
    'Imperativo enfático y cortés: DO sit down. DO come again!'
  ],
  realLife: 'Para defenderte cuando alguien duda de ti, aclarar malentendidos, insistir amablemente y mostrar entusiasmo sincero.',
  prereq: ['B2-051 Never Have I...', 'A2-007 Didn\'t: Negative', 'A2-008 Did: Questions'],
  sections: [
    { type: 'grammar', title: '1. Cómo se forma', html: `
<table class="t"><tr><th>Normal</th><th>Enfático</th><th>Uso</th></tr>
<tr><td><i>I like your haircut.</i></td><td><i>I <b>do</b> like your haircut.</i></td><td>Insistir / sinceridad</td></tr>
<tr><td><i>She works hard.</i></td><td><i>She <b>does</b> work hard.</i></td><td>Defender a alguien</td></tr>
<tr><td><i>I called you.</i></td><td><i>I <b>did</b> call you!</i></td><td>Contradecir</td></tr>
<tr><td><i>Sit down.</i></td><td><i><b>Do</b> sit down.</i></td><td>Invitación cortés</td></tr></table>
<div class="card inner"><p>Después de <i>do/does/did</i> el verbo va en <b>forma base</b>: <i>She does <b>work</b></i> (no <i>works</i>), <i>I did <b>call</b></i> (no <i>called</i>). El auxiliar siempre lleva <b>acento fuerte</b>; sin acento, el énfasis se pierde.</p></div>` },
    { type: 'grammar', title: '2. Situaciones típicas', html: `
<table class="t"><tr><th>Situación</th><th>Ejemplo</th></tr>
<tr><td>Contradecir</td><td><i>"You never help." – "That's not true. I <b>do</b> help!"</i></td></tr>
<tr><td>Contraste (pero sí)</td><td><i>I don't speak German, but I <b>do</b> understand a little.</i></td></tr>
<tr><td>Confirmar una sospecha</td><td><i>I thought she'd be late, and she <b>did</b> arrive late.</i></td></tr>
<tr><td>Admitir una parte</td><td><i>The hotel was old. It <b>did</b> have a great view, though.</i></td></tr>
<tr><td>Disculpa sincera</td><td><i>I <b>do</b> apologize for the delay.</i></td></tr></table>
<div class="card inner"><p>Con <b>be</b> y con modales no se usa <i>do</i>: el énfasis va en el propio verbo. <i>I <b>AM</b> ready!</i> · <i>I <b>CAN</b> swim!</i> · <i>She <b>HAS</b> finished.</i></p></div>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>She does works hard.</i></td><td><i>She does <b>work</b> hard.</i></td></tr>
<tr><td><i>I did called you.</i></td><td><i>I did <b>call</b> you.</i></td></tr>
<tr><td><i>I do am ready.</i></td><td><i>I <b>am</b> ready.</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'insist', es: 'insistir', sounds: 'in-SÍST', ipa: 'ɪnˈsɪst', ex: 'I did call you, I insist!', exEs: '¡Sí te llamé, insisto!', notes: '' },
      { en: 'misunderstanding', es: 'malentendido', sounds: 'mis-an-der-STÁN-ding', ipa: 'ˌmɪsəndərˈstændɪŋ', ex: "It was just a misunderstanding.", exEs: 'Solo fue un malentendido.', notes: '' },
      { en: 'lock', es: 'cerrar con llave', sounds: 'LÓK', ipa: 'ˈlɑk', ex: 'I did lock the door!', exEs: '¡Sí cerré la puerta con llave!', notes: '' },
      { en: 'apologize', es: 'disculparse', sounds: 'a-PÓ-lo-yais', ipa: 'əˈpɑləˌdʒaɪz', ex: 'I do apologize for the delay.', exEs: 'Le pido sinceras disculpas por el retraso.', notes: 'Formal.' },
      { en: 'though', es: 'aunque, de todas formas (al final)', sounds: 'DÓU', ipa: 'ˈðoʊ', ex: 'It did have a great view, though.', exEs: 'Eso sí, tenía una vista genial.', notes: '' },
      { en: 'remind', es: 'recordar (a alguien)', sounds: 'ri-MÁIND', ipa: 'rɪˈmaɪnd', ex: 'I did remind you yesterday.', exEs: 'Sí te lo recordé ayer.', notes: '' },
      { en: 'reply', es: 'responder', sounds: 'ri-PLÁI', ipa: 'rɪˈplaɪ', ex: 'She did reply to your email.', exEs: 'Ella sí respondió tu correo.', notes: '' },
      { en: 'appreciate', es: 'agradecer, valorar', sounds: 'a-PRÍ-shi-eit', ipa: 'əˈpriʃiˌeɪt', ex: 'I do appreciate your help.', exEs: 'De verdad agradezco tu ayuda.', notes: '' },
      { en: 'spam folder', es: 'carpeta de spam', sounds: 'SPAM fóul-der', ipa: 'ˈspæm ˌfoʊldər', ex: 'Check your spam folder.', exEs: 'Revisa tu carpeta de spam.', notes: '' },
      { en: 'blame', es: 'culpar', sounds: 'BLÉIM', ipa: 'ˈbleɪm', ex: "Don't blame me!", exEs: '¡No me culpes!', notes: '' },
      { en: 'make sure', es: 'asegurarse', sounds: 'meik SHÚR', ipa: 'ˌmeɪk ˈʃʊr', ex: 'I did make sure it was off.', exEs: 'Sí me aseguré de que estuviera apagado.', notes: '' },
      { en: 'turn off', es: 'apagar', sounds: 'tern ÓF', ipa: 'ˌtərn ˈɔf', ex: 'I did turn off the stove.', exEs: 'Sí apagué la cocina.', notes: '' }
    ] },
    { type: 'pron', title: '4. El acento lo es todo', html: `<p>Normalmente <i>do</i> y <i>does</i> se reducen (/də/, /dəz/). En el uso enfático se pronuncian <b>completos y fuertes</b>, con la voz más alta: <i>I <b>DO</b> /du/ like it.</i> · <i>She <b>DOES</b> /dʌz/ work hard.</i> · <i>I <b>DID</b> /dɪd/ call you!</i></p>`,
      items: [{ en: 'I do like your haircut.', ipa: 'aɪ ˈdu ˌlaɪk jər ˈhɛrˌkʌt' }, { en: 'She does work hard.', ipa: 'ʃi ˈdʌz ˌwərk ˈhɑrd' }, { en: 'I did call you!', ipa: 'aɪ ˈdɪd ˌkɔl ju' }, { en: 'misunderstanding', ipa: 'ˌmɪsəndərˈstændɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'En español: «sí»', d: 'La mejor traducción suele ser «sí» acentuado: "I did call you" = «¡Sí te llamé!». "I do like it" = «Sí me gusta, de verdad».' },
      { t: 'Do come in', d: '"Do come in", "Do help yourself" suenan cálidos y un poco formales, típicos de anfitriones. No suenan a orden.' },
      { t: 'En textos escritos', d: 'Como no hay acento de voz, el do enfático escrito suele llevar cursiva o un contexto claro: "The plan does have some weaknesses."' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un malentendido', lines: [
      { who: 'Inés', en: "You didn't reply to my email about the party.", es: 'No respondiste mi correo sobre la fiesta.' },
      { who: 'Rodrigo', en: "I did reply! I sent it on Monday.", es: '¡Sí respondí! Lo envié el lunes.' },
      { who: 'Inés', en: "Really? I didn't get anything.", es: '¿En serio? No me llegó nada.' },
      { who: 'Rodrigo', en: "Check your spam folder. And I did remind you on the phone, too.", es: 'Revisa tu carpeta de spam. Y también te lo recordé por teléfono.' },
      { who: 'Inés', en: "Oh, here it is! Sorry. It was a misunderstanding.", es: '¡Ah, aquí está! Perdón. Fue un malentendido.' },
      { who: 'Rodrigo', en: "No problem. I do want to come to the party, by the way!", es: 'No pasa nada. ¡Por cierto, sí quiero ir a la fiesta!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"You didn\'t call me." – "I ___ call you!"', options: ['did', 'do', 'was'], answer: 0, explain: 'Pasado: did + base.' },
    { type: 'mc', q: 'She does ___ hard.', options: ['work', 'works', 'worked'], answer: 0, explain: 'Forma base.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I am ready!', 'I do am ready!', 'I do be ready!'], answer: 0, explain: 'Con be no se usa do.' },
    { type: 'mc', q: '"Do sit down" es…', options: ['una invitación cortés', 'una orden grosera', 'una pregunta'], answer: 0, explain: 'Imperativo enfático cortés.' },
    { type: 'fill', q: "I don't eat meat, but I ___ eat fish.", answers: ['do'], explain: 'Contraste.' },
    { type: 'fill', q: 'He ___ have a point, though. (sí tiene)', answers: ['does'], explain: 'does + have.' },
    { type: 'match', pairs: [['misunderstanding', 'malentendido'], ['apologize', 'disculparse'], ['appreciate', 'agradecer'], ['blame', 'culpar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I did turned off the stove."', answers: ['I did turn off the stove.', 'I did turn the stove off.'], explain: 'did + base.' },
    { type: 'translate', dir: 'es-en', q: '¡Sí cerré la puerta con llave!', answers: ['I did lock the door', 'I did lock it'], explain: 'did enfático.' },
    { type: 'speak', say: 'I did call you!', es: 'Acento fuerte en DID.' },
    { type: 'write', q: 'Escribe un mini diálogo (4 líneas) en el que alguien te acusa de algo y tú lo contradices con do/does/did enfático.', model: "A: You never wash the dishes.\nB: That's not fair. I do wash them! I washed them last night.\nA: Well, you didn't dry them.\nB: I did dry them. Look, they're in the cupboard.", checklist: ['do/does/did + base', 'Contradicción clara', 'Al menos dos usos', 'Sin do con be o modales'] }
  ],
  test: [
    { type: 'mc', q: '"You don\'t like my cooking." – "I ___ like it!"', options: ['do', 'did', 'am'], answer: 0, explain: 'Presente: do.' },
    { type: 'mc', q: 'He ___ reply to your email, but it went to spam.', options: ['did', 'does', 'was'], answer: 0, explain: 'Pasado: did.' },
    { type: 'mc', q: 'En "She DOES work hard", la palabra que lleva más acento es…', options: ['does', 'she', 'hard'], answer: 0, explain: 'El auxiliar enfático.' },
    { type: 'mc', q: '¿Cuál NO es correcta?', options: ['I do can swim.', 'I can swim!', 'I do swim every day.'], answer: 0, explain: 'Con modales no se usa do.' },
    { type: 'listen', say: 'I do appreciate your help.', options: ['I do appreciate your help.', 'I do appreciate your health.', "I don't appreciate your help."], answer: 0, explain: 'do appreciate.' },
    { type: 'fill', q: 'I ___ apologize for the delay. (formal, presente)', answers: ['do'], explain: 'I do apologize.' },
    { type: 'fill', q: 'The hotel was old. It did ___ a great view, though.', answers: ['have'], explain: 'did + have.' },
    { type: 'fix', q: 'Corrige: "She does speaks English very well."', answers: ['She does speak English very well.'], explain: 'does + base.' },
    { type: 'translate', dir: 'es-en', q: 'Sí te lo recordé ayer.', answers: ['I did remind you yesterday', 'I did tell you yesterday', 'I did remind you about it yesterday'], explain: 'did + base.' },
    { type: 'order', words: ['do', 'I', 'your', 'like', 'haircut'], answer: 'I do like your haircut', explain: 'do enfático.' }
  ],
  summary: {
    rules: ['do/does/did + verbo base en afirmativas, con acento.', 'Usos: contradecir, contrastar, insistir, invitar con cortesía.', 'Con be y modales, el énfasis va en el propio verbo.'],
    avoid: ['does works / did called.', 'do con be o modales.', 'Pronunciarlo débil: se pierde el énfasis.'],
    remember: 'I DID call you! = ¡Sí te llamé!'
  },
  sources: [
    { name: 'Wikipedia — Do-support', url: 'https://en.wikipedia.org/wiki/Do-support' }
  ],
  verification: 'Uso enfático de do en afirmativas («I did shut the fridge») revisado con el artículo Do-support. Los usos de imperativo cortés (Do sit down) y de contraste siguen gramáticas de aprendizaje y no se contrastaron con esa fuente. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
