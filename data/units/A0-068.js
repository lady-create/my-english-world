export default {
  id: 'A0-068',
  objective: 'Nombrar muebles y electrodomésticos comunes y situarlos en cada habitación con preposiciones de lugar.',
  learn: ['20 muebles y aparatos.', 'furniture es incontable: a piece of furniture.', 'Situar objetos: The sofa is next to the window.', 'Repaso: in, on, under, next to, behind, in front of, between.'],
  realLife: 'Describir dónde está cada cosa sirve para mudanzas, alquilar con amigos, comprar en una tienda de muebles o encontrar algo en casa de otra persona.',
  prereq: ['A0-067 Rooms of the House'],
  sections: [
    { type: 'grammar', title: '1. furniture: incontable', html: `
<p><b>furniture</b> (muebles) es <b>incontable</b> en inglés: <i>The furniture is new</i> (no "furnitures are"). Un mueble = <b>a piece of furniture</b>.</p>` },
    { type: 'grammar', title: '2. Situar los muebles', html: `
<ul><li>The sofa is <b>in</b> the living room, <b>in front of</b> the TV.</li>
<li>The lamp is <b>on</b> the table, <b>next to</b> the bed.</li>
<li>The shoes are <b>under</b> the bed. The fridge is <b>between</b> the stove and the sink.</li></ul>` },
    { type: 'vocab', title: '3. Sala y dormitorio', items: [
      { en: 'sofa / couch', es: 'sofá', sounds: 'SÓU-fa / kauch', ipa: 'ˈsoʊfə / kaʊtʃ', ex: 'The cat is on the couch.', exEs: 'El gato está en el sofá.', notes: 'couch es muy común en EE. UU.' },
      { en: 'armchair', es: 'sillón', sounds: 'ÁRM-cher', ipa: 'ˈɑrmˌtʃɛr', ex: 'a comfortable armchair', exEs: 'un sillón cómodo', notes: '' },
      { en: 'TV', es: 'tele', sounds: 'ti-VÍ', ipa: 'ˌtiˈvi', ex: 'The TV is on the wall.', exEs: 'La tele está en la pared.', notes: '' },
      { en: 'shelf / shelves', es: 'repisa / estante(s)', sounds: 'shelf / shelvz', ipa: 'ʃɛlf / ʃɛlvz', ex: 'The books are on the shelves.', exEs: 'Los libros están en los estantes.', notes: 'Plural -ves.' },
      { en: 'rug', es: 'alfombra', sounds: 'rag', ipa: 'rʌɡ', ex: 'a red rug', exEs: 'una alfombra roja', notes: 'Alfombra de pared a pared: carpet.' },
      { en: 'closet', es: 'clóset, ropero', sounds: 'KLÁ-zet', ipa: 'ˈklɑzət', ex: 'My clothes are in the closet.', exEs: 'Mi ropa está en el clóset.', notes: 'Reino Unido: wardrobe.' },
      { en: 'pillow', es: 'almohada', sounds: 'PÍ-lou', ipa: 'ˈpɪloʊ', ex: 'a soft pillow', exEs: 'una almohada suave', notes: '' },
      { en: 'mirror', es: 'espejo', sounds: 'MÍ-rer', ipa: 'ˈmɪrər', ex: 'The mirror is behind the door.', exEs: 'El espejo está detrás de la puerta.', notes: '' },
      { en: 'desk', es: 'escritorio', sounds: 'desk', ipa: 'dɛsk', ex: 'My laptop is on the desk.', exEs: 'Mi laptop está en el escritorio.', notes: '' }
    ] },
    { type: 'vocab', title: '4. Cocina y baño', items: [
      { en: 'fridge', es: 'refrigeradora', sounds: 'frich', ipa: 'frɪdʒ', ex: 'The milk is in the fridge.', exEs: 'La leche está en la refri.', notes: 'Formal: refrigerator.' },
      { en: 'stove', es: 'cocina (aparato)', sounds: 'stóuv', ipa: 'stoʊv', ex: 'Be careful, the stove is hot!', exEs: '¡Cuidado, la cocina está caliente!', notes: 'Reino Unido: cooker.' },
      { en: 'oven', es: 'horno', sounds: 'Á-ven', ipa: 'ˈʌvən', ex: 'The cake is in the oven.', exEs: 'El pastel está en el horno.', notes: 'Vocal /ʌ/.' },
      { en: 'microwave', es: 'microondas', sounds: 'MÁI-kro-ueiv', ipa: 'ˈmaɪkrəˌweɪv', ex: 'Use the microwave.', exEs: 'Usa el microondas.', notes: '' },
      { en: 'sink', es: 'lavadero, lavabo', sounds: 'sink', ipa: 'sɪŋk', ex: 'The dishes are in the sink.', exEs: 'Los platos están en el lavadero.', notes: '' },
      { en: 'shower', es: 'ducha', sounds: 'SHÁU-er', ipa: 'ˈʃaʊər', ex: 'The shower is cold!', exEs: '¡La ducha está fría!', notes: '' },
      { en: 'toilet', es: 'inodoro', sounds: 'TÓI-let', ipa: 'ˈtɔɪlət', ex: 'The toilet is next to the shower.', exEs: 'El inodoro está al lado de la ducha.', notes: '' },
      { en: 'furniture', es: 'muebles', sounds: 'FÉR-ni-cher', ipa: 'ˈfərnɪtʃər', ex: 'The furniture is old.', exEs: 'Los muebles son viejos.', notes: 'Incontable.' }
    ] },
    { type: 'pron', title: '5. Palabras traicioneras', html: `<p><b>oven</b> se dice "Á-ven" (no "ou-ven"); <b>closet</b> "KLÁ-zet"; <b>furniture</b> "FÉR-ni-cher".</p>`,
      items: [{ en: 'oven', ipa: 'ˈʌvən' }, { en: 'closet', ipa: 'ˈklɑzət' }, { en: 'furniture', ipa: 'ˈfərnɪtʃər' }, { en: 'mirror', ipa: 'ˈmɪrər' }] },
    { type: 'secrets', items: [
      { t: 'carpet ≠ carpeta', d: 'carpet = alfombra (de toda la habitación). Carpeta = folder.' },
      { t: 'furnished', d: 'En anuncios de alquiler: furnished (amueblado) / unfurnished (sin amueblar).' }
    ] },
    { type: 'dialogue', title: '6. Ejemplo real: ¿dónde está todo?', lines: [
      { who: 'Mia', en: 'Where are the glasses?', es: '¿Dónde están los vasos?' },
      { who: 'Jordan', en: "They're on the shelf, above the sink.", es: 'Están en la repisa, encima del lavadero.' },
      { who: 'Mia', en: 'And the juice?', es: '¿Y el jugo?' },
      { who: 'Jordan', en: "It's in the fridge, next to the milk.", es: 'Está en la refri, al lado de la leche.' }
    ] }
  ],
  practice: [
    { type: 'mc', q: '"Los muebles son nuevos" →', options: ['The furnitures are new.', 'The furniture is new.', 'The furniture are new.'], answer: 1, explain: 'furniture incontable.' },
    { type: 'mc', q: '"refrigeradora" →', options: ['fridge', 'freezer', 'frigid'], answer: 0, explain: 'fridge.' },
    { type: 'mc', q: '"carpet" significa…', options: ['carpeta', 'alfombra', 'cartera'], answer: 1, explain: 'alfombra.' },
    { type: 'match', pairs: [['oven', 'horno'], ['pillow', 'almohada'], ['mirror', 'espejo'], ['shower', 'ducha']], explain: 'Casa.' },
    { type: 'listen', say: 'The cake is in the oven', options: ['The cake is in the oven', 'The cake is in the open', 'The cake is on the oven'], answer: 0, explain: 'oven.' },
    { type: 'fill', q: 'The milk is ___ the fridge. (dentro)', answers: ['in'], explain: 'in.' },
    { type: 'speak', say: 'The sofa is in front of the TV. The lamp is next to the bed.', es: 'El sofá está frente a la tele. La lámpara está al lado de la cama.' }
  ],
  test: [
    { type: 'mc', q: '"un mueble" →', options: ['a furniture', 'a piece of furniture', 'one furnitures'], answer: 1, explain: 'a piece of furniture.' },
    { type: 'mc', q: '"clóset" (EE. UU.) →', options: ['closet', 'wardrobe', 'Ambos se usan; closet es lo normal en EE. UU.'], answer: 2, explain: 'closet (EE. UU.), wardrobe (UK).' },
    { type: 'mc', q: '"La cocina (aparato) está caliente" →', options: ['The kitchen is hot.', 'The stove is hot.'], answer: 1, explain: 'stove = el aparato.' },
    { type: 'mc', q: 'Plural de shelf:', options: ['shelfs', 'shelves'], answer: 1, explain: 'shelves.' },
    { type: 'mc', q: '"amueblado" →', options: ['furnished', 'furnitured', 'mobiled'], answer: 0, explain: 'furnished.' },
    { type: 'listen', say: 'It is in the closet', options: ['It is in the closet', 'It is in the closest', 'It is in the class'], answer: 0, explain: 'closet.' },
    { type: 'listen', say: 'between the stove and the sink', options: ['between the stove and the sink', 'behind the stove and the sink', 'between the store and the sink'], answer: 0, explain: 'between.' },
    { type: 'listen-type', say: 'mirror', answers: ['mirror'], explain: 'mirror.' },
    { type: 'fill', q: 'My laptop is ___ the desk. (encima)', answers: ['on'], explain: 'on.' },
    { type: 'translate', dir: 'es-en', q: 'El gato está debajo del sofá.', answers: ['The cat is under the sofa', 'The cat is under the sofa.', 'The cat is under the couch', 'The cat is under the couch.', "The cat's under the sofa."], explain: 'under.' }
  ],
  summary: { rules: ['furniture incontable.', 'Preposiciones de lugar para situar muebles.', 'stove = aparato; kitchen = habitación.'], avoid: ['"furnitures".', 'carpet por carpeta.'], remember: 'a piece of furniture = un mueble.' },
  sources: [{ name: 'Oxford Learner\'s Dictionaries — American English pronunciation key', url: 'https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english' }],
  verification: 'Vocabulario estándar. Transcripciones pendientes de contraste palabra por palabra.'
};
