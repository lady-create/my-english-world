export default {
  id: 'B1-096',
  objective: 'Detectar y corregir los errores más frecuentes de los hispanohablantes en nivel B1: tiempos (present perfect, since/for), condicionales, pasiva, estilo indirecto, relativos, modales, phrasal verbs y colocaciones.',
  learn: [
    'Tiempos: ✗ I live here since 2020 → ✓ I\'ve lived here since 2020. ✗ I have seen him yesterday → ✓ I saw him yesterday.',
    'Condicionales: ✗ If I will see her… → ✓ If I see her… · ✗ If I would have money… → ✓ If I had money…',
    'Estilo indirecto y preguntas: ✗ She said me → ✓ She told me / She said (that). ✗ He asked where was the bank → ✓ He asked where the bank was.',
    'Otros: ✗ I am agree · ✗ make a favor · ✗ the people is · ✗ good in · ✗ explain me · ✗ look forward to hear.'
  ],
  realLife: 'Eliminar los errores que más se notan hace que tu inglés suene inmediatamente más profesional en correos, entrevistas y exámenes.',
  prereq: ['A2-096 Common Mistakes A2', 'B1-001 Present Perfect vs. Past Simple', 'B1-043 Say or Tell?', 'B1-076 Make or Do?'],
  sections: [
    { type: 'grammar', title: '1. Errores de gramática B1', html: `
<table class="t"><tr><th>Tema</th><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td>since/for</td><td>I work here since 2020.</td><td>I<b>'ve worked</b> here since 2020.</td></tr>
<tr><td>Pasado terminado</td><td>I have seen him yesterday.</td><td>I <b>saw</b> him yesterday.</td></tr>
<tr><td>1.er condicional</td><td>If it will rain, we stay home.</td><td>If it <b>rains</b>, we<b>'ll</b> stay home.</td></tr>
<tr><td>2.º condicional</td><td>If I would know, I would tell you.</td><td>If I <b>knew</b>, I would tell you.</td></tr>
<tr><td>Pasiva</td><td>The bridge was build in 1990.</td><td>The bridge was <b>built</b> in 1990.</td></tr>
<tr><td>say/tell</td><td>She said me the truth.</td><td>She <b>told me</b> the truth.</td></tr>
<tr><td>Pregunta indirecta</td><td>Can you tell me where is the bank?</td><td>Can you tell me where <b>the bank is</b>?</td></tr>
<tr><td>Relativos</td><td>The book who I read…</td><td>The book <b>that/which</b> I read…</td></tr>
<tr><td>Deducción</td><td>He mustn't be at home; the lights are off.</td><td>He <b>can't</b> be at home…</td></tr>
<tr><td>Modal + to</td><td>You should to rest.</td><td>You should <b>rest</b>.</td></tr></table>` },
    { type: 'grammar', title: '2. Errores de vocabulario y uso', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th><th>Por qué</th></tr>
<tr><td>I am agree.</td><td>I <b>agree</b>.</td><td>agree es verbo.</td></tr>
<tr><td>Can you explain me…?</td><td>Can you explain <b>to me</b>…? / explain it</td><td>explain + to + persona.</td></tr>
<tr><td>I did a mistake.</td><td>I <b>made</b> a mistake.</td><td>Colocación.</td></tr>
<tr><td>The people is nice.</td><td>The people <b>are</b> nice.</td><td>people = plural.</td></tr>
<tr><td>I'm good in math.</td><td>I'm good <b>at</b> math.</td><td>Preposición fija.</td></tr>
<tr><td>I look forward to hear from you.</td><td>…to <b>hearing</b> from you.</td><td>to = preposición.</td></tr>
<tr><td>Turn off it.</td><td>Turn <b>it</b> off.</td><td>Pronombre en medio.</td></tr>
<tr><td>Actually I live in Lima. (= ahora)</td><td><b>Currently</b> I live in Lima.</td><td>actually = en realidad.</td></tr>
<tr><td>I have 25 years.</td><td>I <b>am</b> 25 (years old).</td><td>Edad con be.</td></tr>
<tr><td>informations / advices</td><td>information / advice</td><td>Incontables.</td></tr></table>` },
    { type: 'vocab', title: '3. Palabras trampa', items: [
      { en: 'actually', es: 'en realidad', sounds: 'ÁK-chu-a-li', ipa: 'ˈæktʃuəli', ex: 'Actually, I prefer tea.', exEs: 'En realidad, prefiero té.', notes: 'Actualmente = currently.' },
      { en: 'currently', es: 'actualmente', sounds: 'KÉ-rent-li', ipa: 'ˈkərəntli', ex: 'I currently work in a bank.', exEs: 'Actualmente trabajo en un banco.', notes: '' },
      { en: 'eventually', es: 'finalmente, al final', sounds: 'i-VÉN-chu-a-li', ipa: 'ɪˈvɛntʃuəli', ex: 'Eventually, we found it.', exEs: 'Al final, lo encontramos.', notes: 'No "eventualmente".' },
      { en: 'realize', es: 'darse cuenta', sounds: 'RÍI-a-lais', ipa: 'ˈriəˌlaɪz', ex: 'I realized my mistake.', exEs: 'Me di cuenta de mi error.', notes: 'Realizar = carry out.' },
      { en: 'assist', es: 'ayudar', sounds: 'a-SÍST', ipa: 'əˈsɪst', ex: 'Can I assist you?', exEs: '¿Puedo ayudarle?', notes: 'Asistir a = attend.' },
      { en: 'attend', es: 'asistir a', sounds: 'a-TÉND', ipa: 'əˈtɛnd', ex: 'I attended the meeting.', exEs: 'Asistí a la reunión.', notes: '' },
      { en: 'library', es: 'biblioteca', sounds: 'LÁI-bre-ri', ipa: 'ˈlaɪˌbrɛri', ex: 'I study at the library.', exEs: 'Estudio en la biblioteca.', notes: 'Librería = bookstore.' },
      { en: 'sensible', es: 'sensato', sounds: 'SÉN-si-bel', ipa: 'ˈsɛnsəbəl', ex: "That's a sensible decision.", exEs: 'Es una decisión sensata.', notes: 'Sensible = sensitive.' },
      { en: 'information', es: 'información', sounds: 'in-for-MÉI-shon', ipa: 'ˌɪnfərˈmeɪʃən', ex: 'I need some information.', exEs: 'Necesito información.', notes: 'Incontable.' },
      { en: 'advice', es: 'consejo(s)', sounds: 'ad-VÁIS', ipa: 'ədˈvaɪs', ex: 'Can you give me some advice?', exEs: '¿Me das algún consejo?', notes: 'a piece of advice.' },
      { en: 'explain to', es: 'explicar a', sounds: 'iks-PLÉIN tu', ipa: 'ɪkˈspleɪn tu', ex: 'Can you explain it to me?', exEs: '¿Me lo puedes explicar?', notes: '' },
      { en: 'people', es: 'gente, personas', sounds: 'PÍI-pel', ipa: 'ˈpipəl', ex: 'People are friendly here.', exEs: 'La gente es amable aquí.', notes: 'Plural: are.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Tu top 5 personal', d: 'Revisa tus ejercicios fallados en la app: ¿qué error se repite? Escribe tus 5 errores más comunes en una tarjeta y repásalos antes de escribir o hablar.' },
      { t: 'Lee en voz alta para detectar', d: 'Muchos errores (la -s, el orden de las preguntas indirectas) se notan mejor al oído que a la vista.' },
      { t: 'Falsos amigos B1', d: 'actually, eventually, realize, assist, library, sensible, embarrassed: son los más traicioneros a este nivel.' }
    ] },
    { type: 'dialogue', title: '4. Corregir un correo', lines: [
      { who: 'Colleague', en: 'Can you check my email? "Actually I work in sales since 2019."', es: '¿Puedes revisar mi correo? "Actually I work in sales since 2019."' },
      { who: 'You', en: 'Two things: "currently", not "actually", and "I\'ve worked" because of "since".', es: 'Dos cosas: "currently", no "actually", y "I\'ve worked" por el "since".' },
      { who: 'Colleague', en: 'OK. "I am agree with the new plan and I can explain you the details."', es: 'Vale. "I am agree with the new plan and I can explain you the details."' },
      { who: 'You', en: '"I agree with the new plan, and I can explain the details to you."', es: '"I agree with the new plan, and I can explain the details to you."' },
      { who: 'Colleague', en: 'And the end: "I look forward to hear from you."', es: 'Y el final: "I look forward to hear from you."' },
      { who: 'You', en: '"Hearing", with -ing. Now it looks really professional!', es: '"Hearing", con -ing. ¡Ahora se ve muy profesional!' }
    ] }
  ],
  practice: [
    { type: 'fix', q: 'Corrige: "I live in this city since 2018."', answers: ["I've lived in this city since 2018.", 'I have lived in this city since 2018.', "I've been living in this city since 2018.", 'I have been living in this city since 2018.'], explain: 'since → present perfect.' },
    { type: 'fix', q: 'Corrige: "If it will rain, we will stay home."', answers: ["If it rains, we will stay home.", "If it rains, we'll stay home.", 'If it rains, we will stay home'], explain: 'If + presente.' },
    { type: 'fix', q: 'Corrige: "She said me that she was tired."', answers: ['She told me that she was tired.', 'She told me she was tired.', 'She said that she was tired.', 'She said she was tired.'], explain: 'tell + persona.' },
    { type: 'fix', q: 'Corrige: "Can you tell me where is the station?"', answers: ['Can you tell me where the station is?', 'Can you tell me where the station is'], explain: 'Orden afirmativo.' },
    { type: 'mc', q: '"Actualmente trabajo en un banco":', options: ['I currently work in a bank.', 'I actually work in a bank.'], answer: 0, explain: 'currently.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Can you give me some advice?', 'Can you give me some advices?'], answer: 0, explain: 'Incontable.' },
    { type: 'mc', q: '"Asistí a la reunión":', options: ['I attended the meeting.', 'I assisted the meeting.'], answer: 0, explain: 'attend.' },
    { type: 'fill', q: 'The people ___ very friendly. (son)', answers: ['are'], explain: 'people = plural.' },
    { type: 'translate', dir: 'es-en', q: '¿Me lo puedes explicar?', answers: ['Can you explain it to me', 'Could you explain it to me'], explain: 'explain it to me.' },
    { type: 'speak', say: "I agree with the new plan, and I can explain the details to you.", es: 'Sin errores típicos.' },
    { type: 'write', q: 'Corrige este párrafo (hay 6 errores) y reescríbelo: "Actually I am working in a hotel since two years. Last week I have attended a course and I did a lot of new friends. The people was very nice. If I will have time, I will do another course."', model: "I've been working in a hotel for two years. Last week I attended a course, and I made a lot of new friends. The people were very nice. If I have time, I'll do another course.", checklist: ['actually eliminado (no significa actualmente)', 'am working since → have been working for', 'have attended → attended', 'did friends → made friends', 'people was → people were', 'If I will have → If I have'] }
  ],
  test: [
    { type: 'fix', q: 'Corrige: "I have seen her yesterday."', answers: ['I saw her yesterday.', 'I saw her yesterday'], explain: 'yesterday → pasado simple.' },
    { type: 'fix', q: 'Corrige: "If I would have money, I would travel."', answers: ['If I had money, I would travel.', "If I had money, I'd travel.", 'If I had money, I would travel'], explain: 'If + pasado.' },
    { type: 'fix', q: 'Corrige: "The bridge was build in 1990."', answers: ['The bridge was built in 1990.', 'The bridge was built in 1990'], explain: 'Participio built.' },
    { type: 'fix', q: 'Corrige: "You should to see a doctor."', answers: ['You should see a doctor.', 'You should see a doctor'], explain: 'Modal sin to.' },
    { type: 'fix', q: 'Corrige: "He mustn\'t be at home. The lights are off."', answers: ["He can't be at home. The lights are off.", "He can't be at home.", 'He cannot be at home. The lights are off.'], explain: "Deducción → can't." },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['I agree with you.', 'I am agree with you.'], answer: 0, explain: 'agree = verbo.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'm good at math.", "I'm good in math."], answer: 0, explain: 'good at.' },
    { type: 'mc', q: '"Me di cuenta de mi error":', options: ['I realized my mistake.', 'I gave me account of my mistake.'], answer: 0, explain: 'realize = darse cuenta.' },
    { type: 'fill', q: 'I look forward to ___ from you. (oír)', answers: ['hearing'], explain: 'to + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo 25 años.', answers: ["I'm 25", 'I am 25', "I'm 25 years old", 'I am 25 years old', "I'm twenty-five", "I'm twenty-five years old"], explain: 'be + edad.' }
  ],
  summary: {
    rules: ['since/for → present perfect; pasado terminado → pasado simple.', 'If + presente (1.º) / If + pasado (2.º), nunca will/would tras if.', 'tell + persona; preguntas indirectas en orden afirmativo.'],
    avoid: ['I am agree / explain me / did a mistake.', 'The people is / informations / advices.', 'actually = actualmente.'],
    remember: 'Haz tu tarjeta con tus 5 errores más comunes.'
  },
  sources: [
    { name: 'Wikipedia — False friend', url: 'https://en.wikipedia.org/wiki/False_friend' },
    { name: 'Wikipedia — Mass noun (uncountable nouns)', url: 'https://en.wikipedia.org/wiki/Mass_noun' },
    { name: 'Wikipedia — English conditional sentences', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' }
  ],
  verification: 'Errores seleccionados a partir de las unidades B1 de esta academia y de los falsos amigos clásicos español-inglés; reglas revisadas con los artículos citados. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
