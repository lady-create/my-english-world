export default {
  id: 'A1-057',
  objective: 'Desenvolverte en un restaurante de principio a fin: pedir mesa, leer la carta, pedir la comida, resolver un problema y pedir la cuenta.',
  learn: [
    'Las fases de una visita: llegar, pedir, comer, pagar.',
    'Las preguntas típicas del mesero y cómo responderlas.',
    'Vocabulario de la carta: appetizer, main course, dessert, side.',
    'Pedir la cuenta y entender la propina (tip) en EE. UU.'
  ],
  realLife: 'Para comer fuera en un viaje sin señalar la carta con el dedo, y entender lo que el mesero te pregunta a toda velocidad.',
  prereq: ['A1-055 A Cup Of, A Piece Of', 'A1-056 At the Supermarket'],
  sections: [
    { type: 'text', title: '1. Las cuatro fases', html: `
<table class="t"><tr><th>Fase</th><th>Mesero / anfitrión</th><th>Tú</th></tr>
<tr><td>Llegar</td><td>Hi! <b>How many?</b> / Do you have a reservation?</td><td><b>A table for two</b>, please. / We have a reservation <b>under</b> García.</td></tr>
<tr><td>Pedir</td><td><b>Are you ready to order?</b> / What can I get you?</td><td>Yes. <b>I'll have</b> the chicken, please. / Not yet. <b>Can we have a few more minutes?</b></td></tr>
<tr><td>Comer</td><td><b>How is everything?</b></td><td>It's delicious, thanks!</td></tr>
<tr><td>Pagar</td><td>Can I get you anything else?</td><td>No, thanks. <b>Can we have the check, please?</b></td></tr></table>
<p><b>I'll have…</b> (= I will have) es la forma más natural de pedir en un restaurante. <i>I'd like…</i> también es perfecto (lo verás en A1-058).</p>` },
    { type: 'grammar', title: '2. La carta (the menu)', html: `
<ul>
<li><b>appetizer</b> (US) / <b>starter</b> (UK): entrada</li>
<li><b>main course</b> / <b>entrée</b> (US): plato de fondo. ¡Ojo! En EE. UU. <i>entrée</i> es el plato principal, no la entrada.</li>
<li><b>side</b> / <b>side dish</b>: guarnición (fries, salad, rice)</li>
<li><b>dessert</b>: postre (con doble s y acento al final: di-ZÉRT). <i>desert</i> = desierto.</li>
<li><b>drinks</b> / <b>beverages</b>: bebidas</li>
</ul>
<p>Preguntas útiles sobre la carta: <i>What do you recommend?</i> (¿Qué me recomienda?) · <i>What comes with it?</i> (¿Con qué viene?) · <i>Is it spicy?</i> (¿Es picante?) · <i>Does it have nuts?</i> (¿Tiene nueces?).</p>` },
    { type: 'grammar', title: '3. Cuando algo sale mal', html: `
<p>Sé breve y amable: <b>Excuse me</b> + el problema.</p>
<ul>
<li>Excuse me, this isn't what I ordered. — Esto no es lo que pedí.</li>
<li>Excuse me, my soup is cold. — Mi sopa está fría.</li>
<li>Excuse me, can I have another fork? — ¿Me da otro tenedor?</li>
<li>Excuse me, I think there's a mistake on the check. — Creo que hay un error en la cuenta.</li>
</ul>` },
    { type: 'vocab', title: '4. Vocabulario de la unidad', items: [
      { en: 'server', es: 'mesero, mesera', sounds: 'SÉR-ver', ipa: 'ˈsɜrvər', ex: 'Our server is very nice.', exEs: 'Nuestro mesero es muy amable.', notes: 'También waiter / waitress.' },
      { en: 'menu', es: 'carta, menú', sounds: 'MÉN-yu', ipa: 'ˈmɛnju', ex: 'Can I see the menu, please?', exEs: '¿Puedo ver la carta, por favor?', notes: 'Acento en MEN.' },
      { en: 'appetizer', es: 'entrada, aperitivo', sounds: 'Á-pe-tai-zer', ipa: 'ˈæpəˌtaɪzər', ex: "Let's share an appetizer.", exEs: 'Compartamos una entrada.', notes: 'UK: starter.' },
      { en: 'main course', es: 'plato principal', sounds: 'méin KÓRS', ipa: 'ˈmeɪn ˈkɔrs', ex: 'For my main course, the fish.', exEs: 'De plato principal, el pescado.', notes: 'US: entrée.' },
      { en: 'dessert', es: 'postre', sounds: 'di-ZÉRT', ipa: 'dɪˈzɜrt', ex: 'Do you have room for dessert?', exEs: '¿Tienes espacio para el postre?', notes: 'desert (desierto) = DÉ-zert.' },
      { en: 'side', es: 'guarnición, acompañamiento', sounds: 'SÁID', ipa: 'saɪd', ex: 'It comes with a side of fries.', exEs: 'Viene con papas fritas.', notes: 'side salad = ensalada de acompañamiento.' },
      { en: "I'll have", es: 'voy a querer, para mí', sounds: 'ÁIL jav', ipa: 'aɪl ˈhæv', ex: "I'll have the pasta, please.", exEs: 'Para mí la pasta, por favor.', notes: 'La forma más común de pedir.' },
      { en: 'the check', es: 'la cuenta', sounds: 'de CHÉK', ipa: 'ðə ˈtʃɛk', ex: 'Can we have the check, please?', exEs: '¿Nos trae la cuenta, por favor?', notes: 'UK: the bill.' },
      { en: 'tip', es: 'propina', sounds: 'TÍP', ipa: 'tɪp', ex: 'Is the tip included?', exEs: '¿La propina está incluida?', notes: 'En EE. UU. se espera 15–20 %.' },
      { en: 'to go', es: 'para llevar', sounds: 'tu GÓU', ipa: 'tə ˈɡoʊ', ex: 'Can I get this to go?', exEs: '¿Me lo puede poner para llevar?', notes: 'UK: to take away.' },
      { en: 'spicy', es: 'picante', sounds: 'SPÁI-si', ipa: 'ˈspaɪsi', ex: 'Is the curry spicy?', exEs: '¿El curry es picante?', notes: 'hot también puede significar picante.' },
      { en: 'delicious', es: 'delicioso', sounds: 'di-LÍ-shos', ipa: 'dɪˈlɪʃəs', ex: "Everything is delicious!", exEs: '¡Todo está delicioso!', notes: 'ci suena /ʃ/ ("sh").' }
    ] },
    { type: 'pron', title: '5. dessert vs. desert', html: `<p>Truco para recordarlo: <b>dessert</b> tiene dos s porque siempre quieres <i>dos</i> postres. Y el acento cambia: des<b>SERT</b> (postre) vs. <b>DES</b>ert (desierto).</p>`,
      items: [{ en: 'dessert', ipa: 'dɪˈzɜrt' }, { en: 'desert', ipa: 'ˈdɛzərt' }, { en: "I'll have the soup.", ipa: 'aɪl ˈhæv ðə ˈsup' }, { en: 'Can we have the check?', ipa: 'kən wi ˈhæv ðə ˈtʃɛk' }] },
    { type: 'secrets', items: [
      { t: 'La propina en EE. UU.', d: 'Los meseros ganan poco sueldo base y viven de la propina. Lo normal es 15–20 % del total. En el Reino Unido suele ser 10–12,5 % y a veces ya viene incluida como "service charge".' },
      { t: 'Refills gratis', d: 'En muchos restaurantes de EE. UU. las gaseosas y el café tienen "free refills": te vuelven a llenar el vaso gratis.' },
      { t: 'El gesto de la cuenta', d: 'Si el mesero está lejos, hacer como que firmas en el aire es una forma aceptada de pedir la cuenta.' },
      { t: 'For here or to go?', d: 'En cafeterías y comida rápida: ¿para comer aquí o para llevar? Responde "For here" o "To go".' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: cena para dos', lines: [
      { who: 'Host', en: 'Good evening! How many?', es: '¡Buenas noches! ¿Cuántos son?' },
      { who: 'You', en: 'A table for two, please.', es: 'Una mesa para dos, por favor.' },
      { who: 'Server', en: 'Here are your menus. Can I get you something to drink?', es: 'Aquí tienen las cartas. ¿Les traigo algo de tomar?' },
      { who: 'You', en: 'Two glasses of water, please. What do you recommend?', es: 'Dos vasos de agua, por favor. ¿Qué nos recomienda?' },
      { who: 'Server', en: 'The salmon is very popular. It comes with rice and a side salad.', es: 'El salmón es muy popular. Viene con arroz y una ensalada.' },
      { who: 'You', en: "Great. I'll have the salmon. Is the chicken soup spicy?", es: 'Genial. Yo quiero el salmón. ¿La sopa de pollo es picante?' },
      { who: 'Server', en: 'No, not at all.', es: 'No, para nada.' },
      { who: 'Friend', en: "Then I'll have the soup, please.", es: 'Entonces yo quiero la sopa, por favor.' },
      { who: 'Server', en: 'How is everything?', es: '¿Qué tal todo?' },
      { who: 'You', en: "It's delicious, thank you. Can we have the check, please?", es: 'Delicioso, gracias. ¿Nos trae la cuenta, por favor?' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'El mesero dice "How many?". Respondes…', options: ['A table for three, please.', 'Three dollars.', "I'll have three."], answer: 0, explain: 'Pregunta cuántas personas son.' },
    { type: 'mc', q: '"dessert" es…', options: ['el desierto', 'el postre', 'la entrada'], answer: 1, explain: 'dessert = postre.' },
    { type: 'mc', q: 'En EE. UU., "entrée" es…', options: ['la entrada', 'el plato principal', 'la bebida'], answer: 1, explain: 'Falso amigo: entrée = main course.' },
    { type: 'listen', say: 'dessert', options: ['dessert', 'desert', 'decide'], answer: 0, explain: 'Acento al final: di-ZÉRT.' },
    { type: 'fill', q: "I'___ have the chicken, please.", answers: ['ll'], explain: "I'll have…" },
    { type: 'fill', q: 'Can we have the ___, please? (la cuenta, US)', answers: ['check'], explain: 'the check (US) / the bill (UK).' },
    { type: 'match', pairs: [['appetizer', 'entrada'], ['side', 'guarnición'], ['tip', 'propina'], ['to go', 'para llevar']], explain: 'Vocabulario del restaurante.' },
    { type: 'order', words: ['do', 'What', 'recommend', 'you'], answer: 'What do you recommend', explain: 'What do you recommend?' },
    { type: 'translate', dir: 'es-en', q: 'Una mesa para dos, por favor.', answers: ['A table for two, please', 'A table for two please'], explain: 'A table for two.' },
    { type: 'speak', say: "I'll have the salmon and a glass of water, please.", es: 'Para mí el salmón y un vaso de agua, por favor.' }
  ],
  test: [
    { type: 'mc', q: '"Are you ready to order?" — Todavía no estás listo. Dices…', options: ["Yes, I'm ready.", 'Can we have a few more minutes?', 'The check, please.'], answer: 1, explain: 'Pide unos minutos más.' },
    { type: 'mc', q: '"How is everything?" significa…', options: ['¿Cuánto es todo?', '¿Qué tal está todo?', '¿Dónde está todo?'], answer: 1, explain: 'El mesero pregunta si te gusta.' },
    { type: 'mc', q: 'La cuenta en el Reino Unido:', options: ['the check', 'the bill', 'the tip'], answer: 1, explain: 'UK: bill.' },
    { type: 'mc', q: 'Tu sopa está fría. Dices…', options: ['Excuse me, my soup is cold.', 'My soup is cold, give me other.', 'Cold soup!'], answer: 0, explain: 'Excuse me + el problema, con calma.' },
    { type: 'listen', say: 'Can we have the check, please?', options: ['Can we have the check, please?', 'Can we have a chicken, please?', 'Can we check the cheese, please?'], answer: 0, explain: 'the check = la cuenta.' },
    { type: 'fill', q: 'What does it come ___? (¿Con qué viene?)', answers: ['with'], explain: 'come with.' },
    { type: 'fill', q: 'Do you have a reservation? — Yes, ___ Pérez. (a nombre de)', answers: ['under'], explain: 'a reservation under + apellido.' },
    { type: 'fix', q: 'Corrige: "I want the desert, please."', answers: ["I'll have the dessert, please", "I'd like the dessert, please", 'I want the dessert, please', "I'll have the dessert please", "I'd like the dessert please", 'I want the dessert please'], explain: 'dessert (postre) lleva doble s.' },
    { type: 'translate', dir: 'es-en', q: '¿Me lo puede poner para llevar?', answers: ['Can I get this to go?', 'Can I have this to go?', 'Can I get it to go?', 'Can I have it to go?'], explain: 'to go = para llevar.' },
    { type: 'translate', dir: 'es-en', q: '¿Es picante?', answers: ['Is it spicy?', 'Is it hot?'], explain: 'spicy.' }
  ],
  summary: {
    rules: ['A table for two, please.', "I'll have… = la forma natural de pedir.", 'Can we have the check (US) / bill (UK), please?', 'appetizer → main course → dessert.'],
    avoid: ['Confundir dessert y desert.', 'Pensar que entrée es la entrada (en EE. UU.).', 'Olvidar la propina en EE. UU.'],
    remember: "I'll have…, please. — y la comida llega."
  },
  sources: [
    { name: 'Oxford Learner\'s Dictionaries — dessert', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/dessert' },
    { name: 'Oxford Learner\'s Dictionaries — entrée', url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/entree' },
    { name: 'Cambridge Dictionary — check (US) / bill', url: 'https://dictionary.cambridge.org/dictionary/english/check' }
  ],
  verification: 'Uso de entrée (US) y check/bill contrastado con Oxford y Cambridge. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
