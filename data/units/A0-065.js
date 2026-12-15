export default {
  id: 'A0-065',
  objective: 'Nombrar países y nacionalidades, y escribirlos siempre con mayúscula, incluidos los idiomas.',
  learn: ['Países y nacionalidades de América, Europa y Asia.', 'Terminaciones: -an, -ian, -ish, -ese, irregulares.', 'Mayúscula en país, nacionalidad e idioma.', 'Nacionalidad = idioma en muchos casos: Spanish, English, Japanese.', 'American: ¿EE. UU. o todo el continente?'],
  realLife: 'Para presentarte en clases internacionales, viajes o trabajo remoto: "I\'m Peruvian. I speak Spanish and a little English."',
  prereq: ['A0-064 Jobs'],
  sections: [
    { type: 'grammar', title: '1. País → nacionalidad', html: `
<table class="t"><tr><th>Terminación</th><th>País → nacionalidad</th></tr>
<tr><td>-an / -ian</td><td>Peru → Peruvian · Mexico → Mexican · Colombia → Colombian · Chile → Chilean · Argentina → Argentinian (o Argentine) · Brazil → Brazilian · Italy → Italian · Canada → Canadian · the United States → American</td></tr>
<tr><td>-ish</td><td>Spain → Spanish · England → English · Ireland → Irish · Turkey → Turkish</td></tr>
<tr><td>-ese</td><td>Japan → Japanese · China → Chinese · Portugal → Portuguese</td></tr>
<tr><td>Irregulares</td><td>France → French · Germany → German · the UK → British · Greece → Greek</td></tr></table>
<p><b>Siempre con mayúscula</b>: Peru, Peruvian, Spanish (también el idioma). En español van en minúscula ("peruano", "español").</p>` },
    { type: 'grammar', title: '2. Usarlos', html: `
<ul><li>Nacionalidad como adjetivo: <i>I'm <b>Peruvian</b>.</i> (no "I'm Peru"), <i>a <b>Mexican</b> restaurant</i>.</li>
<li>Idioma: <i>I speak <b>Spanish</b>.</i> (sin "the").</li>
<li><b>American</b> en inglés normalmente significa "de EE. UU.". Para todo el continente se dice <i>from the Americas</i>; Latinoamérica = <i>Latin America</i>.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'Peruvian', es: 'peruano/a', sounds: 'pe-RÚ-vi-en', ipa: 'pəˈruviən', ex: "I'm Peruvian.", exEs: 'Soy peruana.', notes: '' },
      { en: 'Mexican', es: 'mexicano/a', sounds: 'MÉK-si-ken', ipa: 'ˈmɛksɪkən', ex: 'Mexican food', exEs: 'comida mexicana', notes: 'x = /ks/.' },
      { en: 'Spanish', es: 'español/a; el español', sounds: 'SPÆ-nish', ipa: 'ˈspænɪʃ', ex: 'I speak Spanish.', exEs: 'Hablo español.', notes: 'Una persona de España: a Spaniard (o "Spanish" como adjetivo).' },
      { en: 'English', es: 'inglés/a; el inglés', sounds: 'ÍN-glish', ipa: 'ˈɪŋɡlɪʃ', ex: 'English is useful.', exEs: 'El inglés es útil.', notes: 'English = de Inglaterra; British = del Reino Unido.' },
      { en: 'American', es: 'estadounidense', sounds: 'a-MÉ-ri-ken', ipa: 'əˈmɛrɪkən', ex: 'an American movie', exEs: 'una película estadounidense', notes: '' },
      { en: 'Canadian', es: 'canadiense', sounds: 'ka-NÉI-di-en', ipa: 'kəˈneɪdiən', ex: "He's Canadian.", exEs: 'Es canadiense.', notes: 'Acento cambia: CAN-a-da → Ca-NA-dian.' },
      { en: 'Brazilian', es: 'brasileño/a', sounds: 'bra-ZÍL-ien', ipa: 'brəˈzɪljən', ex: 'Brazilian music', exEs: 'música brasileña', notes: 'Brazil con z en inglés.' },
      { en: 'French', es: 'francés/a', sounds: 'french', ipa: 'frɛntʃ', ex: 'French bread', exEs: 'pan francés', notes: '' },
      { en: 'German', es: 'alemán/a', sounds: 'YÉR-men', ipa: 'ˈdʒərmən', ex: 'a German car', exEs: 'un auto alemán', notes: 'Alemania = Germany.' },
      { en: 'Japanese', es: 'japonés/a', sounds: 'ya-pa-NÍIZ', ipa: 'ˌdʒæpəˈniz', ex: 'Japanese food', exEs: 'comida japonesa', notes: '' },
      { en: 'Chinese', es: 'chino/a', sounds: 'chai-NÍIZ', ipa: 'ˌtʃaɪˈniz', ex: 'Chinese is difficult.', exEs: 'El chino es difícil.', notes: '' },
      { en: 'British', es: 'británico/a', sounds: 'BRÍ-dish', ipa: 'ˈbrɪtɪʃ', ex: 'a British accent', exEs: 'un acento británico', notes: '' }
    ] },
    { type: 'pron', title: '4. El acento se mueve', html: `<p>Al formar la nacionalidad, el acento puede cambiar: <b>CAN</b>ada → Ca<b>NA</b>dian, <b>I</b>taly → I<b>TAL</b>ian, Ja<b>PAN</b> → Japa<b>NESE</b>.</p>`,
      items: [{ en: 'Canada', ipa: 'ˈkænədə' }, { en: 'Canadian', ipa: 'kəˈneɪdiən' }, { en: 'Italy', ipa: 'ˈɪtəli' }, { en: 'Italian', ipa: 'ɪˈtæljən' }] },
    { type: 'secrets', items: [
      { t: 'the + algunos países', d: 'the United States, the UK, the Netherlands, the Philippines, the Dominican Republic llevan the porque contienen una palabra común (states, kingdom) o son plurales.' },
      { t: 'Latino / Hispanic', d: 'En EE. UU. se usan Hispanic y Latino/Latina (también Latinx o Latine) para personas de origen latinoamericano.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: clase online internacional', lines: [
      { who: 'Teacher', en: "Let's meet the class! Yuki?", es: '¡Conozcamos a la clase! ¿Yuki?' },
      { who: 'Yuki', en: "I'm Japanese. I speak Japanese and a little English.", es: 'Soy japonesa. Hablo japonés y un poco de inglés.' },
      { who: 'Jordan', en: "I'm Peruvian. I speak Spanish.", es: 'Soy peruana. Hablo español.' },
      { who: 'Hans', en: "I'm German, but my mother is Brazilian.", es: 'Soy alemán, pero mi madre es brasileña.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Soy peruana" →', options: ["I'm Peru.", "I'm Peruvian.", "I'm peruvian."], answer: 1, explain: 'Peruvian con mayúscula.' },
    { type: 'mc', q: 'Nacionalidad de France:', options: ['Francian', 'French', 'Frenchese'], answer: 1, explain: 'French.' },
    { type: 'mc', q: '"Hablo español" →', options: ['I speak spanish.', 'I speak Spanish.', 'I speak the Spanish.'], answer: 1, explain: 'Mayúscula, sin the.' },
    { type: 'match', pairs: [['Japan', 'Japanese'], ['Germany', 'German'], ['Brazil', 'Brazilian'], ['Spain', 'Spanish']], explain: 'País → nacionalidad.' },
    { type: 'listen', say: 'Canadian', options: ['Canada', 'Canadian'], answer: 1, explain: 'Ca-NA-dian.' },
    { type: 'fill', q: 'Mexico → ___', answers: ['Mexican'], explain: 'Mexican.' },
    { type: 'speak', say: "I'm Peruvian. I speak Spanish and English.", es: 'Soy peruana. Hablo español e inglés.' }
  ],
  test: [
    { type: 'mc', q: 'Nacionalidad de China:', options: ['Chinish', 'Chinese', 'Chinan'], answer: 1, explain: 'Chinese.' },
    { type: 'mc', q: '"American" normalmente significa…', options: ['de todo el continente', 'de EE. UU.'], answer: 1, explain: 'De EE. UU.' },
    { type: 'mc', q: '"British" significa…', options: ['de Inglaterra solamente', 'del Reino Unido'], answer: 1, explain: 'Del Reino Unido.' },
    { type: 'mc', q: '"un restaurante italiano" →', options: ['an italian restaurant', 'an Italian restaurant', 'a restaurant Italian'], answer: 1, explain: 'Italian antes y con mayúscula.' },
    { type: 'mc', q: '"Alemania" →', options: ['Germany', 'Alemany', 'German'], answer: 0, explain: 'Germany (país); German (nacionalidad).' },
    { type: 'listen', say: 'Japanese', options: ['Japan', 'Japanese'], answer: 1, explain: 'Japa-NESE.' },
    { type: 'listen', say: "He's Brazilian", options: ["He's Brazilian", "He's Brazil", "He's Italian"], answer: 0, explain: 'Brazilian.' },
    { type: 'listen-type', say: 'French', answers: ['French', 'french'], explain: 'French.' },
    { type: 'fill', q: 'Colombia → ___', answers: ['Colombian'], explain: 'Colombian.' },
    { type: 'translate', dir: 'es-en', q: 'Ella es mexicana.', answers: ["She's Mexican", "She's Mexican.", 'She is Mexican', 'She is Mexican.'], explain: 'Mexican.' }
  ],
  summary: { rules: ['País, nacionalidad e idioma: mayúscula.', 'I\'m + nacionalidad (no el país).', 'Idiomas sin the.'], avoid: ['"I\'m Peru".', '"spanish" en minúscula.'], remember: 'American = de EE. UU.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Gentilicios estándar. La nota sobre los términos Hispanic/Latino/Latinx/Latine refleja usos documentados en EE. UU., con debate social sobre ellos. Transcripciones pendientes de contraste palabra por palabra.'
};
