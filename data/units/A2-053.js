export default {
  id: 'A2-053',
  objective: 'Usar los pronombres indefinidos (someone/somebody, anyone, no one/nobody, everyone; something, anything, nothing, everything; somewhere, anywhere, nowhere, everywhere) en afirmativas, negativas y preguntas.',
  learn: ['-one/-body = personas; -thing = cosas; -where = lugares.', 'some- en afirmativas; any- en negativas y preguntas; no- = negativo.', 'Verbo en singular: Everybody is here.', 'Sin doble negación: Nobody came (no "Nobody didn\'t come").'],
  realLife: '"Is anyone there?", "I didn\'t see anything", "Nobody knows", "Everything is fine".',
  prereq: ['A2-052 Reflexive Pronouns'],
  sections: [
    { type: 'grammar', title: '1. La tabla', html: `
<table><tr><th></th><th>personas</th><th>cosas</th><th>lugares</th></tr>
<tr><td><b>some-</b></td><td>someone / somebody</td><td>something</td><td>somewhere</td></tr>
<tr><td><b>any-</b></td><td>anyone / anybody</td><td>anything</td><td>anywhere</td></tr>
<tr><td><b>no-</b></td><td>no one / nobody</td><td>nothing</td><td>nowhere</td></tr>
<tr><td><b>every-</b></td><td>everyone / everybody</td><td>everything</td><td>everywhere</td></tr></table>
<p>-one y -body significan lo mismo. <b>no one</b> se escribe separado (también no-one en RU).</p>` },
    { type: 'grammar', title: '2. Cuándo usar cada uno', html: `
<ul><li><b>Afirmativas:</b> some- → I need <b>something</b> to eat.</li>
<li><b>Negativas con not:</b> any- → I did<b>n't</b> see <b>anyone</b>.</li>
<li><b>Negativa sin not:</b> no- → I saw <b>no one</b>. / <b>Nobody</b> came. (✗ Anybody didn't come.)</li>
<li><b>Preguntas:</b> any- (neutral) → Was <b>anybody</b> there? / some- si esperas un sí u ofreces → Would you like <b>something</b> to drink?</li></ul>
<p><b>Singular:</b> <i>Everybody <b>loves</b> Sally. Everything <b>was</b> ready.</i></p>
<p><b>Una sola negación:</b> ✓ Nothing happened. ✗ Nothing didn't happen.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'someone', es: 'alguien', sounds: 'SAM-uan', ipa: 'ˈsʌmˌwʌn', ex: 'Someone is at the door.', exEs: 'Hay alguien en la puerta.', notes: '' },
      { en: 'anything', es: 'algo (?) / nada (con not)', sounds: 'É-ni-zing', ipa: 'ˈɛniˌθɪŋ', ex: "I didn't buy anything.", exEs: 'No compré nada.', notes: '' },
      { en: 'nobody', es: 'nadie', sounds: 'NÓU-ba-di', ipa: 'ˈnoʊˌbɑdi', ex: 'Nobody knows.', exEs: 'Nadie sabe.', notes: 'Verbo afirmativo.' },
      { en: 'everything', es: 'todo', sounds: 'É-vri-zing', ipa: 'ˈɛvriˌθɪŋ', ex: 'Everything is fine.', exEs: 'Todo está bien.', notes: 'Singular.' },
      { en: 'somewhere', es: 'en algún lugar', sounds: 'SAM-uer', ipa: 'ˈsʌmˌwɛr', ex: "My keys are somewhere here.", exEs: 'Mis llaves están por aquí.', notes: '' },
      { en: 'else', es: 'más, otro', sounds: 'els', ipa: 'ɛls', ex: 'Anything else?', exEs: '¿Algo más?', notes: 'someone else = otra persona.' }
    ] },
    { type: 'secrets', items: [
      { t: 'La doble negación española', d: '"No vino nadie" tiene dos negaciones en español. En inglés estándar, solo una: "Nobody came" o "No one came". También "I didn\'t see anybody".' },
      { t: '¿Algo más?', d: 'En tiendas oirás "Anything else?" (¿Algo más?). Respuestas: "No, that\'s all, thanks" o "Yes, can I also have…?"' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I need ___ to drink.', options: ['something', 'anything'], answer: 0, explain: 'Afirmativa.' },
    { type: 'mc', q: "I didn't see ___.", options: ['nobody', 'anybody'], answer: 1, explain: 'not + any-.' },
    { type: 'mc', q: '"No vino nadie" →', options: ['Nobody came.', "Nobody didn't come."], answer: 0, explain: 'Una negación.' },
    { type: 'mc', q: 'Everybody ___ here.', options: ['are', 'is'], answer: 1, explain: 'Singular.' },
    { type: 'fill', q: 'Is ___ there? (alguien, pregunta neutral)', answers: ['anyone', 'anybody'], explain: 'any-.' },
    { type: 'translate', dir: 'es-en', q: 'Todo está bien.', answers: ['Everything is fine', "Everything's fine", 'Everything is OK', 'Everything is okay', "Everything's OK"], explain: 'Everything + is.' }
  ],
  test: [
    { type: 'mc', q: "I can't find my keys ___.", options: ['nowhere', 'anywhere'], answer: 1, explain: 'not + any-.' },
    { type: 'mc', q: 'Would you like ___ to eat? (ofrecimiento)', options: ['something', 'nothing'], answer: 0, explain: 'some- al ofrecer.' },
    { type: 'mc', q: '___ knows the answer. (nadie)', options: ['Nobody', 'Anybody'], answer: 0, explain: 'Nobody.' },
    { type: 'mc', q: '"Nothing happened" significa…', options: ['No pasó nada.', 'Pasó algo.'], answer: 0, explain: 'nothing.' },
    { type: 'mc', q: '"¿Algo más?" →', options: ['Anything else?', 'Something more else?'], answer: 0, explain: 'Anything else?' },
    { type: 'fill', q: 'I looked ___ but I couldn\'t find it. (en todas partes)', answers: ['everywhere'], explain: 'everywhere.' },
    { type: 'fill', q: "There's ___ at the door. (alguien)", answers: ['someone', 'somebody'], explain: 'some-.' },
    { type: 'fix', q: 'Corrige: "I didn\'t buy nothing."', answers: ["I didn't buy anything", 'I bought nothing', 'I did not buy anything'], explain: 'Una sola negación.' },
    { type: 'fix', q: 'Corrige: "Everyone are happy."', answers: ['Everyone is happy'], explain: 'Singular.' },
    { type: 'translate', dir: 'es-en', q: 'No conozco a nadie aquí.', answers: ["I don't know anyone here", "I don't know anybody here", 'I know nobody here', 'I know no one here', 'I do not know anyone here'], explain: 'not + anyone.' }
  ],
  summary: { rules: ['-one/-body personas; -thing cosas; -where lugares.', 'some- afirmativa; any- negativa/pregunta; no- = negativo.', 'Verbo en singular.'], avoid: ["Doble negación: didn't … nothing."], remember: 'Anything else? = ¿Algo más?' },
  sources: [{ name: 'British Council LearnEnglish — Indefinite pronouns', url: 'https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/indefinite-pronouns' }],
  verification: 'Formas, verbo en singular, ausencia de doble negación ("Nobody came", "Nothing happened") y uso en preguntas contrastados con British Council. Las formas -where aparecen allí solo en un comentario del foro; su uso aquí es el estándar. no-one como variante británica no se contrastó en esta sesión.'
};
