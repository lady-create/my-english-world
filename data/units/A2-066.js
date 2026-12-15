export default {
  id: 'A2-066',
  objective: 'Usar el verbo con -ing después de una preposición: good at cooking, interested in learning, thanks for coming, before leaving, without saying.',
  learn: [
    'Regla de oro: después de una preposición, el verbo va con -ing.',
    'Adjetivo + preposición + -ing: good at, bad at, interested in, tired of, afraid of, excited about.',
    'Before / after / without / instead of + -ing.',
    'Error típico: ✗ I\'m good at cook → ✓ I\'m good at cooking.'
  ],
  realLife: 'Para hablar de habilidades e intereses en entrevistas y presentaciones ("I\'m good at organizing events"), agradecer ("Thanks for helping me") y dar instrucciones ("Wash your hands before eating").',
  prereq: ['A2-062 Verbs + -ing', 'A1-016 Like, Love, Hate + -ing'],
  sections: [
    { type: 'grammar', title: '1. Preposición + -ing', html: `
<p>En español decimos "antes <b>de salir</b>", "gracias <b>por venir</b>" (preposición + infinitivo). En inglés, después de una preposición el verbo lleva <b>-ing</b>:</p>
<table class="t"><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>Gracias por venir.</td><td>Thanks <b>for coming</b>.</td></tr>
<tr><td>Antes de salir, apaga la luz.</td><td><b>Before leaving</b>, turn off the light.</td></tr>
<tr><td>Después de comer, dormí una siesta.</td><td><b>After eating</b>, I took a nap.</td></tr>
<tr><td>Se fue sin decir adiós.</td><td>She left <b>without saying</b> goodbye.</td></tr>
<tr><td>En vez de manejar, camino.</td><td><b>Instead of driving</b>, I walk.</td></tr></table>
<p>❌ <i>Thanks for come.</i> ❌ <i>before to leave</i> ❌ <i>without say</i></p>` },
    { type: 'grammar', title: '2. Adjetivo + preposición + -ing', html: `
<p>Muchas expresiones de habilidad, interés y sentimiento llevan una preposición fija:</p>
<table class="t"><tr><th>Expresión</th><th>Ejemplo</th></tr>
<tr><td><b>good at</b> / <b>bad at</b></td><td>I'm good at <b>drawing</b> but bad at <b>singing</b>.</td></tr>
<tr><td><b>interested in</b></td><td>She's interested in <b>learning</b> Japanese.</td></tr>
<tr><td><b>tired of</b></td><td>I'm tired of <b>waiting</b>.</td></tr>
<tr><td><b>afraid of</b></td><td>He's afraid of <b>flying</b>.</td></tr>
<tr><td><b>excited about</b></td><td>We're excited about <b>going</b> to Cusco.</td></tr>
<tr><td><b>worried about</b></td><td>I'm worried about <b>losing</b> my job.</td></tr></table>
<div class="card inner"><p>💡 Con sustantivos funciona igual: <i>I'm good at <b>math</b>.</i> El -ing solo aparece cuando lo que sigue es un verbo.</p></div>
<p><b>How about / What about + -ing</b> para sugerir: <i>How about <b>going</b> to the movies?</i></p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'good at', es: 'bueno en, hábil para', sounds: 'GÚD at', ipa: 'ˈɡʊd ət', ex: "I'm good at organizing events.", exEs: 'Soy buena organizando eventos.', notes: '' },
      { en: 'bad at', es: 'malo en, torpe para', sounds: 'BÆD at', ipa: 'ˈbæd ət', ex: "I'm bad at remembering names.", exEs: 'Soy mala para recordar nombres.', notes: '' },
      { en: 'interested in', es: 'interesado en', sounds: 'ÍN-tres-tid in', ipa: 'ˈɪntrəstəd ɪn', ex: "She's interested in studying abroad.", exEs: 'Le interesa estudiar en el extranjero.', notes: '' },
      { en: 'tired of', es: 'cansado de, harto de', sounds: 'TÁIRD ov', ipa: 'ˈtaɪərd əv', ex: "I'm tired of eating fast food.", exEs: 'Estoy harta de comer comida rápida.', notes: '' },
      { en: 'afraid of', es: 'con miedo a', sounds: 'a-FRÉID ov', ipa: 'əˈfreɪd əv', ex: "He's afraid of speaking in public.", exEs: 'Le da miedo hablar en público.', notes: '' },
      { en: 'excited about', es: 'emocionado por', sounds: 'ek-SÁI-tid a-BÁUT', ipa: 'ɪkˈsaɪtəd əˈbaʊt', ex: "We're excited about moving.", exEs: 'Estamos emocionados por la mudanza.', notes: '' },
      { en: 'worried about', es: 'preocupado por', sounds: 'UÉ-rid a-BÁUT', ipa: 'ˈwɜrid əˈbaʊt', ex: "I'm worried about failing the exam.", exEs: 'Me preocupa reprobar el examen.', notes: '' },
      { en: 'thanks for', es: 'gracias por', sounds: 'ZÆNKS for', ipa: 'ˈθæŋks fər', ex: 'Thanks for helping me.', exEs: 'Gracias por ayudarme.', notes: 'th sorda.' },
      { en: 'without', es: 'sin', sounds: 'ui-DÁUT', ipa: 'wɪˈðaʊt', ex: 'He left without paying.', exEs: 'Se fue sin pagar.', notes: '' },
      { en: 'instead of', es: 'en vez de', sounds: 'in-STÉD ov', ipa: 'ɪnˈstɛd əv', ex: 'I drink water instead of drinking soda.', exEs: 'Tomo agua en vez de gaseosa.', notes: '' },
      { en: 'How about…?', es: '¿Qué tal si…?', sounds: 'JÁU a-báut', ipa: 'ˈhaʊ əˌbaʊt', ex: 'How about going to the beach?', exEs: '¿Qué tal si vamos a la playa?', notes: 'Sugerencias.' },
      { en: 'take a nap', es: 'tomar una siesta', sounds: 'téik a NÆP', ipa: 'ˈteɪk ə ˈnæp', ex: 'After eating, I took a nap.', exEs: 'Después de comer, tomé una siesta.', notes: '' }
    ] },
    { type: 'pron', title: '4. Preposiciones débiles', html: `<p>Las preposiciones suenan débiles y se pegan a lo anterior: <i>good‿at</i> /ˈɡʊd ət/, <i>tired‿of</i> /ˈtaɪərd əv/. El acento va en el adjetivo y en el verbo con -ing.</p>`,
      items: [{ en: "I'm good at cooking.", ipa: 'aɪm ˈɡʊd ət ˈkʊkɪŋ' }, { en: 'Thanks for coming.', ipa: 'ˈθæŋks fər ˈkʌmɪŋ' }, { en: "I'm tired of waiting.", ipa: 'aɪm ˈtaɪərd əv ˈweɪtɪŋ' }, { en: 'without', ipa: 'wɪˈðaʊt' }] },
    { type: 'secrets', items: [
      { t: 'La regla más fiable', d: 'Si ves una preposición (at, in, of, for, about, before, after, without…) y luego viene un verbo, ese verbo casi siempre lleva -ing. Es una de las reglas con menos excepciones del inglés.' },
      { t: 'Entrevistas de trabajo', d: '"I\'m good at working in a team" y "I\'m interested in learning new skills" son frases clásicas para presentarte.' },
      { t: 'Carteles en baños y cocinas', d: '"Wash your hands before eating" o "after using the bathroom" usan exactamente este patrón.' },
      { t: 'Gracias completas', d: '"Thanks for…" siempre puede llevar -ing: Thanks for coming, Thanks for calling, Thanks for waiting. Suena cálido y natural.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: entrevista breve', lines: [
      { who: 'Interviewer', en: 'Thanks for coming today. Tell me about yourself.', es: 'Gracias por venir hoy. Cuénteme sobre usted.' },
      { who: 'You', en: "I'm good at organizing things and I'm interested in learning about marketing.", es: 'Soy buena organizando y me interesa aprender sobre marketing.' },
      { who: 'Interviewer', en: 'Are you afraid of speaking in public?', es: '¿Le da miedo hablar en público?' },
      { who: 'You', en: "A little, but I practice before giving presentations.", es: 'Un poco, pero practico antes de dar presentaciones.' },
      { who: 'Interviewer', en: "Great. We'll call you after checking your references.", es: 'Excelente. La llamaremos después de revisar sus referencias.' },
      { who: 'You', en: "Thank you. I'm excited about working here!", es: 'Gracias. ¡Me emociona la idea de trabajar aquí!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "I'm good at ___ .", options: ['cook', 'cooking', 'to cook'], answer: 1, explain: 'Preposición + -ing.' },
    { type: 'mc', q: 'Thanks for ___ me.', options: ['helping', 'help', 'to help'], answer: 0, explain: 'for + -ing.' },
    { type: 'mc', q: '"Se fue sin pagar":', options: ['He left without pay.', 'He left without paying.', 'He left without to pay.'], answer: 1, explain: 'without + -ing.' },
    { type: 'fill', q: "She's interested ___ studying abroad.", answers: ['in'], explain: 'interested in.' },
    { type: 'fill', q: "I'm tired ___ waiting.", answers: ['of'], explain: 'tired of.' },
    { type: 'fill', q: 'Wash your hands before ___ . (eat)', answers: ['eating'], explain: 'before + -ing.' },
    { type: 'match', pairs: [['afraid of', 'con miedo a'], ['instead of', 'en vez de'], ['worried about', 'preocupado por'], ['excited about', 'emocionado por']], explain: 'Preposiciones fijas.' },
    { type: 'fix', q: 'Corrige: "How about go to the beach?"', answers: ['How about going to the beach?', 'How about going to the beach'], explain: 'How about + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Después de comer, tomé una siesta.', answers: ['After eating, I took a nap', 'After eating I took a nap', 'After eating, I took a nap.'], explain: 'after + -ing.' },
    { type: 'write', q: 'Escribe 3 oraciones sobre ti con good at, bad at e interested in + -ing.', model: "I'm good at listening to people. I'm bad at waking up early. I'm interested in learning to play the guitar.", checklist: ['Preposición correcta (at / in)', 'Verbo con -ing después de la preposición', 'Ortografía de -ing'] }
  ],
  test: [
    { type: 'mc', q: "He's afraid ___ flying.", options: ['of', 'at', 'in'], answer: 0, explain: 'afraid of.' },
    { type: 'mc', q: "I'm worried about ___ my job.", options: ['lose', 'losing', 'to lose'], answer: 1, explain: 'about + -ing.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['Before to leave, close the door.', 'Before leaving, close the door.', 'Before leave, close the door.'], answer: 1, explain: 'before + -ing.' },
    { type: 'mc', q: '"How about going out?" sirve para…', options: ['sugerir algo', 'pedir perdón', 'despedirse'], answer: 0, explain: 'Sugerencia.' },
    { type: 'listen', say: "I'm bad at remembering names.", options: ["I'm bad at remembering names.", "I'm good at remembering names.", "I'm bad at remember names."], answer: 0, explain: 'bad at + -ing.' },
    { type: 'fill', q: 'I walk instead ___ driving.', answers: ['of'], explain: 'instead of.' },
    { type: 'fill', q: "We're excited about ___ to Cusco. (go)", answers: ['going'], explain: 'about + -ing.' },
    { type: 'fix', q: 'Corrige: "Thanks for call me."', answers: ['Thanks for calling me.', 'Thanks for calling me'], explain: 'for + -ing.' },
    { type: 'translate', dir: 'es-en', q: 'Soy buena dibujando.', answers: ["I'm good at drawing", 'I am good at drawing', "I'm good at drawing."], explain: 'good at + -ing.' },
    { type: 'order', words: ['left', 'She', 'goodbye', 'without', 'saying'], answer: 'She left without saying goodbye', explain: 'without + -ing.' }
  ],
  summary: {
    rules: ['Preposición + verbo → -ing.', 'good/bad at, interested in, tired/afraid of, excited/worried about.', 'before, after, without, instead of + -ing.', 'How about / What about + -ing para sugerir.'],
    avoid: ['"good at cook".', '"before to leave".', '"Thanks for come".'],
    remember: 'Después de preposición: siempre -ing.'
  },
  sources: [
    { name: 'Wikipedia — Gerund', url: 'https://en.wikipedia.org/wiki/Gerund' },
    { name: 'Oxford Learner\'s Dictionaries — interested', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/interested' }
  ],
  verification: 'Regla preposición + -ing y preposiciones fijas (interested in, afraid of) verificadas con el diccionario Oxford. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
