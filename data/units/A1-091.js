export default {
  id: 'A1-091',
  objective: 'Leer y comprender textos A1 reales (un correo, un anuncio, un perfil y un texto descriptivo) aplicando estrategias: anticipar, buscar información concreta y deducir palabras por el contexto.',
  learn: [
    'Estrategia 1 — Anticipar: mira el título, el formato y las imágenes antes de leer.',
    'Estrategia 2 — Scanning: buscar un dato concreto (hora, precio, lugar) sin leer todo.',
    'Estrategia 3 — Skimming: leer rápido para captar la idea general.',
    'Estrategia 4 — Deducir: adivinar palabras nuevas por el contexto en vez de traducir cada una.'
  ],
  realLife: 'Leer carteles, avisos, correos y anuncios es lo primero que harás en inglés en un viaje o en el trabajo. Con estas estrategias entiendes mucho más de lo que crees.',
  prereq: ['A1-079 Writing: Compare Two Things', 'A1-088 Informal Emails and Messages'],
  sections: [
    { type: 'text', title: '1. Las cuatro estrategias', html: `
<table class="t"><tr><th>Estrategia</th><th>Cómo</th><th>Cuándo</th></tr>
<tr><td><b>Anticipar</b></td><td>¿Qué tipo de texto es? ¿Quién lo escribe? ¿Para qué?</td><td>Siempre, antes de leer.</td></tr>
<tr><td><b>Skimming</b></td><td>Lee rápido el primer y último párrafo, y la primera frase de cada uno.</td><td>Para la idea general.</td></tr>
<tr><td><b>Scanning</b></td><td>Busca con la vista números, nombres, mayúsculas, palabras clave.</td><td>Para un dato concreto.</td></tr>
<tr><td><b>Deducir</b></td><td>Mira las palabras de alrededor; ¿es un sustantivo, un verbo? ¿Se parece al español?</td><td>Ante palabras nuevas.</td></tr></table>
<p><b>Cognados:</b> muchas palabras se parecen al español (<i>restaurant, important, family, museum</i>). ¡Pero cuidado con los falsos amigos! (<i>actually</i> = en realidad, <i>library</i> = biblioteca, <i>embarrassed</i> = avergonzado).</p>` },
    { type: 'text', title: '2. Texto A — Un anuncio', html: `
<div class="card inner"><p><b>SUNNY SIDE CAFÉ</b><br>
Open Monday to Saturday, 7 a.m. – 9 p.m. Closed on Sundays.<br>
☕ Coffee + muffin: only $4.50 (before 10 a.m.)<br>
🎵 Live music every Friday at 8 p.m.<br>
📶 Free Wi-Fi · 🐶 Dogs welcome on the terrace<br>
Corner of Oak Street and 5th Avenue — two minutes from the subway.</p></div>
<p><i>Practica scanning: ¿Qué días cierra? ¿Cuánto cuesta el desayuno? ¿Cuándo hay música en vivo?</i></p>` },
    { type: 'text', title: '3. Texto B — Un correo', html: `
<div class="card inner"><p>Hi Carla,</p>
<p>Thanks for your email! My new job is great. I work at a small hotel near the beach. I start at 7 in the morning and finish at 3, so I have free afternoons. My colleagues are very friendly, but my boss is a bit strict.</p>
<p>The town is smaller than Lima and much quieter. There aren't many restaurants, but the seafood is the best I know! At the moment, I'm living with a family. They're really kind and they help me with my English.</p>
<p>Are you free in March? Would you like to visit me? There's a guest room in the house.</p>
<p>Write back soon!<br>Love,<br>Rosa</p></div>` },
    { type: 'text', title: '4. Texto C — Un perfil', html: `
<div class="card inner"><p><b>Meet our volunteer of the month: Daniel Kim</b></p>
<p>Daniel is 34 and he's from Seoul, South Korea. He's a nurse at City Hospital. Every Saturday morning he teaches first aid to teenagers at the community center. "I love it. The kids ask a lot of questions and they learn fast," he says. Daniel can speak three languages: Korean, English and a little Spanish. In his free time, he plays the guitar and goes hiking. His favorite place in the city is the botanical garden, because it's the quietest place downtown.</p></div>` },
    { type: 'vocab', title: '5. Vocabulario de los textos', items: [
      { en: 'closed', es: 'cerrado', sounds: 'KLÓUZD', ipa: 'kloʊzd', ex: 'Closed on Sundays.', exEs: 'Cerrado los domingos.', notes: 'open = abierto.' },
      { en: 'live music', es: 'música en vivo', sounds: 'LÁIV MIÚ-zik', ipa: 'ˈlaɪv ˈmjuzɪk', ex: 'Live music every Friday.', exEs: 'Música en vivo todos los viernes.', notes: 'live (adjetivo) = /laɪv/.' },
      { en: 'welcome', es: 'bienvenido, permitido', sounds: 'UÉL-kom', ipa: 'ˈwɛlkəm', ex: 'Dogs welcome.', exEs: 'Se admiten perros.', notes: 'En avisos.' },
      { en: 'colleague', es: 'colega, compañero de trabajo', sounds: 'KÁ-lig', ipa: 'ˈkɑliɡ', ex: 'My colleagues are friendly.', exEs: 'Mis compañeros son amables.', notes: '' },
      { en: 'strict', es: 'estricto', sounds: 'STRÍKT', ipa: 'strɪkt', ex: 'My boss is a bit strict.', exEs: 'Mi jefe es un poco estricto.', notes: '' },
      { en: 'at the moment', es: 'en este momento', sounds: 'at de MÓU-ment', ipa: 'ət ðə ˈmoʊmənt', ex: "At the moment, I'm living with a family.", exEs: 'Por ahora vivo con una familia.', notes: 'Con presente continuo.' },
      { en: 'guest room', es: 'cuarto de huéspedes', sounds: 'GUÉST rum', ipa: 'ˈɡɛst ˌrum', ex: "There's a guest room in the house.", exEs: 'Hay un cuarto de huéspedes en la casa.', notes: 'guest = invitado.' },
      { en: 'volunteer', es: 'voluntario', sounds: 'va-lun-TÍR', ipa: 'ˌvɑlənˈtɪr', ex: "He's a volunteer at the center.", exEs: 'Es voluntario en el centro.', notes: 'Acento al final.' },
      { en: 'first aid', es: 'primeros auxilios', sounds: 'FÉRST ÉID', ipa: 'ˈfɜrst ˈeɪd', ex: 'He teaches first aid.', exEs: 'Enseña primeros auxilios.', notes: '' },
      { en: 'teenager', es: 'adolescente', sounds: 'TÍN-ei-yer', ipa: 'ˈtinˌeɪdʒər', ex: 'The teenagers learn fast.', exEs: 'Los adolescentes aprenden rápido.', notes: '13–19 años.' },
      { en: 'go hiking', es: 'hacer caminatas', sounds: 'gou JÁI-king', ipa: 'ˈɡoʊ ˈhaɪkɪŋ', ex: 'He goes hiking on Sundays.', exEs: 'Hace caminatas los domingos.', notes: 'go + -ing para actividades.' },
      { en: 'actually', es: 'en realidad (falso amigo)', sounds: 'ÆK-chu-a-li', ipa: 'ˈæktʃuəli', ex: "Actually, I'm from Chile, not Peru.", exEs: 'En realidad soy de Chile, no del Perú.', notes: '"Actualmente" = currently.' }
    ] },
    { type: 'secrets', items: [
      { t: 'No traduzcas palabra por palabra', d: 'Lee frases completas y pregúntate qué dicen en conjunto. Traducir cada palabra te hace lento y a veces te confunde.' },
      { t: 'Lee las preguntas primero', d: 'En un examen, mira las preguntas antes de leer el texto. Así sabes qué buscar (scanning).' },
      { t: 'Las palabras pequeñas importan', d: 'not, never, only, but, before cambian todo el sentido. "Only $4.50 before 10 a.m." no significa que siempre cueste eso.' },
      { t: 'Lee un poco cada día', d: 'Menús, letreros, letras de canciones, publicaciones cortas en redes: 10 minutos diarios de lectura fácil valen más que una hora una vez por semana.' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: comentando el correo de Rosa', lines: [
      { who: 'Carla', en: 'Look, Rosa has a new job!', es: '¡Mira, Rosa tiene un nuevo trabajo!' },
      { who: 'You', en: 'Really? Where does she work?', es: '¿En serio? ¿Dónde trabaja?' },
      { who: 'Carla', en: 'At a hotel near the beach. She finishes at 3, so she has free afternoons.', es: 'En un hotel cerca de la playa. Sale a las 3, así que tiene las tardes libres.' },
      { who: 'You', en: 'Lucky her! Does she like her boss?', es: '¡Qué suerte! ¿Le cae bien su jefe?' },
      { who: 'Carla', en: "Not much. He's a bit strict. But she invites me to visit her in March!", es: 'No mucho. Es un poco estricto. ¡Pero me invita a visitarla en marzo!' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Texto A: ¿Qué día cierra el café?', options: ['Monday', 'Saturday', 'Sunday'], answer: 2, explain: '"Closed on Sundays."' },
    { type: 'mc', local: true, q: 'Texto A: El café con muffin cuesta $4.50…', options: ['todo el día', 'antes de las 10 a.m.', 'solo los viernes'], answer: 1, explain: '"before 10 a.m."' },
    { type: 'mc', local: true, q: 'Texto A: Los perros pueden estar…', options: ['en todo el café', 'en la terraza', 'en ninguna parte'], answer: 1, explain: '"Dogs welcome on the terrace."' },
    { type: 'mc', local: true, q: 'Texto B: ¿A qué hora termina de trabajar Rosa?', options: ['7 a.m.', '3 p.m.', '8 p.m.'], answer: 1, explain: '"finish at 3".' },
    { type: 'mc', local: true, q: 'Texto B: ¿Cómo es el pueblo comparado con Lima?', options: ['más grande y ruidoso', 'más pequeño y tranquilo', 'igual'], answer: 1, explain: '"smaller than Lima and much quieter".' },
    { type: 'mc', local: true, q: 'Texto B: ¿Con quién vive Rosa ahora?', options: ['sola', 'con una familia', 'con su jefe'], answer: 1, explain: '"I\'m living with a family".' },
    { type: 'mc', local: true, q: 'Texto B: ¿Para qué escribe Rosa?', options: ['para quejarse', 'para contar novedades e invitar a Carla', 'para pedir dinero'], answer: 1, explain: 'Idea general (skimming).' },
    { type: 'fill', local: true, q: 'Texto C: Daniel works as a ___ . (profesión)', answers: ['nurse'], explain: '"He\'s a nurse".' },
    { type: 'fill', local: true, q: 'Texto C: Daniel can speak ___ languages. (número en letras)', answers: ['three', '3'], explain: 'Korean, English, Spanish.' },
    { type: 'mc', local: true, q: 'Texto C: ¿Por qué le gusta el jardín botánico?', options: ['porque es barato', 'porque es el lugar más tranquilo del centro', 'porque trabaja allí'], answer: 1, explain: '"because it\'s the quietest place downtown".' }
  ],
  test: [
    { type: 'mc', q: 'Para encontrar rápido un precio en un texto usas…', options: ['skimming', 'scanning', 'traducción'], answer: 1, explain: 'Scanning = buscar un dato.' },
    { type: 'mc', local: true, q: 'Texto A: ¿Dónde está el café?', options: ['En la esquina de Oak Street y 5th Avenue', 'En el metro', 'En la playa'], answer: 0, explain: 'Corner of Oak Street and 5th Avenue.' },
    { type: 'mc', local: true, q: 'Texto A: ¿A qué hora abre?', options: ['7 a.m.', '9 a.m.', '10 a.m.'], answer: 0, explain: '7 a.m. – 9 p.m.' },
    { type: 'mc', local: true, q: 'Texto B: Sobre su jefe, Rosa dice que es…', options: ['muy amable', 'un poco estricto', 'divertido'], answer: 1, explain: '"a bit strict".' },
    { type: 'mc', local: true, q: 'Texto B: Según Rosa, los mariscos del pueblo son…', options: ['caros', 'los mejores que conoce', 'malos'], answer: 1, explain: '"the best I know".' },
    { type: 'mc', local: true, q: 'Texto C: ¿Cuándo enseña Daniel primeros auxilios?', options: ['Todos los sábados por la mañana', 'Los domingos', 'Todas las noches'], answer: 0, explain: '"Every Saturday morning".' },
    { type: 'mc', local: true, q: 'Texto C: ¿A quién enseña?', options: ['a enfermeras', 'a adolescentes', 'a niños pequeños'], answer: 1, explain: 'teenagers.' },
    { type: 'mc', q: '"Actually" significa…', options: ['actualmente', 'en realidad', 'activamente'], answer: 1, explain: 'Falso amigo.' },
    { type: 'fill', local: true, q: 'Texto C: In his free time, Daniel plays the ___.', answers: ['guitar'], explain: 'plays the guitar.' },
    { type: 'fill', local: true, q: 'Texto B: Rosa invites Carla to visit in ___. (mes)', answers: ['March', 'march'], explain: 'March.' }
  ],
  summary: {
    rules: ['Anticipa: tipo de texto, autor, objetivo.', 'Skimming para la idea general; scanning para datos.', 'Deduce por contexto; usa cognados, cuidado con falsos amigos.', 'Lee las preguntas primero en un examen.'],
    avoid: ['Traducir palabra por palabra.', 'Ignorar not, only, before, but.', 'Rendirte por una palabra desconocida.'],
    remember: 'No necesitas entender todo para entender lo importante.'
  },
  sources: [
    { name: 'Cambridge English — A1 Movers / A2 Key: Reading (tipos de tarea)', url: 'https://www.cambridgeenglish.org/exams-and-tests/key/' },
    { name: 'Consejo de Europa — Marco Común Europeo de Referencia (descriptores A1)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages' }
  ],
  verification: 'Textos originales creados para esta unidad con vocabulario y gramática de A1 (presente simple y continuo, can, comparativos y superlativos). Tipos de tarea inspirados en los descriptores A1 del MCER. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
