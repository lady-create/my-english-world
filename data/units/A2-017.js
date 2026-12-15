export default {
  id: 'A2-017',
  objective: 'Enlazar hechos pasados en oraciones más largas con because, so, but, when, after, before y as soon as, para relatar causas, consecuencias y orden.',
  learn: ['because (causa) vs so (consecuencia).', 'but (contraste).', 'after / before / when / as soon as + oración.', 'Cómo convertir dos oraciones cortas en una.'],
  realLife: 'Con conectores tus relatos suenan naturales y maduros: "I missed the bus because I woke up late, so I took a taxi."',
  prereq: ['A2-016 Reading: A Biography'],
  sections: [
    { type: 'grammar', title: '1. Causa, consecuencia y contraste', html: `
<table><tr><th>Conector</th><th>Función</th><th>Ejemplo</th></tr>
<tr><td><b>because</b></td><td>causa (porque)</td><td>I was late <b>because</b> I missed the bus.</td></tr>
<tr><td><b>so</b></td><td>consecuencia (así que)</td><td>I missed the bus, <b>so</b> I was late.</td></tr>
<tr><td><b>but</b></td><td>contraste (pero)</td><td>It was cold, <b>but</b> we went to the beach.</td></tr></table>
<p>Fíjate: <b>because</b> va con la causa; <b>so</b> va con el resultado. Se suele poner coma antes de so y but.</p>` },
    { type: 'grammar', title: '2. Conectores de tiempo + oración', html: `
<ul><li><b>when</b>: <i>When I got home, I made dinner.</i></li>
<li><b>after</b>: <i>After we ate, we went for a walk.</i></li>
<li><b>before</b>: <i>I called my mom before I left.</i></li>
<li><b>as soon as</b> (en cuanto): <i>As soon as she arrived, it started to rain.</i></li></ul>
<p>Si el conector de tiempo va al principio, coma después de esa parte.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'because', es: 'porque', sounds: 'bi-KÓS', ipa: 'bɪˈkɔz', ex: 'I stayed home because I was sick.', exEs: 'Me quedé en casa porque estaba enferma.', notes: 'En habla rápida: "cause" /kəz/.' },
      { en: 'so', es: 'así que, por eso', sounds: 'sou', ipa: 'soʊ', ex: 'It was late, so I took a taxi.', exEs: 'Era tarde, así que tomé un taxi.', notes: '' },
      { en: 'as soon as', es: 'en cuanto, tan pronto como', sounds: 'æz SUUN æz', ipa: 'əz ˈsun əz', ex: 'As soon as I saw her, I smiled.', exEs: 'En cuanto la vi, sonreí.', notes: '' },
      { en: 'miss (the bus)', es: 'perder (el bus)', sounds: 'mis', ipa: 'mɪs', ex: 'I missed the bus.', exEs: 'Perdí el bus.', notes: 'También "extrañar".' },
      { en: 'wake up → woke up', es: 'despertarse → me desperté', sounds: 'uouk AP', ipa: 'ˌwoʊk ˈʌp', ex: 'I woke up late.', exEs: 'Me desperté tarde.', notes: 'Irregular.' }
    ] },
    { type: 'secrets', items: [
      { t: 'No empieces con "Because" solo', d: 'En escritura formal evita oraciones como "Because I was tired." aisladas: necesitan otra parte (I went to bed because I was tired).' },
      { t: 'De dos a una', d: 'I was tired. I went to bed. → I was tired, so I went to bed. / I went to bed because I was tired. Practica este cambio con tus propias frases.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I was hungry, ___ I made a sandwich.', options: ['because', 'so', 'but'], answer: 1, explain: 'Consecuencia.' },
    { type: 'mc', q: 'I made a sandwich ___ I was hungry.', options: ['because', 'so', 'but'], answer: 0, explain: 'Causa.' },
    { type: 'mc', q: 'It was expensive, ___ I bought it.', options: ['so', 'but', 'because'], answer: 1, explain: 'Contraste.' },
    { type: 'fill', q: '___ I got home, I took a shower. (en cuanto)', answers: ['As soon as'], explain: 'As soon as.' },
    { type: 'fill', q: 'I locked the door ___ I left. (antes de que)', answers: ['before'], explain: 'before.' },
    { type: 'translate', dir: 'es-en', q: 'Perdí el bus, así que llegué tarde.', answers: ['I missed the bus, so I was late', 'I missed the bus so I was late', 'I missed the bus, so I arrived late', 'I missed the bus so I arrived late'], explain: 'so.' }
  ],
  test: [
    { type: 'mc', q: 'She didn\'t go to work ___ she was sick.', options: ['so', 'because', 'but'], answer: 1, explain: 'Causa.' },
    { type: 'mc', q: 'It was raining, ___ we stayed home.', options: ['so', 'because', 'but'], answer: 0, explain: 'Consecuencia.' },
    { type: 'mc', q: 'We were tired, ___ we finished the project.', options: ['so', 'because', 'but'], answer: 2, explain: 'Contraste.' },
    { type: 'mc', q: '"En cuanto" →', options: ['as soon as', 'as long as', 'so soon'], answer: 0, explain: 'as soon as.' },
    { type: 'fill', q: '___ we ate, we washed the dishes. (después de que)', answers: ['After'], explain: 'After.' },
    { type: 'fill', q: 'I woke ___ late. (despertarse)', answers: ['up'], explain: 'woke up.' },
    { type: 'fix', q: 'Une con "because": "I took a taxi. It was late."', answers: ['I took a taxi because it was late'], explain: 'because + causa.' },
    { type: 'fix', q: 'Une con "so": "It was sunny. We went to the beach."', answers: ['It was sunny, so we went to the beach', 'It was sunny so we went to the beach'], explain: 'so + resultado.' },
    { type: 'order', words: ['because', 'I', 'stayed', 'was', 'home', 'I', 'sick'], answer: 'I stayed home because I was sick', explain: 'resultado + because + causa.' },
    { type: 'translate', dir: 'es-en', q: 'Llamé a mi mamá cuando llegué.', answers: ['I called my mom when I arrived', 'I called my mom when I got there', 'I called my mom when I got home', 'I called my mother when I arrived'], explain: 'when.' }
  ],
  summary: { rules: ['because = causa; so = consecuencia; but = contraste.', 'when / after / before / as soon as + oración.'], avoid: ['Confundir because y so.'], remember: 'Une dos oraciones cortas en una con un conector.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Uso estándar de conectores de nivel A2; no se consultó una gramática concreta en esta sesión. La reducción "cause" se describe como rasgo del habla informal. IPA según la clave de Oxford.'
};
