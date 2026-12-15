export default {
  id: 'A0-031',
  objective: 'Reconocer los sustantivos en inglés y saber que no tienen género gramatical, y distinguir los contables de los incontables más básicos.',
  learn: ['Qué es un sustantivo (noun).', 'Que en inglés las cosas no son masculinas ni femeninas.', 'Sustantivos comunes y propios (mayúscula).', 'Primera idea de contables (a book) e incontables (water).'],
  realLife: 'Los sustantivos son la mayor parte del vocabulario que necesitas al principio: comida, objetos, lugares, personas. Saber que no tienen género te ahorra un montón de trabajo.',
  prereq: ['A0-029 TO BE: Short Answers'],
  sections: [
    { type: 'grammar', title: '1. ¿Qué es un sustantivo?', html: `
<p>Un <b>sustantivo</b> (en inglés <b>noun</b>) es una palabra que nombra una persona, un animal, una cosa, un lugar o una idea.</p>
<table class="t"><tr><th>Tipo</th><th>Ejemplos</th></tr>
<tr><td>Personas</td><td>woman, teacher, friend</td></tr>
<tr><td>Animales</td><td>dog, cat, bird</td></tr>
<tr><td>Cosas</td><td>book, phone, table</td></tr>
<tr><td>Lugares</td><td>house, city, school</td></tr>
<tr><td>Ideas</td><td>love, time, help</td></tr></table>` },
    { type: 'grammar', title: '2. Sin género gramatical', html: `
<p>En español decimos <i>la mesa</i>, <i>el libro</i>, y los adjetivos cambian: <i>mesa blanca</i>, <i>libro blanco</i>. En inglés <b>no hay género</b> para las cosas:</p>
<ul><li><b>the</b> table, <b>the</b> book (un solo artículo "the")</li>
<li>a <b>white</b> table, a <b>white</b> book (el adjetivo no cambia)</li></ul>
<p>Algunas personas sí tienen palabras distintas: <i>man / woman, boy / girl, brother / sister</i>. Pero muchas profesiones son iguales: <i>a teacher</i> = profesor o profesora.</p>` },
    { type: 'grammar', title: '3. Propios y comunes', html: `
<p>Los <b>nombres propios</b> van con mayúscula, igual que en español: <i>Ana, Lima, Peru</i>. Pero el inglés usa mayúscula en más casos: <b>días</b> (Monday), <b>meses</b> (January), <b>idiomas y nacionalidades</b> (English, Peruvian). Lo practicarás en los módulos 5 y 7.</p>` },
    { type: 'grammar', title: '4. Contables e incontables (primera idea)', html: `
<p><b>Contables:</b> se pueden contar (one book, two books). En singular necesitan <b>a/an</b>: <i>a book</i>.</p>
<p><b>Incontables:</b> no se cuentan con números porque son masas o ideas: <i>water, rice, money, music, information</i>. No llevan a/an ni plural: <i>water</i>, no "a water" ni "waters" (salvo usos especiales).</p>
<p>Ojo: <b>information</b>, <b>advice</b> y <b>furniture</b> son incontables en inglés aunque en español sí se cuentan ("informaciones", "consejos", "muebles").</p>` },
    { type: 'vocab', title: '5. Vocabulario', items: [
      { en: 'noun', es: 'sustantivo', sounds: 'náun', ipa: 'naʊn', ex: '"Book" is a noun.', exEs: '"Book" es un sustantivo.', notes: '' },
      { en: 'woman', es: 'mujer', sounds: 'UÚ-men (u corta)', ipa: 'ˈwʊmən', ex: 'She is a woman.', exEs: 'Ella es una mujer.', notes: 'Plural women /ˈwɪmɪn/: cambia el sonido de la primera vocal.' },
      { en: 'man', es: 'hombre', sounds: 'mæn', ipa: 'mæn', ex: 'He is a tall man.', exEs: 'Es un hombre alto.', notes: 'Plural men /mɛn/.' },
      { en: 'book', es: 'libro', sounds: 'buk (u corta)', ipa: 'bʊk', ex: 'The book is on the table.', exEs: 'El libro está en la mesa.', notes: '' },
      { en: 'table', es: 'mesa', sounds: 'TÉI-bol', ipa: 'ˈteɪbəl', ex: 'The table is white.', exEs: 'La mesa es blanca.', notes: '' },
      { en: 'city', es: 'ciudad', sounds: 'SÍ-di (t suave americana)', ipa: 'ˈsɪti', ex: 'Lima is a big city.', exEs: 'Lima es una ciudad grande.', notes: 'En EE. UU. la t entre vocales suena como una r suave del español (flap).' },
      { en: 'water', es: 'agua', sounds: 'UÁ-der (t suave)', ipa: 'ˈwɔtər', ex: 'Water is important.', exEs: 'El agua es importante.', notes: 'Incontable. Muchos americanos dicen /ˈwɑtər/; británico /ˈwɔːtə/.' },
      { en: 'money', es: 'dinero', sounds: 'MÁ-ni', ipa: 'ˈmʌni', ex: 'Money is not everything.', exEs: 'El dinero no lo es todo.', notes: 'Incontable: money is (no "moneys are").' },
      { en: 'information', es: 'información', sounds: 'in-for-MÉI-shon', ipa: 'ˌɪnfərˈmeɪʃən', ex: 'The information is on the website.', exEs: 'La información está en la web.', notes: 'Incontable: nunca "informations".' }
    ] },
    { type: 'pron', title: '6. La t suave americana', html: `<p>En inglés americano, una <b>t entre vocales</b> (sin acento en la sílaba siguiente) suele sonar como la <b>r suave</b> del español en "pero": <i>city</i> ≈ "SÍ-ri", <i>water</i> ≈ "UÁ-rer". Se llama <i>flap</i> y se transcribe a veces [ɾ]. En los diccionarios sigue apareciendo como /t/.</p>`,
      items: [{ en: 'city', ipa: 'ˈsɪti' }, { en: 'water', ipa: 'ˈwɔtər' }, { en: 'woman', ipa: 'ˈwʊmən' }, { en: 'women', ipa: 'ˈwɪmɪn' }] },
    { type: 'secrets', items: [
      { t: 'Una palabra, varios usos', d: 'Muchas palabras inglesas son sustantivo y verbo a la vez: help (ayuda / ayudar), love (amor / amar), water (agua / regar).' },
      { t: 'woman / women', d: 'Se escriben casi igual pero se pronuncian muy distinto: la diferencia está en la PRIMERA vocal: /ˈwʊmən/ vs /ˈwɪmɪn/.' }
    ] },
    { type: 'dialogue', title: '7. Ejemplo real: en la oficina', lines: [
      { who: 'Ana', en: 'Is the information on the table?', es: '¿La información está en la mesa?' },
      { who: 'Leo', en: 'Yes, it is. The book and the phone are there too.', es: 'Sí. El libro y el teléfono también están allí.' },
      { who: 'Ana', en: 'And the water?', es: '¿Y el agua?' },
      { who: 'Leo', en: "It's in the kitchen.", es: 'Está en la cocina.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cuál es un sustantivo?', options: ['happy', 'book', 'is'], answer: 1, explain: 'book nombra una cosa.' },
    { type: 'mc', q: '"La mesa blanca" →', options: ['the white table', 'the whitea table', 'la white table'], answer: 0, explain: 'Sin género: the + white + table.' },
    { type: 'mc', q: '¿Cuál es incontable?', options: ['book', 'water', 'city'], answer: 1, explain: 'water no se cuenta con números.' },
    { type: 'match', pairs: [['woman', 'mujer'], ['money', 'dinero'], ['city', 'ciudad'], ['noun', 'sustantivo']], explain: 'Vocabulario.' },
    { type: 'listen', say: 'women', options: ['woman', 'women'], answer: 1, explain: 'women /ˈwɪmɪn/ (plural).' },
    { type: 'fix', q: 'Corrige: "The informations are here."', answers: ['The information is here', 'The information is here.'], explain: 'information es incontable: is, sin s.' },
    { type: 'speak', say: 'The book is on the table. The water is in the kitchen.', es: 'El libro está en la mesa. El agua está en la cocina.' }
  ],
  test: [
    { type: 'mc', q: '¿Cuál NO es un sustantivo?', options: ['city', 'tired', 'teacher'], answer: 1, explain: 'tired es un adjetivo.' },
    { type: 'mc', q: '"El libro" y "la mesa" usan en inglés…', options: ['el mismo artículo: the', 'artículos distintos', 'ningún artículo'], answer: 0, explain: 'the para todo.' },
    { type: 'mc', q: '"a teacher" puede ser…', options: ['solo profesor', 'solo profesora', 'profesor o profesora'], answer: 2, explain: 'Sin género.' },
    { type: 'mc', q: 'money es…', options: ['contable', 'incontable'], answer: 1, explain: 'Incontable: money is.' },
    { type: 'mc', q: 'Plural de woman:', options: ['womans', 'women', 'womens'], answer: 1, explain: 'women.' },
    { type: 'listen', say: 'woman', options: ['woman', 'women'], answer: 0, explain: 'woman /ˈwʊmən/.' },
    { type: 'listen', say: 'Lima is a big city', options: ['Lima is a big city', 'Lima is a pretty city', 'Lima is a big sea'], answer: 0, explain: 'city.' },
    { type: 'fill', q: 'The information ___ on the website. (is / are)', answers: ['is'], explain: 'Incontable → is.' },
    { type: 'translate', dir: 'es-en', q: 'La mesa es blanca.', answers: ['The table is white', 'The table is white.', "The table's white."], explain: 'the + table; el adjetivo no cambia.' },
    { type: 'translate', dir: 'en-es', q: 'Water is important.', answers: ['El agua es importante', 'El agua es importante.'], explain: 'En español sí lleva artículo: el agua.' }
  ],
  summary: {
    rules: ['noun = persona, animal, cosa, lugar o idea.', 'Las cosas no tienen género: the / a para todo.', 'Contables (a book) vs incontables (water, money, information).'],
    avoid: ['"informations", "moneys".', 'Cambiar el adjetivo por género.'],
    remember: 'En inglés, una mesa y un libro son "it" y llevan el mismo "the".'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Conceptos gramaticales estándar. La descripción de la t suave (flap) es un rasgo ampliamente documentado del inglés americano. Transcripciones pendientes de contraste palabra por palabra.'
};
