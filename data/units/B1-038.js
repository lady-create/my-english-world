export default {
  id: 'B1-038',
  objective: 'Describir procesos paso a paso (cómo se hace algo) con la pasiva y conectores de secuencia.',
  learn: [
    'Los procesos se describen en presente pasivo: First, the beans are picked by hand.',
    'Conectores: first, then, next, after that, once, when, finally.',
    'Pasiva con modales para pasos posibles u obligatorios: The mixture must be left for two hours.',
    'Frases con after + -ing: After being dried, the beans are roasted.'
  ],
  realLife: 'Para explicar cómo se elabora un producto (café, chocolate, pisco), cómo funciona un trámite o cómo se hace una tarea en el trabajo.',
  prereq: ['B1-031 Passive: Present', 'B1-034 Passive with Modals', 'A2-013 First, Then, After That'],
  sections: [
    { type: 'grammar', title: '1. Estructura de un proceso', html: `
<table class="t"><tr><th>Paso</th><th>Ejemplo</th></tr>
<tr><td>Inicio</td><td><i><b>First</b>, the cocoa pods <b>are harvested</b>.</i></td></tr>
<tr><td>Siguiente</td><td><i><b>Then</b>, the beans <b>are removed</b> and <b>left</b> to ferment.</i></td></tr>
<tr><td>Más pasos</td><td><i><b>Next</b>, they <b>are dried</b> in the sun for about a week.</i></td></tr>
<tr><td>Después</td><td><i><b>After that</b>, the beans <b>are roasted</b> and ground.</i></td></tr>
<tr><td>Final</td><td><i><b>Finally</b>, the chocolate <b>is poured</b> into molds and <b>packaged</b>.</i></td></tr></table>
<p>Con dos verbos pasivos seguidos, no repitas <b>are</b>: <i>The beans are roasted <b>and</b> ground.</i></p>` },
    { type: 'grammar', title: '2. Recursos útiles', html: `
<div class="card inner"><p><b>once / when + pasiva</b>: <i><b>Once</b> the beans <b>are dried</b>, they <b>are sent</b> to the factory.</i></p>
<p><b>after + being + participio</b>: <i><b>After being</b> roasted, the beans are cooled.</i></p>
<p><b>Modales</b>: <i>The dough <b>should be left</b> for an hour. The temperature <b>must be checked</b>.</i></p>
<p><b>Agente cuando importa</b>: <i>The beans are picked <b>by hand</b> / <b>by local farmers</b>.</i></p></div>
<p>En instrucciones dirigidas a una persona (recetas) se usa el imperativo: <i>Mix the flour.</i> En descripciones de un proceso general, pasiva: <i>The flour is mixed.</i></p>` },
    { type: 'text', title: '3. Lectura: from bean to cup', html: `
<p>Coffee is grown in many regions of Peru, especially in the highlands and the jungle. First, the ripe red cherries are picked by hand, because not all of them are ready at the same time. Then the fruit is removed and the beans are washed. Next, the beans are dried in the sun for one or two weeks. They must be turned several times a day so that they dry evenly. Once they are dry, the beans are packed in bags and sent to a roaster. There, they are roasted at a high temperature until they turn brown. Finally, the roasted beans are ground and the coffee is ready to be enjoyed.</p>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'harvest', es: 'cosechar', sounds: 'JÁR-vist', ipa: 'ˈhɑrvəst', ex: 'The pods are harvested in the dry season.', exEs: 'Las mazorcas se cosechan en la época seca.', notes: '' },
      { en: 'pick', es: 'recoger (frutos)', sounds: 'PÍK', ipa: 'ˈpɪk', ex: 'The cherries are picked by hand.', exEs: 'Las cerezas se recogen a mano.', notes: '' },
      { en: 'ripe', es: 'maduro', sounds: 'RÁIP', ipa: 'ˈraɪp', ex: 'Only ripe cherries are picked.', exEs: 'Solo se recogen las cerezas maduras.', notes: '' },
      { en: 'dry', es: 'secar', sounds: 'DRÁI', ipa: 'ˈdraɪ', ex: 'The beans are dried in the sun.', exEs: 'Los granos se secan al sol.', notes: '' },
      { en: 'roast', es: 'tostar', sounds: 'RÓUST', ipa: 'ˈroʊst', ex: 'The beans are roasted.', exEs: 'Los granos se tuestan.', notes: '' },
      { en: 'grind (ground)', es: 'moler', sounds: 'GRÁIND', ipa: 'ˈɡraɪnd', ex: 'The coffee is ground.', exEs: 'El café se muele.', notes: 'grind, ground, ground.' },
      { en: 'ferment', es: 'fermentar', sounds: 'fer-MÉNT', ipa: 'fərˈmɛnt', ex: 'The beans are left to ferment.', exEs: 'Los granos se dejan fermentar.', notes: '' },
      { en: 'pour', es: 'verter', sounds: 'PÓR', ipa: 'ˈpɔr', ex: 'The chocolate is poured into molds.', exEs: 'El chocolate se vierte en moldes.', notes: '' },
      { en: 'mold', es: 'molde', sounds: 'MÓULD', ipa: 'ˈmoʊld', ex: 'Pour it into a mold.', exEs: 'Viértelo en un molde.', notes: 'R. U.: mould.' },
      { en: 'package', es: 'empaquetar', sounds: 'PÆ-kich', ipa: 'ˈpækɪdʒ', ex: 'The bars are packaged.', exEs: 'Las barras se empaquetan.', notes: '' },
      { en: 'evenly', es: 'de manera uniforme', sounds: 'Í-ven-li', ipa: 'ˈivənli', ex: 'They dry evenly.', exEs: 'Se secan de manera uniforme.', notes: '' },
      { en: 'step', es: 'paso', sounds: 'STÉP', ipa: 'ˈstɛp', ex: 'The process has five steps.', exEs: 'El proceso tiene cinco pasos.', notes: '' }
    ] },
    { type: 'pron', title: '5. -ed en participios', html: `<p>Recuerda los tres sonidos de <b>-ed</b>: /t/ <i>picked, packed</i>; /d/ <i>dried, poured</i>; /ɪd/ o /əd/ <i>harvested, roasted</i> (después de t o d).</p>`,
      items: [{ en: 'The cherries are picked by hand.', ipa: 'ðə ˈtʃɛriz ər ˈpɪkt baɪ ˈhænd' }, { en: 'The beans are dried in the sun.', ipa: 'ðə ˈbinz ər ˈdraɪd ɪn ðə ˈsʌn' }, { en: 'They are roasted.', ipa: 'ðeɪ ər ˈroʊstəd' }, { en: 'harvested', ipa: 'ˈhɑrvəstəd' }] },
    { type: 'secrets', items: [
      { t: 'Presentaciones de productos', d: 'Si trabajas con exportación o turismo, saber describir el proceso del café, el cacao o el pisco en inglés es muy valorado.' },
      { t: 'No repitas be', d: '"The beans are washed, dried and roasted" es más elegante que repetir "are" tres veces.' },
      { t: 'Diagramas', d: 'Muchos exámenes B1-B2 piden describir un diagrama de proceso. Pasiva + conectores es la fórmula.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: tour en una finca de café', lines: [
      { who: 'Tourist', en: 'How is the coffee picked here?', es: '¿Cómo se recoge el café aquí?' },
      { who: 'You', en: "It's picked by hand, because the cherries don't ripen at the same time.", es: 'Se recoge a mano, porque las cerezas no maduran al mismo tiempo.' },
      { who: 'Tourist', en: 'And what happens next?', es: '¿Y qué pasa después?' },
      { who: 'You', en: 'The fruit is removed, and the beans are washed and dried in the sun.', es: 'Se quita la fruta, y los granos se lavan y se secan al sol.' },
      { who: 'Tourist', en: 'Are they roasted here too?', es: '¿También se tuestan aquí?' },
      { who: 'You', en: "No, once they're dry, they're sent to a roaster in the city.", es: 'No, una vez secos, se envían a una tostaduría en la ciudad.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'First, the cherries ___ by hand.', options: ['are picked', 'pick', 'are pick'], answer: 0, explain: 'Pasiva presente.' },
    { type: 'mc', q: 'The beans are washed, ___ and roasted.', options: ['dried', 'are dry', 'drying'], answer: 0, explain: 'No repitas are.' },
    { type: 'mc', q: '___ the beans are dry, they are sent to a roaster.', options: ['Once', 'Finally', 'First'], answer: 0, explain: 'once = una vez que.' },
    { type: 'fill', q: 'The coffee is ___ . (grind)', answers: ['ground'], explain: 'grind → ground.' },
    { type: 'fill', q: 'The chocolate is ___ into molds. (verter)', answers: ['poured'], explain: 'poured.' },
    { type: 'fill', q: 'After ___ roasted, the beans are cooled.', answers: ['being'], explain: 'after being + participio.' },
    { type: 'match', pairs: [['harvest', 'cosechar'], ['ripe', 'maduro'], ['roast', 'tostar'], ['step', 'paso']], explain: 'Vocabulario.' },
    { type: 'mc', local: true, q: 'Lectura: ¿Por qué se recogen las cerezas a mano?', options: ['Porque no todas maduran al mismo tiempo.', 'Porque es más barato.', 'Porque las máquinas están prohibidas.'], answer: 0, explain: '"not all of them are ready at the same time".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Cuánto tiempo se secan los granos?', options: ['Una o dos semanas', 'Dos días', 'Un mes'], answer: 0, explain: '"for one or two weeks".' },
    { type: 'mc', local: true, q: 'Lectura: ¿Qué deben hacer varias veces al día con los granos?', options: ['Darles la vuelta', 'Lavarlos', 'Molerlos'], answer: 0, explain: '"They must be turned several times a day".' },
    { type: 'speak', say: 'First, the beans are picked. Then they are dried and roasted.', es: 'Describe un proceso en tres pasos.' },
    { type: 'write', q: 'Describe en 60–80 palabras cómo se prepara un plato o producto típico (pasiva + conectores).', model: 'First, the corn is boiled for about an hour. Then it is ground into a soft dough. Next, the dough is mixed with pork, onions and spices. After that, it is wrapped in corn leaves. The tamales must be tied carefully so that they do not open. Finally, they are steamed for two hours and served hot with salsa criolla.', checklist: ['Presente pasivo', 'Al menos un modal pasivo', 'Conectores: first, then, next, finally', 'No repetir be innecesariamente'] }
  ],
  test: [
    { type: 'mc', q: 'Next, they ___ in the sun for a week.', options: ['are dried', 'dry them', 'is dried'], answer: 0, explain: 'Plural → are.' },
    { type: 'mc', q: 'The mixture ___ for two hours.', options: ['must be left', 'must left', 'must be leave'], answer: 0, explain: 'modal + be + participio.' },
    { type: 'mc', q: 'Receta para una persona:', options: ['Mix the flour.', 'The flour is mixed by you.'], answer: 0, explain: 'Imperativo.' },
    { type: 'mc', q: '___ , the chocolate is packaged.', options: ['Finally', 'First of'], answer: 0, explain: 'Último paso.' },
    { type: 'listen', say: 'The beans are roasted and ground.', options: ['The beans are roasted and ground.', 'The beans are roasted on the ground.', 'The beans were roasted and ground.'], answer: 0, explain: 'and ground.' },
    { type: 'fill', q: 'The pods are ___ in the dry season. (cosechar)', answers: ['harvested'], explain: 'harvested.' },
    { type: 'fill', q: 'They are turned so that they dry ___ . (uniformemente)', answers: ['evenly'], explain: 'evenly.' },
    { type: 'fix', q: 'Corrige: "Then the beans washed."', answers: ['Then the beans are washed.', 'Then the beans are washed'], explain: 'Falta are.' },
    { type: 'translate', dir: 'es-en', q: 'Los granos se secan al sol.', answers: ['The beans are dried in the sun'], explain: 'Pasiva presente.' },
    { type: 'order', words: ['ground', 'coffee', 'the', 'is'], answer: 'the coffee is ground', explain: 'grind → ground.' }
  ],
  summary: {
    rules: ['Procesos → presente pasivo.', 'Conectores de secuencia.', 'once / after being / modal + be + participio.'],
    avoid: ['Olvidar be.', 'Mezclar imperativo y pasiva sin motivo.'],
    remember: 'Primero se recoge, luego se seca = First it is picked, then it is dried.'
  },
  sources: [
    { name: 'Wikipedia — Coffee processing', url: 'https://en.wikipedia.org/wiki/Coffee_processing' },
    { name: 'Wikipedia — Coffee production in Peru', url: 'https://en.wikipedia.org/wiki/Coffee_production_in_Peru' },
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' }
  ],
  verification: 'Pasos generales del procesamiento del café (recolección selectiva, despulpado, lavado, secado, tostado) y del cacao revisados con los artículos de Wikipedia; los tiempos son aproximados. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
