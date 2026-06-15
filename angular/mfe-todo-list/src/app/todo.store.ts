import { Injectable, computed, signal } from '@angular/core';
import { Todo, TodoStore } from './todo.model';

/**
 * Store local de repli : utilisé UNIQUEMENT quand le remote tourne seul
 * (http://localhost:4201). En intégration, le shell fournit son propre store.
 */
@Injectable({ providedIn: 'root' })
export class TodoStoreService implements TodoStore {
  private readonly _todos = signal<Todo[]>([
    { id: 1, text: 'Tâche locale (remote autonome)', done: false },
  ]);
  private nextId = 2;

  readonly todos = this._todos.asReadonly();
  readonly remaining = computed(() => this._todos().filter((t) => !t.done).length);

  add(text: string): void {
    const value = text.trim();
    if (!value) return;
    this._todos.update((list) => [...list, { id: this.nextId++, text: value, done: false }]);
  }

  toggle(id: number): void {
    this._todos.update((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  remove(id: number): void {
    this._todos.update((list) => list.filter((t) => t.id !== id));
  }
}
