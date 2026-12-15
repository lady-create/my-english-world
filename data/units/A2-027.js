export default {
  id: 'A2-027',
  objective: 'Usar expresiones de tiempo futuro: tomorrow, next…, in + periodo, this…, soon, later, the day after tomorrow, y oraciones con when/after/before + presente para el futuro.',
  learn: ['next week / month / year (sin the).', 'in two days = dentro de dos días.', 'this weekend, tonight, soon, later.', 'When I get home, I\'ll call you (presente tras when).'],
  realLife: 'Para concertar fechas: "I\'ll send it in two days", "See you next week", "When I arrive, I\'ll text you".',
  prereq: ['A2-026 Will or Going To?'],
  sections: [
    { type: 'grammar', title: '1. Las expresiones', html: `
<table><tr><th>Inglés</th><th>Español</th></tr>
<tr><td><b>tomorrow</b> (morning / afternoon / night)</td><td>mañana (por la mañana…)</td></tr>
<tr><td><b>the day after tomorrow</b></td><td>pasado mañana</td></tr>
<tr><td><b>next</b> week / month / year / Monday</td><td>la próxima semana…</td></tr>
<tr><td><b>this</b> weekend / evening / Friday</td><td>este fin de semana…</td></tr>
<tr><td><b>in</b> two days / an hour / a few minutes</td><td>dentro de dos días…</td></tr>
<tr><td><b>soon</b> / <b>later</b> / <b>one day</b></td><td>pronto / luego / algún día</td></tr></table>
<p><b>in + periodo</b> = dentro de (desde ahora). ¡No confundas con <b>ago</b> (hace, pasado)!</p>` },
    { type: 'grammar', title: '2. when / after / before / as soon as + presente', html: `
<p>Después de <b>when, after, before, as soon as, until</b> hablando del futuro, el inglés usa <b>presente</b>, no will:</p>
<ul><li><b>When</b> I <b>get</b> home, I'll call you. (✗ When I will get home)</li>
<li>I'll wait <b>until</b> you <b>arrive</b>.</li>
<li><b>As soon as</b> she <b>finishes</b>, we'll leave.</li></ul>
<p>El español usa subjuntivo aquí ("cuando llegue"); el inglés, presente simple.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'the day after tomorrow', es: 'pasado mañana', sounds: 'de dei ÆF-ter tu-MÁ-rou', ipa: 'ðə ˈdeɪ ˌæftər təˈmɑroʊ', ex: "I'm leaving the day after tomorrow.", exEs: 'Me voy pasado mañana.', notes: '' },
      { en: 'next week', es: 'la próxima semana', sounds: 'nekst UIIK', ipa: 'ˌnɛkst ˈwik', ex: 'See you next week!', exEs: '¡Nos vemos la próxima semana!', notes: 'Sin the.' },
      { en: 'in two days', es: 'dentro de dos días', sounds: 'in tu DEIZ', ipa: 'ɪn ˈtu ˈdeɪz', ex: "I'll finish in two days.", exEs: 'Terminaré dentro de dos días.', notes: '' },
      { en: 'soon', es: 'pronto', sounds: 'suun', ipa: 'sun', ex: 'See you soon!', exEs: '¡Hasta pronto!', notes: '' },
      { en: 'until', es: 'hasta (que)', sounds: 'an-TÍL', ipa: 'ənˈtɪl', ex: "I'll wait until you come.", exEs: 'Esperaré hasta que vengas.', notes: '' },
      { en: 'one day', es: 'algún día', sounds: 'uan DEI', ipa: 'ˌwʌn ˈdeɪ', ex: "One day I'll visit Japan.", exEs: 'Algún día visitaré Japón.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"Cuando llegue" = when I arrive', d: 'El subjuntivo español tras "cuando" se traduce con presente simple. Esta es una de las reglas que más ayuda a sonar natural.' },
      { t: 'in vs after', d: '"in two days" = dentro de dos días (contado desde ahora). "after two days" = después de dos días (contado desde otro momento, a menudo en relatos).' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Dentro de una hora →', options: ['in an hour', 'an hour ago', 'after an hour (desde ahora)'], answer: 0, explain: 'in + periodo.' },
    { type: 'mc', q: 'Pasado mañana →', options: ['the day after tomorrow', 'after tomorrow day'], answer: 0, explain: '' },
    { type: 'mc', q: 'When I ___ home, I\'ll call you.', options: ['get', 'will get'], answer: 0, explain: 'Presente tras when.' },
    { type: 'fill', q: "See you ___ week! (próxima)", answers: ['next'], explain: 'next week.' },
    { type: 'fill', q: "I'll wait ___ you arrive. (hasta que)", answers: ['until', 'till'], explain: 'until.' },
    { type: 'translate', dir: 'es-en', q: 'Algún día viviré en la playa.', answers: ["One day I'll live at the beach", 'One day I will live at the beach', "One day I'll live by the beach", "Someday I'll live at the beach", "One day I'll live on the beach"], explain: 'One day + will.' }
  ],
  test: [
    { type: 'mc', q: '"La próxima semana" →', options: ['the next week', 'next week'], answer: 1, explain: 'Sin the.' },
    { type: 'mc', q: '"I\'ll be back ___ ten minutes."', options: ['in', 'after', 'ago'], answer: 0, explain: 'in.' },
    { type: 'mc', q: 'As soon as she ___, we\'ll start.', options: ['arrives', 'will arrive'], answer: 0, explain: 'Presente.' },
    { type: 'mc', q: '"Hace dos días" vs "dentro de dos días":', options: ['two days ago / in two days', 'in two days / two days ago'], answer: 0, explain: 'ago = pasado; in = futuro.' },
    { type: 'fill', q: "I'm busy now. I'll call you ___. (luego)", answers: ['later'], explain: 'later.' },
    { type: 'fill', q: 'We\'re going camping ___ weekend. (este)', answers: ['this'], explain: 'this weekend.' },
    { type: 'fix', q: 'Corrige: "When I will finish, I\'ll tell you."', answers: ["When I finish, I'll tell you", 'When I finish, I will tell you', "When I finish I'll tell you"], explain: 'Presente tras when.' },
    { type: 'fix', q: 'Corrige: "See you in the next Monday."', answers: ['See you next Monday', 'See you on Monday'], explain: 'next Monday.' },
    { type: 'order', words: ['call', "I'll", 'when', 'arrive', 'I', 'you'], answer: "I'll call you when I arrive", explain: 'will + when + presente.' },
    { type: 'translate', dir: 'es-en', q: 'Cuando llegue, te escribo.', answers: ["When I arrive, I'll text you", "When I get there, I'll text you", "When I arrive, I'll write to you", "When I arrive I'll text you", "When I get there I'll text you", 'When I arrive, I will text you'], explain: 'when + presente.' }
  ],
  summary: { rules: ['next / this + periodo.', 'in + periodo = dentro de.', 'when/after/before/as soon as/until + presente.'], avoid: ['the next week (= la próxima semana).', 'When I will…'], remember: '"Cuando llegue" = when I arrive.' },
  sources: [
    { name: 'British Council LearnEnglish — Talking about the future', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'La regla "in time clauses with words like when, after, until we often use present tense forms to talk about the future" está contrastada con British Council. Las expresiones de tiempo son de uso estándar. IPA según la clave de Oxford.'
};
