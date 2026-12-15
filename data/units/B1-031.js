export default {
  id: 'B1-031',
  objective: 'Formar y usar la voz pasiva en presente simple (am/is/are + participio) y presente continuo (is/are being + participio).',
  learn: [
    'Pasiva = el foco está en lo que recibe la acción, no en quién la hace: Coffee is grown in Peru.',
    'Presente simple pasivo: am / is / are + participio: English is spoken here.',
    'Presente continuo pasivo: am / is / are + being + participio: The road is being repaired.',
    'Negativa y pregunta con be: It isn\'t made in China. Is breakfast included?'
  ],
  realLife: 'Para entender carteles, etiquetas y menús ("Breakfast is included", "Service is not included", "Made in Peru") y describir productos, procesos y lugares.',
  prereq: ['A2-036 Common Past Participles', 'A2-031 Have + Past Participle'],
  sections: [
    { type: 'grammar', title: '1. Activa y pasiva', html: `
<table class="t"><tr><th>Activa</th><th>Pasiva</th></tr>
<tr><td><i>Farmers <b>grow</b> coffee in Peru.</i></td><td><i>Coffee <b>is grown</b> in Peru.</i></td></tr>
<tr><td><i>People <b>speak</b> Quechua in Cusco.</i></td><td><i>Quechua <b>is spoken</b> in Cusco.</i></td></tr>
<tr><td><i>They <b>are repairing</b> the road.</i></td><td><i>The road <b>is being repaired</b>.</i></td></tr></table>
<p>El objeto de la activa (<i>coffee</i>) pasa a ser el sujeto de la pasiva. El verbo <b>be</b> va en el tiempo de la frase y el verbo principal va en <b>participio</b>.</p>` },
    { type: 'grammar', title: '2. Formas', html: `
<table class="t"><tr><th></th><th>Presente simple</th><th>Presente continuo</th></tr>
<tr><td>Afirmativa</td><td><i>The rooms <b>are cleaned</b> every day.</i></td><td><i>My car <b>is being fixed</b>.</i></td></tr>
<tr><td>Negativa</td><td><i>Tips <b>aren't included</b>.</i></td><td><i>The room <b>isn't being used</b>.</i></td></tr>
<tr><td>Pregunta</td><td><i><b>Is</b> breakfast <b>included</b>?</i></td><td><i><b>Is</b> the meeting <b>being recorded</b>?</i></td></tr></table>
<p>⚠️ No olvides <b>be</b>: ✗ <i>Coffee grown in Peru</i> → ✓ <i>Coffee <b>is</b> grown in Peru.</i></p>
<p>⚠️ No uses do/does: ✗ <i>Does breakfast included?</i> → ✓ <i>Is breakfast included?</i></p>
<p>En español se traduce a menudo con <b>se</b>: <i>Se habla inglés. Se cultiva café.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'grow (grew, grown)', es: 'cultivar', sounds: 'GRÓU', ipa: 'ˈɡroʊ', ex: 'Coffee is grown in Peru.', exEs: 'En Perú se cultiva café.', notes: '' },
      { en: 'include', es: 'incluir', sounds: 'in-KLÚUD', ipa: 'ɪnˈklud', ex: 'Is breakfast included?', exEs: '¿Está incluido el desayuno?', notes: '' },
      { en: 'repair', es: 'reparar', sounds: 'ri-PÉR', ipa: 'rɪˈpɛr', ex: 'The road is being repaired.', exEs: 'Están reparando la carretera.', notes: '' },
      { en: 'make (made)', es: 'fabricar, hacer', sounds: 'MÉIK', ipa: 'ˈmeɪk', ex: 'These sweaters are made by hand.', exEs: 'Estos suéteres están hechos a mano.', notes: '' },
      { en: 'by hand', es: 'a mano', sounds: 'bai JÆND', ipa: 'baɪ ˈhænd', ex: 'They are made by hand.', exEs: 'Están hechos a mano.', notes: '' },
      { en: 'record', es: 'grabar', sounds: 'ri-KÓRD', ipa: 'rɪˈkɔrd', ex: 'Is the meeting being recorded?', exEs: '¿Se está grabando la reunión?', notes: 'Sustantivo: RE-cord.' },
      { en: 'tip', es: 'propina', sounds: 'TÍP', ipa: 'ˈtɪp', ex: "Tips aren't included.", exEs: 'Las propinas no están incluidas.', notes: '' },
      { en: 'export', es: 'exportar', sounds: 'ik-SPÓRT', ipa: 'ɪkˈspɔrt', ex: 'Quinoa is exported to many countries.', exEs: 'La quinua se exporta a muchos países.', notes: 'Sustantivo: EX-port.' },
      { en: 'serve', es: 'servir', sounds: 'SÉRV', ipa: 'ˈsərv', ex: 'Breakfast is served from 7 to 10.', exEs: 'El desayuno se sirve de 7 a 10.', notes: '' },
      { en: 'allow', es: 'permitir', sounds: 'a-LÁU', ipa: 'əˈlaʊ', ex: 'Smoking is not allowed.', exEs: 'No se permite fumar.', notes: '' },
      { en: 'use', es: 'usar', sounds: 'YÚUZ', ipa: 'ˈjuz', ex: 'This room is used for meetings.', exEs: 'Esta sala se usa para reuniones.', notes: '' },
      { en: 'wool', es: 'lana', sounds: 'UÚL', ipa: 'ˈwʊl', ex: 'The scarves are made of alpaca wool.', exEs: 'Las chalinas son de lana de alpaca.', notes: '' }
    ] },
    { type: 'pron', title: '4. "is" y "are" débiles', html: `<p>En la pasiva, <b>is</b> y <b>are</b> suelen ser débiles o contraídos: <i>It's made</i> /ɪts ˈmeɪd/, <i>They're made</i> /ðɛr ˈmeɪd/. El acento cae en el participio.</p>`,
      items: [{ en: 'Coffee is grown in Peru.', ipa: 'ˈkɔfi ɪz ˈɡroʊn ɪn pəˈru' }, { en: 'Is breakfast included?', ipa: 'ɪz ˈbrɛkfəst ɪnˈkludəd' }, { en: 'The road is being repaired.', ipa: 'ðə ˈroʊd ɪz ˈbiɪŋ rɪˈpɛrd' }, { en: 'allowed', ipa: 'əˈlaʊd' }] },
    { type: 'secrets', items: [
      { t: 'Se + verbo', d: 'Muchas frases españolas con "se" (se habla, se vende, se alquila) se traducen con pasiva: "English is spoken", "For sale", "For rent".' },
      { t: 'Etiquetas', d: '"Made in…", "Made of…" (material) y "Made by…" (quién) están en todos los productos. Son pasivas abreviadas.' },
      { t: 'Menús y hoteles', d: '"Service is not included" en un menú significa que la propina va aparte.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en un hotel', lines: [
      { who: 'You', en: 'Hi, is breakfast included in the price?', es: 'Hola, ¿está incluido el desayuno en el precio?' },
      { who: 'Receptionist', en: "Yes, it is. Breakfast is served from seven to ten.", es: 'Sí. El desayuno se sirve de siete a diez.' },
      { who: 'You', en: 'Great. Is the pool open?', es: 'Genial. ¿Está abierta la piscina?' },
      { who: 'Receptionist', en: "I'm afraid not. It's being cleaned this morning.", es: 'Me temo que no. La están limpiando esta mañana.' },
      { who: 'You', en: 'No problem. Are towels provided?', es: 'No hay problema. ¿Se dan toallas?' },
      { who: 'Receptionist', en: 'Yes, they are. And the rooms are cleaned every day.', es: 'Sí. Y las habitaciones se limpian todos los días.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Coffee ___ in Peru.', options: ['is grown', 'grows by', 'is grow'], answer: 0, explain: 'is + participio.' },
    { type: 'mc', q: 'The road ___ at the moment.', options: ['is being repaired', 'is repairing', 'repaired'], answer: 0, explain: 'Presente continuo pasivo.' },
    { type: 'mc', q: '___ breakfast included?', options: ['Is', 'Does', 'Do'], answer: 0, explain: 'Pregunta con be.' },
    { type: 'fill', q: 'Tips ___ included. (negativa, plural)', answers: ["aren't", 'are not'], explain: "aren't." },
    { type: 'fill', q: 'These sweaters are made by ___ . (a mano)', answers: ['hand'], explain: 'by hand.' },
    { type: 'fill', q: 'Smoking is not ___ . (permitir)', answers: ['allowed'], explain: 'allowed.' },
    { type: 'match', pairs: [['grow', 'cultivar'], ['tip', 'propina'], ['wool', 'lana'], ['export', 'exportar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "Quechua speak in Cusco."', answers: ['Quechua is spoken in Cusco.', 'Quechua is spoken in Cusco'], explain: 'is + participio.' },
    { type: 'translate', dir: 'es-en', q: 'El desayuno se sirve de siete a diez.', answers: ['Breakfast is served from seven to ten', 'Breakfast is served from 7 to 10'], explain: 'Pasiva presente.' },
    { type: 'speak', say: 'Coffee is grown in Peru and exported to many countries.', es: 'Describe un producto de tu país con pasiva.' }
  ],
  test: [
    { type: 'mc', q: 'English ___ here.', options: ['is spoken', 'speaks', 'is speaking'], answer: 0, explain: 'Pasiva.' },
    { type: 'mc', q: 'Is the meeting ___ ?', options: ['being recorded', 'recording', 'be recorded'], answer: 0, explain: 'being + participio.' },
    { type: 'mc', q: 'The rooms ___ every day.', options: ['are cleaned', 'cleaned', 'are clean'], answer: 0, explain: 'are + participio.' },
    { type: 'mc', q: '"Se alquila" en un cartel:', options: ['For rent', 'It rents'], answer: 0, explain: 'Expresión fija.' },
    { type: 'listen', say: 'Breakfast is served from seven to ten.', options: ['Breakfast is served from seven to ten.', 'Breakfast was served from seven to ten.', 'Breakfast is served from seven to eleven.'], answer: 0, explain: 'is / ten.' },
    { type: 'fill', q: 'The scarves are made of alpaca ___ .', answers: ['wool'], explain: 'wool.' },
    { type: 'fill', q: 'This room is ___ for meetings. (use)', answers: ['used'], explain: 'Participio.' },
    { type: 'fix', q: 'Corrige: "Does breakfast included?"', answers: ['Is breakfast included?', 'Is breakfast included'], explain: 'be, no do.' },
    { type: 'translate', dir: 'es-en', q: 'Están reparando la carretera. (pasiva)', answers: ['The road is being repaired'], explain: 'is being + participio.' },
    { type: 'order', words: ['is', 'Peru', 'coffee', 'in', 'grown'], answer: 'coffee is grown in Peru', explain: 'Pasiva presente.' }
  ],
  summary: {
    rules: ['am/is/are + participio.', 'am/is/are + being + participio (en progreso).', 'Preguntas y negativas con be.'],
    avoid: ['Olvidar be.', 'Usar do/does en la pasiva.'],
    remember: 'Se habla = is spoken.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Oxford Learner\'s Dictionaries — include', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/include' }
  ],
  verification: 'Formación de la pasiva en presente simple y continuo revisada con la descripción de la voz pasiva inglesa. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
