export default {
  id: 'B2-011',
  objective: 'Usar la pasiva impersonal (It is said that…, He is believed to…) para transmitir opiniones, rumores e información sin decir quién la dice.',
  learn: [
    'It + is/was + participio + that…: It is said that the castle is haunted.',
    'Sujeto + is/was + participio + to + verbo: The castle is said to be haunted.',
    'Para el pasado: to have + participio: He is believed to have left the country.',
    'Verbos comunes: say, believe, think, know, report, expect, consider, estimate.'
  ],
  realLife: 'Para leer y escribir noticias, informes y textos académicos, y para contar rumores con distancia ("dicen que…").',
  prereq: ['B1-031 Passive: Present', 'B1-032 Passive: Past', 'B1-046 Reporting Verbs: Introduction'],
  sections: [
    { type: 'grammar', title: '1. Dos estructuras, mismo significado', html: `
<table class="t"><tr><th>It + pasiva + that</th><th>Sujeto + pasiva + to</th></tr>
<tr><td><i>It <b>is said that</b> she <b>speaks</b> six languages.</i></td><td><i>She <b>is said to speak</b> six languages.</i></td></tr>
<tr><td><i>It <b>is believed that</b> the thief <b>escaped</b> by car.</i></td><td><i>The thief <b>is believed to have escaped</b> by car.</i></td></tr>
<tr><td><i>It <b>is expected that</b> prices <b>will rise</b>.</i></td><td><i>Prices <b>are expected to rise</b>.</i></td></tr></table>
<div class="card inner"><p>Con la segunda estructura, el tiempo de la acción se marca en el infinitivo:</p>
<ul><li>Misma época: <b>to + verbo</b> (<i>is said to live</i>).</li>
<li>Anterior: <b>to have + participio</b> (<i>is said to have lived</i>).</li>
<li>En progreso: <b>to be + -ing</b> (<i>is thought to be hiding</i>).</li></ul></div>` },
    { type: 'grammar', title: '2. ¿Por qué usarla?', html: `
<p>En español diríamos <i>"dicen que…", "se cree que…", "se espera que…"</i>. En inglés formal se prefiere la pasiva porque:</p>
<ul><li>No sabemos quién lo dice o no importa.</li><li>El periodista no quiere afirmarlo como un hecho propio.</li><li>Suena objetivo y prudente.</li></ul>
<table class="t"><tr><th>✗ Error</th><th>✓ Correcto</th></tr>
<tr><td><i>She is said that she is rich.</i></td><td><i>She is said <b>to be</b> rich.</i> / <i>It is said that she is rich.</i></td></tr>
<tr><td><i>He is believed to leave yesterday.</i></td><td><i>He is believed <b>to have left</b> yesterday.</i></td></tr></table>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'it is said that', es: 'se dice que', sounds: 'it is SÉD dat', ipa: 'ɪt ɪz ˈsɛd ðət', ex: 'It is said that the lake has no bottom.', exEs: 'Se dice que el lago no tiene fondo.', notes: '' },
      { en: 'be believed to', es: 'se cree que', sounds: 'bi bi-LÍIVD tu', ipa: 'bi bɪˈlivd tu', ex: 'He is believed to be in Brazil.', exEs: 'Se cree que está en Brasil.', notes: '' },
      { en: 'be expected to', es: 'se espera que', sounds: 'bi eks-PÉK-ted tu', ipa: 'bi ɪkˈspɛktəd tu', ex: 'Prices are expected to rise.', exEs: 'Se espera que los precios suban.', notes: '' },
      { en: 'be reported to', es: 'según informan', sounds: 'bi ri-PÓR-ted tu', ipa: 'bi rɪˈpɔrtəd tu', ex: 'Two people are reported to be injured.', exEs: 'Según informan, dos personas están heridas.', notes: '' },
      { en: 'estimate', es: 'estimar, calcular', sounds: 'ÉS-ti-meit', ipa: 'ˈɛstəˌmeɪt', ex: 'It is estimated that 500 people attended.', exEs: 'Se estima que asistieron 500 personas.', notes: 'Sustantivo: /ˈɛstəmət/.' },
      { en: 'consider', es: 'considerar', sounds: 'kon-SÍ-der', ipa: 'kənˈsɪdər', ex: 'She is considered the best player.', exEs: 'Se la considera la mejor jugadora.', notes: '' },
      { en: 'rumor', es: 'rumor', sounds: 'RÚU-mer', ipa: 'ˈrumər', ex: "It's just a rumor.", exEs: 'Solo es un rumor.', notes: 'Británico: rumour.' },
      { en: 'haunted', es: 'embrujado', sounds: 'JÓN-ted', ipa: 'ˈhɔntəd', ex: 'The house is said to be haunted.', exEs: 'Dicen que la casa está embrujada.', notes: '' },
      { en: 'escape', es: 'escapar', sounds: 'es-KÉIP', ipa: 'ɪˈskeɪp', ex: 'The prisoner is thought to have escaped.', exEs: 'Se cree que el preso escapó.', notes: '' },
      { en: 'injured', es: 'herido', sounds: 'ÍN-yerd', ipa: 'ˈɪndʒərd', ex: 'Nobody was injured.', exEs: 'Nadie resultó herido.', notes: '' },
      { en: 'witness', es: 'testigo', sounds: 'UÍT-nes', ipa: 'ˈwɪtnəs', ex: 'Witnesses say the car was red.', exEs: 'Los testigos dicen que el carro era rojo.', notes: '' },
      { en: 'allegedly', es: 'supuestamente', sounds: 'a-LÉ-yed-li', ipa: 'əˈlɛdʒədli', ex: 'He allegedly stole the money.', exEs: 'Supuestamente robó el dinero.', notes: 'Muy común en noticias.' }
    ] },
    { type: 'pron', title: '4. Ritmo de la pasiva impersonal', html: `<p><i>It is said that</i> se dice rápido y sin fuerza, salvo <b>SAID</b>: /ɪt ɪz ˈsɛd ðət/. <i>that</i> se reduce a /ðət/. En <i>is believed to have left</i>, la fuerza va en <b>LIEVED</b> y <b>LEFT</b>; <i>to have</i> suena /tə əv/.</p>`,
      items: [{ en: 'It is said that she speaks six languages.', ipa: 'ɪt ɪz ˈsɛd ðət ʃi ˈspiks ˈsɪks ˈlæŋɡwədʒəz' }, { en: 'He is believed to have left.', ipa: 'hi ɪz bɪˈlivd tə əv ˈlɛft' }, { en: 'allegedly', ipa: 'əˈlɛdʒədli' }, { en: 'haunted', ipa: 'ˈhɔntəd' }] },
    { type: 'secrets', items: [
      { t: 'Distancia periodística', d: 'Los periodistas usan "is said to", "is reported to" o "allegedly" para no afirmar algo que todavía no está probado.' },
      { t: 'Atajo de lectura', d: 'Si ves "is thought to have + participio", traduce mentalmente "se cree que + pasado": is thought to have died = se cree que murió.' },
      { t: 'No con todos los verbos', d: 'No se dice "She is told to be rich" con ese sentido. Usa los verbos de opinión o comunicación de la lista: say, believe, think, know, report, expect, consider.' }
    ] },
    { type: 'text', title: '5. Lectura: el misterio del faro', html: `<p><b>LOCAL NEWS — Puerto Claro (a fictional town)</b></p>
<p>The old lighthouse on Punta Gris is said to be the oldest building in the region. It is believed that it was built more than two hundred years ago, although no documents have been found.</p>
<p>For decades, the lighthouse has been considered haunted by local fishermen. Strange lights are reported to appear on foggy nights. Last week, a group of students allegedly recorded a voice inside the tower.</p>
<p>The town council is expected to restore the building next year. It is estimated that the work will cost around two million soles.</p>` },
    { type: 'dialogue', title: '6. Ejemplo real: comentando la noticia', lines: [
      { who: 'Tere', en: 'Did you read about the old lighthouse?', es: '¿Leíste lo del faro antiguo?' },
      { who: 'Hugo', en: "Yes! It's said to be haunted.", es: '¡Sí! Dicen que está embrujado.' },
      { who: 'Tere', en: 'Some students are reported to have recorded a voice inside.', es: 'Según informan, unos estudiantes grabaron una voz adentro.' },
      { who: 'Hugo', en: "Allegedly. It's probably just the wind.", es: 'Supuestamente. Seguro es solo el viento.' },
      { who: 'Tere', en: 'Well, the council is expected to restore it next year.', es: 'Bueno, se espera que el concejo lo restaure el próximo año.' },
      { who: 'Hugo', en: "Good. It's believed to be the oldest building in the region.", es: 'Qué bien. Se cree que es el edificio más antiguo de la región.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'She ___ to speak six languages.', options: ['is said', 'says', 'is saying'], answer: 0, explain: 'Sujeto + is said + to.' },
    { type: 'mc', q: 'It ___ that the thief escaped through the window.', options: ['is believed', 'believes', 'is believing'], answer: 0, explain: 'It is believed that…' },
    { type: 'mc', q: 'The prisoner is thought ___ last night.', options: ['to have escaped', 'to escape', 'escaped'], answer: 0, explain: 'Acción anterior → to have + participio.' },
    { type: 'fill', q: 'Prices are expected ___ rise next year.', answers: ['to'], explain: 'be expected to.' },
    { type: 'fill', q: 'It is ___ that 500 people attended. (se estima)', answers: ['estimated'], explain: 'It is estimated.' },
    { type: 'fill', q: 'He ___ stole the money. (supuestamente)', answers: ['allegedly'], explain: 'allegedly.' },
    { type: 'match', pairs: [['witness', 'testigo'], ['rumor', 'rumor'], ['haunted', 'embrujado'], ['injured', 'herido']], explain: 'Vocabulario.' },
    { type: 'mc', local: true, q: 'Según la noticia, ¿cuántos años tiene el faro?', options: ['Se cree que más de doscientos, pero no hay documentos.', 'Exactamente cien años.', 'Fue construido el año pasado.'], answer: 0, explain: '"It is believed that it was built more than two hundred years ago".' },
    { type: 'mc', local: true, q: '¿Qué se espera que haga el concejo?', options: ['Restaurar el edificio el próximo año.', 'Demoler el faro.', 'Venderlo a los pescadores.'], answer: 0, explain: '"is expected to restore the building next year".' },
    { type: 'fix', q: 'Corrige: "He is said that he is a genius."', answers: ['He is said to be a genius.', 'It is said that he is a genius.'], explain: 'Dos estructuras posibles, sin mezclar.' },
    { type: 'translate', dir: 'es-en', q: 'Se dice que la casa está embrujada.', answers: ['The house is said to be haunted', 'It is said that the house is haunted', "It's said that the house is haunted"], explain: 'is said to be / It is said that.' },
    { type: 'speak', say: 'The lighthouse is said to be the oldest building in the region.', es: 'Fuerza en SAID.' },
    { type: 'write', q: 'Escribe una noticia breve (3–4 oraciones) sobre un hecho misterioso inventado, usando al menos tres estructuras de pasiva impersonal.', model: "A rare white puma is reported to have been seen near Lake Azul. It is believed that the animal came down from the mountains because of the cold. Local farmers are said to be worried about their animals. Experts are expected to visit the area next week.", checklist: ['It is + participio + that', 'Sujeto + is + participio + to', 'Una con to have + participio'] }
  ],
  test: [
    { type: 'mc', q: 'The painting is believed ___ by a famous artist.', options: ['to have been painted', 'to paint', 'painted'], answer: 0, explain: 'Pasado + pasiva: to have been + participio.' },
    { type: 'mc', q: 'Two people ___ to be injured.', options: ['are reported', 'report', 'are reporting'], answer: 0, explain: 'are reported to.' },
    { type: 'mc', q: '"He is thought to be hiding in the mountains." Significa…', options: ['Se cree que se está escondiendo en las montañas.', 'Él cree que se esconderá.', 'Se escondió hace años.'], answer: 0, explain: 'to be + -ing = en progreso.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['It is known that the river floods every year.', 'It is known the river to flood every year.', 'The river is known that it floods every year.'], answer: 0, explain: 'It is known that…' },
    { type: 'listen', say: 'He is believed to have left the country.', options: ['He is believed to have left the country.', 'He believes he has left the country.', 'He is believed to leave the country.'], answer: 0, explain: 'to have left.' },
    { type: 'fill', q: 'She is ___ the best player on the team. (se la considera)', answers: ['considered'], explain: 'is considered.' },
    { type: 'fill', q: 'It is said ___ the lake has no bottom.', answers: ['that'], explain: 'It is said that.' },
    { type: 'fix', q: 'Corrige: "The castle is said to build in 1500."', answers: ['The castle is said to have been built in 1500.', 'It is said that the castle was built in 1500.'], explain: 'Pasado + pasiva.' },
    { type: 'translate', dir: 'es-en', q: 'Se espera que los precios suban.', answers: ['Prices are expected to rise', 'It is expected that prices will rise', "It's expected that prices will rise", 'Prices are expected to go up'], explain: 'are expected to.' },
    { type: 'order', words: ['is', 'said', 'She', 'to', 'be', 'very', 'rich'], answer: 'She is said to be very rich', explain: 'Sujeto + is said + to be.' }
  ],
  summary: {
    rules: ['It is said/believed/expected that + oración.', 'Sujeto + is said/believed + to + verbo.', 'Pasado: to have + participio; en progreso: to be + -ing.'],
    avoid: ['Mezclar las dos estructuras.', 'to + verbo para acciones pasadas.', 'Usar verbos que no sean de opinión o comunicación.'],
    remember: '"Se dice que…" = It is said that… / X is said to…'
  },
  sources: [
    { name: 'Wikipedia — English passive voice', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Raising (syntax)', url: 'https://en.wikipedia.org/wiki/Raising_(syntax)' }
  ],
  verification: 'It is said that… / He is said to… revisados con el artículo sobre la voz pasiva inglesa; el artículo sobre raising explica construcciones relacionadas (prices appear to be increasing, he is expected to help). Pueblo, faro y noticia ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
