// Motor de ejercicios: todos se corrigen con reglas programadas (sin IA).
import { speak, srSupported, recognize, recSupported, recordClip } from './speech.js';
import { update, day, addXP, today } from './store.js';
import { addCard } from './srs.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function norm(s) {
  return String(s ?? '').toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’‘`´]/g, "'")
    .replace(/[.,!?¿¡;:"“”()]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

// Tipos que no se califican automáticamente (no cuentan para la nota).
export const UNGRADED = new Set(['speak', 'write']);

const TYPE_LABEL = {
  mc: 'Elige la respuesta', fill: 'Completa', order: 'Ordena las palabras', translate: 'Traduce',
  listen: 'Escucha y elige', 'listen-type': 'Escucha y escribe', match: 'Relaciona', fix: 'Corrige el error',
  speak: 'Pronunciación', write: 'Producción escrita'
};
export const typeLabel = t => TYPE_LABEL[t] || 'Ejercicio';

const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
// Options are shown in random order; data-opt keeps the original index, so grading is unchanged.
const optButtons = opts => `<div class="opts">${shuffle(opts.map((o, k) => ({ o, k }))).map(({ o, k }) => `<button class="opt" data-opt="${k}">${esc(o)}</button>`).join('')}</div>`;

// ------------------------------------------------------------------
// Sesión: muestra ejercicios uno a uno, corrige, registra errores.
// ------------------------------------------------------------------
export class Session {
  constructor(root, items, { mode = 'practice', unit = null, title = '', onFinish = () => {} } = {}) {
    this.root = root; this.items = items; this.mode = mode; this.unit = unit;
    this.title = title; this.onFinish = onFinish;
    this.i = 0; this.results = [];
    window.__mewSession = this; // para pruebas automáticas
    this.render();
  }

  render() {
    if (this.i >= this.items.length) return this.finish();
    const ex = this.items[this.i];
    this.checked = false;
    const graded = !UNGRADED.has(ex.type);
    this.root.innerHTML = `
      <div class="ex-card fade-in" role="group" aria-label="Ejercicio ${this.i + 1} de ${this.items.length}">
        <div class="ex-top"><span class="chip">${esc(typeLabel(ex.type))}</span>
          <span class="muted">${this.i + 1} / ${this.items.length}</span></div>
        <div class="bar thin"><span style="width:${(this.i / this.items.length) * 100}%"></span></div>
        <div class="ex-body">${this.body(ex)}</div>
        <div class="ex-feedback" aria-live="polite"></div>
        <div class="ex-actions">
          ${graded ? '<button class="btn primary" data-x="check">Comprobar</button>' : '<button class="btn primary" data-x="next">Continuar</button>'}
          ${this.mode === 'practice' && graded ? '<button class="btn ghost" data-x="skip">Saltar</button>' : ''}
        </div>
      </div>`;
    this.wire(ex);
  }

  body(ex) {
    const q = ex.q ? `<p class="ex-q">${esc(ex.q)}</p>` : '';
    switch (ex.type) {
      case 'mc':
        return q + optButtons(ex.options);
      case 'listen':
        return `<p class="ex-q">${ex.q ? esc(ex.q) : 'Escucha y elige lo que oyes.'}</p>${audioBtns(ex.say)}
          ${optButtons(ex.options)}`;
      case 'listen-type':
        return `<p class="ex-q">Escucha y escribe lo que oyes.</p>${audioBtns(ex.say)}<input class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu respuesta">`;
      case 'fill': case 'fix':
        return q + `<input class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tu respuesta" placeholder="Escribe aquí">`;
      case 'translate':
        return `<p class="muted small">${ex.dir === 'es-en' ? 'Español → English' : 'English → Español'}</p>` + q +
          `<textarea class="inp" rows="2" autocapitalize="off" spellcheck="false" aria-label="Tu traducción" placeholder="Tu traducción"></textarea>`;
      case 'order':
        this.picked = [];
        this.pool = shuffle(ex.words.map((w, k) => ({ w, k })));
        return `<p class="ex-q">${esc(ex.q || 'Ordena las palabras para formar una oración.')}</p>
          <div class="order-answer" aria-label="Tu oración"></div><div class="order-pool"></div>`;
      case 'match':
        this.left = shuffle(ex.pairs.map((p, k) => ({ t: p[0], k })));
        this.right = shuffle(ex.pairs.map((p, k) => ({ t: p[1], k })));
        this.sel = null; this.matched = {};
        return `<p class="ex-q">${esc(ex.q || 'Toca un elemento de la izquierda y luego su pareja.')}</p>
          <div class="match"><div class="col l">${this.left.map(x => `<button class="opt" data-l="${x.k}">${esc(x.t)}</button>`).join('')}</div>
          <div class="col r">${this.right.map(x => `<button class="opt" data-r="${x.k}">${esc(x.t)}</button>`).join('')}</div></div>`;
      case 'speak':
        return `<p class="ex-q">Escucha el modelo, repítelo en voz alta y compáralo.</p>
          <p class="big-en">${esc(ex.say)}</p><p class="muted">${esc(ex.es || '')}</p>
          ${audioBtns(ex.say)}${speakTools()}
          <p class="note">Esta práctica no se califica. La app no puede medir objetivamente tu pronunciación: te ayuda a escucharte y a comparar.</p>`;
      case 'write':
        return q + `<textarea class="inp" rows="5" aria-label="Tu texto"></textarea>
          <details class="model"><summary>Ver modelo y lista de control (después de escribir)</summary>
          <p><b>Modelo:</b> ${esc(ex.model)}</p>${ex.checklist ? `<ul>${ex.checklist.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}</details>`;
      default: return q;
    }
  }

  wire(ex) {
    const r = this.root;
    r.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, { slow: b.dataset.slow === '1' }));
    if (ex.type === 'listen' || ex.type === 'listen-type') setTimeout(() => speak(ex.say), 300);
    r.querySelectorAll('[data-opt]').forEach(b => b.onclick = () => {
      if (this.checked) return;
      r.querySelectorAll('[data-opt]').forEach(x => x.classList.remove('sel'));
      b.classList.add('sel'); this.choice = +b.dataset.opt;
    });
    if (ex.type === 'order') this.drawOrder(ex);
    if (ex.type === 'match') this.wireMatch(ex);
    if (ex.type === 'speak') wireSpeak(r, ex.say);
    const inp = r.querySelector('input.inp');
    if (inp) { inp.focus({ preventScroll: true }); inp.onkeydown = e => { if (e.key === 'Enter') this.check(ex); }; }
    r.querySelector('[data-x="check"]')?.addEventListener('click', () => this.checked ? this.next() : this.check(ex));
    r.querySelector('[data-x="next"]')?.addEventListener('click', () => { this.results.push({ ex, ok: null }); this.next(); });
    r.querySelector('[data-x="skip"]')?.addEventListener('click', () => { this.results.push({ ex, ok: false, skipped: true, given: '' }); this.next(); });
  }

  drawOrder(ex) {
    const ans = this.root.querySelector('.order-answer'), pool = this.root.querySelector('.order-pool');
    ans.innerHTML = this.picked.map((p, i) => `<button class="tile on" data-un="${i}">${esc(p.w)}</button>`).join('') || '<span class="muted small">Toca las palabras en orden…</span>';
    pool.innerHTML = this.pool.filter(p => !this.picked.includes(p)).map(p => `<button class="tile" data-pk="${p.k}">${esc(p.w)}</button>`).join('');
    pool.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { if (this.checked) return; this.picked.push(this.pool.find(p => p.k === +b.dataset.pk)); this.drawOrder(ex); });
    ans.querySelectorAll('[data-un]').forEach(b => b.onclick = () => { if (this.checked) return; this.picked.splice(+b.dataset.un, 1); this.drawOrder(ex); });
  }

  wireMatch() {
    const r = this.root;
    r.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      r.querySelectorAll('[data-l]').forEach(x => x.classList.remove('sel'));
      b.classList.add('sel'); this.sel = +b.dataset.l;
    });
    r.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
      if (this.sel === null || b.classList.contains('done')) return;
      const k = +b.dataset.r;
      const l = r.querySelector(`[data-l="${this.sel}"]`);
      this.matched[this.sel] = k;
      l.classList.remove('sel'); l.classList.add('done'); b.classList.add('done');
      l.dataset.pair = b.dataset.pair = Object.keys(this.matched).length;
      this.sel = null;
    });
  }

  check(ex) {
    const r = this.root;
    let ok = false, given = '', expected = '';
    switch (ex.type) {
      case 'mc': case 'listen':
        if (this.choice === undefined || this.choice === null) return toast('Elige una opción.');
        ok = this.choice === ex.answer; given = ex.options[this.choice]; expected = ex.options[ex.answer];
        r.querySelectorAll('[data-opt]').forEach(b => {
          const k = +b.dataset.opt;
          if (k === ex.answer) b.classList.add('right'); else if (k === this.choice) b.classList.add('wrong');
        });
        break;
      case 'fill': case 'fix': case 'translate': case 'listen-type': {
        const v = r.querySelector('.inp').value;
        if (!v.trim()) return toast('Escribe tu respuesta.');
        given = v; expected = ex.answers[0];
        ok = ex.answers.some(a => norm(a) === norm(v));
        r.querySelector('.inp').classList.add(ok ? 'right' : 'wrong');
        break; }
      case 'order': {
        given = this.picked.map(p => p.w).join(' ');
        if (!given) return toast('Ordena las palabras.');
        expected = ex.answer;
        ok = [ex.answer, ...(ex.alts || [])].some(a => norm(a) === norm(given));
        break; }
      case 'match': {
        if (Object.keys(this.matched).length < ex.pairs.length) return toast('Relaciona todos los elementos.');
        const wrong = Object.entries(this.matched).filter(([l, rr]) => +l !== rr);
        ok = wrong.length === 0;
        given = Object.entries(this.matched).map(([l, rr]) => `${ex.pairs[l][0]} → ${ex.pairs[rr][1]}`).join('; ');
        expected = ex.pairs.map(p => `${p[0]} → ${p[1]}`).join('; ');
        Object.entries(this.matched).forEach(([l, rr]) => {
          r.querySelector(`[data-l="${l}"]`).classList.add(+l === rr ? 'right' : 'wrong');
        });
        break; }
    }
    this.checked = true;
    this.results.push({ ex, ok, given, expected });
    const d = day(); d.answers++; if (ok) d.correct++;
    if (ok) addXP(this.mode === 'test' ? 4 : 2);
    else this.logError(ex, given, expected);
    const fb = r.querySelector('.ex-feedback');
    fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'ko'}">
      <b>${ok ? '¡Correcto! ✨' : 'Todavía no. Sin problema: así se aprende.'}</b>
      ${!ok ? `<p>Respuesta correcta: <b>${esc(expected)}</b></p>` : ''}
      ${ex.explain ? `<p>${esc(ex.explain)}</p>` : ''}
      ${ex.type === 'translate' && ex.answers.length > 1 ? `<p class="small muted">Otras respuestas válidas: ${ex.answers.slice(1, 4).map(esc).join(' · ')}</p>` : ''}</div>`;
    const btn = r.querySelector('[data-x="check"]');
    btn.textContent = this.i + 1 < this.items.length ? 'Siguiente →' : 'Ver resultado';
    r.querySelector('[data-x="skip"]')?.remove();
    btn.focus();
  }

  logError(ex, given, expected) {
    const unit = this.unit || ex._unit || null;
    update(s => {
      s.errors.push({ d: new Date().toISOString(), unit, type: ex.type, q: ex.q || ex.say || '', given, expected, explain: ex.explain || '' });
      if (s.errors.length > 1000) s.errors.splice(0, s.errors.length - 1000);
    });
    // Cada error se convierte en una tarjeta de repaso.
    const id = 'err:' + norm((ex.q || ex.say || '') + '|' + expected).slice(0, 120);
    if (!ex.local) addCard({ id, kind: 'error', front: ex.q || `🔊 ${ex.say}`, say: ex.say || '', back: expected, note: ex.explain || '', unit });
  }

  next() { this.i++; this.render(); this.root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  finish() {
    const graded = this.results.filter(r => r.ok !== null);
    const correct = graded.filter(r => r.ok).length;
    const score = graded.length ? Math.round((correct / graded.length) * 100) : 100;
    const wrong = graded.filter(r => !r.ok);
    this.root.innerHTML = `<div class="ex-card fade-in result">
      <div class="score-ring" style="--p:${score}"><span>${score}%</span></div>
      <p class="center">${correct} de ${graded.length} respuestas correctas${this.results.length > graded.length ? ` · ${this.results.length - graded.length} actividades sin calificar` : ''}</p>
      ${wrong.length ? `<h4>Para repasar</h4><ul class="review-list">${wrong.map(w => `<li><b>${esc(w.ex.q || w.ex.say || typeLabel(w.ex.type))}</b><br>Tu respuesta: ${esc(w.given || '(sin respuesta)')} · Correcta: <b>${esc(w.expected || '')}</b>${w.ex.explain ? `<br><span class="muted">${esc(w.ex.explain)}</span>` : ''}</li>`).join('')}</ul>
      <p class="small muted">Estos errores se añadieron a tus repasos.</p>` : ''}
      <div class="result-actions"></div></div>`;
    this.onFinish({ score, correct, total: graded.length, wrong, root: this.root.querySelector('.result-actions') });
  }
}

