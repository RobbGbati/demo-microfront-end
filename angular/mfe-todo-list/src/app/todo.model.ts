import { Signal } from '@angular/core';

/** Une tâche. Type partagé (dupliqué) entre shell et remotes. */
export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

/**
 * Contrat de l'état partagé. Le remote ne connaît QUE cette interface.
 * En intégration, l'instance vient du shell (via input). En autonomie
 * (remote lancé seul sur 4201), une instance locale sert de repli.
 */
export interface TodoStore {
  readonly todos: Signal<Todo[]>;
  readonly remaining: Signal<number>;
  add(text: string): void;
  toggle(id: number): void;
  remove(id: number): void;
}
