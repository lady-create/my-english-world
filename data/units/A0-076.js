export default {
  id: 'A0-076',
  objective: 'Pedir que repitan, que hablen más despacio, que deletreen o que expliquen, para no perderte en una conversación real.',
  learn: ['Sorry? / Pardon? / Could you repeat that, please?', 'Could you speak more slowly, please?', 'How do you spell that?', 'What does "…" mean?', 'How do you say "…" in English?', 'Comprobar: Do you mean…?'],
  realLife: 'Es la unidad de supervivencia más importante: nadie entiende todo. Saber pedir aclaraciones hace que la conversación siga en vez de cortarse.',
  prereq: ['A0-075 Rising and Falling Intonation'],
  sections: [
    { type: 'grammar', title: '1. Frases de rescate', html: `
<table class="t"><tr><th>Necesitas…</th><th>Dices</th></tr>
<tr><td>que repitan</td><td>Sorry? / Pardon? / <b>Could you repeat that, please?</b></td></tr>
<tr><td>que hablen despacio</td><td><b>Could you speak more slowly, please?</b></td></tr>
<tr><td>deletreo</td><td><b>How do you spell that?</b> / Can you spell it, please?</td></tr>
<tr><td>significado</td><td><b>What does "busy" mean?</b></td></tr>
<tr><td>una palabra en inglés</td><td><b>How do you say "cuchara" in English?</b></td></tr>
<tr><td>confirmar</td><td><b>Do you mean…?</b> / So, it's on Monday?</td></tr>
<tr><td>avisar</td><td><b>I don't understand.</b> / <b>Sorry, my English is not very good.</b></td></tr></table>
<p><b>Could you…?</b> es más cortés que <b>Can you…?</b>; ambas son correctas. (Do/does en preguntas: A1.)</p>` },
    { type: 'vocab', title: '2. Vocabulario', items: [
      { en: 'repeat', es: 'repetir', sounds: 'ri-PÍIT', ipa: 'rɪˈpit', ex: 'Could you repeat that, please?', exEs: '¿Podría repetir, por favor?', notes: '' },
      { en: 'slowly', es: 'despacio', sounds: 'SLÓU-li', ipa: 'ˈsloʊli', ex: 'Speak more slowly, please.', exEs: 'Hable más despacio, por favor.', notes: '' },
      { en: 'spell', es: 'deletrear', sounds: 'spel', ipa: 'spɛl', ex: 'How do you spell it?', exEs: '¿Cómo se escribe?', notes: '' },
      { en: 'mean', es: 'significar; querer decir', sounds: 'miin', ipa: 'min', ex: 'What does it mean?', exEs: '¿Qué significa?', notes: '' },
      { en: 'understand', es: 'entender', sounds: 'an-der-STÆND', ipa: 'ˌʌndərˈstænd', ex: "I don't understand.", exEs: 'No entiendo.', notes: '' },
      { en: 'say', es: 'decir', sounds: 'séi', ipa: 'seɪ', ex: 'How do you say it in English?', exEs: '¿Cómo se dice en inglés?', notes: '' },
      { en: 'could you…?', es: '¿podría(s)…?', sounds: 'KÚ-diu', ipa: 'ˈkʊdʒu', ex: 'Could you help me?', exEs: '¿Podrías ayudarme?', notes: 'La l no suena; could you se une: "cu-yu".' },
      { en: 'again', es: 'otra vez', sounds: 'a-GUÉN', ipa: 'əˈɡɛn', ex: 'Say it again, please.', exEs: 'Dilo otra vez, por favor.', notes: 'También /əˈɡeɪn/.' }
    ] },
    { type: 'pron', title: '3. Could you', html: `<p>En el habla natural, <b>could you</b> suena unido: /ˈkʊdʒu/ ("cu-yu"). Lo mismo <b>would you</b> /ˈwʊdʒu/.</p>`,
      items: [{ en: 'Could you repeat that, please?', ipa: 'ˈkʊdʒu rɪˈpit ðæt pliz' }, { en: 'How do you spell that?', ipa: 'ˌhaʊ də jə ˈspɛl ðæt' }, { en: "I don't understand.", ipa: 'aɪ ˌdoʊnt ˌʌndərˈstænd' }] },
    { type: 'secrets', items: [
      { t: 'Una vez más, cambiando palabras', d: 'Si no entiendes tras repetir, pide otra forma: "Could you say it in another way?" (¿Podrías decirlo de otra manera?).' },
      { t: 'Gana tiempo', d: 'Para pensar sin silencio incómodo: "Let me think…", "Hmm, just a second."' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: al teléfono', lines: [
      { who: 'Agent', en: 'Your confirmation code is X-J-7-Q.', es: 'Su código de confirmación es X-J-7-Q.' },
      { who: 'Jordan', en: 'Sorry, could you speak more slowly, please?', es: 'Perdón, ¿podría hablar más despacio, por favor?' },
      { who: 'Agent', en: 'Sure. X… J… seven… Q.', es: 'Claro. X… J… siete… Q.' },
      { who: 'Jordan', en: 'X-J-7-Q. And what does "confirmation" mean?', es: 'X-J-7-Q. ¿Y qué significa "confirmation"?' },
      { who: 'Agent', en: 'It means "proof of your reservation."', es: 'Significa "prueba de su reserva".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'No entendiste. Dices…', options: ['Could you repeat that, please?', 'Repeat!', 'What do you want?'], answer: 0, explain: 'Cortés.' },
    { type: 'mc', q: '"¿Cómo se escribe?" →', options: ['How do you write it?', 'How do you spell it?', 'Ambas se entienden; spell es lo habitual'], answer: 2, explain: 'spell = deletrear.' },
    { type: 'mc', q: '"¿Cómo se dice ‘cuchara’ en inglés?" →', options: ['How do you say "cuchara" in English?', 'How is "cuchara" English?', 'What "cuchara" English?'], answer: 0, explain: 'How do you say…?' },
    { type: 'match', pairs: [['slowly', 'despacio'], ['again', 'otra vez'], ['mean', 'significar'], ['understand', 'entender']], explain: 'Vocabulario.' },
    { type: 'listen', say: 'Could you speak more slowly, please?', options: ['Could you speak more slowly, please?', 'Could you speak more loudly, please?', 'Could you sleep more slowly, please?'], answer: 0, explain: 'slowly.' },
    { type: 'fill', q: 'What does "busy" ___?', answers: ['mean'], explain: 'mean.' },
    { type: 'speak', say: "Sorry, I don't understand. Could you repeat that, please?", es: 'Perdón, no entiendo. ¿Podría repetir, por favor?' }
  ],
  test: [
    { type: 'mc', q: '"No entiendo" →', options: ["I don't understand.", "I no understand.", "I'm not understand."], answer: 0, explain: "I don't understand." },
    { type: 'mc', q: 'Más cortés:', options: ['Can you repeat?', 'Could you repeat that, please?'], answer: 1, explain: 'Could + please.' },
    { type: 'mc', q: 'Para confirmar algo:', options: ['Do you mean Monday?', 'What Monday?', 'Monday what?'], answer: 0, explain: 'Do you mean…?' },
    { type: 'mc', q: '"How do you spell that?" pide…', options: ['traducir', 'deletrear', 'repetir más alto'], answer: 1, explain: 'deletrear.' },
    { type: 'mc', q: '"Let me think…" sirve para…', options: ['ganar tiempo', 'despedirse', 'pedir ayuda'], answer: 0, explain: 'Ganar tiempo.' },
    { type: 'listen', say: 'How do you spell that?', options: ['How do you spell that?', 'How do you smell that?', 'How do you sell that?'], answer: 0, explain: 'spell.' },
    { type: 'listen', say: 'Say it again, please', options: ['Say it again, please', 'Say it a game, please', 'Stay again, please'], answer: 0, explain: 'again.' },
    { type: 'fill', q: 'How do you ___ "gracias" in English?', answers: ['say'], explain: 'say.' },
    { type: 'translate', dir: 'es-en', q: '¿Qué significa?', answers: ['What does it mean?', 'What does that mean?', 'What does it mean', 'What does this mean?'], explain: 'What does it mean?' },
    { type: 'translate', dir: 'es-en', q: '¿Podría hablar más despacio, por favor?', answers: ['Could you speak more slowly, please?', 'Can you speak more slowly, please?', 'Could you speak slower, please?', 'Could you speak more slowly please?', 'Could you please speak more slowly?'], explain: 'Could you speak more slowly…?' }
  ],
  summary: { rules: ['Sorry? / Could you repeat that, please?', 'Could you speak more slowly?', 'How do you spell / say…?', 'What does … mean?'], avoid: ['"Repeat!" a secas (brusco).', '"I no understand".'], remember: 'Pedir aclaración es parte normal de hablar otro idioma.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Expresiones funcionales estándar. Transcripciones de habla conectada (could you /ˈkʊdʒu/) según descripciones habituales; pendientes de contraste.'
};
