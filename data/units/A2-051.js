export default {
  id: 'A2-051',
  objective: 'Usar correctamente los pronombres objeto (me, you, him, her, it, us, them) después de verbos y preposiciones, y evitar los errores típicos de orden con respecto al español.',
  learn: ['Sujeto vs objeto: I → me, he → him, she → her, we → us, they → them.', 'Van DESPUÉS del verbo o de la preposición.', 'Con dos objetos: Give it to me / Give me the book.', 'Me too / It\'s me (respuestas cortas).'],
  realLife: '"Can you help me?", "I love them", "Call her later": los pronombres objeto aparecen en casi cada frase.',
  prereq: ['A2-050 Modal Verbs review'],
  sections: [
    { type: 'grammar', title: '1. Sujeto y objeto', html: `
<table><tr><th>Sujeto</th><th>Objeto</th><th>Ejemplo</th></tr>
<tr><td>I</td><td><b>me</b></td><td>Can you help <b>me</b>?</td></tr>
<tr><td>you</td><td><b>you</b></td><td>I'll call <b>you</b>.</td></tr>
<tr><td>he</td><td><b>him</b></td><td>I saw <b>him</b> yesterday.</td></tr>
<tr><td>she</td><td><b>her</b></td><td>Tell <b>her</b> the truth.</td></tr>
<tr><td>it</td><td><b>it</b></td><td>I like <b>it</b>.</td></tr>
<tr><td>we</td><td><b>us</b></td><td>Come with <b>us</b>!</td></tr>
<tr><td>they</td><td><b>them</b></td><td>I love <b>them</b>.</td></tr></table>` },
    { type: 'grammar', title: '2. La posición: ¡después!', html: `
<p>En español el pronombre va antes del verbo ("Te llamo", "La vi"). En inglés va <b>después</b>:</p>
<ul><li>Te llamo → I'll call <b>you</b>. (✗ I you call)</li>
<li>La vi → I saw <b>her</b>.</li>
<li>Dámelo → Give <b>it to me</b>.</li></ul>
<p>Después de preposiciones también: with <b>me</b>, for <b>her</b>, to <b>them</b>, about <b>us</b>.</p>
<p>Con dos objetos: <i>Give me the book</i> / <i>Give it to me</i> (✗ Give me it suena poco natural en el estilo estándar).</p>` },
    { type: 'vocab', title: '3. Frases frecuentes', items: [
      { en: 'Help me!', es: '¡Ayúdame!', sounds: 'JELP mi', ipa: 'ˈhɛlp mi', ex: 'Can you help me?', exEs: '¿Me ayudas?', notes: '' },
      { en: 'Tell me.', es: 'Dime / Cuéntame.', sounds: 'TEL mi', ipa: 'ˈtɛl mi', ex: 'Tell me about your trip.', exEs: 'Cuéntame de tu viaje.', notes: '' },
      { en: 'with us', es: 'con nosotros', sounds: 'uiz AS', ipa: 'wɪð ˈʌs', ex: 'Do you want to come with us?', exEs: '¿Quieres venir con nosotros?', notes: '' },
      { en: 'for them', es: 'para ellos', sounds: 'for DEM', ipa: 'fər ˈðɛm', ex: 'This gift is for them.', exEs: 'Este regalo es para ellos.', notes: 'Débil: /ðəm/.' },
      { en: "It's me.", es: 'Soy yo.', sounds: 'its MI', ipa: 'ɪts ˈmi', ex: "Who's there? — It's me!", exEs: '¿Quién es? — ¡Soy yo!', notes: 'En inglés natural, "me", no "I".' }
    ] },
    { type: 'secrets', items: [
      { t: 'her tiene dos trabajos', d: 'her es objeto (I saw her = la vi) y posesivo (her car = su carro). El contexto lo aclara.' },
      { t: 'Le / les ≠ un solo pronombre', d: '"Le di el libro" puede ser a él o a ella: I gave him / her the book. El inglés obliga a elegir.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'Can you help ___?', options: ['I', 'me', 'my'], answer: 1, explain: 'Objeto.' },
    { type: 'mc', q: 'I saw ___ at the party. (a ella)', options: ['she', 'her', 'hers'], answer: 1, explain: 'her.' },
    { type: 'fill', q: 'Come with ___! (nosotros)', answers: ['us'], explain: 'us.' },
    { type: 'fill', q: 'I love my parents. I call ___ every day.', answers: ['them'], explain: 'them.' },
    { type: 'order', words: ['call', "I'll", 'you', 'later'], answer: "I'll call you later", explain: 'Verbo + objeto.' },
    { type: 'translate', dir: 'es-en', q: 'La vi ayer.', answers: ['I saw her yesterday', 'Yesterday I saw her'], explain: 'Verbo + her.' }
  ],
  test: [
    { type: 'mc', q: 'This is for ___. (para ti)', options: ['your', 'you', 'yours'], answer: 1, explain: 'you.' },
    { type: 'mc', q: 'We miss ___. (a él)', options: ['he', 'him', 'his'], answer: 1, explain: 'him.' },
    { type: 'mc', q: '"Who\'s there?" —', options: ["It's me.", "It's I."], answer: 0, explain: "It's me." },
    { type: 'mc', q: '"Dámelo" →', options: ['Give it to me.', 'Me give it.'], answer: 0, explain: 'Give it to me.' },
    { type: 'fill', q: 'My brother and I are here. Wait for ___!', answers: ['us'], explain: 'us.' },
    { type: 'fill', q: 'Where is my phone? I can\'t find ___.', answers: ['it'], explain: 'it.' },
    { type: 'fix', q: 'Corrige: "I you love."', answers: ['I love you'], explain: 'Verbo + objeto.' },
    { type: 'fix', q: 'Corrige: "Tell to me the truth."', answers: ['Tell me the truth'], explain: 'tell + objeto.' },
    { type: 'listen', say: 'Tell me about it.', options: ['Tell me about it.', 'Tell him about it.'], answer: 0, explain: 'me.' },
    { type: 'translate', dir: 'es-en', q: 'Te llamo mañana.', answers: ["I'll call you tomorrow", 'I will call you tomorrow', "I'm going to call you tomorrow"], explain: 'call you.' }
  ],
  summary: { rules: ['me, you, him, her, it, us, them.', 'Después del verbo o de la preposición.'], avoid: ['I you call.', 'Tell to me.'], remember: "It's me." },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Pronombres objeto y su posición son reglas básicas estándar; no se contrastaron con una gramática concreta en esta sesión. La preferencia por "Give it to me" sobre "Give me it" es una tendencia del inglés estándar, no una regla absoluta. IPA según la clave de Oxford.'
};
