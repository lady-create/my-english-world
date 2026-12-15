export default {
  id: 'A0-061',
  objective: 'Nombrar a los miembros de la familia en inglés, incluidas las palabras que agrupan (parents, siblings, grandparents).',
  learn: ['Familia cercana: mother, father, sister, brother, son, daughter.', 'Palabras de grupo: parents, children, siblings, grandparents.', 'Familia extendida básica: aunt, uncle, cousin.', 'Formas cariñosas: mom, dad, grandma, grandpa.'],
  realLife: 'Hablar de la familia es uno de los primeros temas en cualquier conversación social en inglés.',
  prereq: ['A0-059 Word Stress'],
  sections: [
    { type: 'grammar', title: '1. El árbol básico', html: `
<table class="t"><tr><th>Femenino</th><th>Masculino</th><th>Grupo (sin género)</th></tr>
<tr><td>mother (mom)</td><td>father (dad)</td><td>parents (padres)</td></tr>
<tr><td>daughter</td><td>son</td><td>children (hijos)</td></tr>
<tr><td>sister</td><td>brother</td><td>siblings (hermanos)</td></tr>
<tr><td>grandmother (grandma)</td><td>grandfather (grandpa)</td><td>grandparents (abuelos)</td></tr>
<tr><td>wife</td><td>husband</td><td>— (spouses / a couple)</td></tr>
<tr><td>aunt</td><td>uncle</td><td>—</td></tr>
<tr><td colspan="2">cousin (primo o prima: ¡igual!)</td><td>cousins</td></tr></table>
<p><b>Ojo:</b> "mis hermanos" (chicos y chicas) no es "my brothers" si hay una hermana: se dice <b>my brothers and sisters</b> o <b>my siblings</b>.</p>` },
    { type: 'vocab', title: '2. Vocabulario', items: [
      { en: 'mother', es: 'madre', sounds: 'MÁ-der (d suave)', ipa: 'ˈmʌðər', ex: 'My mother is a doctor.', exEs: 'Mi madre es médica.', notes: 'Informal EE. UU.: mom; Reino Unido: mum.' },
      { en: 'father', es: 'padre', sounds: 'FÁ-der', ipa: 'ˈfɑðər', ex: 'My father is 60.', exEs: 'Mi padre tiene 60.', notes: 'Informal: dad.' },
      { en: 'parents', es: 'padres (papá y mamá)', sounds: 'PÉ-rents', ipa: 'ˈpɛrənts', ex: 'My parents are from Cusco.', exEs: 'Mis padres son de Cusco.', notes: 'Falso amigo: parientes = relatives.' },
      { en: 'daughter', es: 'hija', sounds: 'DÓ-der', ipa: 'ˈdɔtər', ex: 'She is my daughter.', exEs: 'Ella es mi hija.', notes: 'gh no suena.' },
      { en: 'son', es: 'hijo', sounds: 'san', ipa: 'sʌn', ex: 'My son is ten.', exEs: 'Mi hijo tiene diez.', notes: 'Suena igual que sun.' },
      { en: 'siblings', es: 'hermanos (sin género)', sounds: 'SÍ-blings', ipa: 'ˈsɪblɪŋz', ex: 'I have two siblings.', exEs: 'Tengo dos hermanos.', notes: 'Algo formal; en conversación: brothers and sisters.' },
      { en: 'grandmother', es: 'abuela', sounds: 'GRÆN-ma-der', ipa: 'ˈɡrænˌmʌðər', ex: 'My grandmother is 85.', exEs: 'Mi abuela tiene 85.', notes: 'La d de grand casi no suena. Informal: grandma.' },
      { en: 'grandfather', es: 'abuelo', sounds: 'GRÆN-fa-der', ipa: 'ˈɡrænˌfɑðər', ex: 'My grandfather is funny.', exEs: 'Mi abuelo es gracioso.', notes: 'Informal: grandpa.' },
      { en: 'husband', es: 'esposo', sounds: 'JÁZ-bend', ipa: 'ˈhʌzbənd', ex: 'Her husband is Canadian.', exEs: 'Su esposo es canadiense.', notes: 's suena /z/.' },
      { en: 'wife', es: 'esposa', sounds: 'uáif', ipa: 'waɪf', ex: 'His wife is a nurse.', exEs: 'Su esposa es enfermera.', notes: 'Plural: wives.' },
      { en: 'aunt', es: 'tía', sounds: 'ænt (EE. UU.)', ipa: 'ænt', ex: 'My aunt lives in Lima.', exEs: 'Mi tía vive en Lima.', notes: 'En EE. UU. suena como ant (hormiga); muchos (y el británico) dicen /ɑnt/.' },
      { en: 'uncle', es: 'tío', sounds: 'ÁN-kol', ipa: 'ˈʌŋkəl', ex: 'My uncle is a teacher.', exEs: 'Mi tío es profesor.', notes: '' },
      { en: 'cousin', es: 'primo/a', sounds: 'KÁ-zin', ipa: 'ˈkʌzən', ex: 'My cousin Ana is 20.', exEs: 'Mi prima Ana tiene 20.', notes: 'Igual para chico y chica.' }
    ] },
    { type: 'pron', title: '3. El sonido /ʌ/ y /ð/', html: `<p><b>mother, brother, son, cousin, uncle, husband</b> tienen la vocal /ʌ/ (una "a" corta y relajada), aunque se escriban con o o u. <b>mother, father, brother</b> tienen /ð/.</p>`,
      items: [{ en: 'mother', ipa: 'ˈmʌðər' }, { en: 'brother', ipa: 'ˈbrʌðər' }, { en: 'cousin', ipa: 'ˈkʌzən' }, { en: 'daughter', ipa: 'ˈdɔtər' }] },
    { type: 'secrets', items: [
      { t: 'in-laws', d: 'La familia política se forma con -in-law: mother-in-law (suegra), brother-in-law (cuñado).' },
      { t: 'only child', d: 'Hijo/a único/a = an only child: I\'m an only child.' }
    ] },
    { type: 'dialogue', title: '4. Ejemplo real: mirando fotos', lines: [
      { who: 'Ken', en: 'Who is she?', es: '¿Quién es ella?' },
      { who: 'Jordan', en: "She's my aunt, and he is my uncle.", es: 'Es mi tía, y él es mi tío.' },
      { who: 'Ken', en: 'And the children?', es: '¿Y los niños?' },
      { who: 'Jordan', en: "They're my cousins, Luis and Sofía.", es: 'Son mis primos, Luis y Sofía.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"hija" →', options: ['daughter', 'doctor', 'sister'], answer: 0, explain: 'daughter.' },
    { type: 'mc', q: '"prima" →', options: ['cousine', 'cousin', 'niece'], answer: 1, explain: 'cousin (igual para ambos).' },
    { type: 'mc', q: '"mis padres" →', options: ['my fathers', 'my parents', 'my relatives'], answer: 1, explain: 'parents.' },
    { type: 'match', pairs: [['aunt', 'tía'], ['uncle', 'tío'], ['husband', 'esposo'], ['wife', 'esposa']], explain: 'Familia.' },
    { type: 'listen', say: 'my grandmother', options: ['my grandmother', 'my grandfather', 'my godmother'], answer: 0, explain: 'grandmother.' },
    { type: 'fill', q: 'My mother\'s mother is my ___.', answers: ['grandmother', 'grandma'], explain: 'grandmother.' },
    { type: 'speak', say: 'My parents are Rosa and Juan. I have one brother and one sister.', es: 'Mis padres son Rosa y Juan. Tengo un hermano y una hermana.' }
  ],
  test: [
    { type: 'mc', q: '"hijo" →', options: ['sun', 'son', 'sum'], answer: 1, explain: 'son (suena igual que sun).' },
    { type: 'mc', q: '"abuelos" →', options: ['grandparents', 'grandfathers', 'old parents'], answer: 0, explain: 'grandparents.' },
    { type: 'mc', q: '"Tengo 2 hermanos" (un chico, una chica) →', options: ['I have two brothers.', 'I have a brother and a sister.'], answer: 1, explain: 'brothers solo si son varones.' },
    { type: 'mc', q: '"relatives" significa…', options: ['padres', 'parientes', 'relatos'], answer: 1, explain: 'relatives = parientes.' },
    { type: 'mc', q: '"suegra" →', options: ['mother-in-law', 'second mother', 'law mother'], answer: 0, explain: 'mother-in-law.' },
    { type: 'listen', say: 'daughter', options: ['daughter', 'doctor', 'dollar'], answer: 0, explain: 'daughter /ˈdɔtər/.' },
    { type: 'listen', say: 'my uncle', options: ['my uncle', 'my ankle', 'my aunt'], answer: 0, explain: 'uncle.' },
    { type: 'listen-type', say: 'brother', answers: ['brother'], explain: 'brother.' },
    { type: 'fill', q: "My father's sister is my ___.", answers: ['aunt'], explain: 'aunt.' },
    { type: 'translate', dir: 'es-en', q: 'Mi hermano es alto.', answers: ['My brother is tall', 'My brother is tall.', "My brother's tall."], explain: 'brother.' }
  ],
  summary: { rules: ['parents = padres; relatives = parientes.', 'cousin sin género.', 'brothers and sisters / siblings para grupos mixtos.'], avoid: ['"my fathers" por mis padres.', 'Confundir son y sun en la escritura.'], remember: 'mom/dad (EE. UU.), mum/dad (Reino Unido).' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar. La variación de aunt (/ænt/ y /ɑnt/) en EE. UU. está ampliamente documentada. Transcripciones pendientes de contraste palabra por palabra.'
};
