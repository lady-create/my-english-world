export default {
  id: 'A2-056',
  objective: 'Distinguir few / very little (poco, no suficiente: sentido negativo) de a few / a little (algo: sentido positivo), y usar not many / not much como alternativa más frecuente en conversación.',
  learn: ['few + contable = pocos (negativo).', 'very little + incontable = muy poco (negativo).', 'little solo: formal y menos común.', 'En conversación: not many / not much.'],
  realLife: 'La diferencia cambia el mensaje: "I have a few friends" (tengo algunos, bien) vs. "I have few friends" (tengo pocos, me siento solo).',
  prereq: ['A2-055 A Few and A Little'],
  sections: [
    { type: 'grammar', title: '1. Con o sin "a"', html: `
<table><tr><th>Positivo (algo)</th><th>Negativo (poco, no suficiente)</th></tr>
<tr><td>I have <b>a few</b> friends. 🙂</td><td><b>Few</b> people came to the meeting. 🙁</td></tr>
<tr><td>We have <b>a little</b> time. 🙂</td><td>We have <b>very little</b> time. 🙁</td></tr></table>
<p><b>little</b> solo (sin very) es posible pero más formal y menos común: <i>She had little water.</i></p>` },
    { type: 'grammar', title: '2. En la conversación: not many / not much', html: `
<p>En el habla diaria es más natural decir:</p>
<ul><li><b>not many</b> + contable: <i>Not many people came.</i> / <i>I don't have many friends.</i></li>
<li><b>not much</b> + incontable: <i>I don't have much time.</i></li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'few', es: 'pocos/as', sounds: 'fiu', ipa: 'fju', ex: 'Few people know this.', exEs: 'Pocas personas saben esto.', notes: 'Negativo.' },
      { en: 'very little', es: 'muy poco', sounds: 'VÉ-ri LÍ-tel', ipa: 'ˈvɛri ˈlɪt̬l', ex: 'I have very little money.', exEs: 'Tengo muy poco dinero.', notes: '' },
      { en: 'not many', es: 'no muchos', sounds: 'nat MÉ-ni', ipa: 'ˌnɑt ˈmɛni', ex: "There aren't many options.", exEs: 'No hay muchas opciones.', notes: '' },
      { en: 'not much', es: 'no mucho', sounds: 'nat MACH', ipa: 'ˌnɑt ˈmʌtʃ', ex: "There isn't much food.", exEs: 'No hay mucha comida.', notes: '' },
      { en: 'meeting', es: 'reunión', sounds: 'MÍI-ting', ipa: 'ˈmit̬ɪŋ', ex: 'Few people came to the meeting.', exEs: 'Pocas personas vinieron a la reunión.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'La "a" es optimista', d: 'Piensa en la "a" como un vaso medio lleno: a few / a little = hay algo. Sin "a" = el vaso está casi vacío.' },
      { t: 'Ojo con el tono', d: '"I have few friends" puede sonar triste. Si solo quieres decir que tienes algunos, di "a few friends".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Positivo: "I have ___ good friends here, so I\'m happy."', options: ['a few', 'few'], answer: 0, explain: 'Positivo.' },
    { type: 'mc', q: 'Negativo: "___ people came. The party was boring."', options: ['A few', 'Few'], answer: 1, explain: 'Negativo.' },
    { type: 'mc', q: 'Negativo: "We have ___ time. Hurry!"', options: ['a little', 'very little'], answer: 1, explain: 'Negativo.' },
    { type: 'fill', q: "I don't have ___ money. (mucho)", answers: ['much'], explain: 'not much.' },
    { type: 'fill', q: "There aren't ___ restaurants here. (muchos)", answers: ['many'], explain: 'not many.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo muy poco tiempo.', answers: ['I have very little time', "I don't have much time", "I've got very little time"], explain: 'very little / not much.' }
  ],
  test: [
    { type: 'mc', q: '"I have few friends" suena…', options: ['negativo (pocos)', 'positivo (algunos)'], answer: 0, explain: 'Sin a.' },
    { type: 'mc', q: '"I have a few friends" suena…', options: ['negativo (pocos)', 'positivo (algunos)'], answer: 1, explain: 'Con a.' },
    { type: 'mc', q: 'Más natural en conversación:', options: ["I don't have much money.", 'I have little money.'], answer: 0, explain: 'not much.' },
    { type: 'mc', q: '___ students passed. The exam was very hard.', options: ['Few', 'A few'], answer: 0, explain: 'Negativo.' },
    { type: 'mc', q: 'There is ___ milk. Can you buy some?', options: ['very little', 'a few'], answer: 0, explain: 'Incontable + negativo.' },
    { type: 'fill', q: "There isn't ___ food left. (mucha)", answers: ['much'], explain: 'not much.' },
    { type: 'fill', q: "There's still ___ little cake. Do you want some? (positivo)", answers: ['a'], explain: 'a little.' },
    { type: 'fix', q: 'Corrige: "There aren\'t much people here."', answers: ["There aren't many people here", 'There are not many people here'], explain: 'many + contable.' },
    { type: 'fix', q: 'Corrige: "I have very few money."', answers: ['I have very little money', "I don't have much money"], explain: 'little + incontable.' },
    { type: 'translate', dir: 'es-en', q: 'Pocas personas vinieron a la reunión.', answers: ['Few people came to the meeting', 'Not many people came to the meeting'], explain: 'Few / Not many.' }
  ],
  summary: { rules: ['a few / a little = positivo.', 'few / very little = negativo.', 'Conversación: not many / not much.'], avoid: ['much + contable', 'few + incontable'], remember: 'La "a" es optimista.' },
  sources: [{ name: "British Council LearnEnglish — Quantifiers: 'few', 'a few', 'little' and 'a bit of'", url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/quantifiers-few-a-few-little-a-bit' }],
  verification: 'Sentido negativo de few y very little, el carácter formal y menos común de little solo y los ejemplos ("Few people came to the meeting", "We have very little time") contrastados con British Council. La preferencia por not many / not much en conversación es una observación general no contrastada en esa página.'
};
