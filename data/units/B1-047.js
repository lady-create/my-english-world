export default {
  id: 'B1-047',
  objective: 'Ajustar expresiones de tiempo, lugar y demostrativos al pasar al estilo indirecto cuando cambia el momento o el lugar (now → then, here → there, tomorrow → the next day).',
  learn: [
    'Tiempo: now → then / at that moment; today → that day; yesterday → the day before; tomorrow → the next day / the following day.',
    'Más tiempo: last week → the week before; next week → the following week; ago → before.',
    'Lugar y demostrativos: here → there; this → that; these → those.',
    'Solo cambian si el momento o el lugar ya no son los mismos: si lo cuentas el mismo día, "today" puede quedarse.'
  ],
  realLife: 'Para contar con claridad cuándo pasó algo que alguien dijo hace días ("She said she would arrive the next day"), sin confundir al oyente.',
  prereq: ['B1-042 Tense Backshift', 'B1-044 Reported Questions'],
  sections: [
    { type: 'grammar', title: '1. Tabla de cambios', html: `
<table class="t"><tr><th>Directo</th><th>Indirecto (otro día / otro lugar)</th></tr>
<tr><td>now</td><td>then / at that moment</td></tr>
<tr><td>today / tonight</td><td>that day / that night</td></tr>
<tr><td>yesterday</td><td>the day before / the previous day</td></tr>
<tr><td>tomorrow</td><td>the next day / the following day</td></tr>
<tr><td>last week</td><td>the week before / the previous week</td></tr>
<tr><td>next month</td><td>the following month</td></tr>
<tr><td>two days ago</td><td>two days before</td></tr>
<tr><td>here</td><td>there</td></tr>
<tr><td>this / these</td><td>that / those</td></tr></table>` },
    { type: 'grammar', title: '2. Ejemplos y lógica', html: `
<div class="card inner"><p><i>Monday, Ana: "I'll call you <b>tomorrow</b>."</i></p>
<p>Lo cuentas el viernes: <i>Ana said she would call me <b>the next day</b>.</i> (= el martes)</p>
<p>Lo cuentas el mismo lunes: <i>Ana said she'll call me <b>tomorrow</b>.</i> (sigue siendo mañana)</p></div>
<div class="card inner"><p><i>"I'm staying <b>here</b> <b>this</b> week."</i> → <i>He said he was staying <b>there that</b> week.</i></p>
<p><i>"I saw him <b>two days ago</b>."</i> → <i>She said she had seen him <b>two days before</b>.</i></p></div>
<p>Piensa como un narrador: ¿el oyente entenderá a qué día o lugar te refieres?</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'the next day', es: 'al día siguiente', sounds: 'da NÉKST dei', ipa: 'ðə ˈnɛkst ˈdeɪ', ex: 'She said she would call the next day.', exEs: 'Dijo que llamaría al día siguiente.', notes: '' },
      { en: 'the following week', es: 'la semana siguiente', sounds: 'da FÓ-lou-ing UÍIK', ipa: 'ðə ˈfɑloʊɪŋ ˈwik', ex: 'He said he would start the following week.', exEs: 'Dijo que empezaría la semana siguiente.', notes: '' },
      { en: 'the day before', es: 'el día anterior', sounds: 'da DÉI bi-FÓR', ipa: 'ðə ˈdeɪ bɪˈfɔr', ex: 'She said she had arrived the day before.', exEs: 'Dijo que había llegado el día anterior.', notes: '' },
      { en: 'the previous', es: 'el anterior', sounds: 'da PRÍI-vi-os', ipa: 'ðə ˈpriviəs', ex: 'He said he had been ill the previous week.', exEs: 'Dijo que había estado enfermo la semana anterior.', notes: '' },
      { en: 'at that moment', es: 'en ese momento', sounds: 'at dæt MÓU-ment', ipa: 'ət ˈðæt ˈmoʊmənt', ex: 'She said she was busy at that moment.', exEs: 'Dijo que estaba ocupada en ese momento.', notes: '' },
      { en: 'then', es: 'entonces', sounds: 'DÉN', ipa: 'ˈðɛn', ex: 'He said he was living in Cusco then.', exEs: 'Dijo que entonces vivía en Cusco.', notes: '' },
      { en: 'that day', es: 'ese día', sounds: 'dæt DÉI', ipa: 'ˈðæt ˈdeɪ', ex: 'She said she was working that day.', exEs: 'Dijo que trabajaba ese día.', notes: '' },
      { en: 'before (= ago)', es: 'antes', sounds: 'bi-FÓR', ipa: 'bɪˈfɔr', ex: 'He said he had seen it two days before.', exEs: 'Dijo que lo había visto dos días antes.', notes: '' },
      { en: 'deliver', es: 'entregar', sounds: 'di-LÍ-ver', ipa: 'dɪˈlɪvər', ex: 'They said they would deliver it the next day.', exEs: 'Dijeron que lo entregarían al día siguiente.', notes: '' },
      { en: 'refund', es: 'reembolsar', sounds: 'ri-FÁND', ipa: 'rɪˈfʌnd', ex: 'They promised to refund me the following week.', exEs: 'Prometieron reembolsarme la semana siguiente.', notes: 'Verbo: acento en FUND.' },
      { en: 'customer service', es: 'atención al cliente', sounds: 'KÁS-to-mer SÉR-vis', ipa: 'ˈkʌstəmər ˈsərvəs', ex: 'I called customer service.', exEs: 'Llamé a atención al cliente.', notes: '' },
      { en: 'still', es: 'todavía', sounds: 'STÍL', ipa: 'ˈstɪl', ex: "It still hasn't arrived.", exEs: 'Todavía no ha llegado.', notes: '' }
    ] },
    { type: 'pron', title: '4. /ð/ en this, that, then, the', html: `<p>Las palabras que cambian en esta unidad tienen el sonido /ð/: <b>th</b>is, <b>th</b>at, <b>th</b>ose, <b>th</b>en, <b>th</b>ere. Pon la punta de la lengua entre los dientes y haz vibrar la voz, como una "d" suave.</p>`,
      items: [{ en: 'She said she would call the next day.', ipa: 'ʃi ˈsɛd ʃi wʊd ˈkɔl ðə ˈnɛkst ˈdeɪ' }, { en: 'He said he was staying there that week.', ipa: 'hi ˈsɛd hi wəz ˈsteɪɪŋ ˈðɛr ˈðæt ˈwik' }, { en: 'the following week', ipa: 'ðə ˈfɑloʊɪŋ ˈwik' }, { en: 'previous', ipa: 'ˈpriviəs' }] },
    { type: 'secrets', items: [
      { t: 'Lógica, no memoria', d: 'No cambies por regla automática. Pregúntate: desde hoy, ¿ese "mañana" sigue siendo mañana? Si no, usa "the next day".' },
      { t: 'Reclamos', d: '"They told me it would be delivered the next day, but it still hasn\'t arrived" es perfecto para un reclamo.' },
      { t: 'Ago → before', d: '"Ago" mide desde ahora; "before" mide desde otro momento pasado. Por eso cambia en estilo indirecto.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un pedido que no llega', lines: [
      { who: 'Friend', en: 'Did your new phone arrive?', es: '¿Llegó tu teléfono nuevo?' },
      { who: 'You', en: "No! Last Monday I called customer service, and they said it would arrive the next day.", es: '¡No! El lunes pasado llamé a atención al cliente y dijeron que llegaría al día siguiente.' },
      { who: 'Friend', en: 'And then?', es: '¿Y luego?' },
      { who: 'You', en: 'On Wednesday they told me it had been sent the day before.', es: 'El miércoles me dijeron que había sido enviado el día anterior.' },
      { who: 'Friend', en: 'And it still hasn\'t arrived?', es: '¿Y todavía no llega?' },
      { who: 'You', en: 'No. Yesterday they promised to refund me the following week if it didn\'t come.', es: 'No. Ayer prometieron reembolsarme la semana siguiente si no llegaba.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Lunes: "I\'ll call you tomorrow." Lo cuentas el viernes: She said she would call me ___ .', options: ['the next day', 'tomorrow', 'yesterday'], answer: 0, explain: 'tomorrow → the next day.' },
    { type: 'mc', q: '"I saw him two days ago." → She said she had seen him two days ___ .', options: ['before', 'ago', 'later'], answer: 0, explain: 'ago → before.' },
    { type: 'mc', q: '"I\'m staying here." → He said he was staying ___ .', options: ['there', 'here'], answer: 0, explain: 'here → there.' },
    { type: 'fill', q: '"I\'m busy now." → She said she was busy at that ___ .', answers: ['moment'], explain: 'at that moment.' },
    { type: 'fill', q: '"I was ill last week." → He said he had been ill the ___ week.', answers: ['previous'], explain: 'the previous week.' },
    { type: 'fill', q: '"I like these shoes." → She said she liked ___ shoes.', answers: ['those'], explain: 'these → those.' },
    { type: 'match', pairs: [['tomorrow', 'the next day'], ['yesterday', 'the day before'], ['now', 'then'], ['this', 'that']], explain: 'Cambios.' },
    { type: 'fix', q: 'Corrige (lo cuentas un mes después): "She said she was working today."', answers: ['She said she was working that day.', 'She said she was working that day'], explain: 'today → that day.' },
    { type: 'translate', dir: 'es-en', q: 'Dijo que había llegado el día anterior.', answers: ['She said she had arrived the day before', 'He said he had arrived the day before', 'She said she had arrived the previous day', 'He said he had arrived the previous day'], explain: 'the day before.' },
    { type: 'speak', say: 'They said it would arrive the next day, but it still has not arrived.', es: 'Cuenta un pedido que no llegó.' }
  ],
  test: [
    { type: 'mc', q: '"I\'ll start next month." → He said he would start the ___ month.', options: ['following', 'next to', 'last'], answer: 0, explain: 'the following month.' },
    { type: 'mc', q: '"I\'m working today." (lo cuentas hoy mismo) → She said she ___ today.', options: ["'s working", 'was working that day'], answer: 0, explain: 'Mismo día: puede quedarse.' },
    { type: 'mc', q: '"I arrived yesterday." → She said she had arrived ___ .', options: ['the day before', 'tomorrow', 'today'], answer: 0, explain: 'yesterday → the day before.' },
    { type: 'mc', q: '"I lived in Cusco then"; then =', options: ['entonces', 'luego de'], answer: 0, explain: 'then.' },
    { type: 'listen', say: 'She said she would call the next day.', options: ['She said she would call the next day.', 'She said she would call next Sunday.', 'She said she called the day before.'], answer: 0, explain: 'the next day.' },
    { type: 'fill', q: 'They said they would ___ it the next day. (entregar)', answers: ['deliver'], explain: 'deliver.' },
    { type: 'fill', q: 'I called customer ___ .', answers: ['service'], explain: 'customer service.' },
    { type: 'fix', q: 'Corrige (lo cuentas meses después): "He said he would come tomorrow."', answers: ['He said he would come the next day.', 'He said he would come the following day.', 'He said he would come the next day'], explain: 'tomorrow → the next day.' },
    { type: 'translate', dir: 'es-en', q: 'Dijo que empezaría la semana siguiente.', answers: ['He said he would start the following week', 'She said she would start the following week', 'He said he would start the next week', 'She said she would start the next week'], explain: 'the following week.' },
    { type: 'order', words: ['the', 'she', 'said', 'day', 'next', 'call', 'would', 'she'], answer: 'she said she would call the next day', explain: 'tomorrow → the next day.' }
  ],
  summary: {
    rules: ['now → then; today → that day; tomorrow → the next day; yesterday → the day before.', 'ago → before; here → there; this → that.', 'Cambia solo si cambia el momento o el lugar.'],
    avoid: ['"tomorrow" para un día ya pasado.', '"ago" en estilo indirecto pasado.'],
    remember: '¿Sigue siendo "mañana" desde hoy? Si no, the next day.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech (deictic shift)', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Wikipedia — Deixis', url: 'https://en.wikipedia.org/wiki/Deixis' }
  ],
  verification: 'Cambios de deícticos de tiempo y lugar en estilo indirecto revisados con las descripciones del estilo indirecto y la deixis. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
