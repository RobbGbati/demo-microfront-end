'use client';

// ─────────────────────────────────────────────────────────────────────────────
// État partagé entre zones via localStorage (fichier dupliqué dans chaque zone).
// Voir explication détaillée dans les autres zones / le README.
// ─────────────────────────────────────────────────────────────────────────────

export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

const KEY = 'mfe-todos';
export const TODOS_CHANGED = 'mfe-todos-changed';

export function readTodos(): Todo[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]') as Todo[];
  } catch {
    return [];
  }
}

function writeTodos(todos: Todo[]): void {
  localStorage.setItem(KEY, JSON.stringify(todos));
  window.dispatchEvent(new CustomEvent(TODOS_CHANGED));
}

export function addTodo(text: string): void {
  const value = text.trim();
  if (!value) return;
  writeTodos([...readTodos(), { id: Date.now(), text: value, done: false }]);
}

export function toggleTodo(id: number): void {
  writeTodos(readTodos().map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
}

export function removeTodo(id: number): void {
  writeTodos(readTodos().filter((t) => t.id !== id));
}
