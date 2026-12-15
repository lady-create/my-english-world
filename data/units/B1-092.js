export default {
  id: 'B1-092',
  objective: 'Integrar la comprensión auditiva B1: anuncios, mensajes, conversaciones y una mini charla; entender idea general, detalles, cambios de plan, opiniones y formas reducidas del habla rápida.',
  learn: [
    'Antes de escuchar: lee las preguntas, predice el vocabulario y piensa qué tipo de dato buscas (hora, lugar, opinión).',
    'Durante: no te detengas en palabras desconocidas; escucha las palabras señal (but, actually, instead, so).',
    'Opiniones: I\'m not sure about…, To be honest…, I\'d rather… indican la actitud del hablante.',
    'Habla rápida: gonna, wanna, I\'d (I would/I had), would\'ve, didja (did you), lemme (let me).'
  ],
  realLife: 'Seguir conversaciones entre nativos, reuniones, podcasts y anuncios, y aprobar la parte auditiva de exámenes B1.',
  prereq: ['B1-082 Listening for Gist and Detail', 'B1-029 How \'d Sounds', 'B1-087 Phone and Video Calls'],
  sections: [
    { type: 'text', title: '1. Tipos de audio y qué buscar', html: `
<table class="t"><tr><th>Audio</th><th>Qué suelen preguntar</th><th>Palabras señal</th></tr>
<tr><td>Anuncio</td><td>Cambios, horas, lugares</td><td><i>now, instead, due to, please</i></td></tr>
<tr><td>Mensaje de voz</td><td>Qué pide, cuándo, dónde</td><td><i>Could you…, call me back, by</i></td></tr>
<tr><td>Conversación</td><td>Decisión final, opiniones</td><td><i>Actually, I'd rather, OK then, let's</i></td></tr>
<tr><td>Mini charla</td><td>Idea principal, ejemplos</td><td><i>Today I'll talk about, for example, so</i></td></tr></table>
<div class="card inner"><p><b>Formas reducidas:</b> <i>I'm gonna</i> = I'm going to · <i>wanna</i> = want to · <i>lemme</i> = let me · <i>didja</i> = did you · <i>whaddaya</i> = what do you · <i>I'd</i> = I would / I had.</p></div>` },
    { type: 'text', title: '2. Transcripciones (lee después de escuchar)', html: `
<div class="card inner"><p><b>Audio A — Anuncio:</b> <i>"Good afternoon, passengers. Due to strong winds, flight 418 to Isla Bonita has been delayed until 6:45. Passengers are kindly asked to wait at gate 12 instead of gate 9. We apologize for the inconvenience."</i></p></div>
<div class="card inner"><p><b>Audio B — Conversación:</b> <i>A: "Wanna go to the cinema tonight?" B: "I'd love to, but I'm really tired. Could we go tomorrow instead?" A: "Sure. Lemme check the times… There's one at 8:15." B: "Perfect. I'm gonna book the tickets now."</i></p></div>
<div class="card inner"><p><b>Audio C — Mini charla:</b> <i>"Today I'd like to talk about sleep. Most adults need between seven and nine hours a night, but many people sleep less than six. The biggest problem? Screens. The light from phones tells our brain it's still daytime. So, my advice is simple: switch off your phone an hour before bed."</i></p></div>
<p><small>Audios escritos para esta unidad; lugares y personas ficticios. La recomendación de 7–9 horas para adultos coincide con las guías de salud del sueño.</small></p>` },
    { type: 'vocab', title: '3. Vocabulario de los audios', items: [
      { en: 'due to', es: 'debido a', sounds: 'DÚ tu', ipa: 'ˈdu tu', ex: 'Due to strong winds, the flight is delayed.', exEs: 'Debido a fuertes vientos, el vuelo se retrasa.', notes: '' },
      { en: 'kindly', es: 'amablemente (fórmula cortés)', sounds: 'KÁIND-li', ipa: 'ˈkaɪndli', ex: 'Passengers are kindly asked to wait.', exEs: 'Se ruega a los pasajeros que esperen.', notes: '' },
      { en: 'inconvenience', es: 'molestia', sounds: 'in-kon-VÍI-niens', ipa: 'ˌɪnkənˈvinjəns', ex: 'We apologize for the inconvenience.', exEs: 'Disculpen las molestias.', notes: '' },
      { en: 'gate', es: 'puerta de embarque', sounds: 'GUÉIT', ipa: 'ˈgeɪt', ex: 'Please go to gate 12.', exEs: 'Diríjanse a la puerta 12.', notes: '' },
      { en: "I'd love to, but…", es: 'Me encantaría, pero…', sounds: 'aid LÁV tu bat', ipa: 'aɪd ˈlʌv tu bət', ex: "I'd love to, but I'm busy.", exEs: 'Me encantaría, pero estoy ocupado.', notes: 'Rechazo amable.' },
      { en: 'gonna / wanna', es: 'going to / want to (hablado)', sounds: 'GÁ-na / UÓ-na', ipa: 'ˈgʌnə / ˈwɑnə', ex: "I'm gonna book the tickets.", exEs: 'Voy a reservar las entradas.', notes: 'No escribir en textos formales.' },
      { en: 'lemme', es: 'déjame (let me)', sounds: 'LÉ-mi', ipa: 'ˈlɛmi', ex: 'Lemme check.', exEs: 'Déjame ver.', notes: 'Hablado.' },
      { en: 'brain', es: 'cerebro', sounds: 'BRÉIN', ipa: 'ˈbreɪn', ex: 'Light affects your brain.', exEs: 'La luz afecta a tu cerebro.', notes: '' },
      { en: 'daytime', es: 'de día', sounds: 'DÉI-taim', ipa: 'ˈdeɪˌtaɪm', ex: 'Your brain thinks it is daytime.', exEs: 'Tu cerebro cree que es de día.', notes: '' },
      { en: 'advice', es: 'consejo', sounds: 'ad-VÁIS', ipa: 'ədˈvaɪs', ex: 'My advice is simple.', exEs: 'Mi consejo es sencillo.', notes: '' },
      { en: 'to be honest', es: 'para ser sincero', sounds: 'tu bi Ó-nest', ipa: 'tə bi ˈɑnəst', ex: "To be honest, I'm not sure.", exEs: 'Para ser sincero, no estoy seguro.', notes: 'h muda.' },
      { en: "I'd rather", es: 'preferiría', sounds: 'aid RÁ-zer', ipa: 'aɪd ˈræðər', ex: "I'd rather stay home.", exEs: 'Preferiría quedarme en casa.', notes: '+ verbo base.' }
    ] },
    { type: 'pron', title: '4. Habla rápida', html: `<p>Practica reconocer las formas reducidas: <i>want to</i> → /ˈwɑnə/, <i>going to</i> → /ˈgʌnə/, <i>let me</i> → /ˈlɛmi/, <i>did you</i> → /ˈdɪdʒə/. Úsalas al hablar con amigos; en textos escritos formales, escribe la forma completa.</p>`,
      items: [{ en: 'Wanna go to the cinema?', ipa: 'ˈwɑnə ˈgoʊ tə ðə ˈsɪnəmə' }, { en: "I'm gonna book the tickets.", ipa: 'aɪm ˈgʌnə ˈbʊk ðə ˈtɪkəts' }, { en: 'Lemme check.', ipa: 'ˈlɛmi ˈtʃɛk' }, { en: 'Did you see it?', ipa: 'ˈdɪdʒə ˈsi ɪt' }] },
    { type: 'secrets', items: [
      { t: 'Escucha dos veces', d: 'En la primera escucha, la idea general. En la segunda, confirma los detalles. Así funcionan la mayoría de los exámenes B1.' },
      { t: '"I\'d love to, but…" = no', d: 'En inglés, los rechazos suelen ser indirectos. Si oyes "I\'d love to, but…", la respuesta probablemente es no (o no ahora).' },
      { t: 'Podcasts para aprendices', d: 'Escucha 10 minutos al día de podcasts con transcripción. Primero sin leer, luego leyendo, y por último repitiendo frases (shadowing).' }
    ] },
    { type: 'dialogue', title: '5. Después del audio', lines: [
      { who: 'Friend', en: 'Didja hear that? Our flight is delayed.', es: '¿Oíste eso? Nuestro vuelo está retrasado.' },
      { who: 'You', en: 'Yes, due to strong winds. Until 6:45.', es: 'Sí, debido a los fuertes vientos. Hasta las 6:45.' },
      { who: 'Friend', en: 'And we have to go to gate 9, right?', es: 'Y tenemos que ir a la puerta 9, ¿no?' },
      { who: 'You', en: 'No, gate 12 instead of gate 9.', es: 'No, a la puerta 12 en lugar de la 9.' },
      { who: 'Friend', en: "OK. Wanna get something to eat while we wait?", es: 'Vale. ¿Quieres comer algo mientras esperamos?' },
      { who: 'You', en: "To be honest, I'd rather sleep a bit. I'm exhausted.", es: 'Para ser sincera, preferiría dormir un poco. Estoy agotada.' }
    ] }
  ],
  practice: [
    { type: 'listen', loose: true, q: 'Audio A: ¿por qué se retrasa el vuelo?', say: 'Due to strong winds, flight 418 to Isla Bonita has been delayed until 6:45.', options: ['Por fuertes vientos', 'Por un problema técnico', 'Por huelga'], answer: 0, explain: 'Due to strong winds.' },
    { type: 'listen', loose: true, q: 'Audio A: ¿a qué puerta deben ir?', say: 'Passengers are kindly asked to wait at gate 12 instead of gate 9.', options: ['12', '9', '418'], answer: 0, explain: 'instead of gate 9.' },
    { type: 'listen', loose: true, q: 'Audio B: ¿cuándo irán al cine?', say: "I'd love to, but I'm really tired. Could we go tomorrow instead?", options: ['Mañana', 'Esta noche', 'Nunca'], answer: 0, explain: 'tomorrow instead.' },
    { type: 'listen', loose: true, q: 'Audio C: ¿cuál es el consejo?', say: 'So, my advice is simple: switch off your phone an hour before bed.', options: ['Apagar el teléfono una hora antes de dormir', 'Dormir menos de seis horas', 'Usar el teléfono en la cama'], answer: 0, explain: 'switch off your phone.' },
    { type: 'listen-type', say: "I'm going to book the tickets now.", answers: ["I'm going to book the tickets now", 'I am going to book the tickets now', "I'm gonna book the tickets now"], explain: 'gonna = going to.' },
    { type: 'fill', q: 'We apologize for the ___ . (molestias)', answers: ['inconvenience'], explain: 'inconvenience.' },
    { type: 'fill', q: "I'd ___ stay home. (preferiría)", answers: ['rather'], explain: "I'd rather." },
    { type: 'match', pairs: [['due to', 'debido a'], ['brain', 'cerebro'], ['lemme', 'déjame'], ['daytime', 'de día']], explain: 'Vocabulario.' },
    { type: 'speak', say: "I'd love to, but I'm really tired. Could we go tomorrow instead?", es: 'Rechaza con amabilidad.' },
    { type: 'write', q: 'Escribe la transcripción de un anuncio de aeropuerto o estación (3–4 oraciones) con un retraso, una causa y un cambio de puerta o andén.', model: "Good evening, passengers. Due to a technical problem, the 9:20 train to Valle Alto has been delayed by forty minutes. The train will now leave from platform 3 instead of platform 7. We apologize for the inconvenience.", checklist: ['Causa con due to', 'Nueva hora', 'Cambio con instead of', 'Disculpa formal'] }
  ],
  test: [
    { type: 'listen', loose: true, q: '¿Hasta qué hora está retrasado el vuelo?', say: 'Flight 418 to Isla Bonita has been delayed until 6:45.', options: ['6:45', '4:18', '6:15'], answer: 0, explain: 'until 6:45.' },
    { type: 'listen', loose: true, q: '¿A qué hora es la película?', say: "Lemme check the times. There's one at 8:15.", options: ['8:15', '8:50', '7:15'], answer: 0, explain: '8:15.' },
    { type: 'listen', loose: true, q: '¿Cuántas horas necesitan dormir la mayoría de adultos, según la charla?', say: 'Most adults need between seven and nine hours a night, but many people sleep less than six.', options: ['Entre 7 y 9', 'Menos de 6', 'Exactamente 6'], answer: 0, explain: 'between seven and nine.' },
    { type: 'listen', loose: true, q: 'Según la charla, ¿cuál es el mayor problema?', say: "The biggest problem? Screens. The light from phones tells our brain it's still daytime.", options: ['Las pantallas', 'El ruido', 'El café'], answer: 0, explain: 'Screens.' },
    { type: 'listen', loose: true, q: '¿Qué quiere decir la persona?', say: "To be honest, I'd rather stay home tonight.", options: ['Prefiere quedarse en casa.', 'Quiere salir.', 'Ya salió.'], answer: 0, explain: "I'd rather stay home." },
    { type: 'listen-type', say: 'Do you want to go to the cinema tonight?', answers: ['Do you want to go to the cinema tonight', 'Do you want to go to the movies tonight', 'Do you wanna go to the cinema tonight'], explain: 'wanna = want to.' },
    { type: 'listen-type', say: 'Let me check the times.', answers: ['Let me check the times', 'Lemme check the times'], explain: 'lemme = let me.' },
    { type: 'mc', q: '"I\'d love to, but…" normalmente significa…', options: ['un rechazo amable', 'un sí entusiasta'], answer: 0, explain: 'Rechazo.' },
    { type: 'mc', q: '"gonna" en un correo formal:', options: ['No se debe escribir.', 'Es lo correcto.'], answer: 0, explain: 'Forma hablada.' },
    { type: 'fill', q: '___ to strong winds, the flight is delayed. (debido)', answers: ['Due'], explain: 'Due to.' }
  ],
  summary: {
    rules: ['Lee las preguntas antes; dos escuchas: idea general y detalles.', 'Palabras señal: instead, actually, but, so.', 'Reconoce gonna, wanna, lemme, didja.'],
    avoid: ['Detenerte en una palabra.', 'Elegir la primera opción que oyes.', 'Escribir gonna/wanna en textos formales.'],
    remember: '"I\'d love to, but…" casi siempre es un no.'
  },
  sources: [
    { name: 'Wikipedia — Sleep (adult sleep duration)', url: 'https://en.wikipedia.org/wiki/Sleep' },
    { name: 'Wikipedia — Connected speech', url: 'https://en.wikipedia.org/wiki/Connected_speech' }
  ],
  verification: 'Audios originales escritos para la unidad (lugares y personas ficticios). Dato de 7–9 horas de sueño para adultos y efecto de la luz de las pantallas según el artículo sobre el sueño; procesos del habla conectada (elisión, asimilación, coalescencia) según su artículo; gonna/wanna/lemme como formas coloquiales de uso común (el artículo no las lista). Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
