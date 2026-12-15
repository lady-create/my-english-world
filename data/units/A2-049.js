export default {
  id: 'A2-049',
  objective: 'Comunicarse en una consulta médica básica: describir síntomas, entender preguntas e indicaciones del médico o farmacéutico, y pedir medicinas en una farmacia.',
  learn: ['I have a headache / a sore throat / a fever.', 'My … hurts. / I feel sick / dizzy.', 'Preguntas del médico: How long have you had…? / Are you allergic to…?', 'Indicaciones: Take this twice a day. / You should rest.'],
  realLife: 'Si te enfermas de viaje o en un país anglohablante, estas frases te ayudan a explicarte y entender las instrucciones. En una emergencia real, pide ayuda profesional de inmediato.',
  prereq: ['A2-048 Giving Advice'],
  sections: [
    { type: 'grammar', title: '1. Describir síntomas', html: `
<table><tr><th>Estructura</th><th>Ejemplos</th></tr>
<tr><td>I have (got) a / an…</td><td>a headache, a stomachache, a sore throat, a cough, a cold, a fever, the flu</td></tr>
<tr><td>My … hurts. / My … hurt.</td><td>My back hurts. My feet hurt.</td></tr>
<tr><td>I feel…</td><td>sick (con náuseas / enfermo), dizzy (mareado), tired, weak</td></tr>
<tr><td>I can't…</td><td>I can't sleep. I can't eat.</td></tr></table>
<p class="muted">🇺🇸 <i>I have a fever</i>. 🇬🇧 también <i>I have a temperature</i>. 🇺🇸 <i>drugstore / pharmacy</i>; 🇬🇧 <i>chemist's / pharmacy</i>.</p>` },
    { type: 'grammar', title: '2. Lo que dice el médico', html: `
<ul><li>What's the problem? / What seems to be the problem?</li>
<li><b>How long have you had</b> this cough? — For three days. / Since Monday.</li>
<li>Are you allergic to any medicine?</li>
<li>Take this medicine <b>twice a day</b> / <b>every eight hours</b> / <b>after meals</b>.</li>
<li>You should rest and drink a lot of water. / Come back if you don't feel better.</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'headache', es: 'dolor de cabeza', sounds: 'JÉ-deik', ipa: 'ˈhɛdˌeɪk', ex: 'I have a terrible headache.', exEs: 'Tengo un dolor de cabeza terrible.', notes: 'ache suena /eɪk/.' },
      { en: 'sore throat', es: 'dolor de garganta', sounds: 'sor ZROUT', ipa: 'ˌsɔr ˈθroʊt', ex: 'I have a sore throat.', exEs: 'Me duele la garganta.', notes: '' },
      { en: 'fever', es: 'fiebre', sounds: 'FÍI-ver', ipa: 'ˈfivər', ex: 'She has a high fever.', exEs: 'Tiene fiebre alta.', notes: '' },
      { en: 'cough', es: 'tos; toser', sounds: 'kof', ipa: 'kɔf', ex: "I've had a cough for a week.", exEs: 'Tengo tos desde hace una semana.', notes: 'gh = /f/.' },
      { en: 'hurt', es: 'doler', sounds: 'jert', ipa: 'hərt', ex: 'My back hurts.', exEs: 'Me duele la espalda.', notes: 'Pasado: hurt.' },
      { en: 'dizzy', es: 'mareado/a', sounds: 'DÍ-zi', ipa: 'ˈdɪzi', ex: 'I feel dizzy.', exEs: 'Me siento mareada.', notes: '' },
      { en: 'allergic to', es: 'alérgico/a a', sounds: 'a-LÉR-yik tu', ipa: 'əˈlərdʒɪk tə', ex: "I'm allergic to penicillin.", exEs: 'Soy alérgica a la penicilina.', notes: '' },
      { en: 'prescription', es: 'receta médica', sounds: 'pri-SKRÍP-shen', ipa: 'prɪˈskrɪpʃən', ex: 'You need a prescription for this.', exEs: 'Necesitas receta para esto.', notes: '' },
      { en: 'twice a day', es: 'dos veces al día', sounds: 'tuais a DEI', ipa: 'ˈtwaɪs ə ˈdeɪ', ex: 'Take it twice a day.', exEs: 'Tómalo dos veces al día.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'Me duele = My … hurts', d: 'No se dice "Me hurts my head". El sujeto es la parte del cuerpo: My head hurts. O con -ache: I have a headache.' },
      { t: '"I feel sick" en EE. UU.', d: 'Puede significar "me siento enfermo" o "tengo náuseas". En Reino Unido suele significar "tengo ganas de vomitar".' },
      { t: 'Seguridad', d: 'Esta lección enseña idioma, no medicina. Si tienes síntomas, consulta a un profesional de salud.' }
    ] },
    { type: 'dialogue', title: '4. En el consultorio', lines: [
      { who: 'Doctor', en: 'Good morning. What seems to be the problem?', es: 'Buenos días. ¿Cuál es el problema?' },
      { who: 'Jordan', en: 'I have a sore throat and a cough, and I feel very tired.', es: 'Me duele la garganta, tengo tos y me siento muy cansada.' },
      { who: 'Doctor', en: 'How long have you had the cough?', es: '¿Desde cuándo tiene la tos?' },
      { who: 'Jordan', en: 'Since Sunday. And last night I had a fever.', es: 'Desde el domingo. Y anoche tuve fiebre.' },
      { who: 'Doctor', en: 'Are you allergic to any medicine?', es: '¿Es alérgica a algún medicamento?' },
      { who: 'Jordan', en: "No, I'm not.", es: 'No.' },
      { who: 'Doctor', en: 'OK. Take this twice a day after meals, and you should rest for two days.', es: 'Bien. Tome esto dos veces al día después de las comidas y debería descansar dos días.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Me duele la cabeza" →', options: ['I have a headache.', 'I have head pain me.'], answer: 0, explain: 'headache.' },
    { type: 'mc', q: '"Me duele la espalda" →', options: ['My back hurts.', 'Me hurts the back.'], answer: 0, explain: 'My … hurts.' },
    { type: 'fill', q: 'I have a sore ___. (garganta)', answers: ['throat'], explain: 'sore throat.' },
    { type: 'fill', q: "I'm allergic ___ peanuts.", answers: ['to'], explain: 'allergic to.' },
    { type: 'match', pairs: [['fever', 'fiebre'], ['cough', 'tos'], ['dizzy', 'mareado'], ['prescription', 'receta']], explain: 'Salud.' },
    { type: 'listen', say: 'cough', options: ['cough', 'cow', 'cup'], answer: 0, explain: '/kɔf/.' },
    { type: 'speak', say: "I have a headache and a sore throat. I've had a fever since yesterday.", es: 'Tengo dolor de cabeza y de garganta. Tengo fiebre desde ayer.' }
  ],
  test: [
    { type: 'mc', q: '"How long have you had this cough?" pregunta…', options: ['desde cuándo', 'por qué'], answer: 0, explain: 'How long.' },
    { type: 'mc', q: '"Take it every eight hours" →', options: ['cada ocho horas', 'durante ocho horas'], answer: 0, explain: 'every.' },
    { type: 'mc', q: '"Me duelen los pies" →', options: ['My feet hurt.', 'My feet hurts.'], answer: 0, explain: 'Plural → hurt.' },
    { type: 'mc', q: 'EE. UU.: "Tengo fiebre" →', options: ['I have a fever.', 'I have fever of body.'], answer: 0, explain: 'a fever.' },
    { type: 'mc', q: '"headache" se pronuncia…', options: ['/ˈhɛdˌeɪk/', '/ˈhɛdˌætʃ/'], answer: 0, explain: 'ache = /eɪk/.' },
    { type: 'fill', q: 'I feel ___. Everything is spinning! (mareado)', answers: ['dizzy'], explain: 'dizzy.' },
    { type: 'fill', q: 'Take this medicine ___ a day. (dos veces)', answers: ['twice'], explain: 'twice.' },
    { type: 'fill', q: 'You need a ___ for this medicine. (receta)', answers: ['prescription'], explain: 'prescription.' },
    { type: 'fix', q: 'Corrige: "Me hurts the stomach."', answers: ['My stomach hurts', 'I have a stomachache', 'I have a stomach ache'], explain: 'My stomach hurts.' },
    { type: 'translate', dir: 'es-en', q: 'Soy alérgica a la penicilina.', answers: ["I'm allergic to penicillin", 'I am allergic to penicillin'], explain: 'allergic to.' }
  ],
  summary: { rules: ['I have a + síntoma.', 'My … hurts.', 'I feel + adjetivo.', 'How long have you had…? — For / Since…'], avoid: ['Me hurts…'], remember: 'Ante una emergencia, busca ayuda profesional de inmediato.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario médico básico de uso general. Las diferencias EE. UU./RU (fever/temperature, drugstore/chemist\'s, feel sick) son las descritas habitualmente en diccionarios de aprendizaje, pero no se contrastaron con una entrada concreta en esta sesión. Contenido lingüístico, no consejo médico. IPA según la clave de Oxford.'
};
