export default {
  id: 'A0-047',
  objective: 'Preguntar y decir la hora en inglés de las dos formas (digital: "seven thirty"; tradicional: "half past seven") y usar at + hora.',
  learn: ['What time is it? / It\'s… o\'clock.', 'Forma digital: hora + minutos (7:15 = seven fifteen).', 'Forma tradicional: past / to, quarter, half.', 'a.m. y p.m.; noon y midnight.', 'at + hora.'],
  realLife: 'Horarios de trenes, citas, clases online con otros países… La forma digital es la más fácil y se entiende en todas partes; la tradicional la oirás mucho.',
  prereq: ['A0-046 Dates: US vs UK'],
  sections: [
    { type: 'grammar', title: '1. Preguntar y responder', html: `
<ul><li><b>What time is it?</b> / <b>What's the time?</b> (más británico) — <b>It's</b> three o'clock.</li>
<li><b>o'clock</b> solo con horas en punto: <i>It's five o'clock.</i></li>
<li><b>at</b> + hora: <i>The class is at 7. I get up at 6:30.</i></li></ul>` },
    { type: 'grammar', title: '2. Forma digital (la más fácil)', html: `
<table class="t"><tr><th>Hora</th><th>Se dice</th></tr>
<tr><td>7:00</td><td>seven o'clock / seven</td></tr>
<tr><td>7:05</td><td>seven <b>oh</b> five</td></tr>
<tr><td>7:15</td><td>seven fifteen</td></tr>
<tr><td>7:30</td><td>seven thirty</td></tr>
<tr><td>7:45</td><td>seven forty-five</td></tr></table>` },
    { type: 'grammar', title: '3. Forma tradicional: past y to', html: `
<p>Hasta los 30 minutos se usa <b>past</b> (y; pasadas). Después, <b>to</b> (menos; para las).</p>
<table class="t"><tr><th>Hora</th><th>Se dice</th><th>Español</th></tr>
<tr><td>7:05</td><td>five <b>past</b> seven</td><td>siete y cinco</td></tr>
<tr><td>7:15</td><td><b>(a) quarter past</b> seven</td><td>siete y cuarto</td></tr>
<tr><td>7:30</td><td><b>half past</b> seven</td><td>siete y media</td></tr>
<tr><td>7:45</td><td><b>(a) quarter to</b> eight</td><td>ocho menos cuarto / cuarto para las ocho</td></tr>
<tr><td>7:50</td><td>ten <b>to</b> eight</td><td>diez para las ocho</td></tr></table>
<p>En EE. UU. también se oye <i>after</i> por past (<i>ten after seven</i>) y <i>of</i> por to (<i>quarter of eight</i>).</p>` },
    { type: 'grammar', title: '4. a.m., p.m., noon, midnight', html: `
<ul><li><b>a.m.</b> = de 12 de la noche a 12 del mediodía (mañana). <b>p.m.</b> = del mediodía a la medianoche.</li>
<li>En EE. UU. se usa el reloj de 12 horas; las 24 horas ("17:00") se asocian al ámbito militar o técnico.</li>
<li><b>noon</b> = mediodía (12:00 p.m.); <b>midnight</b> = medianoche (12:00 a.m.).</li>
<li>Partes del día: <i>in the morning, in the afternoon, in the evening, at night.</i></li></ul>` },
    { type: 'vocab', title: '5. Vocabulario', items: [
      { en: "o'clock", es: 'en punto', sounds: 'o-KLÁK', ipa: 'əˈklɑk', ex: "It's ten o'clock.", exEs: 'Son las diez en punto.', notes: 'Solo con horas exactas.' },
      { en: 'half', es: 'media; mitad', sounds: 'jæf', ipa: 'hæf', ex: 'half past six', exEs: 'las seis y media', notes: 'La l no suena. Británico: /hɑːf/.' },
      { en: 'quarter', es: 'cuarto', sounds: 'KUÓR-der', ipa: 'ˈkwɔrtər', ex: 'a quarter to nine', exEs: 'las nueve menos cuarto', notes: 't suave americana.' },
      { en: 'past', es: 'y (pasadas)', sounds: 'pæst', ipa: 'pæst', ex: 'ten past four', exEs: 'las cuatro y diez', notes: '' },
      { en: 'noon', es: 'mediodía', sounds: 'nuun', ipa: 'nun', ex: 'Lunch is at noon.', exEs: 'El almuerzo es al mediodía.', notes: '' },
      { en: 'midnight', es: 'medianoche', sounds: 'MÍD-nait', ipa: 'ˈmɪdˌnaɪt', ex: 'The party ends at midnight.', exEs: 'La fiesta termina a medianoche.', notes: '' },
      { en: 'morning', es: 'mañana (parte del día)', sounds: 'MÓR-ning', ipa: 'ˈmɔrnɪŋ', ex: 'at 8 in the morning', exEs: 'a las 8 de la mañana', notes: '' },
      { en: 'afternoon', es: 'tarde', sounds: 'af-ter-NÚUN', ipa: 'ˌæftərˈnun', ex: 'at 3 in the afternoon', exEs: 'a las 3 de la tarde', notes: '' },
      { en: 'evening', es: 'tarde-noche', sounds: 'ÍIV-ning', ipa: 'ˈivnɪŋ', ex: 'at 7 in the evening', exEs: 'a las 7 de la noche', notes: 'Desde que termina la jornada hasta la hora de dormir.' }
    ] },
    { type: 'pron', title: '6. Escucha horas', html: `<p>Repite cada hora. En la forma digital, los minutos 01–09 se dicen con <b>oh</b>: 9:05 = "nine oh five".</p>`,
      items: [{ en: 'seven thirty', ipa: 'ˈsɛvən ˈθərti' }, { en: 'nine oh five', ipa: 'ˈnaɪn oʊ ˈfaɪv' }, { en: 'half past seven', ipa: 'ˈhæf pæst ˈsɛvən' }, { en: 'a quarter to eight', ipa: 'ə ˈkwɔrtər tə ˈeɪt' }] },
    { type: 'secrets', items: [
      { t: '"Half seven" británico', d: 'En el Reino Unido se oye "half seven" = 7:30 (half past seven). ¡Cuidado! En alemán "halb sieben" es 6:30. En inglés siempre es la hora mencionada + 30.' },
      { t: 'Son las / Es la', d: 'El español distingue "es la una / son las dos". En inglés siempre es It\'s: It\'s one o\'clock, It\'s two o\'clock.' }
    ] },
    { type: 'dialogue', title: '7. Ejemplo real: horario de clase', lines: [
      { who: 'Mia', en: 'What time is the English class?', es: '¿A qué hora es la clase de inglés?' },
      { who: 'Jordan', en: "It's at half past six in the evening.", es: 'Es a las seis y media de la tarde.' },
      { who: 'Mia', en: "Six thirty? And what time is it now?", es: '¿Seis y treinta? ¿Y qué hora es ahora?' },
      { who: 'Jordan', en: "It's a quarter past six. Let's go!", es: 'Son las seis y cuarto. ¡Vamos!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '8:30 →', options: ['half past eight', 'half to eight', 'eight and half'], answer: 0, explain: 'half past eight / eight thirty.' },
    { type: 'mc', q: '4:45 →', options: ['a quarter past four', 'a quarter to five', 'four quarter'], answer: 1, explain: 'quarter to five.' },
    { type: 'mc', q: 'The class is ___ 9.', options: ['in', 'on', 'at'], answer: 2, explain: 'at + hora.' },
    { type: 'match', pairs: [['noon', '12:00 del mediodía'], ['midnight', '12:00 de la noche'], ["o'clock", 'en punto'], ['quarter', 'cuarto']], explain: 'Vocabulario.' },
    { type: 'listen', say: "It's ten past three", options: ['3:10', '2:50', '10:03'], answer: 0, explain: 'ten past three = 3:10.' },
    { type: 'fill', q: 'What ___ is it? (hora)', answers: ['time'], explain: 'What time is it?' },
    { type: 'speak', say: "It's seven fifteen. It's a quarter past seven.", es: 'Son las siete y quince. Son las siete y cuarto.' }
  ],
  test: [
    { type: 'mc', q: '2:00 →', options: ["It's two o'clock.", "It's two hours.", "Are two o'clock."], answer: 0, explain: "It's two o'clock." },
    { type: 'mc', q: '11:50 →', options: ['ten past eleven', 'ten to twelve', 'ten to eleven'], answer: 1, explain: 'ten to twelve.' },
    { type: 'mc', q: '3 p.m. es…', options: ['3 de la mañana', '3 de la tarde'], answer: 1, explain: 'p.m. = tarde.' },
    { type: 'mc', q: '"a las 8 de la mañana" →', options: ['at 8 in the morning', 'in 8 at the morning', 'on 8 morning'], answer: 0, explain: 'at 8 in the morning.' },
    { type: 'mc', q: '6:05 en forma digital →', options: ['six five', 'six oh five', 'six zero five o\'clock'], answer: 1, explain: 'six oh five.' },
    { type: 'listen', say: 'half past nine', options: ['9:30', '8:30', '9:15'], answer: 0, explain: 'half past nine = 9:30.' },
    { type: 'listen', say: 'a quarter to six', options: ['5:45', '6:15', '6:45'], answer: 0, explain: 'quarter to six = 5:45.' },
    { type: 'listen', say: 'eleven forty-five', options: ['11:45', '11:15', '12:45'], answer: 0, explain: '11:45.' },
    { type: 'fill', q: 'Lunch is at ___. (mediodía)', answers: ['noon'], explain: 'at noon.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué hora es?', answers: ['What time is it?', "What's the time?", 'What is the time?', 'What time is it'], explain: 'What time is it?' }
  ],
  summary: {
    rules: ["What time is it? — It's…", 'Digital: hora + minutos (oh para 01–09).', 'past hasta y media; to después.', 'at + hora; a.m. / p.m.'],
    avoid: ['"It\'s two hours".', 'Usar o\'clock con minutos.'],
    remember: 'Si dudas, usa la forma digital: seven forty-five.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Formas de decir la hora estándar, con variantes de EE. UU. (after, of) y del Reino Unido (half seven). Transcripciones pendientes de contraste palabra por palabra.'
};
