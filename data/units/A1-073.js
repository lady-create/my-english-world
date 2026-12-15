export default {
  id: 'A1-073',
  objective: 'Usar los comparativos irregulares más frecuentes: good → better, bad → worse, far → farther/further, y more / less / fewer con cantidades.',
  learn: [
    'good → better (mejor); bad → worse (peor).',
    'far → farther / further (más lejos).',
    'many / much → more (más); little → less (menos); few → fewer (menos, contables).',
    'well → better y badly → worse también como adverbios.'
  ],
  realLife: 'Better y worse están entre las palabras más usadas del inglés: "I feel better", "The weather is worse today", "Is it better to take the bus?".',
  prereq: ['A1-071 Comparatives with -er', 'A1-072 Comparatives with More', 'A1-052 Much and Many'],
  sections: [
    { type: 'grammar', title: '1. Los irregulares', html: `
<table class="t"><tr><th>Adjetivo / adverbio</th><th>Comparativo</th><th>Ejemplo</th></tr>
<tr><td>good / well</td><td><b>better</b></td><td>This café is <b>better than</b> the other one. / I feel <b>better</b> today.</td></tr>
<tr><td>bad / badly</td><td><b>worse</b></td><td>The traffic is <b>worse than</b> yesterday.</td></tr>
<tr><td>far</td><td><b>farther</b> / <b>further</b></td><td>The airport is <b>farther than</b> the station.</td></tr>
<tr><td>much / many</td><td><b>more</b></td><td>I have <b>more</b> free time now.</td></tr>
<tr><td>little (incontable)</td><td><b>less</b></td><td>I drink <b>less</b> coffee than before.</td></tr>
<tr><td>few (contable)</td><td><b>fewer</b></td><td>There are <b>fewer</b> cars on Sunday.</td></tr></table>
<p>✗ <i>gooder</i>, ✗ <i>more good</i>, ✗ <i>badder</i>, ✗ <i>more bad</i>.</p>` },
    { type: 'grammar', title: '2. Detalles útiles', html: `
<ul>
<li><b>farther vs. further:</b> para distancia física ambas valen (en EE. UU. se prefiere <i>farther</i>). <i>further</i> además significa "adicional": <i>further information</i>.</li>
<li><b>less vs. fewer:</b> en teoría <i>fewer</i> va con contables (<i>fewer people</i>) y <i>less</i> con incontables (<i>less money</i>). En la calle se oye "less people", pero en exámenes usa <b>fewer</b>.</li>
<li><b>Getting better / worse:</b> para cambios: <i>My English is getting better.</i> (Mi inglés está mejorando.)</li>
<li><b>better than ever</b> = mejor que nunca.</li>
</ul>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'better', es: 'mejor', sounds: 'BÉ-rer', ipa: 'ˈbɛtər', ex: 'Your English is better than mine.', exEs: 'Tu inglés es mejor que el mío.', notes: 't americana: "bérer".' },
      { en: 'worse', es: 'peor', sounds: 'WÉRS', ipa: 'wɜrs', ex: 'The weather is worse today.', exEs: 'Hoy el clima está peor.', notes: '/ɜr/, no "wors".' },
      { en: 'farther', es: 'más lejos', sounds: 'FÁR-der', ipa: 'ˈfɑrðər', ex: 'Is the beach farther than the park?', exEs: '¿La playa está más lejos que el parque?', notes: 'th sonora /ð/.' },
      { en: 'further', es: 'más lejos / adicional', sounds: 'FÉR-der', ipa: 'ˈfɜrðər', ex: 'For further information, call us.', exEs: 'Para más información, llámenos.', notes: 'Muy común en avisos.' },
      { en: 'more', es: 'más', sounds: 'MÓR', ipa: 'mɔr', ex: 'I need more time.', exEs: 'Necesito más tiempo.', notes: 'Comparativo de much/many.' },
      { en: 'less', es: 'menos (incontable)', sounds: 'LÉS', ipa: 'lɛs', ex: 'I want to spend less money.', exEs: 'Quiero gastar menos dinero.', notes: '+ incontable.' },
      { en: 'fewer', es: 'menos (contable)', sounds: 'FIÚ-er', ipa: 'ˈfjuər', ex: 'There are fewer people today.', exEs: 'Hoy hay menos gente.', notes: '+ contable plural.' },
      { en: 'feel better', es: 'sentirse mejor', sounds: 'fil BÉ-rer', ipa: 'ˈfil ˈbɛtər', ex: 'I hope you feel better soon!', exEs: '¡Espero que te mejores pronto!', notes: 'Frase típica para un enfermo.' },
      { en: 'get better', es: 'mejorar', sounds: 'get BÉ-rer', ipa: 'ˈɡɛt ˈbɛtər', ex: 'My English is getting better.', exEs: 'Mi inglés está mejorando.', notes: 'Cambio progresivo.' },
      { en: 'get worse', es: 'empeorar', sounds: 'get WÉRS', ipa: 'ˈɡɛt ˈwɜrs', ex: 'The traffic is getting worse.', exEs: 'El tráfico está empeorando.', notes: 'Contrario de get better.' },
      { en: 'traffic', es: 'tráfico', sounds: 'TRÆ-fik', ipa: 'ˈtræfɪk', ex: 'The traffic is worse at 6 p.m.', exEs: 'El tráfico es peor a las 6.', notes: 'Incontable.' },
      { en: 'than ever', es: 'que nunca', sounds: 'den É-ver', ipa: 'ðən ˈɛvər', ex: "She's better than ever.", exEs: 'Está mejor que nunca.', notes: 'Expresión fija.' }
    ] },
    { type: 'pron', title: '4. better, worse, word, work', html: `<p>La vocal /ɜr/ de <i>worse</i> es la misma de <i>work</i>, <i>word</i>, <i>world</i> y <i>bird</i>: labios un poco redondeados y lengua en el centro. No es "o".</p>`,
      items: [{ en: 'better', ipa: 'ˈbɛtər' }, { en: 'worse', ipa: 'wɜrs' }, { en: 'work', ipa: 'wɜrk' }, { en: 'farther', ipa: 'ˈfɑrðər' }, { en: 'I feel better.', ipa: 'aɪ ˈfil ˈbɛtər' }] },
    { type: 'secrets', items: [
      { t: 'Feel better!', d: 'Cuando alguien está enfermo, se dice "Feel better!" o "Get well soon!". Es como nuestro "¡Que te mejores!".' },
      { t: 'Better late than never', d: 'Más vale tarde que nunca. Un refrán perfecto para recordar better than.' },
      { t: 'had better', d: '"You\'d better go" = Más te vale irte / Deberías irte. Lo verás en A2; no confundir con el comparativo.' },
      { t: 'The more, the better', d: 'Cuantos más, mejor. Para invitar a más gente: "Bring your friends. The more, the better!"' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: llamada a una amiga enferma', lines: [
      { who: 'You', en: 'Hi, Sara! How are you? Do you feel better?', es: '¡Hola, Sara! ¿Cómo estás? ¿Te sientes mejor?' },
      { who: 'Sara', en: "A little better, thanks. Yesterday was worse.", es: 'Un poco mejor, gracias. Ayer fue peor.' },
      { who: 'You', en: 'Do you need anything? I can go to the pharmacy.', es: '¿Necesitas algo? Puedo ir a la farmacia.' },
      { who: 'Sara', en: "No, it's OK. The pharmacy near me is farther than yours, but my brother can go.", es: 'No, está bien. La farmacia cerca de mí está más lejos que la tuya, pero mi hermano puede ir.' },
      { who: 'You', en: 'OK. Drink more water and sleep a lot.', es: 'Ok. Toma más agua y duerme mucho.' },
      { who: 'Sara', en: "I will. Thanks!", es: 'Lo haré. ¡Gracias!' },
      { who: 'You', en: 'Feel better soon!', es: '¡Que te mejores pronto!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Comparativo de "good":', options: ['gooder', 'better', 'more good'], answer: 1, explain: 'good → better.' },
    { type: 'mc', q: 'Comparativo de "bad":', options: ['worse', 'badder', 'more bad'], answer: 0, explain: 'bad → worse.' },
    { type: 'mc', q: 'There are ___ people on Sundays. (contable)', options: ['less', 'fewer', 'little'], answer: 1, explain: 'people es contable → fewer.' },
    { type: 'fill', q: 'I drink ___ coffee now. (menos, incontable)', answers: ['less'], explain: 'less + incontable.' },
    { type: 'fill', q: 'My English is getting ___. (mejor)', answers: ['better'], explain: 'getting better.' },
    { type: 'fill', q: 'The airport is ___ than the station. (far)', answers: ['farther', 'further'], explain: 'farther / further.' },
    { type: 'match', pairs: [['good', 'better'], ['bad', 'worse'], ['many', 'more'], ['little', 'less']], explain: 'Irregulares.' },
    { type: 'fix', q: 'Corrige: "This pizza is more good than that one."', answers: ['This pizza is better than that one', 'This pizza is better than that one.'], explain: 'better.' },
    { type: 'translate', dir: 'es-en', q: '¡Que te mejores pronto!', answers: ['Feel better soon!', 'Get well soon!', 'Feel better soon', 'Get well soon'], explain: 'Feel better soon!' },
    { type: 'speak', say: 'Better late than never!', es: '¡Más vale tarde que nunca!' }
  ],
  test: [
    { type: 'mc', q: '"The traffic is getting worse" significa…', options: ['El tráfico está mejorando.', 'El tráfico está empeorando.', 'El tráfico es malo.'], answer: 1, explain: 'get worse = empeorar.' },
    { type: 'mc', q: '"For further information" significa…', options: ['Para más información', 'Para información lejana', 'Para menos información'], answer: 0, explain: 'further = adicional.' },
    { type: 'mc', q: 'Comparativo de "well" (adverbio):', options: ['weller', 'better', 'more well'], answer: 1, explain: 'well → better.' },
    { type: 'mc', q: 'I want to spend ___ money.', options: ['fewer', 'less', 'worse'], answer: 1, explain: 'money es incontable → less.' },
    { type: 'listen', say: 'The weather is worse today.', options: ['The weather is worse today.', 'The weather is worst today.', 'The water is worse today.'], answer: 0, explain: 'worse = peor.' },
    { type: 'fill', q: 'I need ___ time. (más)', answers: ['more'], explain: 'more.' },
    { type: 'fill', q: "She's better than ___. (que nunca)", answers: ['ever'], explain: 'better than ever.' },
    { type: 'fix', q: 'Corrige: "Today I feel more bad than yesterday."', answers: ['Today I feel worse than yesterday', 'Today I feel worse than yesterday.', 'I feel worse today than yesterday', 'I feel worse today than yesterday.'], explain: 'worse.' },
    { type: 'translate', dir: 'es-en', q: 'Tu inglés es mejor que el mío.', answers: ['Your English is better than mine', 'Your English is better than mine.'], explain: 'better than mine.' },
    { type: 'translate', dir: 'en-es', q: 'There are fewer cars on Sunday.', answers: ['Hay menos carros el domingo', 'Hay menos autos el domingo', 'Hay menos coches el domingo', 'Hay menos carros los domingos', 'Hay menos autos los domingos', 'Hay menos coches los domingos'], explain: 'fewer = menos (contable).' }
  ],
  summary: {
    rules: ['good/well → better; bad/badly → worse.', 'far → farther/further.', 'much/many → more; little → less; few → fewer.', 'get better / get worse = mejorar / empeorar.'],
    avoid: ['"gooder", "more good", "badder".', '"less people" en exámenes (fewer people).', 'Pronunciar worse como "wors".'],
    remember: 'Mejor = better. Peor = worse. Sin excepciones.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Comparison: adjectives (irregular forms)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting' },
    { name: 'Cambridge Dictionary — Farther, farthest or further, furthest?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/farther-farthest-or-further-furthest' },
    { name: 'Cambridge Dictionary — Fewer or less?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/fewer-or-less' }
  ],
  verification: 'Formas irregulares, farther/further y fewer/less contrastadas con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
