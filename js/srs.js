// Repetición espaciada basada en el algoritmo SM-2 (SuperMemo 2), simplificado.
// Funciona sin internet y sin IA: solo con fechas y reglas.
import { get, update, today, day } from './store.js';

const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return today(d); };

export function addCard(card) {
  update(s => {
    if (s.cards[card.id]) return;
    s.cards[card.id] = { ...card, due: today(), interval: 0, ease: 2.5, reps: 0, lapses: 0, created: today() };
  });
}

export function dueCards(limit = 50) {
  const t = today();
  return Object.values(get().cards).filter(c => c.due <= t)
    .sort((a, b) => (b.lapses - a.lapses) || a.due.localeCompare(b.due)).slice(0, limit);
}

// grade: 0 = No lo recordé, 3 = Difícil, 4 = Bien, 5 = Fácil
export function review(id, grade) {
  update(s => {
    const c = s.cards[id]; if (!c) return;
    if (grade < 3) {
      c.reps = 0; c.lapses++; c.interval = 0; c.due = today(); // vuelve hoy mismo
      c.ease = Math.max(1.3, c.ease - 0.2);
    } else {
      c.reps++;
      c.interval = c.reps === 1 ? 1 : c.reps === 2 ? 3 : Math.round(c.interval * c.ease);
      if (grade === 3) c.interval = Math.max(1, Math.round(c.interval * 0.8));
      if (grade === 5) c.interval = Math.round(c.interval * 1.3) || 1;
      c.ease = Math.max(1.3, c.ease + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));
      c.due = addDays(c.interval);
    }
    c.last = today();
    const d = day(); d.answers++; if (grade >= 3) d.correct++;
  });
}

export function cardStats() {
  const cards = Object.values(get().cards);
  return {
    total: cards.length,
    due: cards.filter(c => c.due <= today()).length,
    mastered: cards.filter(c => c.interval >= 21).length,
    learning: cards.filter(c => c.interval > 0 && c.interval < 21).length,
    hard: cards.filter(c => c.lapses >= 2).sort((a, b) => b.lapses - a.lapses)
  };
}
