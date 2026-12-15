export default {
  id: 'A2-054',
  objective: 'Expresar exceso y suficiencia con too + adjetivo, too much / too many + sustantivo, adjetivo + enough y enough + sustantivo, y diferenciar too de very.',
  learn: ['too + adjetivo = demasiado (problema).', 'too much (incontable) / too many (contable).', 'adjetivo + enough: old enough.', 'enough + sustantivo: enough money.', 'very ≠ too.'],
  realLife: '"It\'s too expensive", "I don\'t have enough time", "Are you old enough to drive?": para quejarte, explicar problemas y rechazar.',
  prereq: ['A2-053 Something, Anyone, Nobody'],
  sections: [
    { type: 'grammar', title: '1. too', html: `
<ul><li><b>too + adjetivo/adverbio</b>: This coffee is <b>too hot</b>. (No puedo beberlo.) / You're driving <b>too fast</b>.</li>
<li><b>too much + incontable</b>: There's <b>too much</b> sugar in this.</li>
<li><b>too many + contable plural</b>: There are <b>too many</b> people here.</li>
<li><b>too … to + verbo</b>: It's <b>too cold to</b> swim.</li></ul>
<p><b>very ≠ too:</b> <i>It's very expensive</i> (muy caro, pero quizá lo compro). <i>It's too expensive</i> (demasiado caro: no lo compro).</p>` },
    { type: 'grammar', title: '2. enough', html: `
<ul><li><b>adjetivo + enough</b> (después): Are you <b>old enough</b>? / It isn't <b>big enough</b>.</li>
<li><b>enough + sustantivo</b> (antes): We have <b>enough chairs</b>. / I don't have <b>enough time</b>.</li>
<li><b>enough … to + verbo</b>: She's <b>old enough to</b> drive.</li></ul>
<p>Truco: enough va <b>después</b> del adjetivo y <b>antes</b> del sustantivo.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'too', es: 'demasiado', sounds: 'tuu', ipa: 'tu', ex: "It's too late.", exEs: 'Es demasiado tarde.', notes: 'Suena como two y to (fuerte).' },
      { en: 'enough', es: 'suficiente, bastante', sounds: 'i-NÁF', ipa: 'ɪˈnʌf', ex: "That's enough!", exEs: '¡Ya basta!', notes: 'gh = /f/.' },
      { en: 'too much', es: 'demasiado (incontable)', sounds: 'tuu MACH', ipa: 'ˌtu ˈmʌtʃ', ex: 'You work too much.', exEs: 'Trabajas demasiado.', notes: '' },
      { en: 'too many', es: 'demasiados/as', sounds: 'tuu MÉ-ni', ipa: 'ˌtu ˈmɛni', ex: 'too many cars', exEs: 'demasiados autos', notes: '' },
      { en: 'crowded', es: 'abarrotado, lleno', sounds: 'KRÁU-ded', ipa: 'ˈkraʊdəd', ex: 'The bus is too crowded.', exEs: 'El bus está demasiado lleno.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'too también es "también"', d: '"Me too" / "I like it too" → too = también (al final). "Too expensive" → too = demasiado (antes de adjetivo).' },
      { t: 'too no es un halago', d: 'Si dices "You\'re too beautiful", suena a que eso es un problema. Para un cumplido: "You\'re very beautiful" / "You\'re so beautiful".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I can't drink it. It's ___ hot.", options: ['very', 'too'], answer: 1, explain: 'Problema → too.' },
    { type: 'mc', q: 'There are ___ people on the bus.', options: ['too much', 'too many'], answer: 1, explain: 'Contable.' },
    { type: 'mc', q: 'There is ___ salt in the soup.', options: ['too much', 'too many'], answer: 0, explain: 'Incontable.' },
    { type: 'fill', q: "He isn't old ___ to drive.", answers: ['enough'], explain: 'adj + enough.' },
    { type: 'order', words: ["don't", 'enough', 'I', 'time', 'have'], answer: "I don't have enough time", explain: 'enough + sustantivo.' },
    { type: 'translate', dir: 'es-en', q: 'Es demasiado caro.', answers: ["It's too expensive", 'It is too expensive'], explain: 'too.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ["It isn't enough big.", "It isn't big enough."], answer: 1, explain: 'adj + enough.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['We have enough chairs.', 'We have chairs enough.'], answer: 0, explain: 'enough + sustantivo.' },
    { type: 'mc', q: 'Cumplido natural:', options: ['You look too nice.', 'You look very nice.'], answer: 1, explain: 'very.' },
    { type: 'mc', q: '"It\'s too cold to swim" significa…', options: ['Hace demasiado frío para nadar.', 'Hace frío y también nadamos.'], answer: 0, explain: 'too … to.' },
    { type: 'fill', q: 'You eat ___ much sugar. (demasiado)', answers: ['too'], explain: 'too much.' },
    { type: 'fill', q: "Is the room ___ for five people? (bastante grande)", answers: ['big enough', 'large enough'], explain: 'big enough.' },
    { type: 'fill', q: "That's ___! Stop! (basta)", answers: ['enough'], explain: "That's enough!" },
    { type: 'fix', q: 'Corrige: "There are too much cars."', answers: ['There are too many cars'], explain: 'too many.' },
    { type: 'listen', say: "I don't have enough money.", options: ["I don't have enough money.", "I don't have any money."], answer: 0, explain: 'enough.' },
    { type: 'translate', dir: 'es-en', q: 'No tenemos suficiente tiempo.', answers: ["We don't have enough time", 'We do not have enough time', "We haven't got enough time"], explain: 'enough time.' }
  ],
  summary: { rules: ['too + adj; too much + incontable; too many + contable.', 'adj + enough; enough + sustantivo.'], avoid: ['enough big', 'too = muy (como halago).'], remember: 'very = muy; too = demasiado (problema).' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Reglas de too y enough de uso estándar; no se contrastaron con una gramática concreta en esta sesión. La nota sobre "too" como halago describe un uso general (en el habla informal a veces se oye con sentido positivo). IPA según la clave de Oxford.'
};
