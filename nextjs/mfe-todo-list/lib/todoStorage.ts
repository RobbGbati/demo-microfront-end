'use client';

// ─────────────────────────────────────────────────────────────────────────────
// État partagé entre zones via localStorage (fichier dupliqué dans chaque zone).
//
// En Multi-Zones, chaque zone est une app Next.js SÉPARÉE : pas de mémoire
// commune (contrairement à Module/Native Federation). Le partage passe donc par
// un canal externe. Ici : localStorage.
//
// ⚠️ Ça ne marche que parce que toutes les zones sont servies sous le MÊME
//    origine (http://localhost:3000) via les `rewrites` du shell.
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
