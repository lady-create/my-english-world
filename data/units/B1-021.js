export default {
  id: 'B1-021',
  objective: 'Repasar y ampliar el condicional cero (if/when + presente, presente) para verdades generales, rutinas, instrucciones y causas y efectos.',
  learn: [
    'Forma: If / When + presente simple, presente simple: If you heat ice, it melts.',
    'Uso: cosas que siempre pasan cuando se cumple la condición (ciencia, hábitos, reglas).',
    'Con imperativo para instrucciones: If the alarm goes off, leave the building.',
    'En el condicional cero, if y when significan casi lo mismo: If/When I drink coffee at night, I can\'t sleep.'
  ],
  realLife: 'Para explicar cómo funcionan las cosas ("If you press this button, the machine stops"), describir tus hábitos y dar instrucciones claras en el trabajo.',
  prereq: ['A2-076 Zero Conditional', 'B1-017 When, As Soon As (Future Time Clauses)'],
  sections: [
    { type: 'grammar', title: '1. Forma y usos', html: `
<table class="t"><tr><th>Uso</th><th>Ejemplo</th></tr>
<tr><td>Hechos científicos</td><td><i>If you <b>heat</b> water to 100°C, it <b>boils</b>.</i></td></tr>
<tr><td>Hábitos personales</td><td><i>If I <b>don't sleep</b> well, I <b>get</b> a headache.</i></td></tr>
<tr><td>Reglas y consecuencias fijas</td><td><i>If you <b>park</b> here, you <b>get</b> a fine.</i></td></tr>
<tr><td>Instrucciones (imperativo)</td><td><i>If the screen <b>freezes</b>, <b>restart</b> the computer.</i></td></tr></table>
<p>La cláusula con <i>if</i> puede ir al principio (con coma) o al final (sin coma): <i>Plants die if you don't water them.</i></p>` },
    { type: 'grammar', title: '2. If, when y unless en el condicional cero', html: `
<div class="card inner"><p><b>if</b> = si (puede o no pasar) · <b>when</b> = cuando (pasa con regularidad)</p>
<p><i><b>When</b> I'm stressed, I eat chocolate.</i> (me pasa a menudo)</p>
<p><i><b>If</b> I'm stressed, I eat chocolate.</i> (cuando ocurre, que no es siempre)</p></div>
<div class="card inner"><p><b>Modales en el resultado</b>: <i>If you mix red and blue, you <b>can</b> get purple.</i> / <i>If you feel dizzy, you <b>should</b> sit down.</i></p></div>
<p>⚠️ No uses <i>will</i> para verdades generales: ✗ <i>If you heat ice, it will melt</i> no es un error grave, pero lo natural para hechos siempre ciertos es <i>it melts</i>.</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'melt', es: 'derretirse', sounds: 'MÉLT', ipa: 'ˈmɛlt', ex: 'If you heat ice, it melts.', exEs: 'Si calientas el hielo, se derrite.', notes: '' },
      { en: 'boil', es: 'hervir', sounds: 'BÓIL', ipa: 'ˈbɔɪl', ex: 'Water boils at 100°C.', exEs: 'El agua hierve a 100 °C.', notes: '' },
      { en: 'freeze (froze, frozen)', es: 'congelarse; colgarse (pantalla)', sounds: 'FRÍIZ', ipa: 'ˈfriz', ex: 'If the screen freezes, restart it.', exEs: 'Si la pantalla se cuelga, reiníciala.', notes: '' },
      { en: 'restart', es: 'reiniciar', sounds: 'ri-STÁRT', ipa: 'riˈstɑrt', ex: 'Restart the computer.', exEs: 'Reinicia la computadora.', notes: '' },
      { en: 'fine', es: 'multa', sounds: 'FÁIN', ipa: 'ˈfaɪn', ex: 'If you park here, you get a fine.', exEs: 'Si te estacionas aquí, te ponen una multa.', notes: '' },
      { en: 'headache', es: 'dolor de cabeza', sounds: 'JÉD-eik', ipa: 'ˈhɛdˌeɪk', ex: "If I don't sleep, I get a headache.", exEs: 'Si no duermo, me da dolor de cabeza.', notes: '' },
      { en: 'dizzy', es: 'mareado', sounds: 'DÍ-zi', ipa: 'ˈdɪzi', ex: 'If you feel dizzy, sit down.', exEs: 'Si te mareas, siéntate.', notes: '' },
      { en: 'water (plants)', es: 'regar', sounds: 'UÓ-ter', ipa: 'ˈwɔt̬ər', ex: "Plants die if you don't water them.", exEs: 'Las plantas mueren si no las riegas.', notes: '' },
      { en: 'press', es: 'presionar', sounds: 'PRÉS', ipa: 'ˈprɛs', ex: 'If you press this button, it stops.', exEs: 'Si presionas este botón, se detiene.', notes: '' },
      { en: 'go off', es: 'sonar (alarma)', sounds: 'gou ÓF', ipa: 'ˌɡoʊ ˈɔf', ex: 'If the alarm goes off, leave the building.', exEs: 'Si suena la alarma, sal del edificio.', notes: '' },
      { en: 'stressed', es: 'estresado', sounds: 'STRÉST', ipa: 'ˈstrɛst', ex: "When I'm stressed, I go for a walk.", exEs: 'Cuando estoy estresada, salgo a caminar.', notes: '' },
      { en: 'mix', es: 'mezclar', sounds: 'MÍKS', ipa: 'ˈmɪks', ex: 'If you mix red and blue, you get purple.', exEs: 'Si mezclas rojo y azul, obtienes morado.', notes: '' }
    ] },
    { type: 'pron', title: '4. Pausa en la coma', html: `<p>Cuando <i>if</i> va primero, haz una pausa breve en la coma y sube un poco la voz: <i>If you heat ice ↗ | it melts ↘.</i> La /h/ de <i>heat</i> es suave, sin raspar.</p>`,
      items: [{ en: 'If you heat ice, it melts.', ipa: 'ɪf ju ˈhit ˈaɪs ɪt ˈmɛlts' }, { en: 'If you feel dizzy, sit down.', ipa: 'ɪf ju ˈfil ˈdɪzi ˈsɪt ˈdaʊn' }, { en: 'headache', ipa: 'ˈhɛdˌeɪk' }, { en: 'dizzy', ipa: 'ˈdɪzi' }] },
    { type: 'secrets', items: [
      { t: 'Manuales y carteles', d: 'Los manuales de instrucciones están llenos de condicionales cero con imperativo: "If the light flashes, call customer service."' },
      { t: 'Habla de ti', d: 'Describir tus reacciones ("If I drink coffee after 4, I can\'t sleep") es una forma natural de practicar en conversación.' },
      { t: 'Fine tiene dos caras', d: '"I\'m fine" = estoy bien; "a fine" = una multa. El contexto lo aclara.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: explicar una máquina', lines: [
      { who: 'New coworker', en: 'How does this coffee machine work?', es: '¿Cómo funciona esta cafetera?' },
      { who: 'You', en: 'If you press the blue button, you get an espresso.', es: 'Si presionas el botón azul, sale un espresso.' },
      { who: 'New coworker', en: 'And if I want milk?', es: '¿Y si quiero leche?' },
      { who: 'You', en: 'Press it twice. But if the red light comes on, it needs water.', es: 'Presiónalo dos veces. Pero si se enciende la luz roja, necesita agua.' },
      { who: 'New coworker', en: 'What if it stops working?', es: '¿Y si deja de funcionar?' },
      { who: 'You', en: "If that happens, turn it off and on again. It usually works.", es: 'Si eso pasa, apágala y préndela de nuevo. Normalmente funciona.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'If you heat ice, it ___ .', options: ['melts', 'melted', 'would melt'], answer: 0, explain: 'Verdad general.' },
    { type: 'mc', q: 'If the screen freezes, ___ the computer.', options: ['restart', 'you restarted', 'restarting'], answer: 0, explain: 'Instrucción → imperativo.' },
    { type: 'mc', q: "When I'm stressed, I ___ chocolate.", options: ['eat', 'ate', "'d eat"], answer: 0, explain: 'Hábito.' },
    { type: 'fill', q: "Plants die if you don't ___ them. (regar)", answers: ['water'], explain: 'water.' },
    { type: 'fill', q: 'If you park here, you get a ___ . (multa)', answers: ['fine'], explain: 'fine.' },
    { type: 'fill', q: 'If I ___ (not sleep) well, I get a headache.', answers: ["don't sleep", 'do not sleep'], explain: 'Presente negativo.' },
    { type: 'match', pairs: [['melt', 'derretirse'], ['boil', 'hervir'], ['dizzy', 'mareado'], ['press', 'presionar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "If you will mix red and blue, you get purple."', answers: ['If you mix red and blue, you get purple.', 'If you mix red and blue you get purple.', 'If you mix red and blue, you get purple'], explain: 'Presente en la cláusula if.' },
    { type: 'translate', dir: 'es-en', q: 'Si te mareas, siéntate.', answers: ['If you feel dizzy, sit down', 'If you get dizzy, sit down', 'If you feel dizzy sit down'], explain: 'if + presente, imperativo.' },
    { type: 'speak', say: "If I drink coffee at night, I can't sleep.", es: 'Habla de un hábito tuyo.' }
  ],
  test: [
    { type: 'mc', q: 'Water ___ at 100°C.', options: ['boils', 'will boiling', 'boiled always'], answer: 0, explain: 'Hecho científico.' },
    { type: 'mc', q: 'If the alarm goes off, ___ the building.', options: ['leave', 'you left', 'leaving'], answer: 0, explain: 'Imperativo.' },
    { type: 'mc', q: '¿Dónde va la coma?', options: ['If you press it, it stops.', 'It stops, if you press it.'], answer: 0, explain: 'Coma cuando if va primero.' },
    { type: 'mc', q: 'If you feel dizzy, you ___ sit down.', options: ['should', 'would have'], answer: 0, explain: 'Modal en el resultado.' },
    { type: 'listen', say: 'If you heat ice, it melts.', options: ['If you heat ice, it melts.', 'If you heat ice, it boils.', 'If you heat oil, it melts.'], answer: 0, explain: 'heat ice.' },
    { type: 'fill', q: 'If you ___ red and blue, you get purple.', answers: ['mix'], explain: 'mix.' },
    { type: 'fill', q: 'If the alarm goes ___ , leave.', answers: ['off'], explain: 'go off.' },
    { type: 'fix', q: 'Corrige: "If I am stressed, I eating chocolate."', answers: ["If I'm stressed, I eat chocolate.", 'If I am stressed, I eat chocolate.', 'If I am stressed I eat chocolate.'], explain: 'Presente simple.' },
    { type: 'translate', dir: 'es-en', q: 'Si presionas este botón, se detiene.', answers: ['If you press this button, it stops', 'If you press this button it stops'], explain: 'Condicional cero.' },
    { type: 'order', words: ['if', 'ice', 'it', 'heat', 'you', 'melts'], answer: 'if you heat ice it melts', explain: 'if + presente, presente.' }
  ],
  summary: {
    rules: ['If/When + presente, presente.', 'Verdades generales, hábitos, reglas.', 'Imperativo para instrucciones.'],
    avoid: ['will en la cláusula if.', 'Olvidar la coma cuando if va primero.'],
    remember: 'Siempre que pasa A, pasa B → condicional cero.'
  },
  sources: [
    { name: 'Wikipedia — English conditional sentences (zero conditional)', url: 'https://en.wikipedia.org/wiki/English_conditional_sentences' },
    { name: 'Oxford Learner\'s Dictionaries — dizzy', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/dizzy' }
  ],
  verification: 'Forma y usos del condicional cero revisados con la descripción de oraciones condicionales del inglés. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
