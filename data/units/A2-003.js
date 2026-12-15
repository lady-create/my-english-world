export default {
  id: 'A2-003',
  objective: 'Pronunciar correctamente la terminación -ed de los verbos regulares: /t/, /d/ o /ɪd/, según el último sonido del verbo.',
  learn: ['La regla de los tres sonidos de -ed.', 'Sonoros y sordos: cómo saberlo con la mano en la garganta.', 'Solo /ɪd/ añade una sílaba.', 'Errores típicos: "wor-ked", "pla-yed".'],
  realLife: 'Pronunciar -ed bien hace que te entiendan cuando cuentas algo en pasado; decir "wor-ked" con dos sílabas suena extraño y puede confundir.',
  prereq: ['A2-002 Regular Verbs: -ed'],
  sections: [
    { type: 'grammar', title: '1. La regla de los tres sonidos', html: `
<p>La terminación <b>-ed</b> se escribe igual, pero suena de tres formas. Lo que cuenta es el <b>último sonido</b> del verbo (no la última letra):</p>
<table><tr><th>Último sonido del verbo</th><th>-ed suena</th><th>Ejemplos</th></tr>
<tr><td><b>/t/ o /d/</b></td><td><b>/ɪd/</b> (sílaba extra)</td><td>wanted, needed, started, decided</td></tr>
<tr><td>Sordo: /p/ /k/ /f/ /s/ /ʃ/ /tʃ/ /θ/</td><td><b>/t/</b></td><td>stopped, worked, laughed, missed, washed, watched</td></tr>
<tr><td>Sonoro (vocales y /b/ /g/ /v/ /z/ /m/ /n/ /l/ /r/…)</td><td><b>/d/</b></td><td>played, lived, called, cleaned, opened</td></tr></table>
<p class="muted">En inglés americano la sílaba extra se oye a menudo como /əd/ (por eso las transcripciones de esta app escriben /ˈwɑntəd/).</p>` },
    { type: 'text', title: '2. Truco: sordo o sonoro', html: `<p>Pon los dedos en la garganta. Di "sssss" (no vibra = <b>sordo</b>) y luego "zzzzz" (vibra = <b>sonoro</b>). La -ed copia esa cualidad: tras un sonido sordo suena /t/; tras uno sonoro, /d/.</p>
<p><b>Cuidado con la letra:</b> <i>laugh</i> termina en la letra h pero en el sonido /f/ (sordo) → laughed /læft/. <i>Fix</i> termina en el sonido /s/ → fixed /fɪkst/.</p>` },
    { type: 'pron', title: '3. Escucha y repite: /t/', html: '<p>Una sola sílaba.</p>', items: [{ en: 'worked', ipa: 'wərkt' }, { en: 'stopped', ipa: 'stɑpt' }, { en: 'watched', ipa: 'wɑtʃt' }, { en: 'missed', ipa: 'mɪst' }, { en: 'washed', ipa: 'wɑʃt' }] },
    { type: 'pron', title: '4. Escucha y repite: /d/', html: '<p>Una sola sílaba (o las mismas que el verbo).</p>', items: [{ en: 'played', ipa: 'pleɪd' }, { en: 'lived', ipa: 'lɪvd' }, { en: 'called', ipa: 'kɔld' }, { en: 'cleaned', ipa: 'klind' }, { en: 'opened', ipa: 'ˈoʊpənd' }] },
    { type: 'pron', title: '5. Escucha y repite: /ɪd/ (/əd/)', html: '<p>Aquí sí aparece una sílaba nueva.</p>', items: [{ en: 'wanted', ipa: 'ˈwɑntəd' }, { en: 'needed', ipa: 'ˈnidəd' }, { en: 'started', ipa: 'ˈstɑrtəd' }, { en: 'decided', ipa: 'dɪˈsaɪdəd' }, { en: 'visited', ipa: 'ˈvɪzətəd' }] },
    { type: 'vocab', title: '6. Verbos para practicar', items: [
      { en: 'laugh → laughed', es: 'reír → reí', sounds: 'læft', ipa: 'læft', ex: 'We laughed a lot.', exEs: 'Nos reímos mucho.', notes: 'gh = /f/ → -ed /t/.' },
      { en: 'need → needed', es: 'necesitar → necesité', sounds: 'NÍI-ded', ipa: 'ˈnidəd', ex: 'I needed help.', exEs: 'Necesité ayuda.', notes: '/ɪd/.' },
      { en: 'love → loved', es: 'amar, encantar → encantó', sounds: 'lavd', ipa: 'lʌvd', ex: 'I loved the movie.', exEs: 'Me encantó la película.', notes: '/d/.' },
      { en: 'dance → danced', es: 'bailar → bailé', sounds: 'dænst', ipa: 'dænst', ex: 'We danced all night.', exEs: 'Bailamos toda la noche.', notes: 'Termina en sonido /s/ → /t/.' },
      { en: 'decide → decided', es: 'decidir → decidí', sounds: 'di-SÁI-ded', ipa: 'dɪˈsaɪdəd', ex: 'She decided to stay.', exEs: 'Decidió quedarse.', notes: '/ɪd/.' }
    ] },
    { type: 'secrets', items: [
      { t: 'El error número uno', d: 'Pronunciar todas las -ed como sílaba: "wor-KED", "pla-YED". Recuerda: solo hay sílaba extra después de /t/ o /d/.' },
      { t: 'Encadena con la siguiente palabra', d: 'En la frase, la /t/ o /d/ final se une a la palabra siguiente si empieza por vocal: "worked it" suena casi "wor-ktit".' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"wanted" — ¿cómo suena -ed?', options: ['/t/', '/d/', '/ɪd/'], answer: 2, explain: 'want termina en /t/.' },
    { type: 'mc', q: '"played" — ¿cómo suena -ed?', options: ['/t/', '/d/', '/ɪd/'], answer: 1, explain: 'Vocal → /d/.' },
    { type: 'mc', q: '"watched" — ¿cómo suena -ed?', options: ['/t/', '/d/', '/ɪd/'], answer: 0, explain: '/tʃ/ sordo → /t/.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene "worked"?', options: ['1', '2'], answer: 0, explain: 'Una: /wərkt/.' },
    { type: 'listen', say: 'needed', options: ['need', 'needed'], answer: 1, explain: 'Dos sílabas.' },
    { type: 'listen', say: 'stopped', options: ['stopped', 'stop'], answer: 0, explain: '/stɑpt/.' },
    { type: 'speak', say: 'I worked, I played, and I visited my friends.', es: 'Trabajé, jugué y visité a mis amigos.' }
  ],
  test: [
    { type: 'mc', q: '"needed" →', options: ['/t/', '/d/', '/ɪd/'], answer: 2, explain: 'need termina en /d/.' },
    { type: 'mc', q: '"lived" →', options: ['/t/', '/d/', '/ɪd/'], answer: 1, explain: '/v/ sonoro.' },
    { type: 'mc', q: '"missed" →', options: ['/t/', '/d/', '/ɪd/'], answer: 0, explain: '/s/ sordo.' },
    { type: 'mc', q: '"laughed" →', options: ['/t/', '/d/', '/ɪd/'], answer: 0, explain: 'gh = /f/ sordo.' },
    { type: 'mc', q: '"called" →', options: ['/t/', '/d/', '/ɪd/'], answer: 1, explain: '/l/ sonoro.' },
    { type: 'mc', q: '"started" →', options: ['/t/', '/d/', '/ɪd/'], answer: 2, explain: 'start termina en /t/.' },
    { type: 'mc', q: '¿Cuál tiene una sílaba más que su infinitivo?', options: ['cooked', 'decided', 'cleaned'], answer: 1, explain: 'Solo /ɪd/.' },
    { type: 'mc', q: 'La regla depende de…', options: ['la última letra', 'el último sonido'], answer: 1, explain: 'laugh: letra h, sonido /f/.' },
    { type: 'listen', say: 'danced', options: ['danced', 'dance'], answer: 0, explain: '/dænst/.' },
    { type: 'listen', say: 'wanted', options: ['want', 'wanted'], answer: 1, explain: '/ˈwɑntəd/.' }
  ],
  summary: { rules: ['/t/ o /d/ final → /ɪd/ (sílaba extra).', 'Sonido sordo → /t/.', 'Sonido sonoro → /d/.'], avoid: ['"wor-ked", "pla-yed".'], remember: 'Manda el último sonido, no la última letra.' },
  sources: [
    { name: "Oxford Learner's Dictionaries — -ed suffix", url: 'https://www.oxfordlearnersdictionaries.com/definition/english/ed_3' },
    { name: 'EF English Live — English pronunciation: verbs ending in -ed', url: 'https://englishlive.ef.com/en/blog/language-lab/english-pronunciation-verbs-ending-ed/' },
    { name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Regla de los tres sonidos contrastada con Oxford ("/d/ after vowels and voiced consonants, /t/ after voiceless consonants, /ɪd/ after /t/ or /d/") y con EF. La variante /əd/ en inglés americano y las transcripciones individuales siguen la clave de Oxford; pendientes de contraste entrada por entrada.'
};
