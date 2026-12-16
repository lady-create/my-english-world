export default {
  id: 'B2-048',
  objective: 'Especular con naturalidad en una conversación sobre el presente, el pasado y el futuro, combinando modales con expresiones como I bet, I reckon, probably, I doubt, there\'s no way.',
  learn: [
    'Modales según la certeza: must / might / could / can\'t (+ have + participio para el pasado).',
    'Expresiones de probabilidad: be bound to, be likely to, be unlikely to: She\'s bound to win. (seguro que gana)',
    'Expresiones coloquiales: I bet…, I reckon…, I guess…, I doubt (that)…, There\'s no way…',
    'Adverbios: definitely, probably, possibly, perhaps, maybe, surely (con matiz de sorpresa).'
  ],
  realLife: 'Para charlar sobre noticias, chismes, partidos, series o cualquier situación incierta, como hacen los nativos.',
  prereq: ['B2-041 Must Have / Can\'t Have', 'B2-042 Might Have / Could Have', 'B1-069 Might and Could for Possibility'],
  sections: [
    { type: 'grammar', title: '1. Escala de certeza en conversación', html: `
<table class="t"><tr><th>Certeza</th><th>Presente / futuro</th><th>Pasado</th></tr>
<tr><td>Casi seguro que sí</td><td><i>She <b>must</b> be home. / She<b>'s bound to</b> pass.</i></td><td><i>She <b>must have</b> left.</i></td></tr>
<tr><td>Probable</td><td><i>He<b>'ll probably</b> call. / He<b>'s likely to</b> call.</i></td><td><i>He <b>probably</b> forgot.</i></td></tr>
<tr><td>Posible</td><td><i>It <b>might / could</b> rain.</i></td><td><i>It <b>might have</b> rained.</i></td></tr>
<tr><td>Improbable</td><td><i>I <b>doubt</b> he'll come. / He<b>'s unlikely to</b> come.</i></td><td><i>I doubt he saw it.</i></td></tr>
<tr><td>Casi seguro que no</td><td><i>That <b>can't</b> be true. / <b>There's no way</b> he's 50!</i></td><td><i>He <b>can't have</b> known.</i></td></tr></table>` },
    { type: 'grammar', title: '2. Expresiones coloquiales', html: `
<table class="t"><tr><th>Expresión</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>I bet (that)…</td><td>apuesto a que, seguro que</td><td><i><b>I bet</b> she's tired after that trip.</i></td></tr>
<tr><td>I reckon…</td><td>creo, calculo (BrE informal)</td><td><i><b>I reckon</b> it'll take two hours.</i></td></tr>
<tr><td>I guess…</td><td>supongo (AmE informal)</td><td><i><b>I guess</b> they're not coming.</i></td></tr>
<tr><td>Surely…?</td><td>¿no será que…? (sorpresa)</td><td><i><b>Surely</b> you're not going out in this rain?</i></td></tr>
<tr><td>be bound to</td><td>seguro que</td><td><i>It<b>'s bound to</b> be expensive.</i></td></tr></table>
<div class="card inner"><p><b>Ojo con el orden:</b> <i>He'll <b>probably</b> call</i> (después de will) pero <i>He <b>probably</b> won't call</i> (antes de won't).</p></div>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'I bet', es: 'apuesto a que, seguro que', sounds: 'ai BÉT', ipa: 'aɪ ˈbɛt', ex: 'I bet he forgot.', exEs: 'Seguro que se olvidó.', notes: '' },
      { en: 'I reckon', es: 'creo, calculo', sounds: 'ai RÉ-kon', ipa: 'aɪ ˈrɛkən', ex: 'I reckon we\'ll be late.', exEs: 'Creo que llegaremos tarde.', notes: 'Muy británico.' },
      { en: 'I guess', es: 'supongo', sounds: 'ai GUÉS', ipa: 'aɪ ˈɡɛs', ex: 'I guess you\'re right.', exEs: 'Supongo que tienes razón.', notes: '' },
      { en: 'be bound to', es: 'ser seguro que', sounds: 'bi BÁUND tu', ipa: 'bi ˈbaʊnd tu', ex: "It's bound to rain.", exEs: 'Seguro que llueve.', notes: '' },
      { en: 'be likely to', es: 'ser probable que', sounds: 'bi LÁIK-li tu', ipa: 'bi ˈlaɪkli tu', ex: "Prices are likely to rise.", exEs: 'Es probable que suban los precios.', notes: '' },
      { en: 'be unlikely to', es: 'ser improbable que', sounds: 'bi an-LÁIK-li tu', ipa: 'bi ʌnˈlaɪkli tu', ex: "He's unlikely to win.", exEs: 'Es improbable que gane.', notes: '' },
      { en: 'doubt', es: 'dudar', sounds: 'DÁUT', ipa: 'ˈdaʊt', ex: 'I doubt it.', exEs: 'Lo dudo.', notes: 'La b es muda.' },
      { en: "there's no way", es: 'es imposible que', sounds: 'derz NÓU uei', ipa: 'ðɛrz ˈnoʊ ˈweɪ', ex: "There's no way he's 50!", exEs: '¡Es imposible que tenga 50!', notes: '' },
      { en: 'surely', es: 'seguramente (con sorpresa)', sounds: 'SHÚR-li', ipa: 'ˈʃʊrli', ex: "Surely you're joking!", exEs: '¡No puede ser que lo digas en serio!', notes: '' },
      { en: 'chances are', es: 'lo más probable es que', sounds: 'CHÁN-siz ar', ipa: 'ˈtʃænsəz ɑr', ex: "Chances are they're stuck in traffic.", exEs: 'Lo más probable es que estén en el tráfico.', notes: '' },
      { en: 'rumor', es: 'rumor', sounds: 'RÚU-mer', ipa: 'ˈrumər', ex: "It's just a rumor.", exEs: 'Solo es un rumor.', notes: '' },
      { en: 'take a guess', es: 'adivinar, intentar adivinar', sounds: 'teik a GUÉS', ipa: 'ˈteɪk ə ˈɡɛs', ex: 'Take a guess!', exEs: '¡Adivina!', notes: '' }
    ] },
    { type: 'pron', title: '4. Entonación de la duda', html: `<p>Al especular, la voz suele ser más lenta y con subidas: <i>Hmm, she <b>MIGHT</b> have forgotten…?</i> Con <i>I bet</i> y <i>must</i>, la voz es firme y baja al final. <i>doubt</i> /ˈdaʊt/ (sin b) y <i>surely</i> /ˈʃʊrli/.</p>`,
      items: [{ en: 'I bet he forgot.', ipa: 'aɪ ˈbɛt hi fərˈɡɑt' }, { en: "There's no way he's fifty!", ipa: 'ðɛrz ˈnoʊ ˈweɪ hiz ˈfɪfti' }, { en: 'I doubt it.', ipa: 'aɪ ˈdaʊt ɪt' }, { en: 'surely', ipa: 'ˈʃʊrli' }] },
    { type: 'secrets', items: [
      { t: '"I doubt it" para decir no con suavidad', d: 'Si alguien pregunta "Will it be sunny tomorrow?", responder "I doubt it" es más natural que "No".' },
      { t: 'reckon vs. guess', d: 'En el Reino Unido oirás "I reckon"; en EE. UU., "I guess". Ambos son informales y se usan muchísimo.' },
      { t: 'Surely ≠ seguramente', d: '"Surely" suele expresar sorpresa o incredulidad: "Surely you don\'t believe that!" (¡No me digas que te lo crees!). No es simplemente "probablemente".' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: chismeando sobre el vecino', lines: [
      { who: 'Rita', en: "Have you seen the new car outside number 12? It must have cost a fortune.", es: '¿Viste el carro nuevo frente al número 12? Debe de haber costado una fortuna.' },
      { who: 'Omar', en: "I bet he got a promotion. Or he might have won the lottery!", es: 'Seguro que lo ascendieron. ¡O quizás ganó la lotería!' },
      { who: 'Rita', en: "I doubt it. He's always complaining about money.", es: 'Lo dudo. Siempre se queja del dinero.' },
      { who: 'Omar', en: "Chances are it's not his. It could be his brother's.", es: 'Lo más probable es que no sea suyo. Podría ser de su hermano.' },
      { who: 'Rita', en: "There's no way his brother has a car like that. He's a student!", es: 'Es imposible que su hermano tenga un carro así. ¡Es estudiante!' },
      { who: 'Omar', en: "Well, he's bound to tell us soon. He loves showing off.", es: 'Bueno, seguro que nos lo cuenta pronto. Le encanta presumir.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: "She's trained every day. She's ___ win.", options: ['bound to', 'unlikely to', 'doubt to'], answer: 0, explain: 'bound to = seguro que.' },
    { type: 'mc', q: '"Will he come?" — "I ___ it. He\'s very busy."', options: ['doubt', 'bet', 'reckon'], answer: 0, explain: 'I doubt it = lo dudo.' },
    { type: 'mc', q: 'Orden correcto:', options: ["He probably won't call.", "He won't probably call.", "He won't call probably."], answer: 0, explain: 'probably antes de won\'t.' },
    { type: 'fill', q: "There's no ___ he's fifty! He looks thirty.", answers: ['way'], explain: "There's no way." },
    { type: 'fill', q: '___ are they\'re stuck in traffic. (lo más probable)', answers: ['Chances'], explain: 'Chances are.' },
    { type: 'fill', q: 'Prices are ___ to rise. (es probable)', answers: ['likely'], explain: 'be likely to.' },
    { type: 'match', pairs: [['I bet', 'seguro que'], ['I guess', 'supongo'], ['doubt', 'dudar'], ['take a guess', 'adivinar']], explain: 'Vocabulario.' },
    { type: 'fix', q: 'Corrige: "It must cost a fortune last year."', answers: ['It must have cost a fortune last year.'], explain: 'Pasado → must have + participio.' },
    { type: 'translate', dir: 'es-en', q: 'Seguro que llueve mañana.', answers: ["It's bound to rain tomorrow", 'It is bound to rain tomorrow', "I bet it'll rain tomorrow", 'I bet it will rain tomorrow', "It's definitely going to rain tomorrow"], explain: 'bound to / I bet.' },
    { type: 'speak', say: "Chances are they're stuck in traffic.", es: 'Tono tranquilo.' },
    { type: 'write', q: 'Ves a un amigo con muletas y una gran sonrisa. Especula en 4 oraciones usando al menos 4 expresiones distintas de esta unidad.', model: "He must have had an accident. I bet he was playing football again. He's probably happy because he doesn't have to go to work. There's no way he broke his leg skiing; he's never been to the mountains.", checklist: ['Al menos 4 expresiones distintas', 'Una sobre el pasado (must/might have)', 'Una expresión coloquial (I bet, I doubt, there\'s no way)'] }
  ],
  test: [
    { type: 'mc', q: '"Surely you\'re not going out in this rain?" expresa…', options: ['sorpresa o incredulidad', 'certeza total', 'una orden'], answer: 0, explain: 'Surely = sorpresa.' },
    { type: 'mc', q: '¿Cuál expresa MENOS probabilidad?', options: ["He's unlikely to come.", "He'll probably come.", "He's bound to come."], answer: 0, explain: 'unlikely.' },
    { type: 'mc', q: '"I reckon" es típico de…', options: ['inglés británico informal', 'textos académicos', 'inglés americano formal'], answer: 0, explain: 'BrE informal.' },
    { type: 'mc', q: 'He ___ have known; nobody told him.', options: ["can't", "mustn't", 'must'], answer: 0, explain: "can't have." },
    { type: 'listen', say: 'I bet he got a promotion.', options: ['I bet he got a promotion.', 'I bet he got a portion.', 'I bet he gets a promotion.'], answer: 0, explain: 'got a promotion.' },
    { type: 'fill', q: "It's ___ to be expensive. (seguro que es)", answers: ['bound', 'likely', 'sure', 'certain', 'going'], explain: 'bound to.' },
    { type: 'fill', q: 'I ___ you\'re right. (supongo)', answers: ['guess', 'suppose', 'think'], explain: 'I guess.' },
    { type: 'fix', q: 'Corrige: "He is unlikely come."', answers: ['He is unlikely to come.', "He's unlikely to come."], explain: 'unlikely to.' },
    { type: 'translate', dir: 'es-en', q: 'Lo dudo.', answers: ['I doubt it'], explain: 'I doubt it.' },
    { type: 'order', words: ['way', "There's", 'no', 'true', "that's"], answer: "There's no way that's true", explain: "There's no way." }
  ],
  summary: {
    rules: ['must / might / can\'t (+ have) según la certeza.', 'bound to, likely to, unlikely to.', 'I bet, I reckon, I guess, I doubt, there\'s no way.'],
    avoid: ['will probably not → probably won\'t.', 'surely = probablemente (tiene matiz de sorpresa).', 'must + pasado.'],
    remember: 'Elige la expresión según cuán seguro estés.'
  },
  sources: [
    { name: 'Wikipedia — Epistemic modality', url: 'https://en.wikipedia.org/wiki/Epistemic_modality' },
    { name: 'Wikipedia — English modal auxiliary verbs', url: 'https://en.wikipedia.org/wiki/English_modal_auxiliary_verbs' }
  ],
  verification: 'Modales epistémicos (may, might, must) revisados con los artículos sobre modalidad epistémica y verbos modales ingleses. Las expresiones coloquiales (I bet, I reckon, be bound to, surely) y sus preferencias regionales siguen diccionarios de aprendizaje (no verificadas con enlace). Personajes ficticios. Transcripciones con la clave NAmE de Oxford, pendientes de contraste entrada por entrada.'
};
