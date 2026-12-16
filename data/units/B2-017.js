export default {
  id: 'B2-017',
  objective: 'Usar need + -ing (y need to be + participio) para decir que algo necesita una acción, sin decir quién la hará.',
  learn: [
    'need + -ing tiene sentido pasivo: The car needs washing. = The car needs to be washed.',
    'Compara: I need to wash the car (yo tengo que lavarlo) vs. The car needs washing (el carro necesita un lavado).',
    'want + -ing tiene el mismo sentido en inglés británico informal: The grass wants cutting.',
    'Con negativo: The plants don\'t need watering today. Y con adverbios: The walls badly need painting.'
  ],
  realLife: 'Para hablar de reparaciones, limpieza, mantenimiento y tareas pendientes en casa, en la oficina o en el carro.',
  prereq: ['B2-016 Have Someone Do / Get Someone To Do', 'B2-012 Passive Infinitives and Gerunds', 'B1-034 Passive with Modals'],
  sections: [
    { type: 'grammar', title: '1. Tres formas de decir lo mismo', html: `
<table class="t"><tr><th>need + -ing</th><th>need to be + participio</th><th>Activa (con persona)</th></tr>
<tr><td><i>The car <b>needs washing</b>.</i></td><td><i>The car <b>needs to be washed</b>.</i></td><td><i>Someone <b>needs to wash</b> the car.</i></td></tr>
<tr><td><i>My shoes <b>need repairing</b>.</i></td><td><i>My shoes <b>need to be repaired</b>.</i></td><td><i>I <b>need to repair</b> my shoes.</i></td></tr>
<tr><td><i>This shirt <b>needs ironing</b>.</i></td><td><i>This shirt <b>needs to be ironed</b>.</i></td><td><i>You <b>need to iron</b> this shirt.</i></td></tr></table>
<div class="card inner"><p>El sujeto de <i>need + -ing</i> es una <b>cosa</b> que recibe la acción. Con una persona que hace la acción se usa <i>need to + verbo</i>.</p></div>` },
    { type: 'grammar', title: '2. Errores típicos', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>The car needs to wash.</i></td><td><i>The car needs <b>washing</b>.</i> / <i>needs <b>to be washed</b>.</i></td></tr>
<tr><td><i>The car needs being washed.</i></td><td><i>The car needs <b>washing</b>.</i></td></tr>
<tr><td><i>I need cleaning my room.</i></td><td><i>I need <b>to clean</b> my room.</i> / <i>My room needs cleaning.</i></td></tr></table>
<div class="card inner"><p>Intensificadores frecuentes: <i>The house <b>badly</b> needs painting. The report <b>really</b> needs checking.</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de mantenimiento', items: [
      { en: 'iron', es: 'planchar; plancha', sounds: 'ÁI-ern', ipa: 'ˈaɪərn', ex: 'This shirt needs ironing.', exEs: 'Hay que planchar esta camisa.', notes: 'La r casi no suena: "ái-ern".' },
      { en: 'water (plants)', es: 'regar (plantas)', sounds: 'UÓ-ter', ipa: 'ˈwɔtər', ex: 'The plants need watering.', exEs: 'Hay que regar las plantas.', notes: '' },
      { en: 'mow the lawn', es: 'cortar el césped', sounds: 'mou da LÓN', ipa: 'ˈmoʊ ðə ˈlɔn', ex: 'The lawn needs mowing.', exEs: 'Hay que cortar el césped.', notes: '' },
      { en: 'replace', es: 'reemplazar, cambiar', sounds: 'ri-PLÉIS', ipa: 'rɪˈpleɪs', ex: 'The battery needs replacing.', exEs: 'Hay que cambiar la batería.', notes: '' },
      { en: 'tidy (up)', es: 'ordenar', sounds: 'TÁI-di', ipa: 'ˈtaɪdi', ex: 'Your room needs tidying.', exEs: 'Tu cuarto necesita una ordenada.', notes: '' },
      { en: 'vacuum', es: 'pasar la aspiradora', sounds: 'VÁ-kium', ipa: 'ˈvækjum', ex: 'The carpet needs vacuuming.', exEs: 'Hay que aspirar la alfombra.', notes: '' },
      { en: 'leak', es: 'gotera, fuga; gotear', sounds: 'LÍIK', ipa: 'ˈlik', ex: 'The roof leaks; it needs fixing.', exEs: 'El techo gotea; hay que arreglarlo.', notes: '' },
      { en: 'tighten', es: 'apretar, ajustar', sounds: 'TÁI-ten', ipa: 'ˈtaɪtən', ex: 'These screws need tightening.', exEs: 'Hay que ajustar estos tornillos.', notes: '' },
      { en: 'update', es: 'actualizar', sounds: 'ap-DÉIT', ipa: 'ˌʌpˈdeɪt', ex: 'The software needs updating.', exEs: 'Hay que actualizar el software.', notes: '' },
      { en: 'badly', es: 'con urgencia (con need)', sounds: 'BÁD-li', ipa: 'ˈbædli', ex: 'The walls badly need painting.', exEs: 'Las paredes necesitan pintura con urgencia.', notes: '' },
      { en: 'oil change', es: 'cambio de aceite', sounds: 'ÓIL cheinch', ipa: 'ˈɔɪl ˌtʃeɪndʒ', ex: 'The car needs an oil change.', exEs: 'El carro necesita cambio de aceite.', notes: '' },
      { en: 'maintenance', es: 'mantenimiento', sounds: 'MÉIN-te-nans', ipa: 'ˈmeɪntənəns', ex: 'Old houses need a lot of maintenance.', exEs: 'Las casas antiguas necesitan mucho mantenimiento.', notes: '' }
    ] },
    { type: 'pron', title: '4. needs + -ing', html: `<p><i>needs</i> termina en /dz/: /ˈnidz/. Únela con el gerundio: <i>needs washing</i> → "NÍIDZ-uó-shing". Cuidado con <i>iron</i> /ˈaɪərn/ y <i>maintenance</i> /ˈmeɪntənəns/ (fuerza en la primera sílaba, no "main-TÉ-nans").</p>`,
      items: [{ en: 'The car needs washing.', ipa: 'ðə ˈkɑr ˈnidz ˈwɑʃɪŋ' }, { en: 'This shirt needs ironing.', ipa: 'ðɪs ˈʃərt ˈnidz ˈaɪərnɪŋ' }, { en: 'maintenance', ipa: 'ˈmeɪntənəns' }, { en: 'vacuum', ipa: 'ˈvækjum' }] },
    { type: 'secrets', items: [
      { t: 'Un gerundio con sentido pasivo', d: 'Es de los pocos casos en que un -ing significa "ser + participio". Los gramáticos lo llaman a veces "pasiva escondida".' },
      { t: 'want + -ing es británico', d: '"The grass wants cutting" suena normal en el Reino Unido, pero puede sonar raro en EE. UU. Si dudas, usa need.' },
      { t: 'Muy útil al alquilar', d: 'Al revisar un departamento: "The bathroom needs repainting and the kitchen tap needs fixing." Directo y educado.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: revisando un departamento', lines: [
      { who: 'Agent', en: "So, what do you think of the apartment?", es: 'Entonces, ¿qué le parece el departamento?' },
      { who: 'Mónica', en: "I like it, but the walls need painting.", es: 'Me gusta, pero hay que pintar las paredes.' },
      { who: 'Agent', en: "The owner can do that before you move in.", es: 'El dueño puede hacerlo antes de que se mude.' },
      { who: 'Mónica', en: "Great. Also, the kitchen tap is leaking. It needs fixing.", es: 'Genial. Además, el caño de la cocina gotea. Hay que arreglarlo.' },
      { who: 'Agent', en: "Noted. Anything else?", es: 'Anotado. ¿Algo más?' },
      { who: 'Mónica', en: "The windows really need cleaning, and I think the smoke alarm battery needs replacing.", es: 'Las ventanas realmente necesitan limpieza, y creo que hay que cambiar la batería de la alarma de humo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'The car is dirty. It needs ___ .', options: ['washing', 'to wash', 'wash'], answer: 0, explain: 'need + -ing (sentido pasivo).' },
    { type: 'mc', q: 'The plants need ___ .', options: ['to be watered', 'to water', 'being watered'], answer: 0, explain: 'need to be + participio.' },
    { type: 'mc', q: '¿Cuál significa que YO tengo que hacerlo?', options: ['I need to clean my room.', 'My room needs cleaning.'], answer: 0, explain: 'Persona + need to + verbo.' },
    { type: 'fill', q: 'This shirt needs ___ . (iron)', answers: ['ironing'], explain: 'ironing.' },
    { type: 'fill', q: 'The battery needs ___ . (replace)', answers: ['replacing', 'to be replaced'], explain: 'replacing.' },
    { type: 'fill', q: 'The walls ___ need painting. (con urgencia)', answers: ['badly', 'really'], explain: 'badly need.' },
    { type: 'match', pairs: [['leak', 'gotera'], ['tighten', 'ajustar'], ['vacuum', 'aspirar'], ['maintenance', 'mantenimiento']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The software needs to update."', answers: ['The software needs updating.', 'The software needs to be updated.'], explain: 'Sentido pasivo.' },
    { type: 'translate', dir: 'es-en', q: 'Hay que cortar el césped.', answers: ['The lawn needs mowing', 'The grass needs cutting', 'The lawn needs to be mowed', 'The grass needs to be cut', 'The grass needs mowing', 'The lawn needs to be mown', 'The lawn needs cutting'], explain: 'need + -ing.' },
    { type: 'speak', say: 'The kitchen tap is leaking. It needs fixing.', es: '"NÍIDZ-fík-sing".' },
    { type: 'write', q: 'Mira tu casa o tu lugar de trabajo y escribe 4 cosas que necesitan arreglo o limpieza, usando need + -ing y need to be + participio.', model: "My bedroom window needs cleaning. The bathroom light needs replacing. My bike tires need to be pumped up. And honestly, my desk badly needs tidying.", checklist: ['need + -ing (al menos 2)', 'need to be + participio (al menos 1)', 'Sujeto = cosa'] }
  ],
  test: [
    { type: 'mc', q: 'These screws need ___ .', options: ['tightening', 'tighten', 'to tighten'], answer: 0, explain: 'need + -ing.' },
    { type: 'mc', q: '"The grass wants cutting." Es…', options: ['británico informal = needs cutting', 'un error', 'la hierba quiere cortar algo'], answer: 0, explain: 'want + -ing (BrE).' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['The report needs checking.', 'The report needs being checked.', 'The report needs to check.'], answer: 0, explain: 'needs checking.' },
    { type: 'mc', q: '"The plants don\'t need watering today." Significa…', options: ['Hoy no hay que regar las plantas.', 'Las plantas no quieren agua nunca.', 'Hay que regar hoy.'], answer: 0, explain: 'Negativo.' },
    { type: 'listen', say: 'This shirt needs ironing.', options: ['This shirt needs ironing.', 'This shirt needs drying.', 'This skirt needs ironing.'], answer: 0, explain: 'shirt … ironing.' },
    { type: 'fill', q: 'The carpet needs ___ . (vacuum)', answers: ['vacuuming'], explain: 'vacuuming.' },
    { type: 'fill', q: 'Old houses need a lot of ___ . (mantenimiento)', answers: ['maintenance'], explain: 'maintenance.' },
    { type: 'fix', q: 'Corrige: "I need fixing my bike."', answers: ['I need to fix my bike.', 'My bike needs fixing.', 'My bike needs to be fixed.'], explain: 'Persona → need to.' },
    { type: 'translate', dir: 'es-en', q: 'Hay que actualizar el software.', answers: ['The software needs updating', 'The software needs to be updated'], explain: 'need + -ing.' },
    { type: 'order', words: ['needs', 'The', 'car', 'washing', 'badly'], answer: 'The car badly needs washing', explain: 'badly + need + -ing.' }
  ],
  summary: {
    rules: ['cosa + need + -ing = necesita ser + participio.', 'need to be + participio es equivalente.', 'persona + need to + verbo = tengo que hacerlo.'],
    avoid: ['The car needs to wash.', 'needs being washed.', 'I need cleaning my room.'],
    remember: 'The car needs washing = hay que lavar el carro.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (concealed passive)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Gerund', url: 'https://en.wikipedia.org/wiki/Gerund' }
  ],
  verification: 'need + -ing con sentido pasivo ("Your car needs washing") revisado con la sección sobre la pasiva oculta del artículo sobre la voz pasiva inglesa; want + -ing como variante británica informal sigue gramáticas de aprendizaje (no verificado con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
