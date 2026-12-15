export default {
  id: 'A1-048',
  objective: 'Usar el imperativo para dar instrucciones, consejos, órdenes y avisos: Open the door. Don\'t touch that. Let\'s go.',
  learn: [
    'La forma afirmativa: verbo base, sin sujeto (Sit down).',
    'La negativa: Don\'t + verbo base (Don\'t worry).',
    'Cómo suavizarlo con please, just y el tono.',
    'Imperativos frecuentes en carteles, recetas y aplicaciones.'
  ],
  realLife: 'El imperativo está en todas partes: instrucciones de aplicaciones, recetas, carteles, indicaciones de camino y consejos entre amigos.',
  prereq: ['A1-004 Don\'t and Doesn\'t'],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<p>El imperativo es la forma más sencilla del inglés: el <b>verbo base</b>, sin sujeto. Sirve igual para tú, usted y ustedes.</p>
<table class="t"><tr><th>Afirmativo</th><th>Negativo</th></tr>
<tr><td><b>Open</b> the window.</td><td><b>Don't open</b> the window.</td></tr>
<tr><td><b>Sit</b> down, please.</td><td><b>Don't sit</b> there.</td></tr>
<tr><td><b>Be</b> careful!</td><td><b>Don't be</b> late!</td></tr></table>
<p><b>Con be también se usa don't:</b> <i>Don't be sad.</i> (no "Be not sad").</p>
<p><b>Para dar énfasis:</b> <i>Do sit down!</i> (¡Siéntese, por favor, de verdad!) — más formal o insistente.</p>
<p><b>Invitar a hacer algo juntos:</b> <i>Let's</i> + verbo: <i>Let's go!</i> (lo verás en A1-068).</p>` },
    { type: 'text', title: '2. ¿Es de mala educación?', html: `
<p>En inglés el imperativo puede sonar brusco con desconocidos. Depende del contexto:</p>
<ul><li><b>Instrucciones y recetas:</b> totalmente normal. <i>Mix the eggs. Add sugar.</i></li>
<li><b>Carteles y avisos:</b> normal. <i>Push. Pull. Keep left. Do not enter.</i></li>
<li><b>Indicaciones de camino:</b> normal. <i>Turn left. Go straight.</i></li>
<li><b>Consejos y ánimo:</b> normal y cálido. <i>Don't worry! Take care! Have fun!</i></li>
<li><b>Pedir algo a alguien:</b> mejor suavizarlo: <i><b>Please</b> close the door.</i> o, más cortés, <i>Could you close the door?</i> (A1-064).</li></ul>
<p><b>just</b> suaviza: <i>Just sign here.</i> (Solo firme aquí.)</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'Sit down.', es: 'Siéntate. / Siéntese.', sounds: 'sit DÁUN', ipa: 'sɪt ˈdaʊn', ex: 'Please sit down.', exEs: 'Siéntese, por favor.', notes: 'Stand up = levántate.' },
      { en: "Don't worry.", es: 'No te preocupes.', sounds: 'dount UÉ-ri', ipa: 'ˈdoʊnt ˈwɜri', ex: "Don't worry, it's OK.", exEs: 'No te preocupes, está bien.', notes: 'worry /ˈwɜri/.' },
      { en: 'Be careful!', es: '¡Ten cuidado!', sounds: 'bi KÉR-ful', ipa: 'bi ˈkɛrfəl', ex: 'Be careful! The floor is wet.', exEs: '¡Cuidado! El piso está mojado.', notes: 'Watch out! = ¡Cuidado! (peligro inmediato).' },
      { en: 'Take care!', es: '¡Cuídate!', sounds: 'teik KÉR', ipa: 'teɪk ˈkɛr', ex: 'Bye! Take care!', exEs: '¡Chau! ¡Cuídate!', notes: 'Despedida cariñosa.' },
      { en: 'Push / Pull', es: 'Empujar / Jalar', sounds: 'push / pul', ipa: 'pʊʃ · pʊl', ex: 'The sign says "Pull".', exEs: 'El letrero dice "Jale".', notes: 'Carteles de puertas.' },
      { en: 'Turn off', es: 'apagar', sounds: 'tern ÓF', ipa: 'tɜrn ˈɔf', ex: 'Turn off your phone, please.', exEs: 'Apague su teléfono, por favor.', notes: 'Turn on = encender.' },
      { en: 'Wait here.', es: 'Espera aquí.', sounds: 'ueit JÍR', ipa: 'weɪt ˈhɪr', ex: 'Wait here, I\'ll be right back.', exEs: 'Espera aquí, ya vuelvo.', notes: "I'll be right back = ya vuelvo." },
      { en: "Don't forget…", es: 'No olvides…', sounds: 'dount for-GUÉT', ipa: 'ˈdoʊnt fərˈɡɛt', ex: "Don't forget your keys!", exEs: '¡No olvides tus llaves!', notes: 'Recordatorio amable.' },
      { en: 'Add', es: 'añadir, agregar', sounds: 'ad', ipa: 'æd', ex: 'Add two eggs and mix.', exEs: 'Añade dos huevos y mezcla.', notes: 'Recetas.' },
      { en: 'Enter', es: 'introducir, ingresar', sounds: 'ÉN-ter', ipa: 'ˈɛntər', ex: 'Enter your password.', exEs: 'Ingresa tu contraseña.', notes: 'Aplicaciones y cajeros.' }
    ] },
    { type: 'pron', title: '4. Tono: amable o brusco', html: `<p>El mismo imperativo cambia según el tono. Escucha y repite con una sonrisa y <i>please</i>.</p>`,
      items: [{ en: 'Please sit down.', ipa: 'ˈpliz sɪt ˈdaʊn' }, { en: "Don't worry!", ipa: 'ˈdoʊnt ˈwɜri' }, { en: 'Be careful!', ipa: 'bi ˈkɛrfəl' }, { en: "Don't forget your keys!", ipa: 'ˈdoʊnt fərˈɡɛt jər ˈkiz' }] },
    { type: 'secrets', items: [
      { t: 'Un solo imperativo para todos', d: 'En español: siéntate, siéntese, siéntense. En inglés: sit down. El please y el tono hacen el trabajo del "usted".' },
      { t: 'Do not en carteles', d: 'En avisos oficiales verás Do not (sin contraer): Do not enter, Do not disturb (No molestar). Es más formal.' },
      { t: 'El imperativo cariñoso', d: 'Have fun! Enjoy! Take care! Get well soon! (¡Que te mejores!) son imperativos llenos de afecto. Úsalos al despedirte.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: enseñando una receta', lines: [
      { who: 'You', en: "OK, let's make a cake! First, turn on the oven.", es: '¡Bien, hagamos una torta! Primero, enciende el horno.' },
      { who: 'Friend', en: 'Done. What now?', es: 'Listo. ¿Y ahora?' },
      { who: 'You', en: "Mix the flour and the sugar. Then add three eggs.", es: 'Mezcla la harina y el azúcar. Luego añade tres huevos.' },
      { who: 'Friend', en: 'Like this?', es: '¿Así?' },
      { who: 'You', en: "Perfect! Be careful, the oven is hot. Don't open it for 30 minutes.", es: '¡Perfecto! Cuidado, el horno está caliente. No lo abras por 30 minutos.' },
      { who: 'Friend', en: "Don't worry, I'm patient!", es: '¡No te preocupes, soy paciente!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Imperativo de "sentarse":', options: ['You sit down.', 'Sit down.', 'Sitting down.'], answer: 1, explain: 'Verbo base sin sujeto.' },
    { type: 'mc', q: '"No te preocupes" =', options: ["Don't worry.", 'No worry.', "Not worry you."], answer: 0, explain: "Don't + verbo." },
    { type: 'mc', q: '"No llegues tarde" =', options: ['Be not late.', "Don't be late.", "Don't late."], answer: 1, explain: "Don't be." },
    { type: 'mc', q: '¿Cuál es más cortés para pedir algo?', options: ['Close the door.', 'Please close the door.', 'You close the door.'], answer: 1, explain: 'please suaviza.' },
    { type: 'fill', q: '___ careful! The floor is wet.', answers: ['Be'], explain: 'Be careful.' },
    { type: 'fill', q: "___ forget your keys!", answers: ["Don't", 'Do not'], explain: "Don't forget." },
    { type: 'match', pairs: [['Push', 'Empujar'], ['Pull', 'Jalar'], ['Turn off', 'Apagar'], ['Enter', 'Ingresar']], explain: 'Imperativos de carteles y apps.' },
    { type: 'fix', q: 'Corrige: "No touch that!"', answers: ["Don't touch that!", "Don't touch that", 'Do not touch that!', 'Do not touch that'], explain: "Don't touch." },
    { type: 'translate', dir: 'es-en', q: '¡Cuídate!', answers: ['Take care!', 'Take care'], explain: 'Take care!' },
    { type: 'speak', say: "Please sit down. Don't worry. Be careful! Take care!", es: 'Siéntate, por favor. No te preocupes. ¡Cuidado! ¡Cuídate!' }
  ],
  test: [
    { type: 'mc', q: 'El imperativo negativo se forma con…', options: ["Don't + verbo base", 'No + verbo', 'Not + verbo -ing'], answer: 0, explain: "Don't + base." },
    { type: 'mc', q: '"Do not disturb" significa…', options: ['No molestar', 'No entrar', 'No fumar'], answer: 0, explain: 'disturb = molestar.' },
    { type: 'mc', q: 'En una receta: "___ the eggs."', options: ['Mixing', 'Mix', 'You mix'], answer: 1, explain: 'Imperativo.' },
    { type: 'mc', q: '"Get well soon!" significa…', options: ['¡Llega pronto!', '¡Que te mejores!', '¡Vete pronto!'], answer: 1, explain: 'Deseo de recuperación.' },
    { type: 'fill', q: '___ your password. (ingresa)', answers: ['Enter'], explain: 'Enter.' },
    { type: 'fill', q: 'Turn ___ your phone, please. (apaga)', answers: ['off'], explain: 'turn off.' },
    { type: 'fix', q: 'Corrige: "Don\'t be worry."', answers: ["Don't worry", 'Do not worry'], explain: 'worry es verbo: Don\'t worry.' },
    { type: 'fix', q: 'Corrige: "You wait here, please."', answers: ['Wait here, please', 'Please wait here'], explain: 'Sin sujeto.' },
    { type: 'translate', dir: 'es-en', q: 'No abras la puerta.', answers: ["Don't open the door", 'Do not open the door'], explain: "Don't open." },
    { type: 'translate', dir: 'es-en', q: 'Añade dos huevos.', answers: ['Add two eggs'], explain: 'Add.' }
  ],
  summary: {
    rules: ['Afirmativo: verbo base sin sujeto (Sit down).', "Negativo: Don't + verbo base (Don't worry).", "Con be: Be careful / Don't be late.", 'please y el tono suavizan.'],
    avoid: ['"No touch".', '"Don\'t be worry".', 'Poner sujeto: "You sit down".'],
    remember: 'Instrucciones, carteles y consejos = imperativo.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Imperative clauses', url: 'https://dictionary.cambridge.org/grammar/british-grammar/imperative-clauses-be-quiet' },
    { name: 'British Council LearnEnglish — Imperatives', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/imperatives' }
  ],
  verification: 'Gramática contrastada con Cambridge Grammar y British Council. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
