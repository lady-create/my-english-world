export default {
  id: 'A0-091',
  objective: 'Leer y entender perfiles personales cortos (nombre, edad, origen, trabajo, familia, gustos) usando lo aprendido en A0, y aplicar dos estrategias: buscar datos concretos y deducir por contexto.',
  learn: ['Estrategia: lee primero las preguntas.', 'Scanning: buscar nombres, números y lugares.', 'Deducir palabras nuevas por el contexto y los cognados.', 'Reconocer to be, have/has, like y posesivos en textos reales.'],
  realLife: 'Perfiles de redes sociales, de apps de idiomas, de compañeros de trabajo o de anfitriones de alojamiento tienen exactamente este formato.',
  prereq: ['A0-089 Linking Sounds'],
  sections: [
    { type: 'text', title: '1. Antes de leer', html: `
<ul><li><b>Lee las preguntas primero</b>: así sabes qué buscar.</li>
<li><b>Busca con la vista</b> números (edades, horas), mayúsculas (nombres, países) y palabras clave.</li>
<li><b>No traduzcas todo</b>: si entiendes la idea, sigue.</li>
<li><b>Cognados</b>: palabras parecidas al español (<i>hospital, music, family, restaurant</i>). Cuidado con los falsos amigos (<i>library, parents</i>).</li></ul>` },
    { type: 'text', title: '2. Perfil A — Sofia', html: `
<div class="card inner"><p><b>Hi! I'm Sofia.</b></p>
<p>I'm 28 years old and I'm from Bogotá, Colombia. I live in Miami with my husband, Daniel, and our dog, Coco. I'm a nurse at a children's hospital. I work from Monday to Thursday. On Fridays I study English at a language school.</p>
<p>I like salsa music, Italian food and long walks on the beach. I don't like cold weather! My favorite color is yellow. My phone number is in my bio. Write to me in English or Spanish!</p></div>` },
    { type: 'text', title: '3. Perfil B — Ken', html: `
<div class="card inner"><p><b>About me: Ken Tanaka</b></p>
<p>Hello! My name is Ken. I'm 35 and I'm Japanese, from Osaka. I'm an engineer. My office is in Tokyo, but I work from home on Wednesdays.</p>
<p>I have two children: a son, Yuto, who is 6, and a daughter, Emi, who is 3. My wife's name is Aiko. She's a teacher. We live in a small apartment near a big park.</p>
<p>I love cooking and photography. I'm a bit shy, but I'm very friendly. I want to practice my Spanish!</p></div>` },
    { type: 'vocab', title: '4. Vocabulario de los textos', items: [
      { en: 'bio', es: 'biografía (en un perfil)', sounds: 'BÁI-ou', ipa: 'ˈbaɪoʊ', ex: 'My number is in my bio.', exEs: 'Mi número está en mi biografía.', notes: 'Abreviatura de biography.' },
      { en: 'language school', es: 'escuela de idiomas', sounds: 'LÆN-guich skuul', ipa: 'ˈlæŋɡwɪdʒ ˌskul', ex: 'I study at a language school.', exEs: 'Estudio en una escuela de idiomas.', notes: '' },
      { en: 'beach', es: 'playa', sounds: 'biich', ipa: 'bitʃ', ex: 'long walks on the beach', exEs: 'paseos largos por la playa', notes: 'Vocal larga /i/. ¡Pronúnciala larga!' },
      { en: 'work from home', es: 'trabajar desde casa', sounds: 'uerk from JÓUM', ipa: 'ˈwərk frəm ˈhoʊm', ex: 'I work from home on Wednesdays.', exEs: 'Trabajo desde casa los miércoles.', notes: '' },
      { en: 'photography', es: 'fotografía (la actividad)', sounds: 'fo-TÁ-gra-fi', ipa: 'fəˈtɑɡrəfi', ex: 'I love photography.', exEs: 'Me encanta la fotografía.', notes: 'Acento: pho-TOG-ra-phy.' },
      { en: 'practice', es: 'practicar', sounds: 'PRÆK-tis', ipa: 'ˈpræktɪs', ex: 'I want to practice my Spanish.', exEs: 'Quiero practicar mi español.', notes: 'Reino Unido: practise (verbo).' }
    ] },
    { type: 'secrets', items: [
      { t: 'who is = que tiene', d: '"a son, Yuto, who is 6" = un hijo, Yuto, que tiene 6 años. who introduce información sobre una persona.' },
      { t: 'Lee en voz alta', d: 'Leer en voz alta los perfiles te ayuda a fijar estructuras: I\'m…, I live in…, I like…, I don\'t like…' }
    ] },
    { type: 'dialogue', title: '5. Comentando los perfiles', lines: [
      { who: 'Mia', en: 'Look, Sofia is a nurse, like your cousin.', es: 'Mira, Sofia es enfermera, como tu primo.' },
      { who: 'Jordan', en: 'Yes! And Ken is an engineer. He wants to practice Spanish.', es: '¡Sí! Y Ken es ingeniero. Quiere practicar español.' },
      { who: 'Mia', en: 'Perfect for you!', es: '¡Perfecto para ti!' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Perfil A: ¿De dónde es Sofia?', options: ['Miami', 'Bogotá, Colombia', 'Lima, Perú'], answer: 1, explain: '"I\'m from Bogotá, Colombia."' },
    { type: 'mc', local: true, q: 'Perfil A: ¿Qué hace Sofia los viernes?', options: ['Trabaja en el hospital', 'Estudia inglés', 'Va a la playa'], answer: 1, explain: '"On Fridays I study English".' },
    { type: 'mc', local: true, q: 'Perfil A: ¿Qué NO le gusta a Sofia?', options: ['la comida italiana', 'el clima frío', 'la salsa'], answer: 1, explain: '"I don\'t like cold weather!"' },
    { type: 'fill', local: true, q: 'Perfil A: Sofia\'s dog is called ___.', answers: ['Coco'], explain: 'our dog, Coco.' },
    { type: 'mc', local: true, q: 'Perfil B: ¿Cuántos hijos tiene Ken?', options: ['uno', 'dos', 'tres'], answer: 1, explain: 'a son and a daughter.' },
    { type: 'mc', local: true, q: 'Perfil B: ¿Qué día trabaja Ken desde casa?', options: ['los lunes', 'los miércoles', 'los viernes'], answer: 1, explain: '"on Wednesdays".' },
    { type: 'mc', q: 'Para encontrar rápido la edad de alguien en un texto, buscas…', options: ['números', 'verbos', 'adjetivos'], answer: 0, explain: 'Scanning.' }
  ],
  test: [
    { type: 'mc', local: true, q: 'Perfil A: ¿Cuántos años tiene Sofia?', options: ['25', '28', '35'], answer: 1, explain: '28.' },
    { type: 'mc', local: true, q: 'Perfil A: ¿Dónde vive Sofia?', options: ['en Bogotá', 'en Miami', 'en Tokio'], answer: 1, explain: 'I live in Miami.' },
    { type: 'mc', local: true, q: 'Perfil A: ¿Cuál es su color favorito?', options: ['amarillo', 'azul', 'rojo'], answer: 0, explain: 'yellow.' },
    { type: 'fill', local: true, q: 'Perfil A: Sofia is a ___ at a children\'s hospital.', answers: ['nurse'], explain: 'nurse.' },
    { type: 'mc', local: true, q: 'Perfil B: ¿De qué ciudad es Ken?', options: ['Tokio', 'Osaka', 'Kioto'], answer: 1, explain: 'from Osaka.' },
    { type: 'mc', local: true, q: 'Perfil B: ¿Qué hace Aiko?', options: ['Es ingeniera', 'Es profesora', 'Es enfermera'], answer: 1, explain: "She's a teacher." },
    { type: 'mc', local: true, q: 'Perfil B: ¿Cuántos años tiene Emi?', options: ['3', '6', '35'], answer: 0, explain: 'Emi, who is 3.' },
    { type: 'mc', local: true, q: 'Perfil B: ¿Cómo se describe Ken?', options: ['un poco tímido pero muy amable', 'muy gracioso', 'perezoso'], answer: 0, explain: "a bit shy, but very friendly." },
    { type: 'mc', q: '"library" significa…', options: ['librería', 'biblioteca'], answer: 1, explain: 'Falso amigo.' },
    { type: 'mc', q: '"I work from home" →', options: ['Trabajo desde casa', 'Trabajo lejos de casa', 'Voy a casa del trabajo'], answer: 0, explain: 'work from home.' }
  ],
  summary: { rules: ['Lee las preguntas primero.', 'Busca números, nombres y palabras clave.', 'Deduce por contexto; no traduzcas todo.'], avoid: ['Detenerte en cada palabra desconocida.'], remember: 'Con A0 ya puedes entender un perfil completo.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Textos originales escritos para esta unidad con estructuras de A0. Transcripciones pendientes de contraste palabra por palabra.'
};
