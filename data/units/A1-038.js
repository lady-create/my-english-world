export default {
  id: 'A1-038',
  objective: 'Hablar de la familia extendida y política: grandparents, aunts, uncles, cousins, in-laws, step-family.',
  learn: [
    'Unos 16 términos de parentesco más allá de la familia nuclear.',
    'Los parientes políticos con -in-law (mother-in-law).',
    'Las familias reconstituidas: stepmother, half-brother.',
    'Que cousin sirve para primo y prima, y que "parents" no es "parientes".'
  ],
  realLife: 'Para presentar a tu familia en una reunión, contar quién viene a tu cumpleaños o hablar de bodas, bautizos y fiestas familiares.',
  prereq: ['A1-033 Possessive Adjectives', 'A1-035 Whose? and Possessive \'s', 'A0 La familia'],
  sections: [
    { type: 'text', title: '1. Familia extendida', html: `
<table class="t"><tr><th>Inglés</th><th>Español</th><th>Pareja (sin género / masc. / fem.)</th></tr>
<tr><td>grandparents</td><td>abuelos</td><td>grandfather (grandpa) / grandmother (grandma)</td></tr>
<tr><td>grandchildren</td><td>nietos</td><td>grandson / granddaughter</td></tr>
<tr><td>—</td><td>tíos</td><td>uncle / aunt</td></tr>
<tr><td>cousin</td><td>primo, prima</td><td>(igual para ambos)</td></tr>
<tr><td>—</td><td>sobrinos</td><td>nephew / niece</td></tr>
<tr><td>siblings</td><td>hermanos (mixto)</td><td>brother / sister</td></tr></table>
<p><b>Falso amigo:</b> <i>parents</i> = padres (mamá y papá). "Parientes" = <i>relatives</i>. ✗ <i>I have many parents in Lima</i> → ✓ <i>I have many relatives in Lima.</i></p>
<p><b>"Tíos" y "sobrinos" mixtos:</b> en inglés no hay una palabra: se dice <i>my aunt and uncle</i>, <i>my nieces and nephews</i>.</p>` },
    { type: 'text', title: '2. Familia política y reconstituida', html: `
<p><b>-in-law</b> = parientes por matrimonio:</p>
<ul><li><i>mother-in-law / father-in-law</i> — suegra / suegro</li>
<li><i>sister-in-law / brother-in-law</i> — cuñada / cuñado</li>
<li><i>daughter-in-law / son-in-law</i> — nuera / yerno</li>
<li>Plural: <i>sisters-in-law</i> (la -s va en la palabra principal); <i>my in-laws</i> = mis suegros (o la familia política).</li></ul>
<p><b>step-</b> = por un nuevo matrimonio de un padre: <i>stepmother</i> (madrastra; sin la connotación negativa del español), <i>stepfather</i>, <i>stepson</i>, <i>stepsister</i>.<br>
<b>half-</b> = con un solo padre en común: <i>half-brother, half-sister</i> (medio hermano).</p>
<p><b>Otras:</b> <i>great-grandmother</i> (bisabuela), <i>godmother / godfather</i> (madrina / padrino), <i>only child</i> (hijo único).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'relatives', es: 'parientes, familiares', sounds: 'RÉ-la-tivz', ipa: 'ˈrɛlətɪvz', ex: 'I have a lot of relatives in Cusco.', exEs: 'Tengo muchos familiares en Cusco.', notes: '≠ parents (padres).' },
      { en: 'grandparents', es: 'abuelos', sounds: 'GRÁN-pe-rents', ipa: 'ˈɡrænˌpɛrənts', ex: 'My grandparents live in the country.', exEs: 'Mis abuelos viven en el campo.', notes: 'La d casi no se pronuncia.' },
      { en: 'aunt', es: 'tía', sounds: 'ant', ipa: 'ænt', ex: 'My aunt is a teacher.', exEs: 'Mi tía es profesora.', notes: 'US: suena igual que ant (hormiga). UK: /ɑːnt/.' },
      { en: 'uncle', es: 'tío', sounds: 'ÁN-kel', ipa: 'ˈʌŋkəl', ex: 'My uncle has a farm.', exEs: 'Mi tío tiene una granja.', notes: '/ŋk/.' },
      { en: 'cousin', es: 'primo, prima', sounds: 'KÁ-zen', ipa: 'ˈkʌzən', ex: 'My cousin is getting married.', exEs: 'Mi prima se va a casar.', notes: 'ou = /ʌ/, s = /z/.' },
      { en: 'nephew', es: 'sobrino', sounds: 'NÉ-fiu', ipa: 'ˈnɛfju', ex: 'My nephew is five.', exEs: 'Mi sobrino tiene cinco años.', notes: 'ph = /f/.' },
      { en: 'niece', es: 'sobrina', sounds: 'nís', ipa: 'nis', ex: 'Her niece lives in Spain.', exEs: 'Su sobrina vive en España.', notes: 'Vocal larga.' },
      { en: 'mother-in-law', es: 'suegra', sounds: 'MÁ-der-in-lo', ipa: 'ˈmʌðər ɪn ˌlɔ', ex: 'My mother-in-law cooks very well.', exEs: 'Mi suegra cocina muy bien.', notes: 'Plural: mothers-in-law.' },
      { en: 'brother-in-law', es: 'cuñado', sounds: 'BRÁ-der-in-lo', ipa: 'ˈbrʌðər ɪn ˌlɔ', ex: 'My brother-in-law is from Mexico.', exEs: 'Mi cuñado es de México.', notes: 'sister-in-law = cuñada.' },
      { en: 'stepmother', es: 'madrastra (esposa del padre)', sounds: 'STÉP-ma-der', ipa: 'ˈstɛpˌmʌðər', ex: 'I get along well with my stepmother.', exEs: 'Me llevo bien con la esposa de mi papá.', notes: 'Neutro en inglés, sin tono negativo.' },
      { en: 'half-sister', es: 'media hermana', sounds: 'jaf-SÍS-ter', ipa: 'ˈhæf ˌsɪstər', ex: 'I have a half-sister.', exEs: 'Tengo una media hermana.', notes: 'half: la l es muda.' },
      { en: 'only child', es: 'hijo único, hija única', sounds: 'ÓUN-li CHÁILD', ipa: 'ˈoʊnli ˈtʃaɪld', ex: "I'm an only child.", exEs: 'Soy hija única.', notes: 'an only child.' },
      { en: 'get along with', es: 'llevarse bien con', sounds: 'guet a-LÓNG uiz', ipa: 'ɡɛt əˈlɔŋ wɪð', ex: 'I get along with my in-laws.', exEs: 'Me llevo bien con mis suegros.', notes: 'Muy útil para hablar de relaciones.' },
      { en: 'get married', es: 'casarse', sounds: 'guet MÉ-rid', ipa: 'ɡɛt ˈmɛrid', ex: 'They are getting married in May.', exEs: 'Se casan en mayo.', notes: 'married TO (no "with").' }
    ] },
    { type: 'pron', title: '4. Pronunciación', html: `<p>Cuidado con <i>cousin</i> /ˈkʌzən/ ("KÁ-zen", no "kú-sin"), <i>aunt</i> /ænt/ y <i>niece</i> /nis/.</p>`,
      items: [{ en: 'cousin', ipa: 'ˈkʌzən' }, { en: 'aunt and uncle', ipa: 'ˈænt ən ˈʌŋkəl' }, { en: 'nephew and niece', ipa: 'ˈnɛfju ən ˈnis' }, { en: 'my mother-in-law', ipa: 'maɪ ˈmʌðər ɪn ˌlɔ' }] },
    { type: 'secrets', items: [
      { t: 'Parents ≠ parientes', d: 'Uno de los falsos amigos más famosos. Para la familia en general: relatives, family o my folks (informal).' },
      { t: 'Step- sin drama', d: 'En inglés stepmother y stepfather son palabras neutras y comunes. "Madrastra" en español tiene una carga negativa que en inglés no existe.' },
      { t: 'Primos segundos', d: 'second cousin = primo segundo. Y en EE. UU. es común llamar "cousin" a primos lejanos sin especificar.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: en una boda', lines: [
      { who: 'Guest', en: 'Hi! How do you know the bride?', es: '¡Hola! ¿De dónde conoces a la novia?' },
      { who: 'You', en: "She's my cousin. Her mom is my aunt.", es: 'Es mi prima. Su mamá es mi tía.' },
      { who: 'Guest', en: "Oh, nice! I'm the groom's brother-in-law.", es: '¡Ah, qué bien! Yo soy el cuñado del novio.' },
      { who: 'You', en: 'Is that your family over there?', es: '¿Esa es tu familia de allá?' },
      { who: 'Guest', en: 'Yes, my wife, our kids and my in-laws. We have a lot of relatives here!', es: 'Sí, mi esposa, nuestros hijos y mis suegros. ¡Tenemos muchos familiares aquí!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"parientes" =', options: ['parents', 'relatives', 'kids'], answer: 1, explain: 'relatives.' },
    { type: 'mc', q: 'The daughter of my brother is my ___.', options: ['nephew', 'niece', 'cousin'], answer: 1, explain: 'niece = sobrina.' },
    { type: 'mc', q: 'My mother\'s sister is my ___.', options: ['aunt', 'uncle', 'niece'], answer: 0, explain: 'aunt = tía.' },
    { type: 'mc', q: '"suegra" =', options: ['stepmother', 'mother-in-law', 'grandmother'], answer: 1, explain: 'mother-in-law.' },
    { type: 'fill', q: 'My uncle\'s son is my ___.', answers: ['cousin'], explain: 'cousin.' },
    { type: 'fill', q: "I'm an only ___. (hija única)", answers: ['child'], explain: 'only child.' },
    { type: 'match', pairs: [['grandson', 'nieto'], ['brother-in-law', 'cuñado'], ['half-brother', 'medio hermano'], ['great-grandmother', 'bisabuela']], explain: 'Parentescos.' },
    { type: 'fix', q: 'Corrige: "I have many parents in Lima." (familiares)', answers: ['I have many relatives in Lima', 'I have a lot of relatives in Lima'], explain: 'relatives.' },
    { type: 'translate', dir: 'es-en', q: 'Me llevo bien con mis suegros.', answers: ['I get along with my in-laws', 'I get along well with my in-laws', 'I get on well with my in-laws'], explain: 'get along with + in-laws.' },
    { type: 'speak', say: 'My aunt and uncle live in Cusco. My cousin is getting married. I get along with my in-laws.', es: 'Mis tíos viven en Cusco. Mi prima se casa. Me llevo bien con mis suegros.' }
  ],
  test: [
    { type: 'mc', q: 'My sister\'s son is my ___.', options: ['niece', 'nephew', 'cousin'], answer: 1, explain: 'nephew.' },
    { type: 'mc', q: 'My husband\'s brother is my ___.', options: ['stepbrother', 'brother-in-law', 'half-brother'], answer: 1, explain: 'brother-in-law.' },
    { type: 'mc', q: 'Plural de "sister-in-law":', options: ['sister-in-laws', 'sisters-in-law', 'sisters-in-laws'], answer: 1, explain: 'La -s va en sister.' },
    { type: 'mc', q: '"cousin" se usa para…', options: ['solo primo', 'solo prima', 'primo y prima'], answer: 2, explain: 'Sin género.' },
    { type: 'mc', q: '"stepfather" es…', options: ['el padrino', 'el esposo de tu mamá', 'el suegro'], answer: 1, explain: 'Por nuevo matrimonio.' },
    { type: 'fill', q: 'My grandparents have six ___. (nietos)', answers: ['grandchildren', 'grandkids'], explain: 'grandchildren.' },
    { type: 'fill', q: 'They are getting ___ in May. (casarse)', answers: ['married'], explain: 'get married.' },
    { type: 'fix', q: 'Corrige: "She is married with my cousin."', answers: ['She is married to my cousin', "She's married to my cousin"], explain: 'married TO.' },
    { type: 'translate', dir: 'es-en', q: 'Mi tía es profesora.', answers: ['My aunt is a teacher'], explain: 'aunt + a teacher.' },
    { type: 'translate', dir: 'es-en', q: 'Soy hija única.', answers: ["I'm an only child", 'I am an only child'], explain: 'an only child.' }
  ],
  summary: {
    rules: ['aunt/uncle, cousin, nephew/niece, grandparents/grandchildren.', '-in-law = familia política (plural: sisters-in-law).', 'step- = por nuevo matrimonio; half- = un padre en común.', 'relatives = parientes (≠ parents).'],
    avoid: ['"parents" por "parientes".', '"married with".', '"cousine" para prima.'],
    remember: 'cousin /ˈkʌzən/ sirve para primo y prima.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Family (vocabulary)', url: 'https://dictionary.cambridge.org/topics/family-and-relationships/' },
    { name: "Oxford Learner's Dictionaries — aunt (American pronunciation)", url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/aunt' }
  ],
  verification: 'Vocabulario contrastado con Cambridge y Oxford (aunt con /æ/ en inglés americano general). Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
