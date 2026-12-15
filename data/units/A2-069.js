export default {
  id: 'A2-069',
  objective: 'Elegir con seguridad entre -ing y to + verbo, y entender los verbos que cambian de significado: stop, remember y forget.',
  learn: [
    'Repaso: enjoy / finish / avoid / mind + -ing; want / decide / hope / plan + to.',
    'Preposición + -ing; propósito y adjetivos + to.',
    'stop doing (dejar de) ≠ stop to do (parar para hacer).',
    'remember / forget to do (algo pendiente) ≠ remember doing (un recuerdo).'
  ],
  realLife: 'Para hablar sin dudar de tus hábitos, planes y recuerdos, y para no confundir mensajes como "I stopped to smoke" (paré para fumar) y "I stopped smoking" (dejé de fumar).',
  prereq: ['A2-062 Verbs + -ing', 'A2-063 Verbs + To', 'A2-066 Prepositions + -ing'],
  sections: [
    { type: 'grammar', title: '1. Mapa de patrones verbales', html: `
<table class="t"><tr><th>Patrón</th><th>Verbos y palabras</th><th>Ejemplo</th></tr>
<tr><td><b>+ -ing</b></td><td>enjoy, finish, mind, keep, avoid, practice, miss, suggest, can't stand</td><td>I avoid <b>eating</b> late.</td></tr>
<tr><td><b>+ to</b></td><td>want, need, decide, hope, plan, promise, agree, refuse, learn, offer, afford</td><td>I decided <b>to stay</b>.</td></tr>
<tr><td><b>+ persona + to</b></td><td>want, ask, tell, need, expect, remind, allow</td><td>She asked me <b>to wait</b>.</td></tr>
<tr><td><b>preposición + -ing</b></td><td>good at, interested in, before, after, without, instead of</td><td>Thanks for <b>coming</b>.</td></tr>
<tr><td><b>adjetivo + to</b></td><td>easy, hard, important, happy, sorry, ready</td><td>It's easy <b>to learn</b>.</td></tr>
<tr><td><b>propósito</b></td><td>to (= para)</td><td>I came <b>to study</b>.</td></tr>
<tr><td><b>las dos (casi igual)</b></td><td>like, love, hate, start, begin</td><td>It started <b>raining</b> / <b>to rain</b>.</td></tr></table>` },
    { type: 'grammar', title: '2. Verbos que cambian de significado', html: `
<div class="card inner"><p><b>stop</b></p>
<p><i>I stopped <b>smoking</b>.</i> → Dejé de fumar. (ya no fumo)</p>
<p><i>I stopped <b>to smoke</b>.</i> → Paré (lo que hacía) <b>para</b> fumar. (propósito)</p></div>
<div class="card inner"><p><b>remember / forget</b></p>
<p><i>Remember <b>to buy</b> milk.</i> → Acuérdate de comprar leche. (algo que <b>todavía</b> hay que hacer)</p>
<p><i>I remember <b>buying</b> milk.</i> → Recuerdo haber comprado leche. (un recuerdo del <b>pasado</b>)</p>
<p><i>I forgot <b>to call</b> her.</i> → Me olvidé de llamarla. (no la llamé)</p></div>
<p><b>Truco:</b> <b>to</b> mira hacia <b>adelante</b> (una tarea, un propósito); <b>-ing</b> mira la acción misma o hacia <b>atrás</b> (un recuerdo, algo que ya hacías).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'remember to', es: 'acordarse de (una tarea)', sounds: 'ri-MÉM-ber tu', ipa: 'rɪˈmɛmbər tə', ex: 'Remember to lock the door.', exEs: 'Acuérdate de cerrar la puerta con llave.', notes: 'Tarea pendiente.' },
      { en: 'remember doing', es: 'recordar haber hecho', sounds: 'ri-MÉM-ber DÚ-ing', ipa: 'rɪˈmɛmbər ˈduɪŋ', ex: 'I remember meeting him in 2019.', exEs: 'Recuerdo haberlo conocido en 2019.', notes: 'Recuerdo.' },
      { en: 'stop doing', es: 'dejar de hacer', sounds: 'STAP DÚ-ing', ipa: 'ˈstɑp ˈduɪŋ', ex: 'She stopped eating meat.', exEs: 'Dejó de comer carne.', notes: '' },
      { en: 'stop to do', es: 'parar para hacer', sounds: 'STAP tu DÚ', ipa: 'ˈstɑp tə ˈdu', ex: 'We stopped to buy water.', exEs: 'Paramos para comprar agua.', notes: 'Propósito.' },
      { en: 'start', es: 'empezar', sounds: 'STÁRT', ipa: 'ˈstɑrt', ex: 'It started raining. / It started to rain.', exEs: 'Empezó a llover.', notes: 'Las dos formas.' },
      { en: 'begin', es: 'comenzar', sounds: 'bi-GUÍN', ipa: 'bɪˈɡɪn', ex: 'The baby began to cry.', exEs: 'El bebé comenzó a llorar.', notes: 'Pasado: began.' },
      { en: 'lock', es: 'cerrar con llave', sounds: 'LÁK', ipa: 'ˈlɑk', ex: "Don't forget to lock the car.", exEs: 'No olvides cerrar el carro.', notes: '' },
      { en: 'turn off', es: 'apagar', sounds: 'tern ÁF', ipa: 'ˌtɜrn ˈɔf', ex: 'Remember to turn off the lights.', exEs: 'Acuérdate de apagar las luces.', notes: '' },
      { en: 'take a break', es: 'tomar un descanso', sounds: 'téik a BRÉIK', ipa: 'ˈteɪk ə ˈbreɪk', ex: 'We stopped to take a break.', exEs: 'Paramos para descansar.', notes: '' },
      { en: 'gas station', es: 'grifo, gasolinera', sounds: 'GÆS stéi-shon', ipa: 'ˈɡæs ˌsteɪʃən', ex: 'We stopped at a gas station to buy snacks.', exEs: 'Paramos en un grifo para comprar snacks.', notes: 'Reino Unido: petrol station.' },
      { en: 'childhood', es: 'infancia', sounds: 'CHÁILD-jud', ipa: 'ˈtʃaɪldˌhʊd', ex: 'I remember playing in the park in my childhood.', exEs: 'Recuerdo jugar en el parque en mi infancia.', notes: '' },
      { en: 'on the way', es: 'en el camino', sounds: 'on de UÉI', ipa: 'ɑn ðə ˈweɪ', ex: 'We stopped to eat on the way.', exEs: 'Paramos a comer en el camino.', notes: '' }
    ] },
    { type: 'pron', title: '4. Escucha la diferencia', html: `<p>La diferencia está en una palabra pequeña: <b>to</b> (débil) o la terminación <b>-ing</b>. Escucha con atención el final del verbo.</p>`,
      items: [{ en: 'I stopped smoking.', ipa: 'aɪ ˈstɑpt ˈsmoʊkɪŋ' }, { en: 'I stopped to smoke.', ipa: 'aɪ ˈstɑpt tə ˈsmoʊk' }, { en: 'Remember to call.', ipa: 'rɪˈmɛmbər tə ˈkɔl' }, { en: 'I remember calling.', ipa: 'aɪ rɪˈmɛmbər ˈkɔlɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'Hacia adelante vs. la acción misma', d: 'Usa esta idea solo como ayuda para recordar: to suele apuntar a algo que todavía no pasa (plan, propósito, tarea); -ing suele nombrar la actividad o un recuerdo. No funciona con todos los verbos, pero ayuda mucho con stop, remember y forget.' },
      { t: 'Un mensaje que confunde', d: '"I stopped to talk to him" = paré para hablar con él. "I stopped talking to him" = dejé de hablarle. ¡Un cambio pequeño, un significado opuesto!' },
      { t: 'Listas mentales', d: 'Aprende los verbos en mini-frases completas: "enjoy doing", "decide to do", "good at doing". Así el patrón sale solo.' },
      { t: 'Start y begin', d: 'Con start, begin, like, love y hate puedes usar -ing o to sin cambio importante de significado. ¡Menos cosas que memorizar!' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un viaje por carretera', lines: [
      { who: 'Sofía', en: 'Did you remember to bring the map?', es: '¿Te acordaste de traer el mapa?' },
      { who: 'You', en: "Oh no, I forgot to bring it! But I remember seeing the route on my phone.", es: '¡Ay no, me olvidé de traerlo! Pero recuerdo haber visto la ruta en mi celular.' },
      { who: 'Sofía', en: "OK. I'm tired. Can we stop to take a break?", es: 'Bueno. Estoy cansada. ¿Podemos parar para descansar?' },
      { who: 'You', en: "Sure. Let's stop at the gas station to buy some water.", es: 'Claro. Paremos en el grifo para comprar agua.' },
      { who: 'Sofía', en: 'Good idea. And please stop checking your messages while you drive!', es: 'Buena idea. ¡Y por favor deja de revisar tus mensajes mientras manejas!' },
      { who: 'You', en: "You're right. I promise to stop.", es: 'Tienes razón. Prometo dejar de hacerlo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I enjoy ___ and I want ___ Italian.', options: ['to cook / learning', 'cooking / to learn', 'cook / learn'], answer: 1, explain: 'enjoy + -ing; want + to.' },
    { type: 'mc', q: '"Dejé de fumar":', options: ['I stopped to smoke.', 'I stopped smoking.'], answer: 1, explain: 'stop + -ing = dejar de.' },
    { type: 'mc', q: '"Acuérdate de llamar a tu mamá":', options: ['Remember calling your mom.', 'Remember to call your mom.'], answer: 1, explain: 'Tarea pendiente: to.' },
    { type: 'fill', q: 'We stopped ___ some water. (buy)', answers: ['to buy'], explain: 'Propósito: to.' },
    { type: 'fill', q: 'I remember ___ him at a party in 2019. (meet)', answers: ['meeting'], explain: 'Recuerdo: -ing.' },
    { type: 'fill', q: "She's good at ___ . (draw)", answers: ['drawing'], explain: 'Preposición + -ing.' },
    { type: 'match', pairs: [['stop doing', 'dejar de hacer'], ['stop to do', 'parar para hacer'], ['remember to do', 'acordarse de hacer'], ['remember doing', 'recordar haber hecho']], explain: 'Cambio de significado.' },
    { type: 'fix', q: 'Corrige: "I decided buying a car and I enjoy to drive it."', answers: ['I decided to buy a car and I enjoy driving it.', 'I decided to buy a car and I enjoy driving it'], explain: 'decide + to; enjoy + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Me olvidé de apagar las luces.', answers: ['I forgot to turn off the lights', 'I forgot to turn the lights off', 'I forgot to turn off the lights.'], explain: 'forget + to.' },
    { type: 'write', q: 'Escribe 4 oraciones: algo que dejaste de hacer, algo que paraste para hacer, algo que debes recordar hacer y un recuerdo de tu infancia.', model: 'I stopped drinking soda last year. Yesterday I stopped to buy flowers for my mom. I must remember to pay the electricity bill. I remember playing with my cousins in Chiclayo.', checklist: ['stop + -ing y stop + to', 'remember + to y remember + -ing', 'Pasado simple bien formado'] }
  ],
  test: [
    { type: 'mc', q: 'They agreed ___ us and suggested ___ a taxi.', options: ['helping / to take', 'to help / taking', 'help / take'], answer: 1, explain: 'agree + to; suggest + -ing.' },
    { type: 'mc', q: '"We stopped to eat" significa…', options: ['Dejamos de comer.', 'Paramos para comer.'], answer: 1, explain: 'stop + to = propósito.' },
    { type: 'mc', q: '"I remember visiting Cusco as a child" habla de…', options: ['un recuerdo', 'una tarea pendiente'], answer: 0, explain: 'remember + -ing.' },
    { type: 'mc', q: '¿Cuál NO es correcta?', options: ['It started raining.', 'It started to rain.', 'It started rain.'], answer: 2, explain: 'start + -ing o to.' },
    { type: 'listen', say: 'Please stop talking.', options: ['Please stop talking.', 'Please stop to talk.', 'Please start talking.'], answer: 0, explain: 'stop + -ing.' },
    { type: 'fill', q: "Don't forget ___ the door. (lock)", answers: ['to lock'], explain: 'forget + to.' },
    { type: 'fill', q: 'My boss wants me ___ early. (arrive)', answers: ['to arrive'], explain: 'want + persona + to.' },
    { type: 'fix', q: 'Corrige: "Thanks for invite me. I\'m happy coming."', answers: ["Thanks for inviting me. I'm happy to come.", "Thanks for inviting me. I am happy to come.", "Thanks for inviting me. I'm happy to come"], explain: 'for + -ing; happy + to.' },
    { type: 'translate', dir: 'es-en', q: 'Dejó de comer carne.', answers: ['She stopped eating meat', 'He stopped eating meat', 'She stopped eating meat.', 'He stopped eating meat.'], explain: 'stop + -ing.' },
    { type: 'order', words: ['the', 'Remember', 'off', 'turn', 'lights', 'to'], answer: 'Remember to turn off the lights', explain: 'remember + to.' }
  ],
  summary: {
    rules: ['-ing: enjoy, finish, mind, keep, avoid, miss, suggest + preposiciones.', 'to: want, decide, hope, plan, promise, agree, refuse + adjetivos + propósito.', 'stop -ing (dejar de) / stop to (parar para).', 'remember/forget to (tarea) / remember -ing (recuerdo).'],
    avoid: ['"I decided buying".', '"I enjoy to…".', 'Confundir stop smoking con stop to smoke.'],
    remember: 'to → adelante; -ing → la acción o el recuerdo.'
  },
  sources: [
    { name: 'British Council LearnEnglish — Verbs followed by -ing or infinitive', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/verbs-followed-ing-or-infinitive' },
    { name: 'Oxford Learner\'s Dictionaries — remember', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/remember' }
  ],
  verification: 'Contraste stop/remember/forget + -ing o to verificado con las entradas del diccionario Oxford (remember to do / remember doing). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
