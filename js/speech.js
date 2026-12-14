// Audio con la síntesis de voz del navegador (Web Speech API, gratuita y local
// o del sistema operativo). La calidad y las voces disponibles dependen del
// dispositivo: no es una grabación de una persona nativa.
import { get } from './store.js';

const LETTER_NAMES = {
  A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'ef', G: 'gee', H: 'aitch', I: 'eye',
  J: 'jay', K: 'kay', L: 'el', M: 'em', N: 'en', O: 'oh', P: 'pee', Q: 'cue', R: 'ar',
  S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you', X: 'ex', Y: 'why', Z: 'zee'
};

export const ttsSupported = () => 'speechSynthesis' in window;

// Si el texto son letras sueltas ("A", "A, E, I", "R-U-I-Z"), se leen como nombres de letras.
function prepare(text) {
  const t = text.trim();
  if (/^([A-Z])([\s,.\-]+[A-Z])*$/.test(t)) return t.split(/[\s,.\-]+/).map(l => LETTER_NAMES[l]).join(', ');
  return t;
}

let voices = [];
function loadVoices() { voices = ttsSupported() ? speechSynthesis.getVoices() : []; }
if (ttsSupported()) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

export function englishVoices() {
  loadVoices();
  return voices.filter(v => /^en[-_]/i.test(v.lang));
}

function pickVoice() {
  const s = get().settings;
  const list = englishVoices();
  if (s.voice) { const v = list.find(v => v.name === s.voice); if (v) return v; }
  return list.find(v => v.lang.replace('_', '-') === s.accent && v.localService) ||
    list.find(v => v.lang.replace('_', '-') === s.accent) || list[0] || null;
}

export function speak(text, { slow = false, rate } = {}) {
  if (!ttsSupported()) {
    document.dispatchEvent(new CustomEvent('mew-toast', { detail: 'Tu navegador no tiene síntesis de voz. Lee el IPA y la pista "cómo suena".' }));
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(prepare(text));
  const v = pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
  const base = rate ?? get().settings.rate;
  u.rate = slow ? Math.max(0.5, base * 0.6) : base;
  speechSynthesis.speak(u);
  if (!v) document.dispatchEvent(new CustomEvent('mew-toast', { detail: 'No se encontró una voz en inglés instalada; el navegador usará la que tenga.' }));
}

// ---------- Reconocimiento de voz (opcional) ----------
// Disponible en Chrome/Edge y en Safari reciente. En Chrome el audio se envía a
// los servidores de Google para transcribirlo. NO es una evaluación de pronunciación:
// solo muestra qué palabras entendió el navegador.
export const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const srSupported = () => !!SR;

export function recognize(lang = 'en-US') {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('unsupported'));
    const r = new SR();
    r.lang = lang; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = e => resolve([...e.results[0]].map(a => a.transcript));
    r.onerror = e => reject(new Error(e.error || 'error'));
    r.onnomatch = () => resolve([]);
    r.start();
  });
}

// ---------- Grabarte y escucharte (funciona sin internet) ----------
export const recSupported = () => !!(navigator.mediaDevices && window.MediaRecorder);

export async function recordClip(maxMs = 6000) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream);
  const chunks = [];
  rec.ondataavailable = e => chunks.push(e.data);
  const done = new Promise(res => rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop());
    res(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/mp4' })));
  });
  rec.start();
  const stop = () => rec.state !== 'inactive' && rec.stop();
  setTimeout(stop, maxMs);
  return { stop, done };
}
