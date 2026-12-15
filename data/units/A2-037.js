export default {
  id: 'A2-037',
  objective: 'Mantener una conversación sobre experiencias de vida: preguntar con Have you ever…?, responder, ampliar con Past Simple y reaccionar con interés.',
  learn: ['Encadenar: Present Perfect → Past Simple → opinión.', 'Preguntas de seguimiento: When? Where? Who with? What was it like?', 'Reacciones: Really? Lucky you! Me neither. So have I.', 'Experiencias comunes: try food, meet someone famous, win a prize, lose something.'],
  realLife: 'Ideal para romper el hielo en clases, viajes o entrevistas informales: "Have you ever done anything crazy?"',
  prereq: ['A2-036 Common Past Participles'],
  sections: [
    { type: 'text', title: '1. El esquema de una conversación de experiencias', html: `
<ol><li><b>Pregunta:</b> Have you ever + participio?</li>
<li><b>Respuesta:</b> Yes, I have. / No, never.</li>
<li><b>Seguimiento con Past Simple:</b> When did you…? Where did you…? Who did you go with?</li>
<li><b>Opinión:</b> What was it like? — It was amazing / scary / delicious.</li>
<li><b>Devolver:</b> What about you? / Have you?</li></ol>` },
    { type: 'grammar', title: '2. What was it like?', html: `
<p><b>What was it like?</b> = ¿Qué tal fue? / ¿Cómo era? (pide una descripción u opinión, no "¿te gustó?").</p>
<p>Respuesta: <i>It was really exciting, but a little scary.</i></p>
<p>Reacciones rápidas: <b>So have I!</b> (Yo también) tras una afirmativa con have; <b>Neither have I.</b> / <b>Me neither.</b> (Yo tampoco) tras una negativa.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'What was it like?', es: '¿Qué tal fue? / ¿Cómo era?', sounds: 'uat uas it LAIK', ipa: 'ˌwʌt wəz ɪt ˈlaɪk', ex: 'You went skydiving? What was it like?', exEs: '¿Hiciste paracaidismo? ¿Qué tal fue?', notes: 'No significa "¿te gustó?".' },
      { en: 'Lucky you!', es: '¡Qué suerte!', sounds: 'LÁ-ki YU', ipa: 'ˈlʌki ˈju', ex: "You've been to Japan? Lucky you!", exEs: '¿Has estado en Japón? ¡Qué suerte!', notes: '' },
      { en: 'So have I.', es: 'Yo también (he…).', sounds: 'SOU jæv ai', ipa: 'ˈsoʊ həv ˈaɪ', ex: "I've seen that movie. — So have I!", exEs: 'He visto esa película. — ¡Yo también!', notes: '' },
      { en: 'scary', es: 'que da miedo', sounds: 'SKÉ-ri', ipa: 'ˈskɛri', ex: 'It was a little scary.', exEs: 'Daba un poco de miedo.', notes: '' },
      { en: 'win → won → won', es: 'ganar (un premio, un partido)', sounds: 'uan', ipa: 'wʌn', ex: 'Have you ever won a prize?', exEs: '¿Alguna vez has ganado un premio?', notes: 'won suena como one.' },
      { en: 'famous', es: 'famoso/a', sounds: 'FÉI-mes', ipa: 'ˈfeɪməs', ex: 'Have you ever met anyone famous?', exEs: '¿Alguna vez has conocido a alguien famoso?', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"Like" en la pregunta no es "gustar"', d: '"What was it like?" usa like como preposición (como). Es "¿cómo fue?". Para "¿te gustó?" di "Did you like it?".' },
      { t: 'Haz preguntas abiertas', d: 'Después del "Yes, I have", pregunta When/Where/Who/What was it like. Las preguntas abiertas mantienen viva la conversación.' }
    ] },
    { type: 'dialogue', title: '4. Experiencias', lines: [
      { who: 'Sam', en: 'Have you ever met anyone famous?', es: '¿Alguna vez has conocido a alguien famoso?' },
      { who: 'Jordan', en: 'Yes, I have! I met a famous chef at a food festival.', es: '¡Sí! Conocí a un chef famoso en un festival gastronómico.' },
      { who: 'Sam', en: 'Really? When was that?', es: '¿En serio? ¿Cuándo fue eso?' },
      { who: 'Jordan', en: 'Two years ago. He was really friendly. Have you?', es: 'Hace dos años. Fue muy amable. ¿Y tú?' },
      { who: 'Sam', en: "No, never. But I've been on TV once!", es: 'No, nunca. ¡Pero una vez salí en la tele!' },
      { who: 'Jordan', en: 'No way! What was it like?', es: '¡No puede ser! ¿Qué tal fue?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"What was it like?" pregunta…', options: ['cómo fue', 'si te gustó'], answer: 0, explain: 'Descripción.' },
    { type: 'mc', q: '"I\'ve been to Brazil." — Tú también:', options: ['So have I.', 'So am I.', 'Me neither.'], answer: 0, explain: 'So have I.' },
    { type: 'mc', q: '"I\'ve never tried sushi." — Tú tampoco:', options: ['So have I.', 'Neither have I.'], answer: 1, explain: 'Negativa → Neither.' },
    { type: 'fill', q: 'Have you ever ___ (win) a competition?', answers: ['won'], explain: 'won.' },
    { type: 'fill', q: 'Yes, I have. I ___ (meet) him in 2022.', answers: ['met'], explain: 'Past Simple con fecha.' },
    { type: 'speak', say: 'Have you ever met anyone famous? What was it like?', es: '¿Alguna vez has conocido a alguien famoso? ¿Qué tal fue?' },
    { type: 'write', q: 'Escribe 3 preguntas "Have you ever…?" y responde una de ellas con 3 oraciones (Present Perfect + Past Simple + opinión).', model: "Have you ever tried a strange food? Have you ever won a prize? Have you ever lost your phone? — Yes, I've tried guinea pig. I ate it in Cusco in 2021. It was delicious, but a little strange.", checklist: ['¿Have you ever + participio?', '¿Respuesta con Present Perfect?', '¿Detalle con Past Simple y fecha?', '¿Opinión?'] }
  ],
  test: [
    { type: 'mc', q: '"¿Te gustó?" →', options: ['Did you like it?', 'What was it like?'], answer: 0, explain: 'Did you like it?' },
    { type: 'mc', q: '"I\'ve seen that movie twice." — "___! I love it too."', options: ['So have I', 'So did I'], answer: 0, explain: 'have → So have I.' },
    { type: 'mc', q: 'Seguimiento natural de "Yes, I have":', options: ['When did you go?', 'When have you gone?'], answer: 0, explain: 'Past Simple.' },
    { type: 'mc', q: '"Lucky you!" significa…', options: ['¡Qué suerte!', '¡Buena suerte!'], answer: 0, explain: 'Good luck = buena suerte.' },
    { type: 'fill', q: 'Have you ever ___ (lose) your passport?', answers: ['lost'], explain: 'lost.' },
    { type: 'fill', q: 'What ___ it like? — It was amazing!', answers: ['was'], explain: 'was.' },
    { type: 'fill', q: "I haven't been to Europe. — ___ have I. (tampoco)", answers: ['Neither', 'Nor'], explain: 'Neither have I.' },
    { type: 'fix', q: 'Corrige: "Have you ever meet a famous person?"', answers: ['Have you ever met a famous person?', 'Have you ever met a famous person'], explain: 'met.' },
    { type: 'listen', say: 'What was it like?', options: ['What was it like?', 'Did you like it?'], answer: 0, explain: 'What was it like?' },
    { type: 'translate', dir: 'es-en', q: '¿Alguna vez has ganado un premio?', answers: ['Have you ever won a prize?', 'Have you ever won a prize', 'Have you ever won an award?'], explain: 'won.' }
  ],
  summary: { rules: ['Pregunta (PP) → detalle (PS) → opinión.', 'What was it like? = ¿Qué tal fue?', 'So have I / Neither have I.'], avoid: ['What was it like? = ¿te gustó? ✗'], remember: 'Haz preguntas abiertas de seguimiento.' },
  sources: [
    { name: 'British Council LearnEnglish — Present perfect', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Uso del Present Perfect para experiencias contrastado con British Council. "What was it like?", "So have I" y las reacciones son usos conversacionales estándar no contrastados con una fuente concreta en esta sesión. IPA según la clave de Oxford.'
};
