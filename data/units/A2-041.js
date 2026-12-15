export default {
  id: 'A2-041',
  objective: "Usar must para expresar obligación fuerte o necesidad (a menudo personal) y mustn't para prohibiciones, con la forma correcta de los verbos modales.",
  learn: ['must + verbo base (sin to, sin -s).', "mustn't = prohibido (no = no es necesario).", 'must not en carteles y normas escritas.', "Pronunciación: mustn't /ˈmʌsənt/, la primera t no suena."],
  realLife: 'Carteles y normas: "Passengers must show their tickets", "You mustn\'t smoke here"; y obligaciones personales: "I must call my mom."',
  prereq: ['A2-040 Present Perfect review'],
  sections: [
    { type: 'grammar', title: '1. Los verbos modales', html: `
<p>Los modales (can, must, should, might, could, would…) tienen reglas especiales:</p>
<ul><li>Van seguidos de <b>verbo base sin to</b>: She must <b>go</b> (✗ must to go).</li>
<li><b>No</b> llevan -s en tercera persona: He <b>must</b> (✗ musts).</li>
<li>Negativa y pregunta <b>sin do</b>: You mustn't… / Must I…?</li></ul>` },
    { type: 'grammar', title: '2. must y mustn\'t', html: `
<table><tr><th>Forma</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td><b>must</b></td><td>obligación fuerte, necesidad (a menudo la decide quien habla)</td><td>I <b>must</b> phone my dad. / You <b>must</b> try this cake!</td></tr>
<tr><td><b>must not</b></td><td>prohibición en normas escritas</td><td>Visitors <b>must not</b> park here.</td></tr>
<tr><td><b>mustn't</b></td><td>prohibición (a menudo la impone quien habla)</td><td>You <b>mustn't</b> be late to class.</td></tr></table>
<p>Para el <b>pasado</b> no existe "musted": se usa <b>had to</b> (I had to pay…). Lo verás en A2-042.</p>
<p class="muted">En inglés americano hablado, must para obligación suena algo formal; es más frecuente have to / have got to. must es muy común en normas escritas y en recomendaciones entusiastas (You must see it!).</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'must', es: 'tener que, deber (obligación fuerte)', sounds: 'mast', ipa: 'mʌst', ex: 'I must finish this today.', exEs: 'Tengo que terminar esto hoy.', notes: 'Forma débil /məst/.' },
      { en: "mustn't", es: 'no deber, estar prohibido', sounds: 'MÁ-sent', ipa: 'ˈmʌsənt', ex: "You mustn't touch that.", exEs: 'No debes tocar eso.', notes: 'La primera t no suena.' },
      { en: 'sign', es: 'cartel, señal', sounds: 'sain', ipa: 'saɪn', ex: 'Read the sign.', exEs: 'Lee el cartel.', notes: 'g muda.' },
      { en: 'allowed', es: 'permitido', sounds: 'a-LÁUD', ipa: 'əˈlaʊd', ex: 'Pets are not allowed.', exEs: 'No se permiten mascotas.', notes: '' },
      { en: 'seat belt', es: 'cinturón de seguridad', sounds: 'SIIT belt', ipa: 'ˈsit ˌbɛlt', ex: 'You must wear a seat belt.', exEs: 'Debes usar cinturón de seguridad.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: "mustn't ≠ no tienes que", d: "\"You mustn't go\" = No debes ir (está prohibido). \"You don't have to go\" = No hace falta que vayas. ¡Confundirlos cambia totalmente el mensaje! (A2-042)" },
      { t: 'must también recomienda', d: '"You must visit Arequipa!" no es una orden: es una recomendación entusiasta.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'You ___ wear a helmet.', options: ['must', 'must to', 'musts'], answer: 0, explain: 'must + base.' },
    { type: 'mc', q: 'She ___ finish today.', options: ['musts', 'must'], answer: 1, explain: 'Sin -s.' },
    { type: 'fill', q: "You ___ smoke in the hospital. (prohibido, contracción)", answers: ["mustn't"], explain: "mustn't." },
    { type: 'mc', q: '"You mustn\'t park here" significa…', options: ['Está prohibido estacionar aquí.', 'No es necesario estacionar aquí.'], answer: 0, explain: 'Prohibición.' },
    { type: 'listen', say: "You mustn't be late.", options: ["You mustn't be late.", 'You must be late.'], answer: 0, explain: "mustn't." },
    { type: 'translate', dir: 'es-en', q: 'Tengo que llamar a mi papá.', answers: ['I must call my dad', 'I have to call my dad', 'I must phone my dad', 'I have to phone my dad', 'I need to call my dad'], explain: 'must / have to.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es correcta?', options: ['He must to go.', 'He must go.', 'He musts go.'], answer: 1, explain: 'must + base.' },
    { type: 'mc', q: 'Pasado de "I must pay":', options: ['I musted pay.', 'I had to pay.'], answer: 1, explain: 'had to.' },
    { type: 'mc', q: 'Cartel: "Visitors ___ feed the animals."', options: ['must not', "don't must"], answer: 0, explain: 'must not.' },
    { type: 'mc', q: '"You must try the ceviche!" es…', options: ['una recomendación', 'una prohibición'], answer: 0, explain: 'Recomendación.' },
    { type: 'fill', q: 'Passengers ___ show their tickets. (obligación)', answers: ['must'], explain: 'must.' },
    { type: 'fill', q: "Pets are not ___ in the restaurant. (permitidos)", answers: ['allowed'], explain: 'allowed.' },
    { type: 'fix', q: 'Corrige: "You don\'t must touch it."', answers: ["You mustn't touch it", 'You must not touch it'], explain: 'Modal sin do.' },
    { type: 'fix', q: 'Corrige: "She musts study more."', answers: ['She must study more'], explain: 'Sin -s.' },
    { type: 'listen', say: 'You must wear a seat belt.', options: ['You must wear a seat belt.', "You mustn't wear a seat belt."], answer: 0, explain: 'must.' },
    { type: 'translate', dir: 'es-en', q: 'No debes llegar tarde.', answers: ["You mustn't be late", 'You must not be late', "You can't be late"], explain: "mustn't." }
  ],
  summary: { rules: ['Modal + verbo base, sin -s, sin do.', "must = obligación fuerte; mustn't = prohibido.", 'Pasado: had to.'], avoid: ['must to', "don't must"], remember: "mustn't /ˈmʌsənt/." },
  sources: [{ name: 'British Council LearnEnglish — Modals: permission and obligation', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-permission-obligation' }, { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: "must (obligación fuerte desde quien habla), must not en carteles, mustn't como prohibición y had to para el pasado contrastados con British Council. La observación sobre la frecuencia de must en EE. UU. es general, no contrastada con una fuente concreta en esta sesión."
};
