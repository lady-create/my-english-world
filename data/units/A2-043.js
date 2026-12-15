export default {
  id: 'A2-043',
  objective: "Dar y pedir consejos con should / shouldn't, y suavizarlos con I think you should… / Maybe you should…",
  learn: ['should + verbo base = deberías.', "shouldn't = no deberías.", 'Should I…? para pedir consejo.', 'I think / I don\'t think you should…'],
  realLife: 'Aconsejar a un amigo, a un compañero o a ti mismo: "You should rest", "You shouldn\'t drink so much coffee".',
  prereq: ["A2-042 Have To and Don't Have To"],
  sections: [
    { type: 'grammar', title: '1. La forma', html: `
<table><tr><th>Afirmativa</th><th>Negativa</th><th>Pregunta</th></tr>
<tr><td>You <b>should</b> sleep more.</td><td>You <b>shouldn't</b> work so late.</td><td><b>Should</b> I call her?</td></tr></table>
<p>Es un modal: verbo base, sin -s, sin do. Respuestas: Yes, you should. / No, you shouldn't.</p>` },
    { type: 'grammar', title: '2. Grados de fuerza', html: `
<table><tr><th>Más suave</th><th>Normal</th><th>Más fuerte</th></tr>
<tr><td>Maybe you should… / I think you should…</td><td>You should…</td><td>You must… / You have to…</td></tr></table>
<p>Para un consejo negativo, lo natural es <b>I don't think you should…</b> (no "I think you shouldn't").</p>
<p class="muted"><i>ought to</i> significa casi lo mismo que should, pero es menos frecuente, sobre todo en negativas y preguntas.</p>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'should', es: 'debería(s)', sounds: 'shud', ipa: 'ʃʊd', ex: 'You should see a doctor.', exEs: 'Deberías ir al médico.', notes: 'La l no suena.' },
      { en: "shouldn't", es: 'no debería(s)', sounds: 'SHU-dent', ipa: 'ˈʃʊdnt', ex: "You shouldn't worry.", exEs: 'No deberías preocuparte.', notes: '' },
      { en: 'advice', es: 'consejo(s)', sounds: 'ad-VÁIS', ipa: 'ədˈvaɪs', ex: 'Can I give you some advice?', exEs: '¿Te puedo dar un consejo?', notes: 'Incontable: a piece of advice.' },
      { en: 'rest', es: 'descansar', sounds: 'rest', ipa: 'rɛst', ex: 'You should rest.', exEs: 'Deberías descansar.', notes: '' },
      { en: 'take a break', es: 'tomarse un descanso', sounds: 'teik a BREIK', ipa: 'ˌteɪk ə ˈbreɪk', ex: 'You should take a break.', exEs: 'Deberías tomarte un descanso.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'advice no tiene plural', d: 'Error frecuente: "advices". Di "some advice" o "a piece of advice". El verbo es advise /ədˈvaɪz/ (con z).' },
      { t: 'should ≠ must', d: 'should es una recomendación; la otra persona decide. must y have to son obligaciones.' }
    ] },
    { type: 'dialogue', title: '4. Pidiendo consejo', lines: [
      { who: 'Jordan', en: "I'm always tired. What should I do?", es: 'Siempre estoy cansada. ¿Qué debería hacer?' },
      { who: 'Mia', en: 'I think you should go to bed earlier.', es: 'Creo que deberías acostarte más temprano.' },
      { who: 'Jordan', en: 'Should I stop drinking coffee?', es: '¿Debería dejar el café?' },
      { who: 'Mia', en: "I don't think you should stop, but you shouldn't drink it at night.", es: 'No creo que debas dejarlo, pero no deberías tomarlo de noche.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: 'You ___ see a doctor.', options: ['should', 'should to', 'shoulds'], answer: 0, explain: 'should + base.' },
    { type: 'fill', q: "You ___ eat so much sugar. (no deberías)", answers: ["shouldn't", 'should not'], explain: "shouldn't." },
    { type: 'fill', q: '___ I tell her the truth? (pedir consejo)', answers: ['Should'], explain: 'Should I…?' },
    { type: 'mc', q: 'Consejo negativo natural:', options: ["I don't think you should go.", "I think you shouldn't go."], answer: 0, explain: "I don't think…" },
    { type: 'mc', q: '¿Cuál es correcta?', options: ['She gave me some advices.', 'She gave me some advice.'], answer: 1, explain: 'Incontable.' },
    { type: 'translate', dir: 'es-en', q: 'Deberías descansar.', answers: ['You should rest', 'You should get some rest', 'You should relax'], explain: 'should.' }
  ],
  test: [
    { type: 'mc', q: 'He ___ study more.', options: ['shoulds', 'should', 'should to'], answer: 1, explain: 'Sin -s.' },
    { type: 'mc', q: '"Should I buy it?" — No:', options: ["No, you shouldn't.", "No, you don't should."], answer: 0, explain: "shouldn't." },
    { type: 'mc', q: 'Más suave:', options: ['Maybe you should talk to him.', 'You must talk to him.'], answer: 0, explain: 'Maybe you should.' },
    { type: 'mc', q: '"should" se pronuncia…', options: ['/ʃʊd/', '/ʃuld/'], answer: 0, explain: 'l muda.' },
    { type: 'fill', q: 'You look tired. You should take a ___.', answers: ['break', 'rest', 'nap'], explain: 'take a break.' },
    { type: 'fill', q: 'Can I give you a piece of ___? (consejo)', answers: ['advice'], explain: 'advice.' },
    { type: 'fix', q: 'Corrige: "You should to drink more water."', answers: ['You should drink more water'], explain: 'Sin to.' },
    { type: 'fix', q: 'Corrige: "Do I should call her?"', answers: ['Should I call her?', 'Should I call her'], explain: 'Should + S.' },
    { type: 'listen', say: "You shouldn't worry.", options: ["You shouldn't worry.", 'You should worry.'], answer: 0, explain: "shouldn't." },
    { type: 'translate', dir: 'es-en', q: '¿Qué debería hacer?', answers: ['What should I do?', 'What should I do'], explain: 'What should I do?' }
  ],
  summary: { rules: ['should + verbo base.', "Should I…? / I don't think you should…", 'advice es incontable.'], avoid: ['should to', 'advices'], remember: 'should suena /ʃʊd/.' },
  sources: [{ name: "Oxford Learner's Dictionaries — American English pronunciation key", url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Uso estándar de should para consejos; no se contrastó con una gramática concreta en esta sesión. La nota sobre ought to y la preferencia por "I don\'t think you should" son observaciones generales. IPA según la clave de Oxford.'
};
