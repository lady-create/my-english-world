export default {
  id: 'B1-057',
  objective: 'Unir dos oraciones cortas en una sola usando who, which, that, where, whose o when.',
  learn: [
    'Dos oraciones que hablan de la misma cosa se pueden unir: I have a friend. She speaks Japanese. → I have a friend who speaks Japanese.',
    'El pronombre relativo reemplaza a he, she, it, they, him, her, them, his, there…; no se repiten los dos.',
    'Si el dato identifica, sin comas; si es información extra, con comas.',
    'Así tus textos suenan más fluidos y de nivel B1, en lugar de frases cortas sueltas.'
  ],
  realLife: 'En un correo, una reseña o un examen escrito, unir ideas con oraciones de relativo muestra que dominas el idioma y evita textos "telegráficos".',
  prereq: ['B1-051 Who, Which and That', 'B1-052 Where, Whose and When', 'B1-056 Commas in Relative Clauses'],
  sections: [
    { type: 'grammar', title: '1. El método en 3 pasos', html: `
<div class="card inner"><p><b>1.</b> Busca la palabra que se repite (la misma persona, cosa o lugar).</p>
<p><b>2.</b> En la segunda oración, cambia el pronombre por el relativo adecuado.</p>
<p><b>3.</b> Coloca la cláusula justo después del sustantivo y decide si lleva comas.</p></div>
<table class="t"><tr><th>Dos oraciones</th><th>Una oración</th></tr>
<tr><td><i>I met a woman. <b>She</b> works at the bank.</i></td><td><i>I met a woman <b>who</b> works at the bank.</i></td></tr>
<tr><td><i>This is the laptop. I bought <b>it</b> yesterday.</i></td><td><i>This is the laptop <b>(that)</b> I bought yesterday.</i></td></tr>
<tr><td><i>That's the café. We met <b>there</b>.</i></td><td><i>That's the café <b>where</b> we met.</i></td></tr>
<tr><td><i>I have a neighbor. <b>His</b> dog barks all night.</i></td><td><i>I have a neighbor <b>whose</b> dog barks all night.</i></td></tr>
<tr><td><i>I remember the day. We moved <b>then</b>.</i></td><td><i>I remember the day <b>when</b> we moved.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Cuando la cláusula va en medio', html: `
<p>Si el sustantivo repetido es el <b>sujeto</b> de la primera oración, la cláusula se mete en medio:</p>
<table class="t"><tr><th>Dos oraciones</th><th>Una oración</th></tr>
<tr><td><i>The man is my uncle. <b>He</b> lives next door.</i></td><td><i>The man <b>who lives next door</b> is my uncle.</i></td></tr>
<tr><td><i>Ana is a nurse. <b>She</b> is my cousin.</i></td><td><i>Ana<b>, who is my cousin,</b> is a nurse.</i></td></tr></table>
<div class="card inner"><p><b>Error típico:</b> repetir el pronombre. ✗ <i>The laptop that I bought <s>it</s> yesterday</i>. ✓ <i>The laptop that I bought yesterday</i>.</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'combine', es: 'combinar, unir', sounds: 'kom-BÁIN', ipa: 'kəmˈbaɪn', ex: 'Combine the two sentences.', exEs: 'Une las dos oraciones.', notes: '' },
      { en: 'neighbor', es: 'vecino/a', sounds: 'NÉI-bor', ipa: 'ˈneɪbər', ex: 'My neighbor has a big dog.', exEs: 'Mi vecino tiene un perro grande.', notes: 'Británico: neighbour.' },
      { en: 'bark', es: 'ladrar', sounds: 'BÁARK', ipa: 'ˈbɑrk', ex: 'The dog barks all night.', exEs: 'El perro ladra toda la noche.', notes: '' },
      { en: 'next door', es: 'al lado, en la casa de al lado', sounds: 'nekst DÓR', ipa: 'ˌnɛkst ˈdɔr', ex: 'He lives next door.', exEs: 'Vive al lado.', notes: '' },
      { en: 'move (house)', es: 'mudarse', sounds: 'MÚUV', ipa: 'ˈmuv', ex: 'We moved in 2020.', exEs: 'Nos mudamos en 2020.', notes: '' },
      { en: 'nurse', es: 'enfermero/a', sounds: 'NÉRS', ipa: 'ˈnərs', ex: 'Ana is a nurse.', exEs: 'Ana es enfermera.', notes: '' },
      { en: 'cousin', es: 'primo/a', sounds: 'KÁ-zen', ipa: 'ˈkʌzən', ex: 'She is my cousin.', exEs: 'Ella es mi prima.', notes: '' },
      { en: 'repeat', es: 'repetir', sounds: 'ri-PÍIT', ipa: 'rɪˈpit', ex: "Don't repeat the pronoun.", exEs: 'No repitas el pronombre.', notes: '' },
      { en: 'smooth', es: 'fluido, suave', sounds: 'SMÚUZ', ipa: 'ˈsmuð', ex: 'Your text sounds smoother now.', exEs: 'Tu texto suena más fluido ahora.', notes: 'th sonora /ð/.' },
      { en: 'choppy', es: 'entrecortado', sounds: 'CHÓ-pi', ipa: 'ˈtʃɑpi', ex: 'Short sentences can sound choppy.', exEs: 'Las frases cortas pueden sonar entrecortadas.', notes: '' },
      { en: 'review', es: 'reseña', sounds: 'ri-VIÚ', ipa: 'rɪˈvju', ex: 'I wrote a review of the hotel.', exEs: 'Escribí una reseña del hotel.', notes: '' },
      { en: 'landlord', es: 'casero, dueño (del alquiler)', sounds: 'LÁND-lord', ipa: 'ˈlændˌlɔrd', ex: 'The landlord fixed the window.', exEs: 'El casero arregló la ventana.', notes: '' }
    ] },
    { type: 'pron', title: '4. Ritmo de la oración larga', html: `<p>En una oración unida, <i>who</i>, <i>which</i> y <i>that</i> suelen ser <b>débiles</b>: <i>that</i> suena /ðət/. Lo fuerte son los sustantivos y verbos importantes.</p>`,
      items: [{ en: 'This is the laptop that I bought yesterday.', ipa: 'ðɪs ɪz ðə ˈlæpˌtɑp ðət aɪ ˈbɔt ˈjɛstərˌdeɪ' }, { en: 'I have a neighbor whose dog barks all night.', ipa: 'aɪ hæv ə ˈneɪbər huz ˈdɔg ˈbɑrks ˈɔl ˈnaɪt' }, { en: 'neighbor', ipa: 'ˈneɪbər' }, { en: 'smooth', ipa: 'ˈsmuð' }] },
    { type: 'secrets', items: [
      { t: 'Busca el pronombre', d: 'El truco: subraya he/she/it/they/his/there en la segunda frase. Esa palabra desaparece y su lugar lo toma el relativo.' },
      { t: 'No más de una o dos', d: 'Unir todo con which… which… which… cansa. Una o dos cláusulas por oración es lo natural.' },
      { t: 'his/her/their → whose', d: 'Si la palabra que se repite es un posesivo, la respuesta casi siempre es whose.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: mejorar una reseña', lines: [
      { who: 'Leo', en: 'Here is my hotel review: "The hotel was nice. It is near the beach. The receptionist was friendly. She spoke English."', es: 'Esta es mi reseña del hotel: "El hotel era bonito. Está cerca de la playa. La recepcionista era amable. Hablaba inglés."' },
      { who: 'You', en: "It's correct, but it sounds a bit choppy. Let's combine some sentences.", es: 'Está correcto, pero suena un poco entrecortado. Unamos algunas oraciones.' },
      { who: 'Leo', en: 'How?', es: '¿Cómo?' },
      { who: 'You', en: '"The hotel, which is near the beach, was nice."', es: '"El hotel, que está cerca de la playa, era bonito."' },
      { who: 'Leo', en: 'And "The receptionist, who spoke English, was friendly"?', es: '¿Y "La recepcionista, que hablaba inglés, era amable"?' },
      { who: 'You', en: 'Perfect. Now it sounds much smoother.', es: 'Perfecto. Ahora suena mucho más fluido.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'I met a woman. She works at the bank. →', options: ['I met a woman who works at the bank.', 'I met a woman who she works at the bank.', 'I met a woman which works at the bank.'], answer: 0, explain: 'who reemplaza a she.' },
    { type: 'mc', q: "That's the café. We met there. →", options: ["That's the café where we met.", "That's the café which we met.", "That's the café where we met there."], answer: 0, explain: 'where reemplaza a there.' },
    { type: 'mc', q: 'I have a neighbor. His dog barks all night. →', options: ['I have a neighbor whose dog barks all night.', 'I have a neighbor who his dog barks all night.', 'I have a neighbor that dog barks all night.'], answer: 0, explain: 'his → whose.' },
    { type: 'fill', q: 'This is the laptop ___ I bought yesterday. (que)', answers: ['that', 'which'], explain: 'that/which (o nada).' },
    { type: 'fill', q: 'I remember the day ___ we moved. (cuando)', answers: ['when', 'that'], explain: 'when.' },
    { type: 'fill', q: 'He lives next ___ . (puerta → al lado)', answers: ['door'], explain: 'next door.' },
    { type: 'match', pairs: [['neighbor', 'vecino'], ['cousin', 'primo'], ['landlord', 'casero'], ['nurse', 'enfermera']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "The laptop that I bought it yesterday is fast."', answers: ['The laptop that I bought yesterday is fast.', 'The laptop that I bought yesterday is fast', 'The laptop I bought yesterday is fast.', 'The laptop which I bought yesterday is fast.'], explain: 'No repitas it.' },
    { type: 'translate', dir: 'es-en', q: 'El hombre que vive al lado es mi tío.', answers: ['The man who lives next door is my uncle', 'The man that lives next door is my uncle'], explain: 'Cláusula en medio.' },
    { type: 'speak', say: 'The hotel, which is near the beach, was nice.', es: 'Lee con pausas en las comas.' },
    { type: 'write', q: 'Une estas frases en dos oraciones: "I have a friend. She lives in Canada. Her husband is a chef. They have a house. I stayed there last summer."', model: 'I have a friend who lives in Canada and whose husband is a chef. They have a house where I stayed last summer.', checklist: ['Usé who o whose para la amiga', 'Usé where para la casa', 'No repetí she, her ni there'] }
  ],
  test: [
    { type: 'mc', q: 'The man is my uncle. He lives next door. →', options: ['The man who lives next door is my uncle.', 'The man is my uncle who he lives next door.', 'The man which lives next door is my uncle.'], answer: 0, explain: 'Cláusula en medio.' },
    { type: 'mc', q: 'Ana is a nurse. She is my cousin. →', options: ['Ana, who is my cousin, is a nurse.', 'Ana who is my cousin is a nurse.', 'Ana, that is my cousin, is a nurse.'], answer: 0, explain: 'Nombre propio → comas y who.' },
    { type: 'mc', q: 'Si en la segunda frase se repite "their", usas…', options: ['whose', 'who', 'where'], answer: 0, explain: 'Posesivo → whose.' },
    { type: 'mc', q: 'Muchas frases cortas seguidas suenan…', options: ['choppy', 'smooth'], answer: 0, explain: 'choppy = entrecortado.' },
    { type: 'listen', say: 'I have a neighbor whose dog barks all night.', options: ['I have a neighbor whose dog barks all night.', 'I have a neighbor whose cat sleeps all day.', 'I have a neighbor who walks his dog at night.'], answer: 0, explain: 'whose dog barks.' },
    { type: 'fill', q: 'The ___ fixed the window. (casero)', answers: ['landlord'], explain: 'landlord.' },
    { type: 'fill', q: 'I wrote a ___ of the hotel. (reseña)', answers: ['review'], explain: 'review.' },
    { type: 'fix', q: 'Corrige: "That\'s the park where we played there."', answers: ["That's the park where we played.", "That's the park where we played", 'That is the park where we played.'], explain: 'No repitas there.' },
    { type: 'translate', dir: 'es-en', q: 'Tengo una amiga cuyo hermano es piloto.', answers: ['I have a friend whose brother is a pilot', 'I have a friend whose brother is a pilot.'], explain: 'whose.' },
    { type: 'order', words: ['the', 'café', 'where', 'met', 'we', "That's"], answer: "That's the café where we met", explain: 'where = lugar.' }
  ],
  summary: {
    rules: ['Busca la palabra repetida y cámbiala por el relativo.', 'Coloca la cláusula justo después del sustantivo.', 'his/her/their → whose; there → where; then → when.'],
    avoid: ['Repetir el pronombre (that I bought it).', 'Encadenar demasiados which.', 'Olvidar las comas con nombres propios.'],
    remember: 'Dos frases cortas + un relativo = una frase de nivel B1.'
  },
  sources: [
    { name: 'Wikipedia — English relative clauses', url: 'https://en.wikipedia.org/wiki/English_relative_clauses' },
    { name: 'Wikipedia — Relative clause (resumptive pronouns)', url: 'https://en.wikipedia.org/wiki/Relative_clause' }
  ],
  verification: 'Reglas de combinación de oraciones con pronombres y adverbios relativos revisadas con los artículos sobre oraciones de relativo (incluida la ausencia de pronombre reasuntivo en inglés estándar). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
