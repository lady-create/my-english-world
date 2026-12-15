export default {
  id: 'A2-024',
  objective: 'Usar be going to para hacer predicciones basadas en evidencia presente (lo que ves o sabes ahora), y diferenciarlas de las predicciones con will basadas en opinión.',
  learn: ['Evidencia + going to: Look at those clouds! It\'s going to rain.', 'Opinión + will: I think it will rain tomorrow.', 'Expresiones de evidencia: Look!, Be careful!, Watch out!', 'Vocabulario de situaciones visibles.'],
  realLife: 'Avisar de algo que está a punto de pasar: "Careful! You\'re going to fall!", "Hurry up, we\'re going to miss the bus!"',
  prereq: ['A2-023 Going To: Plans'],
  sections: [
    { type: 'grammar', title: '1. Predicción con evidencia', html: `
<p>Usamos <b>going to</b> cuando <b>vemos o sabemos algo ahora</b> que nos indica lo que va a pasar:</p>
<ul><li>Look at those black clouds. I think it<b>'s going to rain</b>.</li>
<li>Be careful! That glass <b>is going to fall</b>.</li>
<li>It's 8:55 and the class starts at 9. We<b>'re going to be</b> late!</li></ul>` },
    { type: 'grammar', title: '2. going to (evidencia) vs will (opinión)', html: `
<table><tr><th>going to</th><th>will</th></tr>
<tr><td>Hay una pista <b>ahora</b>.</td><td>Es una creencia u opinión.</td></tr>
<tr><td>Look at the sky! It<b>'s going to</b> rain.</td><td>I think it<b>'ll</b> rain next week.</td></tr>
<tr><td>She's very pale. She<b>'s going to</b> faint.</td><td>I'm sure she<b>'ll</b> be a great doctor.</td></tr></table>
<p class="muted">En muchas predicciones ambas formas son posibles; la diferencia es de matiz.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'Watch out!', es: '¡Cuidado!', sounds: 'uach ÁUT', ipa: 'ˌwɑtʃ ˈaʊt', ex: "Watch out! You're going to hit the door!", exEs: '¡Cuidado! ¡Te vas a golpear con la puerta!', notes: '' },
      { en: 'Be careful!', es: '¡Ten cuidado!', sounds: 'bi KÉR-ful', ipa: 'bi ˈkɛrfəl', ex: "Be careful! It's going to fall.", exEs: '¡Ten cuidado! Se va a caer.', notes: '' },
      { en: 'cloud', es: 'nube', sounds: 'klaud', ipa: 'klaʊd', ex: 'Look at those clouds.', exEs: 'Mira esas nubes.', notes: '' },
      { en: 'miss (the bus)', es: 'perder (el bus)', sounds: 'mis', ipa: 'mɪs', ex: "We're going to miss the bus!", exEs: '¡Vamos a perder el bus!', notes: '' },
      { en: 'Hurry up!', es: '¡Apúrate!', sounds: 'jé-ri AP', ipa: 'ˌhəri ˈʌp', ex: "Hurry up! We're going to be late.", exEs: '¡Apúrate! Vamos a llegar tarde.', notes: '' },
      { en: 'have a baby', es: 'tener un bebé', sounds: 'jæv a BÉI-bi', ipa: 'ˌhæv ə ˈbeɪbi', ex: "She's going to have a baby.", exEs: 'Va a tener un bebé.', notes: 'Evidencia: embarazo.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Pregúntate: ¿hay una pista ahora?', d: 'Si puedes señalar algo que lo prueba (nubes, la hora, un vaso al borde), usa going to. Si es tu opinión sobre algo lejano, will.' },
      { t: 'Embarazada', d: '"She\'s going to have a baby" es la forma natural (y evita el falso amigo embarrassed, A0-095). También: She\'s pregnant.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "Look at the sky! It ___ rain.", options: ["'s going to", "'ll"], answer: 0, explain: 'Evidencia.' },
    { type: 'mc', q: 'I think people ___ live on Mars one day.', options: ['are going to', 'will'], answer: 1, explain: 'Opinión lejana (will es lo más natural).' },
    { type: 'fill', q: "Watch out! You're going to ___! (caerte)", answers: ['fall'], explain: 'fall.' },
    { type: 'fill', q: "It's 8:58. We're going to be ___! (tarde)", answers: ['late'], explain: 'late.' },
    { type: 'match', pairs: [['Watch out!', '¡Cuidado!'], ['Hurry up!', '¡Apúrate!'], ['cloud', 'nube'], ['miss the bus', 'perder el bus']], explain: 'Vocabulario.' },
    { type: 'translate', dir: 'es-en', q: '¡Ten cuidado! Se va a caer.', answers: ["Be careful! It's going to fall", 'Be careful! It is going to fall', "Be careful, it's going to fall"], explain: 'Evidencia.' }
  ],
  test: [
    { type: 'mc', q: 'The baby is crying. She ___ wake up everybody.', options: ["'s going to", "'ll probably"], answer: 0, explain: 'Evidencia presente.' },
    { type: 'mc', q: '¿Cuál es una predicción basada en evidencia?', options: ["He's driving too fast. He's going to crash.", 'I think he will be famous one day.'], answer: 0, explain: 'Evidencia.' },
    { type: 'mc', q: '"Va a tener un bebé" →', options: ["She's going to have a baby.", "She's going to embarrassed."], answer: 0, explain: 'have a baby.' },
    { type: 'mc', q: '"Mira esas nubes" →', options: ['Look at those clouds.', 'Look those clouds.'], answer: 0, explain: 'look at.' },
    { type: 'fill', q: "___ up! The train is going to leave!", answers: ['Hurry'], explain: 'Hurry up!' },
    { type: 'fill', q: "Look at that man! He ___ going to fall.", answers: ['is', "'s"], explain: 'is going to.' },
    { type: 'fill', q: 'I think it ___ be a good year. (opinión)', answers: ['will', "'ll"], explain: 'Opinión → will.' },
    { type: 'fix', q: 'Corrige: "Look! The bus going to leave."', answers: ['Look! The bus is going to leave', "Look! The bus's going to leave"], explain: 'Falta is.' },
    { type: 'order', words: ["We're", 'going', 'miss', 'to', 'the', 'bus'], answer: "We're going to miss the bus", explain: 'going to + V.' },
    { type: 'translate', dir: 'es-en', q: '¡Cuidado! ¡Te vas a caer!', answers: ["Watch out! You're going to fall!", "Be careful! You're going to fall!", "Watch out! You're going to fall", "Be careful! You're going to fall", 'Watch out! You are going to fall!', 'Be careful! You are going to fall!'], explain: 'going to fall.' }
  ],
  summary: { rules: ['Evidencia ahora → going to.', 'Opinión o creencia → will.'], avoid: ['Olvidar am/is/are.'], remember: '¿Hay una pista ahora? → going to.' },
  sources: [
    { name: 'British Council LearnEnglish — Talking about the future', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/talking-about-future' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'going to para "predictions based on evidence we can see" y el ejemplo de las nubes contrastados con British Council. La nota sobre el solapamiento will/going to en algunas predicciones es una observación general no contrastada en esta sesión.'
};
