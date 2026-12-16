export default {
  id: 'B2-056',
  objective: 'Elegir el intensificador correcto según el tipo de adjetivo: very/extremely con adjetivos graduables, absolutely/totally con adjetivos extremos, y really con ambos.',
  learn: [
    'Adjetivos graduables (cold, tired, good) → very, extremely, really, so, incredibly: It\'s very cold.',
    'Adjetivos extremos o no graduables (freezing, exhausted, amazing, perfect) → absolutely, totally, completely, really: It\'s absolutely freezing.',
    'No se dice "very freezing" ni "absolutely cold" en el uso estándar.',
    'Otros intensificadores útiles: a bit / slightly (suaviza), fairly / pretty (medio), highly + adjetivos como likely, recommended.'
  ],
  realLife: 'Para describir experiencias con más fuerza y precisión, y sonar natural al hablar de comida, viajes, cansancio o emociones.',
  prereq: ['B2-054 So... That / Such... That', 'B2-055 Emphatic Do', 'B1-078 Adjective + Noun Collocations'],
  sections: [
    { type: 'grammar', title: '1. Graduables vs. extremos', html: `
<table class="t"><tr><th>Graduable (+ very, extremely)</th><th>Extremo (+ absolutely, totally)</th></tr>
<tr><td><i>very cold</i></td><td><i>absolutely freezing</i></td></tr>
<tr><td><i>very hot</i></td><td><i>absolutely boiling</i></td></tr>
<tr><td><i>very tired</i></td><td><i>absolutely exhausted</i></td></tr>
<tr><td><i>very good</i></td><td><i>absolutely amazing / fantastic</i></td></tr>
<tr><td><i>very bad</i></td><td><i>absolutely terrible / awful</i></td></tr>
<tr><td><i>very big</i></td><td><i>absolutely huge / enormous</i></td></tr>
<tr><td><i>very small</i></td><td><i>absolutely tiny</i></td></tr>
<tr><td><i>very hungry</i></td><td><i>absolutely starving</i></td></tr>
<tr><td><i>very surprised</i></td><td><i>absolutely astonished</i></td></tr></table>
<div class="card inner"><p>Un adjetivo extremo ya contiene la idea de «muy»: <i>freezing</i> = <i>very cold</i>. Por eso no se gradúa con <i>very</i>. <b>really</b> funciona con los dos tipos: <i>really cold</i> · <i>really freezing</i>.</p></div>` },
    { type: 'grammar', title: '2. Más intensificadores y combinaciones', html: `
<table class="t"><tr><th>Intensificador</th><th>Fuerza</th><th>Ejemplo</th></tr>
<tr><td>a bit / slightly</td><td>poco</td><td><i>It's <b>a bit</b> expensive.</i> (suena más suave que <i>expensive</i>)</td></tr>
<tr><td>fairly / pretty</td><td>medio</td><td><i>The test was <b>pretty</b> easy.</i></td></tr>
<tr><td>very / really / so</td><td>alto</td><td><i>I'm <b>so</b> happy for you!</i></td></tr>
<tr><td>extremely / incredibly</td><td>muy alto</td><td><i>It was <b>incredibly</b> difficult.</i></td></tr>
<tr><td>completely / totally</td><td>total</td><td><i>You're <b>totally</b> right. · I <b>completely</b> forgot.</i></td></tr></table>
<table class="t"><tr><th>Combinaciones fijas (colocaciones)</th></tr>
<tr><td><i><b>highly</b> recommended · <b>highly</b> unlikely · <b>deeply</b> sorry · <b>bitterly</b> disappointed · <b>fully</b> aware · <b>wide</b> awake · <b>fast</b> asleep</i></td></tr></table>
<div class="card inner"><p><i>a bit</i> no se usa con adjetivos positivos de forma natural: se dice <i>a bit expensive</i>, <i>a bit tired</i>, pero no <i>a bit beautiful</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'freezing', es: 'helado, congelado', sounds: 'FRÍI-zing', ipa: 'ˈfrizɪŋ', ex: "It's absolutely freezing outside.", exEs: 'Hace un frío terrible afuera.', notes: '= very cold.' },
      { en: 'boiling', es: 'hirviendo, muy caluroso', sounds: 'BÓI-ling', ipa: 'ˈbɔɪlɪŋ', ex: "It's boiling in here!", exEs: '¡Hace un calor tremendo aquí!', notes: '= very hot.' },
      { en: 'starving', es: 'muerto de hambre', sounds: 'STÁR-ving', ipa: 'ˈstɑrvɪŋ', ex: "I'm absolutely starving.", exEs: 'Me muero de hambre.', notes: '= very hungry.' },
      { en: 'astonished', es: 'asombrado', sounds: 'as-TÓ-nisht', ipa: 'əˈstɑnɪʃt', ex: 'We were absolutely astonished.', exEs: 'Estábamos asombradísimos.', notes: '' },
      { en: 'tiny', es: 'diminuto', sounds: 'TÁI-ni', ipa: 'ˈtaɪni', ex: 'The room was absolutely tiny.', exEs: 'La habitación era diminuta.', notes: '' },
      { en: 'huge', es: 'enorme', sounds: 'JIÚUCH', ipa: 'ˈhjudʒ', ex: 'Their house is huge.', exEs: 'Su casa es enorme.', notes: '' },
      { en: 'awful', es: 'horrible', sounds: 'Ó-fel', ipa: 'ˈɔfəl', ex: 'The weather was awful.', exEs: 'El clima fue horrible.', notes: '' },
      { en: 'incredibly', es: 'increíblemente', sounds: 'in-KRÉ-di-bli', ipa: 'ɪnˈkrɛdəbli', ex: 'It was incredibly difficult.', exEs: 'Fue increíblemente difícil.', notes: '' },
      { en: 'highly recommended', es: 'muy recomendado', sounds: 'JÁI-li re-ko-MÉN-did', ipa: 'ˈhaɪli ˌrɛkəˈmɛndɪd', ex: 'This book is highly recommended.', exEs: 'Este libro es muy recomendado.', notes: '' },
      { en: 'bitterly disappointed', es: 'profundamente decepcionado', sounds: 'BÍ-ter-li di-sa-PÓIN-tid', ipa: 'ˈbɪtərli ˌdɪsəˈpɔɪntɪd', ex: 'The fans were bitterly disappointed.', exEs: 'Los fans estaban profundamente decepcionados.', notes: '' },
      { en: 'wide awake', es: 'completamente despierto', sounds: 'UÁID a-UÉIK', ipa: 'ˈwaɪd əˈweɪk', ex: "It's 3 a.m. and I'm wide awake.", exEs: 'Son las 3 a. m. y estoy completamente despierto.', notes: '' },
      { en: 'fast asleep', es: 'profundamente dormido', sounds: 'FAST a-SLÍIP', ipa: 'ˈfæst əˈslip', ex: 'The baby is fast asleep.', exEs: 'El bebé está profundamente dormido.', notes: '' }
    ] },
    { type: 'pron', title: '4. Alargar para enfatizar', html: `<p>Al hablar, el intensificador lleva el acento y a veces se alarga para dar emoción: <i>It was <b>ABsolutely</b> amazing!</i> · <i>I'm <b>SOOO</b> tired.</i> <i>absolutely</i> tiene dos acentuaciones correctas: «AB-so-luut-li» y «ab-so-LÚUT-li»; al enfatizar se oye mucho la segunda.</p>`,
      items: [{ en: "It's absolutely freezing.", ipa: 'ɪts ˌæbsəˈlutli ˈfrizɪŋ' }, { en: "I'm really starving.", ipa: 'aɪm ˈrɪli ˈstɑrvɪŋ' }, { en: 'incredibly', ipa: 'ɪnˈkrɛdəbli' }, { en: 'astonished', ipa: 'əˈstɑnɪʃt' }] },
    { type: 'secrets', items: [
      { t: 'El truco del «really»', d: 'Si dudas si un adjetivo es graduable o extremo, usa really: funciona con los dos (really good, really amazing). Es la opción más segura al hablar.' },
      { t: 'Pretty no es «bonito» aquí', d: 'Antes de un adjetivo, pretty significa «bastante»: "pretty good" = bastante bueno. Es muy común en inglés hablado.' },
      { t: 'Menos es más en escritura formal', d: 'En ensayos e informes, evita so y really; prefiere extremely, highly, considerably o simplemente un adjetivo más preciso.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: de vuelta de las vacaciones', lines: [
      { who: 'Lucía', en: "Welcome back! How was the trip?", es: '¡Bienvenida! ¿Qué tal el viaje?' },
      { who: 'Martina', en: "Absolutely amazing, but I'm completely exhausted.", es: 'Increíble, pero estoy agotadísima.' },
      { who: 'Lucía', en: "Was the weather good?", es: '¿Hizo buen clima?' },
      { who: 'Martina', en: "It was really hot during the day and absolutely freezing at night.", es: 'Hacía mucho calor de día y un frío terrible de noche.' },
      { who: 'Lucía', en: "And the hotel?", es: '¿Y el hotel?' },
      { who: 'Martina', en: "The room was tiny, but the food was incredibly good. Highly recommended!", es: 'La habitación era diminuta, pero la comida era increíblemente buena. ¡Muy recomendable!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "It's ___ freezing outside.", options: ['absolutely', 'very', 'a bit'], answer: 0, explain: 'freezing es extremo.' },
    { type: 'mc', q: "I'm ___ tired after the trip.", options: ['very', 'absolutely', 'completely'], answer: 0, explain: 'tired es graduable.' },
    { type: 'mc', q: '¿Qué intensificador funciona con adjetivos graduables Y extremos?', options: ['really', 'very', 'absolutely'], answer: 0, explain: 'really.' },
    { type: 'mc', q: 'This restaurant is ___ recommended.', options: ['highly', 'widely awake', 'fast'], answer: 0, explain: 'highly recommended.' },
    { type: 'fill', q: "It's 3 a.m. and I'm ___ awake.", answers: ['wide'], explain: 'wide awake.' },
    { type: 'fill', q: 'The baby is ___ asleep.', answers: ['fast', 'sound'], explain: 'fast asleep.' },
    { type: 'match', pairs: [['very cold', 'freezing'], ['very hungry', 'starving'], ['very small', 'tiny'], ['very big', 'huge']], explain: 'Graduable → extremo.' },
    { type: 'fix', q: 'Corrige: "The film was very amazing."', answers: ['The film was absolutely amazing.', 'The film was really amazing.', 'The film was very good.'], explain: 'amazing es extremo.' },
    { type: 'translate', dir: 'es-en', q: 'Me muero de hambre.', answers: ["I'm starving", 'I am starving', "I'm absolutely starving", "I'm really starving", 'I am absolutely starving'], explain: 'starving.' },
    { type: 'speak', say: "It was absolutely amazing, but I'm completely exhausted.", es: 'Enfatiza absolutely y completely.' },
    { type: 'write', q: 'Describe un viaje, restaurante o evento (3–4 oraciones) usando dos adjetivos graduables con very/extremely y dos extremos con absolutely/totally.', model: "Last summer we visited a small village in the mountains. The views were absolutely breathtaking, and the people were very friendly. However, the nights were absolutely freezing and the beds were extremely hard. Still, it was a really good trip.", checklist: ['very / extremely + graduable', 'absolutely / totally + extremo', 'really', 'Sin "very amazing"'] }
  ],
  test: [
    { type: 'mc', q: 'The room was ___ tiny.', options: ['absolutely', 'very', 'fairly'], answer: 0, explain: 'tiny es extremo.' },
    { type: 'mc', q: 'The exam was ___ difficult.', options: ['extremely', 'absolutely', 'completely'], answer: 0, explain: 'difficult es graduable.' },
    { type: 'mc', q: '¿Cuál es incorrecta en inglés estándar?', options: ['very exhausted', 'really exhausted', 'absolutely exhausted'], answer: 0, explain: 'exhausted es extremo.' },
    { type: 'mc', q: '"The test was pretty easy" significa…', options: ['Bastante fácil.', 'Bonito y fácil.', 'Nada fácil.'], answer: 0, explain: 'pretty = bastante.' },
    { type: 'listen', say: "It's absolutely boiling in here.", options: ["It's absolutely boiling in here.", "It's absolutely freezing in here.", "It's a bit cold in here."], answer: 0, explain: 'boiling = muy caluroso.' },
    { type: 'fill', q: 'The fans were ___ disappointed. (profundamente)', answers: ['bitterly', 'deeply', 'really', 'extremely'], explain: 'bitterly disappointed.' },
    { type: 'fill', q: "You're ___ right. I agree 100%.", answers: ['totally', 'absolutely', 'completely', 'so', 'quite'], explain: 'totally right.' },
    { type: 'fix', q: 'Corrige: "I\'m absolutely hungry."', answers: ["I'm absolutely starving.", "I'm very hungry.", "I'm really hungry.", 'I am absolutely starving.', 'I am very hungry.'], explain: 'hungry es graduable.' },
    { type: 'translate', dir: 'es-en', q: 'Hace un frío terrible afuera.', answers: ["It's absolutely freezing outside", 'It is absolutely freezing outside', "It's freezing outside", "It's really freezing outside", "It's extremely cold outside", "It's very cold outside"], explain: 'freezing.' },
    { type: 'order', words: ['was', 'The', 'food', 'incredibly', 'good'], answer: 'The food was incredibly good', explain: 'Intensificador + adjetivo.' }
  ],
  summary: {
    rules: ['Graduables: very, extremely, so, incredibly.', 'Extremos: absolutely, totally, completely.', 'really sirve con los dos.'],
    avoid: ['very amazing, very freezing.', 'absolutely cold, absolutely hungry.', 'Abusar de so/really en textos formales.'],
    remember: 'very cold → absolutely freezing.'
  },
  sources: [
    { name: 'Wikipedia — Intensifier', url: 'https://en.wikipedia.org/wiki/Intensifier' }
  ],
  verification: 'Concepto de intensificador y ejemplos very, really, so, extremely revisados con el artículo Intensifier. La distinción entre adjetivos graduables y extremos, el uso de absolutely y las colocaciones (highly recommended, wide awake, fast asleep) siguen gramáticas de aprendizaje y no aparecen en esa fuente. Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
