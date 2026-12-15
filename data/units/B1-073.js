export default {
  id: 'B1-073',
  objective: 'Usar con naturalidad los phrasal verbs más frecuentes de la rutina, la casa, las compras y la vida social.',
  learn: [
    'Rutina: wake up, get up, get dressed, go out, eat out, stay in.',
    'Casa: turn on/off, turn up/down, tidy up, clean up, put away.',
    'Compras y dinero: try on, pay back, sell out, shop around.',
    'Social y planes: hang out, meet up, show up, call off, hurry up.'
  ],
  realLife: 'Son los phrasal verbs que oirás en casi cualquier conversación cotidiana, en series y en mensajes de texto entre amigos.',
  prereq: ['B1-071 What Is a Phrasal Verb?', 'B1-072 Separable and Inseparable'],
  sections: [
    { type: 'grammar', title: '1. Rutina y casa', html: `
<table class="t"><tr><th>Phrasal verb</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>get up</td><td>levantarse</td><td><i>I <b>get up</b> at 6:30.</i></td></tr>
<tr><td>eat out</td><td>comer fuera</td><td><i>We <b>eat out</b> on Fridays.</i></td></tr>
<tr><td>stay in</td><td>quedarse en casa</td><td><i>Let's <b>stay in</b> tonight.</i></td></tr>
<tr><td>turn up / down</td><td>subir / bajar (volumen, temperatura)</td><td><i><b>Turn</b> the heating <b>up</b>.</i></td></tr>
<tr><td>tidy up</td><td>ordenar</td><td><i>I need to <b>tidy up</b> my room.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Compras y vida social', html: `
<table class="t"><tr><th>Phrasal verb</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>try on</td><td>probarse (ropa)</td><td><i>Can I <b>try</b> this <b>on</b>?</i></td></tr>
<tr><td>pay back</td><td>devolver (dinero)</td><td><i>I'll <b>pay</b> you <b>back</b> tomorrow.</i></td></tr>
<tr><td>sell out</td><td>agotarse</td><td><i>The tickets <b>sold out</b> in an hour.</i></td></tr>
<tr><td>hang out</td><td>pasar el rato</td><td><i>We <b>hang out</b> at the park.</i></td></tr>
<tr><td>meet up</td><td>quedar, reunirse</td><td><i>Let's <b>meet up</b> on Saturday.</i></td></tr>
<tr><td>show up</td><td>aparecer, presentarse</td><td><i>He didn't <b>show up</b>.</i></td></tr>
<tr><td>call off</td><td>cancelar</td><td><i>They <b>called off</b> the match.</i></td></tr></table>
<div class="card inner"><p><b>try on</b> vs <b>try</b>: <i>try the soup</i> (probar comida) · <i>try on the shoes</i> (probarse ropa).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'get up', es: 'levantarse', sounds: 'guet ÁP', ipa: 'ˌgɛt ˈʌp', ex: 'I get up at 6:30.', exEs: 'Me levanto a las 6:30.', notes: 'wake up = despertarse.' },
      { en: 'eat out', es: 'comer fuera', sounds: 'iit ÁUT', ipa: 'ˌit ˈaʊt', ex: 'We eat out on Fridays.', exEs: 'Comemos fuera los viernes.', notes: '' },
      { en: 'stay in', es: 'quedarse en casa', sounds: 'stei ÍN', ipa: 'ˌsteɪ ˈɪn', ex: "Let's stay in tonight.", exEs: 'Quedémonos en casa esta noche.', notes: '' },
      { en: 'tidy up', es: 'ordenar', sounds: 'tai-di ÁP', ipa: 'ˌtaɪdi ˈʌp', ex: 'Tidy up your room.', exEs: 'Ordena tu cuarto.', notes: '' },
      { en: 'turn up', es: 'subir (volumen)', sounds: 'tern ÁP', ipa: 'ˌtərn ˈʌp', ex: 'Turn up the volume.', exEs: 'Sube el volumen.', notes: '' },
      { en: 'try on', es: 'probarse', sounds: 'trai ÓN', ipa: 'ˌtraɪ ˈɑn', ex: 'Can I try this on?', exEs: '¿Me lo puedo probar?', notes: '' },
      { en: 'pay back', es: 'devolver dinero', sounds: 'pei BÁK', ipa: 'ˌpeɪ ˈbæk', ex: "I'll pay you back tomorrow.", exEs: 'Te devuelvo el dinero mañana.', notes: '' },
      { en: 'sell out', es: 'agotarse', sounds: 'sel ÁUT', ipa: 'ˌsɛl ˈaʊt', ex: 'The tickets sold out.', exEs: 'Las entradas se agotaron.', notes: '' },
      { en: 'hang out', es: 'pasar el rato', sounds: 'hang ÁUT', ipa: 'ˌhæŋ ˈaʊt', ex: 'We hang out at the park.', exEs: 'Pasamos el rato en el parque.', notes: 'Informal.' },
      { en: 'meet up', es: 'quedar, juntarse', sounds: 'miit ÁP', ipa: 'ˌmit ˈʌp', ex: "Let's meet up on Saturday.", exEs: 'Juntémonos el sábado.', notes: '' },
      { en: 'show up', es: 'aparecer', sounds: 'shou ÁP', ipa: 'ˌʃoʊ ˈʌp', ex: "He didn't show up.", exEs: 'No apareció.', notes: '' },
      { en: 'call off', es: 'cancelar', sounds: 'kol ÓF', ipa: 'ˌkɔl ˈɔf', ex: 'They called off the match.', exEs: 'Cancelaron el partido.', notes: '' }
    ] },
    { type: 'pron', title: '4. Unir consonante + vocal', html: `<p>Cuando el verbo termina en consonante y la partícula empieza por vocal, se unen: <i>get up</i> → "gue-TÁP" (en EE. UU. la t suena como r suave: "gué-ráp"), <i>eat out</i> → "ii-TÁUT", <i>call off</i> → "ko-LÓF".</p>`,
      items: [{ en: 'get up', ipa: 'ˌgɛt ˈʌp' }, { en: 'eat out', ipa: 'ˌit ˈaʊt' }, { en: 'call off', ipa: 'ˌkɔl ˈɔf' }, { en: "Let's meet up on Saturday.", ipa: 'lɛts ˌmit ˈʌp ɑn ˈsætərˌdeɪ' }] },
    { type: 'secrets', items: [
      { t: 'Mensajes entre amigos', d: '"Wanna hang out?" "Let\'s meet up later!" son mensajes típicos. Con estos dos ya puedes hacer planes en inglés informal.' },
      { t: 'show up vs appear', d: 'Para personas que llegan (o no) a una cita, usa show up: "She didn\'t show up." Appear suena raro en ese contexto.' },
      { t: 'En la tienda', d: '"Can I try this on?" y "Where are the fitting rooms?" (probadores) son las dos frases clave para comprar ropa.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: planes por mensajes', lines: [
      { who: 'Kai', en: 'Hey! Wanna hang out this weekend?', es: '¡Hola! ¿Quieres que nos juntemos este fin de semana?' },
      { who: 'You', en: "Sure! The concert on Saturday sold out, though.", es: '¡Claro! Aunque las entradas del concierto del sábado se agotaron.' },
      { who: 'Kai', en: "No worries. Let's eat out. There's a new Thai place downtown.", es: 'No pasa nada. Comamos fuera. Hay un restaurante tailandés nuevo en el centro.' },
      { who: 'You', en: "Great. Let's meet up at seven. And please show up on time this time!", es: 'Genial. Quedamos a las siete. ¡Y esta vez llega a tiempo, por favor!' },
      { who: 'Kai', en: "Ha ha, I will. Oh, and I'll pay you back the money for the taxi.", es: 'Jaja, lo haré. Ah, y te devuelvo el dinero del taxi.' },
      { who: 'You', en: "Perfect. If it rains, we can stay in and watch a movie.", es: 'Perfecto. Si llueve, podemos quedarnos en casa y ver una peli.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Can I try this on?" se dice…', options: ['en una tienda de ropa', 'en un restaurante'], answer: 0, explain: 'Probarse ropa.' },
    { type: 'mc', q: '"He didn\'t show up" =', options: ['No apareció.', 'No lo mostró.'], answer: 0, explain: 'show up.' },
    { type: 'mc', q: '"They called off the match" =', options: ['Cancelaron el partido.', 'Llamaron al partido.'], answer: 0, explain: 'call off.' },
    { type: 'fill', q: "Let's stay ___ tonight. (en casa)", answers: ['in'], explain: 'stay in.' },
    { type: 'fill', q: "I'll pay you ___ tomorrow. (devolver)", answers: ['back'], explain: 'pay back.' },
    { type: 'fill', q: 'Tidy ___ your room. (ordena)', answers: ['up'], explain: 'tidy up.' },
    { type: 'match', pairs: [['hang out', 'pasar el rato'], ['sell out', 'agotarse'], ['eat out', 'comer fuera'], ['get up', 'levantarse']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Can I try on this jacket? — Sure, try on it."', answers: ['Can I try on this jacket? — Sure, try it on.', 'Can I try on this jacket? Sure, try it on.', 'Sure, try it on.', 'Sure, try it on'], explain: 'try it on.' },
    { type: 'translate', dir: 'es-en', q: 'Juntémonos el sábado.', answers: ["Let's meet up on Saturday", "Let's meet on Saturday", "Let's hang out on Saturday"], explain: 'meet up.' },
    { type: 'speak', say: "Wanna hang out this weekend? Let's meet up at seven.", es: 'Propón un plan.' },
    { type: 'write', q: 'Escribe un mensaje a un amigo proponiendo un plan para el fin de semana. Usa al menos 4 phrasal verbs de la unidad.', model: "Hey! Do you want to hang out on Sunday? We could eat out at that new pizza place and then go to the market. Let's meet up at one. If it rains, we can stay in and play board games. Don't forget: you have to pay me back for the movie tickets!", checklist: ['Usé al menos 4 phrasal verbs', 'Propuse hora y lugar', 'Usé un plan alternativo'] }
  ],
  test: [
    { type: 'mc', q: 'Probar comida se dice…', options: ['try the soup', 'try on the soup'], answer: 0, explain: 'try on = ropa.' },
    { type: 'mc', q: '"Turn the heating up" =', options: ['Sube la calefacción.', 'Apaga la calefacción.'], answer: 0, explain: 'turn up.' },
    { type: 'mc', q: 'Informal, "pasar el rato":', options: ['hang out', 'hang up'], answer: 0, explain: 'hang up = colgar el teléfono.' },
    { type: 'mc', q: '"The tickets sold out in an hour" =', options: ['Se agotaron en una hora.', 'Las vendieron fuera.'], answer: 0, explain: 'sell out.' },
    { type: 'listen', say: "Let's meet up at seven. And please show up on time!", options: ["Let's meet up at seven. And please show up on time!", "Let's meet up at eleven. And please show up on time!", "Let's eat out at seven. And please call me on time!"], answer: 0, explain: 'meet up / seven.' },
    { type: 'fill', q: 'We eat ___ on Fridays. (fuera)', answers: ['out'], explain: 'eat out.' },
    { type: 'fill', q: 'They called ___ the match. (cancelaron)', answers: ['off'], explain: 'call off.' },
    { type: 'fix', q: 'Corrige: "I wake up at 6 and I get up of bed at 6:15."', answers: ['I wake up at 6 and I get up at 6:15.', 'I wake up at 6 and get up at 6:15.', 'I wake up at 6 and I get out of bed at 6:15.'], explain: 'get up (sin of bed) / get out of bed.' },
    { type: 'translate', dir: 'es-en', q: 'Sube el volumen, por favor.', answers: ['Turn up the volume, please', 'Turn the volume up, please', 'Please turn up the volume', 'Please turn the volume up'], explain: 'turn up.' },
    { type: 'order', words: ['this', 'Can', 'try', 'I', 'on'], answer: 'Can I try this on', explain: 'try on.' }
  ],
  summary: {
    rules: ['Rutina: get up, eat out, stay in.', 'Casa: turn up/down, tidy up.', 'Social: hang out, meet up, show up, call off.'],
    avoid: ['try on para comida.', 'appear para personas que llegan.', 'Confundir hang out y hang up.'],
    remember: '"Wanna hang out?" = tu primer plan en inglés informal.'
  },
  sources: [
    { name: 'Wikipedia — English phrasal verbs', url: 'https://en.wikipedia.org/wiki/English_phrasal_verbs' },
    { name: 'Wikipedia — Phrasal verb', url: 'https://en.wikipedia.org/wiki/Phrasal_verb' }
  ],
  verification: 'Significados de uso estándar de los phrasal verbs cotidianos según diccionarios para estudiantes; estructura revisada con los artículos citados. Personajes y lugares ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
