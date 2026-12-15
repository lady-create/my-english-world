export default {
  id: 'A2-084',
  objective: 'Describir problemas de salud frecuentes (síntomas, dolores y pequeñas lesiones), pedir algo en la farmacia y entender las instrucciones de un medicamento.',
  learn: [
    'Síntomas: I have a headache / a sore throat / a fever / a cough / a cold / the flu.',
    'Dolor: My back hurts. / My feet hurt. / It hurts here.',
    'Lesiones (pasado): I cut my finger. / I twisted my ankle. / I burned my hand.',
    'Farmacia: Can you recommend something for…? — Take one tablet twice a day.'
  ],
  realLife: 'Para explicar cómo te sientes en el trabajo, avisar que estás enferma, comprar medicinas de venta libre y seguir las indicaciones del envase.',
  prereq: ['A2-043 Should for Advice', 'A2-005 Irregular Verbs I', 'A1-014 Once a Week, Twice a Month'],
  sections: [
    { type: 'grammar', title: '1. Decir qué te pasa', html: `
<table class="t"><tr><th>Estructura</th><th>Ejemplos</th></tr>
<tr><td><b>I have a / an…</b></td><td>headache (dolor de cabeza), stomachache (de estómago), toothache (de muelas), earache (de oído), sore throat (de garganta), fever (fiebre), cough (tos), cold (resfriado), rash (sarpullido)</td></tr>
<tr><td><b>I have the flu.</b></td><td>(gripe) — con <b>the</b></td></tr>
<tr><td><b>My … hurts / hurt.</b></td><td>My back <b>hurts</b>. My eyes <b>hurt</b>. (plural sin -s)</td></tr>
<tr><td><b>I feel…</b></td><td>sick (con náuseas / enfermo), dizzy (mareado), tired, weak (débil), better</td></tr></table>
<p><b>Desde cuándo</b> (Present Perfect de A2-031): <i>I've had a cough <b>for</b> three days.</i> (Tengo tos desde hace tres días.)</p>
<p>⚠️ No uses "pain" como en español para todo: ✓ <i>I have a headache</i> es más natural que <i>I have pain in my head</i>.</p>` },
    { type: 'grammar', title: '2. Lesiones, farmacia e instrucciones', html: `
<p><b>Pequeños accidentes</b> (pasado simple + <b>my</b>): <i>I <b>cut my</b> finger. I <b>twisted my</b> ankle. I <b>burned my</b> hand. I <b>fell</b> and <b>hit my</b> head.</i></p>
<div class="card inner"><p><b>En la farmacia</b></p>
<p>Can you recommend something <b>for</b> a sore throat?</p>
<p>Do I need a <b>prescription</b>? (receta médica)</p>
<p>Is it OK <b>for children</b>? Does it make you <b>sleepy</b>?</p></div>
<p><b>Instrucciones del envase:</b> <i>Take <b>one tablet twice a day</b>.</i> — <i>Take <b>with food</b>.</i> — <i><b>Do not take</b> more than 4 tablets in 24 hours.</i> — <i><b>Keep out of reach of children.</b></i></p>
<p><b>Consejos</b> (should, A2-043): <i>You <b>should</b> rest and drink a lot of water. You <b>shouldn't</b> go to work.</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'headache', es: 'dolor de cabeza', sounds: 'JÉD-eik', ipa: 'ˈhɛdˌeɪk', ex: 'I have a terrible headache.', exEs: 'Tengo un dolor de cabeza terrible.', notes: 'ache suena "eik".' },
      { en: 'sore throat', es: 'dolor de garganta', sounds: 'SÓR ZRÓUT', ipa: 'ˈsɔr ˈθroʊt', ex: 'I have a sore throat.', exEs: 'Me duele la garganta.', notes: 'th sorda.' },
      { en: 'fever', es: 'fiebre', sounds: 'FÍI-ver', ipa: 'ˈfivər', ex: 'She has a fever.', exEs: 'Ella tiene fiebre.', notes: '' },
      { en: 'cough', es: 'tos; toser', sounds: 'KÓF', ipa: 'ˈkɔf', ex: "I've had a cough for a week.", exEs: 'Tengo tos desde hace una semana.', notes: 'gh = f.' },
      { en: 'the flu', es: 'la gripe', sounds: 'de FLÚ', ipa: 'ðə ˈflu', ex: 'I think I have the flu.', exEs: 'Creo que tengo gripe.', notes: 'Con the.' },
      { en: 'hurt', es: 'doler; lastimar', sounds: 'JÉRT', ipa: 'ˈhɜrt', ex: 'My back hurts.', exEs: 'Me duele la espalda.', notes: 'Pasado: hurt.' },
      { en: 'dizzy', es: 'mareado', sounds: 'DÍ-zi', ipa: 'ˈdɪzi', ex: 'I feel dizzy.', exEs: 'Me siento mareada.', notes: '' },
      { en: 'twist your ankle', es: 'torcerse el tobillo', sounds: 'tuíst yor ÆN-kol', ipa: 'ˈtwɪst jər ˈæŋkl', ex: 'I twisted my ankle playing volleyball.', exEs: 'Me torcí el tobillo jugando vóley.', notes: '' },
      { en: 'prescription', es: 'receta médica', sounds: 'pri-SKRÍP-shon', ipa: 'prɪˈskrɪpʃn', ex: 'You need a prescription for this.', exEs: 'Necesita receta para esto.', notes: '' },
      { en: 'tablet', es: 'pastilla, tableta', sounds: 'TÆ-blit', ipa: 'ˈtæblət', ex: 'Take one tablet twice a day.', exEs: 'Tome una pastilla dos veces al día.', notes: 'También pill.' },
      { en: 'take a day off', es: 'tomarse el día libre', sounds: 'téik a déi ÓF', ipa: 'ˈteɪk ə ˈdeɪ ˈɔf', ex: "I'm sick. I need to take a day off.", exEs: 'Estoy enferma. Necesito tomarme el día.', notes: '' },
      { en: 'get better', es: 'mejorar(se)', sounds: 'guet BÉ-rer', ipa: 'ˈɡɛt ˈbɛtər', ex: 'Get better soon!', exEs: '¡Que te mejores pronto!', notes: 'También: Get well soon!' }
    ] },
    { type: 'pron', title: '4. -ache y -gh', html: `<p><b>-ache</b> se pronuncia /eɪk/: <i>headache</i> = "JÉD-eik". En <b>cough</b> /kɔf/ la <b>gh</b> suena como <b>f</b>.</p>`,
      items: [{ en: 'headache', ipa: 'ˈhɛdˌeɪk' }, { en: 'stomachache', ipa: 'ˈstʌməkˌeɪk' }, { en: 'cough', ipa: 'ˈkɔf' }, { en: 'I have a sore throat.', ipa: 'aɪ ˈhæv ə ˈsɔr ˈθroʊt' }] },
    { type: 'secrets', items: [
      { t: 'I feel sick', d: 'En inglés americano, "I feel sick" puede significar "me siento mal" o "tengo náuseas". "I\'m sick" = estoy enfermo.' },
      { t: 'Avisar en el trabajo', d: 'Mensaje modelo: "Hi Ana, I\'m sorry, but I have a fever and I can\'t come to work today. I\'ll keep you posted." (Te mantendré al tanto.)' },
      { t: 'Hurt sin "me"', d: '"Me duele la espalda" = My back hurts (no ✗ Me hurts the back). La parte del cuerpo es el sujeto.' },
      { t: 'Seguridad', d: 'Esta unidad es de idioma, no consejo médico. Ante síntomas fuertes o que no mejoran, consulta a un profesional de salud.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en la farmacia', lines: [
      { who: 'Pharmacist', en: 'Hi. How can I help you?', es: 'Hola. ¿En qué la puedo ayudar?' },
      { who: 'You', en: "I have a sore throat and a cough. Can you recommend something?", es: 'Me duele la garganta y tengo tos. ¿Me puede recomendar algo?' },
      { who: 'Pharmacist', en: 'How long have you had the cough?', es: '¿Desde hace cuánto tiene tos?' },
      { who: 'You', en: "For two days. I don't have a fever.", es: 'Desde hace dos días. No tengo fiebre.' },
      { who: 'Pharmacist', en: "OK. Try these lozenges. Take one every four hours. If it doesn't get better in a few days, see a doctor.", es: 'Bien. Pruebe estas pastillas para la garganta. Una cada cuatro horas. Si no mejora en unos días, vaya al médico.' },
      { who: 'You', en: 'Do I need a prescription?', es: '¿Necesito receta?' },
      { who: 'Pharmacist', en: 'No, you don\'t. Get better soon!', es: 'No. ¡Que se mejore pronto!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Me duele la cabeza":', options: ['I have a headache.', 'I have a head pain.', 'Me hurts the head.'], answer: 0, explain: 'headache.' },
    { type: 'mc', q: '"Tengo gripe":', options: ['I have flu the.', 'I have the flu.', 'I am flu.'], answer: 1, explain: 'the flu.' },
    { type: 'mc', q: 'My eyes ___ .', options: ['hurt', 'hurts'], answer: 0, explain: 'Plural: hurt.' },
    { type: 'fill', q: 'I ___ my ankle playing volleyball. (torcí)', answers: ['twisted'], explain: 'twist → twisted.' },
    { type: 'fill', q: 'Take one tablet ___ a day. (dos veces)', answers: ['twice'], explain: 'twice.' },
    { type: 'fill', q: 'I feel ___ . I need to sit down. (mareada)', answers: ['dizzy'], explain: 'dizzy.' },
    { type: 'match', pairs: [['sore throat', 'dolor de garganta'], ['fever', 'fiebre'], ['cough', 'tos'], ['prescription', 'receta médica']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "I have a cough since three days."', answers: ["I've had a cough for three days.", 'I have had a cough for three days.', "I've had a cough for three days"], explain: 'Present Perfect + for + periodo.' },
    { type: 'translate', dir: 'es-en', q: '¿Me puede recomendar algo para la tos?', answers: ['Can you recommend something for a cough?', 'Can you recommend something for my cough?', 'Could you recommend something for a cough?', 'Can you recommend something for cough?'], explain: 'recommend something for…' },
    { type: 'write', q: 'Escribe un mensaje a tu jefa o profesora avisando que estás enferma (3 oraciones).', model: "Hi Carla, I'm sorry, but I can't come today. I have a fever and a bad sore throat. I'll keep you posted.", checklist: ['Síntomas con have a / an', 'Disculpa o aviso claro', 'Cierre amable'] }
  ],
  test: [
    { type: 'mc', q: '"Keep out of reach of children" significa…', options: ['Mantener fuera del alcance de los niños.', 'Dar a los niños.', 'Solo para niños.'], answer: 0, explain: 'Instrucción de envase.' },
    { type: 'mc', q: '"I cut my finger" está en…', options: ['presente', 'pasado'], answer: 1, explain: 'cut-cut-cut; contexto pasado.' },
    { type: 'mc', q: '"Get better soon!" se dice…', options: ['a alguien enfermo', 'a alguien que se va de viaje'], answer: 0, explain: 'Que te mejores.' },
    { type: 'mc', q: 'La "gh" de cough suena…', options: ['/g/', '/f/', 'muda'], answer: 1, explain: '/kɔf/.' },
    { type: 'listen', say: "I've had a cough for three days.", options: ["I've had a cough for three days.", 'I had a cough three days ago.', "I've had a cold for three days."], answer: 0, explain: 'for three days.' },
    { type: 'fill', q: 'You ___ rest and drink a lot of water. (deberías)', answers: ['should'], explain: 'should.' },
    { type: 'fill', q: 'I have a terrible ___ . I ate too much. (dolor de estómago)', answers: ['stomachache', 'stomach ache'], explain: 'stomachache.' },
    { type: 'fix', q: 'Corrige: "Me hurts the back."', answers: ['My back hurts.', 'My back hurts'], explain: 'Parte del cuerpo como sujeto.' },
    { type: 'translate', dir: 'es-en', q: '¿Necesito receta?', answers: ['Do I need a prescription?', 'Do I need a prescription'], explain: 'prescription.' },
    { type: 'order', words: ['tablet', 'Take', 'twice', 'one', 'day', 'a'], answer: 'Take one tablet twice a day', explain: 'Instrucción.' }
  ],
  summary: {
    rules: ['I have a headache / sore throat / fever / cough; I have the flu.', 'My … hurts (singular) / hurt (plural).', 'Lesiones en pasado: I cut / twisted / burned my…', 'Farmacia: Can you recommend something for…? / Do I need a prescription?'],
    avoid: ['"Me hurts the back".', '"I have pain in my head" en lugar de headache.', 'Pronunciar -ache como "ache" español.'],
    remember: 'Parte del cuerpo + hurts.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — headache', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/headache' },
    { name: 'Oxford Learner\'s Dictionaries — hurt', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/hurt_1' }
  ],
  verification: 'Vocabulario de síntomas y lesiones, y patrón "My back hurts", revisados con el diccionario Oxford. Contenido lingüístico, no consejo médico. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
