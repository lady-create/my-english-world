export default {
  id: 'A1-003',
  objective: 'Pronunciar correctamente la -s de la tercera persona: /s/, /z/ o /ɪz/, según el último sonido del verbo.',
  learn: [
    'Que la -s final tiene tres pronunciaciones y no depende de la letra, sino del sonido.',
    'Cuándo suena /s/ (works), /z/ (lives) y /ɪz/ (watches).',
    'Las pronunciaciones especiales de does y says.',
    'Que la misma regla vale para los plurales y el posesivo \'s.'
  ],
  realLife: 'Una -s bien pronunciada hace que te entiendan al instante. Muchos hispanohablantes la "comen" y el oyente no sabe si hablas de una persona o de varias.',
  prereq: ['A1-002 Third Person -s: Spelling', 'A0-005 Meet the IPA'],
  sections: [
    { type: 'text', title: '1. Sonoro o sordo: el secreto de la -s', html: `
<p>Pon dos dedos en tu garganta y di "sssss" y luego "zzzzz". Con la z sientes vibración: es un sonido <b>sonoro</b>. Con la s no vibra: es <b>sordo</b>. La -s final se adapta al último sonido del verbo:</p>
<table class="t"><tr><th>Último sonido del verbo</th><th>-s suena</th><th>Ejemplos</th></tr>
<tr><td>Sordo: /p/ /t/ /k/ /f/ /θ/</td><td><b>/s/</b></td><td>stops, works, eats, laughs</td></tr>
<tr><td>Sonoro: vocales, /b/ /d/ /ɡ/ /v/ /l/ /m/ /n/ /ŋ/ /r/</td><td><b>/z/</b></td><td>lives, plays, goes, runs, calls, reads</td></tr>
<tr><td>Silbante: /s/ /z/ /ʃ/ /ʒ/ /tʃ/ /dʒ/</td><td><b>/ɪz/</b> (sílaba extra)</td><td>misses, uses, washes, watches, changes</td></tr></table>
<p>Fíjate en que manda el <b>sonido</b>, no la letra: <i>make</i> termina en la letra e, pero en el sonido /k/, por eso <i>makes</i> = /meɪks/. Y <i>use</i> termina en /z/, por eso <i>uses</i> = /ˈjuzɪz/.</p>` },
    { type: 'grammar', title: '2. Cómo aplicarlo sin pensar demasiado', html: `
<ol><li><b>¿El verbo termina en un sonido "silbante" (s, z, sh, ch, j)?</b> Añade una sílaba: /ɪz/. Este es el caso más importante, porque cambia el número de sílabas.</li>
<li><b>¿No?</b> Entonces /s/ o /z/. Si dudas, di /z/ suave: el error es mucho menos grave que no decir nada.</li></ol>
<p><b>Dos excepciones de vocal:</b> <i>does</i> = /dʌz/ (no "dús") y <i>says</i> = /sɛz/ (no "séis"). <i>has</i> = /hæz/.</p>
<p><b>Bonus:</b> la misma regla de tres sonidos se usa en los <b>plurales</b> (cats /s/, dogs /z/, buses /ɪz/) y en el <b>posesivo</b> (Mark's /s/, Ana's /z/, Rose's /ɪz/). Aprendes una vez y lo usas tres veces.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad: verbos para practicar los tres sonidos', items: [
      { en: 'works', es: 'trabaja', sounds: 'uérks', ipa: 'wɜrks', ex: 'He works at a hotel.', exEs: 'Él trabaja en un hotel.', notes: '/k/ es sordo → /s/.' },
      { en: 'eats', es: 'come', sounds: 'íts', ipa: 'its', ex: 'The cat eats fish.', exEs: 'El gato come pescado.', notes: '/t/ + /s/ = /ts/, como en "tsunami".' },
      { en: 'laughs', es: 'se ríe', sounds: 'láfs', ipa: 'læfs', ex: 'She laughs a lot.', exEs: 'Ella se ríe mucho.', notes: 'gh suena /f/ aquí; /f/ es sordo → /s/.' },
      { en: 'lives', es: 'vive', sounds: 'livz', ipa: 'lɪvz', ex: 'My aunt lives in Arequipa.', exEs: 'Mi tía vive en Arequipa.', notes: '/v/ es sonoro → /z/.' },
      { en: 'plays', es: 'juega; toca', sounds: 'pléiz', ipa: 'pleɪz', ex: 'He plays the piano.', exEs: 'Él toca el piano.', notes: 'Vocal → /z/.' },
      { en: 'calls', es: 'llama (por teléfono)', sounds: 'kólz', ipa: 'kɔlz', ex: 'My mom calls me every Sunday.', exEs: 'Mi mamá me llama todos los domingos.', notes: '/l/ es sonoro → /z/.' },
      { en: 'washes', es: 'lava', sounds: 'uáshiz', ipa: 'ˈwɑʃɪz', ex: 'He washes his car on Saturdays.', exEs: 'Él lava su carro los sábados.', notes: '/ʃ/ es silbante → sílaba extra /ɪz/.' },
      { en: 'watches', es: 've, mira', sounds: 'uáchiz', ipa: 'ˈwɑtʃɪz', ex: 'She watches the news.', exEs: 'Ella ve las noticias.', notes: '/tʃ/ → /ɪz/.' },
      { en: 'uses', es: 'usa', sounds: 'iúsiz (con z)', ipa: 'ˈjuzɪz', ex: 'He uses his phone too much.', exEs: 'Él usa demasiado su teléfono.', notes: 'use termina en /z/ → /ɪz/.' },
      { en: 'says', es: 'dice', sounds: 'sez', ipa: 'sɛz', ex: 'She says hello.', exEs: 'Ella dice hola.', notes: 'Excepción de vocal: /sɛz/, no "séis".' }
    ] },
    { type: 'pron', title: '4. Los tres sonidos, uno tras otro', html: `<p>Escucha cada grupo y repite. En el tercero, cuenta: el verbo tiene una sílaba más.</p>`,
      items: [{ en: 'works, eats, stops', ipa: 'wɜrks · its · stɑps' }, { en: 'lives, plays, calls', ipa: 'lɪvz · pleɪz · kɔlz' }, { en: 'washes, watches, uses', ipa: 'ˈwɑʃɪz · ˈwɑtʃɪz · ˈjuzɪz' }, { en: 'does, says, has', ipa: 'dʌz · sɛz · hæz' }] },
    { type: 'secrets', items: [
      { t: 'No conviertas -es en "és"', d: 'washes no es "uashés": la sílaba extra es débil, /ɪz/, y el acento sigue en la primera sílaba: WA-shiz.' },
      { t: 'La -s que "se come"', d: 'En español de muchas regiones la s final se aspira o desaparece ("lo amigo" por "los amigos"). En inglés no puedes hacerlo: esa -s lleva información gramatical. Exagérala al principio.' },
      { t: 'Con /z/ no hay drama', d: 'Si no estás segura entre /s/ y /z/, no te bloquees: lo importante es que la -s se oiga. La diferencia entre /ɪz/ y no decir nada sí es grande.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: la rutina de una compañera', lines: [
      { who: 'Leo', en: 'Your roommate is always busy!', es: '¡Tu compañera de piso siempre está ocupada!' },
      { who: 'You', en: 'Yes. She works at a hotel and she studies at night.', es: 'Sí. Trabaja en un hotel y estudia de noche.' },
      { who: 'Leo', en: 'Does she have free time?', es: '¿Tiene tiempo libre?' },
      { who: 'You', en: 'A little. She watches series and she plays the guitar.', es: 'Un poco. Ve series y toca la guitarra.' },
      { who: 'Leo', en: 'And she always says hi to everybody.', es: 'Y siempre saluda a todo el mundo.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Cómo suena la -s de "works"?', options: ['/s/', '/z/', '/ɪz/'], answer: 0, explain: '/k/ es sordo → /s/.' },
    { type: 'mc', q: '¿Cómo suena la -s de "lives"?', options: ['/s/', '/z/', '/ɪz/'], answer: 1, explain: '/v/ es sonoro → /z/.' },
    { type: 'mc', q: '¿Cómo suena la -es de "watches"?', options: ['/s/', '/z/', '/ɪz/'], answer: 2, explain: '/tʃ/ es silbante → /ɪz/, sílaba extra.' },
    { type: 'mc', q: '¿Cuántas sílabas tiene "washes"?', options: ['1', '2', '3'], answer: 1, explain: 'wash-es: dos sílabas.' },
    { type: 'match', pairs: [['eats', '/s/'], ['calls', '/z/'], ['uses', '/ɪz/']], explain: 'Sordo /s/ · sonoro /z/ · silbante /ɪz/.' },
    { type: 'listen', say: 'watches', options: ['watch', 'watches', 'washes'], answer: 1, explain: 'watches /ˈwɑtʃɪz/.' },
    { type: 'listen', say: 'says', options: ['says', 'see', 'sees'], answer: 0, explain: 'says /sɛz/.' },
    { type: 'mc', q: '¿Cómo se pronuncia "does"?', options: ['/duz/', '/dʌz/', '/doʊz/'], answer: 1, explain: 'does = /dʌz/.' },
    { type: 'speak', say: 'He works. She lives here. He watches TV.', es: 'Trabaja. Ella vive aquí. Él ve televisión.' }
  ],
  test: [
    { type: 'mc', q: 'La pronunciación de la -s depende de…', options: ['la última letra', 'el último sonido', 'el acento de la palabra'], answer: 1, explain: 'Manda el sonido: make termina en /k/.' },
    { type: 'mc', q: '"makes" termina en…', options: ['/s/', '/z/', '/ɪz/'], answer: 0, explain: 'make termina en /k/ → /s/.' },
    { type: 'mc', q: '"plays" termina en…', options: ['/s/', '/z/', '/ɪz/'], answer: 1, explain: 'Vocal → /z/.' },
    { type: 'mc', q: '"fixes" termina en…', options: ['/s/', '/z/', '/ɪz/'], answer: 2, explain: '/ks/ termina en /s/ silbante → /ɪz/.' },
    { type: 'mc', q: '"changes" termina en…', options: ['/s/', '/z/', '/ɪz/'], answer: 2, explain: 'change termina en /dʒ/ → /ɪz/.' },
    { type: 'mc', q: '¿Qué verbo tiene una sílaba extra al añadir -s?', options: ['run', 'kiss', 'read'], answer: 1, explain: 'kisses: /s/ + /ɪz/.' },
    { type: 'mc', q: '"says" se pronuncia…', options: ['/seɪz/', '/sɛz/', '/sɪz/'], answer: 1, explain: '/sɛz/.' },
    { type: 'listen', say: 'washes', options: ['wash', 'washes', 'watches'], answer: 1, explain: 'washes /ˈwɑʃɪz/.' },
    { type: 'listen', say: 'lives', options: ['live', 'lives', 'leaves'], answer: 1, explain: 'lives /lɪvz/.' },
    { type: 'mc', q: 'La misma regla de tres sonidos sirve también para…', options: ['los plurales y el posesivo \'s', 'el pasado -ed', 'el gerundio -ing'], answer: 0, explain: 'cats /s/, dogs /z/, buses /ɪz/; Mark\'s, Ana\'s, Rose\'s.' }
  ],
  summary: {
    rules: ['Sonido sordo final → /s/: works.', 'Sonido sonoro final → /z/: lives, plays.', 'Sonido silbante (s, z, sh, ch, j) → /ɪz/, sílaba extra: watches.', 'does /dʌz/, says /sɛz/, has /hæz/.'],
    avoid: ['Comerse la -s.', 'Decir "uashés" con acento final.', 'Pronunciar says como "séis".'],
    remember: 'Lo más importante: que se oiga la -s, y que los verbos silbantes ganen una sílaba.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Plurals and -s endings (pronunciation)', url: 'https://dictionary.cambridge.org/grammar/british-grammar/nouns-singular-and-plural' },
    { name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }
  ],
  verification: 'Regla de los tres alomorfos /s/ /z/ /ɪz/ según la descripción fonológica estándar del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
