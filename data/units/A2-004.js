export default {
  id: 'A2-004',
  objective: 'Escribir correctamente el pasado de los verbos regulares aplicando las reglas ortográficas de -ed: -e final, consonante + y, y duplicación de la consonante final.',
  learn: ['Verbos que terminan en -e: solo -d.', 'Consonante + y → -ied; vocal + y → -yed.', 'Duplicar la consonante final en sílaba tónica CVC (stop → stopped).', 'Diferencia EE. UU./RU.: traveled / travelled.'],
  realLife: 'Escribir mensajes, correos o tareas sin faltas: "studied" y no "studyed", "stopped" y no "stoped".',
  prereq: ['A2-003 How -ed Sounds'],
  sections: [
    { type: 'grammar', title: '1. Las cuatro reglas', html: `
<table><tr><th>Regla</th><th>Ejemplos</th></tr>
<tr><td><b>1. General:</b> + -ed</td><td>work → worked, open → opened</td></tr>
<tr><td><b>2. Termina en -e:</b> + -d</td><td>live → lived, dance → danced, like → liked</td></tr>
<tr><td><b>3. Consonante + y:</b> y → -ied<br>Vocal + y: + -ed normal</td><td>study → studied, try → tried, cry → cried<br>play → played, stay → stayed, enjoy → enjoyed</td></tr>
<tr><td><b>4. Una sílaba (o sílaba final tónica) que termina en consonante + vocal + consonante:</b> duplica la última consonante</td><td>stop → stopped, plan → planned, prefer → preferred</td></tr></table>
<p><b>No se duplican</b> w, x, y: show → showed, fix → fixed, play → played. Tampoco si la última sílaba no es tónica: <i>visit → visited</i>, <i>open → opened</i>.</p>` },
    { type: 'grammar', title: '2. Inglés americano y británico', html: `
<p>Con verbos de dos sílabas terminados en <b>-l</b> y acento en la primera, el inglés americano <b>no</b> duplica, el británico sí:</p>
<table><tr><th>🇺🇸 EE. UU.</th><th>🇬🇧 RU</th></tr>
<tr><td>traveled, canceled</td><td>travelled, cancelled</td></tr></table>
<p>En esta app usamos la ortografía americana; ambas son correctas en su variedad.</p>` },
    { type: 'vocab', title: '3. Verbos con cambios de ortografía', items: [
      { en: 'study → studied', es: 'estudiar → estudié', sounds: 'STÁ-did', ipa: 'ˈstʌdid', ex: 'I studied for the test.', exEs: 'Estudié para el examen.', notes: 'y → ied.' },
      { en: 'try → tried', es: 'intentar, probar → intenté', sounds: 'traid', ipa: 'traɪd', ex: 'She tried sushi.', exEs: 'Probó el sushi.', notes: 'y → ied.' },
      { en: 'stop → stopped', es: 'parar → paré', sounds: 'stapt', ipa: 'stɑpt', ex: 'The bus stopped.', exEs: 'El bus paró.', notes: 'Duplica la p.' },
      { en: 'plan → planned', es: 'planear → planeé', sounds: 'plænd', ipa: 'plænd', ex: 'We planned a trip.', exEs: 'Planeamos un viaje.', notes: 'Duplica la n.' },
      { en: 'stay → stayed', es: 'quedarse → me quedé', sounds: 'steid', ipa: 'steɪd', ex: 'I stayed at home.', exEs: 'Me quedé en casa.', notes: 'Vocal + y: sin cambio.' },
      { en: 'travel → traveled', es: 'viajar → viajé', sounds: 'TRÆ-veld', ipa: 'ˈtrævəld', ex: 'They traveled to Mexico.', exEs: 'Viajaron a México.', notes: 'RU: travelled.' },
      { en: 'arrive → arrived', es: 'llegar → llegué', sounds: 'a-RÁIVD', ipa: 'əˈraɪvd', ex: 'We arrived late.', exEs: 'Llegamos tarde.', notes: 'Termina en -e: solo -d.' }
    ] },
    { type: 'secrets', items: [
      { t: 'Por qué se duplica', d: 'Duplicar mantiene corta la vocal: stopped /ɑ/ vs. "stoped" se leería como /oʊ/ (como hoped). Por eso hope → hoped pero hop → hopped.' },
      { t: 'Las mismas reglas valen para -ing', d: 'stop → stopping, plan → planning (salvo con y: study → studying, sin cambio).' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'study → ___', answers: ['studied'], explain: 'Consonante + y → ied.' },
    { type: 'fill', q: 'stop → ___', answers: ['stopped'], explain: 'Duplica.' },
    { type: 'fill', q: 'like → ___', answers: ['liked'], explain: '-e → -d.' },
    { type: 'fill', q: 'enjoy → ___', answers: ['enjoyed'], explain: 'Vocal + y.' },
    { type: 'mc', q: 'fix →', options: ['fixxed', 'fixed'], answer: 1, explain: 'x no se duplica.' },
    { type: 'mc', q: 'Ortografía americana:', options: ['traveled', 'travelled'], answer: 0, explain: 'EE. UU.: una l.' },
    { type: 'fix', q: 'Corrige: "I studyed English."', answers: ['I studied English'], explain: 'studied.' }
  ],
  test: [
    { type: 'fill', q: 'try → ___', answers: ['tried'], explain: 'tried.' },
    { type: 'fill', q: 'plan → ___', answers: ['planned'], explain: 'planned.' },
    { type: 'fill', q: 'dance → ___', answers: ['danced'], explain: 'danced.' },
    { type: 'fill', q: 'stay → ___', answers: ['stayed'], explain: 'stayed.' },
    { type: 'fill', q: 'carry → ___', answers: ['carried'], explain: 'carried.' },
    { type: 'mc', q: 'visit →', options: ['visitted', 'visited'], answer: 1, explain: 'Sílaba final átona: no se duplica.' },
    { type: 'mc', q: 'show →', options: ['showwed', 'showed'], answer: 1, explain: 'w no se duplica.' },
    { type: 'mc', q: 'prefer →', options: ['prefered', 'preferred'], answer: 1, explain: 'Acento en -fer: duplica.' },
    { type: 'fix', q: 'Corrige: "The car stoped."', answers: ['The car stopped'], explain: 'stopped.' },
    { type: 'fix', q: 'Corrige: "We arriveed at nine."', answers: ['We arrived at nine'], explain: 'arrive + d.' }
  ],
  summary: { rules: ['-e → +d.', 'Consonante + y → -ied.', 'CVC tónica → duplica.', 'No duplicar w, x, y.'], avoid: ['studyed, stoped, visitted.'], remember: 'EE. UU.: traveled; RU: travelled.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Reglas ortográficas estándar del inglés; la página de ortografía de Cambridge no pudo consultarse en esta sesión, así que no se cita. Pendiente de contraste con una gramática de referencia. Transcripciones según la clave de Oxford.'
};
