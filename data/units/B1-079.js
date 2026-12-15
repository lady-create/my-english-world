export default {
  id: 'B1-079',
  objective: 'Usar la preposición correcta después de los adjetivos más comunes (good at, interested in, afraid of, worried about…) y poner -ing después de la preposición.',
  learn: [
    'Muchos adjetivos van seguidos de una preposición fija: good at, interested in, afraid of, proud of, worried about.',
    'La preposición inglesa a menudo NO coincide con la española: interesado en = interested in ✓, pero depende de = depends on, casado con = married to.',
    'Después de la preposición: sustantivo, pronombre o verbo en -ing: I\'m good at cooking. ✗ good at cook.',
    'Algunos cambian de preposición según el sentido: angry with someone / angry about something; good at (habilidad) / good for (beneficio).'
  ],
  realLife: 'Hablar de tus habilidades, intereses, miedos y emociones en entrevistas, conversaciones y en la parte oral de los exámenes.',
  prereq: ['A2-066 Prepositions + -ing', 'B1-078 Adjective + Noun Collocations'],
  sections: [
    { type: 'grammar', title: '1. Las combinaciones más comunes', html: `
<table class="t"><tr><th>Preposición</th><th>Adjetivos</th><th>Ejemplo</th></tr>
<tr><td><b>at</b></td><td>good, bad, great, terrible</td><td><i>I'm good <b>at</b> math.</i></td></tr>
<tr><td><b>in</b></td><td>interested</td><td><i>She's interested <b>in</b> art.</i></td></tr>
<tr><td><b>of</b></td><td>afraid, scared, proud, tired, full, aware</td><td><i>I'm tired <b>of</b> waiting.</i></td></tr>
<tr><td><b>about</b></td><td>worried, excited, happy, sorry, nervous</td><td><i>I'm excited <b>about</b> the trip.</i></td></tr>
<tr><td><b>with</b></td><td>bored, pleased, angry (con alguien), familiar</td><td><i>I'm bored <b>with</b> this game.</i></td></tr>
<tr><td><b>to</b></td><td>married, kind, nice, similar, used</td><td><i>He's married <b>to</b> a doctor.</i></td></tr>
<tr><td><b>from</b></td><td>different</td><td><i>English is different <b>from</b> Spanish.</i></td></tr>
<tr><td><b>for</b></td><td>famous, responsible, late, ready</td><td><i>Peru is famous <b>for</b> its food.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Preposición + -ing y trampas del español', html: `
<div class="card inner"><p><b>Regla de oro:</b> después de cualquier preposición, el verbo va en <b>-ing</b>.</p>
<p><i>I'm interested in <b>learning</b> French.</i> · <i>She's afraid of <b>flying</b>.</i> · <i>Thanks for <b>helping</b>.</i></p></div>
<table class="t"><tr><th>Español</th><th>✗ Literal</th><th>✓ Inglés</th></tr>
<tr><td>casado con</td><td><i>married with</i></td><td><i>married <b>to</b></i></td></tr>
<tr><td>bueno en</td><td><i>good in</i></td><td><i>good <b>at</b></i></td></tr>
<tr><td>enojado con (alguien)</td><td><i>angry to</i></td><td><i>angry <b>with</b> / <b>at</b></i></td></tr>
<tr><td>miedo de</td><td><i>afraid from</i></td><td><i>afraid <b>of</b></i></td></tr>
<tr><td>responsable de</td><td><i>responsible of</i></td><td><i>responsible <b>for</b></i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'good at', es: 'bueno en', sounds: 'GÚD at', ipa: 'ˈgʊd ət', ex: "I'm good at cooking.", exEs: 'Soy bueno cocinando.', notes: '' },
      { en: 'interested in', es: 'interesado en', sounds: 'ÍN-tres-tid in', ipa: 'ˈɪntrəstəd ɪn', ex: "I'm interested in history.", exEs: 'Me interesa la historia.', notes: 'Tres sílabas: IN-tres-tid.' },
      { en: 'afraid of', es: 'con miedo a', sounds: 'a-FRÉID ov', ipa: 'əˈfreɪd əv', ex: "She's afraid of spiders.", exEs: 'Le tiene miedo a las arañas.', notes: '' },
      { en: 'proud of', es: 'orgulloso de', sounds: 'PRÁUD ov', ipa: 'ˈpraʊd əv', ex: "I'm proud of you.", exEs: 'Estoy orgulloso de ti.', notes: '' },
      { en: 'tired of', es: 'harto de', sounds: 'TÁIRD ov', ipa: 'ˈtaɪərd əv', ex: "I'm tired of waiting.", exEs: 'Estoy harto de esperar.', notes: 'tired = cansado; tired of = harto.' },
      { en: 'worried about', es: 'preocupado por', sounds: 'UÉ-rid a-BÁUT', ipa: 'ˈwərid əˈbaʊt', ex: "I'm worried about the exam.", exEs: 'Estoy preocupado por el examen.', notes: '' },
      { en: 'excited about', es: 'ilusionado con', sounds: 'ik-SÁI-tid a-BÁUT', ipa: 'ɪkˈsaɪtəd əˈbaʊt', ex: "We're excited about the trip.", exEs: 'Estamos ilusionados con el viaje.', notes: 'No significa "excitado".' },
      { en: 'bored with', es: 'aburrido de', sounds: 'BÓRD uiz', ipa: 'ˈbɔrd wɪð', ex: "I'm bored with this show.", exEs: 'Estoy aburrido de este programa.', notes: 'También: bored of.' },
      { en: 'married to', es: 'casado con', sounds: 'MÁ-rid tu', ipa: 'ˈmærid tu', ex: "She's married to a teacher.", exEs: 'Está casada con un profesor.', notes: '' },
      { en: 'different from', es: 'diferente de', sounds: 'DÍ-frent from', ipa: 'ˈdɪfrənt frəm', ex: "My job is different from yours.", exEs: 'Mi trabajo es diferente del tuyo.', notes: 'EE. UU. también: different than.' },
      { en: 'famous for', es: 'famoso por', sounds: 'FÉI-mos for', ipa: 'ˈfeɪməs fər', ex: 'Peru is famous for its food.', exEs: 'Perú es famoso por su comida.', notes: '' },
      { en: 'responsible for', es: 'responsable de', sounds: 'ris-PÓN-si-bel for', ipa: 'rɪˈspɑnsəbəl fər', ex: "I'm responsible for the budget.", exEs: 'Soy responsable del presupuesto.', notes: '' }
    ] },
    { type: 'pron', title: '4. Preposiciones débiles', html: `<p>Las preposiciones casi siempre son <b>débiles</b>: <i>of</i> /əv/, <i>at</i> /ət/, <i>for</i> /fər/, <i>to</i> /tə/, <i>from</i> /frəm/. El acento va en el adjetivo: <i><b>PROUD</b> of you</i>, <i><b>GOOD</b> at math</i>.</p>`,
      items: [{ en: "I'm proud of you.", ipa: 'aɪm ˈpraʊd əv ju' }, { en: "I'm good at math.", ipa: 'aɪm ˈgʊd ət ˈmæθ' }, { en: 'interested', ipa: 'ˈɪntrəstəd' }, { en: "Peru is famous for its food.", ipa: 'pəˈru ɪz ˈfeɪməs fər ɪts ˈfud' }] },
    { type: 'secrets', items: [
      { t: 'Bloques', d: 'Memoriza el adjetivo con su preposición como una sola palabra: "goodat", "interestedin", "afraidof". Así no tendrás que pensar.' },
      { t: 'excited ≠ excitado', d: '"I\'m excited about the trip" = estoy ilusionado. Es una palabra positiva y muy común. No tiene connotación sexual.' },
      { t: 'En entrevistas', d: '"I\'m good at working in a team, and I\'m interested in learning new tools" es una frase perfecta para presentarte.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: conocer a alguien', lines: [
      { who: 'New friend', en: "So, what are you interested in?", es: 'Bueno, ¿qué te interesa?' },
      { who: 'You', en: "I'm really interested in photography. I'm not very good at it yet, but I'm proud of my progress.", es: 'Me interesa mucho la fotografía. Todavía no soy muy buena, pero estoy orgullosa de mi progreso.' },
      { who: 'New friend', en: "Cool! I'm excited about my trip to Peru next month.", es: '¡Genial! Yo estoy ilusionado con mi viaje a Perú el próximo mes.' },
      { who: 'You', en: "You'll love it. It's famous for its food. Are you worried about anything?", es: 'Te va a encantar. Es famoso por su comida. ¿Te preocupa algo?' },
      { who: 'New friend', en: "A little. I'm afraid of altitude sickness in Cusco.", es: 'Un poco. Me da miedo el mal de altura en Cusco.' },
      { who: 'You', en: "Drink a lot of water and rest on the first day. You'll be fine.", es: 'Toma mucha agua y descansa el primer día. Estarás bien.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I'm good ___ math.", options: ['at', 'in', 'on'], answer: 0, explain: 'good at.' },
    { type: 'mc', q: "She's married ___ a doctor.", options: ['to', 'with'], answer: 0, explain: 'married to.' },
    { type: 'mc', q: "I'm interested in ___ French.", options: ['learning', 'learn', 'to learn'], answer: 0, explain: 'Preposición + -ing.' },
    { type: 'fill', q: "She's afraid ___ spiders.", answers: ['of'], explain: 'afraid of.' },
    { type: 'fill', q: "I'm worried ___ the exam.", answers: ['about'], explain: 'worried about.' },
    { type: 'fill', q: 'Peru is famous ___ its food.', answers: ['for'], explain: 'famous for.' },
    { type: 'match', pairs: [['proud of', 'orgulloso de'], ['tired of', 'harto de'], ['different from', 'diferente de'], ['responsible for', 'responsable de']], explain: 'Adjetivo + preposición.' },
    { type: 'fix', q: 'Corrige: "I\'m very good in play the guitar."', answers: ["I'm very good at playing the guitar.", 'I am very good at playing the guitar.', "I'm very good at playing the guitar"], explain: 'good at + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Estoy harto de esperar.', answers: ["I'm tired of waiting", 'I am tired of waiting', "I'm sick of waiting", "I'm fed up with waiting"], explain: 'tired of + -ing.' },
    { type: 'speak', say: "I'm interested in photography, and I'm proud of my progress.", es: 'Habla de tus intereses.' },
    { type: 'write', q: 'Preséntate en 4–5 oraciones usando al menos 5 combinaciones adjetivo + preposición (habilidades, intereses, miedos, emociones).', model: "I'm a nurse, and I'm responsible for a team of six people. I'm good at staying calm in difficult situations. I'm very interested in learning English because I want to work abroad. I'm a bit afraid of speaking in public, but I'm excited about my progress.", checklist: ['Usé al menos 5 combinaciones', 'Usé -ing después de la preposición', 'No usé married with ni good in'] }
  ],
  test: [
    { type: 'mc', q: 'English is different ___ Spanish.', options: ['from', 'of', 'to'], answer: 0, explain: 'different from.' },
    { type: 'mc', q: '"I\'m excited about the trip" =', options: ['Estoy ilusionado con el viaje.', 'Estoy nervioso por el viaje (negativo).'], answer: 0, explain: 'excited = ilusionado.' },
    { type: 'mc', q: 'Enojado con una persona:', options: ['angry with her', 'angry to her'], answer: 0, explain: 'angry with.' },
    { type: 'mc', q: 'En "proud of you", el acento va en…', options: ['proud', 'of'], answer: 0, explain: 'Adjetivo fuerte.' },
    { type: 'listen', say: "I'm afraid of altitude sickness in Cusco.", options: ["I'm afraid of altitude sickness in Cusco.", "I'm worried about the weather in Cusco.", "I'm excited about the food in Cusco."], answer: 0, explain: 'afraid of altitude sickness.' },
    { type: 'fill', q: "I'm bored ___ this show.", answers: ['with', 'of'], explain: 'bored with.' },
    { type: 'fill', q: "I'm proud ___ you.", answers: ['of'], explain: 'proud of.' },
    { type: 'fix', q: 'Corrige: "Who is responsible of this project?"', answers: ['Who is responsible for this project?', 'Who is responsible for this project'], explain: 'responsible for.' },
    { type: 'translate', dir: 'es-en', q: 'Me interesa la historia.', answers: ["I'm interested in history", 'I am interested in history'], explain: 'interested in.' },
    { type: 'order', words: ['at', 'cooking', "I'm", 'good'], answer: "I'm good at cooking", explain: 'good at + -ing.' }
  ],
  summary: {
    rules: ['Cada adjetivo tiene su preposición fija.', 'Preposición + -ing.', 'at (habilidad), in (interés), of (miedo/orgullo), about (emoción), to (married), from (different), for (famous).'],
    avoid: ['married with.', 'good in.', 'preposición + infinitivo.'],
    remember: 'Aprende el bloque completo: good at, interested in, afraid of.'
  },
  sources: [
    { name: 'Wikipedia — Collocation', url: 'https://en.wikipedia.org/wiki/Collocation' },
    { name: 'Wikipedia — English prepositions', url: 'https://en.wikipedia.org/wiki/English_prepositions' },
    { name: 'Oxford Learner\'s Dictionaries — altitude sickness', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/altitude-sickness' }
  ],
  verification: 'Combinaciones adjetivo + preposición según uso estándar en diccionarios para estudiantes; regla de preposición + -ing coherente con A2-066. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
