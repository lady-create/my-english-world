export default {
  id: 'A0-083',
  objective: 'Nombrar las partes del cuerpo y decir qué te duele con "My … hurts" y "I have a headache".',
  learn: ['20 partes del cuerpo.', 'Plurales irregulares: foot/feet, tooth/teeth.', 'Posesivo con el cuerpo: my head (no "the head").', 'My head hurts. / I have a headache, stomachache, toothache.', 'Frases útiles en el médico o la farmacia.'],
  realLife: 'Si te enfermas en el extranjero, poder explicar qué te duele es esencial.',
  prereq: ['A0-082 Clothes'],
  sections: [
    { type: 'grammar', title: '1. Decir qué te duele', html: `
<ul><li><b>My</b> head <b>hurts</b>. / <b>My</b> feet <b>hurt</b>. (singular hurts, plural hurt)</li>
<li><b>I have a</b> headache / stomachache / toothache / backache / sore throat.</li>
<li><b>I'm sick.</b> (EE. UU.) / I'm ill. (Reino Unido) — Estoy enferma/o.</li></ul>
<p>En inglés se usa el <b>posesivo</b> con el cuerpo: "Me duele <b>la</b> cabeza" → <i>My head hurts</i>.</p>` },
    { type: 'vocab', title: '2. Cabeza y cara', items: [
      { en: 'head', es: 'cabeza', sounds: 'jed', ipa: 'hɛd', ex: 'My head hurts.', exEs: 'Me duele la cabeza.', notes: '' },
      { en: 'face', es: 'cara', sounds: 'féis', ipa: 'feɪs', ex: 'a happy face', exEs: 'una cara feliz', notes: '' },
      { en: 'eye / eyes', es: 'ojo / ojos', sounds: 'ái / áiz', ipa: 'aɪ / aɪz', ex: 'blue eyes', exEs: 'ojos azules', notes: 'Suena igual que I.' },
      { en: 'ear', es: 'oreja, oído', sounds: 'ier', ipa: 'ɪr', ex: 'My ear hurts.', exEs: 'Me duele el oído.', notes: '' },
      { en: 'nose', es: 'nariz', sounds: 'nóuz', ipa: 'noʊz', ex: 'a small nose', exEs: 'una nariz pequeña', notes: '' },
      { en: 'mouth', es: 'boca', sounds: 'máuz (z española)', ipa: 'maʊθ', ex: 'Open your mouth.', exEs: 'Abre la boca.', notes: 'Termina en /θ/.' },
      { en: 'tooth / teeth', es: 'diente / dientes', sounds: 'tuuz / tiiz', ipa: 'tuθ / tiθ', ex: 'Brush your teeth.', exEs: 'Cepíllate los dientes.', notes: '' },
      { en: 'throat', es: 'garganta', sounds: 'zrout', ipa: 'θroʊt', ex: 'I have a sore throat.', exEs: 'Me duele la garganta.', notes: '/θr/ al inicio.' }
    ] },
    { type: 'vocab', title: '3. Cuerpo', items: [
      { en: 'neck', es: 'cuello', sounds: 'nek', ipa: 'nɛk', ex: 'My neck hurts.', exEs: 'Me duele el cuello.', notes: '' },
      { en: 'shoulder', es: 'hombro', sounds: 'SHÓUL-der', ipa: 'ˈʃoʊldər', ex: 'my left shoulder', exEs: 'mi hombro izquierdo', notes: '' },
      { en: 'arm', es: 'brazo', sounds: 'arm', ipa: 'ɑrm', ex: 'a broken arm', exEs: 'un brazo roto', notes: '' },
      { en: 'hand', es: 'mano', sounds: 'jænd', ipa: 'hænd', ex: 'Wash your hands.', exEs: 'Lávate las manos.', notes: '' },
      { en: 'finger', es: 'dedo (de la mano)', sounds: 'FÍN-guer', ipa: 'ˈfɪŋɡər', ex: 'five fingers', exEs: 'cinco dedos', notes: 'Del pie: toe.' },
      { en: 'back', es: 'espalda', sounds: 'bæk', ipa: 'bæk', ex: 'My back hurts.', exEs: 'Me duele la espalda.', notes: '' },
      { en: 'stomach', es: 'estómago', sounds: 'STÁ-mek', ipa: 'ˈstʌmək', ex: 'I have a stomachache.', exEs: 'Me duele el estómago.', notes: 'ch = /k/.' },
      { en: 'leg', es: 'pierna', sounds: 'leg', ipa: 'lɛɡ', ex: 'long legs', exEs: 'piernas largas', notes: '' },
      { en: 'knee', es: 'rodilla', sounds: 'nii', ipa: 'ni', ex: 'My knee hurts.', exEs: 'Me duele la rodilla.', notes: 'La k no suena.' },
      { en: 'foot / feet', es: 'pie / pies', sounds: 'fut / fiit', ipa: 'fʊt / fit', ex: 'My feet hurt.', exEs: 'Me duelen los pies.', notes: '' },
      { en: 'headache', es: 'dolor de cabeza', sounds: 'JÉD-eik', ipa: 'ˈhɛdˌeɪk', ex: 'I have a headache.', exEs: 'Tengo dolor de cabeza.', notes: 'ache = /eɪk/.' },
      { en: 'hurt', es: 'doler', sounds: 'jert', ipa: 'hərt', ex: 'It hurts!', exEs: '¡Duele!', notes: '' }
    ] },
    { type: 'pron', title: '4. Letras mudas', html: `<p><b>knee</b> (k muda), <b>stomach</b> (ch = /k/), <b>ache</b> (/eɪk/). Repite: <i>knee, stomachache, headache</i>.</p>`,
      items: [{ en: 'knee', ipa: 'ni' }, { en: 'stomachache', ipa: 'ˈstʌməkˌeɪk' }, { en: 'throat', ipa: 'θroʊt' }, { en: 'mouth', ipa: 'maʊθ' }] },
    { type: 'secrets', items: [
      { t: 'En la farmacia', d: '"Do you have something for a headache?" (¿Tiene algo para el dolor de cabeza?). Para medicamentos con receta necesitas a prescription.' },
      { t: 'Emergencias', d: 'Número de emergencias: 911 en EE. UU. y Canadá; 999 (y 112) en el Reino Unido.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en el médico', lines: [
      { who: 'Doctor', en: "What's the problem?", es: '¿Cuál es el problema?' },
      { who: 'Jordan', en: 'I have a headache and a sore throat.', es: 'Tengo dolor de cabeza y me duele la garganta.' },
      { who: 'Doctor', en: 'Does your stomach hurt?', es: '¿Le duele el estómago?' },
      { who: 'Jordan', en: "No, it doesn't. But my back hurts a little.", es: 'No. Pero me duele un poco la espalda.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Me duele la cabeza" →', options: ['The head hurts me.', 'My head hurts.', 'I hurt the head.'], answer: 1, explain: 'My head hurts.' },
    { type: 'mc', q: '"rodilla" →', options: ['knee', 'neck', 'nail'], answer: 0, explain: 'knee.' },
    { type: 'mc', q: 'My feet ___.', options: ['hurt', 'hurts'], answer: 0, explain: 'feet plural → hurt.' },
    { type: 'match', pairs: [['shoulder', 'hombro'], ['throat', 'garganta'], ['back', 'espalda'], ['finger', 'dedo']], explain: 'Cuerpo.' },
    { type: 'listen', say: 'I have a stomachache', options: ['I have a stomachache', 'I have a headache', 'I have a toothache'], answer: 0, explain: 'stomachache.' },
    { type: 'fill', q: 'Brush your ___. (dientes)', answers: ['teeth'], explain: 'teeth.' },
    { type: 'speak', say: 'I have a headache. My back hurts.', es: 'Tengo dolor de cabeza. Me duele la espalda.' }
  ],
  test: [
    { type: 'mc', q: '"Lávate las manos" →', options: ['Wash the hands.', 'Wash your hands.'], answer: 1, explain: 'Posesivo.' },
    { type: 'mc', q: 'Número de emergencias en EE. UU.:', options: ['911', '999', '105'], answer: 0, explain: '911.' },
    { type: 'mc', q: '"dolor de muelas" →', options: ['toothache', 'teethache', 'tooth pain ache'], answer: 0, explain: 'toothache.' },
    { type: 'mc', q: 'Plural de foot:', options: ['foots', 'feet'], answer: 1, explain: 'feet.' },
    { type: 'mc', q: '"I have a sore throat" →', options: ['Me duele la garganta.', 'Tengo sed.', 'Tengo tos.'], answer: 0, explain: 'sore throat.' },
    { type: 'listen', say: 'My knee hurts', options: ['My knee hurts', 'My neck hurts', 'My nose hurts'], answer: 0, explain: 'knee.' },
    { type: 'listen', say: 'Open your mouth', options: ['Open your mouth', 'Open your mouse', 'Open your mind'], answer: 0, explain: 'mouth.' },
    { type: 'listen-type', say: 'shoulder', answers: ['shoulder'], explain: 'shoulder.' },
    { type: 'fill', q: 'I have a ___. (dolor de cabeza)', answers: ['headache'], explain: 'headache.' },
    { type: 'translate', dir: 'es-en', q: 'Me duelen los pies.', answers: ['My feet hurt', 'My feet hurt.'], explain: 'My feet hurt.' }
  ],
  summary: { rules: ['My + parte + hurts/hurt.', 'I have a headache / stomachache / sore throat.', 'Posesivo con el cuerpo.'], avoid: ['"The head hurts me".', '"foots", "tooths".'], remember: 'knee: la k no suena.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar. Números de emergencia 911 (EE. UU./Canadá) y 999/112 (Reino Unido) son datos públicos generales. Transcripciones pendientes de contraste palabra por palabra.'
};