export function audioBtns(text) {
  return `<div class="audio-row"><button class="btn audio" data-say="${esc(text)}" aria-label="Escuchar ${esc(text)}">🔊 Escuchar</button>
    <button class="btn audio soft" data-say="${esc(text)}" data-slow="1" aria-label="Escuchar lento">🐢 Lento</button></div>`;
}

export function speakTools() {
  return `<div class="speak-tools">
    ${recSupported() ? '<button class="btn soft" data-rec>🎙️ Grabarme (6 s)</button><audio class="my-audio" controls hidden></audio>' : '<p class="small muted">Tu navegador no permite grabar audio aquí.</p>'}
    ${srSupported() ? '<button class="btn soft" data-sr>🗣️ ¿Qué entendió el navegador?</button><div class="sr-out small"></div>' : '<p class="small muted">Reconocimiento de voz no disponible en este navegador.</p>'}
  </div>`;
}

export function wireSpeak(root, target) {
  const recBtn = root.querySelector('[data-rec]');
  if (recBtn) recBtn.onclick = async () => {
    try {
      recBtn.disabled = true; recBtn.textContent = '⏺️ Grabando… (toca para parar)';
      const { stop, done } = await recordClip();
      recBtn.disabled = false; recBtn.onclick = () => stop();
      const url = await done;
      const a = root.querySelector('.my-audio'); a.src = url; a.hidden = false;
      recBtn.textContent = '🎙️ Grabar otra vez'; recBtn.onclick = null; wireSpeak(root, target);
    } catch (e) { recBtn.disabled = false; recBtn.textContent = '🎙️ Grabarme (6 s)'; toast('No se pudo acceder al micrófono. Revisa los permisos del navegador.'); }
  };
  const srBtn = root.querySelector('[data-sr]');
  if (srBtn) srBtn.onclick = async () => {
    const out = root.querySelector('.sr-out');
    out.innerHTML = 'Escuchando… habla ahora.';
    try {
      const alts = await recognize();
      if (!alts.length) { out.textContent = 'No se entendió nada. Intenta de nuevo más cerca del micrófono.'; return; }
      const heard = alts[0];
      const tw = norm(target).split(' '), hw = new Set(norm(heard).split(' '));
      out.innerHTML = `El navegador transcribió: <b>"${esc(heard)}"</b><br>` +
        tw.map(w => `<span class="w ${hw.has(w) ? 'hit' : 'miss'}">${esc(w)}</span>`).join(' ') +
        `<br><span class="muted">Las palabras en rosa no aparecieron en la transcripción. Esto no es una nota de pronunciación: el reconocimiento puede fallar con voces nativas y acertar con pronunciaciones imperfectas.</span>`;
    } catch (e) {
      out.textContent = e.message === 'not-allowed' ? 'Permiso de micrófono denegado.' : 'El reconocimiento no está disponible ahora (puede requerir internet).';
    }
  };
}

export function toast(msg) { document.dispatchEvent(new CustomEvent('mew-toast', { detail: msg })); }
export { shuffle };
