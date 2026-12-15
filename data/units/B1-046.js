export default {
  id: 'B1-046',
  objective: 'Usar verbos introductorios más precisos que say y tell (explain, promise, suggest, offer, refuse, agree, apologize, admit, deny…) con sus estructuras.',
  learn: [
    'Verbo + to: promise, offer, refuse, agree: He promised to call. She refused to pay.',
    'Verbo + that: explain, admit, complain, mention: She explained that the shop was closed.',
    'Verbo + -ing: suggest, deny, admit: He suggested going to the beach. She denied taking it.',
    'Verbo + for + -ing: apologize for: He apologized for being late.'
  ],
  realLife: 'Para resumir conversaciones con más precisión y estilo ("She offered to help", "He apologized for the delay") en correos, informes y relatos.',
  prereq: ['B1-045 Reported Requests and Commands', 'A2-062 Verbs + -ing', 'A2-063 Verbs + To'],
  sections: [
    { type: 'grammar', title: '1. Estructuras de los verbos introductorios', html: `
<table class="t"><tr><th>Estructura</th><th>Verbos</th><th>Ejemplo</th></tr>
<tr><td>+ to + verbo</td><td>promise, offer, refuse, agree, threaten</td><td><i>"I'll drive you." → He <b>offered to drive</b> me.</i></td></tr>
<tr><td>+ persona + to</td><td>tell, ask, advise, remind, warn, invite, encourage</td><td><i>"Come to my party!" → She <b>invited me to come</b>.</i></td></tr>
<tr><td>+ that + oración</td><td>explain, admit, complain, mention, agree, promise</td><td><i>"The bus was late." → He <b>explained that</b> the bus had been late.</i></td></tr>
<tr><td>+ -ing</td><td>suggest, deny, admit, recommend</td><td><i>"Let's eat out." → She <b>suggested eating</b> out.</i></td></tr>
<tr><td>+ preposición + -ing</td><td>apologize for, insist on, thank someone for</td><td><i>"Sorry I'm late." → He <b>apologized for being</b> late.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Por qué usarlos', html: `
<div class="card inner"><p>Resumen el sentido sin repetir todas las palabras:</p>
<p><i>"No, I won't pay. It's too expensive."</i> → <i>She <b>refused to pay</b>.</i></p>
<p><i>"OK, OK, I ate the last cookie."</i> → <i>He <b>admitted eating</b> the last cookie.</i></p>
<p><i>"Thank you so much for helping me!"</i> → <i>She <b>thanked me for helping</b> her.</i></p></div>
<p>⚠️ ✗ <i>He suggested me to go</i> → ✓ <i>He suggested going / He suggested (that) I go.</i></p>
<p>⚠️ ✗ <i>She apologized to be late</i> → ✓ <i>She apologized <b>for being</b> late.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'offer', es: 'ofrecerse', sounds: 'Ó-fer', ipa: 'ˈɔfər', ex: 'He offered to drive me home.', exEs: 'Se ofreció a llevarme a casa.', notes: '+ to' },
      { en: 'refuse', es: 'negarse', sounds: 'ri-FYÚUZ', ipa: 'rɪˈfjuz', ex: 'She refused to pay.', exEs: 'Se negó a pagar.', notes: '+ to' },
      { en: 'agree', es: 'aceptar, estar de acuerdo', sounds: 'a-GRÍI', ipa: 'əˈɡri', ex: 'They agreed to meet on Friday.', exEs: 'Acordaron reunirse el viernes.', notes: '+ to / that' },
      { en: 'promise', es: 'prometer', sounds: 'PRÓ-mis', ipa: 'ˈprɑməs', ex: 'He promised to call.', exEs: 'Prometió llamar.', notes: '+ to / that' },
      { en: 'deny', es: 'negar', sounds: 'di-NÁI', ipa: 'dɪˈnaɪ', ex: 'She denied taking the money.', exEs: 'Negó haber tomado el dinero.', notes: '+ -ing' },
      { en: 'admit', es: 'admitir', sounds: 'ad-MÍT', ipa: 'ədˈmɪt', ex: 'He admitted eating the cookie.', exEs: 'Admitió haberse comido la galleta.', notes: '+ -ing / that' },
      { en: 'apologize for', es: 'disculparse por', sounds: 'a-PÓ-lo-yaiz for', ipa: 'əˈpɑləˌdʒaɪz fər', ex: 'He apologized for being late.', exEs: 'Se disculpó por llegar tarde.', notes: '' },
      { en: 'insist on', es: 'insistir en', sounds: 'in-SÍST on', ipa: 'ɪnˈsɪst ɑn', ex: 'She insisted on paying.', exEs: 'Insistió en pagar.', notes: '' },
      { en: 'thank someone for', es: 'agradecer a alguien por', sounds: 'ZÆNK sam-uan for', ipa: 'ˈθæŋk ˌsʌmwən fər', ex: 'She thanked me for helping her.', exEs: 'Me agradeció por ayudarla.', notes: '' },
      { en: 'invite', es: 'invitar', sounds: 'in-VÁIT', ipa: 'ɪnˈvaɪt', ex: 'She invited me to come.', exEs: 'Me invitó a ir.', notes: '+ persona + to' },
      { en: 'encourage', es: 'animar', sounds: 'in-KÉ-rich', ipa: 'ɪnˈkərɪdʒ', ex: 'My teacher encouraged me to apply.', exEs: 'Mi profesora me animó a postular.', notes: '+ persona + to' },
      { en: 'threaten', es: 'amenazar', sounds: 'ZRÉ-ten', ipa: 'ˈθrɛtn', ex: 'He threatened to leave.', exEs: 'Amenazó con irse.', notes: '+ to' }
    ] },
    { type: 'pron', title: '4. Acento en los verbos de dos sílabas', html: `<p>La mayoría lleva el acento en la segunda sílaba: re<b>FUSE</b>, a<b>GREE</b>, de<b>NY</b>, ad<b>MIT</b>, in<b>SIST</b>. Excepciones: <b>PRO</b>mise, <b>OF</b>fer, <b>THREAT</b>en.</p>`,
      items: [{ en: 'She refused to pay.', ipa: 'ʃi rɪˈfjuzd tə ˈpeɪ' }, { en: 'He offered to help.', ipa: 'hi ˈɔfərd tə ˈhɛlp' }, { en: 'She denied taking it.', ipa: 'ʃi dɪˈnaɪd ˈteɪkɪŋ ɪt' }, { en: 'apologize', ipa: 'əˈpɑləˌdʒaɪz' }] },
    { type: 'secrets', items: [
      { t: 'Aprende el verbo con su patrón', d: 'Memoriza "offer to", "suggest -ing", "apologize for -ing" como bloques. El patrón es tan importante como el verbo.' },
      { t: 'Refuse ≠ refuse', d: 'reFUSE (verbo, negarse) y REFuse (sustantivo, basura) se escriben igual. El acento cambia el significado.' },
      { t: 'Correos profesionales', d: '"The supplier apologized for the delay and promised to send the items by Friday" resume una llamada en una sola frase.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: resumir una reunión con un cliente', lines: [
      { who: 'Manager', en: 'How did the meeting with the client go?', es: '¿Cómo fue la reunión con el cliente?' },
      { who: 'You', en: 'At first, she complained that the order had arrived late.', es: 'Al principio se quejó de que el pedido había llegado tarde.' },
      { who: 'Manager', en: 'What did you say?', es: '¿Qué dijiste?' },
      { who: 'You', en: 'I apologized for the delay and offered to give her a discount.', es: 'Me disculpé por el retraso y ofrecí darle un descuento.' },
      { who: 'Manager', en: 'Did she accept?', es: '¿Aceptó?' },
      { who: 'You', en: 'Yes, she agreed to continue working with us, and she suggested meeting again next month.', es: 'Sí, aceptó seguir trabajando con nosotros y sugirió reunirnos de nuevo el mes que viene.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"I\'ll drive you home." → He offered ___ me home.', options: ['to drive', 'driving', 'that drive'], answer: 0, explain: 'offer + to.' },
    { type: 'mc', q: '"Let\'s eat out." → She suggested ___ out.', options: ['eating', 'to eat', 'me to eat'], answer: 0, explain: 'suggest + -ing.' },
    { type: 'mc', q: '"Sorry I\'m late." → He apologized ___ late.', options: ['for being', 'to be', 'being'], answer: 0, explain: 'apologize for + -ing.' },
    { type: 'fill', q: '"No, I won\'t pay!" → She ___ to pay.', answers: ['refused'], explain: 'refuse + to.' },
    { type: 'fill', q: 'She denied ___ (take) the money.', answers: ['taking'], explain: 'deny + -ing.' },
    { type: 'fill', q: 'She insisted ___ paying.', answers: ['on'], explain: 'insist on.' },
    { type: 'match', pairs: [['refuse', 'negarse'], ['deny', 'negar'], ['encourage', 'animar'], ['threaten', 'amenazar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "He suggested me to go to the beach."', answers: ['He suggested going to the beach.', 'He suggested that I go to the beach.', 'He suggested I go to the beach.', 'He suggested going to the beach'], explain: 'suggest + -ing / that.' },
    { type: 'translate', dir: 'es-en', q: 'Se ofreció a ayudarme.', answers: ['He offered to help me', 'She offered to help me'], explain: 'offer to.' },
    { type: 'speak', say: 'She apologized for the delay and promised to send it on Friday.', es: 'Resume una llamada con dos verbos introductorios.' }
  ],
  test: [
    { type: 'mc', q: '"Thank you for helping me!" → She thanked me ___ her.', options: ['for helping', 'to help', 'helping'], answer: 0, explain: 'thank for + -ing.' },
    { type: 'mc', q: '"OK, I broke it." → He ___ breaking it.', options: ['admitted', 'refused', 'offered'], answer: 0, explain: 'admit + -ing.' },
    { type: 'mc', q: '"Come to my party!" → She invited me ___ .', options: ['to come', 'coming', 'that I come'], answer: 0, explain: 'invite + persona + to.' },
    { type: 'mc', q: '"I\'ll call you tomorrow, I promise." → He promised ___ me the next day.', options: ['to call', 'calling', 'for calling'], answer: 0, explain: 'promise + to.' },
    { type: 'listen', say: 'She refused to pay.', options: ['She refused to pay.', 'She refused to wait.', 'She offered to pay.'], answer: 0, explain: 'refused / pay.' },
    { type: 'fill', q: 'They ___ to meet on Friday. (acordar)', answers: ['agreed'], explain: 'agree + to.' },
    { type: 'fill', q: 'My teacher ___ me to apply. (animar)', answers: ['encouraged'], explain: 'encourage + persona + to.' },
    { type: 'fix', q: 'Corrige: "She apologized to be late."', answers: ['She apologized for being late.', 'She apologized for being late'], explain: 'for + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Se negó a pagar.', answers: ['She refused to pay', 'He refused to pay'], explain: 'refuse to.' },
    { type: 'order', words: ['for', 'he', 'late', 'apologized', 'being'], answer: 'he apologized for being late', explain: 'apologize for + -ing.' }
  ],
  summary: {
    rules: ['+ to: promise, offer, refuse, agree, threaten.', '+ persona + to: invite, encourage, remind, warn.', '+ -ing: suggest, deny, admit; + for -ing: apologize, thank.'],
    avoid: ['"suggested me to".', '"apologized to be".'],
    remember: 'Aprende cada verbo con su patrón.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — suggest', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/suggest' },
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' }
  ],
  verification: 'Patrones de verbos introductorios (to-infinitivo, -ing, that, preposición + -ing) revisados con las entradas del diccionario Oxford para estudiantes. Transcripciones pendientes de contraste entrada por entrada.'
};
