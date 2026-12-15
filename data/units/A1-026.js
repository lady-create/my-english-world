export default {
  id: 'A1-026',
  objective: 'Describir una imagen o escena usando there is/are, preposiciones de lugar básicas y el Present Continuous.',
  learn: [
    'La estructura de una buena descripción: visión general → personas → detalles.',
    'Vocabulario para ubicar: in the foreground / background, on the left / right, in the middle.',
    'Cómo combinar There is/are (qué hay) con el Present Continuous (qué está pasando).',
    'Frases para expresar suposiciones: maybe, I think, it looks like.'
  ],
  realLife: 'Describir una foto es una tarea típica de los exámenes orales (Cambridge, TOEFL, entrevistas) y te sirve para contar lo que ves en una videollamada o mostrar tus fotos de viaje.',
  prereq: ['A1-024 Present Simple vs. Present Continuous', 'A1-025 Verbs Not Usually in -ing'],
  sections: [
    { type: 'text', title: '1. Imagina esta foto', html: `
<p><i>Una foto de un parque un domingo por la tarde: a la izquierda, una mujer está sentada en una banca leyendo un libro. En el centro, dos niños están jugando fútbol. A la derecha, un hombre está paseando a un perro. Al fondo hay árboles y un pequeño café. Hace sol.</i></p>
<p>Así se describe en inglés, de lo general a lo particular:</p>
<ol><li><b>Visión general:</b> <i>This is a picture of a park. It's a sunny day. I think it's the weekend.</i></li>
<li><b>Qué hay:</b> <i>There are some trees in the background. There is a small café.</i></li>
<li><b>Qué está pasando:</b> <i>On the left, a woman is sitting on a bench. She's reading a book. In the middle, two kids are playing soccer. On the right, a man is walking his dog.</i></li>
<li><b>Opinión o suposición:</b> <i>Everybody looks happy. Maybe they're a family.</i></li></ol>` },
    { type: 'grammar', title: '2. Las herramientas', html: `
<table class="t"><tr><th>Para…</th><th>Usa</th></tr>
<tr><td>decir qué hay</td><td><b>There is</b> + singular · <b>There are</b> + plural (lo verás a fondo en A1-041)</td></tr>
<tr><td>ubicar</td><td>on the left / on the right / in the middle / in the foreground (adelante) / in the background (al fondo) / at the top / at the bottom</td></tr>
<tr><td>acciones</td><td>Present Continuous: <i>is sitting, are playing</i></td></tr>
<tr><td>apariencia</td><td><i>looks</i> + adjetivo: <i>She looks happy.</i> · <i>It looks like</i> + sustantivo: <i>It looks like a party.</i></td></tr>
<tr><td>suposiciones</td><td><i>maybe, I think, probably</i></td></tr></table>
<p><b>¡Cuidado!</b> Posiciones del cuerpo en inglés van en -ing: <i>sitting</i> (sentada), <i>standing</i> (de pie), <i>lying</i> (echada). "She is sit" o "She is seated" no son lo natural; di <i>She's sitting</i>.</p>
<p><b>look vs. look like:</b> <i>look</i> + adjetivo (<i>looks tired</i>), <i>look like</i> + sustantivo (<i>looks like a teacher</i>).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'picture', es: 'imagen, foto, cuadro', sounds: 'PÍK-cher', ipa: 'ˈpɪktʃər', ex: 'This is a picture of my family.', exEs: 'Esta es una foto de mi familia.', notes: 'También photo.' },
      { en: 'on the left', es: 'a la izquierda', sounds: 'on de LÉFT', ipa: 'ɑn ðə ˈlɛft', ex: 'On the left, there is a tree.', exEs: 'A la izquierda hay un árbol.', notes: 'on the right = a la derecha.' },
      { en: 'in the middle', es: 'en el medio, en el centro', sounds: 'in de MÍdel', ipa: 'ɪn ðə ˈmɪdəl', ex: 'In the middle, two kids are playing.', exEs: 'En el centro, dos niños están jugando.', notes: 'La d suena como r suave en EE. UU.' },
      { en: 'in the background', es: 'al fondo', sounds: 'in de BÁKgraund', ipa: 'ɪn ðə ˈbækˌɡraʊnd', ex: 'There are mountains in the background.', exEs: 'Hay montañas al fondo.', notes: 'in the foreground = en primer plano.' },
      { en: 'sitting', es: 'sentado, sentada', sounds: 'SÍ-ting', ipa: 'ˈsɪtɪŋ', ex: 'A woman is sitting on a bench.', exEs: 'Una mujer está sentada en una banca.', notes: 'Posición del cuerpo → -ing.' },
      { en: 'standing', es: 'de pie, parado', sounds: 'STÁN-ding', ipa: 'ˈstændɪŋ', ex: 'A man is standing next to the car.', exEs: 'Un hombre está de pie junto al carro.', notes: '"Parado" en Perú = de pie.' },
      { en: 'bench', es: 'banca (de parque)', sounds: 'bench', ipa: 'bɛntʃ', ex: 'She is reading on a bench.', exEs: 'Ella está leyendo en una banca.', notes: 'bank = banco (dinero).' },
      { en: 'walk the dog', es: 'pasear al perro', sounds: 'uók de DÓG', ipa: 'wɔk ðə ˈdɔɡ', ex: 'A man is walking his dog.', exEs: 'Un hombre está paseando a su perro.', notes: 'walk + animal = pasearlo.' },
      { en: 'look', es: 'verse, parecer', sounds: 'luk', ipa: 'lʊk', ex: 'They look happy.', exEs: 'Se ven felices.', notes: 'look + adjetivo.' },
      { en: 'maybe', es: 'quizás, tal vez', sounds: 'MÉI-bi', ipa: 'ˈmeɪbi', ex: "Maybe they're a family.", exEs: 'Quizás son una familia.', notes: 'Una palabra. "may be" separado es otra estructura.' },
      { en: 'sunny', es: 'soleado', sounds: 'SÁni', ipa: 'ˈsʌni', ex: "It's a sunny day.", exEs: 'Es un día soleado.', notes: 'sun → sunny (doble n).' }
    ] },
    { type: 'pron', title: '4. Describe en voz alta', html: `<p>Repite estas frases como si estuvieras describiendo una foto. Haz una pausa breve después de la ubicación.</p>`,
      items: [{ en: 'This is a picture of a park.', ipa: 'ðɪs ɪz ə ˈpɪktʃər əv ə ˈpɑrk' }, { en: 'On the left, a woman is sitting on a bench.', ipa: 'ɑn ðə ˈlɛft | ə ˈwʊmən ɪz ˈsɪtɪŋ ɑn ə ˈbɛntʃ' }, { en: 'In the middle, two kids are playing soccer.', ipa: 'ɪn ðə ˈmɪdəl | ˈtu ˈkɪdz ər ˈpleɪɪŋ ˈsɑkər' }, { en: 'Everybody looks happy.', ipa: 'ˈɛvriˌbɑdi ˈlʊks ˈhæpi' }] },
    { type: 'secrets', items: [
      { t: 'Nunca te quedes en blanco', d: 'Si no sabes una palabra, descríbela: "a kind of chair for the park" en lugar de bench. Los examinadores valoran que sigas comunicando.' },
      { t: 'Sentada = sitting', d: 'En español usamos el participio (sentada, parada, acostada). En inglés, la posición actual del cuerpo se expresa con -ing.' },
      { t: 'Plantilla de 4 pasos', d: 'General → qué hay → qué pasa → opinión. Con esta plantilla puedes hablar un minuto entero sobre cualquier foto.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: examen oral', lines: [
      { who: 'Examiner', en: 'Please describe this picture.', es: 'Por favor, describa esta imagen.' },
      { who: 'You', en: "This is a picture of a park. It's a sunny day.", es: 'Es una imagen de un parque. Es un día soleado.' },
      { who: 'You', en: 'On the left, a woman is sitting on a bench. She is reading a book.', es: 'A la izquierda, una mujer está sentada en una banca. Está leyendo un libro.' },
      { who: 'You', en: 'In the middle, two kids are playing soccer, and on the right a man is walking his dog.', es: 'En el centro, dos niños juegan fútbol, y a la derecha un hombre pasea a su perro.' },
      { who: 'You', en: 'There are trees and a small café in the background. Everybody looks happy.', es: 'Hay árboles y un café pequeño al fondo. Todos se ven felices.' },
      { who: 'Examiner', en: 'Very good, thank you.', es: 'Muy bien, gracias.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"al fondo" =', options: ['in the background', 'at the back of', 'in the bottom'], answer: 0, explain: 'in the background.' },
    { type: 'mc', q: 'A woman ___ on a bench.', options: ['is sit', 'is sitting', 'sits now'], answer: 1, explain: 'Posición → is sitting.' },
    { type: 'mc', q: 'They look ___.', options: ['happy', 'like happy', 'happily'], answer: 0, explain: 'look + adjetivo.' },
    { type: 'mc', q: 'He looks ___ a teacher.', options: ['—', 'like', 'as'], answer: 1, explain: 'look like + sustantivo.' },
    { type: 'fill', q: 'On the ___, a man is walking his dog. (derecha)', answers: ['right'], explain: 'on the right.' },
    { type: 'fill', q: 'There ___ some trees in the background.', answers: ['are'], explain: 'Plural → there are.' },
    { type: 'match', pairs: [['on the left', 'a la izquierda'], ['in the middle', 'en el centro'], ['in the foreground', 'en primer plano'], ['standing', 'de pie']], explain: 'Ubicación y posición.' },
    { type: 'order', words: ['a', 'park', 'is', 'This', 'picture', 'of', 'a'], answer: 'This is a picture of a park', explain: 'Frase de apertura.' },
    { type: 'translate', dir: 'es-en', q: 'Un hombre está paseando a su perro.', answers: ['A man is walking his dog', "A man's walking his dog"], explain: 'walk his dog.' },
    { type: 'speak', say: "This is a picture of a park. On the left, a woman is sitting on a bench. Everybody looks happy.", es: 'Es una imagen de un parque. A la izquierda, una mujer está sentada en una banca. Todos se ven felices.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál es el orden recomendado para describir una foto?', options: ['detalles → visión general', 'visión general → qué hay → qué pasa → opinión', 'opinión → detalles'], answer: 1, explain: 'De lo general a lo particular.' },
    { type: 'mc', q: '"Está de pie junto a la puerta" =', options: ["He's standing next to the door.", "He's stand next to the door.", 'He stands up next to the door now.'], answer: 0, explain: 'standing.' },
    { type: 'mc', q: '"Quizás son hermanos" =', options: ["May be they're brothers.", "Maybe they're brothers.", "Maybe are they brothers."], answer: 1, explain: 'Maybe junto.' },
    { type: 'mc', q: 'It looks ___ a party.', options: ['—', 'like', 'as'], answer: 1, explain: 'look like + sustantivo.' },
    { type: 'fill', q: 'Two kids ___ (play) soccer in the middle.', answers: ['are playing', "'re playing"], explain: 'are playing.' },
    { type: 'fill', q: "It's a ___ day. (soleado)", answers: ['sunny'], explain: 'sunny.' },
    { type: 'fix', q: 'Corrige: "She is seat on a bench."', answers: ['She is sitting on a bench', "She's sitting on a bench"], explain: 'sitting.' },
    { type: 'fix', q: 'Corrige: "Everybody look happy."', answers: ['Everybody looks happy'], explain: 'everybody → singular: looks.' },
    { type: 'mc', q: '"en primer plano" =', options: ['in the foreground', 'in the first plane', 'at the front plan'], answer: 0, explain: 'in the foreground (lo opuesto a in the background).' },
    { type: 'translate', dir: 'es-en', q: 'Hay montañas al fondo.', answers: ['There are mountains in the background', 'In the background there are mountains', 'In the background, there are mountains'], explain: 'There are… in the background.' },
    { type: 'write', q: 'Describe por escrito una foto tuya (de un viaje, una fiesta o tu barrio) en 5–7 frases con la plantilla de 4 pasos.', model: "This is a picture of my family at the beach. It's a sunny day. On the left, my mom is sitting under an umbrella. In the middle, my kids are playing in the sand. My husband is standing on the right. He is taking a photo. There are some boats in the background. Everybody looks very happy!", checklist: ['¿Empezaste con "This is a picture of…"?', '¿Usaste on the left / in the middle / on the right?', '¿Usaste Present Continuous para las acciones?', '¿Terminaste con una opinión (looks happy, maybe…)?'] }
  ],
  summary: {
    rules: ['General → qué hay (There is/are) → qué pasa (Continuous) → opinión.', 'on the left/right, in the middle, in the background/foreground.', 'Posiciones: sitting, standing, lying.', 'look + adjetivo; look like + sustantivo.'],
    avoid: ['"She is seat / is sit".', '"look like happy".', '"May be" separado para "quizás".'],
    remember: 'Plantilla de 4 pasos y nunca te quedes en blanco.'
  },
  sources: [
    { name: 'Cambridge English — Speaking tips: describing photos', url: 'https://www.cambridgeenglish.org/learning-english/' },
    { name: 'Cambridge Dictionary — look, look like', url: 'https://dictionary.cambridge.org/grammar/british-grammar/look' }
  ],
  verification: 'Estrategia basada en las tareas habituales de descripción de fotos de los exámenes orales. Gramática contrastada con Cambridge Grammar. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
