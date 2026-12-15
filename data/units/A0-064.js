export default {
  id: 'A0-064',
  objective: 'Nombrar profesiones frecuentes y preguntar y decir a qué se dedica alguien: What do you do? — I\'m a nurse.',
  learn: ['18 profesiones.', 'I\'m a/an + profesión (con artículo).', 'What do you do? / What\'s your job?', 'Profesiones sin género: doctor, teacher, nurse.', 'Lugares de trabajo: in an office, at a hospital.'],
  realLife: '"What do you do?" es de las primeras preguntas al conocer a alguien en EE. UU. Saber responder te abre conversaciones.',
  prereq: ['A0-063 My, Your, His, Her'],
  sections: [
    { type: 'grammar', title: '1. Preguntar y responder', html: `
<ul><li><b>What do you do?</b> (¿A qué te dedicas?) — <i>I'm a teacher.</i></li>
<li><b>What's your job?</b> — <i>I'm an engineer.</i></li>
<li><b>What does she do?</b> — <i>She's a nurse.</i></li></ul>
<p><b>Recuerda a/an</b> (A0-032): Soy médica → I'm <b>a</b> doctor. Es arquitecto → He's <b>an</b> architect.</p>
<p>Otras respuestas: <i>I'm a student. I'm retired</i> (jubilado/a). <i>I'm unemployed / I'm looking for a job</i> (busco trabajo). <i>I work from home.</i></p>` },
    { type: 'vocab', title: '2. Vocabulario', items: [
      { en: 'doctor', es: 'médico/a', sounds: 'DÁK-ter', ipa: 'ˈdɑktər', ex: "She's a doctor.", exEs: 'Es médica.', notes: '' },
      { en: 'nurse', es: 'enfermero/a', sounds: 'ners', ipa: 'nərs', ex: "He's a nurse.", exEs: 'Es enfermero.', notes: '' },
      { en: 'teacher', es: 'profesor/a', sounds: 'TÍI-cher', ipa: 'ˈtitʃər', ex: "I'm a teacher.", exEs: 'Soy profesora.', notes: '' },
      { en: 'engineer', es: 'ingeniero/a', sounds: 'en-yi-NÍER', ipa: 'ˌɛndʒɪˈnɪr', ex: "He's an engineer.", exEs: 'Es ingeniero.', notes: '' },
      { en: 'lawyer', es: 'abogado/a', sounds: 'LÓ-ier', ipa: 'ˈlɔjər', ex: 'My aunt is a lawyer.', exEs: 'Mi tía es abogada.', notes: '' },
      { en: 'accountant', es: 'contador/a', sounds: 'a-KÁUN-tent', ipa: 'əˈkaʊntənt', ex: "She's an accountant.", exEs: 'Es contadora.', notes: '' },
      { en: 'cook / chef', es: 'cocinero/a / chef', sounds: 'kuk / shef', ipa: 'kʊk / ʃɛf', ex: "He's a chef in a restaurant.", exEs: 'Es chef en un restaurante.', notes: 'chef empieza con /ʃ/.' },
      { en: 'waiter / server', es: 'mesero/a', sounds: 'UÉI-der / SÉR-ver', ipa: 'ˈweɪtər / ˈsərvər', ex: 'The server is friendly.', exEs: 'El mesero es amable.', notes: 'server no tiene género; waitress = mesera.' },
      { en: 'police officer', es: 'policía', sounds: 'po-LÍIS Á-fi-ser', ipa: 'pəˈlis ˌɔfəsər', ex: "She's a police officer.", exEs: 'Es policía.', notes: '' },
      { en: 'driver', es: 'conductor/a, chofer', sounds: 'DRÁI-ver', ipa: 'ˈdraɪvər', ex: "He's a taxi driver.", exEs: 'Es taxista.', notes: '' },
      { en: 'salesperson', es: 'vendedor/a', sounds: 'SÉILZ-per-son', ipa: 'ˈseɪlzˌpərsən', ex: "I'm a salesperson.", exEs: 'Soy vendedora.', notes: '' },
      { en: 'designer', es: 'diseñador/a', sounds: 'di-ZÁI-ner', ipa: 'dɪˈzaɪnər', ex: "She's a graphic designer.", exEs: 'Es diseñadora gráfica.', notes: 'La g no suena.' },
      { en: 'retired', es: 'jubilado/a', sounds: 'ri-TÁI-erd', ipa: 'rɪˈtaɪərd', ex: 'My parents are retired.', exEs: 'Mis padres están jubilados.', notes: 'Sin artículo: adjetivo.' },
      { en: 'office', es: 'oficina', sounds: 'Á-fis', ipa: 'ˈɔfəs', ex: 'I work in an office.', exEs: 'Trabajo en una oficina.', notes: 'Variante /ˈɑfəs/.' },
      { en: 'hospital', es: 'hospital', sounds: 'JÁS-pi-dol', ipa: 'ˈhɑˌspɪtəl', ex: 'She works at a hospital.', exEs: 'Trabaja en un hospital.', notes: 'Acento en la 1.ª sílaba (español: la última).' }
    ] },
    { type: 'pron', title: '3. Terminaciones -er / -or', html: `<p>-er y -or suenan igual: <b>/ər/</b>, débil: <i>teacher, doctor, driver, designer</i>. No pronuncies "doc-TOR".</p>`,
      items: [{ en: 'doctor', ipa: 'ˈdɑktər' }, { en: 'teacher', ipa: 'ˈtitʃər' }, { en: 'lawyer', ipa: 'ˈlɔjər' }, { en: 'hospital', ipa: 'ˈhɑˌspɪtəl' }] },
    { type: 'secrets', items: [
      { t: 'Lenguaje inclusivo', d: 'El inglés actual prefiere formas sin género: server (no waitress), police officer (no policeman), firefighter (no fireman), flight attendant.' },
      { t: 'What do you do?', d: 'No pregunta "¿qué haces ahora?" sino "¿a qué te dedicas?". Para lo que haces ahora: What are you doing? (A1).' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: en una fiesta', lines: [
      { who: 'Ken', en: 'So, what do you do?', es: 'Y, ¿a qué te dedicas?' },
      { who: 'Jordan', en: "I'm an accountant. I work in an office in Lima. And you?", es: 'Soy contadora. Trabajo en una oficina en Lima. ¿Y tú?' },
      { who: 'Ken', en: "I'm a nurse. I work at a hospital.", es: 'Soy enfermero. Trabajo en un hospital.' },
      { who: 'Jordan', en: 'Wow, that\'s an important job!', es: '¡Guau, es un trabajo importante!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Soy abogada" →', options: ["I'm lawyer.", "I'm a lawyer.", "I'm an lawyer."], answer: 1, explain: 'a lawyer.' },
    { type: 'mc', q: '"Es ingeniero" →', options: ["He's a engineer.", "He's an engineer."], answer: 1, explain: 'an engineer.' },
    { type: 'mc', q: '"¿A qué te dedicas?" →', options: ['What do you do?', 'What are you doing?', 'What you work?'], answer: 0, explain: 'What do you do?' },
    { type: 'match', pairs: [['nurse', 'enfermera'], ['accountant', 'contador'], ['driver', 'conductor'], ['retired', 'jubilado']], explain: 'Profesiones.' },
    { type: 'listen', say: "She's a lawyer", options: ["She's a lawyer", "She's a liar", "She's a layer"], answer: 0, explain: 'lawyer.' },
    { type: 'fill', q: 'I work in an ___. (oficina)', answers: ['office'], explain: 'office.' },
    { type: 'write', q: 'Escribe a qué te dedicas tú y dos personas de tu familia.', model: "I'm an accountant. My mother is a teacher. My brother is a student.", checklist: ['¿a/an con cada profesión?', '¿is/am correctos?'] }
  ],
  test: [
    { type: 'mc', q: '"mesero/a" sin género →', options: ['waiter', 'waitress', 'server'], answer: 2, explain: 'server.' },
    { type: 'mc', q: '"Mis padres están jubilados" →', options: ['My parents are retired.', 'My parents are a retired.', 'My parents are retires.'], answer: 0, explain: 'retired (adjetivo).' },
    { type: 'mc', q: 'What does your sister do?', options: ["She's a designer.", 'She does a designer.', "She's designer."], answer: 0, explain: "She's a designer." },
    { type: 'mc', q: '"hospital" en inglés lleva el acento…', options: ['al principio', 'al final'], answer: 0, explain: 'HOS-pi-tal.' },
    { type: 'mc', q: '"Es policía" (mujer) →', options: ["She's a police officer.", "She's a police.", "She's police."], answer: 0, explain: 'police officer.' },
    { type: 'listen', say: "He's a taxi driver", options: ["He's a taxi driver", "He's a taxi diver", "He's a taxi river"], answer: 0, explain: 'driver.' },
    { type: 'listen', say: 'What do you do?', options: ['What do you do?', 'What did you do?', 'Where do you go?'], answer: 0, explain: 'What do you do?' },
    { type: 'listen-type', say: 'doctor', answers: ['doctor'], explain: 'doctor.' },
    { type: 'fill', q: "She works at a ___. She's a nurse. (hospital)", answers: ['hospital'], explain: 'hospital.' },
    { type: 'translate', dir: 'es-en', q: 'Soy profesora.', answers: ["I'm a teacher", "I'm a teacher.", 'I am a teacher', 'I am a teacher.'], explain: 'a teacher.' }
  ],
  summary: { rules: ["I'm a/an + profesión.", 'What do you do? = ¿a qué te dedicas?', 'Muchas profesiones no tienen género.'], avoid: ['"I\'m teacher".', '"doc-TOR", "hos-pi-TAL".'], remember: 'Profesión siempre con a/an.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
