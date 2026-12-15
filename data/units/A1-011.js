export default {
  id: 'A1-011',
  objective: 'Decir con qué frecuencia haces algo usando los adverbios de frecuencia: always, usually, often, sometimes, rarely, never.',
  learn: [
    'Los seis adverbios principales y su porcentaje aproximado.',
    'Que never ya es negativo: I never eat meat (no "I don\'t never").',
    'La diferencia entre usually y often.',
    'Cómo suenan y dónde llevan el acento.'
  ],
  realLife: 'Con estos adverbios tus descripciones de rutina ganan matices: no es lo mismo "a veces cocino" que "nunca cocino".',
  prereq: ['A1-008 Telling Someone About Your Day'],
  sections: [
    { type: 'text', title: '1. La escala de la frecuencia', html: `
<table class="t"><tr><th>Adverbio</th><th>Aproximadamente</th><th>Español</th><th>Ejemplo</th></tr>
<tr><td><b>always</b></td><td>100 %</td><td>siempre</td><td>I always have breakfast.</td></tr>
<tr><td><b>usually</b></td><td>≈ 80–90 %</td><td>normalmente, por lo general</td><td>I usually walk to work.</td></tr>
<tr><td><b>often</b></td><td>≈ 60–70 %</td><td>a menudo, con frecuencia</td><td>We often eat out.</td></tr>
<tr><td><b>sometimes</b></td><td>≈ 30–50 %</td><td>a veces</td><td>She sometimes works late.</td></tr>
<tr><td><b>rarely / seldom</b></td><td>≈ 5–10 %</td><td>casi nunca, rara vez</td><td>I rarely watch TV.</td></tr>
<tr><td><b>never</b></td><td>0 %</td><td>nunca</td><td>He never drinks coffee.</td></tr></table>
<p>Los porcentajes son orientativos: lo importante es el orden. <i>Hardly ever</i> (casi nunca) es muy frecuente en la conversación; <i>seldom</i> es más formal o escrito.</p>` },
    { type: 'grammar', title: '2. Never: una sola negación', html: `
<p><i>never</i> ya contiene la negación. Por eso el verbo va en <b>afirmativa</b>:</p>
<p>✓ <i>I <b>never</b> eat meat.</i> (Nunca como carne.)<br>✗ <i>I don't never eat meat.</i></p>
<p>Fíjate también en la -s: <i>He never <b>drinks</b> coffee.</i> Como no hay <i>doesn't</i>, la -s se queda en el verbo.</p>
<p><b>¿Y "not always"?</b> Sí existe, con significado diferente: <i>I don't always have breakfast.</i> = No siempre desayuno (a veces sí, a veces no).</p>
<p><b>usually vs. often:</b> <i>usually</i> = lo normal, lo habitual, la mayoría de veces. <i>often</i> = muchas veces, con frecuencia. <i>I usually take the bus</i> (es mi forma habitual de moverme). <i>I often visit my aunt</i> (la visito muchas veces).</p>` },
    { type: 'vocab', title: '3. Vocabulario de la unidad', items: [
      { en: 'always', es: 'siempre', sounds: 'ÓLueiz', ipa: 'ˈɔlweɪz', ex: 'I always drink water in the morning.', exEs: 'Siempre tomo agua en la mañana.', notes: 'Una sola l en la escritura. Acento en la primera sílaba.' },
      { en: 'usually', es: 'normalmente, por lo general', sounds: 'IÚyuali', ipa: 'ˈjuʒuəli', ex: 'We usually have dinner at eight.', exEs: 'Normalmente cenamos a las ocho.', notes: 'La s suena /ʒ/, como la "ll" rioplatense de "yo". Se reduce a "YUZH-li" al hablar rápido.' },
      { en: 'often', es: 'a menudo, con frecuencia', sounds: 'ÓFen', ipa: 'ˈɔfən', ex: 'They often go to the beach.', exEs: 'Van a la playa con frecuencia.', notes: 'La t normalmente no se pronuncia: "Ó-fen". Algunos hablantes sí la dicen.' },
      { en: 'sometimes', es: 'a veces', sounds: 'SÁMtaimz', ipa: 'ˈsʌmˌtaɪmz', ex: 'I sometimes cook on Sundays.', exEs: 'A veces cocino los domingos.', notes: 'Una sola palabra con -s final. "Sometime" (sin s) significa "algún día".' },
      { en: 'rarely', es: 'casi nunca, rara vez', sounds: 'RÉRli', ipa: 'ˈrɛrli', ex: 'She rarely watches TV.', exEs: 'Ella casi nunca ve televisión.', notes: 'Sinónimos: hardly ever (coloquial), seldom (formal).' },
      { en: 'hardly ever', es: 'casi nunca', sounds: 'JÁRDli É-ver', ipa: 'ˈhɑrdli ˈɛvər', ex: 'I hardly ever eat fast food.', exEs: 'Casi nunca como comida rápida.', notes: 'Muy común en la conversación.' },
      { en: 'never', es: 'nunca', sounds: 'NÉver', ipa: 'ˈnɛvər', ex: 'He never drinks coffee.', exEs: 'Él nunca toma café.', notes: 'Con verbo en afirmativa.' },
      { en: 'eat out', es: 'comer fuera (en restaurantes)', sounds: 'í-TÁUT', ipa: 'it ˈaʊt', ex: 'We often eat out on Fridays.', exEs: 'A menudo comemos fuera los viernes.', notes: 'Se unen: "ee-TOUT", con la t americana suave.' },
      { en: 'late', es: 'tarde (adverbio)', sounds: 'léit', ipa: 'leɪt', ex: 'She sometimes works late.', exEs: 'A veces trabaja hasta tarde.', notes: '"Tarde" del día (afternoon) es otra palabra. late = después de la hora habitual.' },
      { en: 'on time', es: 'a tiempo, puntual', sounds: 'on TÁIM', ipa: 'ɑn ˈtaɪm', ex: 'The train is always on time.', exEs: 'El tren siempre llega a tiempo.', notes: 'Con TO BE el adverbio va después: is always.' }
    ] },
    { type: 'pron', title: '4. Escucha los adverbios', html: `<p>Todos llevan el acento en la primera sílaba. Cuidado con <i>often</i> (t muda) y <i>usually</i> (/ʒ/).</p>`,
      items: [{ en: 'always, usually, often', ipa: 'ˈɔlweɪz · ˈjuʒuəli · ˈɔfən' }, { en: 'sometimes, rarely, never', ipa: 'ˈsʌmˌtaɪmz · ˈrɛrli · ˈnɛvər' }, { en: 'I usually walk to work.', ipa: 'aɪ ˈjuʒuəli ˈwɔk tə ˈwɜrk' }, { en: 'He never drinks coffee.', ipa: 'hi ˈnɛvər ˈdrɪŋks ˈkɔfi' }] },
    { type: 'secrets', items: [
      { t: 'Never no tiene compañía negativa', d: 'Piensa que never ya "gastó" la negación de la frase. Una frase inglesa estándar tiene solo una palabra negativa.' },
      { t: 'Suavizar con usually', d: 'Decir always puede sonar muy rotundo. Los nativos usan mucho usually y tend to para hablar de sí mismos con modestia.' },
      { t: 'Often: la t es opcional', d: 'Ambas pronunciaciones son aceptadas por los diccionarios. La más común en EE. UU. es sin t, pero /ˈɔftən/ no es un error.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: hábitos saludables', lines: [
      { who: 'Doctor', en: 'Do you exercise?', es: '¿Hace ejercicio?' },
      { who: 'You', en: 'Yes, I usually walk for thirty minutes.', es: 'Sí, normalmente camino treinta minutos.' },
      { who: 'Doctor', en: 'Good. And your diet? Do you eat fast food?', es: 'Bien. ¿Y su alimentación? ¿Come comida rápida?' },
      { who: 'You', en: 'I hardly ever eat fast food, but I often eat out with friends.', es: 'Casi nunca como comida rápida, pero a menudo como fuera con amigos.' },
      { who: 'Doctor', en: 'Do you smoke?', es: '¿Fuma?' },
      { who: 'You', en: 'No, never.', es: 'No, nunca.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '¿Qué adverbio significa 100 %?', options: ['usually', 'always', 'often'], answer: 1, explain: 'always = siempre.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["I don't never smoke.", 'I never smoke.', 'I never not smoke.'], answer: 1, explain: 'never ya es negativo.' },
    { type: 'mc', q: 'He never ___ coffee.', options: ['drink', 'drinks', "doesn't drink"], answer: 1, explain: 'Afirmativa con -s: never drinks.' },
    { type: 'match', pairs: [['always', 'siempre'], ['often', 'a menudo'], ['sometimes', 'a veces'], ['never', 'nunca']], explain: 'Escala de frecuencia.' },
    { type: 'order', words: ['usually', 'I', 'to', 'walk', 'work'], answer: 'I usually walk to work', explain: 'Sujeto + adverbio + verbo.' },
    { type: 'fill', q: 'I ___ eat fast food. (casi nunca, 2 palabras)', answers: ['hardly ever', 'rarely'], explain: 'hardly ever = casi nunca.' },
    { type: 'listen', say: 'often', options: ['often', 'open', 'offer'], answer: 0, explain: 'often /ˈɔfən/, t muda.' },
    { type: 'mc', q: '"I don\'t always have breakfast" significa…', options: ['Nunca desayuno.', 'No siempre desayuno.', 'Siempre desayuno.'], answer: 1, explain: 'not always = no siempre.' },
    { type: 'translate', dir: 'es-en', q: 'A veces cocino.', answers: ['I sometimes cook', 'Sometimes I cook', 'Sometimes, I cook'], explain: 'sometimes puede ir al principio o antes del verbo.' },
    { type: 'speak', say: 'I always have breakfast. I usually walk to work. I never smoke.', es: 'Siempre desayuno. Normalmente camino al trabajo. Nunca fumo.' }
  ],
  test: [
    { type: 'mc', q: 'Ordena de más a menos: ', options: ['always, often, usually, never', 'always, usually, often, sometimes, never', 'usually, always, sometimes, often, never'], answer: 1, explain: 'always > usually > often > sometimes > never.' },
    { type: 'mc', q: '¿Cuál es correcta?', options: ["She doesn't never eat meat.", 'She never eats meat.', 'She never eat meat.'], answer: 1, explain: 'never + verbo con -s.' },
    { type: 'mc', q: '"rarely" significa…', options: ['siempre', 'a veces', 'casi nunca'], answer: 2, explain: 'rarely = casi nunca.' },
    { type: 'mc', q: '"Sometimes" se escribe…', options: ['some times', 'sometimes', 'sometime'], answer: 1, explain: 'Una palabra con -s final.' },
    { type: 'fill', q: 'We ___ eat out on Fridays. (a menudo)', answers: ['often'], explain: 'often.' },
    { type: 'fill', q: 'They ___ have dinner at eight. (normalmente)', answers: ['usually'], explain: 'usually.' },
    { type: 'fix', q: 'Corrige: "I don\'t never watch TV."', answers: ['I never watch TV', 'I never watch TV.', "I don't ever watch TV"], explain: 'Una sola negación.' },
    { type: 'listen', say: 'usually', options: ['usually', 'usual', 'easily'], answer: 0, explain: 'usually /ˈjuʒuəli/.' },
    { type: 'translate', dir: 'es-en', q: 'Ella nunca toma café.', answers: ['She never drinks coffee'], explain: 'never drinks.' },
    { type: 'translate', dir: 'es-en', q: 'Siempre desayuno.', answers: ['I always have breakfast', 'I always eat breakfast'], explain: 'always have breakfast.' }
  ],
  summary: {
    rules: ['always > usually > often > sometimes > rarely/hardly ever > never.', 'never + verbo afirmativo.', 'not always = no siempre.', 'usually = lo habitual; often = muchas veces.'],
    avoid: ['"I don\'t never…".', '"He never drink" (falta -s).', 'Escribir "some times".'],
    remember: 'Una sola negación por frase.'
  },
  sources: [
    { name: 'Cambridge Dictionary — Adverbs of frequency', url: 'https://dictionary.cambridge.org/grammar/british-grammar/adverbs-and-adverb-phrases-position' },
    { name: 'British Council LearnEnglish — Adverbs of frequency', url: 'https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/adverbs-frequency' },
    { name: "Oxford Learner's Dictionaries — often (pronunciation)", url: 'https://www.oxfordlearnersdictionaries.com/definition/american_english/often' }
  ],
  verification: 'Escala y uso contrastados con Cambridge y British Council; los porcentajes son orientativos. Transcripciones según la clave americana de Oxford; pendientes de contraste entrada por entrada.'
};
