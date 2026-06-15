import { Signal } from '@angular/core';

/** Une tâche. Type partagé (dupliqué) entre shell et remotes. */
export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

/**
 * Contrat de l'état partagé entre micro-frontends.
 *
 * Le SHELL crée l'instance concrète (voir todo.store.ts) et la passe aux
 * remotes via un input. Les remotes ne dépendent que de cette interface :
 * couplage faible, pas d'import direct de l'implémentation du host.
 */
export interface TodoStore {
  readonly todos: Signal<Todo[]>;
  readonly remaining: Signal<number>;
  add(text: string): void;
  toggle(id: number): void;
  remove(id: number): void;
}
