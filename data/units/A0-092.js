export default {
  id: 'A0-092',
  objective: 'Entender presentaciones orales cortas (nombre, origen, edad, trabajo, gustos) escuchando con la voz del dispositivo, y practicar estrategias de escucha.',
  learn: ['Escuchar primero la idea general, luego los datos.', 'Reconocer números, nombres y países al oído.', 'Usar la velocidad lenta (🐢) solo después de un primer intento.', 'Distinguir pares difíciles: thirteen/thirty, he/she, is/isn\'t.'],
  realLife: 'Presentaciones en una clase, en una reunión online o en un tour son la primera escucha real que harás en inglés.',
  prereq: ['A0-091 Reading: A Short Profile'],
  sections: [
    { type: 'text', title: '1. Cómo escuchar', html: `
<ol><li><b>Primera escucha</b> a velocidad normal: ¿quién habla? ¿de qué?</li>
<li><b>Segunda escucha</b>: busca los datos (nombre, número, país).</li>
<li><b>Tercera</b>, si hace falta, en lento 🐢.</li></ol>
<p>Nota honesta: el audio es la voz sintética de tu dispositivo (Web Speech API). Su calidad depende del sistema; complementa con audio real (podcasts para principiantes, videos con subtítulos en inglés).</p>` },
    { type: 'text', title: '2. Las presentaciones (lee después de escuchar)', html: `
<details><summary>Ver transcripción 1</summary><p><i>Hi, I'm Lucas. I'm thirty years old and I'm from Brazil. I'm a chef. I love music and soccer.</i></p></details>
<details><summary>Ver transcripción 2</summary><p><i>Hello, my name is Anna. I'm from Germany, but I live in London. I'm a student. I'm nineteen.</i></p></details>
<details><summary>Ver transcripción 3</summary><p><i>Good morning. I'm Mr. Patel. I'm your teacher. I'm from India. My class is on Tuesdays at seven p.m.</i></p></details>` },
    { type: 'vocab', title: '3. Vocabulario', items: [
      { en: 'chef', es: 'chef', sounds: 'shef', ipa: 'ʃɛf', ex: "I'm a chef.", exEs: 'Soy chef.', notes: 'ch = /ʃ/.' },
      { en: 'Brazil', es: 'Brasil', sounds: 'bra-ZÍL', ipa: 'brəˈzɪl', ex: "I'm from Brazil.", exEs: 'Soy de Brasil.', notes: 'Con z.' },
      { en: 'London', es: 'Londres', sounds: 'LÁN-den', ipa: 'ˈlʌndən', ex: 'I live in London.', exEs: 'Vivo en Londres.', notes: '' },
      { en: 'India', es: 'India', sounds: 'ÍN-di-a', ipa: 'ˈɪndiə', ex: "I'm from India.", exEs: 'Soy de la India.', notes: '' },
      { en: 'nineteen', es: 'diecinueve', sounds: 'nain-TÍIN', ipa: 'ˌnaɪnˈtin', ex: "I'm nineteen.", exEs: 'Tengo diecinueve.', notes: 'Acento al final.' }
    ] },
    { type: 'pron', title: '4. Pares que se confunden al oído', html: `<p>Escucha y compara.</p>`,
      items: [{ en: 'thirteen', ipa: 'ˌθərˈtin' }, { en: 'thirty', ipa: 'ˈθərti' }, { en: "he's", ipa: 'hiz' }, { en: "she's", ipa: 'ʃiz' }, { en: "it isn't", ipa: 'ɪt ˈɪzənt' }] },
    { type: 'secrets', items: [
      { t: 'No entiendes todo: ¡normal!', d: 'Incluso en tu idioma no oyes cada palabra; el cerebro completa. Céntrate en las palabras acentuadas.' },
      { t: 'Dictado', d: 'Escribir lo que oyes (listen-type) es uno de los mejores ejercicios de escucha y ortografía a la vez.' }
    ] },
    { type: 'dialogue', title: '5. Ejemplo real: tour en grupo', lines: [
      { who: 'Guide', en: "Hi everyone! I'm Tom, your guide today.", es: '¡Hola a todos! Soy Tom, su guía de hoy.' },
      { who: 'Guide', en: 'The tour is two hours. The bus is at ten thirty.', es: 'El tour dura dos horas. El bus es a las diez y media.' },
      { who: 'Jordan', en: 'Sorry, ten thirty or ten thirteen?', es: 'Perdón, ¿diez y treinta o diez y trece?' },
      { who: 'Guide', en: 'Ten thirty. Half past ten.', es: 'Diez y treinta. Diez y media.' }
    ] }
  ],
  practice: [
    { type: 'listen', q: 'Escucha: ¿de dónde es Lucas?', say: "Hi, I'm Lucas. I'm thirty years old and I'm from Brazil.", options: ['Brasil', 'Bolivia', 'Portugal'], answer: 0, explain: 'from Brazil.' },
    { type: 'listen', q: 'Escucha: ¿cuántos años tiene Lucas?', say: "I'm thirty years old.", options: ['13', '30', '33'], answer: 1, explain: 'THIR-ty.' },
    { type: 'listen', q: 'Escucha: ¿dónde vive Anna?', say: "I'm from Germany, but I live in London.", options: ['Alemania', 'Londres', 'Lima'], answer: 1, explain: 'live in London.' },
    { type: 'listen', q: 'Escucha: ¿cuándo es la clase?', say: 'My class is on Tuesdays at seven p.m.', options: ['jueves 7 p.m.', 'martes 7 p.m.', 'martes 11 a.m.'], answer: 1, explain: 'Tuesdays at 7 p.m.' },
    { type: 'listen-type', say: "I'm a chef", answers: ["I'm a chef", 'I am a chef'], explain: "I'm a chef." },
    { type: 'listen-type', say: 'nineteen', answers: ['nineteen', '19'], explain: '19.' },
    { type: 'speak', say: "Hi, I'm Jordan. I'm from Peru. I'm a student.", es: 'Hola, soy Jordan. Soy de Perú. Soy estudiante.' }
  ],
  test: [
    { type: 'listen', q: 'Escucha: ¿qué es Lucas?', say: "I'm a chef. I love music and soccer.", options: ['chef', 'chofer', 'jefe'], answer: 0, explain: 'chef.' },
    { type: 'listen', q: 'Escucha: ¿qué le gusta?', say: 'I love music and soccer.', options: ['música y fútbol', 'cine y fútbol', 'música y cocina'], answer: 0, explain: 'music and soccer.' },
    { type: 'listen', q: 'Escucha: ¿de dónde es Anna?', say: "Hello, my name is Anna. I'm from Germany.", options: ['Alemania', 'Gran Bretaña', 'Guatemala'], answer: 0, explain: 'Germany.' },
    { type: 'listen', q: 'Escucha: ¿cuántos años tiene Anna?', say: "I'm a student. I'm nineteen.", options: ['9', '19', '90'], answer: 1, explain: 'nine-TEEN.' },
    { type: 'listen', q: 'Escucha: ¿de dónde es el Sr. Patel?', say: "Good morning. I'm Mr. Patel. I'm from India.", options: ['Indonesia', 'India', 'Irlanda'], answer: 1, explain: 'India.' },
    { type: 'listen', q: 'Escucha: ¿a qué hora es el bus?', say: 'The bus is at ten thirty.', options: ['10:13', '10:30', '10:03'], answer: 1, explain: '10:30.' },
    { type: 'listen', q: 'Escucha: ¿quién es profesor?', say: "He's my teacher.", options: ['él', 'ella'], answer: 0, explain: "He's." },
    { type: 'listen-type', say: 'London', answers: ['London', 'london'], explain: 'London.' },
    { type: 'listen-type', say: 'thirteen', answers: ['thirteen', '13'], explain: '13.' },
    { type: 'listen-type', say: "I'm from Brazil", answers: ["I'm from Brazil", 'I am from Brazil'], explain: 'Brazil.' }
  ],
  summary: { rules: ['1.ª escucha: idea general; 2.ª: datos.', 'Atención a números -teen/-ty.', '🐢 lento solo después de intentarlo.'], avoid: ['Rendirte si no entiendes cada palabra.'], remember: 'Escucha palabras acentuadas: llevan la información.' },
  sources: [{ name: 'Web Speech API (síntesis de voz del navegador) — MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API' }],
  verification: 'Textos originales. El audio depende de las voces instaladas en el dispositivo; la app no garantiza acento americano en todos los sistemas.'
};
