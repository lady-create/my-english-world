export default {
  id: 'A0-097',
  objective: 'Practicar los contrastes de sonido que más cuestan a los hispanohablantes en A0 (/i/–/ɪ/, /æ/–/ʌ/–/ɑ/, /b/–/v/, /ʃ/–/tʃ/, /θ/–/s/, /j/–/dʒ/, /z/–/s/ y la s inicial) con pares mínimos.',
  learn: ['Qué es un par mínimo.', 'Vocales cortas y largas.', 'b y v son sonidos distintos en inglés.', 'No añadir "e" antes de s + consonante.'],
  realLife: 'Estos contrastes cambian el significado: ship/sheep, live/leave, very/berry. Entrenarlos mejora tanto tu escucha como que te entiendan.',
  prereq: ['A0-096 Common Mistakes of Spanish Speakers (A0)'],
  sections: [
    { type: 'text', title: '1. Pares mínimos', html: `<p>Un <b>par mínimo</b> son dos palabras que solo se diferencian en un sonido: <i>ship /ʃɪp/</i> – <i>sheep /ʃip/</i>. Primero aprende a <b>oír</b> la diferencia y luego a <b>producirla</b>.</p>
<p class="note">Nota honesta: la app no evalúa tu pronunciación; usa la grabadora para compararte con el modelo. La voz sintética del dispositivo es una guía, no un hablante real.</p>` },
    { type: 'pron', title: '2. Vocales: /i/ larga vs /ɪ/ corta', html: `<p>/i/: sonríe, labios tensos (como una i española larga). /ɪ/: más relajada y corta, entre i y e.</p>`,
      items: [{ en: 'sheep', ipa: 'ʃip' }, { en: 'ship', ipa: 'ʃɪp' }, { en: 'leave', ipa: 'liv' }, { en: 'live', ipa: 'lɪv' }, { en: 'eat', ipa: 'it' }, { en: 'it', ipa: 'ɪt' }] },
    { type: 'pron', title: '3. Vocales: /æ/, /ʌ/ y /ɑ/', html: `<p>/æ/ (cat): boca muy abierta, entre a y e. /ʌ/ (cut): a corta y relajada. /ɑ/ (cot, en inglés americano): a abierta, como la española pero más atrás.</p>`,
      items: [{ en: 'cat', ipa: 'kæt' }, { en: 'cut', ipa: 'kʌt' }, { en: 'cot', ipa: 'kɑt' }, { en: 'hat', ipa: 'hæt' }, { en: 'hut', ipa: 'hʌt' }, { en: 'hot', ipa: 'hɑt' }] },
    { type: 'pron', title: '4. Consonantes /b/ vs /v/', html: `<p>/b/: se juntan los dos labios. /v/: los dientes de arriba tocan el labio de abajo y vibra.</p>`,
      items: [{ en: 'berry', ipa: 'ˈbɛri' }, { en: 'very', ipa: 'ˈvɛri' }, { en: 'ban', ipa: 'bæn' }, { en: 'van', ipa: 'væn' }, { en: 'best', ipa: 'bɛst' }, { en: 'vest', ipa: 'vɛst' }] },
    { type: 'pron', title: '5. /ʃ/ vs /tʃ/ y /θ/ vs /s/', html: `<p>/ʃ/ es "sh" continuo (como pedir silencio). /tʃ/ es la ch española. /θ/: lengua entre los dientes (como la z de España).</p>`,
      items: [{ en: 'shoes', ipa: 'ʃuz' }, { en: 'choose', ipa: 'tʃuz' }, { en: 'think', ipa: 'θɪŋk' }, { en: 'sink', ipa: 'sɪŋk' }, { en: 'three', ipa: 'θri' }, { en: 'free', ipa: 'fri' }] },
    { type: 'pron', title: '6. /j/ vs /dʒ/, /z/ y la s inicial', html: `<p>/j/ (yes) es suave, sin fricción fuerte; /dʒ/ (Jess) es como "dy" con fuerza. /z/ vibra como una abeja. Y nunca digas "eSpain": empieza directamente con /s/.</p>`,
      items: [{ en: 'yes', ipa: 'jɛs' }, { en: 'Jess', ipa: 'dʒɛs' }, { en: 'zoo', ipa: 'zu' }, { en: 'Sue', ipa: 'su' }, { en: 'Spain', ipa: 'speɪn' }, { en: 'student', ipa: 'ˈstudənt' }] },
    { type: 'secrets', items: [
      { t: 'Truco para la s inicial', d: 'Alarga la s antes de la consonante: "sssss-pain", "sssss-tudent". Así no se cuela la e.' },
      { t: 'Truco para /v/', d: 'Pon un dedo sobre el labio inferior y di "vvvv": debes sentir la vibración y el aire. Si los labios se juntan, es /b/.' },
      { t: 'Oír antes de hablar', d: 'Haz primero los ejercicios de escucha de esta unidad. Si no oyes la diferencia, es difícil producirla.' }
    ] }
  ],
  practice: [
    { type: 'listen', say: 'ship', options: ['ship', 'sheep'], answer: 0, explain: '/ɪ/ corta.' },
    { type: 'listen', say: 'leave', options: ['live', 'leave'], answer: 1, explain: '/i/ larga.' },
    { type: 'listen', say: 'cat', options: ['cat', 'cut', 'cot'], answer: 0, explain: '/æ/.' },
    { type: 'listen', say: 'very', options: ['berry', 'very'], answer: 1, explain: '/v/.' },
    { type: 'listen', say: 'choose', options: ['shoes', 'choose'], answer: 1, explain: '/tʃ/.' },
    { type: 'listen', say: 'think', options: ['think', 'sink'], answer: 0, explain: '/θ/.' },
    { type: 'speak', say: 'Sheep on a ship.', es: 'Ovejas en un barco.' },
    { type: 'speak', say: 'A very big van in Spain.', es: 'Una camioneta muy grande en España.' }
  ],
  test: [
    { type: 'listen', say: 'sheep', options: ['ship', 'sheep'], answer: 1, explain: '/i/ larga.' },
    { type: 'listen', say: 'live', options: ['live', 'leave'], answer: 0, explain: '/ɪ/ corta.' },
    { type: 'listen', say: 'cut', options: ['cat', 'cut', 'cot'], answer: 1, explain: '/ʌ/.' },
    { type: 'listen', say: 'berry', options: ['berry', 'very'], answer: 0, explain: '/b/.' },
    { type: 'listen', say: 'shoes', options: ['shoes', 'choose'], answer: 0, explain: '/ʃ/.' },
    { type: 'listen', say: 'yes', options: ['yes', 'Jess'], answer: 0, explain: '/j/.' },
    { type: 'mc', q: '¿Qué palabra tiene /æ/?', options: ['hat', 'hut', 'hot'], answer: 0, explain: 'hat /hæt/.' },
    { type: 'mc', q: 'Para /v/…', options: ['juntas los dos labios', 'los dientes superiores tocan el labio inferior'], answer: 1, explain: 'labiodental.' },
    { type: 'mc', q: '¿Cómo empieza "Spain"?', options: ['/ɛs/ con e', 'directamente con /s/'], answer: 1, explain: 'Sin e inicial.' },
    { type: 'mc', q: '"three" empieza con…', options: ['/θ/, lengua entre los dientes', '/t/', '/f/'], answer: 0, explain: '/θri/.' }
  ],
  summary: { rules: ['/i/ larga y tensa; /ɪ/ corta y relajada.', '/æ/ abierta, /ʌ/ corta, /ɑ/ abierta y atrás.', '/b/ labios; /v/ dientes + labio.', 'Sin e antes de s + consonante.'], avoid: ['Decir "eSpain", "estudent".', 'Usar la misma b para b y v.'], remember: 'Primero oír, luego producir.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Símbolos y valores vocálicos según la clave americana de Oxford (incluida /ɑ/ en hot/cot). Las descripciones articulatorias son simplificaciones didácticas. Transcripciones de palabras aisladas pendientes de contraste entrada por entrada.'
};
