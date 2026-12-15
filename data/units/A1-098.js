export default {
  id: 'A1-098',
  objective: 'Consolidar el vocabulario esencial del nivel A1 organizado por temas (rutina, tiempo libre, casa y ciudad, comida y compras, personas, trabajo y estudio) y aprender técnicas para memorizarlo a largo plazo.',
  learn: [
    'Repaso por campos semánticos: agrupar palabras por tema ayuda a recordarlas.',
    'Colocaciones: palabras que van juntas (take a shower, do homework, make dinner).',
    'Técnicas: repetición espaciada, frases propias, tarjetas, etiquetar tu casa.',
    'Autoevaluación: ¿puedes usar cada palabra en una frase?'
  ],
  realLife: 'Con unas 600–800 palabras bien usadas puedes desenvolverte en las situaciones A1. No necesitas más palabras: necesitas usarlas con soltura.',
  prereq: ['A1-091 Reading A1', 'A1-096 Common Mistakes A1'],
  sections: [
    { type: 'text', title: '1. Mapa del vocabulario A1', html: `
<table class="t"><tr><th>Tema</th><th>Palabras clave</th><th>Unidades</th></tr>
<tr><td>Rutina</td><td>get up, take a shower, have breakfast, go to work, get home, go to bed</td><td>A1-007, A1-008</td></tr>
<tr><td>Tiempo libre</td><td>hobbies, go swimming, play soccer, watch series, read, go out</td><td>A1-015 a A1-018</td></tr>
<tr><td>Personas</td><td>tall, short, curly hair, glasses, friendly, cousin, nephew</td><td>A1-036 a A1-039</td></tr>
<tr><td>Ciudad</td><td>bank, pharmacy, bus stop, corner, block, next to, opposite</td><td>A1-041 a A1-049</td></tr>
<tr><td>Comida y compras</td><td>a bottle of, a slice of, aisle, checkout, receipt, the check, size</td><td>A1-051 a A1-059, A1-078</td></tr>
<tr><td>Habilidades</td><td>can, good at, skills, well, fast, carefully</td><td>A1-061 a A1-069</td></tr>
<tr><td>Comparar</td><td>bigger, more expensive, the best, as … as</td><td>A1-071 a A1-079</td></tr>
<tr><td>Comunicación</td><td>small talk, invite, call back, leave a message</td><td>A1-081 a A1-089</td></tr></table>` },
    { type: 'grammar', title: '2. Colocaciones: make, do, take, have, go', html: `
<table class="t"><tr><th>Verbo</th><th>Combinaciones</th></tr>
<tr><td><b>have</b></td><td>have breakfast/lunch/dinner, have a shower (UK), have a good time, have a party</td></tr>
<tr><td><b>take</b></td><td>take a shower (US), take a photo, take a bus, take a break, take a day off</td></tr>
<tr><td><b>make</b></td><td>make dinner, make a cake, make a mistake, make friends, make a phone call</td></tr>
<tr><td><b>do</b></td><td>do homework, do the dishes, do exercise, do the shopping</td></tr>
<tr><td><b>go</b></td><td>go shopping, go swimming, go out, go home, go to bed</td></tr></table>
<p>Aprende las palabras <b>con su verbo</b>: no "mistake", sino "make a mistake".</p>` },
    { type: 'text', title: '3. Cómo memorizar a largo plazo', html: `
<ol>
<li><b>Repetición espaciada:</b> repasa una palabra al día siguiente, a los 3 días, a la semana y al mes. La app guarda tu progreso; vuelve a los repasos de módulo.</li>
<li><b>Frases propias:</b> escribe una frase verdadera sobre ti con cada palabra nueva: <i>I take the bus at 7:15.</i></li>
<li><b>Etiqueta tu casa:</b> pon notas adhesivas en inglés en los objetos (fridge, mirror, drawer).</li>
<li><b>Habla contigo:</b> describe en inglés lo que haces mientras lo haces.</li>
<li><b>Pocas y bien:</b> 5–10 palabras nuevas al día, usadas, valen más que 50 leídas.</li>
</ol>` },
    { type: 'vocab', title: '4. 12 palabras A1 de alta frecuencia que conviene dominar', items: [
      { en: 'usually', es: 'normalmente', sounds: 'YÚ-yua-li', ipa: 'ˈjuʒuəli', ex: 'I usually walk to work.', exEs: 'Normalmente camino al trabajo.', notes: 'Frecuencia.' },
      { en: 'get', es: 'conseguir, llegar, ponerse', sounds: 'GUÉT', ipa: 'ɡɛt', ex: 'I get home at seven. It gets cold at night.', exEs: 'Llego a casa a las siete. Hace frío en la noche.', notes: 'Verbo multiuso.' },
      { en: 'need', es: 'necesitar', sounds: 'NÍD', ipa: 'nid', ex: 'I need some help.', exEs: 'Necesito ayuda.', notes: 'need to + verbo.' },
      { en: 'enough', es: 'suficiente', sounds: 'i-NÓF', ipa: 'ɪˈnʌf', ex: "I don't have enough time.", exEs: 'No tengo suficiente tiempo.', notes: 'gh = /f/.' },
      { en: 'still', es: 'todavía', sounds: 'STÍL', ipa: 'stɪl', ex: "I'm still at work.", exEs: 'Todavía estoy en el trabajo.', notes: '' },
      { en: 'already', es: 'ya', sounds: 'ol-RÉ-di', ipa: 'ɔlˈrɛdi', ex: "It's already ten o'clock!", exEs: '¡Ya son las diez!', notes: '' },
      { en: 'maybe', es: 'quizás', sounds: 'MÉI-bi', ipa: 'ˈmeɪbi', ex: 'Maybe tomorrow.', exEs: 'Quizás mañana.', notes: '' },
      { en: 'together', es: 'juntos', sounds: 'tu-GÉ-der', ipa: 'təˈɡɛðər', ex: "Let's study together.", exEs: 'Estudiemos juntos.', notes: '' },
      { en: 'different', es: 'diferente', sounds: 'DÍ-frent', ipa: 'ˈdɪfrənt', ex: 'Every day is different.', exEs: 'Cada día es diferente.', notes: 'different from.' },
      { en: 'easy / difficult', es: 'fácil / difícil', sounds: 'Í-zi / DÍ-fi-kolt', ipa: 'ˈizi / ˈdɪfɪkəlt', ex: "It's not easy, but it's not difficult.", exEs: 'No es fácil, pero no es difícil.', notes: '' },
      { en: 'try', es: 'intentar, probar', sounds: 'TRÁI', ipa: 'traɪ', ex: 'Try again! Try this cake.', exEs: '¡Inténtalo de nuevo! Prueba esta torta.', notes: 'try on = probarse ropa.' },
      { en: 'make a mistake', es: 'cometer un error', sounds: 'méik a mis-TÉIK', ipa: 'ˈmeɪk ə mɪˈsteɪk', ex: "Don't worry if you make a mistake.", exEs: 'No te preocupes si te equivocas.', notes: 'make, no "do".' }
    ] },
    { type: 'secrets', items: [
      { t: 'Las 1000 palabras más frecuentes', d: 'Las palabras más comunes del inglés cubren la gran mayoría de lo que oyes y lees en la vida diaria. El vocabulario A1 es exactamente ese núcleo.' },
      { t: 'Palabras "multiuso"', d: 'get, have, take, make, go, do aparecen en cientos de expresiones. Dominarlas vale más que aprender 50 palabras raras.' },
      { t: 'Aprende en contexto', d: 'Una palabra en una frase se recuerda mucho mejor que en una lista. Por eso cada unidad trae ejemplos.' },
      { t: 'El olvido es normal', d: 'Olvidar una palabra no es fracasar: es la señal de que toca repasarla. Cada repaso la fija más tiempo.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: un día cualquiera', lines: [
      { who: 'Sam', en: "What's your typical day like?", es: '¿Cómo es tu día típico?' },
      { who: 'You', en: 'I usually get up at six and take a shower. Then I have breakfast and take the bus to work.', es: 'Normalmente me levanto a las seis y me ducho. Luego desayuno y tomo el bus al trabajo.' },
      { who: 'Sam', en: 'And after work?', es: '¿Y después del trabajo?' },
      { who: 'You', en: 'I get home at seven, make dinner and do my English homework. I still make mistakes, but I try every day!', es: 'Llego a casa a las siete, preparo la cena y hago mi tarea de inglés. Todavía cometo errores, ¡pero lo intento todos los días!' },
      { who: 'Sam', en: "That's great. Your English is already very good!", es: '¡Qué bien! ¡Tu inglés ya es muy bueno!' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '___ a mistake', options: ['do', 'make', 'take'], answer: 1, explain: 'make a mistake.' },
    { type: 'mc', q: '___ the dishes', options: ['make', 'do', 'have'], answer: 1, explain: 'do the dishes.' },
    { type: 'mc', q: '___ a photo', options: ['take', 'do', 'make'], answer: 0, explain: 'take a photo.' },
    { type: 'mc', q: '___ breakfast', options: ['have', 'do', 'go'], answer: 0, explain: 'have breakfast.' },
    { type: 'mc', q: '___ swimming', options: ['do', 'go', 'take'], answer: 1, explain: 'go swimming.' },
    { type: 'match', pairs: [['aisle', 'pasillo'], ['receipt', 'boleta'], ['nephew', 'sobrino'], ['opposite', 'enfrente de']], explain: 'Vocabulario de todo el nivel.' },
    { type: 'match', pairs: [['still', 'todavía'], ['already', 'ya'], ['enough', 'suficiente'], ['together', 'juntos']], explain: 'Palabras de alta frecuencia.' },
    { type: 'fill', q: "I don't have ___ money. (suficiente)", answers: ['enough'], explain: 'enough.' },
    { type: 'fill', q: 'I ___ home at seven. (llego)', answers: ['get'], explain: 'get home.' },
    { type: 'write', q: 'Escribe 5 frases verdaderas sobre tu día usando have, take, make, do y go.', model: 'I have breakfast at seven. I take the bus to work. I make dinner for my family. I do exercise on Saturdays. I go to bed at eleven.', checklist: ['Una frase con cada verbo (have, take, make, do, go)', 'Colocaciones correctas', 'Frases sobre tu vida real'] }
  ],
  test: [
    { type: 'mc', q: '___ friends', options: ['make', 'do', 'take'], answer: 0, explain: 'make friends.' },
    { type: 'mc', q: '___ a break', options: ['take', 'do', 'go'], answer: 0, explain: 'take a break.' },
    { type: 'mc', q: '___ homework', options: ['make', 'do'], answer: 1, explain: 'do homework.' },
    { type: 'mc', q: '___ shopping', options: ['go', 'make'], answer: 0, explain: 'go shopping.' },
    { type: 'mc', q: '"Checkout" es…', options: ['la caja del supermercado', 'el pasillo', 'el carrito'], answer: 0, explain: 'checkout.' },
    { type: 'mc', q: '"Curly hair" significa…', options: ['pelo lacio', 'pelo rizado', 'pelo corto'], answer: 1, explain: 'curly = rizado.' },
    { type: 'fill', q: "I'm ___ at work. (todavía)", answers: ['still'], explain: 'still.' },
    { type: 'fill', q: "It's ___ ten o'clock! (ya)", answers: ['already'], explain: 'already.' },
    { type: 'translate', dir: 'es-en', q: 'No te preocupes si te equivocas.', answers: ["Don't worry if you make a mistake", 'Do not worry if you make a mistake', "Don't worry if you make mistakes"], explain: 'make a mistake.' },
    { type: 'translate', dir: 'es-en', q: 'Normalmente me levanto a las seis y me ducho.', answers: ['I usually get up at six and take a shower', 'I usually get up at 6 and take a shower', 'I usually get up at six and have a shower', 'I usually get up at six and shower'], explain: 'get up / take a shower.' }
  ],
  summary: {
    rules: ['Agrupa el vocabulario por temas.', 'Aprende colocaciones: make a mistake, do homework, take a photo, have breakfast, go swimming.', 'Repetición espaciada + frases propias.', 'Domina las palabras multiuso.'],
    avoid: ['Listas sin contexto.', '"do a mistake", "make homework".', 'Aprender 50 palabras y no usar ninguna.'],
    remember: 'Pocas palabras, bien usadas, muchas veces.'
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — The Oxford 3000 (vocabulario esencial)', url: 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000' },
    { name: 'Cambridge Dictionary — Make or do?', url: 'https://dictionary.cambridge.org/grammar/british-grammar/make-or-do' }
  ],
  verification: 'Vocabulario seleccionado de las unidades A1 de esta app y contrastado con el nivel A1 del Oxford 3000; colocaciones según Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
