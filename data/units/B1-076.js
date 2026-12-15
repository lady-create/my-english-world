export default {
  id: 'B1-076',
  objective: 'Elegir correctamente entre make y do (en español ambos son "hacer") usando reglas generales y colocaciones fijas.',
  learn: [
    'make = crear, producir, construir algo nuevo: make a cake, make a mistake, make a decision.',
    'do = actividades, tareas, trabajo en general: do homework, do the dishes, do exercise.',
    'do + something / anything / nothing / everything: What are you doing? I did nothing.',
    'Muchas combinaciones son fijas y hay que memorizarlas: make money, make friends, do a favor, do your best.'
  ],
  realLife: '"Make a mistake", "do homework", "make a decision": son combinaciones que usas a diario, y confundirlas es uno de los errores más típicos de los hispanohablantes.',
  prereq: ['A1-005 Do and Does Questions', 'B1-071 What Is a Phrasal Verb?'],
  sections: [
    { type: 'grammar', title: '1. La regla general', html: `
<table class="t"><tr><th></th><th>MAKE</th><th>DO</th></tr>
<tr><td>Idea</td><td>Crear, producir un resultado</td><td>Realizar una actividad o tarea</td></tr>
<tr><td>Comida</td><td><i>make breakfast, make a cake, make coffee</i></td><td>—</td></tr>
<tr><td>Casa</td><td><i>make the bed, make a mess</i></td><td><i>do the dishes, do the laundry, do the cleaning</i></td></tr>
<tr><td>Trabajo/estudio</td><td><i>make a plan, make progress</i></td><td><i>do homework, do a course, do business, do research</i></td></tr>
<tr><td>Comunicación</td><td><i>make a call, make a complaint, make a suggestion</i></td><td>—</td></tr></table>
<div class="card inner"><p><b>do</b> también para actividades sin nombrar: <i>What did you <b>do</b> last weekend? I didn't <b>do</b> anything.</i></p></div>` },
    { type: 'grammar', title: '2. Colocaciones que hay que memorizar', html: `
<table class="t"><tr><th>MAKE</th><th>DO</th></tr>
<tr><td><i>make a mistake</i> (cometer un error)</td><td><i>do someone a favor</i> (hacer un favor)</td></tr>
<tr><td><i>make a decision</i> (tomar una decisión)</td><td><i>do your best</i> (hacer lo mejor posible)</td></tr>
<tr><td><i>make money</i> (ganar dinero)</td><td><i>do exercise</i> (hacer ejercicio)</td></tr>
<tr><td><i>make friends</i> (hacer amigos)</td><td><i>do damage</i> (causar daño)</td></tr>
<tr><td><i>make noise</i> (hacer ruido)</td><td><i>do well / badly</i> (irle bien/mal)</td></tr>
<tr><td><i>make an effort</i> (esforzarse)</td><td><i>do your hair / nails</i> (arreglarse el pelo/uñas)</td></tr></table>
<div class="card inner"><p>✗ <i>I did a mistake.</i> ✓ <i>I <b>made</b> a mistake.</i> · ✗ <i>Can you make me a favor?</i> ✓ <i>Can you <b>do</b> me a favor?</i> · ✗ <i>take a decision</i> (británico a veces) → mejor <i><b>make</b> a decision</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'make a mistake', es: 'cometer un error', sounds: 'meik a mis-TÉIK', ipa: 'ˌmeɪk ə mɪˈsteɪk', ex: 'Everyone makes mistakes.', exEs: 'Todos cometemos errores.', notes: '' },
      { en: 'make a decision', es: 'tomar una decisión', sounds: 'meik a di-SÍ-yon', ipa: 'ˌmeɪk ə dɪˈsɪʒən', ex: 'I need to make a decision.', exEs: 'Necesito tomar una decisión.', notes: '' },
      { en: 'make money', es: 'ganar dinero', sounds: 'meik MÁ-ni', ipa: 'ˌmeɪk ˈmʌni', ex: 'She makes money selling cakes.', exEs: 'Gana dinero vendiendo tortas.', notes: '' },
      { en: 'make friends', es: 'hacer amigos', sounds: 'meik FRÉNDS', ipa: 'ˌmeɪk ˈfrɛndz', ex: 'It\'s easy to make friends here.', exEs: 'Es fácil hacer amigos aquí.', notes: '' },
      { en: 'make the bed', es: 'tender la cama', sounds: 'meik da BÉD', ipa: 'ˌmeɪk ðə ˈbɛd', ex: 'Make your bed every morning.', exEs: 'Tiende tu cama cada mañana.', notes: '' },
      { en: 'make a complaint', es: 'presentar una queja', sounds: 'meik a kom-PLÉINT', ipa: 'ˌmeɪk ə kəmˈpleɪnt', ex: 'I want to make a complaint.', exEs: 'Quiero presentar una queja.', notes: '' },
      { en: 'do homework', es: 'hacer la tarea', sounds: 'du JÓUM-uerk', ipa: 'ˌdu ˈhoʊmˌwərk', ex: 'I do my homework after dinner.', exEs: 'Hago la tarea después de cenar.', notes: 'Incontable.' },
      { en: 'do the dishes', es: 'lavar los platos', sounds: 'du da DÍ-shis', ipa: 'ˌdu ðə ˈdɪʃəz', ex: "It's your turn to do the dishes.", exEs: 'Te toca lavar los platos.', notes: '' },
      { en: 'do the laundry', es: 'lavar la ropa', sounds: 'du da LÓN-dri', ipa: 'ˌdu ðə ˈlɔndri', ex: 'I do the laundry on Sundays.', exEs: 'Lavo la ropa los domingos.', notes: '' },
      { en: 'do a favor', es: 'hacer un favor', sounds: 'du a FÉI-vor', ipa: 'ˌdu ə ˈfeɪvər', ex: 'Can you do me a favor?', exEs: '¿Me haces un favor?', notes: 'Británico: favour.' },
      { en: 'do your best', es: 'hacer lo mejor posible', sounds: 'du yor BÉST', ipa: 'ˌdu jər ˈbɛst', ex: 'Just do your best.', exEs: 'Solo haz lo mejor que puedas.', notes: '' },
      { en: 'do exercise', es: 'hacer ejercicio', sounds: 'du ÉK-ser-sais', ipa: 'ˌdu ˈɛksərˌsaɪz', ex: 'I do exercise three times a week.', exEs: 'Hago ejercicio tres veces por semana.', notes: 'También: exercise / work out.' }
    ] },
    { type: 'pron', title: '4. make y mistake', html: `<p><i>make</i> /meɪk/ rima con <i>mistake</i> /mɪˈsteɪk/ y <i>cake</i>. <i>do</i> /du/ es una u larga, pero <i>does</i> es /dʌz/ y <i>done</i> /dʌn/. <i>decision</i> lleva el sonido /ʒ/ como en "vision".</p>`,
      items: [{ en: 'I made a mistake.', ipa: 'aɪ ˈmeɪd ə mɪˈsteɪk' }, { en: 'Can you do me a favor?', ipa: 'kən ju ˈdu mi ə ˈfeɪvər' }, { en: 'decision', ipa: 'dɪˈsɪʒən' }, { en: 'laundry', ipa: 'ˈlɔndri' }] },
    { type: 'secrets', items: [
      { t: 'Pregunta de control', d: '¿Al final hay un objeto nuevo o un resultado (un pastel, un plan, ruido)? → make. ¿Es una tarea o actividad? → do.' },
      { t: 'Las dos del error', d: 'Los dos errores más famosos: "do a mistake" y "make a favor". Memoriza al revés: make a mistake, do a favor.' },
      { t: 'Ganar dinero', d: 'make money (ganar trabajando), earn money (formal), win money (en un premio). Nunca "win money" por tu sueldo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: tareas de la casa', lines: [
      { who: 'Roommate', en: 'Can you do me a favor? Can you do the dishes tonight?', es: '¿Me haces un favor? ¿Puedes lavar los platos esta noche?' },
      { who: 'You', en: "Sure, but you did nothing yesterday. I made dinner and did the laundry!", es: 'Claro, pero ayer no hiciste nada. ¡Yo hice la cena y lavé la ropa!' },
      { who: 'Roommate', en: "Sorry. I was doing a project for work. I made a lot of mistakes and had to start again.", es: 'Perdón. Estaba haciendo un proyecto del trabajo. Cometí muchos errores y tuve que empezar de nuevo.' },
      { who: 'You', en: "OK. Let's make a plan: a list of who does what.", es: 'Vale. Hagamos un plan: una lista de quién hace qué.' },
      { who: 'Roommate', en: "Good idea. I'll make the list and you make the decision.", es: 'Buena idea. Yo hago la lista y tú tomas la decisión.' },
      { who: 'You', en: "Deal. And please don't make noise after eleven!", es: 'Trato hecho. ¡Y por favor no hagas ruido después de las once!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Cometer un error:', options: ['make a mistake', 'do a mistake'], answer: 0, explain: 'make.' },
    { type: 'mc', q: 'Hacer un favor:', options: ['do a favor', 'make a favor'], answer: 0, explain: 'do.' },
    { type: 'mc', q: 'Hacer la tarea:', options: ['do homework', 'make homework'], answer: 0, explain: 'do.' },
    { type: 'fill', q: 'I need to ___ a decision. (tomar)', answers: ['make'], explain: 'make a decision.' },
    { type: 'fill', q: "It's your turn to ___ the dishes.", answers: ['do'], explain: 'do the dishes.' },
    { type: 'fill', q: 'She ___ money selling cakes. (gana)', answers: ['makes'], explain: 'make money.' },
    { type: 'match', pairs: [['make the bed', 'tender la cama'], ['do the laundry', 'lavar la ropa'], ['make friends', 'hacer amigos'], ['do your best', 'hacer lo mejor posible']], explain: 'Colocaciones.' },
    { type: 'fix', q: 'Corrige: "I did a lot of mistakes in the test."', answers: ['I made a lot of mistakes in the test.', 'I made a lot of mistakes on the test.', 'I made a lot of mistakes in the test'], explain: 'make a mistake.' },
    { type: 'translate', dir: 'es-en', q: 'Quiero presentar una queja.', answers: ['I want to make a complaint', "I'd like to make a complaint", 'I would like to make a complaint'], explain: 'make a complaint.' },
    { type: 'speak', say: "Can you do me a favor? I made a mistake.", es: 'make vs do.' },
    { type: 'write', q: 'Escribe 5 oraciones sobre lo que hiciste el fin de semana usando al menos 3 colocaciones con make y 2 con do.', model: "On Saturday I made breakfast for my family and did the laundry. In the afternoon I did some exercise at the park and made a new friend there. On Sunday I made a big decision: I'm going to do an online course.", checklist: ['Usé 3 colocaciones con make', 'Usé 2 colocaciones con do', 'No confundí make a mistake / do a favor'] }
  ],
  test: [
    { type: 'mc', q: 'What did you ___ last weekend?', options: ['do', 'make'], answer: 0, explain: 'Actividad sin nombrar → do.' },
    { type: 'mc', q: 'Hacer ruido:', options: ['make noise', 'do noise'], answer: 0, explain: 'make.' },
    { type: 'mc', q: 'Irle bien en un examen:', options: ['do well', 'make well'], answer: 0, explain: 'do well.' },
    { type: 'mc', q: 'Ganar dinero con tu trabajo:', options: ['make money', 'win money'], answer: 0, explain: 'make/earn money.' },
    { type: 'listen', say: "I made dinner and did the laundry.", options: ["I made dinner and did the laundry.", "I made dinner and did the dishes.", "I did dinner and made the laundry."], answer: 0, explain: 'made dinner / did the laundry.' },
    { type: 'fill', q: 'Make your ___ every morning. (cama)', answers: ['bed'], explain: 'make the bed.' },
    { type: 'fill', q: 'Just ___ your best.', answers: ['do'], explain: 'do your best.' },
    { type: 'fix', q: 'Corrige: "Can you make me a favor?"', answers: ['Can you do me a favor?', 'Can you do me a favor', 'Could you do me a favor?'], explain: 'do a favor.' },
    { type: 'translate', dir: 'es-en', q: 'Es fácil hacer amigos aquí.', answers: ["It's easy to make friends here", 'It is easy to make friends here'], explain: 'make friends.' },
    { type: 'order', words: ['three', 'I', 'exercise', 'a', 'times', 'do', 'week'], answer: 'I do exercise three times a week', explain: 'do exercise.' }
  ],
  summary: {
    rules: ['make = crear / resultado; do = actividad / tarea.', 'do + something/anything/nothing.', 'Memoriza las colocaciones fijas.'],
    avoid: ['do a mistake.', 'make a favor.', 'make homework.'],
    remember: 'make a mistake, do a favor.'
  },
  sources: [
    { name: 'Wikipedia — Collocation', url: 'https://en.wikipedia.org/wiki/Collocation' },
    { name: 'Wikipedia — Light verb (make, do, take, have)', url: 'https://en.wikipedia.org/wiki/Light_verb' }
  ],
  verification: 'Colocaciones con make y do revisadas como uso estándar en diccionarios para estudiantes; conceptos de colocación y verbo ligero según los artículos citados. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
