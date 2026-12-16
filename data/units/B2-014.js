export default {
  id: 'B2-014',
  objective: 'Usar have + objeto + participio para decir que otra persona hace un servicio para ti, y también para hablar de cosas malas que te pasan.',
  learn: [
    'Servicio: have + objeto + participio: I had my hair cut. (me corté el pelo en la peluquería; no lo hice yo).',
    'Funciona en todos los tiempos: I\'m having my car repaired. I\'ll have the kitchen painted.',
    'Experiencia negativa: She had her phone stolen. (le robaron el teléfono).',
    '¡Orden importante! I had my hair cut (alguien me lo cortó) ≠ I had cut my hair (yo mismo, past perfect).'
  ],
  realLife: 'Para hablar de peluquería, mecánico, reparaciones en casa, trámites y servicios en general.',
  prereq: ['B2-013 The Get Passive', 'B1-031 Passive: Present', 'B1-032 Passive: Past'],
  sections: [
    { type: 'grammar', title: '1. La estructura causativa', html: `
<table class="t"><tr><th>Sujeto</th><th>have (cualquier tiempo)</th><th>objeto</th><th>participio</th></tr>
<tr><td><i>I</i></td><td><i>had</i></td><td><i>my hair</i></td><td><i>cut</i>.</td></tr>
<tr><td><i>We</i></td><td><i>are having</i></td><td><i>the house</i></td><td><i>painted</i>.</td></tr>
<tr><td><i>She</i></td><td><i>will have</i></td><td><i>her eyes</i></td><td><i>tested</i>.</td></tr>
<tr><td><i>They</i></td><td><i>have just had</i></td><td><i>solar panels</i></td><td><i>installed</i>.</td></tr></table>
<div class="card inner"><p>Preguntas y negativos con <b>do/did</b>: <i>Where <b>do</b> you <b>have</b> your nails done? I <b>didn't have</b> the car washed.</i></p>
<p>Puedes añadir quién lo hizo con <b>by</b>: <i>I had my suit made <b>by a tailor</b>.</i></p></div>` },
    { type: 'grammar', title: '2. Compara y evita errores', html: `
<table class="t"><tr><th>Frase</th><th>¿Quién lo hace?</th></tr>
<tr><td><i>I cut my hair.</i></td><td>Yo mismo.</td></tr>
<tr><td><i>I had my hair cut.</i></td><td>Un peluquero.</td></tr>
<tr><td><i>I had cut my hair.</i></td><td>Yo mismo, antes de otro momento (past perfect).</td></tr>
<tr><td><i>He had his wallet stolen.</i></td><td>Un ladrón (experiencia negativa, no un servicio).</td></tr></table>
<div class="card inner"><p>En español decimos "me corté el pelo" aunque lo haga otra persona. En inglés, <i>I cut my hair</i> sugiere que lo hiciste tú. ¡Usa <b>had … cut</b>!</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de servicios', items: [
      { en: 'have your hair cut', es: 'cortarse el pelo (en la peluquería)', sounds: 'jav yor JÉR kat', ipa: 'ˈhæv jər ˈhɛr ˌkʌt', ex: 'I have my hair cut every month.', exEs: 'Me corto el pelo cada mes.', notes: '' },
      { en: 'repair', es: 'reparar', sounds: 'ri-PÉR', ipa: 'rɪˈpɛr', ex: "We're having the roof repaired.", exEs: 'Nos están reparando el techo.', notes: '' },
      { en: 'service (a car)', es: 'hacer mantenimiento (a un carro)', sounds: 'SÉR-vis', ipa: 'ˈsərvəs', ex: 'I had my car serviced.', exEs: 'Llevé mi carro a mantenimiento.', notes: '' },
      { en: 'deliver', es: 'entregar, repartir', sounds: 'di-LÍ-ver', ipa: 'dɪˈlɪvər', ex: 'We had the sofa delivered.', exEs: 'Nos trajeron el sofá a domicilio.', notes: '' },
      { en: 'install', es: 'instalar', sounds: 'in-STÓL', ipa: 'ɪnˈstɔl', ex: 'They had internet installed.', exEs: 'Les instalaron internet.', notes: '' },
      { en: 'test (eyes)', es: 'revisar/examinar (la vista)', sounds: 'TÉST', ipa: 'ˈtɛst', ex: 'You should have your eyes tested.', exEs: 'Deberías hacerte revisar la vista.', notes: '' },
      { en: 'dry-clean', es: 'lavar en seco', sounds: 'drai-KLÍIN', ipa: 'ˈdraɪ ˌklin', ex: 'I had my suit dry-cleaned.', exEs: 'Mandé mi terno a lavar en seco.', notes: '' },
      { en: 'tailor', es: 'sastre', sounds: 'TÉI-ler', ipa: 'ˈteɪlər', ex: 'I had the dress made by a tailor.', exEs: 'Me hizo el vestido un sastre.', notes: '' },
      { en: 'nails', es: 'uñas', sounds: 'NÉILZ', ipa: 'ˈneɪlz', ex: 'She has her nails done on Fridays.', exEs: 'Se hace las uñas los viernes.', notes: '' },
      { en: 'fix', es: 'arreglar', sounds: 'FÍKS', ipa: 'ˈfɪks', ex: 'I need to have my phone screen fixed.', exEs: 'Tengo que hacer arreglar la pantalla del celular.', notes: '' },
      { en: 'paint', es: 'pintar', sounds: 'PÉINT', ipa: 'ˈpeɪnt', ex: "We're having the kitchen painted.", exEs: 'Nos están pintando la cocina.', notes: '' },
      { en: 'check', es: 'revisar', sounds: 'CHÉK', ipa: 'ˈtʃɛk', ex: 'Have your tires checked before the trip.', exEs: 'Haz revisar las llantas antes del viaje.', notes: '' }
    ] },
    { type: 'pron', title: '4. Participios con -ed', html: `<p>Recuerda las tres pronunciaciones de <b>-ed</b>: /t/ en <i>fixed</i> /ˈfɪkst/ y <i>checked</i> /ˈtʃɛkt/; /d/ en <i>repaired</i> /rɪˈpɛrd/ y <i>delivered</i> /dɪˈlɪvərd/; /əd/ en <i>painted</i> /ˈpeɪntəd/ y <i>tested</i> /ˈtɛstəd/.</p>`,
      items: [{ en: 'I had my phone fixed.', ipa: 'aɪ ˈhæd maɪ ˈfoʊn ˈfɪkst' }, { en: "We're having the kitchen painted.", ipa: 'wɪr ˈhævɪŋ ðə ˈkɪtʃən ˈpeɪntəd' }, { en: 'She had her car repaired.', ipa: 'ʃi ˈhæd hər ˈkɑr rɪˈpɛrd' }, { en: 'tailor', ipa: 'ˈteɪlər' }] },
    { type: 'secrets', items: [
      { t: 'Un error muy hispano', d: '"I cut my hair yesterday" suele hacer que el nativo imagine que usaste tijeras frente al espejo. Si fuiste a la peluquería, di "I had my hair cut" o "I got a haircut".' },
      { t: 'Atajo coloquial', d: 'Para el pelo, los nativos dicen muchísimo "I got a haircut" o "I got my hair done" (peinado, tinte…).' },
      { t: 'have something stolen', d: 'La misma estructura sirve para desgracias: "He had his car broken into" (le forzaron el carro). Aquí no hay servicio; solo indica que te pasó a ti.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: arreglos antes de la mudanza', lines: [
      { who: 'Gabi', en: "You look different! Did you have your hair cut?", es: '¡Te ves diferente! ¿Te cortaste el pelo?' },
      { who: 'Rocío', en: "Yes, and I had it colored too. Busy week!", es: 'Sí, y también me lo pinté. ¡Semana ocupada!' },
      { who: 'Gabi', en: "How's the new apartment?", es: '¿Qué tal el nuevo departamento?' },
      { who: 'Rocío', en: "We're having the walls painted this week, and the internet is being installed tomorrow.", es: 'Esta semana nos están pintando las paredes, y mañana nos instalan internet.' },
      { who: 'Gabi', en: "And the furniture?", es: '¿Y los muebles?' },
      { who: 'Rocío', en: "We're having it delivered on Saturday. Oh, and I had my bike stolen from the old building, so I need a new one!", es: 'Nos los traen el sábado. ¡Ah, y me robaron la bici en el edificio antiguo, así que necesito una nueva!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Fui a la peluquería: "I ___ yesterday."', options: ['had my hair cut', 'cut my hair', 'had cut my hair'], answer: 0, explain: 'Servicio → have + objeto + participio.' },
    { type: 'mc', q: "We're having the kitchen ___ .", options: ['painted', 'paint', 'painting'], answer: 0, explain: 'Participio.' },
    { type: 'mc', q: '"She had her phone stolen." Significa…', options: ['Le robaron el teléfono.', 'Ella robó un teléfono.', 'Ella había robado el teléfono.'], answer: 0, explain: 'Experiencia negativa.' },
    { type: 'fill', q: 'You should have your eyes ___ . (test)', answers: ['tested'], explain: 'tested.' },
    { type: 'fill', q: 'Where ___ you have your nails done?', answers: ['do'], explain: 'Pregunta con do.' },
    { type: 'fill', q: 'I had the dress made by a ___ . (sastre)', answers: ['tailor'], explain: 'tailor.' },
    { type: 'match', pairs: [['deliver', 'entregar a domicilio'], ['install', 'instalar'], ['repair', 'reparar'], ['dry-clean', 'lavar en seco']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I had repaired my car at the garage yesterday." (lo hizo el mecánico)', answers: ['I had my car repaired at the garage yesterday.'], explain: 'have + objeto + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Llevé mi carro a mantenimiento la semana pasada.', answers: ['I had my car serviced last week', 'I got my car serviced last week'], explain: 'had … serviced.' },
    { type: 'speak', say: 'I need to have my phone screen fixed.', es: '"fikst".' },
    { type: 'write', q: 'Escribe 4 oraciones sobre servicios que usas o usaste: uno en presente simple, uno en pasado, uno en futuro y uno en presente continuo.', model: "I have my hair cut every six weeks. Last month I had my laptop repaired. Next year we'll have the bathroom renovated. Right now I'm having my old photos printed.", checklist: ['have + objeto + participio', 'Cuatro tiempos distintos', 'Objeto entre have y el participio'] }
  ],
  test: [
    { type: 'mc', q: 'They have just had solar panels ___ .', options: ['installed', 'install', 'to install'], answer: 0, explain: 'Participio.' },
    { type: 'mc', q: '¿Quién hizo el trabajo en "I cut my hair"?', options: ['Yo mismo', 'Un peluquero'], answer: 0, explain: 'Sin have → tú mismo.' },
    { type: 'mc', q: '___ you have the sofa delivered?', options: ['Did', 'Had', 'Were'], answer: 0, explain: 'Pregunta con did.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I'll have the windows cleaned tomorrow.", "I'll have cleaned the windows tomorrow by a company.", "I'll have the windows clean tomorrow by a company."], answer: 0, explain: 'have + objeto + participio.' },
    { type: 'listen', say: 'I had my car serviced.', options: ['I had my car serviced.', 'I serviced my car.', 'I have my car serviced.'], answer: 0, explain: 'had … serviced.' },
    { type: 'fill', q: 'Have your tires ___ before the trip. (check)', answers: ['checked'], explain: 'checked.' },
    { type: 'fill', q: 'He had his wallet ___ on the bus. (steal)', answers: ['stolen'], explain: 'stolen.' },
    { type: 'fix', q: 'Corrige: "I had cut my hair at the hairdresser\'s."', answers: ["I had my hair cut at the hairdresser's."], explain: 'Objeto antes del participio.' },
    { type: 'translate', dir: 'es-en', q: 'Nos están pintando la casa.', answers: ["We're having the house painted", 'We are having the house painted', "We're having our house painted", 'We are having our house painted'], explain: 'Presente continuo + causativo.' },
    { type: 'order', words: ['had', 'my', 'I', 'cut', 'hair'], answer: 'I had my hair cut', explain: 'have + objeto + participio.' }
  ],
  summary: {
    rules: ['have + objeto + participio = alguien lo hace por ti.', 'Funciona en todos los tiempos.', 'También para desgracias: had my bike stolen.'],
    avoid: ['"I cut my hair" cuando fue el peluquero.', 'Poner el participio antes del objeto.', 'Infinitivo en vez de participio.'],
    remember: 'I had my hair cut = me lo cortaron.'
  },
  sources: [
    { name: 'Wikipedia — English passive voice (have + object + participle)', url: 'https://en.wikipedia.org/wiki/English_passive_voice' },
    { name: 'Wikipedia — Causative', url: 'https://en.wikipedia.org/wiki/Causative' }
  ],
  verification: 'have + objeto + participio (incluido el uso de experiencia negativa, "had her car stolen") revisado con el artículo sobre la voz pasiva inglesa; concepto general de causativo según el artículo correspondiente. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
