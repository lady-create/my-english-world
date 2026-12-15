export default {
  id: 'A2-015',
  objective: 'Usar used to + verbo para hablar de hábitos y estados del pasado que ya no son ciertos, en afirmativa, negativa (didn\'t use to) y preguntas (Did you use to…?).',
  learn: ['used to + verbo base = solía / antes + imperfecto.', 'Negativa: didn\'t use to (sin d).', 'Pregunta: Did you use to…?', 'Pronunciación: /ˈjustə/, con s sorda.'],
  realLife: 'Para hablar de tu infancia o de cómo cambió tu vida: "I used to live in Piura. I didn\'t use to like vegetables."',
  prereq: ['A2-014 Telling a Story'],
  sections: [
    { type: 'grammar', title: '1. Forma y significado', html: `
<p><b>used to + verbo base</b> = algo que era cierto o pasaba habitualmente en el pasado, <b>pero ya no</b>.</p>
<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>I <b>used to play</b> the piano.</td><td>I <b>didn't use to like</b> coffee.</td><td><b>Did</b> you <b>use to</b> live here?</td></tr></table>
<p>Equivale a "solía…" o a "antes + imperfecto": <i>I used to live in Cusco</i> = Antes vivía en Cusco (ya no).</p>
<p><b>Solo existe en pasado.</b> Para hábitos actuales usa el presente simple con usually: <i>I usually walk to work</i> (no "I use to walk").</p>` },
    { type: 'grammar', title: '2. La ortografía: used / use', html: `
<ul><li>Afirmativa: <b>used</b> to (con d).</li>
<li>Negativa y pregunta, con did: <b>use</b> to (sin d), porque did ya marca el pasado: <i>didn't use to, Did you use to…?</i></li></ul>
<p class="muted">En textos reales verás a veces "didn't used to"; la forma que recomiendan las gramáticas para aprender es "didn't use to".</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'used to', es: 'solía, antes (+ imperfecto)', sounds: 'IÚS-ta', ipa: 'ˈjustə', ex: 'I used to have long hair.', exEs: 'Antes tenía el pelo largo.', notes: 's sorda /s/, no /z/. La d no suena.' },
      { en: "didn't use to", es: 'antes no…', sounds: 'DÍ-dent IÚS-ta', ipa: 'ˈdɪdənt ˈjustə', ex: "I didn't use to like fish.", exEs: 'Antes no me gustaba el pescado.', notes: '' },
      { en: 'when I was a kid', es: 'cuando era niño/a', sounds: 'uen ai uas a KID', ipa: 'wɛn aɪ wəz ə ˈkɪd', ex: 'When I was a kid, I used to play outside.', exEs: 'De niña, jugaba afuera.', notes: 'kid: informal.' },
      { en: 'anymore', es: 'ya no (en negativa)', sounds: 'e-ni-MÓR', ipa: 'ˌɛniˈmɔr', ex: "I don't play the piano anymore.", exEs: 'Ya no toco el piano.', notes: 'RU: any more.' },
      { en: 'still', es: 'todavía, aún', sounds: 'stil', ipa: 'stɪl', ex: 'I still live with my parents.', exEs: 'Todavía vivo con mis padres.', notes: '' }
    ] },
    { type: 'pron', title: '4. Escucha y repite', html: '<p>used to suena casi como una sola palabra: /ˈjustə/.</p>', items: [{ en: 'I used to live here.', ipa: 'aɪ ˈjustə ˈlɪv ˌhɪr' }, { en: 'Did you use to play?', ipa: 'dɪd jə ˈjustə ˈpleɪ' }, { en: 'She used to work there.', ipa: 'ʃi ˈjustə ˈwərk ˌðɛr' }] },
    { type: 'secrets', items: [
      { t: 'used to ≠ be used to', d: '"I am used to the cold" significa "estoy acostumbrado al frío". Es otra estructura (be used to + sustantivo / -ing) que verás en B1.' },
      { t: 'Contraste perfecto', d: 'Combina used to con anymore y now: I used to eat meat, but I don\'t anymore. Now I\'m vegetarian.' }
    ] },
    { type: 'dialogue', title: '5. Fotos viejas', lines: [
      { who: 'Mia', en: 'Is that you in the photo? You used to have curly hair!', es: '¿Eres tú en la foto? ¡Antes tenías el pelo rizado!' },
      { who: 'Jordan', en: 'Yes! And I used to wear glasses.', es: '¡Sí! Y antes usaba lentes.' },
      { who: 'Mia', en: 'Did you use to live in that house?', es: '¿Antes vivías en esa casa?' },
      { who: 'Jordan', en: "Yes, but we don't live there anymore.", es: 'Sí, pero ya no vivimos ahí.' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'I ___ (live) in Trujillo. Now I live in Lima.', answers: ['used to live'], explain: 'used to + verbo.' },
    { type: 'fill', q: 'She ___ (not / like) coffee, but now she loves it.', answers: ["didn't use to like", 'did not use to like'], explain: "didn't use to." },
    { type: 'fill', q: 'Did you ___ to play soccer?', answers: ['use'], explain: 'Sin d con did.' },
    { type: 'mc', q: 'Hábito actual:', options: ['I use to walk to work.', 'I usually walk to work.'], answer: 1, explain: 'used to solo en pasado.' },
    { type: 'mc', q: '"used to" suena…', options: ['/ˈjustə/', '/ˈjuzd tu/'], answer: 0, explain: 's sorda.' },
    { type: 'translate', dir: 'es-en', q: 'Antes tenía un perro.', answers: ['I used to have a dog'], explain: 'used to have.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I didn't used to smoke.", "I didn't use to smoke."], answer: 1, explain: 'Forma recomendada.' },
    { type: 'mc', q: '"I used to play tennis" significa…', options: ['Juego tenis ahora.', 'Antes jugaba tenis (ya no).'], answer: 1, explain: 'Ya no.' },
    { type: 'mc', q: 'Pregunta correcta:', options: ['Did you used to live here?', 'Did you use to live here?', 'Used you to live here?'], answer: 1, explain: 'Did + use to.' },
    { type: 'mc', q: '"Ya no como carne" →', options: ["I don't eat meat anymore.", "I don't eat meat still."], answer: 0, explain: 'anymore.' },
    { type: 'fill', q: 'We ___ to go to the beach every summer.', answers: ['used'], explain: 'used to.' },
    { type: 'fill', q: 'I ___ live with my parents. (todavía)', answers: ['still'], explain: 'still.' },
    { type: 'fix', q: 'Corrige: "I use to have long hair when I was a child."', answers: ['I used to have long hair when I was a child'], explain: 'used.' },
    { type: 'fix', q: 'Corrige: "Now I use to get up at 6."', answers: ['Now I usually get up at 6', 'Now I get up at 6'], explain: 'Presente: usually.' },
    { type: 'order', words: ['use', 'Did', 'to', 'you', 'swim'], answer: 'Did you use to swim', explain: 'Did + S + use to + V.' },
    { type: 'translate', dir: 'es-en', q: 'Antes no me gustaban las verduras.', answers: ["I didn't use to like vegetables", 'I did not use to like vegetables'], explain: "didn't use to." }
  ],
  summary: { rules: ['used to + verbo: hábito/estado pasado que ya no es cierto.', "Negativa: didn't use to. Pregunta: Did … use to?", 'Solo pasado.'], avoid: ['I use to (presente).', "didn't used to (para aprender)."], remember: 'Suena /ˈjustə/.' },
  sources: [
    { name: 'British Council LearnEnglish Teens — Used to', url: 'https://learnenglishteens.britishcouncil.org/grammar/b1-b2-grammar/used' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Significado, negativa (didn\'t use to), preguntas (Did you use to…?) y "solo en pasado" contrastados con British Council. La pronunciación /ˈjustə/ y la nota sobre "didn\'t used to" en textos reales no se contrastaron con una entrada concreta en esta sesión.'
};
