export default {
  id: 'B2-037',
  objective: 'Usar oraciones hendidas con It is/was… that/who para destacar una parte de la oración y corregir información.',
  learn: [
    'Forma: It + is/was + parte destacada + that/who + resto: It was Ana who called. (no otra persona)',
    'Se puede destacar el sujeto, el objeto, un lugar, un tiempo o una razón: It was in Lima that we met.',
    'Sirve para corregir: It wasn\'t John who broke it; it was Tom.',
    'Expresiones: It\'s not that…, it\'s that… / It was only when… that… / It\'s because… that…'
  ],
  realLife: 'Para aclarar malentendidos, corregir a alguien con educación y dar énfasis en presentaciones y textos.',
  prereq: ['B2-035 Noun Clauses with What', 'B1-053 Defining Relative Clauses', 'B1-032 Passive: Past'],
  sections: [
    { type: 'grammar', title: '1. Destacar cada parte', html: `
<p>Oración base: <i>Ana met Luis in Lima in 2019.</i></p>
<table class="t"><tr><th>Destacas</th><th>Oración hendida</th></tr>
<tr><td>sujeto</td><td><i><b>It was Ana who</b> met Luis in Lima.</i></td></tr>
<tr><td>objeto</td><td><i><b>It was Luis that</b> Ana met in Lima.</i></td></tr>
<tr><td>lugar</td><td><i><b>It was in Lima that</b> Ana met Luis.</i></td></tr>
<tr><td>tiempo</td><td><i><b>It was in 2019 that</b> Ana met Luis.</i></td></tr></table>
<div class="card inner"><p>Usa <b>who</b> o <b>that</b> para personas y <b>that</b> para lo demás. El verbo <i>be</i> va en presente o pasado según la situación: <i>It <b>is</b> my sister who decides.</i> / <i>It <b>was</b> my sister who decided.</i></p></div>` },
    { type: 'grammar', title: '2. Corregir y explicar', html: `
<table class="t"><tr><th>Función</th><th>Ejemplo</th></tr>
<tr><td>Corregir</td><td><i>It wasn't me who ate the cake. <b>It was</b> the dog!</i></td></tr>
<tr><td>Explicar la razón</td><td><i><b>It's because</b> I care <b>that</b> I'm telling you this.</i></td></tr>
<tr><td>Momento clave</td><td><i><b>It was only when</b> I lost my job <b>that</b> I understood its value.</i></td></tr>
<tr><td>Matizar</td><td><i><b>It's not that</b> I don't like you; <b>it's that</b> I need space.</i></td></tr></table>
<div class="card inner"><p>En español usamos "fue… quien/donde/cuando": <i>Fue en Lima donde nos conocimos</i> → <i>It was in Lima <b>that</b> we met</i> (no "where" en esta estructura estándar).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'emphasize', es: 'enfatizar', sounds: 'ÉM-fa-saiz', ipa: 'ˈɛmfəˌsaɪz', ex: 'Cleft sentences emphasize information.', exEs: 'Las oraciones hendidas enfatizan información.', notes: '' },
      { en: 'misunderstanding', es: 'malentendido', sounds: 'mis-an-der-STÁN-ding', ipa: 'ˌmɪsʌndərˈstændɪŋ', ex: 'It was just a misunderstanding.', exEs: 'Fue solo un malentendido.', notes: '' },
      { en: 'blame', es: 'culpar', sounds: 'BLÉIM', ipa: 'ˈbleɪm', ex: "Don't blame me. It was Tom who did it.", exEs: 'No me culpes. Fue Tom quien lo hizo.', notes: '' },
      { en: 'realize', es: 'darse cuenta', sounds: 'RÍI-a-laiz', ipa: 'ˈriəˌlaɪz', ex: 'It was then that I realized the truth.', exEs: 'Fue entonces cuando me di cuenta de la verdad.', notes: '' },
      { en: 'care', es: 'importar, preocuparse', sounds: 'KÉR', ipa: 'ˈkɛr', ex: "It's because I care that I'm worried.", exEs: 'Es porque me importa que estoy preocupado.', notes: '' },
      { en: 'space', es: 'espacio', sounds: 'SPÉIS', ipa: 'ˈspeɪs', ex: 'I need some space.', exEs: 'Necesito algo de espacio.', notes: '' },
      { en: 'fault', es: 'culpa', sounds: 'FÓLT', ipa: 'ˈfɔlt', ex: "It wasn't my fault.", exEs: 'No fue mi culpa.', notes: '' },
      { en: 'decide', es: 'decidir', sounds: 'di-SÁID', ipa: 'dɪˈsaɪd', ex: 'It is the manager who decides.', exEs: 'Es la gerente quien decide.', notes: '' },
      { en: 'value', es: 'valor', sounds: 'VÁ-liu', ipa: 'ˈvælju', ex: 'I understood its value.', exEs: 'Entendí su valor.', notes: '' },
      { en: 'actually', es: 'en realidad', sounds: 'ÁK-chua-li', ipa: 'ˈæktʃuəli', ex: 'Actually, it was Maria who called.', exEs: 'En realidad, fue María quien llamó.', notes: 'No significa "actualmente".' },
      { en: 'break (broke)', es: 'romper', sounds: 'BRÉIK / BRÓUK', ipa: 'ˈbreɪk', ex: 'It was the cat that broke the vase.', exEs: 'Fue el gato el que rompió el jarrón.', notes: '' },
      { en: 'founder', es: 'fundador', sounds: 'FÁUN-der', ipa: 'ˈfaʊndər', ex: 'It was her grandfather who founded the company.', exEs: 'Fue su abuelo quien fundó la empresa.', notes: '' }
    ] },
    { type: 'pron', title: '4. Fuerza en lo destacado', html: `<p>Toda la gracia de la oración hendida está en la palabra destacada: dila con más fuerza y tono más alto. <i>It was <b>ANA</b> who called.</i> El resto (<i>it was… who</i>) va rápido y débil: /ɪt wəz/.</p>`,
      items: [{ en: 'It was Ana who called.', ipa: 'ɪt wəz ˈɑnə hu ˈkɔld' }, { en: 'It was in Lima that we met.', ipa: 'ɪt wəz ɪn ˈlimə ðət wi ˈmɛt' }, { en: "It wasn't my fault.", ipa: 'ɪt ˈwʌzənt maɪ ˈfɔlt' }, { en: 'misunderstanding', ipa: 'ˌmɪsʌndərˈstændɪŋ' }] },
    { type: 'secrets', items: [
      { t: 'Contraste implícito', d: '"It was Ana who called" implica "no fue otra persona". Por eso es perfecta para corregir sin decir "no" directamente.' },
      { t: 'Muy útil en exámenes de reescritura', d: 'En exámenes como el B2 First es común pedir transformar oraciones usando "It was… that". Practícala.' },
      { t: '"It\'s not you, it\'s me"', d: 'La famosa frase de ruptura es una versión de "It\'s not that…, it\'s that…". ¡Ahora entiendes su estructura!' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un malentendido en la oficina', lines: [
      { who: 'Boss', en: "Carlos, did you send the wrong file to the client?", es: 'Carlos, ¿enviaste el archivo equivocado al cliente?' },
      { who: 'Carlos', en: "Actually, it wasn't me who sent it. It was the new system.", es: 'En realidad, no fui yo quien lo envió. Fue el sistema nuevo.' },
      { who: 'Boss', en: "The system?", es: '¿El sistema?' },
      { who: 'Carlos', en: "Yes. It was on Monday that IT changed the settings. It sends files automatically now.", es: 'Sí. Fue el lunes cuando TI cambió la configuración. Ahora envía archivos automáticamente.' },
      { who: 'Boss', en: "I see. So it was just a misunderstanding.", es: 'Ya veo. Entonces fue solo un malentendido.' },
      { who: 'Carlos', en: "Exactly. It's not that I don't check my work; it's that the system works without asking!", es: 'Exacto. No es que no revise mi trabajo; ¡es que el sistema funciona sin preguntar!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Ana called, not Lucía." → It was Ana ___ called.', options: ['who', 'which', 'what'], answer: 0, explain: 'Persona → who/that.' },
    { type: 'mc', q: 'It was in Lima ___ we met.', options: ['that', 'which', 'what'], answer: 0, explain: 'Lugar destacado → that.' },
    { type: 'mc', q: '"It wasn\'t John who broke it." Implica que…', options: ['otra persona lo rompió', 'John lo rompió', 'nadie lo rompió'], answer: 0, explain: 'Contraste implícito.' },
    { type: 'fill', q: 'It was only when I lost my job ___ I understood its value.', answers: ['that'], explain: 'It was only when… that.' },
    { type: 'fill', q: "It's not ___ I don't like you; it's that I need space.", answers: ['that'], explain: "It's not that…" },
    { type: 'fill', q: "It wasn't my ___ . (culpa)", answers: ['fault'], explain: 'fault.' },
    { type: 'match', pairs: [['misunderstanding', 'malentendido'], ['actually', 'en realidad'], ['realize', 'darse cuenta'], ['founder', 'fundador']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Reescribe destacando "the dog": "The dog ate the cake."', answers: ['It was the dog that ate the cake.', 'It was the dog which ate the cake.', 'It was the dog who ate the cake.'], explain: 'It was + X + that.' },
    { type: 'translate', dir: 'es-en', q: 'Fue en 2019 cuando nos conocimos.', answers: ['It was in 2019 that we met'], explain: 'It was in 2019 that…' },
    { type: 'speak', say: 'It was Ana who called, not Lucía.', es: 'Fuerza en ANA.' },
    { type: 'write', q: 'Corrige estos datos falsos con oraciones hendidas: 1) "Your brother broke the window." 2) "You met your best friend at university." 3) "You started learning English last year." (Inventa la información correcta.)', model: "It wasn't my brother who broke the window; it was the neighbor's son. It was at school, not at university, that I met my best friend. It was in 2018 that I started learning English, not last year.", checklist: ['Tres oraciones con It was/wasn\'t… that/who', 'Destaca persona, lugar y tiempo', 'Corrige la información'] }
  ],
  test: [
    { type: 'mc', q: 'It is the manager ___ decides.', options: ['who', 'whom', 'what'], answer: 0, explain: 'who.' },
    { type: 'mc', q: '¿Cuál destaca el tiempo?', options: ['It was on Monday that they changed the settings.', 'It was they who changed the settings on Monday.', 'It was the settings that they changed on Monday.'], answer: 0, explain: 'on Monday destacado.' },
    { type: 'mc', q: '"It\'s because I care that I\'m telling you." Destaca…', options: ['la razón', 'el lugar', 'la persona'], answer: 0, explain: 'Razón.' },
    { type: 'mc', q: '"Actually" significa…', options: ['en realidad', 'actualmente', 'activamente'], answer: 0, explain: 'Falso amigo.' },
    { type: 'listen', say: "It wasn't me who sent it.", options: ["It wasn't me who sent it.", "It was me who sent it.", "It wasn't me who sold it."], answer: 0, explain: "wasn't … sent." },
    { type: 'fill', q: 'It was her grandfather ___ founded the company.', answers: ['who', 'that'], explain: 'who/that.' },
    { type: 'fill', q: 'It was then ___ I realized the truth.', answers: ['that'], explain: 'that.' },
    { type: 'fix', q: 'Corrige: "It was in Lima where we met."', answers: ['It was in Lima that we met.'], explain: 'Estructura estándar con that.' },
    { type: 'translate', dir: 'es-en', q: 'No fue mi culpa; fue un malentendido.', answers: ["It wasn't my fault; it was a misunderstanding", 'It was not my fault; it was a misunderstanding', "It wasn't my fault, it was a misunderstanding", 'It was not my fault, it was a misunderstanding'], explain: "It wasn't…; it was…" },
    { type: 'order', words: ['was', 'It', 'who', 'Ana', 'called'], answer: 'It was Ana who called', explain: 'It was + X + who.' }
  ],
  summary: {
    rules: ['It is/was + X + that/who + resto.', 'Destaca sujeto, objeto, lugar, tiempo o razón.', "It's not that…, it's that… / It was only when… that…"],
    avoid: ['which/what en vez de that/who.', 'where en vez de that tras un lugar destacado.', 'Olvidar dar fuerza a lo destacado.'],
    remember: 'It was ANA who called = fue Ana (no otra).'
  },
  sources: [
    { name: 'Wikipedia — Cleft sentence', url: 'https://en.wikipedia.org/wiki/Cleft_sentence' },
    { name: 'Wikipedia — Focus (linguistics)', url: 'https://en.wikipedia.org/wiki/Focus_(linguistics)' }
  ],
  verification: 'Oraciones hendidas con it ("It was John that Mary saw") revisadas con el artículo Cleft sentence; la idea de foco y contraste, con el artículo sobre foco. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
