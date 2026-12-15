export default {
  id: 'A2-047',
  objective: "Entender y explicar normas de un trabajo o centro de estudios combinando must, mustn't, have to, don't have to, can, can't y should.",
  learn: ['Leer un reglamento sencillo.', "can / can't para permiso y prohibición (normas de otros).", 'Explicar normas a otra persona con have to / don\'t have to.', 'Vocabulario de trabajo y escuela.'],
  realLife: 'Primer día en un trabajo, en una academia o en un intercambio: entender qué es obligatorio, qué está prohibido y qué es opcional.',
  prereq: ['A2-046 Would Like vs. Like'],
  sections: [
    { type: 'grammar', title: '1. Resumen de modales para normas', html: `
<table><tr><th>Significado</th><th>Formas</th></tr>
<tr><td>Obligatorio</td><td>must, have to</td></tr>
<tr><td>Prohibido</td><td>mustn't, can't, must not (escrito)</td></tr>
<tr><td>No obligatorio</td><td>don't have to</td></tr>
<tr><td>Permitido</td><td>can, be allowed to</td></tr>
<tr><td>Recomendado</td><td>should</td></tr></table>
<p><b>can't</b> se usa mucho para normas que no hiciste tú: <i>You can't take photos in the museum.</i></p>` },
    { type: 'text', title: '2. Reglamento de Sunrise Language School', html: `
<p class="muted">Escuela ficticia creada para esta lección.</p>
<div class="card inner"><p><b>Student Rules</b></p>
<ul><li>Students must arrive on time. Classes start at 9:00 a.m.</li>
<li>You must not use your phone during exams.</li>
<li>You don't have to wear a uniform, but you should wear comfortable clothes.</li>
<li>You can eat and drink in the cafeteria, but you can't eat in the classrooms.</li>
<li>If you miss a class, you have to send an email to your teacher.</li>
<li>You don't have to buy the books. You can borrow them from the library.</li>
<li>You should practice English at home for 20 minutes every day.</li></ul></div>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'on time', es: 'puntual, a tiempo', sounds: 'an TAIM', ipa: 'ɑn ˈtaɪm', ex: 'You must arrive on time.', exEs: 'Debes llegar puntual.', notes: '' },
      { en: 'miss (a class)', es: 'faltar (a una clase)', sounds: 'mis', ipa: 'mɪs', ex: 'If you miss a class, email your teacher.', exEs: 'Si faltas a clase, escribe a tu profesor.', notes: '' },
      { en: 'borrow', es: 'pedir prestado', sounds: 'BÁ-rou', ipa: 'ˈbɑroʊ', ex: 'You can borrow books from the library.', exEs: 'Puedes pedir libros prestados en la biblioteca.', notes: 'Prestar = lend.' },
      { en: 'be allowed to', es: 'tener permitido', sounds: 'bi a-LÁUD tu', ipa: 'bi əˈlaʊd tə', ex: "We're not allowed to wear jeans.", exEs: 'No nos permiten usar jeans.', notes: '' },
      { en: 'dress code', es: 'código de vestimenta', sounds: 'DRES koud', ipa: 'ˈdrɛs ˌkoʊd', ex: 'Is there a dress code?', exEs: '¿Hay código de vestimenta?', notes: '' }
    ] },
    { type: 'secrets', items: [
      { t: 'borrow vs lend', d: 'borrow = pedir prestado (recibes). lend = prestar (das). "Can I borrow your pen?" = "Can you lend me your pen?"' },
      { t: 'Explicar normas a otros', d: 'Al contar normas a alguien, lo más natural es have to / don\'t have to / can / can\'t: "At my job, we have to start at 8, but we don\'t have to wear a suit."' }
    ] }
  ],
  practice: [
    { type: 'mc', local: true, q: 'Reglamento: ¿A qué hora empiezan las clases?', options: ['8:00', '9:00', '10:00'], answer: 1, explain: 'start at 9:00 a.m.' },
    { type: 'mc', local: true, q: 'Reglamento: ¿Es obligatorio el uniforme?', options: ['Sí.', 'No.'], answer: 1, explain: "You don't have to wear a uniform." },
    { type: 'mc', local: true, q: 'Reglamento: ¿Dónde se puede comer?', options: ['en las aulas', 'en la cafetería'], answer: 1, explain: 'in the cafeteria.' },
    { type: 'mc', q: '"Can I borrow your pen?" significa…', options: ['¿Me prestas tu lapicero?', '¿Te presto mi lapicero?'], answer: 0, explain: 'borrow = pedir prestado.' },
    { type: 'fill', q: "You ___ take photos in the museum. (prohibido, norma externa)", answers: ["can't", 'cannot', "mustn't"], explain: "can't." },
    { type: 'fill', q: "We're not ___ to wear jeans at work. (permitido)", answers: ['allowed'], explain: 'allowed.' },
    { type: 'write', q: 'Escribe 5 normas de tu trabajo, escuela o casa usando have to, don\'t have to, can, can\'t y should.', model: "At my office, we have to start at 8:30. We don't have to wear a suit, but we should look professional. We can work from home on Fridays. We can't eat at our desks.", checklist: ['¿Usaste los 5 modales?', '¿Verbo base después de cada modal?', '¿Hay una norma opcional (don\'t have to)?'] }
  ],
  test: [
    { type: 'mc', local: true, q: 'Reglamento: Si faltas a clase…', options: ['tienes que escribir un correo al profesor.', 'tienes que pagar una multa.'], answer: 0, explain: 'send an email to your teacher.' },
    { type: 'mc', local: true, q: 'Reglamento: ¿Hay que comprar los libros?', options: ['Sí.', 'No, se pueden pedir prestados.'], answer: 1, explain: "don't have to buy." },
    { type: 'mc', local: true, q: 'Reglamento: ¿Cuánto deberías practicar en casa?', options: ['10 minutos', '20 minutos', '1 hora'], answer: 1, explain: '20 minutes.' },
    { type: 'mc', local: true, q: 'Reglamento: ¿Qué está prohibido en los exámenes?', options: ['usar el celular', 'beber agua'], answer: 0, explain: 'must not use your phone.' },
    { type: 'mc', q: 'No obligatorio:', options: ["don't have to", "mustn't"], answer: 0, explain: "don't have to." },
    { type: 'mc', q: '"¿Me prestas tu libro?" →', options: ['Can you lend me your book?', 'Can you borrow me your book?'], answer: 0, explain: 'lend.' },
    { type: 'fill', q: 'Students ___ arrive on time. (obligatorio)', answers: ['must', 'have to'], explain: 'must / have to.' },
    { type: 'fill', q: 'You ___ eat in the cafeteria. (permitido)', answers: ['can'], explain: 'can.' },
    { type: 'fix', q: 'Corrige: "We don\'t can use phones in class."', answers: ["We can't use phones in class", 'We cannot use phones in class'], explain: "can't." },
    { type: 'translate', dir: 'es-en', q: 'No tenemos que usar uniforme.', answers: ["We don't have to wear a uniform", 'We do not have to wear a uniform', "We don't have to wear uniforms"], explain: "don't have to." }
  ],
  summary: { rules: ['Obligatorio: must / have to.', "Prohibido: mustn't / can't.", "Opcional: don't have to.", 'Permitido: can / be allowed to.', 'Recomendado: should.'], avoid: ["don't can", 'borrow ↔ lend'], remember: "can't para normas que no hiciste tú." },
  sources: [{ name: 'British Council LearnEnglish — Modals: permission and obligation', url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-permission-obligation' }],
  verification: "Uso de can't para normas externas (\"You can't take photos in the museum\") y must/have to contrastados con British Council. Reglamento de una escuela ficticia escrito para esta unidad. borrow/lend es un uso estándar no contrastado con una entrada concreta en esta sesión."
};
