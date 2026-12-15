export default {
  id: 'A0-052',
  objective: 'Aprender 16 adjetivos básicos de alta frecuencia para describir cosas y lugares (big, small, new, old, good, bad…).',
  learn: ['Qué es un adjetivo.', '16 adjetivos esenciales.', 'Que el adjetivo no cambia por género ni número.', 'old: viejo (cosas) y mayor (personas).'],
  realLife: 'Con pocos adjetivos ya puedes opinar: "The hotel is nice", "The food is good", "The room is small".',
  prereq: ['A0-051 Colors'],
  sections: [
    { type: 'grammar', title: '1. El adjetivo', html: `
<p>Un <b>adjetivo</b> (adjective) describe un sustantivo: <i>a <b>big</b> house</i>, <i>The house is <b>big</b>.</i></p>
<p>En inglés el adjetivo tiene <b>una sola forma</b>: big house, big houses; new car, new cars; a tall man, a tall woman.</p>` },
    { type: 'vocab', title: '2. Vocabulario', items: [
      { en: 'big', es: 'grande', sounds: 'big', ipa: 'bɪɡ', ex: 'a big city', exEs: 'una ciudad grande', notes: 'large es sinónimo algo más formal.' },
      { en: 'small', es: 'pequeño/a', sounds: 'smol', ipa: 'smɔl', ex: 'a small room', exEs: 'una habitación pequeña', notes: 'little es similar y más afectivo.' },
      { en: 'new', es: 'nuevo/a', sounds: 'nuu', ipa: 'nu', ex: 'a new phone', exEs: 'un teléfono nuevo', notes: 'Británico: /njuː/.' },
      { en: 'old', es: 'viejo/a; antiguo/a; mayor', sounds: 'óuld', ipa: 'oʊld', ex: 'an old book', exEs: 'un libro viejo', notes: '' },
      { en: 'good', es: 'bueno/a', sounds: 'gud', ipa: 'ɡʊd', ex: 'a good idea', exEs: 'una buena idea', notes: '' },
      { en: 'bad', es: 'malo/a', sounds: 'bæd', ipa: 'bæd', ex: 'bad weather', exEs: 'mal tiempo', notes: 'Vocal /æ/; no confundir con bed /bɛd/.' },
      { en: 'hot', es: 'caliente; caluroso', sounds: 'jat', ipa: 'hɑt', ex: 'hot coffee', exEs: 'café caliente', notes: '' },
      { en: 'cold', es: 'frío/a', sounds: 'kóuld', ipa: 'koʊld', ex: 'cold water', exEs: 'agua fría', notes: '' },
      { en: 'long', es: 'largo/a', sounds: 'long', ipa: 'lɔŋ', ex: 'long hair', exEs: 'pelo largo', notes: '¡Falso amigo! "largo" = long; large = grande.' },
      { en: 'short', es: 'corto/a; bajo/a (estatura)', sounds: 'short', ipa: 'ʃɔrt', ex: 'a short movie', exEs: 'una película corta', notes: '' },
      { en: 'easy', es: 'fácil', sounds: 'Í-zi', ipa: 'ˈizi', ex: 'an easy test', exEs: 'un examen fácil', notes: '' },
      { en: 'difficult', es: 'difícil', sounds: 'DÍ-fi-kolt', ipa: 'ˈdɪfɪkəlt', ex: 'a difficult question', exEs: 'una pregunta difícil', notes: 'Acento en la 1.ª sílaba. Sinónimo: hard.' },
      { en: 'cheap', es: 'barato/a', sounds: 'chiip', ipa: 'tʃip', ex: 'a cheap hotel', exEs: 'un hotel barato', notes: '' },
      { en: 'expensive', es: 'caro/a', sounds: 'ex-PÉN-siv', ipa: 'ɪkˈspɛnsɪv', ex: 'an expensive watch', exEs: 'un reloj caro', notes: '' },
      { en: 'beautiful', es: 'hermoso/a', sounds: 'BIÚ-ti-fol', ipa: 'ˈbjutəfəl', ex: 'a beautiful beach', exEs: 'una playa hermosa', notes: '' },
      { en: 'interesting', es: 'interesante', sounds: 'ÍN-tres-ting', ipa: 'ˈɪntrəstɪŋ', ex: 'an interesting book', exEs: 'un libro interesante', notes: 'Muchos lo dicen en 3 sílabas: IN-tres-ting.' }
    ] },
    { type: 'pron', title: '3. Acento en adjetivos largos', html: `<p>Los adjetivos largos llevan el acento al principio: <b>DIF</b>ficult, <b>BEAU</b>tiful, <b>IN</b>teresting. El español los acentúa distinto (difícil, interesante), así que presta atención.</p>`,
      items: [{ en: 'difficult', ipa: 'ˈdɪfɪkəlt' }, { en: 'beautiful', ipa: 'ˈbjutəfəl' }, { en: 'interesting', ipa: 'ˈɪntrəstɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'large ≠ largo', d: 'large = grande (a large pizza). Largo = long. Es un falso amigo clásico.' },
      { t: 'old para personas', d: 'Decir que alguien es old puede sonar brusco. Más amable: older (mayor) o elderly (de la tercera edad).' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: opinando del hotel', lines: [
      { who: 'Mia', en: 'How is the hotel?', es: '¿Qué tal el hotel?' },
      { who: 'Jordan', en: "It's old, but it's beautiful.", es: 'Es antiguo, pero es hermoso.' },
      { who: 'Mia', en: 'Is it expensive?', es: '¿Es caro?' },
      { who: 'Jordan', en: "No, it's cheap! The room is small, but the beds are good.", es: '¡No, es barato! La habitación es pequeña, pero las camas son buenas.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"pelo largo" →', options: ['large hair', 'long hair', 'big hair'], answer: 1, explain: 'long = largo.' },
    { type: 'mc', q: '"unas casas nuevas" →', options: ['some news houses', 'some new houses', 'some houses news'], answer: 1, explain: 'Adjetivo sin plural.' },
    { type: 'mc', q: '"fácil" →', options: ['easy', 'cheap', 'early'], answer: 0, explain: 'easy.' },
    { type: 'match', pairs: [['cheap', 'barato'], ['difficult', 'difícil'], ['beautiful', 'hermoso'], ['bad', 'malo']], explain: 'Adjetivos.' },
    { type: 'listen', say: 'bad', options: ['bad', 'bed', 'bat'], answer: 0, explain: 'bad /bæd/.' },
    { type: 'fill', q: 'The coffee is very ___. (caliente)', answers: ['hot'], explain: 'hot.' },
    { type: 'speak', say: 'The hotel is old but beautiful.', es: 'El hotel es antiguo pero hermoso.' }
  ],
  test: [
    { type: 'mc', q: '"pequeño" →', options: ['small', 'short', 'smell'], answer: 0, explain: 'small.' },
    { type: 'mc', q: '"large" significa…', options: ['largo', 'grande', 'lejos'], answer: 1, explain: 'large = grande.' },
    { type: 'mc', q: '"una pregunta difícil" →', options: ['a difficult question', 'a question difficult', 'a difficults question'], answer: 0, explain: 'Adjetivo antes.' },
    { type: 'mc', q: '¿Dónde va el acento en "interesting"?', options: ['IN-', '-ter-', '-ting'], answer: 0, explain: 'IN-ter-est-ing.' },
    { type: 'mc', q: '"caro" →', options: ['cheap', 'expensive', 'expansive'], answer: 1, explain: 'expensive.' },
    { type: 'listen', say: 'cold water', options: ['cold water', 'gold water', 'called water'], answer: 0, explain: 'cold.' },
    { type: 'listen', say: 'an easy test', options: ['an easy test', 'a nice test', 'an empty test'], answer: 0, explain: 'easy.' },
    { type: 'listen-type', say: 'beautiful', answers: ['beautiful'], explain: 'beautiful.' },
    { type: 'fill', q: 'My phone is ___. (nuevo)', answers: ['new'], explain: 'new.' },
    { type: 'translate', dir: 'es-en', q: 'Es una buena idea.', answers: ["It's a good idea", "It's a good idea.", 'It is a good idea', 'It is a good idea.', "That's a good idea."], explain: 'a good idea.' }
  ],
  summary: { rules: ['El adjetivo tiene una sola forma.', 'Va antes del sustantivo o después de to be.'], avoid: ['"news houses".', 'large por largo.'], remember: 'long = largo; large = grande.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar de nivel inicial. Transcripciones pendientes de contraste palabra por palabra.'
};
