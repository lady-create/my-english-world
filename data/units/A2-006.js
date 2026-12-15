export default {
  id: 'A2-006',
  objective: 'Ampliar el repertorio con 16 verbos irregulares frecuentes, agrupados por patrón para recordarlos mejor: -ought/-aught, cambio de vocal, -t final e invariables.',
  learn: ['Grupo -ought/-aught: think, bring, teach, catch.', 'Grupo cambio de vocal: give, know, write, speak, drive, sit.', 'Grupo -t: leave, meet, sleep, feel, send, lose.', 'Invariables: put, cut.'],
  realLife: 'Con 28 irregulares (A2-005 + esta unidad) ya puedes contar casi cualquier día, viaje o anécdota.',
  prereq: ['A2-005 Irregular Verbs I'],
  sections: [
    { type: 'grammar', title: '1. Aprende por patrones', html: `
<table><tr><th>Patrón</th><th>Verbos</th></tr>
<tr><td><b>-ought / -aught</b> (suena /ɔt/)</td><td>think → <b>thought</b>, bring → <b>brought</b>, teach → <b>taught</b>, catch → <b>caught</b></td></tr>
<tr><td><b>Cambio de vocal</b></td><td>give → <b>gave</b>, know → <b>knew</b>, write → <b>wrote</b>, speak → <b>spoke</b>, drive → <b>drove</b>, sit → <b>sat</b></td></tr>
<tr><td><b>Vocal corta + t/d</b></td><td>leave → <b>left</b>, meet → <b>met</b>, sleep → <b>slept</b>, feel → <b>felt</b>, send → <b>sent</b>, lose → <b>lost</b></td></tr>
<tr><td><b>No cambian</b></td><td>put → <b>put</b>, cut → <b>cut</b></td></tr></table>` },
    { type: 'vocab', title: '2. Los pasados con su pronunciación', items: [
      { en: 'thought', es: 'pensé / pensó', sounds: 'zot (con la lengua entre los dientes)', ipa: 'θɔt', ex: 'I thought it was easy.', exEs: 'Pensé que era fácil.', notes: '/θ/ inicial.' },
      { en: 'brought', es: 'traje / trajo', sounds: 'brot', ipa: 'brɔt', ex: 'She brought a cake.', exEs: 'Trajo un pastel.', notes: '' },
      { en: 'taught', es: 'enseñé / enseñó', sounds: 'tot', ipa: 'tɔt', ex: 'My dad taught me to swim.', exEs: 'Mi papá me enseñó a nadar.', notes: '' },
      { en: 'caught', es: 'atrapé, tomé (bus)', sounds: 'kot', ipa: 'kɔt', ex: 'I caught the bus.', exEs: 'Alcancé el bus.', notes: '' },
      { en: 'gave', es: 'di / dio', sounds: 'geiv', ipa: 'ɡeɪv', ex: 'He gave me a gift.', exEs: 'Me dio un regalo.', notes: '' },
      { en: 'knew', es: 'sabía, conocía', sounds: 'nu', ipa: 'nu', ex: 'I knew the answer.', exEs: 'Sabía la respuesta.', notes: 'k muda; suena igual que new.' },
      { en: 'wrote', es: 'escribí / escribió', sounds: 'rout', ipa: 'roʊt', ex: 'She wrote a letter.', exEs: 'Escribió una carta.', notes: 'w muda.' },
      { en: 'spoke', es: 'hablé / habló', sounds: 'spouk', ipa: 'spoʊk', ex: 'We spoke English.', exEs: 'Hablamos inglés.', notes: '' },
      { en: 'left', es: 'salí, dejé, me fui', sounds: 'left', ipa: 'lɛft', ex: 'I left at six.', exEs: 'Salí a las seis.', notes: 'También "izquierda".' },
      { en: 'met', es: 'conocí (a alguien), me reuní', sounds: 'met', ipa: 'mɛt', ex: 'I met Ana in 2020.', exEs: 'Conocí a Ana en 2020.', notes: 'meet = conocer por primera vez.' },
      { en: 'slept', es: 'dormí / durmió', sounds: 'slept', ipa: 'slɛpt', ex: 'I slept eight hours.', exEs: 'Dormí ocho horas.', notes: '' },
      { en: 'felt', es: 'me sentí / se sintió', sounds: 'felt', ipa: 'fɛlt', ex: 'I felt tired.', exEs: 'Me sentí cansada.', notes: '' },
      { en: 'lost', es: 'perdí / perdió', sounds: 'lost', ipa: 'lɔst', ex: 'I lost my keys.', exEs: 'Perdí mis llaves.', notes: '' },
      { en: 'put', es: 'puse / puso', sounds: 'put', ipa: 'pʊt', ex: 'I put it on the table.', exEs: 'Lo puse en la mesa.', notes: 'Igual en presente y pasado.' }
    ] },
    { type: 'secrets', items: [
      { t: 'put y cut: el contexto manda', d: 'Como no cambian, la expresión de tiempo o la -s te dice si es presente o pasado: "She puts" (presente) / "She put … yesterday" (pasado).' },
      { t: 'Familias que suenan igual', d: 'thought, brought, bought, taught y caught riman entre sí (/ɔt/). Apréndelos juntos.' }
    ] }
  ],
  practice: [
    { type: 'match', pairs: [['think', 'thought'], ['teach', 'taught'], ['bring', 'brought'], ['catch', 'caught']], explain: '-ought / -aught.' },
    { type: 'match', pairs: [['write', 'wrote'], ['speak', 'spoke'], ['give', 'gave'], ['know', 'knew']], explain: 'Cambio de vocal.' },
    { type: 'fill', q: 'I ___ (meet) my best friend at school.', answers: ['met'], explain: 'met.' },
    { type: 'fill', q: 'She ___ (leave) the office at 7.', answers: ['left'], explain: 'left.' },
    { type: 'fill', q: 'We ___ (sleep) on the bus.', answers: ['slept'], explain: 'slept.' },
    { type: 'listen', say: 'wrote', options: ['wrote', 'right', 'rote'], answer: 0, explain: '/roʊt/.' },
    { type: 'translate', dir: 'es-en', q: 'Perdí mi teléfono.', answers: ['I lost my phone', 'I lost my cell phone'], explain: 'lost.' }
  ],
  test: [
    { type: 'mc', q: 'Pasado de "think":', options: ['thinked', 'thought', 'thank'], answer: 1, explain: 'thought.' },
    { type: 'mc', q: 'Pasado de "put":', options: ['putted', 'put', 'pat'], answer: 1, explain: 'Invariable.' },
    { type: 'mc', q: 'Pasado de "feel":', options: ['feeled', 'fell', 'felt'], answer: 2, explain: 'felt (fell es pasado de fall).' },
    { type: 'mc', q: 'Pasado de "know":', options: ['knowed', 'knew', 'known'], answer: 1, explain: 'knew.' },
    { type: 'mc', q: '¿Qué palabra NO rima con "taught"?', options: ['caught', 'brought', 'wrote'], answer: 2, explain: 'wrote /roʊt/.' },
    { type: 'fill', q: 'He ___ (give) me his number.', answers: ['gave'], explain: 'gave.' },
    { type: 'fill', q: 'We ___ (speak) to the manager.', answers: ['spoke'], explain: 'spoke.' },
    { type: 'fill', q: 'My mom ___ (teach) me to cook.', answers: ['taught'], explain: 'taught.' },
    { type: 'fix', q: 'Corrige: "I bringed my lunch."', answers: ['I brought my lunch'], explain: 'brought.' },
    { type: 'translate', dir: 'es-en', q: 'Conocí a tu hermano ayer.', answers: ['I met your brother yesterday', 'Yesterday I met your brother'], explain: 'meet → met.' }
  ],
  summary: { rules: ['Agrupa los irregulares por patrón.', '-ought/-aught = /ɔt/.', 'put y cut no cambian.'], avoid: ['thinked, bringed, knowed.', 'Confundir felt (feel) con fell (fall).'], remember: 'Repasa estos verbos en la sección Repaso cada día.' },
  sources: [
    { name: 'British Council LearnEnglish — Irregular verbs', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/irregular-verbs' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Formas contrastadas con la lista del British Council (catch–caught y sit–sat no figuran en ella; son formas estándar que no se contrastaron en esta sesión). IPA según la clave americana de Oxford (lost /lɔst/; algunos hablantes dicen /lɑst/); pendiente de contraste entrada por entrada.'
};
