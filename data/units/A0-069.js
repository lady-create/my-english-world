export default {
  id: 'A0-069',
  objective: 'Presentar a tu familia en un texto oral o escrito breve, combinando todo el módulo: familia, posesivos, \'s, trabajos, nacionalidad, casa y descripción.',
  learn: ['Estructura de una presentación familiar.', 'This is my… / These are my… para presentar en una foto.', 'Conectores and, but, also.', 'Revisión de errores típicos del módulo.'],
  realLife: 'Mostrar fotos de tu familia y explicar quién es quién es una situación muy común con amigos, compañeros o una familia anfitriona.',
  prereq: ['A0-068 Furniture'],
  sections: [
    { type: 'grammar', title: '1. Estructura', html: `
<ol><li><b>Saludo y tú:</b> Hi! I'm Jordan. I'm Peruvian and I live in Lima.</li>
<li><b>Tamaño de la familia:</b> There are five people in my family.</li>
<li><b>Cada persona:</b> nombre + edad + trabajo + aspecto o carácter: <i>This is my mom, Rosa. She's 55. She's a teacher. She's very kind.</i></li>
<li><b>Casa o mascota:</b> We live in a small apartment. We have a dog. Its name is Max.</li>
<li><b>Cierre:</b> I love my family!</li></ol>` },
    { type: 'grammar', title: '2. Herramientas', html: `
<ul><li><b>This is</b> my brother. / <b>These are</b> my grandparents. (en una foto)</li>
<li><b>also</b> (también) va antes del verbo principal o después de to be: <i>She's <b>also</b> a student.</i></li>
<li>Repaso de errores: <i>my parents</i> (no fathers); <i>Ana and <b>her</b> husband</i>; <i>She's <b>a</b> nurse</i>; <i>He's <b>40</b></i> (no "has 40 years").</li></ul>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'family', es: 'familia', sounds: 'FÆ-mi-li', ipa: 'ˈfæməli', ex: 'I love my family.', exEs: 'Amo a mi familia.', notes: 'Muchos lo dicen en 2 sílabas: FAM-ly.' },
      { en: 'also', es: 'también', sounds: 'ÓL-sou', ipa: 'ˈɔlsoʊ', ex: "She's also a student.", exEs: 'También es estudiante.', notes: 'Al final de frase: too.' },
      { en: 'pet', es: 'mascota', sounds: 'pet', ipa: 'pɛt', ex: 'Do you have a pet?', exEs: '¿Tienes mascota?', notes: '' },
      { en: 'married', es: 'casado/a', sounds: 'MÉ-rid', ipa: 'ˈmɛrid', ex: 'My sister is married.', exEs: 'Mi hermana está casada.', notes: '' },
      { en: 'single', es: 'soltero/a', sounds: 'SÍN-gol', ipa: 'ˈsɪŋɡəl', ex: "My brother is single.", exEs: 'Mi hermano es soltero.', notes: '' },
      { en: 'together', es: 'juntos/as', sounds: 'tu-GÉ-der', ipa: 'təˈɡɛðər', ex: 'We live together.', exEs: 'Vivimos juntos.', notes: '' },
      { en: 'photo', es: 'foto', sounds: 'FÓU-dou', ipa: 'ˈfoʊtoʊ', ex: 'This is a photo of my family.', exEs: 'Esta es una foto de mi familia.', notes: '' }
    ] },
    { type: 'text', title: '4. Modelo de lectura', html: `
<p><i>Hi! I'm Jordan. I'm Peruvian and I live in Lima with my family. There are four people in my family. This is my mom, Rosa. She's 55 and she's a teacher. She has short black hair and she's very kind. This is my dad, Juan. He's an engineer. He's tall and funny. And this is my little brother, Luis. He's 17. He's a student and he's a bit shy. We live in an apartment near the beach. We also have a cat. Its name is Luna. I love my family!</i></p>
<p class="small muted">Traducción: ¡Hola! Soy Jordan. Soy peruana y vivo en Lima con mi familia. Somos cuatro. Esta es mi mamá, Rosa. Tiene 55 años y es profesora. Tiene el pelo corto y negro y es muy buena. Este es mi papá, Juan. Es ingeniero. Es alto y gracioso. Y este es mi hermano menor, Luis. Tiene 17. Es estudiante y es un poco tímido. Vivimos en un departamento cerca de la playa. También tenemos una gata. Se llama Luna. ¡Amo a mi familia!</p>` },
    { type: 'pron', title: '5. Lee el modelo en voz alta', html: `<p>Escucha frase por frase y repite. Cuida: <b>she's</b> /ʃiz/, <b>he's</b> /hiz/, <b>its</b> /ɪts/, <b>family</b>, <b>engineer</b>.</p>`,
      items: [{ en: 'family', ipa: 'ˈfæməli' }, { en: "she's", ipa: 'ʃiz' }, { en: "He's an engineer.", ipa: 'hiz ən ˌɛndʒɪˈnɪr' }, { en: 'together', ipa: 'təˈɡɛðər' }] },
    { type: 'secrets', items: [
      { t: 'little brother / big sister', d: 'Para hermano menor y hermana mayor es muy natural decir my little brother / my big sister. Más formal: younger / older.' },
      { t: 'I love my family', d: 'love se usa con naturalidad para la familia y amigos. Para cosas: I love pizza (me encanta).' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: con la familia anfitriona', lines: [
      { who: 'Host', en: 'Is that your family?', es: '¿Esa es tu familia?' },
      { who: 'Jordan', en: "Yes! These are my parents, and this is my little brother.", es: '¡Sí! Estos son mis padres, y este es mi hermano menor.' },
      { who: 'Host', en: 'Your mom is beautiful. What does she do?', es: 'Tu mamá es muy guapa. ¿A qué se dedica?' },
      { who: 'Jordan', en: "She's a teacher. My dad is an engineer.", es: 'Es profesora. Mi papá es ingeniero.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'En una foto, para presentar a tus abuelos:', options: ['This is my grandparents.', 'These are my grandparents.'], answer: 1, explain: 'Plural → These are.' },
    { type: 'mc', q: '"También es estudiante" →', options: ["She's also a student.", 'She also is student.', "Also she's student."], answer: 0, explain: 'to be + also.' },
    { type: 'mc', q: '"Somos cuatro en mi familia" →', options: ['There are four people in my family.', 'We are four in my family.'], answer: 0, explain: 'There are… es lo más natural.' },
    { type: 'match', pairs: [['married', 'casado'], ['single', 'soltero'], ['together', 'juntos'], ['pet', 'mascota']], explain: 'Vocabulario.' },
    { type: 'listen', say: 'This is my little brother', options: ['This is my little brother', 'This is my little sister', 'These are my brothers'], answer: 0, explain: 'little brother.' },
    { type: 'fix', q: 'Corrige: "My mother has 55 years and she is teacher."', answers: ['My mother is 55 and she is a teacher', 'My mother is 55 and she is a teacher.', "My mother is 55 and she's a teacher.", 'My mother is 55 years old and she is a teacher.', "My mother's 55 and she's a teacher."], explain: 'to be + edad; a + profesión.' },
    { type: 'write', q: 'Escribe la presentación de tu familia (6–8 frases) siguiendo la estructura.', model: "Hi! I'm Jordan. I'm Peruvian and I live in Lima. There are four people in my family. This is my mom, Rosa. She's 55 and she's a teacher. She's very kind. We live in an apartment. I love my family!", checklist: ['¿This is / These are?', '¿a/an con profesiones?', '¿his/her según el dueño?', '¿edad con to be?', '¿Mayúsculas en nombres y nacionalidades?'] }
  ],
  test: [
    { type: 'mc', q: 'Juan and ___ wife are from Cusco.', options: ['his', 'her', 'their'], answer: 0, explain: 'Dueño Juan → his.' },
    { type: 'mc', q: "\"la casa de mis abuelos\" →", options: ["my grandparents' house", "my grandparent's houses", "the house my grandparents"], answer: 0, explain: "grandparents'." },
    { type: 'mc', q: 'We have a dog. ___ name is Max.', options: ["It's", 'Its', 'His only'], answer: 1, explain: 'its.' },
    { type: 'mc', q: '"Mi hermano es ingeniero" →', options: ['My brother is engineer.', 'My brother is an engineer.', 'My brother is a engineer.'], answer: 1, explain: 'an engineer.' },
    { type: 'mc', q: '"Mi hermana está casada" →', options: ['My sister is married.', 'My sister has married.', 'My sister is marry.'], answer: 0, explain: 'is married.' },
    { type: 'listen', say: 'These are my parents', options: ['These are my parents', 'This is my parent', 'Those are my parents'], answer: 0, explain: 'These are.' },
    { type: 'listen', say: "She's also a student", options: ["She's also a student", "She's a student too", "She's always a student"], answer: 0, explain: 'also.' },
    { type: 'order', words: ['in', 'family', 'my', 'There', 'five', 'are', 'people'], answer: 'There are five people in my family', explain: 'There are + número + people + in my family.' },
    { type: 'translate', dir: 'es-en', q: 'Vivimos juntos en un departamento.', answers: ['We live together in an apartment', 'We live together in an apartment.', 'We live in an apartment together', 'We live in an apartment together.', 'We live together in a flat.'], explain: 'together, an apartment.' },
    { type: 'translate', dir: 'es-en', q: 'Amo a mi familia.', answers: ['I love my family', 'I love my family.', 'I love my family!'], explain: 'I love my family.' }
  ],
  summary: { rules: ['This is / These are para presentar.', 'Nombre, edad, trabajo y carácter de cada persona.', 'also, and, but para unir.'], avoid: ['"has 55 years".', '"is teacher".', 'his/her confundidos.'], remember: 'Escríbelo una vez y léelo en voz alta: tendrás tu primera presentación familiar en inglés.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Unidad de integración con estructuras del módulo. Texto modelo original. Transcripciones pendientes de contraste palabra por palabra.'
};
