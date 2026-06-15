import { Injectable, computed, signal } from '@angular/core';
import { Todo, TodoStore } from './todo.model';

/**
 * État partagé, basé sur les Signals Angular (compatible zoneless, défaut v21).
 *
 * Une seule instance (providedIn: 'root') vit dans le shell. Le shell passe
 * CETTE instance aux deux remotes -> les deux micro-frontends lisent/écrivent
 * le même état en mémoire (bénéfice clé de Native/Module Federation : même
 * runtime JS partagé).
 */
@Injectable({ providedIn: 'root' })
export class TodoStoreService implements TodoStore {
  private readonly _todos = signal<Todo[]>([
    { id: 1, text: 'Comprendre les micro-frontends', done: true },
    { id: 2, text: 'Tester Native Federation', done: false },
  ]);
  private nextId = 3;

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
