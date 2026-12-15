export default {
  id: 'B1-045',
  objective: 'Transmitir pedidos, órdenes y consejos en estilo indirecto con tell / ask / advise + persona + (not) to + verbo.',
  learn: [
    'Órdenes: tell + persona + to + verbo: "Sit down!" → The teacher told us to sit down.',
    'Pedidos: ask + persona + to + verbo: "Can you help me?" → She asked me to help her.',
    'Negativa: not to: "Don\'t be late." → He told me not to be late.',
    'Consejos: advise + persona + to: "You should rest." → The doctor advised me to rest.'
  ],
  realLife: 'Para transmitir instrucciones en el trabajo ("The manager asked us to send the report"), recados familiares y consejos médicos.',
  prereq: ['B1-043 Say or Tell?', 'B1-044 Reported Questions', 'A2-065 Want Someone To...'],
  sections: [
    { type: 'grammar', title: '1. Verbo + persona + (not) to + infinitivo', html: `
<table class="t"><tr><th>Directo</th><th>Indirecto</th></tr>
<tr><td>"<b>Sit down</b>, please."</td><td>The teacher <b>told us to sit</b> down.</td></tr>
<tr><td>"<b>Don't touch</b> it!"</td><td>She <b>told me not to touch</b> it.</td></tr>
<tr><td>"<b>Can you</b> close the door?"</td><td>He <b>asked me to close</b> the door.</td></tr>
<tr><td>"<b>Could you not</b> make noise?"</td><td>They <b>asked us not to make</b> noise.</td></tr>
<tr><td>"You <b>should</b> see a doctor."</td><td>My mom <b>advised me to see</b> a doctor.</td></tr></table>
<p>No hay retroceso de tiempos: el infinitivo con <i>to</i> no cambia.</p>` },
    { type: 'grammar', title: '2. Matices', html: `
<div class="card inner"><p><b>tell</b> = orden o instrucción (más fuerte)</p>
<p><b>ask</b> = pedido amable</p>
<p><b>advise / remind / warn</b> = consejo, recordatorio, advertencia</p>
<p><i>She <b>reminded</b> me <b>to</b> buy milk. He <b>warned</b> us <b>not to</b> swim there.</i></p></div>
<p>⚠️ ✗ <i>She told me don't be late</i> → ✓ <i>She told me <b>not to</b> be late.</i></p>
<p>⚠️ ✗ <i>He asked me that I close the door</i> → ✓ <i>He asked me <b>to</b> close the door.</i></p>
<p>En español: <i>Me dijo que me sentara</i> → <i>She told me to sit down</i>. ¡El inglés no usa subjuntivo aquí!</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'advise', es: 'aconsejar', sounds: 'ad-VÁIZ', ipa: 'ədˈvaɪz', ex: 'The doctor advised me to rest.', exEs: 'El médico me aconsejó descansar.', notes: 'Sustantivo: advice.' },
      { en: 'remind', es: 'recordar (a alguien)', sounds: 'ri-MÁIND', ipa: 'rɪˈmaɪnd', ex: 'She reminded me to buy milk.', exEs: 'Me recordó que comprara leche.', notes: '' },
      { en: 'warn', es: 'advertir', sounds: 'UÓRN', ipa: 'ˈwɔrn', ex: 'He warned us not to swim there.', exEs: 'Nos advirtió que no nadáramos ahí.', notes: '' },
      { en: 'order', es: 'ordenar', sounds: 'ÓR-der', ipa: 'ˈɔrdər', ex: 'The officer ordered them to stop.', exEs: 'El policía les ordenó detenerse.', notes: '' },
      { en: 'make noise', es: 'hacer ruido', sounds: 'meik NÓIZ', ipa: 'ˈmeɪk ˈnɔɪz', ex: 'They asked us not to make noise.', exEs: 'Nos pidieron que no hiciéramos ruido.', notes: '' },
      { en: 'turn down', es: 'bajar (volumen)', sounds: 'tern DÁUN', ipa: 'ˌtərn ˈdaʊn', ex: 'My neighbor asked me to turn down the music.', exEs: 'Mi vecino me pidió que bajara la música.', notes: '' },
      { en: 'take (medicine)', es: 'tomar (medicina)', sounds: 'TÉIK', ipa: 'ˈteɪk', ex: 'She told me to take the pills twice a day.', exEs: 'Me dijo que tomara las pastillas dos veces al día.', notes: '' },
      { en: 'pills', es: 'pastillas', sounds: 'PÍLZ', ipa: 'ˈpɪlz', ex: 'Take two pills after lunch.', exEs: 'Toma dos pastillas después del almuerzo.', notes: '' },
      { en: 'neighbor', es: 'vecino', sounds: 'NÉI-bor', ipa: 'ˈneɪbər', ex: 'My neighbor asked me to water her plants.', exEs: 'Mi vecina me pidió que regara sus plantas.', notes: '' },
      { en: 'be on time', es: 'ser puntual', sounds: 'bi on TÁIM', ipa: 'bi ɑn ˈtaɪm', ex: 'He told us to be on time.', exEs: 'Nos dijo que fuéramos puntuales.', notes: '' },
      { en: 'fasten', es: 'abrochar', sounds: 'FÆ-sen', ipa: 'ˈfæsən', ex: 'They told us to fasten our seat belts.', exEs: 'Nos dijeron que nos abrocháramos los cinturones.', notes: 'La t no suena.' },
      { en: 'instructions', es: 'instrucciones', sounds: 'ins-TRÁK-shonz', ipa: 'ɪnˈstrʌkʃənz', ex: 'Follow the instructions.', exEs: 'Sigue las instrucciones.', notes: '' }
    ] },
    { type: 'pron', title: '4. "to" débil', html: `<p>En <i>told me to sit</i>, <b>to</b> es débil /tə/: "toldmeta sit". <b>not to</b> se pronuncia /ˈnɑt tə/, con una sola t larga.</p>`,
      items: [{ en: 'She told me to sit down.', ipa: 'ʃi ˈtoʊld mi tə ˈsɪt ˈdaʊn' }, { en: 'He told me not to be late.', ipa: 'hi ˈtoʊld mi ˈnɑt tə bi ˈleɪt' }, { en: 'She reminded me to buy milk.', ipa: 'ʃi rɪˈmaɪndəd mi tə ˈbaɪ ˈmɪlk' }, { en: 'fasten', ipa: 'ˈfæsən' }] },
    { type: 'secrets', items: [
      { t: 'Adiós al subjuntivo', d: '"Me pidió que la ayudara" = "She asked me to help her". Con tell, ask, advise, remind y warn, el inglés usa to + verbo.' },
      { t: 'Advice vs. advise', d: 'Advice (sustantivo) termina en /s/; advise (verbo) termina en /z/. "She gave me advice" / "She advised me".' },
      { t: 'Recados en el trabajo', d: '"The boss asked me to remind you to send the report" combina ask y remind. Muy útil.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: después del médico', lines: [
      { who: 'Partner', en: 'What did the doctor say?', es: '¿Qué dijo el médico?' },
      { who: 'You', en: 'She told me to rest for three days and to drink a lot of water.', es: 'Me dijo que descansara tres días y que tomara mucha agua.' },
      { who: 'Partner', en: 'Did she give you any medicine?', es: '¿Te dio alguna medicina?' },
      { who: 'You', en: 'Yes. She told me to take these pills twice a day and not to drink alcohol.', es: 'Sí. Me dijo que tomara estas pastillas dos veces al día y que no tomara alcohol.' },
      { who: 'Partner', en: 'And work?', es: '¿Y el trabajo?' },
      { who: 'You', en: 'She advised me not to go to the office this week. She asked me to come back on Monday.', es: 'Me aconsejó no ir a la oficina esta semana. Me pidió que volviera el lunes.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Sit down!" → The teacher told us ___ down.', options: ['to sit', 'sit', 'that we sit'], answer: 0, explain: 'told + persona + to.' },
    { type: 'mc', q: '"Don\'t be late." → He told me ___ late.', options: ['not to be', "don't be", 'to not being'], answer: 0, explain: 'not to.' },
    { type: 'mc', q: '"Can you help me?" → She ___ me to help her.', options: ['asked', 'said', 'told that'], answer: 0, explain: 'Pedido → ask.' },
    { type: 'fill', q: 'The doctor ___ me to rest. (aconsejar)', answers: ['advised'], explain: 'advised.' },
    { type: 'fill', q: 'She ___ me to buy milk. (recordar)', answers: ['reminded'], explain: 'reminded.' },
    { type: 'fill', q: 'My neighbor asked me to turn ___ the music.', answers: ['down'], explain: 'turn down.' },
    { type: 'match', pairs: [['warn', 'advertir'], ['pills', 'pastillas'], ['fasten', 'abrochar'], ['neighbor', 'vecino']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "She told me don\'t touch it."', answers: ['She told me not to touch it.', 'She told me not to touch it'], explain: 'not to.' },
    { type: 'translate', dir: 'es-en', q: 'Me pidió que cerrara la puerta.', answers: ['She asked me to close the door', 'He asked me to close the door', 'She asked me to shut the door', 'He asked me to shut the door'], explain: 'ask + persona + to.' },
    { type: 'speak', say: 'The doctor told me to rest and advised me not to go to work.', es: 'Cuenta las instrucciones de un médico.' }
  ],
  test: [
    { type: 'mc', q: '"You should see a doctor." → My mom ___ me to see a doctor.', options: ['advised', 'said', 'asked that'], answer: 0, explain: 'Consejo → advise.' },
    { type: 'mc', q: '"Could you not make noise?" → They asked us ___ noise.', options: ['not to make', 'to not making', "don't make"], answer: 0, explain: 'not to.' },
    { type: 'mc', q: 'He ___ us not to swim there. (advertir)', options: ['warned', 'said', 'spoke'], answer: 0, explain: 'warn.' },
    { type: 'mc', q: '¿Hay retroceso de tiempos en "told me to sit"?', options: ['No', 'Sí'], answer: 0, explain: 'El infinitivo no cambia.' },
    { type: 'listen', say: 'He told me not to be late.', options: ['He told me not to be late.', 'He told me to be late.', 'He told me not to wait.'], answer: 0, explain: 'not to be late.' },
    { type: 'fill', q: 'They told us to ___ our seat belts. (abrochar)', answers: ['fasten'], explain: 'fasten.' },
    { type: 'fill', q: 'He told us to be on ___ .', answers: ['time'], explain: 'be on time.' },
    { type: 'fix', q: 'Corrige: "He asked me that I water his plants."', answers: ['He asked me to water his plants.', 'He asked me to water his plants'], explain: 'ask + to.' },
    { type: 'translate', dir: 'es-en', q: 'Nos dijo que fuéramos puntuales.', answers: ['He told us to be on time', 'She told us to be on time', 'He told us to be punctual', 'She told us to be punctual'], explain: 'told + to.' },
    { type: 'order', words: ['told', 'not', 'she', 'to', 'me', 'worry'], answer: 'she told me not to worry', explain: 'not to.' }
  ],
  summary: {
    rules: ['tell / ask / advise / remind / warn + persona + (not) to + verbo.', 'Sin retroceso de tiempos.', 'tell = orden; ask = pedido.'],
    avoid: ['"told me don\'t".', '"asked me that I…".'],
    remember: 'Me dijo que me sentara = She told me to sit down.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Oxford Learner\'s Dictionaries — advise', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/advise' }
  ],
  verification: 'Patrones verbo + objeto + (not) to-infinitivo para órdenes, pedidos y consejos revisados con la descripción del estilo indirecto. Indicaciones médicas del diálogo son genéricas y ficticias. Transcripciones pendientes de contraste entrada por entrada.'
};
