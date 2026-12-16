export default {
  id: 'B2-022',
  objective: 'Reportar las opiniones, creencias y argumentos de otras personas con verbos precisos (argue, claim, point out, believe, feel, maintain) y expresiones como according to.',
  learn: [
    'Verbos + that: argue, claim, believe, feel, point out, maintain, suggest: She argued that the plan was too expensive.',
    'according to + persona/fuente (sin "says"): According to my doctor, I should rest.',
    'In her opinion / In his view / As she sees it,… para presentar el punto de vista de otro.',
    'El verbo muestra tu postura: claim (no estoy seguro de que sea cierto) vs. point out (es un hecho que acepto).'
  ],
  realLife: 'Para resumir debates, artículos de opinión, reuniones y trabajos académicos, mostrando quién piensa qué.',
  prereq: ['B2-021 Reporting Verb Patterns', 'B1-042 Tense Backshift', 'B1-041 Reported Statements'],
  sections: [
    { type: 'grammar', title: '1. Verbos para reportar opiniones', html: `
<table class="t"><tr><th>Verbo</th><th>Matiz</th><th>Ejemplo</th></tr>
<tr><td>believe / think / feel</td><td>opinión personal</td><td><i>He <b>feels that</b> taxes are too high.</i></td></tr>
<tr><td>argue</td><td>da razones</td><td><i>She <b>argues that</b> cars should be banned downtown.</i></td></tr>
<tr><td>claim</td><td>afirma (quizás sin pruebas)</td><td><i>The company <b>claims that</b> its product is the best.</i></td></tr>
<tr><td>point out</td><td>señala un hecho</td><td><i>He <b>pointed out that</b> the deadline was Friday.</i></td></tr>
<tr><td>maintain / insist</td><td>sostiene a pesar de críticas</td><td><i>She <b>maintains that</b> she is innocent.</i></td></tr>
<tr><td>suggest</td><td>propone o insinúa</td><td><i>The report <b>suggests that</b> sales will fall.</i></td></tr></table>` },
    { type: 'grammar', title: '2. according to y otras fórmulas', html: `
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>According to my doctor says I should rest.</i></td><td><i><b>According to</b> my doctor, I should rest.</i></td></tr>
<tr><td><i>According to me, …</i></td><td><i><b>In my opinion</b>, …</i> (according to no se usa con me)</td></tr></table>
<div class="card inner"><p>Otras fórmulas: <i><b>In her view</b>, the problem is money.</i> · <i><b>As he sees it</b>, we need more time.</i> · <i><b>From the manager's point of view</b>, it's too risky.</i></p>
<p>En presente se reportan opiniones que siguen vigentes, sobre todo en textos académicos: <i>Smith <b>argues</b> that…</i></p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'argue', es: 'sostener, argumentar', sounds: 'ÁR-guiu', ipa: 'ˈɑrɡju', ex: 'She argues that we need more parks.', exEs: 'Ella sostiene que necesitamos más parques.', notes: 'También significa "discutir, pelear".' },
      { en: 'claim', es: 'afirmar, asegurar', sounds: 'KLÉIM', ipa: 'ˈkleɪm', ex: 'He claims he saw a UFO.', exEs: 'Asegura que vio un ovni.', notes: '' },
      { en: 'point out', es: 'señalar', sounds: 'point ÁUT', ipa: 'ˌpɔɪnt ˈaʊt', ex: 'She pointed out a mistake.', exEs: 'Señaló un error.', notes: '' },
      { en: 'maintain', es: 'sostener, mantener (una opinión)', sounds: 'mein-TÉIN', ipa: 'meɪnˈteɪn', ex: 'He maintains he did nothing wrong.', exEs: 'Sostiene que no hizo nada malo.', notes: '' },
      { en: 'according to', es: 'según', sounds: 'a-KÓR-ding tu', ipa: 'əˈkɔrdɪŋ tu', ex: 'According to the news, it will rain.', exEs: 'Según las noticias, lloverá.', notes: '' },
      { en: 'point of view', es: 'punto de vista', sounds: 'point ov VIÚ', ipa: 'ˌpɔɪnt əv ˈvju', ex: 'From her point of view, it was unfair.', exEs: 'Desde su punto de vista, fue injusto.', notes: '' },
      { en: 'view', es: 'opinión, visión', sounds: 'VIÚ', ipa: 'ˈvju', ex: 'In his view, prices are too high.', exEs: 'En su opinión, los precios son muy altos.', notes: '' },
      { en: 'evidence', es: 'pruebas, evidencia', sounds: 'É-vi-dens', ipa: 'ˈɛvədəns', ex: 'There is no evidence for that claim.', exEs: 'No hay pruebas de esa afirmación.', notes: 'Incontable.' },
      { en: 'expert', es: 'experto', sounds: 'ÉKS-pert', ipa: 'ˈɛkspərt', ex: 'Experts believe that…', exEs: 'Los expertos creen que…', notes: '' },
      { en: 'opponent', es: 'oponente, adversario', sounds: 'o-PÓU-nent', ipa: 'əˈpoʊnənt', ex: 'Her opponents argue that…', exEs: 'Sus adversarios sostienen que…', notes: '' },
      { en: 'supporter', es: 'partidario, defensor', sounds: 'su-PÓR-ter', ipa: 'səˈpɔrtər', ex: 'Supporters of the plan claim that…', exEs: 'Los defensores del plan afirman que…', notes: '' },
      { en: 'emphasize', es: 'subrayar, enfatizar', sounds: 'ÉM-fa-saiz', ipa: 'ˈɛmfəˌsaɪz', ex: 'She emphasized that safety comes first.', exEs: 'Subrayó que la seguridad es lo primero.', notes: '' }
    ] },
    { type: 'pron', title: '4. argue, claim, according', html: `<p><i>argue</i> /ˈɑrɡju/ termina en "giu", no en "gue". <i>according to</i> /əˈkɔrdɪŋ tu/: fuerza en <b>COR</b>. <i>evidence</i> /ˈɛvədəns/: fuerza en la primera sílaba, a diferencia del español "evidencia".</p>`,
      items: [{ en: 'argue', ipa: 'ˈɑrɡju' }, { en: 'According to the news, it will rain.', ipa: 'əˈkɔrdɪŋ tə ðə ˈnuz ɪt wɪl ˈreɪn' }, { en: 'evidence', ipa: 'ˈɛvədəns' }, { en: 'emphasize', ipa: 'ˈɛmfəˌsaɪz' }] },
    { type: 'secrets', items: [
      { t: 'claim crea distancia', d: 'Si escribes "The company claims its product cures colds", el lector entiende que tú no lo crees del todo. Si quieres ser neutral, usa says o states.' },
      { t: 'argue no siempre es pelear', d: 'En textos académicos, "Smith argues that…" significa "Smith defiende con razones que…". No hay pelea.' },
      { t: 'Presente para autores', d: 'Para hablar de lo que dice un libro o artículo se usa el presente: "In this article, the author suggests…", aunque se haya escrito hace años.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un debate sobre bicicletas', lines: [
      { who: 'Host', en: "Our city wants more bike lanes. What do people think?", es: 'Nuestra ciudad quiere más ciclovías. ¿Qué opina la gente?' },
      { who: 'Reporter', en: "Supporters argue that bike lanes make streets safer.", es: 'Los defensores sostienen que las ciclovías hacen las calles más seguras.' },
      { who: 'Host', en: "And the opponents?", es: '¿Y los opositores?' },
      { who: 'Reporter', en: "Some shop owners claim that they will lose customers, but there's no clear evidence for that.", es: 'Algunos dueños de tiendas afirman que perderán clientes, pero no hay pruebas claras de eso.' },
      { who: 'Host', en: "What does the mayor say?", es: '¿Qué dice el alcalde?' },
      { who: 'Reporter', en: "According to the mayor, the project will start in March. She pointed out that other cities have done it successfully.", es: 'Según la alcaldesa, el proyecto empezará en marzo. Señaló que otras ciudades lo han hecho con éxito.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'La empresa dice que su producto es el mejor, pero tú lo dudas: "The company ___ that its product is the best."', options: ['claims', 'points out', 'proves'], answer: 0, explain: 'claim = afirma (sin pruebas).' },
    { type: 'mc', q: '___ the weather forecast, it will be sunny.', options: ['According to', 'In my opinion', 'According to me'], answer: 0, explain: 'according to + fuente.' },
    { type: 'mc', q: '"Remember, the deadline is Friday." → He ___ that the deadline was Friday.', options: ['pointed out', 'claimed', 'denied'], answer: 0, explain: 'point out = señalar un hecho.' },
    { type: 'fill', q: 'She ___ that we need more parks, and she gave three reasons. (sostiene)', answers: ['argues', 'argued'], explain: 'argue = defender con razones.' },
    { type: 'fill', q: 'From her point of ___ , it was unfair.', answers: ['view'], explain: 'point of view.' },
    { type: 'fill', q: 'There is no ___ for that claim. (pruebas)', answers: ['evidence'], explain: 'evidence.' },
    { type: 'match', pairs: [['maintain', 'sostener'], ['supporter', 'defensor'], ['opponent', 'adversario'], ['emphasize', 'subrayar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "According to my teacher says, I need more practice."', answers: ['According to my teacher, I need more practice.', 'My teacher says I need more practice.', 'My teacher says that I need more practice.'], explain: 'according to + persona, sin says.' },
    { type: 'translate', dir: 'es-en', q: 'Según las noticias, mañana lloverá.', answers: ['According to the news, it will rain tomorrow', "According to the news, it's going to rain tomorrow", 'According to the news, it is going to rain tomorrow'], explain: 'According to.' },
    { type: 'speak', say: 'Supporters argue that bike lanes make streets safer.', es: '"ÁR-giu".' },
    { type: 'write', q: 'Elige un tema polémico (por ejemplo, la comida rápida en colegios) y resume tres opiniones distintas en 3–4 oraciones con argue, claim, point out y according to.', model: "Many parents argue that fast food should be banned in schools. Some companies claim that their products are healthy, but there is little evidence. According to a local nutritionist, children eat too much sugar. She also pointed out that schools can offer cheap, healthy options.", checklist: ['argue / claim / point out', 'according to + fuente', 'Opiniones de personas distintas'] }
  ],
  test: [
    { type: 'mc', q: 'In his ___ , prices are too high.', options: ['view', 'claim', 'according'], answer: 0, explain: 'In his view.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['In my opinion, the plan is good.', 'According to me, the plan is good.', 'According to my opinion, the plan is good.'], answer: 0, explain: 'In my opinion.' },
    { type: 'mc', q: '"He maintains that he is innocent." Significa…', options: ['Sigue sosteniendo que es inocente.', 'Mantiene a un inocente.', 'Admite que es culpable.'], answer: 0, explain: 'maintain = sostener.' },
    { type: 'mc', q: 'En un trabajo académico: "In this book, the author ___ that…"', options: ['argues', 'argued yesterday', 'is arguing now'], answer: 0, explain: 'Presente para autores.' },
    { type: 'listen', say: 'According to the mayor, the project will start in March.', options: ['According to the mayor, the project will start in March.', 'According to the mayor, the project started in March.', 'According to the manager, the project will start in March.'], answer: 0, explain: 'mayor … will start.' },
    { type: 'fill', q: 'She ___ that safety comes first. (subrayó: emphasize)', answers: ['emphasized', 'emphasised'], explain: 'emphasized.' },
    { type: 'fill', q: 'He ___ he saw a UFO, but nobody believes him. (asegura)', answers: ['claims'], explain: 'claims.' },
    { type: 'fix', q: 'Corrige: "She pointed that the shop was closed."', answers: ['She pointed out that the shop was closed.'], explain: 'point out that.' },
    { type: 'translate', dir: 'es-en', q: 'Los expertos creen que los precios subirán.', answers: ['Experts believe that prices will rise', 'Experts believe prices will rise', 'Experts believe that prices will go up', 'Experts believe prices will go up', 'Experts think that prices will rise'], explain: 'believe that.' },
    { type: 'order', words: ['argue', 'Supporters', 'that', 'it', 'is', 'safer'], answer: 'Supporters argue that it is safer', explain: 'argue that.' }
  ],
  summary: {
    rules: ['argue / claim / believe / point out / maintain + that.', 'According to + fuente (sin says).', 'In my opinion (no according to me).'],
    avoid: ['According to me.', 'according to … says.', 'Usar claim si quieres ser neutral.'],
    remember: 'El verbo que eliges muestra tu postura.'
  },
  sources: [
    { name: 'Wikipedia — Indirect speech', url: 'https://en.wikipedia.org/wiki/Indirect_speech' },
    { name: 'Wikipedia — Sequence of tenses', url: 'https://en.wikipedia.org/wiki/Sequence_of_tenses' }
  ],
  verification: 'Estilo indirecto revisado con el artículo correspondiente; el uso del presente para opiniones vigentes coincide con la sección sobre backshift opcional del artículo Sequence of tenses. Los matices de claim y point out siguen diccionarios de aprendizaje (no verificados con enlace). Ciudad y personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
