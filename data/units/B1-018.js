export default {
  id: 'B1-018',
  objective: 'Expresar grados de certeza sobre el futuro con definitely, certainly, probably, possibly, likely/unlikely y la posición correcta de cada palabra.',
  learn: [
    'Adverbios: definitely, certainly, probably van después de will y antes de won\'t: She\'ll probably come. She probably won\'t come.',
    'Adjetivos: likely / unlikely con be: It\'s likely to rain. He\'s unlikely to win. It\'s likely that…',
    'Escala: definitely / certainly (100%) → probably / likely (70%) → possibly / might (40%) → unlikely / probably won\'t (20%) → definitely won\'t (0%).',
    'Perhaps / maybe van al inicio: Maybe I\'ll stay at home.'
  ],
  realLife: 'Para dar respuestas honestas cuando no estás segura ("I\'ll probably be late"), hacer predicciones en reuniones y evitar prometer lo que no sabes.',
  prereq: ['B1-015 Future Forms Review', 'A2-044 May and Might', 'A2-021 Will: Predictions'],
  sections: [
    { type: 'grammar', title: '1. La escala de certeza', html: `
<table class="t"><tr><th>Certeza</th><th>Ejemplo</th></tr>
<tr><td>100%</td><td><i>I'll <b>definitely</b> be there. / It will <b>certainly</b> be popular.</i></td></tr>
<tr><td>~70%</td><td><i>She'll <b>probably</b> call tonight. / It's <b>likely</b> to rain.</i></td></tr>
<tr><td>~50%</td><td><i><b>Maybe</b> / <b>Perhaps</b> I'll go. / I <b>might</b> go. / I'll <b>possibly</b> go.</i></td></tr>
<tr><td>~20%</td><td><i>He <b>probably won't</b> come. / He's <b>unlikely</b> to come.</i></td></tr>
<tr><td>0%</td><td><i>I <b>definitely won't</b> forget.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Posición', html: `
<div class="card inner"><p><b>Afirmativa</b>: will + adverbio + verbo → <i>I'll <b>probably</b> be late.</i></p>
<p><b>Negativa</b>: adverbio + won't + verbo → <i>I <b>probably won't</b> be late.</i> (✗ <i>I won't probably</i>)</p>
<p>Lo mismo con <i>definitely</i> y <i>certainly</i>: <i>We'll <b>definitely</b> win. / We <b>definitely won't</b> lose.</i></p></div>
<div class="card inner"><p><b>likely / unlikely</b> son adjetivos:</p>
<p><i>It <b>is likely to</b> be expensive.</i> · <i>She <b>is unlikely to</b> agree.</i> · <i><b>It's likely that</b> prices will go up.</i></p>
<p>⚠️ ✗ <i>She will likely to come.</i> → ✓ <i>She is likely to come.</i> (En inglés americano también se oye <i>She will likely come</i>, sin <i>to</i>.)</p></div>
<p><b>Maybe / Perhaps</b> van al principio: <i><b>Maybe</b> it'll snow.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'definitely', es: 'definitivamente, sin duda', sounds: 'DÉ-fi-nit-li', ipa: 'ˈdɛfənətli', ex: "I'll definitely be there.", exEs: 'Sin duda estaré ahí.', notes: '' },
      { en: 'certainly', es: 'seguramente, con certeza', sounds: 'SÉR-ten-li', ipa: 'ˈsərtnli', ex: "It will certainly be busy.", exEs: 'Con certeza estará lleno.', notes: '' },
      { en: 'probably', es: 'probablemente', sounds: 'PRÓ-ba-bli', ipa: 'ˈprɑbəbli', ex: "She'll probably call tonight.", exEs: 'Probablemente llamará esta noche.', notes: '' },
      { en: 'possibly', es: 'posiblemente', sounds: 'PÓ-si-bli', ipa: 'ˈpɑsəbli', ex: "We'll possibly move next year.", exEs: 'Posiblemente nos mudemos el año que viene.', notes: '' },
      { en: 'likely', es: 'probable', sounds: 'LÁIK-li', ipa: 'ˈlaɪkli', ex: "It's likely to rain.", exEs: 'Es probable que llueva.', notes: 'Adjetivo.' },
      { en: 'unlikely', es: 'poco probable', sounds: 'an-LÁIK-li', ipa: 'ʌnˈlaɪkli', ex: "He's unlikely to win.", exEs: 'Es poco probable que gane.', notes: '' },
      { en: 'perhaps', es: 'quizás', sounds: 'per-JÆPS', ipa: 'pərˈhæps', ex: "Perhaps we'll meet again.", exEs: 'Quizás nos volvamos a ver.', notes: 'Algo más formal que maybe.' },
      { en: 'chance', es: 'posibilidad', sounds: 'CHÆNS', ipa: 'ˈtʃæns', ex: "There's a good chance it'll rain.", exEs: 'Hay bastante probabilidad de que llueva.', notes: '' },
      { en: 'go up', es: 'subir (precios)', sounds: 'gou ÁP', ipa: 'ˌɡoʊ ˈʌp', ex: "Prices will probably go up.", exEs: 'Probablemente los precios subirán.', notes: '' },
      { en: 'agree', es: 'estar de acuerdo, aceptar', sounds: 'a-GRÍI', ipa: 'əˈɡri', ex: "She's unlikely to agree.", exEs: 'Es poco probable que acepte.', notes: '' },
      { en: 'for sure', es: 'seguro', sounds: 'for SHÚR', ipa: 'fər ˈʃʊr', ex: "I'll be there for sure.", exEs: 'Seguro estaré ahí.', notes: 'Informal.' },
      { en: 'no way', es: 'ni hablar, de ninguna manera', sounds: 'nou UÉI', ipa: 'ˈnoʊ ˈweɪ', ex: 'Will he apologize? — No way!', exEs: '¿Pedirá disculpas? — ¡Ni de broma!', notes: 'Informal.' }
    ] },
    { type: 'pron', title: '4. Palabras que se acortan', html: `<p>En el habla rápida, <b>probably</b> suele sonar "PRÓB-li" /ˈprɑbli/ y <b>definitely</b> "DÉF-nit-li" /ˈdɛfnətli/. El acento siempre está en la primera sílaba.</p>`,
      items: [{ en: "I'll probably be late.", ipa: 'aɪl ˈprɑbəbli bi ˈleɪt' }, { en: "I definitely won't forget.", ipa: 'aɪ ˈdɛfənətli ˈwoʊnt fərˈɡɛt' }, { en: "It's unlikely to rain.", ipa: 'ɪts ʌnˈlaɪkli tə ˈreɪn' }, { en: 'certainly', ipa: 'ˈsərtnli' }] },
    { type: 'secrets', items: [
      { t: 'Honestidad profesional', d: '"I\'ll probably have it ready by Friday" es más profesional que prometer "I\'ll have it ready" si no estás segura.' },
      { t: 'Likely = probable, no "like"', d: 'Likely no tiene nada que ver con gustar. "It\'s likely" = es probable.' },
      { t: 'Ortografía difícil', d: 'Definitely se escribe con -ite- (de "finite"). Un error muy común en nativos es "definately".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planes inciertos', lines: [
      { who: 'Friend', en: 'Are you coming to the party on Saturday?', es: '¿Vienes a la fiesta el sábado?' },
      { who: 'You', en: "I'll probably come, but I'll definitely be late. I'm working until eight.", es: 'Probablemente vaya, pero seguro llegaré tarde. Trabajo hasta las ocho.' },
      { who: 'Friend', en: 'Is Marcos coming?', es: '¿Viene Marcos?' },
      { who: 'You', en: "He's unlikely to come. He has an exam on Monday.", es: 'Es poco probable que venga. Tiene un examen el lunes.' },
      { who: 'Friend', en: "And the weather? It's an outdoor party.", es: '¿Y el clima? Es una fiesta al aire libre.' },
      { who: 'You', en: "There's a good chance it'll rain. Maybe you should rent a tent!", es: 'Hay bastante probabilidad de lluvia. ¡Quizás deberías alquilar un toldo!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Posición correcta:', options: ["I'll probably be late.", "I probably'll be late.", "I'll be probably late."], answer: 0, explain: 'will + adverbio + verbo.' },
    { type: 'mc', q: 'Negativa correcta:', options: ["She probably won't come.", "She won't probably come."], answer: 0, explain: 'adverbio + won\'t.' },
    { type: 'mc', q: 'It ___ to rain this afternoon.', options: ['is likely', 'will likely to', 'likely'], answer: 0, explain: 'be likely to.' },
    { type: 'fill', q: "He's ___ to win. (poco probable)", answers: ['unlikely'], explain: 'unlikely.' },
    { type: 'fill', q: "There's a good ___ it'll rain.", answers: ['chance'], explain: 'chance.' },
    { type: 'fill', q: "I'll ___ be there. (sin duda)", answers: ['definitely', 'certainly'], explain: '100%.' },
    { type: 'match', pairs: [['perhaps', 'quizás'], ['for sure', 'seguro'], ['go up', 'subir'], ['no way', 'ni hablar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I won\'t definitely forget your birthday."', answers: ["I definitely won't forget your birthday.", 'I definitely will not forget your birthday.', "I definitely won't forget your birthday"], explain: 'definitely antes de won\'t.' },
    { type: 'translate', dir: 'es-en', q: 'Probablemente los precios subirán.', answers: ['Prices will probably go up', 'Prices are likely to go up', 'Prices will probably rise'], explain: 'will probably.' },
    { type: 'speak', say: "I'll probably come, but I'll definitely be late.", es: 'Responde a una invitación con dos niveles de certeza.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál expresa MENOS certeza?', options: ["He's unlikely to come.", "He'll probably come.", "He'll definitely come."], answer: 0, explain: 'unlikely ≈ 20%.' },
    { type: 'mc', q: '___ it\'ll snow tomorrow.', options: ['Maybe', 'Likely', 'Probably to'], answer: 0, explain: 'Maybe al inicio.' },
    { type: 'mc', q: "It's likely ___ prices will go up.", options: ['that', 'to'], answer: 0, explain: 'likely that + oración.' },
    { type: 'mc', q: "She's unlikely ___ .", options: ['to agree', 'agree', 'agreeing'], answer: 0, explain: 'unlikely to + verbo.' },
    { type: 'listen', say: "She'll probably call tonight.", options: ["She'll probably call tonight.", "She'll possibly call tonight.", 'She probably called tonight.'], answer: 0, explain: 'probably / will.' },
    { type: 'fill', q: "It will ___ be busy. (con certeza, empieza con c)", answers: ['certainly'], explain: 'certainly.' },
    { type: 'fill', q: "___ we'll meet again. (quizás, formal)", answers: ['Perhaps'], explain: 'perhaps.' },
    { type: 'fix', q: 'Corrige: "She will likely to come."', answers: ['She is likely to come.', "She's likely to come.", 'She will likely come.', 'She is likely to come'], explain: 'be likely to.' },
    { type: 'translate', dir: 'es-en', q: 'Es poco probable que gane.', answers: ["He's unlikely to win", 'He is unlikely to win', "She's unlikely to win", 'She is unlikely to win', "It's unlikely that he will win", "He probably won't win"], explain: 'unlikely to.' },
    { type: 'order', words: ['probably', "I'll", 'late', 'be'], answer: "I'll probably be late", explain: 'will + adverbio + verbo.' }
  ],
  summary: {
    rules: ['will + definitely/probably + verbo.', 'definitely/probably + won\'t.', 'be (un)likely to / It\'s likely that.', 'Maybe / Perhaps al inicio.'],
    avoid: ['"I won\'t probably".', '"will likely to".'],
    remember: 'Probably antes de won\'t, después de will.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — likely', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/likely_1' },
    { name: 'Oxford Learner\'s Dictionaries — probably', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/probably' },
    { name: 'Oxford Learner\'s Dictionaries — definitely', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/definitely' }
  ],
  verification: 'Patrones de likely (be likely to / that; uso americano will likely + verbo) y posición de probably/definitely revisados con las entradas del diccionario Oxford para estudiantes. Porcentajes de la escala son orientativos. Transcripciones pendientes de contraste entrada por entrada.'
};
