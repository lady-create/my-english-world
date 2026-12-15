export default {
  id: 'A1-092',
  objective: 'Entender audios cortos A1 (anuncios, mensajes de voz, conversaciones sencillas) captando números, horas, lugares y la idea principal, con estrategias de escucha.',
  learn: [
    'Antes de escuchar: lee la pregunta y predice qué tipo de dato vas a oír.',
    'Mientras escuchas: concéntrate en las palabras fuertes (sustantivos, verbos, números).',
    'Números difíciles: 13 vs. 30, 15 vs. 50 (el acento cambia).',
    'Después: si dudas, elige la opción que encaja con el contexto general.'
  ],
  realLife: 'Para entender anuncios en el aeropuerto, mensajes de voz, instrucciones en una tienda y lo que te dicen por teléfono.',
  prereq: ['A1-089 Sentence Stress and Rhythm', 'A1-087 Telephone Basics', "A1-062 How Can and Can't Sound"],
  sections: [
    { type: 'text', title: '1. Estrategias de escucha', html: `
<table class="t"><tr><th>Momento</th><th>Qué haces</th></tr>
<tr><td><b>Antes</b></td><td>Lee la pregunta. ¿Buscas una hora, un precio, un lugar, una persona? Imagina las palabras que podrías oír.</td></tr>
<tr><td><b>Durante</b></td><td>No intentes entender todo. Escucha los golpes fuertes (A1-089). Anota números.</td></tr>
<tr><td><b>Después</b></td><td>Revisa. ¿La respuesta tiene sentido con todo lo que oíste?</td></tr></table>
<p>En esta unidad, los audios usan la voz de tu dispositivo. Puedes repetirlos las veces que quieras: <b>la primera vez</b>, escucha la idea general; <b>la segunda</b>, los detalles.</p>` },
    { type: 'grammar', title: '2. Números que se confunden', html: `
<table class="t"><tr><th>-teen (acento al final)</th><th>-ty (acento al inicio)</th></tr>
<tr><td>thir<b>TEEN</b> (13)</td><td><b>THIR</b>ty (30)</td></tr>
<tr><td>four<b>TEEN</b> (14)</td><td><b>FOR</b>ty (40)</td></tr>
<tr><td>fif<b>TEEN</b> (15)</td><td><b>FIF</b>ty (50)</td></tr>
<tr><td>six<b>TEEN</b> (16)</td><td><b>SIX</b>ty (60)</td></tr></table>
<p>En inglés americano, la t de <i>-ty</i> suena casi como una r suave: <i>thirty</i> ≈ "THÉR-ri". La de <i>-teen</i> es una t clara.</p>
<p>Horas: <i>at a quarter past six</i> (6:15) · <i>at half past seven</i> (7:30, UK) · <i>at seven thirty</i> (7:30) · <i>at ten to nine</i> (8:50).</p>` },
    { type: 'text', title: '3. Lo que vas a escuchar', html: `
<ul>
<li><b>Anuncios:</b> "Attention, please. The train to Boston is now leaving from platform 4."</li>
<li><b>Mensajes de voz:</b> "Hi, it's Mark. Call me back at …"</li>
<li><b>Conversaciones en tiendas y restaurantes:</b> precios, tallas, pedidos.</li>
<li><b>Instrucciones:</b> "Turn left at the bank and go straight."</li>
</ul>
<p>Todos usan estructuras que ya conoces del nivel A1.</p>` },
    { type: 'vocab', title: '4. Vocabulario de anuncios y mensajes', items: [
      { en: 'Attention, please.', es: 'Atención, por favor.', sounds: 'a-TÉN-shon PLÍS', ipa: 'əˈtɛnʃən ˈpliz', ex: 'Attention, please. The store closes in ten minutes.', exEs: 'Atención, por favor. La tienda cierra en diez minutos.', notes: 'Inicio de anuncios.' },
      { en: 'platform', es: 'andén', sounds: 'PLÆT-form', ipa: 'ˈplætˌfɔrm', ex: 'The train leaves from platform 4.', exEs: 'El tren sale del andén 4.', notes: 'US: también track.' },
      { en: 'gate', es: 'puerta de embarque', sounds: 'GUÉIT', ipa: 'ɡeɪt', ex: 'Flight 205 is boarding at gate 12.', exEs: 'El vuelo 205 embarca en la puerta 12.', notes: 'Aeropuerto.' },
      { en: 'boarding', es: 'embarcando', sounds: 'BÓR-ding', ipa: 'ˈbɔrdɪŋ', ex: 'Now boarding.', exEs: 'Embarcando ahora.', notes: '' },
      { en: 'delayed', es: 'retrasado', sounds: 'di-LÉID', ipa: 'dɪˈleɪd', ex: 'The flight is delayed by 30 minutes.', exEs: 'El vuelo está retrasado 30 minutos.', notes: 'canceled = cancelado.' },
      { en: 'leave', es: 'salir, partir', sounds: 'LÍV', ipa: 'liv', ex: 'The bus leaves at 6:15.', exEs: 'El bus sale a las 6:15.', notes: 'live (vivir) /lɪv/ es corta.' },
      { en: 'arrive', es: 'llegar', sounds: 'a-RÁIV', ipa: 'əˈraɪv', ex: 'We arrive at 9 p.m.', exEs: 'Llegamos a las 9 p. m.', notes: 'arrive in (ciudad) / at (lugar).' },
      { en: 'a quarter past', es: 'y cuarto', sounds: 'a KUÓR-rer PÆST', ipa: 'ə ˈkwɔrtər ˈpæst', ex: "It's a quarter past six.", exEs: 'Son las seis y cuarto.', notes: 'US: también a quarter after.' },
      { en: 'half past', es: 'y media', sounds: 'JÆF PÆST', ipa: 'ˈhæf ˈpæst', ex: 'The class starts at half past seven.', exEs: 'La clase empieza a las siete y media.', notes: 'Más británico.' },
      { en: 'thirteen / thirty', es: 'trece / treinta', sounds: 'zer-TÍN / ZÉR-ri', ipa: 'θɜrˈtin / ˈθɜrti', ex: 'Room thirteen, not thirty.', exEs: 'Habitación trece, no treinta.', notes: 'El acento los distingue.' },
      { en: 'fifteen / fifty', es: 'quince / cincuenta', sounds: 'fif-TÍN / FÍF-ti', ipa: 'fɪfˈtin / ˈfɪfti', ex: "It's fifteen dollars.", exEs: 'Son quince dólares.', notes: '' },
      { en: 'voicemail', es: 'buzón de voz', sounds: 'VÓIS-meil', ipa: 'ˈvɔɪsˌmeɪl', ex: 'I left you a voicemail.', exEs: 'Te dejé un mensaje de voz.', notes: '' }
    ] },
    { type: 'pron', title: '5. Pares de números', html: `<p>Escucha cada par y fíjate en dónde cae el acento. Luego repite exagerando la diferencia.</p>`,
      items: [{ en: 'thirteen', ipa: 'θɜrˈtin' }, { en: 'thirty', ipa: 'ˈθɜrti' }, { en: 'fifteen', ipa: 'fɪfˈtin' }, { en: 'fifty', ipa: 'ˈfɪfti' }, { en: 'eighteen, eighty', ipa: 'eɪˈtin ˈeɪti' }] },
    { type: 'secrets', items: [
      { t: 'Pide confirmación de números', d: 'Si dudas entre 13 y 30: "Sorry, one-three or three-zero?" Es lo que hacen los nativos también.' },
      { t: 'Los anuncios repiten', d: 'Los anuncios de aeropuertos y estaciones suelen repetir la información clave (número de vuelo, puerta). Si te pierdes la primera vez, espera la repetición.' },
      { t: 'No te bloquees', d: 'Si no entiendes una palabra, sigue escuchando. Detenerte a pensar en ella te hace perder lo siguiente.' },
      { t: 'Escucha diaria', d: 'Podcasts para principiantes, videos con subtítulos en inglés, canciones lentas. Primero con subtítulos en inglés, después sin ellos.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: en la estación', lines: [
      { who: 'Announcer', en: 'Attention, please. The 6:15 train to Boston is delayed by 30 minutes. It now leaves at 6:45 from platform 4.', es: 'Atención, por favor. El tren de las 6:15 a Boston está retrasado 30 minutos. Ahora sale a las 6:45 del andén 4.' },
      { who: 'You', en: 'Excuse me, did they say platform 4 or 14?', es: 'Disculpe, ¿dijeron andén 4 o 14?' },
      { who: 'Man', en: 'Platform 4. And it leaves at a quarter to seven.', es: 'Andén 4. Y sale a las siete menos cuarto.' },
      { who: 'You', en: 'Thanks! So, thirty minutes late.', es: '¡Gracias! O sea, treinta minutos tarde.' },
      { who: 'Man', en: 'Yes, thirty. Not thirteen, unfortunately!', es: 'Sí, treinta. ¡No trece, por desgracia!' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'thirteen', options: ['thirteen', 'thirty'], answer: 0, explain: 'Acento al final: thirTEEN.' },
    { type: 'listen', say: 'fifty', options: ['fifteen', 'fifty'], answer: 1, explain: 'Acento al inicio: FIFty.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿a qué hora sale el bus?', say: 'The bus leaves at six fifteen.', options: ['6:15', '6:50', '5:15'], answer: 0, explain: 'six fifteen = 6:15.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿en qué puerta embarca el vuelo?', say: 'Flight two oh five is boarding at gate twelve.', options: ['Gate 12', 'Gate 20', 'Gate 5'], answer: 0, explain: 'gate twelve.' },
    { type: 'listen', loose: true, q: 'Escucha el mensaje de voz: ¿cuál es el número de Mark?', say: "Hi, it's Mark. Please call me back at five five five, two three four, nine eight seven six.", options: ['555-234-9876', '555-243-9867', '555-234-6789'], answer: 0, explain: 'Dígito por dígito.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué dice el aviso del museo?', say: 'The museum is closed on Mondays.', options: ['Cerrado los lunes', 'Abierto los lunes', 'Cerrado los domingos'], answer: 0, explain: 'closed on Mondays.' },
    { type: 'listen-type', say: 'It costs forty dollars.', answers: ['It costs forty dollars', 'It costs 40 dollars', 'It costs $40'], explain: 'forty (40).' },
    { type: 'listen-type', say: 'Turn left at the bank.', answers: ['Turn left at the bank'], explain: 'Instrucción de dirección.' },
    { type: 'match', pairs: [['platform', 'andén'], ['gate', 'puerta de embarque'], ['delayed', 'retrasado'], ['voicemail', 'buzón de voz']], explain: 'Vocabulario.' },
    { type: 'speak', say: 'Sorry, did you say thirteen or thirty?', es: 'Perdón, ¿dijo trece o treinta?' }
  ],
  test: [
    { type: 'listen', say: 'thirty', options: ['thirteen', 'thirty'], answer: 1, explain: 'THIRty.' },
    { type: 'listen', say: 'sixteen', options: ['sixteen', 'sixty'], answer: 0, explain: 'sixTEEN.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿a qué hora empieza la clase?', say: 'The class starts at half past seven.', options: ['7:30', '6:30', '7:15'], answer: 0, explain: 'half past seven = 7:30.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿cuánto se retrasa el vuelo?', say: 'The flight is delayed by forty minutes.', options: ['40 minutos', '14 minutos', '4 minutos'], answer: 0, explain: 'forty.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿cuál es tu habitación?', say: 'Your room is on the third floor, room three fifteen.', options: ['Habitación 315', 'Habitación 350', 'Habitación 513'], answer: 0, explain: 'three fifteen.' },
    { type: 'listen', loose: true, q: 'Escucha: ¿qué dice la persona?', say: "Sorry, I can't come to the meeting tomorrow.", options: ['No puede ir a la reunión.', 'Sí puede ir a la reunión.', 'La reunión es hoy.'], answer: 0, explain: "can't fuerte." },
    { type: 'listen', loose: true, q: 'Escucha: ¿cuánto cuestan el café y el sándwich?', say: 'The coffee is three fifty and the sandwich is eight dollars.', options: ['$3.50 y $8', '$3.15 y $8', '$3.50 y $18'], answer: 0, explain: 'three fifty / eight.' },
    { type: 'listen-type', say: 'The store opens at nine.', answers: ['The store opens at nine', 'The store opens at 9'], explain: 'opens at nine.' },
    { type: 'listen-type', say: 'Can I speak to Mr. Brown?', answers: ['Can I speak to Mr. Brown', 'Can I speak to Mr Brown', 'Can I speak to mister Brown'], explain: 'Can I speak to…?' },
    { type: 'mc', q: 'Dudas entre 15 y 50. Lo mejor es…', options: ['adivinar', 'preguntar: "one-five or five-zero?"', 'irte'], answer: 1, explain: 'Pide confirmación.' }
  ],
  summary: {
    rules: ['Antes: lee la pregunta y predice. Durante: palabras fuertes. Después: revisa.', '-teen: acento al final; -ty: al inicio.', 'Anuncios: Attention, please / platform / gate / delayed.', 'Pide confirmación si dudas.'],
    avoid: ['Querer entender cada palabra.', 'Bloquearte con una palabra nueva.', 'Confundir 13 y 30 sin preguntar.'],
    remember: 'Escucha los golpes fuertes: ahí está el mensaje.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — thirteen', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/thirteen' },
    { name: 'Oxford Learner\'s Dictionaries — thirty', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/thirty' },
    { name: 'Consejo de Europa — Marco Común Europeo de Referencia (descriptores A1)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' }
  ],
  verification: 'Pronunciación de los pares -teen/-ty según Oxford (clave americana). Audios generados con la voz del dispositivo; su calidad y acento dependen del sistema. Textos originales con estructuras A1.'
};
