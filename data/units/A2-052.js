export default {
  id: 'A2-052',
  objective: 'Usar los pronombres reflexivos (myself, yourself…) cuando sujeto y objeto coinciden, para dar énfasis y en by + reflexivo (solo), y reconocer verbos que en español son reflexivos pero en inglés no.',
  learn: ['myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.', 'Sujeto = objeto: I cut myself.', 'Énfasis: I did it myself.', 'by myself = solo/a. each other = mutuamente.', 'Verbos NO reflexivos en inglés: get up, relax, feel, meet, shower…'],
  realLife: '"Help yourself!", "Enjoy yourselves!", "I live by myself", "They love each other".',
  prereq: ['A2-051 Object Pronouns'],
  sections: [
    { type: 'grammar', title: '1. Las formas', html: `
<table><tr><th>Sujeto</th><th>Reflexivo</th></tr>
<tr><td>I</td><td>myself</td></tr><tr><td>you (singular)</td><td>yourself</td></tr>
<tr><td>he / she / it</td><td>himself / herself / itself</td></tr>
<tr><td>we</td><td>ourselves</td></tr><tr><td>you (plural)</td><td>yourselves</td></tr>
<tr><td>they</td><td>themselves</td></tr></table>
<p>Singular -self, plural -selves.</p>` },
    { type: 'grammar', title: '2. Usos', html: `
<ul><li><b>Sujeto = objeto:</b> I cut <b>myself</b> when I was making dinner. / Enjoy <b>yourselves</b> at the party!</li>
<li><b>Lo hizo personalmente:</b> The door was locked. I locked it <b>myself</b>.</li>
<li><b>by + reflexivo = solo/a:</b> He usually goes on vacation <b>by himself</b>.</li>
<li><b>each other</b> (mutuamente) ≠ reflexivo: They looked at <b>each other</b> (se miraron uno al otro) / They looked at <b>themselves</b> in the mirror (se miraron a sí mismos).</li></ul>` },
    { type: 'grammar', title: '3. ¡Cuidado! Reflexivos en español, no en inglés', html: `
<table><tr><th>Español</th><th>Inglés</th></tr>
<tr><td>me levanto</td><td>I get up</td></tr>
<tr><td>me relajo</td><td>I relax</td></tr>
<tr><td>me siento bien</td><td>I feel good</td></tr>
<tr><td>me ducho</td><td>I take a shower / I shower</td></tr>
<tr><td>nos conocimos</td><td>we met</td></tr>
<tr><td>me preocupo</td><td>I worry</td></tr></table>
<p>✗ <i>I relax myself</i>, ✗ <i>I feel myself good</i>.</p>` },
    { type: 'vocab', title: '4. Vocabulario', items: [
      { en: 'Help yourself!', es: '¡Sírvete!', sounds: 'jelp yor-SELF', ipa: 'ˈhɛlp jərˈsɛlf', ex: 'There\'s food in the kitchen. Help yourself!', exEs: 'Hay comida en la cocina. ¡Sírvete!', notes: '' },
      { en: 'Enjoy yourself!', es: '¡Diviértete!', sounds: 'en-YOI yor-SELF', ipa: 'ɪnˈdʒɔɪ jərˈsɛlf', ex: 'Enjoy yourselves!', exEs: '¡Diviértanse!', notes: 'enjoy necesita objeto.' },
      { en: 'by myself', es: 'solo/a, sin ayuda', sounds: 'bai mai-SELF', ipa: 'baɪ maɪˈsɛlf', ex: 'I live by myself.', exEs: 'Vivo sola.', notes: '' },
      { en: 'each other', es: 'el uno al otro', sounds: 'iich Á-der', ipa: 'ˌitʃ ˈʌðər', ex: 'They help each other.', exEs: 'Se ayudan mutuamente.', notes: '' },
      { en: 'hurt yourself', es: 'hacerte daño', sounds: 'jert yor-SELF', ipa: 'ˈhərt jərˈsɛlf', ex: "Be careful! Don't hurt yourself.", exEs: '¡Cuidado! No te hagas daño.', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: '"I enjoyed" necesita algo', d: 'enjoy no puede ir solo: "I enjoyed the party" o "I enjoyed myself". ✗ "I enjoyed a lot."' },
      { t: 'Se miraron', d: 'El "se" español puede ser reflexivo o recíproco. En inglés hay que elegir: themselves (a sí mismos) o each other (uno al otro).' }
    ] }
  ],
  practice: [
    { type: 'fill', q: 'I cut ___ while I was cooking.', answers: ['myself'], explain: 'myself.' },
    { type: 'fill', q: 'Enjoy ___, kids! (plural)', answers: ['yourselves'], explain: 'yourselves.' },
    { type: 'mc', q: '"Me levanto a las 7" →', options: ['I get up at 7.', 'I get myself up at 7.'], answer: 0, explain: 'No reflexivo.' },
    { type: 'mc', q: '"Se ayudan mutuamente" →', options: ['They help each other.', 'They help themselves.'], answer: 0, explain: 'each other.' },
    { type: 'fill', q: 'She lives by ___.', answers: ['herself'], explain: 'by herself.' },
    { type: 'translate', dir: 'es-en', q: 'Me siento cansada.', answers: ['I feel tired', "I'm tired"], explain: 'feel, sin reflexivo.' }
  ],
  test: [
    { type: 'mc', q: 'We painted the house ___.', options: ['ourselfs', 'ourselves', 'us'], answer: 1, explain: 'ourselves.' },
    { type: 'mc', q: 'He taught ___ to play guitar.', options: ['him', 'himself', 'hisself'], answer: 1, explain: 'himself.' },
    { type: 'mc', q: '"Nos conocimos en 2020" →', options: ['We met in 2020.', 'We met ourselves in 2020.'], answer: 0, explain: 'met.' },
    { type: 'mc', q: '"Relájate" →', options: ['Relax!', 'Relax yourself!'], answer: 0, explain: 'relax.' },
    { type: 'mc', q: 'They looked at ___ in surprise. (uno al otro)', options: ['themselves', 'each other'], answer: 1, explain: 'Recíproco.' },
    { type: 'fill', q: 'There\'s pizza. Help ___! (a ti)', answers: ['yourself', 'yourselves'], explain: 'Help yourself.' },
    { type: 'fill', q: 'My phone turns ___ off for no reason.', answers: ['itself'], explain: 'itself.' },
    { type: 'fix', q: 'Corrige: "I enjoyed a lot at the party."', answers: ['I enjoyed myself a lot at the party', 'I enjoyed the party a lot', 'I really enjoyed myself at the party'], explain: 'enjoy + objeto.' },
    { type: 'fix', q: 'Corrige: "I shower myself every morning."', answers: ['I shower every morning', 'I take a shower every morning'], explain: 'No reflexivo.' },
    { type: 'translate', dir: 'es-en', q: 'Vivo sola.', answers: ['I live alone', 'I live by myself'], explain: 'by myself / alone.' }
  ],
  summary: { rules: ['-self (singular), -selves (plural).', 'Sujeto = objeto; énfasis; by + reflexivo = solo.', 'each other = recíproco.'], avoid: ['Reflexivos con get up, relax, feel, meet, shower.', 'ourselfs, hisself.'], remember: 'enjoy necesita objeto: enjoy yourself.' },
  sources: [{ name: 'British Council LearnEnglish — Reflexive pronouns', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reflexive-pronouns' }],
  verification: 'Formas, usos (sujeto = objeto, énfasis, by + reflexivo, each other) y ejemplos contrastados con British Council. La lista de verbos reflexivos en español pero no en inglés no figura en esa página: es un contraste estándar no contrastado con una fuente concreta en esta sesión.'
};
